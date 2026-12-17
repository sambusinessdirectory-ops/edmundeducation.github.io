"""Fit existing clothing in the original character's open-arm fitting pose."""
import numpy as np
from scipy.spatial import cKDTree
from wardrobe_io import access, read, skin, unit
from contact import Collider
from native_binding import full_weights, linear_parts, normal_transform, smoothstep, surface_neighbours, top_four, vertex_data
from native_motion import put


def pose_vertices(x,n,j,w,matrices):
    return skin(x,j,w,matrices),normal_transform(n,linear_parts(matrices,j,w))


class Clothing:
    def __init__(self,attachment):
        self.a=attachment;f=attachment.fit;self.f=f
        self.meta=attachment.meta.setdefault("outfits",{})
        attachment.meta["garmentInverses"]=put(attachment.w,np.linalg.inv(f.opened).transpose(0,2,1),"MAT4")
        attachment.meta["garmentAxes"]=f.shared_to_open[:,:3,:3].round(7).tolist()
        ref=f.rig.mesh("Body")["primitives"][0]
        p,n,j,w=vertex_data(f.rig.g,f.rig.b,ref)
        self.ref_p,self.ref_n=pose_vertices(p,n,j,w,f.shared_to_open)
        self.ref_tree=cKDTree(self.ref_p)
        self.surface=[];normals=[];indices=[];weights=[];off=0
        for x,n,j,w,faces,rec in f.coat:
            p,n=pose_vertices(x,n,j,w,f.to_open)
            self.surface.append(p);normals.append(n);indices.append(faces+off)
            weights.append(full_weights(j,w,len(f.rig.names)));off+=len(x)
        self.surface=np.concatenate(self.surface);self.normals=np.concatenate(normals)
        self.weights=np.concatenate(weights);self.faces=np.concatenate(indices)
        self.tree=cKDTree(self.surface)
        self.solid=Collider(self.surface,self.faces)
        # Map reference coat locations to corresponding original coat surfaces.
        ids,blend=surface_neighbours(self.ref_p,self.ref_n,self.surface,self.normals,self.tree,16)
        target=np.einsum("nk,nkj->nj",blend,self.surface[ids])
        self.offset=np.clip(((target-self.ref_p)*self.ref_n).sum(1),-.080,.100)[:,None]*self.ref_n

    def garment(self,part,path):
        f=self.f;writer=self.a.w
        g,b=read(path)
        node=next(n for n in g["nodes"] if n.get("extras",{}).get("wardrobeItem")==part)
        records=self.meta[part]=[]
        patches=[]
        for pr in g["meshes"][node["mesh"]]["primitives"]:
            x,n,j,w=vertex_data(g,b,pr)
            pos,normal=pose_vertices(x,n,j,w,f.shared_to_open)
            record={"count":len(x)}
            if f.who!="Eddy":
                if part not in ("cowboy","wizard"):
                    # Fit torso size independently of the length of the arms and legs.
                    d,ids=self.ref_tree.query(pos,k=8)
                    blend=1/(d+.007)**2;blend/=blend.sum(1,keepdims=True)
                    offset=np.einsum("nk,nkj->nj",blend,self.offset[ids])
                    reach={"edmund":.18,"cape":.14,"scarf":.12,"bow":.11}[part]
                    pos+=offset*smoothstep(1-d[:,0:1]/reach)
                    gap={"edmund":.006,"cape":.014,"scarf":.016,"bow":.007}[part]
                    for _ in range(6):
                        depth,outward,hit=self.solid.nearest(pos,.12)
                        move=np.where(hit>=0,np.maximum(0,gap-depth),0)
                        if move.max()<.001:break
                        pos+=outward*np.minimum(move,.045)[:,None]
                    if part=="edmund":
                        # Sleeves and the skin immediately below them must bend together.
                        ids,blend=surface_neighbours(pos,normal,self.surface,self.normals,self.tree,10)
                        native=np.einsum("nk,nkj->nj",blend,self.weights[ids])
                        joints,weights=top_four(.94*native+.06*full_weights(j,w,len(f.rig.names)))
                        record["joints"]=writer.array(joints,"VEC4")
                        ac=writer.array(np.rint(weights*65535).astype("<u2"),"VEC4")
                        writer.g["accessors"][ac]["normalized"]=True;record["weights"]=ac
                record["position"]=put(writer,pos,"VEC3",True)
                record["normal"]=put(writer,normal,"VEC3")
            records.append(record)
            if part=="edmund":
                faces=access(g,b,pr["indices"]).reshape(-1,3)
                patches.append((pos,faces))
        if part=="edmund":self.covered(patches)

    def covered(self,patches):
        # Hide only the interior covered patch while the opaque sweater is equipped.
        # The boundaries at neck, sleeves and hem retain their original triangles.
        points=[];faces=[];offset=0
        for p,tri in patches:
            points.append(p);faces.append(tri+offset);offset+=len(p)
        p=np.concatenate(points);tri=np.concatenate(faces)
        centers=p[tri].mean(1)
        normals=unit(np.cross(p[tri[:,1]]-p[tri[:,0]],p[tri[:,2]]-p[tri[:,0]]))
        tree=cKDTree(centers)
        for x,n,j,w,body_faces,rec in self.f.coat:
            pos,normals_body=pose_vertices(x,n,j,w,self.f.to_open)
            mid=pos[body_faces].mean(1);normal=unit(normals_body[body_faces].mean(1))
            dist,ix=tree.query(mid,k=10)
            delta=centers[ix]-mid[:,None,:]
            height=np.einsum("nki,ni->nk",delta,normal)
            tangent=np.sqrt(np.maximum(0,dist**2-height**2))
            parallel=abs(np.einsum("nki,ni->nk",normals[ix],normal))
            mask=((parallel>.64)&(height>-.004)&(height<.050)&(tangent<.010)).any(1)
            # Stay inside the knitted shell. Neighbouring skin uncovered at an open
            # edge is kept, even when it is close to the rim in straight-line distance.
            selected=np.flatnonzero(mask)
            if len(selected):
                rec["sweaterFaces"]=self.a.w.array(selected.astype("<u4"),"SCALAR")
