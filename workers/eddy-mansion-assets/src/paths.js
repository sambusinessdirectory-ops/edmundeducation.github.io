import {height,obstacles,H,travel,areaAt} from './plan.js'
import {zoneId} from './rooms.js'
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
export const offset=(p,x,z)=>({x:p.x+x*Math.cos(p.spin)+z*Math.sin(p.spin),y:p.y,z:p.z-x*Math.sin(p.spin)+z*Math.cos(p.spin)})
export const books=[
 ['library',-10.52,2.14,0,.17],['study',-13.73,6.92,H,-.43],['cards',-10.12,-1.73,0,-.22],
 ['garden',13.8,-9.65,0,0],['music',10.13,5.83,0,Math.PI*.64],['gallery',.06,7.39,H,Math.PI]
].map(([room,x,z,y,spin])=>({kind:'book',id:'book-'+room,room,x,y,z,spin}))
// A clear patch of floor and a three-quarter view beside each book. Keep both
// the reader and the open pages visible even in the narrower upstairs rooms.
const views={library:[0,3],study:[7,3],cards:[5,9],garden:[0,-3],music:[6,9],gallery:[5,2]}
export function readingView(o){
 const [at,yaw]=views[o.room]
 return {...offset({...o,spin:at*Math.PI/8},0,1.06),yaw:yaw*Math.PI/8}
}
export function seats(furniture){
 const list=[]
 for(const s of furniture){
   const n=s.kind==='bed'?2:s.span?Math.max(1,Math.floor(s.span/1.03)):1
   for(let i=0;i<n;i++){
     const side=i===0?1:-1
     const at=s.kind==='bed'?offset(s,side*1.16,0):offset(s,(i-(n-1)/2)*(s.span/n),0)
     list.push({...s,...at,key:s.id+'.'+i,slot:s.id+(s.kind==='bed'?'':'.'+i),
       bed:s.kind==='bed'?s:null,spin:s.spin+(s.kind==='bed'?side*Math.PI/2:0)})
   }
 }
 return list
}
// A sampled surface shared by both staircases and the sunken lounge. Keep the
// two different heights at a single X,Z cell where the gallery crosses the hall.
export function canStand(p,margin=.22){
 const y=height(p.x,p.z,p.y)
 if(y==null||Math.abs(p.y-y)>.13)return false
 for(const o of obstacles)if(Math.abs(o[4]-y)<=1.1&&p.x>o[0]-margin&&p.x<o[1]+margin&&p.z>o[2]-margin&&p.z<o[3]+margin)return false
 return true
}
function straight(a,b){
 const p={x:a.x,y:a.y,z:a.z}
 travel(p,b.x-a.x,b.z-a.z)
 return Math.abs(p.x-b.x)+Math.abs(p.z-b.z)+Math.abs(p.y-b.y)<.003
}
export function pathways(){
 const scale=.21,cells=new Map(),nodes=[],key=(x,z)=>x*256+z
 function link(p,q){
   if(Math.abs(p.y-q.y)>.364)return
   if(!straight(p,q)||!straight(q,p))return
   p.links.push(q);q.links.push(p)
 }
 for(let i=-109;i<=89;i++)for(let j=-78;j<=42;j++){
   const x=i*scale,z=j*scale,lo=height(x,z,0),hi=height(x,z,H)
   const group=[]
   for(const y of hi===lo?[lo]:[lo,hi]){
     if(y==null)continue
     const p={x,y,z}
     if(!canStand(p,.254))continue
     p.links=[];p.n=nodes.length
     for(const row of [cells.get(key(i-1,j)),cells.get(key(i,j-1))])if(row)
       for(const q of row)link(p,q)
     group.push(p);nodes.push(p)
   }
   if(group.length)cells.set(key(i,j),group)
 }
 function closest(point,check=()=>true,limit=2){
   let dist=limit,q
   const x=Math.round(point.x/scale),z=Math.round(point.z/scale),w=Math.ceil(limit/scale)
   for(let i=x-w;i<=x+w;i++)for(let j=z-w;j<=z+w;j++){
     const row=cells.get(key(i,j));if(!row)continue
     for(const p of row){
       const d=Math.hypot(point.x-p.x,point.z-p.z,point.y-p.y)
       if(d<dist&&check(p)){q=p;dist=d}
     }
   }
   return q
 }
 const root=closest({x:0,y:0,z:4})
 const flood=[root];root.valid=true
 for(const p of flood)for(const q of p.links)if(!q.valid){q.valid=true;flood.push(q)}
 const connected=p=>p.valid
 const nearest=(a,r=1.9)=>closest(a,connected,r)
 function approach(o){
   const rank=p=>distance(p,o)+.18*Math.abs(p.y-o.y)+
     .18*(1-Math.cos(angle(o,p)-o.spin))
   let best=Infinity,at
   closest(o,p=>{
    if(!p.valid||Math.abs(p.y-o.y)>.085||zoneId(areaAt(p))!==o.room)return false
    const d=rank(p)
    if(d<best){best=d;at=p}
    return false
   },1.59)
   return at
 }
 // BFS over the connected component, then pull the path tight with the
 // actual movement solver so shortcuts cannot cut corners through furniture.
 function route(a,b,avoid=[]){
   const start=closest(a,p=>p.valid&&straight(a,p),1.04),end=b.valid?b:nearest(b)
   if(!start||!end)return []
   const q=[start],parent=new Int32Array(nodes.length).fill(-1)
   parent[start.n]=start.n
   const skip=new Set()
   for(const pos of avoid){
     if(distance(pos,a)<.36||distance(pos,end)<.54)continue
     closest(pos,p=>{if(distance(pos,p)<.52&&Math.abs(pos.y-p.y)<.6)skip.add(p.n);return false},.62)
   }
   for(let j=0;j<q.length&&parent[end.n]<0;j++){
     const cur=q[j]
     for(const p of cur.links)if(parent[p.n]<0&&!skip.has(p.n)){parent[p.n]=cur.n;q.push(p)}
   }
   if(parent[end.n]===-1)return []
   const path=[end]
   for(let v=end;v!==start;){v=nodes[parent[v.n]];path.push(v)}
   const steps=[]
   let from=a
   for(let i=path.length-1;i>=0;){
     let j=i
     for(let k=i-1;k>=0&&i-k<42;k--){
       if(!straight(from,path[k]))break
       j=k
     }
     const {x,y,z}=path[j]
     steps.push({x,y,z})
     from=path[j];i=j-1
   }
   return steps
 }
 const clear=flood.filter(p=>(p.y===0||p.y===H||p.y===-.63)&&canStand(p,.47)&&p.links.length===4)
 return {nearest,route,approach,clear}
}
