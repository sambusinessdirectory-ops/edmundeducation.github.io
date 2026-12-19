import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import palettes from './finishes.json'

// The four slots replace mutually exclusive pieces. The cloak is open at the front.
export const pieces={
  Cowboy:['Cowboy hat','hat'], Wizard:['Wizard hat','hat'],
  Scarf:['Christmas scarf','neck'], Tie:['Velvet bow tie','neck'],
  Edmund:['Edmund sweater','knit'],Nordic:['Christmas knit','knit'],
  Santa:['Santa & tree','knit'],Cape:['Wizard cape','cape']
}
export const labels={
  Applause:'Applause',TakeABow:'Take a bow',HypeCheer:'Hype cheer',VictoryJump:'Victory jump',
  HeartEyes:'Heart eyes',WinkStep:'Wink step',LaidBack:'Laid back',Sway:'Sway',Groove:'Groove',
  StarHop:'Star hop',ShuffleSpin:'Shuffle spin',DiscoStrut:'Disco strut',
  DiscoStrutPart1:'Disco · Part 1',DiscoStrutPart2:'Disco · Part 2'
}
const tones={
 'Velvet Red':'#b92239','Black':'#211e28','Burgundy Red':'#702339','Navy Blue':'#1c335c','Orange':'#e28128',
 'Midnight Blue':'#244e82','Darker Navy Blue':'#101e3e','Magical Purple':'#72419c',
 'Ghosty Gray':'#a9a6ae','Mysterious Brown':'#865436','Red Moon':'#d23b32',
 'Christmas':'linear-gradient(125deg,#c11b28 40%,#fff6dc 41% 58%,#126049 59%)',
 'Oat & Mist':'linear-gradient(125deg,#faf1cd 50%,#c2d7da 50%)',
 'Plum & Lilac':'linear-gradient(125deg,#531456 50%,#c697dd 50%)',
 'Black & Cream':'linear-gradient(125deg,#131110 50%,#ffeaca 50%)',
 'Midnight Navy':'#0a2245'
}
import {resource,readBinary,readJSON} from './vault.js'
import {remember,recall} from './settings.js'
const el=id=>document.getElementById(id)
const smooth=t=>{t=T.MathUtils.clamp(t,0,1);return t*t*(3-2*t)}
// A bare character needs only its body. Load the tailored clothing mesh once
// per rig on demand, with independent last-selection-wins handling per slot.
export function dress(pack,body,rig,profile,signal){
 const key=pack.school?null:'outfit.'+profile.name
 const saved=key?recall(key):null
 const wardrobe={},color={},clothes={},maps=new Map(),jobs={},fit=[],curl=[],hem=[]
 let batch=null,up=0,disposed=false,pose=0
 const lifetime=new AbortController()
 const off=()=>lifetime.abort()
 signal?.addEventListener('abort',off,{once:true})
 const arm=new Map()
 rig.traverse(o=>{
  if(o.isBone)arm.set(o.name,o)
  for(const [k,i] of Object.entries(o.morphTargetDictionary||{})){
   if(/Under.?.?brim/i.test(k))fit.push([o,i])
   if(k==='Tucked')curl.push([o,i])
  }
 })
 for(const [id,options] of Object.entries(palettes)){
  const valid=Object.keys(options)
  color[id]=valid.includes(saved?.color?.[id])?saved.color[id]:valid[0]
 }
 if(Number.isInteger(saved?.pose)&&saved.pose>0&&saved.pose<=profile.options.length)pose=saved.pose
 function save(){
   if(key)remember(key,{wardrobe:{...saved?.wardrobe,...wardrobe},color:{...color},pose})
 }
 async function install(){
  const buf=await readBinary(profile.outfit,lifetime.signal)
  const {scene:model}=await new GLTFLoader().parseAsync(buf,'')
  if(disposed){
    model.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
    return
  }
  let skeleton
  model.traverse(node=>{
   if(!node.isSkinnedMesh)return
   const old=node.skeleton
   if(!skeleton){
     const bones=old.bones.map(b=>arm.get(b.name))
     if(bones.some(b=>!b))throw Error('Wardrobe needs matching character rig')
     skeleton=new T.Skeleton(bones,old.boneInverses)
   }
   node.bind(skeleton,node.bindMatrix.clone())
   node.frustumCulled=false
   node.material.side=T.DoubleSide
   node.material.roughness=Math.max(.5,node.material.roughness)
   if(node.material.map)node.material.map.anisotropy=4
  })
  for(const id of Object.keys(pieces)){
   const mesh=clothes[id]=model.getObjectByName('Outfit_'+id)
   if(!mesh)throw Error('Missing '+id)
   mesh.visible=false
  }
  const clasp=model.getObjectByName('Outfit_Collar')
  if(clasp){clothes.Cape.add(clasp);clasp.visible=true}
  clothes.Cape.traverse(o=>{if(o.morphTargetInfluences)hem.push(o.morphTargetInfluences)})
  body.add(model)
 }
 function prepare(){
  if(!batch)batch=install().catch(e=>{batch=null;throw e})
  return batch
 }
 async function fabric(file,mapping){
   const bytes=await resource(pack.finishes[file],lifetime.signal)
   const url=URL.createObjectURL(new Blob([bytes],{type:file.endsWith('.png')?'image/png':'image/jpeg'}))
   try{
    const t=await new T.TextureLoader().loadAsync(url)
    t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
    t.wrapS=t.wrapT=T.RepeatWrapping
    if(mapping?.offset)t.offset.fromArray(mapping.offset)
    if(mapping?.scale)t.repeat.fromArray(mapping.scale)
    return t
   }finally{URL.revokeObjectURL(url)}
 }
 async function apply(slot,id,hue,restore=false){
  const stamp=jobs[slot]=Symbol()
  if(id){
   if(pieces[id]?.[1]!==slot)throw Error('Unrecognized garment')
   await prepare()
   if(disposed||jobs[slot]!==stamp)return
   const shade=hue||color[id]
   const cfg=palettes[id]?.[shade],changes=[]
   if(palettes[id]&&!cfg)throw Error('Unrecognized material')
   if(cfg)clothes[id].traverse(o=>{
    if(!o.isMesh)return
    const mat=o.material,idx=Number(mat.name.split('_').pop())
    if(cfg[idx])changes.push([mat,cfg[idx]])
   })
   const ready=await Promise.all(changes.map(async ([mat,{file,color,mapping}])=>{
    let map=mat.map
    if(file){
     if(!maps.has(file))maps.set(file,fabric(file,mapping).catch(e=>{maps.delete(file);throw e}))
     map=await maps.get(file)
    }
    return ()=>{mat.color.fromArray(color);if(mat.map!==map){mat.map=map;mat.needsUpdate=true}}
   }))
   if(disposed||jobs[slot]!==stamp)return
   ready.forEach(commit=>commit())
   if(shade)color[id]=shade
  }
  wardrobe[slot]=id||''
  for(const [k,m] of Object.entries(clothes))if(pieces[k][1]===slot)m.visible=k===id
  if(!restore)save()
 }
 const loading=Promise.all(Object.entries(saved?.wardrobe||{}).filter(([,id])=>id).map(([slot,id])=>apply(slot,id,null,true)))
 loading.catch(()=>{})
 return {
  wardrobe,color,loading,apply,prepare,
  release(){
   disposed=true;off();signal?.removeEventListener('abort',off)
   for(const m of maps.values())m.then(t=>t.dispose(),()=>{})
  },
  get pose(){return pose},
  set pose(value){pose=value;save()},
  get idlePose(){return pose||((wardrobe.neck||wardrobe.knit||wardrobe.cape)?profile.open:profile.default)},
  toggle(id,name){
   const slot=pieces[id][1]
   return apply(slot,wardrobe[slot]===id&&!name?'':id,name)
  },
  clear(){
   for(const slot of ['hat','knit','neck','cape']){jobs[slot]=Symbol();wardrobe[slot]=''}
   Object.values(clothes).forEach(m=>m.visible=false)
   save()
  },
  drape(hooves,points,dt,tuck){
    const target=wardrobe.neck||wardrobe.knit||wardrobe.cape?1:tuck
    up=T.MathUtils.damp(up,target,17,dt)
    for(const [o,j] of curl)o.morphTargetInfluences[j]=up
    for(const [o,key] of fit)o.morphTargetInfluences[key]=wardrobe.hat?1:0
    if(!wardrobe.cape)return
    points.forEach((pt,i)=>{
      const j=hooves[i].name.endsWith('L')?0:1
      const raise=smooth((pt.z-.055)/.23)*.85+smooth((pt.y-.165)/.17)*.3
      for(const row of hem)row[j]=T.MathUtils.damp(row[j],Math.min(1,raise),dt>.1?28:20,dt)
    })
  }
 }
}

// Body, both eyelids and any effect meshes are exported as one clip per action.
export function player(actions,rig){
 const live=new Map(),fx=[]
 let current=null
 for(const id in labels){
   const clip=actions[id]
   if(!clip)throw new Error('Missing motion '+id)
   clip.stop();clip.setLoop(T.LoopOnce,1);clip.clampWhenFinished=true
 }
 rig.traverse(o=>{
   if(o.name.startsWith('Effect_')){
     const id=o.name.split('_')[1]
     o.visible=false
     if(o.material)o.material.side=T.DoubleSide
     fx.push([o,id])
   }
 })
 function stop(){
   if(current){current.exit=.19;current=null}
 }
 function play(id){
   if(!labels[id])return
   if(current?.id===id){stop();return}
   stop()
   const act=actions[id].reset().setEffectiveWeight(0).play()
   live.set(id,current={id,act,duration:act.getClip().duration,age:0,exit:null,amt:0})
 }
 return {
  play,stop, live,
  get current(){return current},
  reset(){
   current=null;live.forEach(g=>g.act.stop());live.clear()
   fx.forEach(([o])=>o.visible=false)
  },
  tick(dt,moving){
    if(moving)stop()
    let total=0
    for(const g of live.values()){
      g.age+=dt
      if(g.exit!==null){g.amt*=Math.max(0,1-dt/g.exit);g.exit-=dt}
      else g.amt=smooth(g.age/.18)*smooth((g.duration-g.age)/.23)
      if(g.age>=g.duration||g.exit!==null&&g.exit<=0){
       g.act.stop();live.delete(g.id);if(current===g)current=null
      }else total+=g.amt
    }
    for(const g of live.values())g.act.setEffectiveWeight(g.amt/Math.max(1,total))
    for(const [o,id] of fx)o.visible=(live.get(id)?.amt||0)>.02
    return Math.max(0,1-total)
  }
 }
}

export function controls(actor,session){
 const host=el('closet'),tray=el('wardrobeList'),list=el('gestureList')
 const announce=el('feedback'),stamp=el('nowPlaying')
 let outfit,performer
 const stance=el('resting')

 stance.onchange=()=>{outfit.pose=Number(stance.value);announce.textContent=stance.selectedOptions[0].textContent;stance.blur()}
 const chips=new Map(),buttons=new Map()
 let open='',former='',previous='',sizes=[0,0],progress=-1
 const photo=id=>'<img draggable="false" alt="" data-icon="'+id+'">'
 function refresh(){
   let count=0
   for(const [id,[label,slot]] of Object.entries(pieces)){
    const worn=outfit.wardrobe[slot]===id,b=chips.get(id)
    b.classList.toggle('worn',worn)
    b.querySelector('.try').setAttribute('aria-pressed',String(worn))
    const shade=outfit.color[id]
    if(worn)count++
    if(!shade)continue
    b.querySelectorAll('.dye').forEach(d=>d.setAttribute('aria-pressed',String(d.dataset.hue===shade)))
    b.querySelector('.colorname').textContent=shade
   }
   el('removeClothes').disabled=!count
   el('wearCount').textContent=count?count+' worn':'Choose up to four pieces'
 }
 function measure(){
  if(!open){sizes=[0,0];return}
  const b=host.getBoundingClientRect()
  sizes=matchMedia('(max-width: 720px) and (orientation: portrait)').matches?[0,innerHeight-b.top]:[innerWidth-b.left,0]
 }
 const icons=new Map()
 async function preview(mode){
  const id=mode==='wardrobe'?session.icons:actor.profile.actions
  const pane=el(mode==='wardrobe'?'gearPane':'actPane')
  const imgs=pane.querySelectorAll('[data-icon]')
  if(pane.dataset.loaded===id)return
  imgs.forEach(img=>img.removeAttribute('src'))
  try{
   if(!icons.has(id))icons.set(id,readJSON(id))
   const data=await icons.get(id)
   if(mode==='actions'&&actor.profile.actions!==id)return
   imgs.forEach(img=>img.src=data[img.dataset.icon]);pane.dataset.loaded=id
  }catch{icons.delete(id);delete pane.dataset.loaded}
 }
 let queued=0
 async function wear(id,hue){
  const owner=outfit
  queued++
  el('wearCount').textContent='Trying on…'
  try{
   await owner.toggle(id,hue)
   if(owner===outfit)announce.textContent=pieces[id][0]+(hue?' · '+hue:'')
  }catch{if(owner===outfit)warn('Unable to load this outfit. Try again.')}
  finally{queued--;if(!queued)refresh()}
 }
 function warn(msg){
  const error=el('switch-error')
  error.textContent=msg;error.hidden=false
  setTimeout(()=>error.hidden=true,3900)
 }
 function panel(mode){
  if(open===mode)mode=''
  former=open;open=mode
  if(open){session.enter();preview(mode)}
  host.hidden=!open
  for(const id of ['wardrobe','actions'])el(id).setAttribute('aria-expanded',String(open===id))
  document.body.classList.toggle('choosing',!!open)
  el('gearPane').hidden=mode!=='wardrobe';el('actPane').hidden=mode!=='actions'
  el('drawerTitle').textContent=mode==='wardrobe'?'Wardrobe':'Actions'
  if(open){
   host.querySelector('.drawerScroll').scrollTop=0
   ;(el('drawerClose').offsetWidth?el('drawerClose'):el('done')).focus({preventScroll:true});actor.faceCamera()
  }else if(former)el(former).focus({preventScroll:true})
  measure()
 }
 for(const [id,[label]] of Object.entries(pieces)){
   const b=document.createElement('article');b.className='piece'
   b.innerHTML='<button type="button" class="try" data-piece="'+id+'" title="'+label+'">'+photo(id)+'<span>'+label+'</span><i aria-hidden="true">✓</i></button>'
   chips.set(id,b);tray.append(b)
   b.querySelector('.try').onclick=()=>wear(id)
   if(!palettes[id])continue
   const preview=document.createElement('span')
   preview.className='options';preview.setAttribute('aria-hidden','true')
   const hues=Object.keys(palettes[id])
   for(const hue of [hues[0],hues[1],hues[hues.length-1]]){
    const dot=document.createElement('b');dot.style.background=tones[hue];preview.append(dot)
   }
   const toggle=b.querySelector('.try')
   toggle.title=label+' · '+hues.length+' colors'
   toggle.append(preview)
   const palette=document.createElement('div');palette.className='palette'
   for(const hue of Object.keys(palettes[id])){
    const c=document.createElement('button')
    c.className='dye';c.dataset.hue=hue;c.title=hue;c.style.setProperty('--dye',tones[hue])
    c.setAttribute('aria-label',label+', '+hue)
    c.onclick=()=>wear(id,hue)
    palette.append(c)
   }
   b.append(palette)
   const caption=document.createElement('small');caption.className='colorname';b.append(caption)
 }
 for(const [id,label] of Object.entries(labels)){
   const b=document.createElement('button');buttons.set(id,b)
   const d=actor.duration(id)
   b.type='button';b.className='cue';b.dataset.clip=id
   b.setAttribute('aria-pressed','false')
   b.innerHTML=photo(id)+'<span>'+label+'<small>'+Number(d.toFixed(1))+' s</small></span><i></i>'
   b.onclick=()=>{if(actor.leaveForAction?.(id)){panel('');return}performer.play(id);actor.faceCamera();announce.textContent=performer.current?label:'Stopped'}
   list.append(b)
 }
 el('wardrobe').onclick=()=>panel('wardrobe')
 el('actions').onclick=()=>panel('actions')
 el('drawerClose').onclick=()=>panel('')
 el('done').onclick=()=>panel('')
 el('removeClothes').onclick=()=>{outfit.clear();refresh();announce.textContent='Outfit cleared'}
 el('cancelAction').onclick=el('stopAction').onclick=()=>performer.stop()
 el('spinBack').onclick=()=>actor.faceCamera()
 function sync(){
  outfit=actor.clothing;performer=actor.gestures
  const profile=actor.profile
  const choices=profile.options
  stance.closest('label').hidden=!choices.length
  stance.replaceChildren(...['Automatic',...choices].map((name,i)=>new Option(name,String(i))))
  stance.value=String(outfit.pose)
  const owner=outfit
  owner.loading.then(()=>{if(owner===outfit)refresh()},()=>{if(owner===outfit)warn('Choose your outfit to reload it.')})
  for(const [id,btn] of buttons){
   btn.setAttribute('aria-pressed','false')
   btn.querySelector('small').textContent=Number(actor.duration(id).toFixed(1))+' s'
  }
  previous='';progress=-1
  refresh();measure()
 }
 sync()
 addEventListener('resize',measure)
 new ResizeObserver(measure).observe(host)
 return {
  sync,
  get open(){return open},
  get sizes(){return sizes},
  panel,
  update(){
    const g=performer.current,now=g?.id||''
    if(now!==previous||progress<0){
     if(previous)buttons.get(previous).setAttribute('aria-pressed','false')
     if(now)buttons.get(now).setAttribute('aria-pressed','true')
     el('nowName').textContent=now?labels[now]:''
     stamp.hidden=!now
     el('cancelAction').disabled=!now
     previous=now
    }
    const pct=g?Math.round(100*g.age/g.duration):0
    if(pct!==progress||g&&buttons.get(now).style.getPropertyValue('--progress')!==pct+'%'){progress=pct;stamp.style.setProperty('--progress',pct+'%');if(g)buttons.get(now).style.setProperty('--progress',pct+'%')}
  }
 }
}
