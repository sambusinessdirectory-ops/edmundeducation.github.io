import * as T from 'three'
import {progress,blend} from './life.js'
import {distance} from './paths.js'
const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const drinks={Teacup:'Tea',Tumbler:'Apple juice','Stem glass':'Grape juice'}
const mats=new Map()
function material(color,alpha=1,metal=.14){
 const key=[color,alpha,metal].join()
 if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,transparent:alpha!==1,opacity:alpha,depthWrite:alpha===1,metalness:metal,roughness:.21,side:T.DoubleSide}))
 return mats.get(key)
}
const shapes=new Map()
function design(type){
 if(shapes.has(type))return shapes.get(type)
 const tea=type==='Teacup',stem=type==='Stem glass',r=tea?.09:stem?.044:.053
 const h=stem?.203:tea?.096:.108,base=stem?.109:.014
 const mesh=new T.Group()
 const add=(geo,mat,y=0)=>{
  const o=new T.Mesh(geo,mat);o.position.y=y;mesh.add(o);return o
 }
 const rim=material(0xffd47a,1,.72),crystal=material(0xf3ffff,.46),porcelain=material(0xfff6e3),china=tea?porcelain:crystal
 const points=tea?[[0,0],[.05,0],[.052,.01],[.076,.036],[.088,.064],[.091,h],[.085,h],[.08,.062],[.072,.036],[.05,.016],[0,.016]]:
 stem?[[0,0],[.04,0],[.04,.006],[.007,.011],[.004,.096],[.026,.105],[r,.133],[.043,.163],[.036,h],[.033,h],[.04,.16],[.041,.133],[.022,.11],[0,.105]]:
 [[0,0],[.047,0],[r,h],[r-.004,h],[.043,.014],[0,.014]]
 add(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),36),china)
 function ring(y,size,t=.002){
   const torus=add(new T.TorusGeometry(size,t,7,36),rim,y);torus.rotation.x=Math.PI/2
 }
 ring(h,stem?.036:r);ring(tea?.01:.006,tea?.052:stem?.038:.047,.002)
 if(tea){
   const handle=add(new T.TorusGeometry(.032,.007,9,26),porcelain,.055)
   handle.position.x=-.095
   ring(.075,.09,.0017)
 }else if(!stem)for(let k=0;k<12;k++){
   const a=k*Math.PI/6,s=add(new T.CylinderGeometry(.0015,.002,.059,5),material(0xfff6da,.74),.037)
   s.position.x=.049*Math.sin(a);s.position.z=.049*Math.cos(a)
 }
 const fill=add(new T.CylinderGeometry(tea?.081:stem?.034:.047,tea?.048:stem?.021:.042,1,28),material(tea?0xa05121:stem?0x811d3d:0xf89322,.94),0)
 fill.name='Drink'
 const result={mesh,h,base,fill}
 shapes.set(type,result)
 return result
}
const point=vec(),start=vec(),inv=new T.Matrix4()
export function glassManager(vessels,taken){
 function nearby(p,room){
   return vessels.filter(o=>!o.owner&&o.room===room&&
     (distance(o,p)<1.85||room==='bar'&&o.x>15.8&&p.x>14.2&&Math.abs(p.z-o.z)<1.87))
     .sort((a,b)=>distance(a,p)-distance(b,p))
 }
 function take(r,item){
   if(!item||item.owner||r.drink||r.rest?.goal==='sleep')return false
   const {mesh,h,base}=design(item.type)
   const obj=mesh.clone()
   obj.name=item.id
   r.holder.add(obj)
   r.drink={obj,item,h,base,fill:obj.getObjectByName('Drink'),sip:0,amount:3,t:0,hand:0,returning:false,drink:drinks[item.type]}
   item.owner=r.name
   taken[item.index]=1
   r.model?.gestures.stop()
   return true
 }
 function release(r){
   const d=r.drink
   if(!d)return
   d.obj.removeFromParent()
   taken[d.item.index]=0
   d.item.owner=null
   r.drink=null
 }
 function act(r,id){
   const d=r.drink
   if(!d||d.returning)return
   if(id==='return'){d.returning=true;return}
   if(d.t<.75||d.sip>0||d.refill>0)return
   if(!d.amount){d.amount=3;d.refill=.6}
   else{d.sip=1.78;d.sipped=false}
 }
 function tick(r,dt){
   const d=r.drink
   if(!d)return
   d.t+=dt*(d.returning?-1:1);d.t=Math.min(.8,d.t)
   if(d.returning&&d.t<=0){release(r);return}
   d.hand=progress(d.t/.55)
   d.sip=Math.max(0,d.sip-dt)
   if(d.sip>0&&d.sip<.85&&!d.sipped){d.amount--;d.sipped=true}
   d.refill=Math.max(0,(d.refill||0)-dt)
   d.lift=progress((1.78-d.sip)/.64)*progress(d.sip/.72)*d.hand
   const vol=d.amount+(d.sipped?progress((d.sip-.4)/.45):0)
   const level=Math.max(.002,(d.h-d.base)*.79*vol/3*(1-d.refill/.6))
   d.fill.scale.y=level;d.fill.position.y=d.base+level*.5
   d.fill.visible=level>.004
 }
 function fit(r){
   const d=r.drink
   if(!d)return
   const {obj,item,lift:t,h}=d
   if(d.model!==r.model){
     d.model=r.model
     d.palm=d.model.body.getObjectByName('HandR')
     d.head=d.model.body.getObjectByName('Head')
   }
   const group=r.holder
   inv.copy(group.matrixWorld).invert()
   const reach=item.type==='Teacup'?.144:.106
   point.set(.0,.087,0).applyMatrix4(d.palm.matrixWorld).applyMatrix4(inv)
   point.x+=reach*.84;point.z+=.022;point.y-=h*.32
   const lip=r.name==='Eddy'?.349:r.name==='Phoebe'?.32:.332
   const tilt=-t*(d.amount<2?.97:.84)
   const mouth=vec(0,.0,lip).applyMatrix4(d.head.matrixWorld).applyMatrix4(inv)
   mouth.z+=Math.abs(Math.sin(tilt))*h+.028
   mouth.y-=Math.cos(tilt)*h+.011
   mouth.x-=.013
   point.lerp(mouth,t)
   const f=progress(d.t/.79)
   start.set(item.x,item.y,item.z).applyMatrix4(inv)
   const far=d.returning&&start.length()>2.25||start.length()>4.5
   if(far)start.copy(point).add(vec(.05,-.12,.13))
   obj.position.lerpVectors(start,point,f)
   obj.position.y+=Math.sin(f*Math.PI)*.19
   obj.rotation.set(tilt+Math.PI*(item.flip?1-f:0),0,-.045*Math.sin(f*Math.PI))
   obj.scale.setScalar(far?f:blend(1,1.12,f))
 }
 return {nearby,take,release,act,tick,fit}
}
