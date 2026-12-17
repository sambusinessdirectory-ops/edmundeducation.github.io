"""Build a personal Idle on the wardrobe skeleton using the character's approved portrait and poses."""
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation
from wardrobe_io import Writer, read, access, world_matrices, transform, quat_mat
from motion_data import Rig, lerp_keys

# Shoulder, elbow and wrist stations in each upright sculpt's original portrait chart.
ARM_PATHS = {
    "Noir": {
        "R": [(344,449,-3),(308,495,128),(416,466,183)],
        "L": [(475,447,27),(490,493,96),(376,486,108)]},
    "Phoebe": {
        "R": [(183,290,42),(150,320,9),(185,344,-23)],
        "L": [(269,290,61),(307,320,26),(278,348,-15)]},
    "Celeste": {
        "R": [(232,470,-12),(178,517,61),(234,477,124)],
        "L": [(361,467,44),(400,556,94),(408,634,100)]},
    "Elsie": {
        "R": [(230,470,-20),(179,520,72),(210,473,129)],
        "L": [(359,472,43),(375,528,111),(313,469,157)]}
}
CHARTS = {"Noir": (410,910,650,30,4.1), "Phoebe": (225,559,405,33.4,5.5),
          "Celeste": (300,860,583,30,4.1), "Elsie": (300,860,583,30,4.1)}
# Inverse of the portrait placement used by the common emote rig (Source/characters.py).
HEAD_MOUNTS = {
    ("Noir","Upright"): ([.017,1.032,.016],[.066,1.015,.129],1.22,.305),
    ("Phoebe","Upright"): ([.070,.980,.180],[.066,1.015,.129],1.06,.270),
    ("Celeste","Upright"): ([.007,1.014,.065],[.063,1.012,.124],1,.278),
    ("Elsie","Upright"): ([.025,1.015,.072],[.063,1.012,.124],1,.228),
    ("Celeste","Classic"): ([-.010,.848,.313],[.035,.825,.221],1.016,.278),
    ("Elsie","Classic"): ([.003,.913,.293],[.031,.826,.226],1.016,.235)
}
STATIC_LOOPS = {"Noir": (7.2,1.9), "Phoebe": (7.6,3.6), "Celeste": (8.4,2.6), "Elsie": (6.8,2.3)}

def around(origin, linear, target):
    matrix = np.eye(4)
    matrix[:3,:3] = linear
    matrix[:3,3] = target - linear @ origin
    return matrix

def unit(a):
    return a / max(np.linalg.norm(a), 1.e-12)

def align(a,b):
    u,v = unit(a),unit(b)
    axis = np.cross(u,v)
    if np.linalg.norm(axis) < 1.e-7:
        if u @ v > 0: return np.eye(3)
        axis = np.cross(u, np.eye(3)[np.argmin(np.abs(u))])
    return Rotation.from_rotvec(unit(axis)*np.arccos(np.clip(u@v,-1,1))).as_matrix()

def chart(who, uvw):
    x0,y0,scale,yaw,pitch = CHARTS[who]
    y,p = np.radians([yaw,pitch])
    right = np.array([np.cos(y),0,-np.sin(y)])
    front = np.array([np.sin(y),0,np.cos(y)])
    up = np.array([0,1.,0])
    u,v,d = uvw
    return (right*(u-x0)+(up*np.cos(p)-front*np.sin(p))*(y0-v)+(front*np.cos(p)+up*np.sin(p))*d)/scale

def native_shapes(path):
    g,b = read(path); matrices = world_matrices(g)
    result = {}
    for i,n in enumerate(g["nodes"]):
        if "mesh" not in n: continue
        name = " ".join(n["name"].split())
        if not any(s in name.lower() for s in ("hoof","reassurance","relaxed","chin support")): continue
        xyz = np.concatenate([transform(access(g,b,p["attributes"]["POSITION"]),matrices[i])
                              for p in g["meshes"][n["mesh"]]["primitives"]])
        result[name] = (xyz.min(0)+xyz.max(0))*.5
    return result

def mesh_center(r, name, bone):
    pts = []
    for p in r.mesh(name)["primitives"]:
        a = p["attributes"]
        x = access(r.g,r.b,a["POSITION"])
        inside = np.sum((access(r.g,r.b,a["JOINTS_0"])==r.names.index(bone))*access(r.g,r.b,a["WEIGHTS_0"]),axis=1)>.5
        if np.any(inside): pts.append(x[inside])
    x = np.concatenate(pts)
    return (x.min(0)+x.max(0))*.5

def pose_matrices(r, native, who, stance):
    upright = stance == "Upright"
    bind = dict(zip(r.names,np.linalg.inv(r.ibm).astype(float)))
    pos = {k:v[:3,3] for k,v in bind.items()}
    feet = {}
    nat = {}
    for side in "LR":
        for prefix in (["Hoof."] if upright else ["Fore.hoof.","Hind.hoof."]):
            bone = prefix+side
            feet[bone] = mesh_center(r,"Feet",bone)
            title = ("Ground hoof " if who in ("Celeste","Elsie") else "Planted hind hoof.") if upright else ("Front hoof " if prefix.startswith("Fore") else "Rear hoof ")
            nat[bone] = native[title+side]
    left,right = ("Hoof.L","Hoof.R") if upright else ("Fore.hoof.L","Fore.hoof.R")
    def heading(vec): return np.arctan2(vec[2],vec[0])
    yaw = heading(feet[left]-feet[right])-heading(nat[left]-nat[right])
    turn = Rotation.from_euler("y",yaw).as_matrix()
    mean = np.mean(list(feet.values()),0); goal = np.mean(list(nat.values()),0)
    mean[1]=goal[1]=0
    if upright:
        shoulders = np.array([chart(who,ARM_PATHS[who][side][0]) for side in "LR"])
        original = np.array([pos["UpperArm."+side] for side in "LR"])
        # Place the upper torso in the native shoulder frame while the feet stay planted.
        core = around(original.mean(0),turn,shoulders.mean(0))
    else:
        core = around(mean,turn,goal)
    delta = {n:core.copy() for n in r.names}
    delta["Root"] = np.eye(4)
    origin,target,size,angle = HEAD_MOUNTS.get((who,stance),([-.005,.87,.308],[.036,.843,.219],1.055,.295))
    head = around(np.array(target),Rotation.from_euler("y",-angle).as_matrix()/size,np.array(origin))
    for n in r.names:
        if n.startswith(("Head","Ear.","Forelock","Mane")): delta[n]=head.copy()
    # Scarf, collar and head move continuously through the neck.
    neck = pos["Neck"]
    n_goal = .55*transform(neck,core)+.45*transform(neck,head)
    delta["Neck"] = around(neck,turn,n_goal)
    for bone,center in feet.items():
        scale = nat[bone][1]/center[1]  # keep the sole at ground level
        linear = turn * np.clip(scale,.72,1.28)
        dst = nat[bone].copy()
        dst[1]=center[1]*np.clip(scale,.72,1.28)
        delta[bone] = around(center,linear,dst)
        leg = "Thigh." if upright else ("Fore.upper." if bone.startswith("Fore.") else "Hind.upper.")
        shin = "Shin." if upright else leg.replace("upper","shin")
        top,knee = leg+bone[-1],shin+bone[-1]
        ankle_goal = transform(pos[bone],delta[bone])
        hip_goal = transform(pos[top],core)
        if not upright:
            # The four-legged originals have individual fore/aft foot beds.
            hip_goal += .60*(ankle_goal-transform(pos[bone],core))*[1,0,1]
        knee_goal = transform(pos[knee],core) + .55*(ankle_goal-transform(pos[bone],core)) + .45*(hip_goal-transform(pos[top],core))
        for a,b,start,end in [(top,knee,hip_goal,knee_goal),(knee,bone,knee_goal,ankle_goal)]:
            delta[a]=around(pos[a],align(turn@(pos[b]-pos[a]),end-start)@turn,start)
    if upright:
        for side in "LR":
            upper,fore,hand = [p+"."+side for p in ("UpperArm","Forearm","Hand")]
            sh,el,wr = [chart(who,v) for v in ARM_PATHS[who][side]]
            title = {"Noir":"Tucked forehoof."+side, "Phoebe":"Relaxed forehoof."+side,
                     "Celeste":"Reassurance • over heart" if side=="R" else "Relaxed • by side",
                     "Elsie":"Chin support "+side}[who]
            hand_goal = native[title]
            for a,b,start,end in [(upper,fore,sh,el),(fore,hand,el,wr)]:
                delta[a]=around(pos[a],align(turn@(pos[b]-pos[a]),end-start)@turn,start)
            palm=mesh_center(r,"Palms",hand)
            palm_rot=align(turn@(palm-pos[hand]),hand_goal-wr)@turn
            delta[hand]=around(palm,palm_rot,hand_goal)
    return bind,delta

def native_samples(path):
    g,b = read(path)
    anim=g["animations"][0]; nodes=g["nodes"]
    duration=max(access(g,b,s["input"])[-1,0] for s in anim["samplers"])
    times=np.linspace(0,duration,round(duration*24)+1,dtype="f")
    trs=[]
    for n in nodes:
        assert "matrix" not in n
        trs.append({k:np.tile(n.get(k,default),(len(times),1)) for k,default in
                    [("translation",[0.,0,0]),("rotation",[0.,0,0,1]),("scale",[1.,1,1])]})
    blink=np.zeros(len(times))
    for channel in anim["channels"]:
        target=channel["target"];i=target["node"];kind=target["path"];s=anim["samplers"][channel["sampler"]]
        ts=access(g,b,s["input"]).ravel(); v=access(g,b,s["output"]).reshape(len(ts),-1)
        vals=lerp_keys(ts,v,times,kind,s.get("interpolation","LINEAR"))
        if kind=="weights":
            if "Blink" in nodes[i]["name"]:
                names=g["meshes"][nodes[i]["mesh"]]["extras"]["targetNames"]
                blink=vals@np.array([float(k.split()[-1].strip("%"))/100 for k in names])
        else:trs[i][kind]=vals
    world={}
    def fill(i,parent):
        parts=trs[i];m=np.zeros((len(times),4,4));m[:,3,3]=1
        m[:,:3,:3]=quat_mat(parts["rotation"])*parts["scale"][:,None,:];m[:,:3,3]=parts["translation"]
        m=parent@m;world[nodes[i]["name"]]=m@np.linalg.inv(m[0])
        for j in nodes[i].get("children",[]):fill(j,m)
    for i in g["scenes"][g.get("scene",0)]["nodes"]:fill(i,np.eye(4))
    return times,blink,world

def source_control(name,who):
    if who=="Elsie":
        if name.startswith(("Hand.","Forearm.")):return "Chin"
        if name.startswith(("Shoulder.","UpperArm.")):return "Breath"
        return {"Root":"Ground","Pelvis":"Weight","Chest":"Breath","Breath":"Breath","Neck":"Breath","Head":"Chin",
                "Forelock.tip":"Curl","Mane.tip":"ManeTip","Tail":"Plume","Tail.mid":"Plume","Tail.tip":"PlumeTip"}.get(name,name)
    if name.startswith("Hand."):return "Joined hooves"
    return {"Root":"Base","Tail":"Tail.0","Tail.mid":"Tail.2","Tail.tip":"Tail.3",
            "Mane":"Mane.02","Mane.tip":"Mane.02.tip","Forelock":"Mane.01","Forelock.tip":"Mane.01.tip"}.get(name,name)

def quiet_motion(name, target, times, who, stance):
    phase = 2*np.pi*times/times[-1]
    side = -1 if name.endswith("R") else 1
    bias = {"Noir":.72,"Celeste":1.07,"Elsie":1.18,"Phoebe":.93}[who]
    amplitude = 0
    if name.startswith(("Tail","Mane","Forelock")):amplitude = 1.7 if "tip" in name else .65
    elif name.startswith("Ear."):amplitude = 2.6*side
    elif name=="Head":amplitude = 1.1
    elif name in ("Chest","Breath","Neck") or name.startswith(("Shoulder.","UpperArm.","Forearm.","Hand.")):amplitude=.42
    orient=Rotation.from_rotvec((amplitude*bias*np.sin(phase+(.8 if side<0 else 0))*np.pi/180)[:,None]*unit(np.array([.25,.64,.82]))).as_matrix()
    move=np.tile(np.eye(4),(len(times),1,1));move[:,:3,:3]=orient
    center=target[:3,3]
    move[:,:3,3]=center-np.einsum("nij,j->ni",orient,center)
    if amplitude:move[:,1,3]+=.0025*bias*np.sin(phase*2)
    return move

def personalize(source, output, wardrobe, who, stance):
    root=wardrobe.parent.parent
    rev={"Celeste":"-v2","Elsie":"-v3"}.get(who,"") if stance=="Classic" else ""
    folder=root/(who+"-3D")/(who+"-"+stance+rev)
    native=folder/(who+("-Upright" if stance=="Upright" else "")+".glb")
    r=Rig(source); bind,delta=pose_matrices(r,native_shapes(native),who,stance)
    path=folder/"Idle"/(who+"-"+stance+"-Idle.glb")
    if path.is_file():
        times,blink,animated=native_samples(path)
    else:
        length, blink_time=STATIC_LOOPS[who]
        times=np.linspace(0,length,round(length*24)+1,dtype="f")
        blink=np.clip(1-np.abs((times-blink_time)/.14),0,1)
        animated=None

    w=Writer(r.g,r.b)
    anim={"name":"Idle","channels":[],"samplers":[]}
    def add(node,path,values):
        values=np.array(values,dtype="f")
        if values.ndim==1:values=values[:,None]
        # The authored loop includes its last, matching sample.
        values[-1]=values[0]
        static=np.max(np.abs(values-values[0]))<.000012
        ts,vs=(times[[0,-1]],values[[0,-1]]) if static else (times,values)
        width={"rotation":"VEC4","translation":"VEC3","scale":"VEC3","weights":"SCALAR"}[path]
        inp=w.array(ts,"SCALAR",limits=True);out=w.array(vs,width)
        anim["channels"].append({"sampler":len(anim["samplers"]),"target":{"node":node,"path":path}})
        anim["samplers"].append({"input":inp,"output":out,"interpolation":"LINEAR"})

    poses={}
    for j in r.order:
        name=r.names[j];base=delta[name]@bind[name]
        if animated is None:motion=quiet_motion(name,base,times,who,stance)
        else:motion=animated.get(source_control(name,who),np.broadcast_to(np.eye(4),(len(times),4,4)))
        poses[name]=motion@base
        local=np.linalg.inv(poses[r.names[r.parent[j]]])@poses[name] if r.parent[j]>=0 else poses[name]
        linear=local[:,:3,:3]
        scales=np.linalg.norm(linear,axis=1)
        q=Rotation.from_matrix(linear/scales[:,None,:]).as_quat()
        # Keep adjacent quaternion samples on the same hemisphere.
        sign=np.r_[1,np.cumprod(np.where((q[:-1]*q[1:]).sum(1)<0,-1,1))]
        for kind,vals in [("translation",local[:,:3,3]),("rotation",q*sign[:,None]),("scale",scales)]:
            add(r.ids[j],kind,vals)
    for i,n in enumerate(r.nodes):
        if n["name"] in ("GazeL","GazeR","LidsL","LidsR"):
            add(i,"weights",blink)
    # VFX mounts that only appear in emotes retain the hidden rest value.
    for ch in r.clips["Idle"]["channels"]:
        tgt=ch["target"]
        if tgt["node"] in r.ids or tgt["path"]=="weights":continue
        s=r.clips["Idle"]["samplers"][ch["sampler"]]
        val=access(r.g,r.b,s["output"])[0]
        add(tgt["node"],tgt["path"],np.tile(val,(len(times),1)))
    index=next(i for i,a in enumerate(w.g["animations"]) if a["name"]=="Idle")
    w.g["animations"][index]=anim
    w.g["asset"].setdefault("extras",{})["profileIdle"]=str((path if path.is_file() else native).relative_to(root))
    w.save(output)
