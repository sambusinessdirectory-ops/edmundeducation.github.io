// Homework Adventure mode. The stage borrows the game rig, never its storage,
// location, scene, audio or preference keys. The existing toolbar owns student data.
import * as T from 'three'
import {buildCharacter,lighting} from './character.js'
import {family} from './vault.js'

const parts={bow:'Tie',scarf:'Scarf',cowboy:'Cowboy',wizard:'Wizard',cape:'Cape'}
const knits={'Edmund Navy':'Edmund','Christmas Snowflake':'Nordic','Santa and Tree':'Santa'}
const startYaw=-.38
export function tailored(slot,choice){
 const target=slot==='sweater'?'knit':slot
 if(!choice)return [target,'']
 const piece=choice.part==='edmund'?knits[choice.material]:parts[choice.part]
 const hue=choice.part==='scarf'&&choice.material==='Original Christmas'?'Christmas':choice.material
 if(!piece)throw Error('Missing wardrobe option')
 return [target,piece,choice.part==='cowboy'||slot==='sweater'?null:hue]
}
export async function mountAdventure(host,asset,student,signal,onFailure,mountControls){
 const stage=host.closest('.character-level-stage')
 const life=new AbortController(),active=life.signal
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,15)
 const turn=stage.querySelector('[data-eddy-turn]')
 let hero,renderer,observer,sizer,raf=0,last=0,visible=true,drag,spin,delay=10,action='Idle',height=1.7,eye=.88
 let yaw=startYaw,zoom=1,reach=1
 function close(){
  if(active.aborted)return
  life.abort()
  cancelAnimationFrame(raf);sizer?.disconnect();observer?.disconnect()
  if(turn){turn.hidden=true;turn.setAttribute('aria-pressed','false')}
  if(renderer){renderer.domElement.remove();renderer.dispose();renderer.forceContextLoss()}
  hero?.dispose()
  for(const key of ['ready','interactive','playing','neck','hat','cape','sweater','upright','angle'])delete host.dataset[key]
 }
 if(signal.aborted)return
 signal.addEventListener('abort',close,{once:true})
 try{
  hero=await buildCharacter({...family,school:true},asset.character,active)
  if(active.aborted){hero.dispose();return}
  const {body,gestures,hooves,clothing,stances,Idle,actions,mixer}=hero
  lighting(scene)(asset.character)
  scene.add(body)
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  renderer.setClearColor(0,0)
  renderer.outputColorSpace=T.SRGBColorSpace
  const canvas=renderer.domElement
  const on=(target,type,handler)=>target.addEventListener(type,handler,{signal:active})
  on(canvas,'webglcontextlost',e=>{
   e.preventDefault()
   close();onFailure(Error('3D context lost'))
  })
  canvas.setAttribute('aria-hidden','true')
  canvas.title='左右拖曳，360° 欣賞'+asset.character+'。按兩下即可回正。'
  host.append(canvas);host.dataset.upright=asset.character
  // Give every skinned mesh its resting transform before measuring. Exclude
  // transient stage effects and held wardrobe pieces from the reference size.
  mixer.update(0);body.updateMatrixWorld(true)
  const box=new T.Box3(),part=new T.Box3()
  body.traverseVisible(o=>{
   if(!o.isSkinnedMesh||o.name.startsWith('Effect_'))return
   o.computeBoundingBox()
   part.copy(o.boundingBox).applyMatrix4(o.matrixWorld)
   box.union(part)
  })
  if(!box.isEmpty()){height=box.max.y-box.min.y;eye=box.min.y+height*.5}
  const axis=new T.Vector3(),local=hooves.map(()=>new T.Vector3())
  const choices=Object.keys(actions).filter(n=>n!=='Idle')
  const randoms=choices.filter(n=>!['Walk','Run','DiscoStrutPart1','DiscoStrutPart2'].includes(n))
  // Walk and run are real looping locomotion clips in the mansion. On the
  // homework stage they are bounded previews, returning to the chosen idle.
  let gait=null
  function play(name){
   if(!choices.includes(name))return
   if(gait){gait.act.setEffectiveWeight(0);gait=null}
   gestures.reset()
   if(name==='Run'||name==='Walk'){
    const act=actions[name].reset().play()
    gait={act,age:0,duration:act.getClip().duration*3}
   }else gestures.play(name)
   delay=10;resume()
  }
  function turnTo(end,period){
   drag=null
   spin={start:yaw,difference:end-yaw,t:0,period}
   turn?.setAttribute('aria-pressed','true')
   resume()
  }
  function stopTurn(){
   spin=null;turn?.setAttribute('aria-pressed','false')
  }
  function front(){
   yaw=startYaw+Math.atan2(Math.sin(yaw-startYaw),Math.cos(yaw-startYaw))
   turnTo(startYaw,reduced.matches?.01:.32)
  }
  if(turn){
   turn.hidden=false
   on(turn,'click',()=>{
    if(spin)return front()
    if(reduced.matches)return turnTo(yaw+Math.PI/2,.01)
    const distance=startYaw-yaw
    const drift=Math.atan2(Math.sin(distance),Math.cos(distance))
    turnTo(yaw+Math.PI*2+drift,3.9)
   })
   on(turn,'keydown',e=>{
    if(e.key==='Home'){e.preventDefault();front()}
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return
    e.preventDefault();turnTo(yaw+(e.key==='ArrowRight'?1:-1)*Math.PI/8,reduced.matches?.01:.18)
   })
  }
  on(canvas,'pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   stopTurn()
   drag={x:e.clientX,start:yaw,id:e.pointerId}
   canvas.setPointerCapture(e.pointerId)
  })
  on(canvas,'pointermove',e=>{
   if(e.pointerId!==drag?.id)return
   yaw=drag.start+(e.clientX-drag.x)*Math.PI*2/Math.max(164,host.clientWidth)
   resume()
  })
  on(canvas,'lostpointercapture',()=>{drag=null})
  on(canvas,'dblclick',front)
  async function equip(slot,choice){
   await clothing.apply(...tailored(slot,choice))
   if(active.aborted)return
   host.dataset[slot]=choice?.id||''
   resume()
  }
  function frame(now){
   raf=0
   if(active.aborted||document.hidden||!visible)return
   const dt=last?Math.min(.095,(now-last)/1000):.016
   last=now
   if(spin){
    spin.t=Math.min(1,spin.t+dt/spin.period)
    yaw=spin.start+spin.difference*(.5-.5*Math.cos(Math.PI*spin.t))
    if(spin.t===1)stopTurn()
   }
   if(!gestures.current&&!gait&&!drag&&!spin&&!reduced.matches){
    delay-=dt
    if(delay<=0)play(randoms[Math.floor(Math.random()*randoms.length)])
   }
   let idle=gestures.tick(dt,false)
   if(gait){
    gait.age+=dt
    const w=T.MathUtils.smoothstep(Math.min(gait.age,gait.duration-gait.age),0,.17)
    gait.act.setEffectiveWeight(w);idle=1-w
    if(gait.age>=gait.duration)gait=null
   }
   for(const pose of stances){
    pose.share=T.MathUtils.damp(pose.share,pose.id===clothing.idlePose?1:0,14,dt)
    if(pose.action!==Idle)pose.action.time=Idle.time
    pose.action.setEffectiveWeight(pose.share*idle)
   }
   mixer.update(dt)
   body.rotation.y=yaw
   body.updateMatrixWorld(true)
   hooves.forEach((o,i)=>body.worldToLocal(o.getWorldPosition(local[i])))
   clothing.drape(hooves,local,dt,0)
   const next=gestures.current?.id||gait?.act.getClip().name||'Idle'
   const hat=clothing.wardrobe.hat
   const pad=hat==='Wizard'?.32:hat==='Cowboy'?.095:0
   const bonus=['VictoryJump','StarHop','HypeCheer','ShuffleSpin'].includes(next)?.17:0
   zoom=T.MathUtils.damp(zoom,1+pad+bonus,16,dt)
   reach=T.MathUtils.damp(reach,1+pad+bonus*.62,16,dt)
   const half=height*.62*zoom,side=half*Math.max(1,host.clientWidth/Math.max(host.clientHeight,1))
   const center=eye+(reach-1)*height*.45
   camera.left=-side;camera.right=side;camera.top=half;camera.bottom=-half
   camera.position.set(0,center+.42,6)
   camera.lookAt(axis.set(0,center,0));camera.updateProjectionMatrix()
   renderer.render(scene,camera)
   host.dataset.ready=''
   if(next!==action||!host.dataset.playing)host.dataset.playing=action=next
   if(spin||drag||!host.dataset.angle)host.dataset.angle=String(Math.round(yaw*180/Math.PI))
   if(!reduced.matches||gait||gestures.current||spin||Math.abs(zoom-1-pad)>.001||stances.some(p=>p.share>.001&&p.share<.999))resume()
   else last=0
  }
  function resume(){
   if(!visible||document.hidden){last=0;return}
   if(!raf&&!active.aborted)raf=requestAnimationFrame(frame)
  }
  function size(){
   if(!host.clientWidth||!host.clientHeight)return
   renderer.setPixelRatio(Math.min(2,devicePixelRatio||1))
   renderer.setSize(host.clientWidth,host.clientHeight,false)
   resume()
  }
  sizer=new ResizeObserver(size);sizer.observe(host)
  observer=new IntersectionObserver(([item])=>{visible=item.isIntersecting;resume()})
  observer.observe(host)
  on(document,'visibilitychange',resume);on(reduced,'change',resume)
  mountControls(stage,{asset,student,clips:choices,play,equip,signal:active})
  host.dataset.interactive=''
  size()
 }catch(error){close();if(!signal.aborted)throw error}
}
