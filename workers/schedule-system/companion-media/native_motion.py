"""Build a web animation attachment for a byte-identical original character.

The attachment contains a skeleton, garment/face bindings and emote effects.
The only drawable meshes it contains are the effects specific to those emotes.
"""
import copy
import numpy as np
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation
from native_binding import linear_parts, local_matrices, normal_transform, orthogonal, vertex_data
from personal_idle import native_samples, source_control
from wardrobe_io import Writer, access, skin, transform, unit

EFFECT_PREFIXES = ("Tongue0","Spritz","Waterline","CheekL","CheekR","PearlL","PearlR",
                   "Heartpupils","Heartribbon","Candy","Starlight","Musicaccents")


def put(w, array, kind, limits=False):
    return w.array(np.asarray(array,dtype="f"),kind,limits=limits)


def deltas(w,d):
    d=np.asarray(d,"f")
    if abs(d).max()>=.999:return put(w,d,"VEC3")
    # Signed displacements are stored to 0.031 mm precision.
    a=w.array(np.rint(d*32767).astype("<i2"),"VEC3")
    w.g["accessors"][a]["normalized"]=True
    return a


def sampler(w,clip,node,path,time,data):
    val=np.asarray(data,"f").reshape(len(time),-1)
    if not np.all(np.isfinite(val)):raise ValueError((clip["name"],node,path))
    if np.max(abs(val-val[0]))<1.e-7:time=np.asarray(time)[[0,-1]];val=val[[0,-1]]
    kind={"rotation":"VEC4","weights":"SCALAR","translation":"VEC3","scale":"VEC3"}[path]
    clip["channels"].append({"target":{"node":node,"path":path},"sampler":len(clip["samplers"])})
    clip["samplers"].append({"input":put(w,time,"SCALAR",True),"output":put(w,val,kind)})


def quaternion(rotation):
    q=Rotation.from_matrix(rotation).as_quat()
    if q.ndim==2:q*=np.r_[1,np.cumprod(np.where((q[:-1]*q[1:]).sum(1)<0,-1,1))][:,None]
    return q


def make_skeleton(w,fit,rest):
    r=fit.rig
    for j,source_id in enumerate(r.ids):
        n=r.nodes[source_id]
        local=local_matrices(rest,r.parent)[j]
        children=[i for i,p in enumerate(r.parent) if p==j]
        node={"name":n["name"],"translation":local[:3,3].tolist(),"rotation":quaternion(local[:3,:3]).tolist()}
        if children:node["children"]=children
        w.add("nodes",node)
    w.g["scenes"][0]["nodes"]=[int(i) for i,p in enumerate(r.parent) if p<0]
    w.g["skins"]=[{"joints":list(range(len(r.ids))),"skeleton":r.names.index("Root"),
                   "inverseBindMatrices":put(w,np.linalg.inv(rest).transpose(0,2,1),"MAT4")}]


class Attachment:
    def __init__(self,fit,source_hash):
        self.fit=fit;self.r=fit.rig;self.w=Writer()
        self.meta={"original":source_hash,"primitives":[],"faceActions":{}}
        self.w.g["asset"]={"version":"2.0","generator":"Edmund original-character motion bindings","extras":{"binding":self.meta}}
        make_skeleton(self.w,fit,fit.rest)
        self.groups={};self.geometry={};self.fx={}

    def group(self,group):
        if group not in self.geometry:
            p=self.r.mesh(group)["primitives"][0]
            a,n,j,w=vertex_data(self.r.g,self.r.b,p)
            self.geometry[group]=(a,n,j,w,cKDTree(a),p.get("targets",[]))
        return self.geometry[group]

    def face(self,name,mat):
        side=name[-1]
        if self.fit.who=="Eddy":
            if "Eye." in name:return "Gaze"+side
            if "Blink crease" in name:return "Lids"+side
            if mat=="Eddy · Coat":return "Body"
            if self.fit.stance=="Upright":return {"Eddy · Face":"Smile","Eddy · Paw":"Palms"}.get(mat)
            return None
        if "gaze" in name:return "Gaze"+side
        if name.startswith(("Upper lid","Lower lid","Flick ","Silk lash","Sweep ")):return "Lids"+side
        if name.startswith("Brow ") and self.fit.stance=="Classic":return "Expression"
        if "smile" in name.lower() or name=="Dimple":
            if self.fit.stance=="Classic" and (name=="Dimple" or "Upper edge" in name):return "Brows"
            return "Smile"
        return None

    def surfaces(self):
        f=self.fit;g=f.g;b=f.b;r=self.r
        for node_id,node in enumerate(g["nodes"]):
            if "mesh" not in node:continue
            name=" ".join(node["name"].split());mi=node["mesh"];world=f.world[node_id]
            for pi,p in enumerate(g["meshes"][mi]["primitives"]):
                mat=g["materials"][p["material"]].get("name","")
                at=p["attributes"]; x=transform(access(g,b,at["POSITION"]),world).astype("f")
                n=unit(access(g,b,at["NORMAL"])@np.linalg.inv(world[:3,:3])).astype("f")
                faces=access(g,b,p["indices"]).reshape(-1,3)
                rec={"mesh":mi,"primitive":pi,"count":len(x)}
                if f.who=="Eddy":
                    joints,weights=access(g,b,at["JOINTS_0"]),access(g,b,at["WEIGHTS_0"])
                    binding=(joints,weights);rec["nativeSkin"]=True
                else:
                    binding=f.binding(name,x,n,faces)
                    if isinstance(binding,str):
                        rec["bone"]=r.names.index(binding)
                    else:
                        joints,weights=binding
                        rec["joints"]=self.w.array(joints,"VEC4")
                        ac=self.w.array(np.rint(weights*65535).astype("<u2"),"VEC4")
                        self.w.g["accessors"][ac]["normalized"]=True;rec["weights"]=ac
                if f.is_coat(name) or (f.who=="Eddy" and mat=="Eddy · Coat"):
                    j,wt=binding
                    f.coat.append((x,n,j,wt,faces,rec))
                group=self.face(name,mat)
                if group:
                    gp,gn,gj,gw,tree,targets=self.group(group)
                    if targets:
                        rec["control"]=group
                        self.groups[group]=len(targets)
                        if not (f.who=="Eddy" and group.startswith(("Gaze","Lids"))):
                            head=f.placement[r.names.index("Head")]
                            linear=head[:3,:3] if f.who!="Eddy" else np.eye(3)
                            probe=transform(x,np.linalg.inv(head)) if f.who!="Eddy" else x
                            ids=tree.query(probe)[1]
                            to_local=np.linalg.inv(world[:3,:3])@linear
                            rec["morphs"]=[deltas(self.w,access(r.g,r.b,t["POSITION"])[ids]@to_local.T) for t in targets]
                self.meta["primitives"].append(rec)
        if not f.coat:raise ValueError("Missing native coat surface")

    def effects(self):
        r=self.r;f=self.fit;w=self.w
        for i,n in enumerate(r.nodes):
            name=n["name"]
            if "mesh" not in n or not (name.startswith(EFFECT_PREFIXES) or (f.who=="Eddy" and name=="Expression")):continue
            me=r.g["meshes"][n["mesh"]]
            mesh={"name":name,"primitives":[]}
            for key in ("weights","extras"):
                if key in me:mesh[key]=copy.deepcopy(me[key])
            for p in me["primitives"]:
                out={}
                attrs={k:access(r.g,r.b,v) for k,v in p["attributes"].items()}
                lin=None
                if "skin" in n:
                    joints=attrs["JOINTS_0"];weights=attrs["WEIGHTS_0"];lin=linear_parts(f.placement,joints,weights)
                    attrs["POSITION"]=skin(attrs["POSITION"],joints,weights,f.placement)
                    attrs["NORMAL"]=normal_transform(attrs["NORMAL"],lin)
                for k,v in attrs.items():
                    out[k]=w.array(np.asarray(v,dtype="<u2" if k=="JOINTS_0" else "f"),"VEC"+str(v.shape[1]),limits=k=="POSITION")
                primitive={"attributes":out,"indices":w.array(access(r.g,r.b,p["indices"],False),"SCALAR"),
                           "material":w.resource(r.g,r.b,p["material"])}
                if "targets" in p:
                    primitive["targets"]=[]
                    for tar in p["targets"]:
                        dv=access(r.g,r.b,tar["POSITION"])
                        if lin is not None:dv=np.einsum("nij,nj->ni",lin,dv)
                        primitive["targets"].append({"POSITION":put(w,dv,"VEC3",True)})
                mesh["primitives"].append(primitive)
            obj={"name":"FX_"+name,"mesh":w.add("meshes",mesh)}
            if "skin" in n:obj["skin"]=0
            else:obj["scale"]=[0,0,0]
            self.fx[i]=ni=w.add("nodes",obj)
            if "skin" in n:w.g["scenes"][0]["nodes"].append(ni)
            else:
                parent=r.nodes[r.parents[i]]; offset=np.asarray(parent.get("translation",[0,0,0]))
                head=f.placement[r.names.index("Head")].copy()
                head[:3,3]+=head[:3,:3]@offset
                mount={"name":"FX_"+name+"_mount","matrix":head.T.ravel().tolist(),"children":[ni]}
                w.g["scenes"][0]["nodes"].append(w.add("nodes",mount))

    def actions(self,source_file):
        f=self.fit;r=self.r;w=self.w
        rest_source=local_matrices(f.bind,r.parent)
        times_native=blink_native=movements=None
        native_idle=source_file.parent/"Idle"/(f.who+"-"+f.stance+"-Idle.glb")
        if f.who!="Eddy" and native_idle.is_file():times_native,blink_native,movements=native_samples(native_idle)
        for name,act in r.clips.items():
            clip={"name":name,"channels":[],"samplers":[]}
            curves={}
            for ch in act["channels"]:
                target=ch["target"];i=target["node"];kind=target["path"];sp=act["samplers"][ch["sampler"]]
                ts=access(r.g,r.b,sp["input"]).ravel()
                vals=access(r.g,r.b,sp["output"]).reshape(len(ts),-1)
                curves[i,kind]=(ts,vals)
            duration=max(float(ts[-1]) for ts,v in curves.values())
            neutral=name=="Idle" and f.who!="Eddy"
            if neutral and times_native is not None:duration=float(times_native[-1])
            ends=np.array([0,duration],"f")
            motion=None
            if neutral and movements is not None:
                posed=np.stack([movements.get(source_control(n,f.who),np.broadcast_to(np.eye(4),(len(times_native),4,4)))@f.rest[j] for j,n in enumerate(r.names)],axis=1)
                motion=local_matrices(posed,r.parent)
            for j,i in enumerate(r.ids):
                base=f.rest_local[j] if neutral else f.open_local[j]
                for kind in ("translation","rotation","scale"):
                    orig=rest_source[j]
                    if motion is not None:
                        m=motion[:,j]
                        val={"translation":lambda:m[:,:3,3],"rotation":lambda:quaternion(orthogonal(m[:,:3,:3])),
                             "scale":lambda:np.linalg.norm(m[:,:3,:3],axis=1)}[kind]()
                        ts=times_native
                    elif not neutral and (i,kind) in curves:
                        ts,v=curves[i,kind]
                        if kind=="rotation":
                            val=quaternion(base[:3,:3]@orig[:3,:3].T@Rotation.from_quat(v).as_matrix())
                        elif kind=="translation":
                            val=base[:3,3]+(v-orig[:3,3])
                        else:val=v
                    else:
                        v={"translation":base[:3,3],"rotation":quaternion(base[:3,:3]),"scale":np.ones(3)}[kind]
                        ts=ends;val=np.stack([v,v])
                    sampler(w,clip,j,kind,ts,val)
            ctl={}
            for group,width in self.groups.items():
                nid=next(i for i,n in enumerate(r.nodes) if n["name"]==group)
                if neutral and blink_native is not None and group.startswith(("Gaze","Lids")):
                    ts,val=times_native,blink_native
                elif not neutral and (nid,"weights") in curves:ts,val=curves[nid,"weights"]
                else:ts,val=ends,np.zeros((2,width),"f")
                ctl[group]=[put(w,ts,"SCALAR",True),put(w,val,"SCALAR"),width]
            self.meta["faceActions"][name]=ctl
            for (i,kind),(ts,val) in curves.items():
                if i in self.fx:sampler(w,clip,self.fx[i],kind,ts if not neutral else ends,val if not neutral else np.stack([val[0],val[0]]))
            w.add("animations",clip)
