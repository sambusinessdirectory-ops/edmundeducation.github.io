import {interactive} from './living.js'
import {studyMarkers} from './books.js'
import {animateRooms} from './rooms.js'
import {controls} from './collection.js'
import {loadFamily,entry,geometryProbe} from './engine.js'
import {family} from './vault.js'
import {buildCharacter} from './character.js'
import {characterMenu} from './chooser.js'
import {footsteps} from './sound.js'
import {scene} from './model.js'
import {views,closeups} from './views.js'
import * as T from 'three'
import {H,mid,areas,doors,places,areaAt,travel} from './plan.js'
import {render,captureInteriors,adjustWork,relief,reusingRoom} from './model.js'
import {governor,frameMeter} from './pacing.js'

const el=id=>document.getElementById(id),canvas=el('world'),plan=el('plan')
const pace=governor(),meter=frameMeter()
const pad=i=>String(i+1).padStart(2,'0')
const pose={x:0,y:0,z:0,yaw:0,pitch:0}
let current=-1,marker='',dirty=true,keys=new Set(),drag=null,joy=[0,0],moving=false
let renderer,camera,game,drawer,chooser,actionsUI,marks
const audio=footsteps(el('sound'))
const view=el('mode'),run=el('sprint')
function switchView(play){
  if(!game)return
  if(!play&&drawer?.open)drawer.panel('')
  game.active=play
  camera.clearViewOffset()
  view.title=(play?'First person':'Play as '+game.profile.name)+' (V)'
  view.setAttribute('aria-label',view.title)
  view.querySelector('span').textContent=play?'First person':'Play as '+game.profile.name
  view.setAttribute('aria-pressed',String(play))
  document.body.classList.toggle('tour',!play)
  if(play){pose.pitch=.09;game.reset(pose)}
  else{pose.pitch=0;camera.fov=64+Math.max(0,1.6-camera.aspect)*17;camera.updateProjectionMatrix()}
  resize();dirty=true
}
function rotate(){
 if(!game||plan.open)return
 if(!game.active)switchView(true)
 release();hint()
 game.turn(!game.turning)
}
const spinButton=el('rotate')
spinButton.onclick=rotate
view.onclick=()=>switchView(!game.active)
run.onclick=()=>run.setAttribute('aria-pressed',String(run.getAttribute('aria-pressed')!=='true'))
canvas.addEventListener('wheel',e=>{
 if(!game?.active||plan.open||actionsUI?.talking||e.ctrlKey)return
 e.preventDefault();game.zoom(e.deltaY*(e.deltaMode?14:1))
},{passive:false})
import {houseSteps,roomsInView,planView,links} from './model.js'
import {bindBake} from './atlas.js'
import {baked} from './resources.js'
import {loadScene,thumbs,promote} from './delivery.js'
const options=el('options')
const compact=matchMedia('(pointer:coarse)').matches || (navigator.deviceMemory||8)<6
const names={full:'Original',balanced:'Balanced',light:'Light'}
let quality=compact?'balanced':'full'
try{
 const choice=localStorage.getItem('eddy-render-mode')
 if(Object.hasOwn(names,choice))quality=choice
}catch{}
let available=false,failed=false,pipeline,progress=0,stage=0,hold=0,requested=0,streamed=false
const warmed=new Set()
const pause=()=>new Promise(r=>setTimeout(r,0))
const frame=()=>new Promise(requestAnimationFrame)
function steerCamera(){
 camera.position.set(pose.x,pose.y+1.63,pose.z)
 camera.rotation.set(pose.pitch,pose.yaw,0,'YXZ')
}
function group(id){return id==='steps'||id==='gallery'?'hall':id}
function around(id){
 const ids=new Set([id])
 for(const [a,b] of links){
  if(a===id)ids.add(b)
  if(b===id)ids.add(a)
 }
 return ids
}
function loadStatus(){
 const amount=Math.min(99,Math.floor(progress*62+stage*36+1))
 el('bar').style.transform='scaleX('+amount/100+')'
 el('percent').textContent=amount+'%'
 el('meter').setAttribute('aria-valuenow',amount)
}
function mark(label,value){
 stage=value
 el('status').textContent=label
 loadStatus()
}
function prepare(ids){
 const need=new Set()
 for(const key of ids)if(!warmed.has(key)&&bindBake(key))need.add(key)
 if(need.size){
  const player=scene.getObjectByName('Family')
  const visible=player?.visible
  if(player)player.visible=false
  try{captureInteriors(renderer,need)}finally{if(player)player.visible=visible}
  for(const key of need)warmed.add(key)
  dirty=true
 }
}
function warmLater(){
 if(failed||streamed)return
 const next=Object.keys(baked).find(k=>!warmed.has(k))
 // A stationary frame can pay for one unseen room. Walking never changes
 // the render target size or waits for the entire remote wing to finish.
 if(next && !keys.size&&!drag&&!joy[0]&&!joy[1]&&performance.now()-hold>220){
  prepare([next])
 }
 if(warmed.size===12){
  streamed=true
  canvas.dataset.complete='true'
  performance.mark('mansion-complete')
  el('stream').hidden=true
 }
}
function onSelect(value){
 quality=value
 for(const button of options.querySelectorAll('[data-mode]'))button.setAttribute('aria-pressed',String(button.dataset.mode===quality))
 canvas.dataset.quality=quality
}
async function init(){
 if(!canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'}))throw Error('WebGL 2 is unavailable. Turn on hardware acceleration or try another browser.')
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 camera=new T.PerspectiveCamera(64,1,.045,65)
 onSelect(quality)
 resize()
 visitHash()
 steerCamera()
 const first=around(group(areaAt(pose)))
 for(const id of roomsInView(camera,pose))first.add(id)
 // Start only the chosen body in parallel with the high priority rooms.
 const lead=buildCharacter(family,entry()).then(value=>({value}),error=>({error}))
 const astc=compact&&renderer.extensions.has('WEBGL_compressed_texture_astc')&&
   renderer.extensions.get('WEBGL_compressed_texture_astc')?.getSupportedProfiles?.()?.includes('ldr')!==false
 pipeline=loadScene([...first],p=>{progress=p;loadStatus()},map=>{
   renderer.initTexture(map)
   if(map.isCompressedTexture){
     const gl=renderer.getContext()
     if(gl.getError()!==gl.NO_ERROR)throw Error('Using original lighting')
   }
 },!!astc)
 performance.mark('mansion-start')
 await pipeline.ready
 mark('Preparing the rooms',.12)
 await frame()
 for(const step of houseSteps(false,compact)){
  mark('Preparing the rooms',.12+step*.034)
  await pause()
 }
 // Probe positions and indices before compact GPU uploads release attributes.
 const cast=geometryProbe(scene)
 performance.mark('mansion-geometry')
 mark('Lighting the rooms',.57)
 await pipeline.waitFor(first)
 pipeline.stopMeter()
 progress=1
 // Prewarm already delivered rooms before handing off controls. Under a slow
 // connection the remaining files continue independently of the first view.
 const initial=[...new Set([...first,...Object.keys(baked)])]
 for(let i=0;i<initial.length;i++){
  prepare([initial[i]])
  mark('Finishing the reflections',.6+.37*(i+1)/initial.length)
  if(i%2===0)await frame()
 }
 if(failed)return
 mark('Welcoming '+entry(),.98)
 const arriving=await lead
 if(arriving.error)throw Error('Could not load the character. Please check your connection and try again.',{cause:arriving.error})
 game=await loadFamily(family,scene,audio,cast,arriving.value,pose)
 marks=studyMarkers(scene.getObjectByName('Family'))
 actionsUI=interactive(game,pose,{release,hint,redraw(){dirty=true},visit(o,at){
   clearTimeout(change)
   plan.close();chooser.hide();release()
   if(!game.active)switchView(true)
   Object.assign(pose,at,{pitch:.015})
   game.reset(pose);game.focusBook(o)
   history.replaceState(null,'','#'+o.room)
   el('veil').style.opacity='0'
   identify();dirty=precise=true;hint()
 }})
 const {icons,cast:friends}=family
  drawer=controls(game,{icons,enter(){
    chooser?.hide()
    if(plan.open)plan.close()
    release()
    if(!game.active)switchView(true)
    document.body.classList.remove('quiet')
    hint()
  }})
  chooser=characterMenu(game,friends,()=>{
    if(drawer.open)drawer.panel('')
    if(!game.active)switchView(true)
    document.body.classList.remove('quiet')
    release();hint()
  },()=>{
    drawer.sync();release();identify();dirty=precise=true
    history.replaceState(null,'','#'+places[current][0])
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el('veil').animate([{opacity:.85},{opacity:0}],{duration:410,easing:'ease-out'})
    spinButton.title=game.turning?'Stop rotation (R)':'Rotate '+game.profile.name+' 360° (R)'
    spinButton.setAttribute('aria-label',spinButton.title)
  })

 switchView(true)
 initDetails(thumbs)
 window.addEventListener('hashchange',visitHash)
 visitHash()
 steerCamera()
 const sight=roomsInView(camera,pose)
 await pipeline.waitFor(sight)
 prepare(sight)
 available=true
 el('tour').inert=false
 el('stream').hidden=warmed.size===12
 pipeline.full.catch(showError)
 requestAnimationFrame(tick)
}
function showError(err){
 if(failed)return
 failed=true;available=false
 console.error(err)
 release()
 if(plan.open)plan.close()
 if(options.open)options.close()
 el('tour').inert=true
 window.mansionError(err?.message||'Please reload the mansion.')
}
function missing(ids){
 return [...ids].filter(key=>!warmed.has(key))
}
async function finishView(ids){
 const token=++requested
 promote(ids)
 const msg=setTimeout(()=>{if(!failed&&requested===token)el('opening').hidden=false},220)
 try{
  await pipeline.waitFor(ids)
  if(requested===token&&!failed){
   prepare(ids)
   dirty=true
  }
 }catch(e){showError(e)}
 finally{
  clearTimeout(msg)
  if(requested===token)el('opening').hidden=true
 }
}
function settings(){
 chooser?.hide()
 if(drawer?.open)drawer.panel('')
 release()
 if(options.open)options.close()
 else{actionsUI?.renderRoom();options.showModal()}
}
el('settings').onclick=settings
el('closeSettings').onclick=settings
options.addEventListener('click',e=>{
 if(e.target!==options)return
 const b=options.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)options.close()
})
for(const b of options.querySelectorAll('[data-mode]'))b.onclick=()=>{
 onSelect(b.dataset.mode)
 try{localStorage.setItem('eddy-render-mode',quality)}catch{}
 resize()
}
const plans=el('details')
function loadPreviews(){
 for(const image of plans.querySelectorAll('img[data-src]')){
  image.src=image.dataset.src
  delete image.dataset.src
 }
}

function visitHash(){
 chooser?.hide()
 if(drawer?.open)drawer.panel('')
 precise=true
 clearTimeout(change)
 if(plan.open)plan.close()
 release()
 el('veil').style.opacity='0'
 const id=location.hash.slice(1)
 if(Object.hasOwn(views,id)){
   if(game)switchView(false)
   const [x,y,z,yaw,pitch]=views[id]
   Object.assign(pose,{x,y,z,yaw,pitch})
   dirty=true;identify()
 }else go(Math.max(0,places.findIndex(p=>p[0]===id)),false)
}
let viewportW=0,viewportH=0
function resize(){
  pace.pause()
  if(!camera||failed)return
  // During rotation, mobile browsers can briefly include the outgoing controls
  // in innerWidth. Use the fixed canvas box after layout and follow its final size.
  const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight
  viewportW=w;viewportH=h
  // Only a viewport change can resize the framebuffer. Walk, drag and idle use identical settings.
  const [limit,pixels]=quality==='full'?[2.5,9600000]:quality==='balanced'?[2,3350000]:[1.25,1800000]
  const dpr=Math.min(window.devicePixelRatio||1,limit)
  const max=renderer.capabilities.maxTextureSize
  renderer.setPixelRatio(Math.min(dpr,Math.max(quality==='full'?1:.6,Math.sqrt(pixels/(w*h))),max/w,max/h))
  renderer.setSize(w,h,false)
  camera.aspect=w/h;camera.fov=64+Math.max(0,1.6-camera.aspect)*17
  camera.updateProjectionMatrix()
  dirty=true
}
function identify(){
  let id=areaAt(pose),l=pose.y>mid
  const str=id+l
  if(marker===str)return
  marker=str
  const i=id==='steps'?l?9:0:places.findIndex(p=>p[0]===id)
  current=Math.max(i,0)
  el('name').textContent=id==='steps'?'Grand Staircase':places[current][1]
  el('level').textContent=(id==='steps'||id==='stair')&&pose.y>0&&pose.y<H?'Between floors':l?'Upper floor':'Ground floor'
  el('idx').textContent=pad(current)
}
let change
function go(i,fade=true){
  clearTimeout(change)
  if(plan.open)plan.close()
  release()
  const visit=()=>{
    precise=true
    const [id,title,l,x,z,yaw,pitch]=places[(i+places.length)%places.length]
    Object.assign(pose,{x,z,y:l*H,yaw,pitch})
    if(game?.active)game.arrive(pose,id)
    if(fade)history.replaceState(null,'','#'+id)
    dirty=true;identify()
    el('veil').style.opacity='0'
  }
  if(!fade||matchMedia('(prefers-reduced-motion: reduce)').matches)return visit()
  el('veil').style.opacity='1'
  change=setTimeout(visit,148)
}
function hint(){hold=performance.now();if(!moving){el('touchHint').hidden=true;moving=true;el('hints').style.opacity='0'}}
function look(dx,dy){
  game?.freeCamera()
  if(game?.turning)game.turn(false)
  pose.yaw+=dx;pose.pitch=T.MathUtils.clamp(pose.pitch+dy,-1.38,1.38)
  dirty=true
}
let previous=0,precise=true,pending=false
function tick(t){
  if(!available||failed)return
  try{update(t)}catch(e){showError(e)}
}
function update(t){
  if(document.hidden||actionsUI?.modal){pace.pause();previous=t;requestAnimationFrame(tick);return}
  warmLater()
  const observe=!plan.open&&!options.open&&!pending&&el('loading').hidden
  if(!observe)pace.pause()
  const dt=Math.min(.16,(t-previous)*.001);previous=t
  if(animateRooms(dt))dirty=true
  const play=game.active, beforeX=pose.x,beforeZ=pose.z
  const running=keys.has('ShiftLeft')||keys.has('ShiftRight')||run.getAttribute('aria-pressed')==='true'
  if(!plan.open&&!options.open&&!pending&&!actionsUI?.talking){
    let forward=keys.has('KeyW')-keys.has('KeyS')-joy[1],right=keys.has('KeyD')-keys.has('KeyA')+joy[0]
    const pan=keys.has('ArrowLeft')-keys.has('ArrowRight'),tilt=keys.has('ArrowUp')-keys.has('ArrowDown')
    if(pan||tilt){look(pan*dt*1.7,tilt*dt*1.36);hint()}
    if(forward||right){
      if(play&&game.life.current.rest){
        game.life.stand()
      }else{
      if(play)game.gestures.stop()
      const speed=dt*(play?(running?2.06:.94):(running?4.28:2.32))/Math.max(1,Math.hypot(forward,right))
      const c=Math.cos(pose.yaw),s=Math.sin(pose.yaw)
      ;(play?game.life.move:travel)(pose,(right*c-s*forward)*speed,(-forward*c-right*s)*speed)
      dirty=true;hint()
      }
    }
  }
  if(dirty||pending||((play||game.life.show)&&!plan.open&&!options.open)){
    let at=pose
    if(play){
      game.sizes=drawer.sizes
      at=game.update(dt,pose,camera,pose.x-beforeX,pose.z-beforeZ,running)
    }
    else{
      audio.firstPerson(pose,Math.hypot(pose.x-beforeX,pose.z-beforeZ),running)
      camera.position.set(pose.x,pose.y+1.63,pose.z)
      camera.rotation.set(pose.pitch,pose.yaw,0,'YXZ')
    }
    if(spinButton.getAttribute('aria-pressed')!==String(game.turning)){
      spinButton.setAttribute('aria-pressed',String(game.turning))
      const title=game.turning?'Stop rotation (R)':'Rotate '+game.profile.name+' 360° (R)'
      spinButton.title=title;spinButton.setAttribute('aria-label',title)
    }
    drawer.update()
    const fps=observe?pace.sample(t,reusingRoom):0
    if(observe&&pace.tier!==relief)adjustWork(pace.tier)
    meter(fps,relief,canvas)
    const sight=planView(camera,at)
    if(!streamed){
      const ids=sight.ids
      if(!pending){
       const unlit=missing(ids)
       if(unlit.length){
        const active=group(areaAt(pose))
        promote([...around(active),...unlit])
        if(precise||unlit.includes(active)){
          pending=true
          finishView(ids).finally(()=>{pending=false})
        }else{
          prepare(unlit)
        }
       }
      }
      if(pending){requestAnimationFrame(tick);return}
    }
    precise=false
    const visible=sight.ids
    game.others(dt,pose,visible,sight)
    marks(dt,pose,visible,game.life.showBooks)
    actionsUI.update()
    render(renderer,camera,at,sight)
    actionsUI.track(camera)
    identify()
    dirty=false
    if(!canvas.dataset.ready){
      canvas.dataset.ready='true'
      performance.mark('mansion-ready')
      el('bar').style.transform='scaleX(1)'
      el('percent').textContent='100%'
      el('loading').classList.add('arrived')
      window.dismissIntro=setTimeout(()=>{el('loading').hidden=true},450)
      setTimeout(()=>el('touchHint').hidden=true,6900)
      canvas.focus({preventScroll:true})
      setTimeout(hint,10500)
    }
  }else pace.pause()
  requestAnimationFrame(tick)
}
const tabs=[...el('tabs').children]
const mapHelp=el('help').textContent
function initDetails(thumbnails){
  for(const [id,title,room] of closeups){
    const item=document.createElement('button')
    item.dataset.view=id
    item.innerHTML='<span></span><strong></strong><small></small>'
    item.querySelector('strong').textContent=title
    item.querySelector('small').textContent=room
    if(thumbnails?.[id]){
      const photo=new Image();photo.dataset.src=thumbnails[id];photo.alt='';photo.decoding='async'
      item.firstChild.append(photo)
    }
    item.onclick=()=>{
      history.replaceState(null,'','#'+id)
      visitHash()
    }
    el('details').append(item)
  }
}
function drawMap(f){
  tabs.forEach((b,j)=>{b.classList.toggle('on',j===f);b.setAttribute('aria-pressed',f===j)})
  el('sheet').hidden=f===2
  el('details').hidden=f!==2
  el('help').textContent=f===2?'Select a detail to visit it. Drag to look around or use WASD to walk from that spot. Press H for an unobstructed view.':mapHelp
  plan.scrollTop=0
  if(f===2){loadPreviews();return}
  const selected=f?['master','guest','study','stair']:['west','east','music','bar','library','cards','stair']
  const rect=([a,b,c,d],fill='#544a3e',line='#c8b598')=>'<rect x="'+a+'" y="'+c+'" width="'+(b-a)+'" height="'+(d-c)+'" fill="'+fill+'" stroke="'+line+'" stroke-width=".122"/>'
  let svg=rect(areas.hall)
  for(const k of selected)svg+=rect(areas[k])
  if(!f){
    svg+='<path d="M8.8 -8.5v-2.7a5 5 0 0 1 10 0v2.7Z" stroke="#c8b598" stroke-width=".12" fill="#544a3e"/>'
    svg+=rect([11,16.6,1.8,7.2],'#403930','#887969')
  }
  if(f)svg+=rect([-3.05,3.05,1.05,6.5],'#2d251f','#9e927c')
  for(let i=0;i<13;i++){
    const y=-2.9+i*3.95/13
    for(let [a,b] of [[-6,-3.05],[-2.08,2.08],[3.05,6]])
      svg+=rect([a,b,y,y+.049],'#9b8c75','none')
  }
  for(let [x,z,axis,w,l] of doors)if(l===f){
    const a=axis==='x'?.162:w/2,b=axis==='z'?.162:w/2
    svg+=rect([x-a,x+a,z-b,z+b],'#544a3e','none')
  }
  if(f)svg+='<text style="font:1px Georgia" fill="#b4a58f" x="14" y="-4">Upper floor</text>'
  const list=el('rooms')
  list.replaceChildren()
  for(let [i,[id,title,l,,,,,x,z]] of places.entries()){
    if(l!==f&&id!=='stair')continue
    const b=document.createElement('button')
    b.innerHTML='<small>'+pad(i)+'</small>'+title
    if(i===current)b.classList.add('on')
    b.onclick=()=>id==='stair'&&f?goUpperStair():go(i)
    list.append(b)
    svg+='<g data-go="'+i+'"><circle cx="'+x+'" cy="'+z+'" r="1.05" fill="'+(i===current?'#f2d19b':'#d8c6a8')+'"/><text x="'+x+'" y="'+(z+.317)+'" fill="#382716">'+pad(i)+'</text></g>'
  }
  if((pose.y>mid?1:0)===f)svg+='<path transform="translate('+pose.x+' '+pose.z+') rotate('+(-pose.yaw*180/Math.PI)+')" d="M0 -.87 .47 .61 0 .38 -.47 .61Z" fill="#f5a85e" stroke="#452f21" stroke-width=".09"/>'
  const d=el('drawing');d.innerHTML=svg
  for(const g of d.querySelectorAll('g[data-go]'))g.onclick=()=>list.children[[...d.querySelectorAll('g[data-go]')].indexOf(g)].click()
  d.setAttribute('viewBox',f?'-24.5 -7.6 40 19':'-24.7 -18.5 45.6 30.2')
}
function goUpperStair(){
  precise=true;release()
  plan.close();Object.assign(pose,{x:-18.35,y:H,z:6.5,yaw:1.57,pitch:-.08});if(game.active)game.reset(pose);identify();dirty=true
}
function toggleMap(){
  chooser?.hide()
  if(drawer?.open)drawer.panel('')
  release()
  if(plan.open)plan.close()
  else{drawMap(+(pose.y>mid));plan.showModal()}
}
function fullscreen(){
  if(document.fullscreenElement)document.exitFullscreen()
  else document.documentElement.requestFullscreen?.().catch(()=>{})
}
function release(){
  keys.clear();drag=null;tap=null;joy=[0,0];el('stick').firstChild.style.transform=''
}
tabs.forEach((b,j)=>b.onclick=()=>drawMap(j))
el('prev').onclick=()=>go(current-1)
el('next').onclick=()=>go(current+1)
el('planBtn').onclick=toggleMap
el('close').onclick=toggleMap
el('full').onclick=fullscreen
if(!document.fullscreenEnabled)el('full').hidden=true
plan.addEventListener('click',e=>{
  const b=plan.getBoundingClientRect()
  if(e.target===plan&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))plan.close()
})
window.addEventListener('keydown',e=>{
  if(actionsUI?.talking||e.defaultPrevented||e.isComposing||e.target?.closest?.('input,textarea,[contenteditable],#study')||!available||options.open||actionsUI?.modal||e.metaKey||e.ctrlKey||e.altKey)return
  if(e.target?.tagName==='SELECT' && !['Escape','KeyC','KeyG','KeyR','KeyH'].includes(e.code))return
  if(!game)return
  if(!plan.open&&chooser?.key(e)){e.preventDefault();return}
  if(!plan.open&&!drawer?.open&&['KeyE','KeyQ'].includes(e.code)){
    e.preventDefault()
    if(!e.repeat){
      chooser.hide()
      if(!game.active)switchView(true)
      actionsUI.use(e.code==='KeyQ')
    }
    return
  }
  if(e.code==='KeyU'&&!e.repeat&&!plan.open){el('sound').click();return}
  if(e.code==='KeyM'&&!e.repeat)toggleMap()
  else if(!plan.open){
    if(e.code==='KeyH'&&!e.repeat){
      if(drawer?.open)drawer.panel('')
      document.body.classList.toggle('quiet')
    }
    if(drawer&&!e.repeat){
      if(e.code==='KeyR')rotate()
      if(e.code==='KeyC')drawer.panel('wardrobe')
      if(e.code==='KeyG')drawer.panel('actions')
      if(e.code==='Escape'){
        if(drawer.open)drawer.panel('')
        else if(game.turning)game.turn(false)
        else game.gestures.stop()
      }
    }
    if(e.code==='KeyV'&&!e.repeat&&game)switchView(!game.active)
    if(e.code==='KeyF'&&!e.repeat)fullscreen()
    if(e.code.startsWith('Arrow'))e.preventDefault()
    keys.add(e.code)
  }
})
window.addEventListener('keyup',e=>{keys.delete(e.code)})
window.addEventListener('blur',release)
window.addEventListener('resize',resize)
const viewportWatch=new ResizeObserver(()=>{
  if(canvas.clientWidth&&canvas.clientHeight&&
     (viewportW!==canvas.clientWidth||viewportH!==canvas.clientHeight))resize()
})
viewportWatch.observe(canvas)
document.addEventListener('visibilitychange',()=>{release();dirty=true})
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault()
 showError(Error('The 3D view was interrupted. Close other graphics-heavy tabs, then try again.'))
})
let tap
canvas.onpointerdown=e=>{
 canvas.focus({preventScroll:true})
 tap=!drag&&e.button===0?e:null
 canvas.setPointerCapture(e.pointerId);drag=e
}
canvas.onpointerup=e=>{
 if(tap?.pointerId===e.pointerId&&e.timeStamp-tap.timeStamp<560)actionsUI?.tap(e,camera)
 tap=null
}
canvas.onpointermove=e=>{
  if(drag?.pointerId!==e.pointerId)return
  if(tap&&Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)>6)tap=null
  const k=e.pointerType==='touch'?.005:.00325
  look((drag.clientX-e.clientX)*k,(drag.clientY-e.clientY)*k)
  drag=e;hint()
}
canvas.onlostpointercapture=()=>{tap=null;drag=null}
const stick=el('stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);steer(e)}
function steer(e){
  let b=stick.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,d=Math.max(34,Math.hypot(x,y))
  joy=[x/d,y/d]
  stick.firstChild.style.transform='translate('+joy[0]*33+'px,'+joy[1]*33+'px)'
}
stick.onpointermove=e=>{if(!actionsUI?.talking&&stick.hasPointerCapture(e.pointerId))steer(e)}
stick.onlostpointercapture=release
init().catch(showError)
