import {pathways,seats,angle,distance,offset,books,canStand} from './paths.js'
import {H,travel} from './plan.js'
import {recall,remember} from './settings.js'
import {lamps,roomId,zoneId,roomName} from './rooms.js'

const {sin,cos,PI,random}=Math
const pick=a=>a[Math.floor(random()*a.length)]
const range=(a,b)=>a+random()*(b-a)
export const progress=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export const blend=(a,b,t)=>a+(b-a)*t
export const turn=(a,b,t)=>a+Math.atan2(sin(b-a),cos(b-a))*t
const gestures=['Sway','WinkStep','Applause','HeartEyes','TakeABow','Groove','LaidBack','HypeCheer','StarHop']
export const activity=r=>r.rest?(r.rest.goal==='stand'?'Getting up':r.rest.sleep>.8?'Sleeping':r.rest.mount<1?'Sitting down':r.rest.goal==='sleep'?'Lying down':'Sitting'):r.motion>.13?'Walking':r.emote||r.model?.gestures.current?.id?'Performing':'Idle'
export function visual(r){
 const {p,rest,spin}=r
 if(!rest)return {...p,spin,sit:0,lie:0,bounce:0}
 const {seat:s,mount,sleep}=rest
 const sit=progress((mount-.24)/.70),t=progress((mount-.08)/.78),lie=progress((sleep-.14)/.79)
 const yaw=turn(spin,s.spin,progress(mount/.62))
 const v={x:blend(p.x,s.x,t),z:blend(p.z,s.z,t),spin:yaw,
   y:blend(p.y,s.top-.303,t),sit,lie,bounce:sin(t*PI),seat:s}
 // A small anticipation, upward impulse and a soft landing on the cushion.
 v.y+=.166*v.bounce-.05*sin(PI*progress(mount/.23))-.026*sin(PI*progress((mount-.81)/.19))
 if(s.bed){
   const bed=s.bed
   const ry=progress(sleep/.7),q=offset(bed,Math.sin(s.spin-bed.spin)*.29,.07)
   v.x=blend(v.x,q.x,ry);v.z=blend(v.z,q.z,ry)
   v.spin=turn(yaw,bed.spin,progress(sleep/.69))
   v.y+=.055*sin(PI*ry)+.094*lie
 }
 return v
}
export function createLife(cast,objects,curtains){
 const nav=pathways(),points=seats(objects)
 const actors=new Map()
 const home={Eddy:[-1.6,0,4.04,.24],Phoebe:[1.69,0,4.08,-.62],Noir:[12.6,-.63,3.69,-.41],Celeste:[-4.38,H,6.18,.29],Elsie:[8.15,H,3.23,-.44]}
 for(const name of Object.keys(cast)){
   const [x,y,z,spin]=home[name]
   const p={x,y,z,spin}
   if(!canStand(p)){const at=nav.nearest(p);Object.assign(p,{x:at.x,y:at.y,z:at.z})}
   actors.set(name,{name,p,spin,clock:range(0,6),wait:range(6,18),route:[],rest:null,
     phase:random()*3,motion:0,pace:0,blocked:0,stride:.78+random()*.14,model:null,emote:'',next:'',goal:null,err:0})
 }
 let showBooks=recall('studyBooks',true)!==false
 let current,roam=recall('wander',true)!==false,show=recall('company',true)!==false
 const everyone=[...actors.values()]
 for(const point of points){
   point.entry=nav.approach(point)
   point.number=points.filter(s=>s.room===point.room&&s.kind===point.kind&&points.indexOf(s)<=points.indexOf(point)).length
 }
 const occupied=(s,r)=>everyone.some(a=>a!==r&&(a.rest?.seat.slot===s.slot||r!==current&&a.goal?.slot===s.slot)&&(show||a===current))
 function approachFree(p){
   return !show||everyone.every(a=>{
     if(a===current)return true
     const q=a.rest?visual(a):a.p
     return Math.abs(q.y-p.y)>.9||distance(q,p)>.59
   })
 }
 function openFloor(p){
   if(approachFree(p))return
   const near=nav.nearest(p)
   if(!near)return
   const q=[near],seen=new Set(q)
   for(const a of q){
     if(distance(a,p)>1.42||roomId(a)!==roomId(p))continue
     if(approachFree(a)){Object.assign(p,{x:a.x,y:a.y,z:a.z});break}
     for(const b of a.links)if(!seen.has(b)){q.push(b);seen.add(b)}
   }
 }
 function move(p,x,z){
   const next={...p}
   travel(next,x,z)
   if(show)for(const a of everyone){
     if(a===current)continue
     const q=a.rest?visual(a):a.p
     const d=distance(q,next)
     if(Math.abs(q.y-next.y)>.86||d>=.55||d<.0001||distance(q,p)<=d)continue
     const s=(.55-d)/d
     travel(next,(next.x-q.x)*s,(next.z-q.z)*s)
     if(distance(p,next)>Math.hypot(x,z)+.01)return
   }
   Object.assign(p,next)
 }
 function clear(r){
   r.route=[];r.goal=null;r.emote='';r.blocked=0;r.next=''
 }
 function begin(r,s,sleep=false,settled=false){
   if(!s||occupied(s,r)||r.rest)return false
   if(r===current)for(const a of everyone)if(a!==r&&a.goal?.slot===s.slot)standStill(a)
   clear(r)
   r.model?.gestures.reset()
   r.rest={seat:s,mount:settled?1:0,sleep:settled&&sleep?1:0,goal:sleep?'sleep':'sit',time:0}
   r.wait=sleep?range(32,70):range(15,42)
   return true
 }
 function leave(r){
   if(r.rest){r.rest.goal='stand';return true}
   return false
 }
 function transfer(name,p){
   if(current){
     Object.assign(current.p,p)
     clear(current);current.wait=range(5,17)
   }
   const r=actors.get(name)
   if(!current)Object.assign(r.p,p)
   else Object.assign(p,{x:r.p.x,y:r.p.y,z:r.p.z,yaw:r.rest?(r.rest.sleep>.5?r.rest.seat.bed.spin+.8:r.rest.seat.spin+.58):r.p.yaw??r.spin+.33,pitch:r.rest?.seat.kind==='chair'?-.06:r.p.pitch??.103})
   if(!show&&current&&r.rest?.seat.slot&&current.rest?.seat.slot===r.rest.seat.slot)current.rest=null
   clear(r);r.cameraGoal=null;current=r
   return r
 }
 function reset(p){
   clear(current)
   openFloor(p)
   current.rest=null;current.spin=p.yaw-.49
   current.motion=current.pace=current.phase=0
   Object.assign(current.p,p)
 }
 function standStill(r){clear(r);r.wait=range(4,17)}
 function decision(r){
   const roll=random()
   if(roll<.18){standStill(r);return}
   if(roll<.42&&!r.drink&&canStand(r.p,.41)){
     r.emote=pick(gestures.filter(n=>n!==r.lastEmote));r.lastEmote=r.emote
     r.wait=range(5.8,10)
     return
   }
   const near=points.filter(s=>s.entry&&!occupied(s,r)&&s.slot!==r.lastSeat&&distance(s,r.p)<10&&Math.abs(s.y-r.p.y)<2)
   const target=roll<.7?pick(random()<.61&&near.length?near:points.filter(s=>s.entry&&!occupied(s,r)&&s.slot!==r.lastSeat)):null
   const dest=target?.entry||pick(random()<.42?nav.clear.filter(p=>distance(r.p,p)<8&&distance(r.p,p)>2&&Math.abs(p.y-r.p.y)<2):nav.clear)
   if(!dest){standStill(r);return}
   const path=nav.route(r.p,dest,everyone.filter(a=>a!==r&&!a.rest).map(a=>a.p))
   if(!path.length){standStill(r);return}
   r.route=path;r.goal=target;r.wait=range(4,16);r.blocked=0
 }
 function walk(r,dt){
   const to=r.route[0],d=distance(to,r.p)
   const speed=Math.min(r.stride*dt,d)
   const a=angle(r.p,to),dx=speed*sin(a),dz=speed*cos(a)
   const next={...r.p}
   travel(next,dx,dz)
   for(const other of everyone){
     if(other===r)continue
     const o=other.rest?visual(other):other.p
     if(Math.abs(o.y-next.y)<.87&&distance(next,o)<.64&&distance(next,o)<distance(r.p,o)){
       r.blocked+=dt
       if(r.blocked>1.38){
         const target=r.route.at(-1)
         const alternate=nav.route(r.p,target,[o])
         if(alternate.length&&distance(alternate[0],to)>.1){r.route=alternate;r.blocked=0}
         else standStill(r)
       }
       return
     }
   }
   r.blocked=0
   if(d>.04&&distance(next,r.p)<.0001){standStill(r);return}
   Object.assign(r.p,next);delete r.p.yaw;delete r.p.pitch
   if(distance(to,r.p)<.016&&Math.abs(to.y-r.p.y)<.1){
     r.route.shift()
     if(!r.route.length&&r.goal){
       const s=r.goal;r.goal=null
       if(begin(r,s,s.bed&&!r.drink&&random()<.7))r.lastSeat=s.slot
     }
   }
 }
 function tick(r,dt){
   r.clock+=dt
   const auto=r!==current&&roam&&show&&!r.partner&&!(r.helloUntil>performance.now())
   if(r.rest){
     const rest=r.rest
     rest.time+=dt
     if(rest.goal==='stand'){
       if(rest.sleep>0)rest.sleep=Math.max(0,rest.sleep-dt/1.16)
       else rest.mount=Math.max(0,rest.mount-dt/.89)
       if(!rest.mount){r.rest=null;if(r===current)openFloor(r.p);r.wait=range(2,6)}
     }else if(rest.mount<1)rest.mount=Math.min(1,rest.mount+dt/1.02)
     else if(rest.goal==='sleep'&&rest.sleep<1)rest.sleep=Math.min(1,rest.sleep+dt/1.64)
     else if(auto&&(r.wait-=dt)<=0)leave(r)
   }else if(auto){
     if(r.route.length)walk(r,dt)
     else if((r.wait-=dt)<=0&&!r.model?.gestures.current&&!r.emote)decision(r)
   }
 }
 function choices(p){
   const r=current,rest=r.rest
   if(rest){
     if(rest.goal==='stand')return []
     return [...(rest.seat.bed&&rest.goal==='sit'?[{key:'sleep',text:'Lie down',kind:'sleep'}]:[]),
       {key:'stand',text:rest.goal==='sleep'?'Wake up & stand':'Stand up',kind:'stand'}]
   }
   const at=roomId(p),room=zoneId(at)
   const list=[]
   const add=(o,range,text,bias=0)=>{
     const d=distance(p,o)
     if(d>range)return
     const a=Math.cos(angle(p,o)-p.yaw)
     list.push({key:o.key||o.id,kind:o.kind,text,item:o,rank:d+.24*a+bias})
   }
   if(showBooks)for(const o of books)if(o.room===at&&Math.abs(o.y-p.y)<.8)add(o,1.59,'Open study book',-.55)
   for(const s of points){
     if(s.room!==room||Math.abs(s.y-p.y)>.73||occupied(s,r))continue
     add(s,s.bed?1.51:1.33,s.bed?'Sit on bed':'Sit on '+s.kind)
   }
   for(const o of curtains)if(o.room===room&&Math.abs(o.y-p.y)<.7)add(o,1.85,(o.closed?'Open':'Close')+' curtains',-.16)
   for(const l of lamps)if(l.room===at&&Math.abs(l.y-p.y-1.16)<1.49)add(l,1.27,(l.on?'Turn off ':'Turn on ')+l.type.toLowerCase(),.19)
   const ordered=list.sort((a,b)=>a.rank-b.rank)
   const seen=new Set()
   return ordered.filter(c=>{
     const o=c.item
     if(o.number&&!o.bed){
       if(ordered.some(v=>v!==c&&v.item.kind===o.kind))c.text+=' '+o.number
       return true
     }
     if(seen.has(c.text))return false
     seen.add(c.text)
     return true
   })
 }
 function toggle(name,on){
   if(name==='company')show=on
   else roam=on
   remember(name,on)
   for(const a of everyone)if(a!==current){
     if(!show||!roam){standStill(a);a.model?.gestures.stop()}
     if(show&&a.rest&&occupied(a.rest.seat,a))a.rest=null
   }
 }
 function prime(){
   for(const [name,kind,room] of [['Noir','sofa','music'],['Elsie','bed','guest']]){
     const a=actors.get(name),s=points.find(o=>o.room===room&&o.kind===kind&&o.entry)
     if(!a||a===current||!s)continue
     const {x,y,z}=s.entry
     Object.assign(a.p,{x,y,z});a.spin=s.spin
     begin(a,s,!!s.bed,true)
   }
 }
 return {get showBooks(){return showBooks},set showBooks(on){showBooks=on;remember('studyBooks',on)},
  actors,everyone,points,books,move,prime,transfer,tick,choices,toggle,reset,occupied,
  sit:s=>begin(current,s),sleep(){if(current.rest?.seat.bed){current.rest.goal='sleep';current.wait=range(35,65)}},
  stand:()=>leave(current),get current(){return current},get roaming(){return roam},get show(){return show},
  where(name){const a=actors.get(name);return roomName(roomId(a.p))+' · '+activity(a)}}
}
