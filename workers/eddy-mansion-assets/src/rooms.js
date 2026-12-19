import * as T from 'three'
import {recall,remember} from './settings.js'
import {H,areaAt,places} from './plan.js'

// Circuits are per fixture. A single chandelier may have dozens of individual flames.
// The main chandelier covers the double-height hall. Gallery sconces are separate.
const centers={hall:[0,-.7,1.9],cards:[-13.3,-3.53,1.76],library:[-13.8,4.51,1.8],
  study:[-15.8,4.45,1.25],master:[-9.4,2.73,1.8],guest:[9.8,5.03,1.76],garden:[13.8,-11.2,1.67]}
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x))
export const roomId=p=>{const id=areaAt(p);return id==='steps'?'hall':id}
export const roomName=id=>places.find(a=>a[0]===id)?.[1]||'Grand Hall'
export const zoneId=id=>id==='gallery'||id==='steps'?'hall':id
const address=p=>p.room==='hall'&&p.y>3.75&&Math.abs(p.x)>1.6?'gallery':p.room
const average=(a,key)=>a.reduce((v,p)=>v+p[key],0)/Math.max(1,a.length)
const groups=new Map(), blinds=new Float32Array(16)
export const lamps=[]
function circuit(p){
 let floor=['study','master','guest'].includes(p.room)?H:0
 const central=centers[p.room]
 const chandelier=central&&p.y>floor+2.62&&Math.hypot(p.x-central[0],p.z-central[1])<central[2]
 let type=chandelier?'Chandelier':p.t===139?'Fireplace':p.t===137?'Reading lamp':'Light'
 const g=groups.get(p.room)
 let c=g.find(s=>{
   if(chandelier||s.main)return !!chandelier===s.main
   if((s.type==='Fireplace')!==(p.t===139))return false
   const ceiling=p.y>floor+2.48&&s.y>floor+2.48
   return Math.hypot(s.x-p.x,s.z-p.z)<(ceiling?1.04:.61)&&Math.abs(s.y-p.y)<.86
 })
 if(!c){
   const n=g.length
   if(n>=48)throw Error('Too many lighting circuits in '+p.room)
   c={id:p.room+'-'+n,zone:p.room,type,n,x:p.x,y:p.y,z:p.z,kind:'lamp',main:!!chandelier,total:0}
   g.push(c)
 }
 c.total++
 if(type==='Reading lamp'&&!chandelier)c.type=type
 for(const k of ['x','y','z'])c[k]+=(p[k]-c[k])/c.total
}
function near(group,x,y,z){
 let d=Infinity,best=0
 for(const p of group){
   const delta=(p.x-x)**2+(p.y-y)**2+(p.z-z)**2
   if(delta<d){d=delta;best=p.n}
 }
 return best
}
const uniforms={}
export function setupLighting(batches,bulbs,curtains){
 const state=recall('lights.v2',{})
 for(const mesh of batches)groups.set(mesh.name,[])
 for(const p of bulbs)circuit(p)
 for(const [room,g] of groups){
   for(const c of g){
    c.room=c.main?room:address({room,y:c.y,x:c.x})
    const high=c.y-(room==='stair'?0:['master','guest','study'].includes(room)||c.room==='gallery'?H:0)
    if(c.type==='Light')c.type=high>2.82?(c.total>6?'Pendant':'Accent light'):high>1.92?'Wall light':high<1?'Step light':'Lamp'
    c.title=c.type+' '+(1+lamps.filter(t=>t.room===c.room&&t.type===c.type).length)
    c.on=state?.[c.id]!==false
    c.value=+c.on
    lamps.push(c)
   }
   const bank=new Float32Array(48).fill(1)
   const data={bank,day:curtains.filter(d=>d.room===room),level:new T.Vector3(1,1,1),spec:[],sun:[],clusters:new Float32Array(80)}
   uniforms[room]=data
   for(const mesh of batches.filter(b=>b.name===room)){
     const a=mesh.geometry.attributes, count=a.position.count, field=new Uint8Array(count*4)
     // Store the closest two lights and their distance weights for local spill.
     // One four-byte attribute avoids a per-pixel loop over all the fixtures.
     const xyz=a.position.array
     for(let i=0;i<count;i++){
       const x=xyz[i*3],y=xyz[i*3+1],z=xyz[i*3+2]
       let m=1e6,s=1e6,l=0,r=0
       for(let j=0;j<g.length;j++){
         const f=g[j],dx=f.x-x,dy=f.y-y,dz=f.z-z,d=dx*dx+dy*dy+dz*dz
         if(d<m){s=m;r=l;m=d;l=j}
         else if(d<s){s=d;r=j}
       }
       field[i*4]=l;field[i*4+1]=r
       field[i*4+2]=Math.round(255*(m+.035)/(m+s+.07))
       field[i*4+3]=Math.round(255/(1+m*.88))
     }
     mesh.geometry.setAttribute('circuit',new T.Uint8BufferAttribute(field,4))
     const {uniforms:u}=mesh.material
     u.dimmer={value:bank};u.roomPower={value:data.level};u.drawn={value:blinds}
     u.clusters={value:data.clusters}
     if(!data.spec.length){
       for(const p of u.lamps.value)if(p.w)data.spec.push([p,p.w,near(g,p.x,p.y,p.z)])
       for(const p of u.daylight.value)if(p.w)data.sun.push([p,p.w])
     }
   }
 }
 for(const d of curtains){
   d.closed=!!recall(d.id,false)
   d.value=blinds[d.index]=+d.closed
   d.title='Curtains '+(1+curtains.filter(p=>p.room===d.room&&p.index<d.index).length)
 }
 animateRooms(0)
}
export function glowControls(room,geometry){
 const g=groups.get(room),p=geometry.attributes.position
 const ids=Array.from({length:p.count},(_,i)=>near(g,p.getX(i),p.getY(i),p.getZ(i)))
 geometry.setAttribute('lightID',new T.Float32BufferAttribute(ids,1))
 return {value:uniforms[room].bank}
}
export function setFixtures(items,on){
 for(const o of items){
   if(o.kind==='curtain'){o.closed=!on;remember(o.id,o.closed)}
   else o.on=on
 }
 if(items.some(o=>o.kind==='lamp'))remember('lights.v2',Object.fromEntries(lamps.map(l=>[l.id,l.on])))
}
export function changeFixture(item){setFixtures([item],item.kind==='curtain'?item.closed:!item.on)}
// Rows of four lights let the fragment shader evaluate one vector of
// highlights at once. Positions and powers are shared by every room batch.
function cluster(target,lights,start){
 for(let i=0;i<lights.length;i++){
   const p=lights[i][0],k=start+16*(i>>2)+(i&3)
   target[k]=p.x;target[k+4]=p.y;target[k+8]=p.z;target[k+12]=p.w
 }
}
export let roomRevision=0
export function animateRooms(dt){
 let moving=false
 const change=(o,t,k)=>{
   if(o.value===t)return
   const step=dt*k
   o.value+=clamp(t-o.value,-step,step)
   moving=true
 }
 for(const [id,g] of groups){
   const {bank,level,day,sun,spec,clusters}=uniforms[id]
   let a=0,b=0,count=0
   for(const l of g){
     change(l,+l.on,3.3)
     bank[l.n]=l.value
     if(l.room==='gallery'){b+=l.value;count++}else a+=l.value
   }
   a=g.length>count?a/(g.length-count):1
   b=count?b/count:a
   for(const d of day){
     change(d,+d.closed,.78)
     blinds[d.index]=d.value*d.value*(3-2*d.value)
   }
   const cover=day.length?average(day,'value'):0
   const light=sun.length?.42:.285
   const brightness=amount=>(light+(1-light)*amount)*(1-cover*(.54-.26*amount))
   level.set(brightness(a),brightness(b),cover)
   for(const [p,w,n] of spec)p.w=w*(.00001+.99999*bank[n])
   for(const [p,w] of sun)p.w=w*(1-.98*cover)
   cluster(clusters,spec,0);cluster(clusters,sun,48)
 }
 if(moving)roomRevision++
 return moving
}
export function brightness(p){
 const id=roomId(p),u=uniforms[zoneId(id)]
 return u?(id==='gallery'?u.level.y:u.level.x):1
}
