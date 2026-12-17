"""Bind motion to the authored geometry in its own coordinate system.

The original GLBs are inputs only. Bind matrices, vertex weights and garment
coordinates are emitted separately and identified by the original file hash.
"""
import numpy as np
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation
from scipy import sparse
from wardrobe_io import access, read, skin, transform, unit, world_matrices
from personal_idle import ARM_PATHS, CHARTS, chart, native_shapes, pose_matrices

TAIL_NAMES = {"Tail dock", "Long plume", "Upper plume", "Outer ribbon", "Lower wave", "Tail flick",
              "High plume", "High point", "Outer strand", "Wave", "Outer cascade", "Main cascade",
              "Low point", "Inside curl"}

# Centreline stations of the sculpted arms, from the upright source projects.
ARMS = {
    "Noir": {
        "R": [(358,446,-14,24),(340,449,-1,32),(321,462,27,34),(307,478,63,33),(305,490,98,34),
              (311,497,130,36),(324,497,158,37),(347,491,178,36),(373,480,186,33),(400,470,186,29),(421,464,181,25),(439,459,174,22)],
        "L": [(455,442,16,26),(485,447,30,40),(500,460,56,39),(498,481,85,38),(483,502,107,38),
              (457,514,120,39),(426,514,121,36),(398,503,118,33),(379,489,110,29),(364,469,101,25),(355,458,92,18)]},
    "Phoebe": {
        "R": [(200,286,42,12),(183,290,42,18.5),(167,297,35,19.5),(154,308,23,20),(150,320,9,20.5),
              (155,328,-3,21.5),(168,337,-14,22.5),(185,344,-23,22),(199,347,-26,17)],
        "L": [(252,286,59,12),(269,290,61,19),(285,298,53,20),(301,308,42,21),(307,320,26,21.5),
              (305,330,9,22),(293,340,-5,23),(278,348,-15,22),(266,351,-18,18)]},
    "Celeste": {
        "R": [(236,466,-12,33),(219,474,-11,34),(194,501,10,35),(177,516,49,35),(180,517,73,37),
              (191,506,93,37),(216,489,116,36),(229,481,122,36),(235,477,123,35),(251,468,127,20)],
        "L": [(360,462,42,35),(379,486,63,34),(394,529,88,33),(401,562,95,33),(405,598,98,35),
              (408,628,100,38),(408,637,100,38),(408,651,101,26)]},
    "Elsie": {
        "R": [(232,468,-22,34),(216,474,-5,35),(192,503,22,34),(179,520,60,33),(179,519,83,34),
              (194,497,108,36),(205,481,122,37),(214,466,132,31)],
        "L": [(357,467,39,35),(370,481,56,36),(381,509,75,35),(378,526,102,35),(364,529,123,35),
              (345,508,141,36),(324,484,151,37),(312,468,158,31)]}
}


def smoothstep(v):
    v = np.clip(v, 0, 1)
    return v*v*(3-2*v)


def full_weights(joints, weights, count):
    result = np.zeros((len(joints), count), dtype="f")
    np.add.at(result, (np.arange(len(joints))[:, None], joints), weights)
    return result


def top_four(weights):
    indices = np.argsort(weights, axis=1)[:, -4:][:, ::-1].copy()
    w = np.take_along_axis(weights, indices, axis=1)
    w /= np.maximum(w.sum(1, keepdims=True), 1.e-12)
    return indices.astype("u1"), w.astype("f")


def vertex_data(g, b, primitive):
    a = primitive["attributes"]
    return [access(g,b,a[k]) for k in ("POSITION","NORMAL","JOINTS_0","WEIGHTS_0")]


def linear_parts(m, joints, weights):
    return np.einsum("nk,nkij->nij", weights, m[joints, :3, :3])


def normal_transform(normals, matrices):
    # Cofactors avoid introducing an unstable inverse at a folded elbow.
    x, y, z = np.moveaxis(matrices, 2, 0)
    cofactor = np.stack([np.cross(y,z), np.cross(z,x), np.cross(x,y)], axis=2)
    return unit(np.einsum("nij,nj->ni", cofactor, normals))


def local_matrices(world, parents):
    local = world.copy()
    for j,p in enumerate(parents):
        if p >= 0:
            local[...,j,:,:] = np.linalg.inv(world[...,p,:,:]) @ world[...,j,:,:]
    return local


def orthogonal(m):
    return Rotation.from_matrix(m / np.maximum(np.linalg.norm(m,axis=-2,keepdims=True),1e-10)).as_matrix()


def surface_neighbours(x, normals, ref, ref_normals, tree, k=12):
    distance, ids = tree.query(x, k=k)
    agreement = np.einsum("nij,nj->ni",ref_normals[ids],normals)
    score = distance + .030 * np.maximum(0, 1-agreement)
    blend = 1 / (score + .0015)**3
    blend /= blend.sum(1,keepdims=True)
    return ids, blend


def surface_graph(faces, count):
    e = np.vstack([faces[:,[0,1]],faces[:,[1,2]],faces[:,[2,0]]])
    graph = sparse.csr_matrix((np.ones(len(e),"f"), (e[:,0],e[:,1])),shape=(count,count))
    graph = graph + graph.T
    graph.data.fill(1)
    return sparse.diags(1/np.maximum(np.asarray(graph.sum(1)).ravel(),1)) @ graph


def arm_profile(who, side, x, normals):
    rows = np.asarray(ARMS[who][side], dtype=float)
    line = np.stack([chart(who,q[:3]) for q in rows])
    radii = rows[:,3]/CHARTS[who][2]
    length = np.linalg.norm(np.diff(line,axis=0),axis=1)
    steps = np.r_[0,np.cumsum(length)]
    along = np.zeros(len(x))
    best = np.full(len(x),np.inf)
    for i, span in enumerate(length):
        axis = line[i+1]-line[i]
        u = np.clip(((x-line[i])@axis)/span**2,0,1)
        delta = x-line[i]-u[:,None]*axis
        z = np.linalg.norm(delta,axis=1)
        radius = radii[i]+u*(radii[i+1]-radii[i])
        align = (unit(delta)*normals).sum(1)
        score = abs(z-radius) + .025*(1-np.clip(align,0,1))
        take = score < best
        best[take] = score[take]
        along[take] = steps[i]+span*u[take]
    elbow = chart(who,ARM_PATHS[who][side][1]); wrist = chart(who,ARM_PATHS[who][side][2])
    bend = steps[np.linalg.norm(line-elbow,axis=1).argmin()]
    tip = steps[np.linalg.norm(line-wrist,axis=1).argmin()]
    return best, along, bend, tip


class NativeFit:
    def __init__(self, who, stance, source, rig):
        self.who, self.stance, self.rig = who, stance, rig
        self.g, self.b = read(source)
        self.world = world_matrices(self.g)
        self.bind = np.linalg.inv(rig.ibm).astype(float)
        if who == "Eddy":
            delta = {n:np.eye(4) for n in rig.names}
        else:
            _, delta = pose_matrices(rig,native_shapes(source),who,stance)
        self.placement = np.stack([delta[n] for n in rig.names])
        self.rest = self.placement @ self.bind
        if who != "Eddy" and stance == "Upright":
            for side in "LR":
                for joint, mark in zip(("UpperArm","Forearm","Hand"),ARM_PATHS[who][side]):
                    self.rest[rig.names.index(joint+"."+side),:3,3] = chart(who,mark)
        self.rest[:,:3,:3] = orthogonal(self.rest[:,:3,:3])
        self.rest_local = local_matrices(self.rest,rig.parent)
        self.opened = self.rest.copy()
        core = orthogonal(delta["Chest"][:3,:3])
        # Open the limbs for emotes without changing their authored segment lengths.
        for j in rig.order:
            n = rig.names[j]; parent = rig.parent[j]
            if parent < 0: continue
            if n.startswith(("Shoulder.","UpperArm.","Forearm.","Hand.","Fore.","Hind.","Thigh.","Shin.","Hoof.")):
                self.opened[j,:3,:3] = core @ self.bind[j,:3,:3]
            if parent >= 0:
                self.opened[j,:3,3] = transform(self.rest_local[j,:3,3],self.opened[parent])
        self.open_local = local_matrices(self.opened,rig.parent)
        self.to_open = self.opened @ np.linalg.inv(self.rest)
        self.shared_to_open = self.to_open @ self.placement
        p,n,j,w = vertex_data(rig.g,rig.b,rig.mesh("Body")["primitives"][0])
        self.guide_p = skin(p,j,w,self.placement)
        self.guide_n = normal_transform(n,linear_parts(self.placement,j,w))
        self.guide_weights = full_weights(j,w,len(rig.names))
        self.tree = cKDTree(self.guide_p)
        self.coat = []

    def is_coat(self,name):
        return any(k in name.lower() for k in ("body, neck","neutral torso","upright coat","standing coat"))

    def coat_weights(self,x,n,faces):
        r = self.rig
        ids,blend = surface_neighbours(x,n,self.guide_p,self.guide_n,self.tree)
        weights=np.einsum("nk,nkj->nj",blend,self.guide_weights[ids])
        graph=surface_graph(faces,len(x))
        if self.stance=="Upright":
            # In folded poses adjacent arm and chest surfaces can be millimetres apart.
            # Label from the original sweep surfaces and spread along connected triangles.
            arms=[arm_profile(self.who,s,x,n) for s in "LR"]
            scores=np.stack([a[0] for a in arms],axis=1)
            side=scores.argmin(1);distance=scores.min(1)
            arm=smoothstep((.026-distance)/.022)
            margin=smoothstep((abs(scores[:,0]-scores[:,1])-.001)/.020)
            confidence=np.maximum(smoothstep((.007-distance)/.005)*margin,smoothstep((distance-.025)/.020))
            w_arm=np.zeros_like(weights)
            for i,s in enumerate("LR"):
                _,along,elbow,wrist=arms[i]
                fore=smoothstep((along-elbow+.035)/.070)
                hand=smoothstep((along-wrist+.022)/.045)
                use=(side==i)*arm
                for nm,v in (("UpperArm",1-fore),("Forearm",fore*(1-hand)),("Hand",fore*hand)):
                    w_arm[:,r.names.index(nm+"."+s)]=v*use
            armids=[i for i,k in enumerate(r.names) if k.startswith(("UpperArm.","Forearm.","Hand.","Shoulder."))]
            weights[:,armids]=0
            missing=weights.sum(1)<.05
            weights[missing,r.names.index("Chest")]=1
            weights/=np.maximum(weights.sum(1,keepdims=True),1e-6)
            weights=weights*(1-arm[:,None])+w_arm
            seed=weights.copy(); confidence=(.015+.86*confidence)[:,None]
            for _ in range(75):weights=confidence*seed+(1-confidence)*(graph@weights)
        else:
            seed=weights.copy()
            for _ in range(12):weights=.18*seed+.82*(graph@weights)
        return top_four(weights)

    def binding(self,name,x,n,faces):
        r=self.rig
        if self.is_coat(name):
            return self.coat_weights(x,n,faces)
        side = "L" if " L" in name or ".L" in name else "R"
        low=name.lower()
        if "tuft" in low or "hoof" in low or name.startswith(("Reassurance","Relaxed","Chin support")):
            if self.stance=="Classic":base="Fore.hoof" if name.startswith("Front") else "Hind.hoof"
            elif any(k in low for k in ("forehoof","reassurance","relaxed","chin support")):
                base="Hand"
                if self.who=="Celeste":side="R" if "heart" in name else "L"
            else:base="Hoof"
            return base+"."+side
        if name.startswith("Ear"):return "Ear."+side
        if name[:2].isdigit():
            number=int(name[:2])
            tail=(name.split(" • ")[-1] in TAIL_NAMES if self.who in ("Noir","Phoebe") else
                  (number<=8 and x[:,2].mean()<-.17) if self.who=="Celeste" else number>=20)
            if tail:
                along=smoothstep((x[:,1].max()-x[:,1])/max(.30,np.ptp(x[:,1])))
                lower=smoothstep((along-.42)/.55)
                weights=np.zeros((len(x),len(r.names)),"f")
                for bone,v in (("Tail",1-along),("Tail.mid",along*(1-lower)),("Tail.tip",along*lower)):
                    weights[:,r.names.index(bone)]=v
                return top_four(weights)
            # Rigid roots keep painted locks and their seams on the original head.
        return "Head"
