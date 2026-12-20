import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {areaAt,H,travel} from './plan.js'

const {clamp,damp,lerp}=T.MathUtils
const Vec=T.Vector3
const angleCost=theta=>.48*theta+.39*Math.max(0,theta-.62)
// The tour's portalling changes mesh draw groups, so keep an independent, read-only
// triangle index for camera stops and step heights. House batches are in world space.
export function geometryProbe(scene){
  const cells=[],size=3*64
  // Group nearby triangle runs, leaving the actual render and collision
  // indices untouched. A short camera ray can skip whole wings at once.
  function branch(boxes){
    if(boxes.length===1)return boxes[0]
    const box=new T.Box3()
    for(const item of boxes)box.union(item.box)
    if(boxes.length<=8)return {box,children:boxes}
    const span=box.getSize(new Vec())
    const axis=span.x>span.z?(span.x>span.y?'x':'y'):(span.z>span.y?'z':'y')
    const center=o=>o.box.min[axis]+o.box.max[axis]
    boxes.sort((a,b)=>center(a)-center(b))
    const mid=boxes.length>>1
    return {box,children:[branch(boxes.slice(0,mid)),branch(boxes.slice(mid))]}
  }
  const a=new Vec(),b=new Vec(),c=new Vec(),point=new Vec(),ray=new T.Ray()
  for(const m of scene.children){
    const g=m.geometry
    if(!m.isMesh||!g?.index||!g.attributes.position||!g.attributes.style)continue
    const vertices=g.attributes.position.array, ids=m.userData.collision||g.index.array
    delete m.userData.collision
    const boxes=[]
    for(let i=0;i<ids.length;i+=size){
      const box=new T.Box3(),end=Math.min(ids.length,i+size)
      for(let j=i;j<end;j++)box.expandByPoint(a.fromArray(vertices,3*ids[j]))
      boxes.push({box,start:i,end})
    }
    g.computeBoundingBox()
    if(boxes.length)cells.push({root:branch(boxes),vertices,ids})
  }
  const target=new Vec(),region=new T.Box3(),stack=[]
  return (from,dir,len)=>{
    ray.set(from,dir)
    target.copy(from).addScaledVector(dir,len)
    region.makeEmpty().expandByPoint(from).expandByPoint(target)
    for(const {root,vertices,ids} of cells){
      stack.push(root)
      while(stack.length){
        const {box,children,start,end}=stack.pop()
        if(!region.intersectsBox(box)||!ray.intersectsBox(box))continue
        if(children){stack.push(...children);continue}
        for(let i=start;i<end;i+=3){
          a.fromArray(vertices,3*ids[i]); b.fromArray(vertices,3*ids[i+1]);c.fromArray(vertices,3*ids[i+2])
          if(ray.intersectTriangle(a,b,c,false,point)){
            const d=from.distanceTo(point)
            if(d>.012&&d<len)len=d
          }
        }
      }
    }
    return len
  }
}
function shadow(parent,x,z,strength){
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,
    uniforms:{strength:{value:strength}},
    vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float strength;varying vec2 v;void main(){float d=dot(v,v);gl_FragColor=vec4(.085,.038,.015,strength*pow(max(0.,1.-d),2.6));}'
  })
  const m=new T.Mesh(new T.PlaneGeometry(x,z),material)
  m.rotation.x=-Math.PI/2;m.renderOrder=8;parent.add(m);return m
}

import {recall,remember} from './settings.js'
import {contact} from './footing.js'
import {buildCharacter,lighting} from './character.js'
export function entry(){const name=recall('character');return ['Eddy','Phoebe','Noir','Celeste','Elsie'].includes(name)?name:'Eddy'}
import {furniture,drapes,vessels,taken,relief} from './model.js'
import {prepareRig} from './detail.js'
import {createLife,visual,turn,progress} from './life.js'
import {brightness,roomId,zoneId} from './rooms.js'
import {fitExpression,express} from './sipping.js'
import {unpose,poseRest} from './rest.js'
import {glassManager} from './drinks.js'
import {distance} from './paths.js'
import lod from './residents.json'

// Many individual pieces of hair and tack use one skin, material and
// transform. Join compatible siblings before their first draw. Keep every
// vertex, joint, texture and garment morph. Leave animated nodes, faces,
// effects and the independently loaded wardrobe alone.
function batchRig(model){
  if(model.batched)return
  model.batched=true
  const animated=new Set(),groups=new Map()
  for(const act of Object.values(model.actions))
    for(const t of act.getClip().tracks)animated.add(t.name.split('.')[0])
  model.body.children[0].traverseVisible(o=>{
    if(!o.isSkinnedMesh||o.children.length||animated.has(o.name)||o.name.startsWith('Effect_'))return
    const {material:m,geometry:g}=o
    if(!g.index||g.groups.length||Array.isArray(m)||m.transparent||/smile|eyes|lid|brows|face/i.test(m.name))return
    // Only wardrobe channels that are driven in unison may be joined.
    if(Object.keys(o.morphTargetDictionary||{}).some(k=>k!=='Tucked'&&!/Under.?.?brim/i.test(k)))return
    o.updateMatrix()
    const key=JSON.stringify([o.parent.id,m.id,o.skeleton.uuid,o.bindMatrix.elements,o.matrix.elements,
      o.morphTargetDictionary,o.morphTargetInfluences,g.morphTargetsRelative,Object.keys(g.morphAttributes),
      Object.entries(g.attributes).map(([k,a])=>[k,a.itemSize,a.array.constructor.name,a.normalized])])
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(o)
  })
  for(const nodes of groups.values()){
    if(nodes.length<2)continue
    const combined=mergeGeometries(nodes.map(o=>o.geometry))
    if(!combined)continue
    // GLTF stores deltas. Preserve this flag explicitly after concatenation
    // or the hat morph will replace the entire mane with its offsets.
    combined.morphTargetsRelative=nodes[0].geometry.morphTargetsRelative
    // The wardrobe may retain a reference for a synchronized morph. Do
    // not leave the unmerged vertex arrays attached to those references.
    for(const o of nodes){
      o.geometry=combined
      if(o!==nodes[0])o.removeFromParent()
    }
  }
}

export async function loadFamily(pack,scene,audio,cast,initial,pose){
  const family=new T.Group()
  family.name='Family';scene.add(family)
  const life=createLife(pack.cast,furniture,drapes)
  const glasses=glassManager(vessels,taken)
  const light=lighting(scene)
  Object.assign(pack.assets,lod.assets)
  const compact=matchMedia('(pointer:coarse)').matches||navigator.deviceMemory<=4
  const loads=new Map(),full=new Map()
  let serial=0,requested='',current,turning=false,face=false,trackX=0,trackY=0,adjustY=0,wide=0
  let reading=null,landing=true,lift=0,limit=3,last='',stop=3,pitch=.12,dist=2.92,active=true,ready=false
  const centre=new Vec(),dir=new Vec(),down=new Vec(0,-1,0),temp=new Vec()
  const leadLights=scene.children.filter(c=>c.isLight)
  const levels=new Map()
  for(const r of life.everyone){
    const holder=new T.Group()
    holder.name=r.name+' resident'
    holder.userData.resident=true
    holder.visible=false
    family.add(holder)
    const pool=shadow(holder,1.85,1.30,.38)
    Object.assign(r,{holder,pool,feet:[shadow(holder,.69,.62,.65),shadow(holder,.69,.62,.65)],lastStep:'',lag:0})
  }
  const attach=(r,m)=>{
    if(r.model===m)return
    const prior=r.model
    if(prior){
      unpose(prior.body)
      prior.body.removeFromParent()
      const a=prior.gestures.current
      if(a&&m){
        m.gestures.reset();m.gestures.play(a.id)
        m.gestures.current.age=a.age;m.gestures.current.act.time=a.age
      }
    }
    r.model=m
    if(m){
      batchRig(m)
      fitExpression(m.body)
      prepareRig(m)
      r.holder.userData.detail=m.detail
      r.holder.add(m.body)
      for(const st of m.stances)st.share=st.id===m.clothing.idlePose?1:0
      m.Idle.time=r.clock%10
    }else{
      r.holder.visible=false
      delete r.holder.userData.detail
    }
  }
  full.set(initial.profile.name,initial)
  function trim(){
    // A resident's position and activity survive unloading an unseen rig.
    for(const [key,value] of full){
      if(full.size<=(compact?1:2))break
      if(key===current?.name||key===requested)continue
      const r=life.actors.get(key)
      if(r.model===value){
        // Replace a visible rig as soon as its smaller version is ready.
        if(!r.lo&&life.show&&r.holder.visible){
          ambient(r)
          if(r.loading){r.loading.then(trim);continue}
        }
        attach(r,r.lo||null)
      }
      full.delete(key);value.dispose()
    }
  }
  async function warm(name){
    if(!life.actors.has(name))throw Error('Unknown friend')
    if(full.has(name))return full.get(name)
    if(!loads.has(name)){
      const task=buildCharacter(pack,name).then(m=>{
        full.set(name,m)
        if(name!==requested)setTimeout(trim,5000)
        return m
      }).finally(()=>loads.delete(name))
      loads.set(name,task)
    }
    return loads.get(name)
  }
  function ambient(r){
    if(r.lo){attach(r,r.lo);return}
    if(r.loading||performance.now()<r.err)return
    const cast={[r.name]:{...pack.cast[r.name],model:lod.models[r.name]}}
    r.loading=buildCharacter({...pack,cast},r.name).then(m=>{
      r.lo=m
      if(r!==current&&(!r.model||r.model===full.get(r.name)))attach(r,m)
    }).catch(()=>{r.err=performance.now()+10000}).finally(()=>{r.loading=null})
  }
  async function choose(name){
    if(!life.actors.has(name))return false
    const ticket=++serial;requested=name
    const m=await warm(name)
    if(ticket!==serial)return false
    if(current?.name===name)return true
    if(current){
      // A worn outfit can change while the lightweight copy is unloaded.
      if(current.lo){current.lo.dispose();current.lo=null}
      current.p.yaw=pose.yaw;current.p.pitch=pose.pitch
    }
    reading=null
    current=life.transfer(name,pose)
    attach(current,m)
    light(name)
    for(const l of leadLights)levels.set(l,l.intensity)
    remember('character',name)
    turning=face=false;last='';landing=true;ready=true
    current.lastStep=''
    current.lag=0;current.px=current.p.x;current.pz=current.p.z
    trim()
    return true
  }
  await choose(initial.profile.name)
  life.prime()

  function animate(r,dt,dx,dz,running,leading){
    const speed=Math.hypot(dx,dz)/Math.max(.0001,dt)
    const moving=speed>.045&&!r.rest
    if(moving)r.spin=turn(r.spin,Math.atan2(dx,dz),1-Math.exp(-dt*16))
    // Overlay a one-second happy eye hold, restoring the original lid keys
    // before each mixer update. Conversation turns never displace a seated body.
    const now=performance.now(),age=(now-(r.helloAt??-1e5))*.001
    r.helloEyes=age>=0&&age<1.24?Math.min(progress(age/.1),progress((1.24-age)/.14)):0
    const friend=r.partner||(r.helloUntil>now?r.visitor:null)
    let gaze=0
    if(friend&&!r.drink?.sip){
      const here=visual(r),there=visual(friend)
      const aim=Math.atan2(there.x-here.x,there.z-here.z)
      if(!r.rest&&!moving)r.spin=turn(r.spin,aim,1-Math.exp(-dt*6.3))
      else if(r.rest)gaze=clamp(turn(here.spin,aim,1)-here.spin,-.49,.49)
    }
    r.headTurn=damp(r.headTurn||0,gaze,9,dt)
    if(Math.abs(r.headTurn)<.002)r.headTurn=0
    r.motion=damp(r.motion,moving?1:0,15,dt)
    r.pace=damp(r.pace,running&&moving?1:0,12,dt)
    const {motion,pace}=r,prev=r.phase
    if(moving||motion>.03){
      const length=lerp(.58*64/60,1.28*48/60,pace)*1.09
      r.phase+=dt*(moving?clamp(speed/length,.35,2.28):1.05*motion)
    }
    glasses.tick(r,dt)
    const at=visual(r)
    if(!r.holder.visible||!r.model){
      // Do not freeze a gesture timer simply because the door hides its mesh.
      if(r.model?.gestures.live.size){r.model.gestures.tick(dt,moving);r.model.mixer.update(dt)}
      r.emote=''
      return at
    }
    const {hooves,mixer,gestures,clothing,Walk,Run,Idle,stances,body}=r.model
    unpose(body)
    if(r.next&&!r.rest){gestures.play(r.next);r.next='';if(leading)face=true}
    if(r.emote){if(!r.drink)gestures.play(r.emote);r.emote=''}
    const locomotion=gestures.tick(dt,moving||!!r.rest)
    for(const st of stances){
      st.share=damp(st.share,st.id===clothing.idlePose?1:0,13,dt)
      if(st.action!==Idle)st.action.time=Idle.time
      st.action.setEffectiveWeight((1-motion)*locomotion*st.share)
    }
    Walk.setEffectiveWeight(motion*(1-pace)*locomotion)
    Run.setEffectiveWeight(motion*pace*locomotion)
    Walk.paused=Run.paused=true
    Walk.time=((r.phase+.25)%4)*64/60
    Run.time=((r.phase+.125)%5)*48/60
    mixer.update(dt)
    poseRest(body,at,r)
    express(body,r.drink)
    const {holder,pool,feet}=r
    holder.rotation.y=at.spin
    const id=areaAt(r.p),stairs=id==='steps'||id==='stair'||(r.p.y>0&&r.p.y<H)||(id==='music'&&r.p.y<0)
    if(!r.rest&&stairs){
      const key=at.x+','+at.y+','+at.z
      if(r.lastStep!==key){
        const hit=cast(temp.set(at.x,at.y+.24,at.z),down,.50)
        r.step=hit<.495?at.y+.24-hit:at.y;r.lastStep=key
      }
      at.y=r.step
    }
    holder.position.set(at.x,at.y+.002,at.z)
    // Include hats, tails, jumps and both ends of a reclining pose. A returning
    // drink can travel outside this envelope, so let it complete unculled.
    holder.userData.lead=leading
    holder.userData.radius=r.drink&&r.drink.t<.8?0:r.rest?1.95:1.33
    holder.userData.room=zoneId(roomId(r.p))
    holder.updateMatrixWorld(true)
    glasses.fit(r)
    const f=hooves.map(o=>holder.worldToLocal(o.getWorldPosition(new Vec())))
    clothing.drape(hooves,f,dt,Math.max(at.sit,1-(1-motion)*locomotion))
    if(leading&&moving&&locomotion>.4){
      const index=contact(prev,r.phase,pace)
      const hoof=index!==null&&hooves.find(o=>o.name.endsWith(index))
      if(hoof){const p=hoof.getWorldPosition(temp);audio.step(p.x,at.y,p.z,pace)}
    }
    const floor=Math.max(0,Math.min(...f.map(a=>a.y))-.127)
    pool.position.set((f[0].x+f[1].x)*.38,.008,.035+(f[0].z+f[1].z)*.35)
    pool.material.uniforms.strength.value=Math.max(.045,.38-floor)
    if(at.sit){
      pool.position.set(0,.011+at.seat.top-at.y,0)
      pool.material.uniforms.strength.value=.31*at.sit
    }
    f.forEach((a,i)=>{
      const m=feet[i];m.position.set(a.x,.01,a.z+.052)
      m.material.uniforms.strength.value=.62*clamp(1-(a.y-.12)*6,0,1)*(1-at.sit)
    })
    return at
  }
  function others(dt,p,visible,sight){
    const base=brightness(p)
    for(const l of leadLights)l.intensity=levels.get(l)*(.17+.83*base)
    for(const r of life.everyone){
      if(r===current)continue
      const x=r.p.x,z=r.p.z
      life.tick(r,dt)
      const d=distance(p,r.p)
      const near=life.show&&d<19&&(!visible||visible.has(zoneId(roomId(r.p))))
      // Load once in an adjoining room; never stop the navigation clock offscreen.
      if(life.show&&(near||d<5.3)&&!r.model)ambient(r)
      const appeared=!r.holder.visible&&near
      r.holder.visible=!!(r.model&&near)
      r.lag+=dt
      if(!near&&compact&&r.lo&&d>17&&r.lag>.04){
        if(r.model===r.lo)attach(r,null)
        r.lo.dispose();r.lo=null
      }
      // Keep the navigation clock live. Rig sampling for a distant idle
      // resident can run less often than it does for a nearby companion.
      const room=zoneId(roomId(r.p))
      const hidden=sight&&!sight.visible.has(room)
      const distant=relief&&near&&d>7&&!r.rest&&!r.emote&&!r.model?.gestures.current
      const interval=!near ? .13 : distant ? (hidden ? .08 : .038) : 0
      if(appeared||r.drink||r.lag>=interval){
        animate(r,r.lag,r.p.x-(r.px??x),r.p.z-(r.pz??z),false,false)
        r.px=r.p.x;r.pz=r.p.z;r.lag=0
      }
    }
  }
  const api={
    life,glasses,others,
    get gestures(){return current.model.gestures},
    get clothing(){return current.model.clothing},
    get profile(){return current.model.profile},
    warm,choose,
    // One eye-height ray per nearby resident on the contact clock.
    canHear(a,b){
      centre.set(a.x,a.y+1.02,a.z)
      dir.set(b.x,b.y+1.02,b.z).sub(centre)
      const span=dir.length()
      return span>.05&&cast(centre,dir.normalize(),span)>=span-.09
    },
    get readyNames(){return [...full.keys()]},
    sizes:[0,0],
    get turning(){return turning},
    turn(on){face=false;turning=on},
    faceCamera(){turning=false;face=true},
    leaveForAction(id){
      if(!current.rest)return false
      life.stand();current.next=id;return true
    },
    duration(id){return current.model.actions[id].getClip().duration},
    get active(){return active},
    set active(value){turning=face=false;active=value;current.holder.visible=value;ready=false;current.model.gestures.reset()},
    zoom(delta){dist=clamp(dist*Math.exp(delta*.0011),1.68,4.9);last=''},
    beginConversation(){
      const prior={yaw:pose.yaw,goal:current.cameraGoal}
      // Choose one side once. Re-evaluating at the angle boundary can cause flips.
      const other=visual(current.partner),here=visual(current)
      const aim=Math.atan2(other.x-here.x,other.z-here.z)
      current.talkSide=Math.sin(aim-pose.yaw)>=0?1:-1
      current.cameraGoal=null
      reading=null
      return prior
    },
    endConversation(prior){
      pose.yaw=prior.yaw;current.cameraGoal=prior.goal
      last='';landing=true
    },
    focusBook(o){reading=o},
    focusSeat(s){
      reading=null
      turning=face=false
      current.cameraGoal=s.spin+(s.kind==='chair'?.83:.52)
      if(s.kind==='chair')pose.pitch=-.06
    },
    focusBed(){
      const rest=current.rest
      if(rest?.seat.bed)current.cameraGoal=rest.seat.bed.spin+.77
    },
    freeCamera(){current.cameraGoal=null;reading=null},
    // Preserve each authored view by looking for a clear stretch of floor
    // between that viewpoint and its subject, including two shoulder rays.
    arrive(p,id){
      p.pitch=.115
      if(id==='hall')p.z=5.48
      else if(!['garden','music','stair'].includes(id)){
        const origin={...p}
        let best=-Infinity,chosen=origin
        const lens=dist*(innerWidth/innerHeight<.8?1.11:1)
        search:for(const step of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8]){
          const yaw=origin.yaw+step*Math.PI/8,X=Math.sin(yaw),Z=Math.cos(yaw)
          dir.set(X*Math.cos(.125),Math.sin(.125),Z*Math.cos(.125))
          for(const d of [1.75,2.35,1.1,2.9,.5,0]){
            const q={...origin,yaw}
            travel(q,-d*X,-d*Z)
            if(areaAt(q)!==id||Math.abs(q.y-origin.y)>.12)continue
            if(Math.hypot(q.x-origin.x+d*X,q.z-origin.z+d*Z)>.16)continue
            let clearance=lens+.28
            for(const off of [0,-.255,.255]){
              const test=cast(centre.set(q.x+Z*off,q.y+.86,q.z-X*off),dir,clearance)
              clearance=Math.min(clearance,test)
              if(clearance<1.95)break
            }
            const score=Math.min(clearance,lens+.23)*4-Math.abs(step)*.42-Math.abs(d-1.75)*.22
            if(score>best){best=score;chosen=q}
            if(clearance>=lens+.23&&step===0)break search
          }
        }
        Object.assign(p,chosen)
      }
      api.reset(p)
    },
    reset(p){
      reading=null
      life.reset(p)
      const {gestures,Walk,Run,Idle}=current.model
      gestures.reset();ready=true;turning=face=false;landing=true;last=''
      current.cameraGoal=null
      current.lastStep=''
      Idle.time=0;Walk.time=0;Run.time=0
    },
    update(dt,pose,camera,dx,dz,running){
      if(!ready)api.reset(pose)
      const {gestures,clothing}=current.model
      const moving=Math.hypot(dx,dz)>.0004
      if(moving){turning=face=false;current.cameraGoal=null;reading=null}
      if(current.rest&&current.cameraGoal!=null&&!turning)pose.yaw=turn(pose.yaw,current.cameraGoal,1-Math.exp(-dt*4.6))
      if(turning){
        if(current.rest)pose.yaw+=dt*Math.PI/6
        else current.spin-=dt*Math.PI/6
      }
      if(face){
        if(current.rest){pose.yaw=visual(current).spin+.28;face=false}
        else current.spin=turn(current.spin,pose.yaw-.45,1-Math.exp(-dt*14))
      }
      const seated=!!current.rest
      Object.assign(current.p,pose)
      current.holder.visible=true
      life.tick(current,dt)
      if(seated&&!current.rest){current.cameraGoal=null;pose.x=current.p.x;pose.z=current.p.z;pose.y=current.p.y}
      const at=animate(current,dt,dx,dz,running,true)
      const p={...pose,x:at.x,z:at.z,y:at.y-.36*at.lie}
      // Compose a medium two-shot while keeping the boom collision test.
      if(current.partner){
        const other=visual(current.partner),aim=Math.atan2(other.x-at.x,other.z-at.z)
        const side=current.talkSide
        const shift=clamp(1.14-(1-camera.aspect)*.44,.54,1.13)
        const target=aim+Math.PI+side*shift
        p.yaw=turn(p.yaw,target,1-Math.exp(-dt*7))
        pose.yaw=p.yaw
        p.pitch=.04
        p.x+=(other.x-p.x)*.44
        p.z+=(other.z-p.z)*.44
        p.y+=(other.y-p.y)*.45
      }
      const sig=[p.x,p.z,p.y,p.yaw,p.pitch,dist,camera.aspect,at.sit,at.lie,!!current.partner].join(',')
      if(last!==sig){
        last=sig
        const d=(current.partner?Math.max(2.85,dist):dist)*(camera.aspect<.8?1.11:1)
        const X=Math.sin(p.yaw),Z=Math.cos(p.yaw)
        const base=clamp(.24-p.pitch+.19*at.sit+.28*at.lie,-.055,1.28)
        const clearance=(theta,max)=>{
          dir.set(X*Math.cos(theta),Math.sin(theta),Z*Math.cos(theta))
          return clamp(cast(centre,dir,max+.18)-.16,.25,max)
        }
        centre.set(p.x,p.y+.86,p.z)
        let angle=base,reach=clearance(angle,d)
        // Shorten the boom in tight quarters. Only climb when that gives
        // the camera a clearer view of the player than a closer, lower shot.
        if(reach<Math.min(2.5,d)-.04){
          for(const theta of [.31,.48,.65,.82,1.03,1.23,1.4,1.51]){
            if(theta<base+.03)continue
            const hit=clearance(theta,Math.min(d,2.76))
            if(hit-angleCost(theta)>reach-angleCost(angle)){
              angle=theta;reach=hit
            }
            if(reach>2.36)break
          }
        }
        limit=reach;lift=angle
      }
      const raising=lift>pitch
      pitch=landing?lift:damp(pitch,lift,raising?19:7,dt)
      stop=landing?limit:Math.min(limit,damp(stop,limit,7,dt))
      if(Math.abs(lift-pitch)>.008){
        dir.set(Math.sin(p.yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(p.yaw)*Math.cos(pitch))
        const clear=cast(centre.set(p.x,p.y+.86,p.z),dir,stop+.18)-.15
        if(clear<1.22&&raising){pitch=lift;stop=limit}
        else stop=Math.min(stop,Math.max(.55,clear))
      }
      centre.set(p.x,p.y+.86,p.z)
      const h=Math.cos(pitch)*stop
      const wizard=clothing.wardrobe.hat==='Wizard',cowboy=clothing.wardrobe.hat==='Cowboy'
      const high=['VictoryJump','StarHop','HeartEyes'].includes(gestures.current?.id)
      const headroom=(wizard?.245:cowboy?.06:0)+(high?.167:0)
      adjustY=landing?headroom:damp(adjustY,headroom,9,dt)
      const mobile=api.sizes[1]>0
      // On a portrait phone share the frame between the reader and the book.
      const spread=reading&&!mobile?((reading.x-p.x)*Math.cos(p.yaw)-(reading.z-p.z)*Math.sin(p.yaw))*clamp((.86-camera.aspect)*.46,0,.19)*innerWidth:0
      const xOffset=api.sizes[0]*.49+spread,yOffset=current.partner?Math.min(innerHeight*.17,(current.talkHeight||220)*.47):mobile?(api.sizes[1]-62)*.49:0
      trackX=damp(trackX,xOffset,22,dt);trackY=damp(trackY,yOffset,22,dt)
      if(Math.abs(trackX-xOffset)<.3)trackX=xOffset
      if(Math.abs(trackY-yOffset)<.3)trackY=yOffset
      camera.position.set(p.x+Math.sin(p.yaw)*h,centre.y+adjustY+Math.sin(pitch)*stop,p.z+Math.cos(p.yaw)*h)
      camera.rotation.set(-pitch,p.yaw,0,'YXZ')
      const lens=54+Math.max(0,1-camera.aspect)*10+Math.min(24,Math.max(0,2.21-stop)*21)
      const extra=(current.partner?clamp(3+(1-camera.aspect)*24,0,20):0)+(reading?clamp((.82-camera.aspect)*24,0,12):0)+(wizard?7:0)+(high?7:0)+(gestures.current?.id==='HeartEyes'?5:0)
      const mobileView=mobile?Math.max(15,(wizard?31:22)+Math.min(9,Math.max(0,660-innerHeight)*.04)):0
      wide=landing?extra+mobileView:damp(wide,extra+mobileView,13,dt)
      landing=false
      if(Math.abs(wide-extra-mobileView)<.01)wide=extra+mobileView
      const fov=Math.min(lens+wide,112)
      camera.fov=fov
      if(trackX||trackY)camera.setViewOffset(innerWidth,innerHeight,trackX,trackY,innerWidth,innerHeight)
      else if(camera.view?.enabled)camera.clearViewOffset()
      else camera.updateProjectionMatrix()
      return {x:camera.position.x,z:camera.position.z,y:pose.y}
    }
  }
  return api
}
