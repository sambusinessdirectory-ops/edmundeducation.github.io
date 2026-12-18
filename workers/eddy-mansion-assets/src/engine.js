import * as T from 'three'
import {areaAt,H,travel} from './plan.js'

const {clamp,damp,lerp}=T.MathUtils
const Vec=T.Vector3
const angleCost=theta=>.48*theta+.39*Math.max(0,theta-.62)
// The tour's portalling changes mesh draw groups, so keep an independent, read-only
// triangle index for camera stops and step heights. House batches are in world space.
export function geometryProbe(scene){
  const cells=[],size=384
  const a=new Vec(),b=new Vec(),c=new Vec(),point=new Vec(),ray=new T.Ray()
  for(const m of scene.children){
    const g=m.geometry
    if(!m.isMesh||!g?.index||!g.attributes.position||!g.attributes.style)continue
    const vertices=g.attributes.position.array, ids=g.index.array
    const boxes=[]
    for(let i=0;i<ids.length;i+=size){
      const box=new T.Box3(),end=Math.min(ids.length,i+size)
      for(let j=i;j<end;j++)box.expandByPoint(a.fromArray(vertices,3*ids[j]))
      boxes.push({box,start:i,end})
    }
    g.computeBoundingBox()
    cells.push({boxes,vertices,ids,bounds:g.boundingBox})
  }
  const target=new Vec(),region=new T.Box3()
  return (from,dir,len)=>{
    ray.set(from,dir)
    target.copy(from).addScaledVector(dir,len)
    region.makeEmpty().expandByPoint(from).expandByPoint(target)
    for(const {boxes,vertices,ids,bounds} of cells){
      if(!bounds.intersectsBox(region))continue
      for(const {box,start,end} of boxes){
        if(!region.intersectsBox(box)||!ray.intersectsBox(box))continue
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
export async function loadFamily(pack,scene,audio,cast,initial){
  const actor=new T.Group()
  actor.name='Family'
  const pool=shadow(actor,1.85,1.30,.38)
  const contacts=[0,1].map(()=>shadow(actor,.69,.62,.65))
  scene.add(actor)
  const light=lighting(scene)
  const loaded=new Map(),loading=new Map()
  if(initial)loaded.set(initial.profile.name,initial)
  const names=Object.keys(pack.cast)
  const compact=matchMedia('(pointer:coarse)').matches||navigator.deviceMemory<=4
  const limitModels=compact?2:names.length
  let current,requested='',serial=0,gestures,clothing,hooves,mixer,actions,Idle,Walk,Run,stances
  function trim(){
    for(const [n,model] of loaded){
      if(loaded.size<=limitModels)break
      if(n===requested||model===current)continue
      loaded.delete(n);model.dispose()
    }
  }
  function warm(name){
    if(loaded.has(name))return Promise.resolve(loaded.get(name))
    if(!loading.has(name)){
      const job=buildCharacter(pack,name).then(asset=>{
        loaded.set(name,asset);trim()
        return asset
      }).finally(()=>loading.delete(name))
      loading.set(name,job)
    }
    return loading.get(name)
  }
  async function choose(name){
    if(!names.includes(name))return false
    const ticket=++serial
    requested=name
    const model=await warm(name)
    if(ticket!==serial)return false
    if(current===model)return true
    if(current){current.gestures.reset();actor.remove(current.body)}
    current=model
    ;({gestures,clothing,hooves,mixer,actions,Idle,Walk,Run,stances}=model)
    for(const st of stances)st.share=st.id===clothing.idlePose?1:0
    actor.add(model.body);light(name);remember('character',name)
    trim()
    return true
  }
  await choose(initial?.profile.name||entry())
  let turning=false,face=false,trackX=0,trackY=0,adjustY=0,wide=0
  let motion=0,pace=0,phase=0,spin=0,stepY=0,dist=2.92,scale=1.09
  let landing=true, lift=0, limit=3, last='',stop=3,pitch=.12
  let active=true,ready=false
  const centre=new Vec(),dir=new Vec(),down=new Vec(0,-1,0),temp=new Vec()
  const api={
    get gestures(){return gestures},
    get clothing(){return clothing},
    get profile(){return current.profile},
    warm,
    choose,
    get readyNames(){return [...loaded.keys()]},
    sizes:[0,0],
    get turning(){return turning},
    turn(on){face=false;turning=on},
    faceCamera(){turning=false;face=true},
    duration(id){return actions[id].getClip().duration},
    get active(){return active},
    set active(value){turning=face=false;active=actor.visible=value;ready=false;gestures.reset()},
    zoom(delta){dist=clamp(dist*Math.exp(delta*.0011),1.68,4.9);last=''},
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
      gestures.reset();ready=true;turning=face=false;landing=true;last='';spin=p.yaw-.49;motion=pace=phase=0;stepY=p.y
      Idle.time=0;Walk.time=0;Run.time=0
    },
    update(dt,p,camera,dx,dz,running){
      if(!ready)api.reset(p)
      const speed=Math.hypot(dx,dz)/Math.max(.0001,dt)
      const moving=speed>.045
      if(turning&&!moving)spin-=dt*Math.PI/6
      if(face&&!moving){
        const a=p.yaw-.45-spin
        spin+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*14))
        if(Math.abs(Math.sin(a*.5))<.008)face=false
      }
      if(moving){
        turning=face=false
        const diff=Math.atan2(dx,dz)-spin
        spin+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*16))
      }
      motion=damp(motion,moving?1:0,15,dt)
      pace=damp(pace,running&&moving?1:0,12,dt)
      const w=motion*(1-pace),j=motion*pace
      const locomotion=gestures.tick(dt,moving)
      const target=clothing.idlePose
      for(const st of stances){
        st.share=damp(st.share,st.id===target?1:0,13,dt)
        if(st.action!==Idle)st.action.time=Idle.time
        st.action.setEffectiveWeight((1-motion)*locomotion*st.share)
      }
      Walk.setEffectiveWeight(w*locomotion);Run.setEffectiveWeight(j*locomotion)
      const prevPhase=phase
      if(moving||motion>.03){
        const length=lerp(.58*64/60,1.28*48/60,pace)*scale
        phase+=dt*(moving?clamp(speed/length,.35,2.28):1.05*motion)
      }
      // Match right-foot support on both loops so a Shift change keeps the planted foot.
      Walk.paused=Run.paused=true
      Walk.time=((phase+.25)%4)*64/60
      Run.time=((phase+.125)%5)*48/60
      mixer.update(dt)
      actor.rotation.y=spin
      const id=areaAt(p)
      const stairs=id==='steps'||id==='stair'||(p.y>0&&p.y<H)||(id==='music'&&p.y<0)
      const sig=[p.x,p.z,p.y,p.yaw,p.pitch,dist,camera.aspect].join(',')
      if(last!==sig){
        last=sig
        if(stairs){
          const hit=cast(temp.set(p.x,p.y+.24,p.z),down,.50)
          stepY=hit<.495?p.y+.24-hit:p.y
        }else stepY=p.y
        const d=dist*(camera.aspect<.8?1.11:1)
        const X=Math.sin(p.yaw),Z=Math.cos(p.yaw)
        const base=clamp(.24-p.pitch,-.055,1.28)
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
      actor.position.set(p.x,stepY+.002,p.z)
      actor.updateMatrixWorld(true)
      const f=hooves.map(o=>actor.worldToLocal(o.getWorldPosition(new Vec())))
      clothing.drape(hooves,f,dt,1-(1-motion)*locomotion)
      if(moving&&locomotion>.4){
        const index=contact(prevPhase,phase,pace)
        if(index!==null){
          const hoof=hooves.find(o=>o.name.endsWith(index))
          if(hoof){
            const point=hoof.getWorldPosition(new Vec())
            audio.step(point.x,stepY,point.z,pace)
          }
        }
      }
      const floor=Math.max(0,Math.min(...f.map(a=>a.y))-.127)
      pool.position.set((f[0].x+f[1].x)*.38,.008,.035+(f[0].z+f[1].z)*.35)
      pool.material.uniforms.strength.value=Math.max(.045,.38-floor)
      f.forEach((a,i)=>{
        const m=contacts[i];m.position.set(a.x,.01,a.z+.052)
        m.material.uniforms.strength.value=.62*clamp(1-(a.y-.12)*6,0,1)
      })
      centre.set(p.x,p.y+.86,p.z)
      const h=Math.cos(pitch)*stop
      const wizard=clothing.wardrobe.hat==='Wizard',cowboy=clothing.wardrobe.hat==='Cowboy'
      const high=['VictoryJump','StarHop','HeartEyes'].includes(gestures.current?.id)
      const headroom=(wizard?.245:cowboy?.06:0)+(high?.167:0)
      adjustY=landing?headroom:damp(adjustY,headroom,9,dt)
      const mobile=api.sizes[1]>0
      const xOffset=api.sizes[0]*.49,yOffset=mobile?(api.sizes[1]-62)*.49:0
      trackX=damp(trackX,xOffset,22,dt);trackY=damp(trackY,yOffset,22,dt)
      if(Math.abs(trackX-xOffset)<.3)trackX=xOffset
      if(Math.abs(trackY-yOffset)<.3)trackY=yOffset
      camera.position.set(p.x+Math.sin(p.yaw)*h,centre.y+adjustY+Math.sin(pitch)*stop,p.z+Math.cos(p.yaw)*h)
      camera.rotation.set(-pitch,p.yaw,0,'YXZ')
      const lens=54+Math.max(0,1-camera.aspect)*10+Math.min(24,Math.max(0,2.21-stop)*21)
      const extra=(wizard?7:0)+(high?7:0)+(gestures.current?.id==='HeartEyes'?5:0)
      const mobileView=mobile?Math.max(15,(wizard?31:22)+Math.min(9,Math.max(0,660-innerHeight)*.04)):0
      wide=landing?extra+mobileView:damp(wide,extra+mobileView,13,dt)
      landing=false
      if(Math.abs(wide-extra-mobileView)<.01)wide=extra+mobileView
      const fov=Math.min(lens+wide,112)
      camera.fov=fov
      if(trackX||trackY)camera.setViewOffset(innerWidth,innerHeight,trackX,trackY,innerWidth,innerHeight)
      else if(camera.view?.enabled)camera.clearViewOffset()
      else camera.updateProjectionMatrix()
      return {x:camera.position.x,z:camera.position.z,y:p.y}
    }
  }
  return api
}
