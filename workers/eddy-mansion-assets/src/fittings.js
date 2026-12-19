import * as T from 'three'
import {windowSet,here,local,point,emit,box,face,ball,cyl,line,arc,solid,frame,source,halo} from './model.js'
import {objects} from './resources.js'
export const pi=Math.PI,tau=pi*2,{cos,sin,abs}=Math, both=[-1,1]
export const walnut='73452d1',oak='945d391',dark='41251a1',ebony='281a141',wood='5833221',iron='1817170',
  gold='d9a75d3',bronze='a7743d3',cream='f5e9d40',ivory='fff6e60',sand='c8ac810',stone='efddc62',
  black='2c25252',green='24413911',tan='98533411',port='63222b12',leather='58312411',linen='d6b78012',
  honey='ffdd919',flame='fff3d39',opal='fffff49',crystal='fffffc13'
const V=T.Vector3,cache=new Map()
export function seed(i=61219){return ()=>((i=(Math.imul(i,1664525)+1013904223)>>>0)/4294967296)}
export function object(name,x,y,z,height,rotation=0,k=null){
  const a=objects[name]
  if(!a)throw Error('Pack '+name+' before making the rooms')
  here(x,y,z,rotation,()=>emit(a.g,0,0,0,height,height,height,k||a.finish))
}
export function shape(g,k){emit(g,0,0,0,1,1,1,k)}
export function surface(w,h,fn,reverse=false){
  const p=[],uv=[],tri=[]
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
    const a=i/w,b=j/h
    p.push(...fn(a,b));uv.push(a,b)
    if(i&&j){
      const q=j*(w+1)+i,s=q-w-2
      if(reverse)tri.push(s,q,s+1,s,q-1,q)
      else tri.push(s,s+1,q,s,q,q-1)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.userData.grid=[w,h,1]
  g.setIndex(tri);g.computeVertexNormals()
  return g
}
const profiles={
  spindle:[[.72,0],[.78,.06],[.64,.11],[.56,.12],[.47,.21],[.59,.29],[.36,.37],[.279,.65],[.53,.72],[.49,.775],[.29,.81],[.28,.87],[.83,.964],[.77,1]],
  baluster:[[1,0],[1,.08],[.77,.15],[.83,.2],[.94,.225],[.87,.29],[.45,.37],[.38,.436],[.45,.54],[.76,.606],[.82,.68],[.67,.742],[.4,.751],[.32,.87],[.8,.93],[.8,1]],
  planter:[[.626,0],[.623,.09],[.409,.12],[.29,.23],[.313,.28],[.37,.33],[.708,.43],[.92,.553],[.978,.686],[.9,.827],[.73,.89],[1,.956],[.99,1],[.836,1],[.73,.839]],
  urn:[[.48,0],[.49,.079],[.22,.153],[.235,.22],[.806,.365],[1,.66],[.955,.783],[.51,.917],[.756,.956],[.68,1],[.596,1],[.51,.885]],
  base:[[1,0],[1,.145],[.938,.224],[.937,.38],[.871,.475],[.681,.692],[.664,.747],[.497,.826],[.488,.924],[.576,1]],
  crown:[[.763,0],[.888,.084],[.988,.166],[1,.481],[.86,.524],[.803,.822],[.514,.961],[.481,1]]
}
export function turned(x,y,z,r,h,k,style='spindle',segments=16){
  let g
  if(typeof style==='string'){
    const id=style+segments
    if(!cache.has(id))cache.set(id,new T.LatheGeometry(profiles[style].map(p=>new T.Vector2(...p)),segments))
    g=cache.get(id)
  }else g=new T.LatheGeometry(style.map(p=>new T.Vector2(...p)),segments)
  emit(g,x,y,z,r,h,r,k)
}
export function hoop(x,y,z,rx,ry,thick,k,flat=false,count=32){
  const id=[rx,ry,thick,flat,count].join()
  if(!cache.has(id)){
    const g=new T.TorusGeometry(1,thick/rx,6,count)
    g.scale(rx,ry,rx);if(flat)g.rotateX(-pi/2)
    cache.set(id,g)
  }
  emit(cache.get(id),x,y,z,1,1,1,k)
}
export function bead(x,y,z,r,k,flat=1,segments=7){
  if(!cache.has(segments))cache.set(segments,new T.SphereGeometry(1,segments,Math.max(4,segments-2)))
  emit(cache.get(segments),x,y,z,r,r*flat,r,k)
}
export function strand(pts,r,k,segments=16,sides=6){
  const curve=new T.CatmullRomCurve3(pts.map(p=>new V(...p)))
  shape(new T.TubeGeometry(curve,segments,r,sides,false),k)
}
export function moulding(x,y,z,w,h,k=gold){
  frame(x,y,z,w,h,.046,.057,wood)
  frame(x,y,z+.018,w-.056,h-.056,.019,.04,k)
  frame(x,y,z+.027,w-.117,h-.117,.02,.016,oak)
}
export function flower(x,y,z,r,k=gold,count=8){
  for(let i=0;i<count;i++){
    const a=tau*i/count
    local(x+r*.58*cos(a),y+r*.58*sin(a),z,0,0,a,()=>emit(bud,0,0,0,r*.488,r*.212,r*.168,k))
  }
  bead(x,y,z+.008,r*.24,k)
}
const bud=new T.SphereGeometry(1,6,4)
export function picture(x,y,z,w,h,number,light=true){
  box(x,y,z,w,h,.067,ebony)
  const s=Math.min(.12,Math.min(w,h)*.107)
  for(const [off,frameWidth,depth,k] of [[.008,.222,.049,bronze],[.114,.262,.067,gold],[.31,.431,.044,bronze],[.742,.264,.052,dark],[.924,.182,.059,gold]])
    frame(x,y,z+depth,w-2*s*off,h-2*s*off,s*frameWidth,.045,k)
  face(x,y,z+.039,w-2.115*s,h-2.115*s,'ffffff'+(20+number))
  for(let i of both)for(let j of both)flower(x+i*(w/2-s*.565),y+j*(h/2-s*.565),z+.09,.482*s,bronze)
  if(light){
    let cy=y+h*.5+.112
    for(let i of both){
      let cx=x+i*w*.123
      box(cx,cy-.063,z,.064,.17,.08,bronze)
      strand([[cx,cy-.046,z],[cx,cy+.054,z+.083],[cx,cy+.07,z+.236],[cx,cy,z+.301]],.011,gold,8)
    }
    line([x-w*.234,cy,z+.304],[x+w*.234,cy,z+.304],.044,bronze)
    line([x-w*.224,cy-.034,z+.301],[x+w*.224,cy-.034,z+.301],.016,flame)
    for(let i of both)bead(x+i*w*.234,cy,z+.304,.048,gold)
    source(x,cy-.195,z+.394,.73,0,.215)
  }
}
export function candle(x,y,z,r=.035,h=.226){
  cyl(x,y+h*.5,z,r,h,'fcdea00',.961,12)
  cyl(x,y+h,z,r*1.05,r*.32,cream)
  bead(x,y+h+.079,z,r*1.131,flame,2.76)
  bead(x,y+h+.063,z,r*.855,opal,1.48)
  halo(x,y+h+.089,z,.313,.321)
}
export function bracket(x,y,z,arms=2,scale=1){
  local(x,y,z,0,0,0,()=>{
    ball(0,.047,.009,.107,.208,.053,bronze)
    hoop(0,.056,.045,.075,.147,.012,gold)
    turned(0,-.25,.122,.066,.56,bronze)
    bead(0,-.259,.122,.055,gold,1.55)
    for(let i=0;i<arms;i++){
      const s=arms===1?0:i===0?-1:i===1?1:0
      let f=.219*s,q=.307-.046*abs(s),yy=s===0?.12:.04
      strand([[0,-.127,.093],[f*.25,-.193,.158],[f*.767,-.146,.221],[f,-.04,q],[f,yy,q]],.017,bronze)
      turned(f,yy-.038,q,.079,.074,gold,'urn',12)
      cyl(f,yy+.03,q,.081,.016,gold)
      candle(f,yy+.035,q,.03,.215)
    }
    source(0,.358,.481,1.324*scale,0,.165)
  },scale)
}
export function curtain(x,z,w,top,bottom,k=port,draw=.48){
 const height=top-bottom,drawing=windowSet(x,z,w,top,bottom)
 // Variations along each pleat are modelled in 3D. The hems meet the sill.
 for(let i of both)here(x+i*w/2,bottom,z,0,()=>{
   const fn=(u,t)=>{
     const phase=u*pi*15.6+.18*sin(10*t+u)
     const gather=.67*Math.exp(-Math.pow((t-.39)/.205,2))
     const span=draw*(1.28-gather+.24*(1-t))
     return [(u-.5)*span+i*(gather*.21-.04),height*t+.032*sin(phase*1.27)*(1-t),.175+(.078-.032*gather)*sin(phase)+.057*cos(t*8+u)]
   }
   drawing(i)
   shape(surface(68,21,fn),k)
   for(let edge of [0,1]){
     drawing(i,edge)
     const pts=Array.from({length:24},(_,j)=>fn(edge,j/23))
     strand(pts,.011,gold,28)
   }
   drawing(i,-1)
   const p=fn(.5,.38)
   hoop(p[0],p[1],p[2],draw*.413,.154,.015,gold,true)
   const ax=p[0]-.115*i
   strand([[p[0]+.122*i,p[1],p[2]+.146],[ax,p[1]-.141,p[2]+.198],[ax-.064*i,p[1]-.357,p[2]+.213]],.013,gold,12)
   turned(ax-.064*i,p[1]-.541,p[2]+.213,.049,.181,gold,'base')
   bead(ax-.064*i,p[1]-.34,p[2]+.213,.043,bronze,1.33)
 })
 drawing()
 line([x-w/2-.48,top,z+.169],[x+w/2+.48,top,z+.169],.028,gold)
 for(let i of both)bead(x+i*(w/2+.491),top,z+.169,.073,bronze)
}
export function ceilingRose(x,y,z,r=1){
  for(const [f,h,d,k] of [[1,0,.048,ivory],[.883,.034,.051,sand],[.827,.072,.045,ivory],[.388,.117,.051,sand],[.278,.155,.038,gold]])cyl(x,y-h,z,f*r,d,k,1,48)
  for(let a of [.921,.673,.377])hoop(x,y-(a<.4?.148:a<.9?.117:.043),z,a*r,a*r,.021,cream,true,56)
  for(let i=0;i<24;i++){
    here(x,y-.098,z,pi*i/12,()=>{
      emit(bud,.517*r,0,0,.156*r,.048*r,.05*r,ivory)
      bead(.753*r,-.009,0,.028*r,bronze)
    })
  }
}
