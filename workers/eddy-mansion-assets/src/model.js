import {setupLighting,glowControls,roomRevision} from './rooms.js'
import {backdrop} from './still.js'
import {doorway,marble,inView} from './apertures.js'
import {registerMat} from './footing.js'
import {garden} from './conservatory.js'
import {bar} from './bar.js'
import {lounge} from './lounge.js'
import {games,passage} from './club.js'
import {suites} from './suites.js'
import {library,study,spiral} from './collections.js'
import {hall} from './reception.js'
import {vs,fs} from './heritage.js'
import {component,partition,rigView} from './detail.js'
import * as T from 'three'
import {isHeritage,layouts,layout} from './atlas.js'
import {maps} from './resources.js'
import {areas,doors,areaAt,block,H} from './plan.js'
import {textures} from './surfaces.js'
const PI=Math.PI,tau=PI*2,{abs,sin,cos}=Math
const walnut='6a412a1',oak='8651311',dark='36221c1',ebony='261a171',wood='5433231',iron='251d190',
  brass='d8a45e3',antique='ae79403',cream='f1dfc60',pale='fff6e30',sand='c6a67e0',stone='efd9ba2',
  maroon='7b252210',green='25473c10',leather='60352a10',olive='5256380',black='2019182',glow='fff1bb9',glass='ffffff8',white='ffffff0'

const V=T.Vector3,M=T.Matrix4, v=new V(), n=new V(), m=new M(), nm=new T.Matrix3(),quat=new T.Quaternion(),up=new V(0,1,0)
const geo={box:new T.BoxGeometry(),face:new T.PlaneGeometry(),ball:new T.SphereGeometry(1,10,7),post:new T.CylinderGeometry(1,1,1,10),rod:new T.CylinderGeometry(1,1,1,6)}
export const scene=new T.Scene(),floorMeshes=[],batches=[]
let transform=new M(),zone,buf,tex
// Capture interaction points using the very same transforms as the furniture.
export const furniture=[],drapes=[],bulbs=[]
export function seat(kind,x,y,z,yaw=0,span=0){
 const f=point(x,y,z),v=point(x+Math.sin(yaw),y,z+Math.cos(yaw)).sub(f)
 const id=kind+'-'+furniture.length
 furniture.push({id,kind,room:zone.id, x:f.x,y:f.y-y,z:f.z,top:f.y,spin:Math.atan2(v.x,v.z),span})
}
export const vessels=[],taken=new Float32Array(96)
let carried
export function vessel(type,x=0,y=0,z=0,flip=false){
 if(!type){carried=null;return}
 const i=vessels.length
 if(i+1>=taken.length)throw Error('Too many drinking vessels')
 const p=point(x,y,z)
 carried={kind:'drink',id:'cup-'+i,index:i+1,type,room:zone.id,x:p.x,y:p.y,z:p.z,flip}
 vessels.push(carried)
}
let fabric
export function windowSet(x,z,w,top,bottom){
 const c=point(x,bottom,z),right=point(x+1,bottom,z).sub(c),inward=point(x,bottom,z+1).sub(c)
 const item={id:'curtain-'+drapes.length,index:drapes.length,kind:'curtain',room:zone.id,
  x:c.x,y:c.y-bottom,z:c.z,bottom:c.y,height:top-bottom,w,right,inward}
 drapes.push(item)
 return (side=0,u)=>{fabric=side?{item,side,u}:null}
}
const screen=new T.Vector2()
const target=new T.WebGLRenderTarget(512,384,{generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
function here(x,y,z,r,fn){
  const parent=transform;transform=parent.clone().multiply(new M().makeRotationY(r).setPosition(x,y,z))
  fn();transform=parent
}
function point(x,y,z){return new V(x,y,z).applyMatrix4(transform)}
function mat(k){if(!/^[a-f0-9]{6}[0-9]{1,3}$/.test(k))throw Error("Bad finish "+k);return [parseInt(k.slice(0,2),16),parseInt(k.slice(2,4),16),parseInt(k.slice(4,6),16),+k.slice(6)]}
function start(id,bounds=areas[id],base=0,height=4.18){
  const [x,X,z,Z]=bounds
  const aoMap=tex.grain
  const lights=()=>Array.from({length:10},()=>new T.Vector4(0,0,0,0))
  zone={id,bounds,base,height,sparks:[],sources:[],ao:aoMap,lamps:lights(),daylight:lights().slice(0,5)}
  reset()
}
const needsCutout=k=>k===112||k===139||k===141||k===142
// Keep the authored grain seed independent of the GPU index width.
let grainOffset=0
function reset(){buf={parts:[],p:[],n:[],c:[],uv:[],i:[],rects:[],folds:[],drinks:[],cutout:false}}
function flush(reflect=false,split=false){
  if(!split)grainOffset=0
  if(!buf.i.length)return
  const geometry=new T.BufferGeometry()
  for(const [name,key,count] of [['position','p',3],['normal','n',3],['uv','uv',2]])
    geometry.setAttribute(name,new T.Float32BufferAttribute(buf[key],count))
  // Store the exact three colour bytes and finish ID directly in one
  // aligned attribute. Avoid allocating a second float copy of the house.
  geometry.setAttribute('style',new T.Uint8BufferAttribute(buf.c,4,true))
  if(buf.drinks.length){
    const items=new Uint8Array(buf.p.length/3)
    for(const [idx,n,slot] of buf.drinks)items.fill(slot,idx,idx+n)
    geometry.setAttribute('goblet',new T.Uint8BufferAttribute(items,1))
  }
  geometry.setIndex(buf.i)
  if(buf.folds.length){
    const cloth=new Float32Array(4*(buf.p.length/3))
    for(const [idx,delta,x,y,z] of buf.folds)cloth.set([x,y,z,delta],idx*4)
    geometry.setAttribute('fold',new T.BufferAttribute(cloth,4))
  }
  const args={...tex,...maps,lightmap:zone.ao,hasLightmap:false,roomProbe:null,hasProbe:false,ao:zone.ao,bounds:new T.Vector4(...zone.bounds),levels:new T.Vector2(zone.base,zone.base+zone.height),
    lamps:zone.lamps,daylight:zone.daylight,mirror:reflect?target.texture:zone.ao,shiny:reflect,screen}
  const uniforms=Object.fromEntries(Object.entries(args).map(([k,value])=>[k,{value}]))
  const mesh=new T.Mesh(geometry,new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms,side:T.FrontSide}))
  if(reflect)mesh.material.defines={MARBLE:1}
  if(buf.folds.length){mesh.material.defines={CURTAINS:1};mesh.frustumCulled=false}
  if(buf.drinks.length){
    mesh.material.defines={...mesh.material.defines,DRINKS:1};uniforms.taken={value:taken}
  }
  // Most batches are solid. Keep discard out of their shader entirely so
  // tile GPUs can reject covered fragments before evaluating the finishes.
  if(buf.cutout)
    mesh.material.defines={...mesh.material.defines,CUTOUT:1}
  if(isHeritage(zone.id)){
    mesh.userData.rects=buf.rects
    mesh.userData.sources=zone.sources
    mesh.userData.sparks=zone.sparks
  }
  if(buf.parts.length&&!reflect)mesh.userData.parts=buf.parts
  mesh.name=zone.id;scene.add(mesh);batches.push(mesh)
  if(reflect)floorMeshes.push(mesh)
  reset()
}
function halo(x,y,z,r,opacity=.21){
  const p=point(x,y,z)
  zone.sparks.push([p.x,p.y,p.z,r,opacity])
}
const halos=[]
function lightHalos(){
  const ids=new Set()
  for(let mesh of batches){
    const z=mesh.userData.sparks
    if(!z?.length||ids.has(mesh.name))continue
    ids.add(mesh.name)
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(z.flatMap(p=>p.slice(0,3)),3))
    geometry.setAttribute('flare',new T.Float32BufferAttribute(z.flatMap(p=>p.slice(3)),2))
    const mat=new T.ShaderMaterial({
      uniforms:{screen:{value:screen},dimmer:glowControls(mesh.name,geometry)},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`attribute vec2 flare;attribute float lightID;uniform float dimmer[48];uniform vec2 screen;varying float a;
        void main(){
          vec4 at=modelViewMatrix*vec4(position,1.);
          float d=max(.1,-at.z);
          at.z+=min(d*.045,.127);
          gl_Position=projectionMatrix*at;
          gl_PointSize=clamp(flare.x*screen.y*projectionMatrix[1].y/d,3.,432.);
          a=flare.y*dimmer[int(lightID)];
        }`,
      fragmentShader:`varying float a;
        void main(){
          float d=2.*length(gl_PointCoord-.5);
          float q=max(0.,1.-d);
          gl_FragColor=vec4(vec3(1.,.628,.22),a*q*q/(1.+18.*d*d));
        }`
    })
    const glow=new T.Points(geometry,mat);glow.name=mesh.name;glow.renderOrder=3
    scene.add(glow);halos.push(glow)
  }
}
function emit(shape,x,y,z,w,h,d,k,q){
  m.compose(v.set(x,y,z),q||quat.identity(),n.set(w,h,d)).premultiply(transform)
  nm.getNormalMatrix(m)
  const a=shape.attributes,p=a.position,count=p.count,[r,g,b,t]=mat(k)
  const browser=typeof window!=='undefined'
  if(browser&&buf.p.length/3+count>65534)flush(false,true)
  const offset=buf.p.length/3,first=buf.i.length
  if(needsCutout(t))buf.cutout=true
  if(carried)buf.drinks.push([offset,count,carried.index])
  if(t===9||t===137||t===139){
    const c=new V().setFromMatrixPosition(m)
    if(!shape.boundingBox)shape.computeBoundingBox()
    shape.boundingBox.getCenter(c).applyMatrix4(m)
    bulbs.push({x:c.x,y:c.y,z:c.z,room:zone.id,t})
  }
  const fine=isHeritage(zone.id)
  if(fine&&(shape===geo.box||shape===geo.face))buf.rects.push([offset,count])
  const shift=(grainOffset*.132739)%1,ori=w>h&&w>=d?0:h>d?1:2
  for(let i=0;i<count;i++){
    // Walnut uses oriented grain coordinates exclusively. Reuse the same
    // full-precision UV pair as all other finishes instead of storing both.
    if(t===1){
      const X=p.getX(i)*w,Y=p.getY(i)*h,Z=p.getZ(i)*d
      const u=ori===0?X:ori===1?Y:Z,other=ori===0?Y+Z:ori===1?X+Z:X+Y
      buf.uv.push(other*.62+shift,u*.426+shift*.5)
    }else buf.uv.push(a.uv?.getX(i)||0,a.uv?.getY(i)||0)
    v.fromBufferAttribute(p,i).applyMatrix4(m);n.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm)
    if(fabric){
      const {item:o,side,u}=fabric
      const t=u==null?a.uv.getX(i):u, amount=side===1?t:1-t
      const d=(v.x-o.x)*o.right.x+(v.z-o.z)*o.right.z
      // Keep the outer hem on the rail. Loose pleats fan out from the centre.
      const reach=u===-1?o.w*.5+.12:amount*(o.w*.5+.147)-.018
      const dx=u===-1?side*.25:side*reach-d
      const sway=.034*Math.sin((t||0)*49+v.y*2.1)
      buf.folds.push([offset+i,o.index+1,dx*o.right.x+sway*o.inward.x,0,dx*o.right.z+sway*o.inward.z])
    }
    buf.p.push(v.x,v.y,v.z);buf.n.push(n.x,n.y,n.z);buf.c.push(r,g,b,t)
  }
  if(shape.index)for(const j of shape.index.array)buf.i.push(offset+j)
  else for(let j=0;j<count;j++)buf.i.push(offset+j)
  if(browser)buf.parts.push(component(shape,offset,first,buf.i.length-first,needsCutout(t)))
  grainOffset+=count
  if(grainOffset>175000)flush()
}
function box(x,y,z,w,h,d,k,angle=0){emit(geo.box,x,y,z,w,h,d,k,angle?quat.setFromAxisAngle(up,angle):null)}
function face(x,y,z,w,h,k,flat=false){
 if(flat && [14,26,27,28].includes(+k.slice(6))){
  registerMat(point(x,y,z),point(x+w/2,y,z),point(x,y,z+h/2),zone.id)
 }
 emit(geo.face,x,y,z,w,h,1,k,flat?quat.setFromAxisAngle(v.set(1,0,0),-PI/2):null)}
function ball(x,y,z,w,h,d,k){emit(geo.ball,x,y,z,w,h,d,k)}
function cyl(x,y,z,r,h,k,t=1,segments=16){
  const key=segments+'-'+t
  emit(geo[key]??=new T.CylinderGeometry(t,1,1,segments),x,y,z,r,h,r,k)
}
function line(a,b,r,k,square=false){
  const q=new V(...b).sub(new V(...a)),len=q.length()
  emit(square?geo.box:geo.rod,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,square?2*r:r,len,square?2*r:r,k,quat.setFromUnitVectors(up,q.normalize()))
}
// Continuous concentric bands stay joined even on very shallow elliptical arches.
function arc(x,y,z,rx,ry,r,k,from=0,to=PI,count=28){
  const steps=Math.max(count,Math.ceil((to-from)*26))
  const p=[],uv=[],index=[]
  for(let side=0;side<4;side++){
    const a=[[1,1],[-1,1],[-1,-1],[1,-1]]
    for(let i=0;i<=steps;i++){
      const t=from+(to-from)*i/steps, o=p.length/3
      for(let j=0;j<2;j++){
        const [u,v]=a[(side+j)%4]
        p.push(x+(rx+r*u)*cos(t),y+(ry+r*u)*sin(t),z+v*r)
        uv.push(i/steps,j)
      }
      if(i)index.push(o-2,o,o+1,o-2,o+1,o-1)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.userData.grid=[1,steps,4]
  g.setIndex(index);g.computeVertexNormals()
  emit(g,0,0,0,1,1,1,k)
}
function sheet(points,depth,k){
  const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,steps:1})
  emit(geo,0,0,-depth/2,1,1,1,k)
}
function light(x,y,z,w,day=false){
  let p=point(x,y,z),l=(day?zone.daylight:zone.lamps).find(a=>!a.w)
  if(l)l.set(p.x,p.y,p.z,w)
  if(isHeritage(zone.id))zone.sources.push([p.x,p.y,p.z,w,day?1:0,day?1.05:.164])
}
// Object and step shadows now come entirely from the room lightmaps.
function solid(x,z,w,d,y=0){
  const p=point(x,y,z),e=transform.elements
  block(p.x,p.z,abs(e[0])*w+abs(e[8])*d,abs(e[2])*w+abs(e[10])*d,p.y)
}
function frame(x,y,z,w,h,r,d,k){
  for(const i of [-1,1]){
    box(x+i*(w-r)/2,y,z,r,h,d,k)
    box(x,y+i*(h-r)/2,z,w-2*r,r,d,k)
  }
}
function windowPane(w,bottom,spring,rise,z=0,days=true,bars=4){
  const R=w/2,h=spring-bottom
  box(0,bottom+h/2,z,w,h,.065,glass)
  if(rise>.01){
    const p=[]
    for(let i=0;i<=32;i++)p.push([cos(i*PI/32)*R,spring+sin(i*PI/32)*rise])
    here(0,0,z,0,()=>sheet(p,.062,glass))
    for(const [ext,d,r,k] of [[.10,.035,.105,cream],[0,.09,.06,wood],[-.06,.12,.014,brass]])arc(0,spring,z+d,R+ext,rise+ext,r,k)
    arc(0,spring,z+.122,R*.29,rise*.29,.025,wood)
    for(let i=1;i<8;i++){
      const t=PI*i/8
      line([R*.29*cos(t),spring+rise*.29*sin(t),z+.11],[R*cos(t),spring+rise*sin(t),z+.11],.021,wood,true)
    }
  }
  for(const sign of [-1,1]){
    box(sign*(R+.105),bottom+h/2,z+.055,.18,h,.15,cream)
    box(sign*R,bottom+h/2,z+.11,.13,h,.1,wood)
  }
  for(let i=1;i<bars;i++)box(w*(i/bars-.5),bottom+h/2,z+.097,i*2===bars?.085:.041,h,.056,wood)
  const num=Math.max(2,Math.round(h/.76))
  for(let i=0;i<=num;i++)box(0,bottom+h*i/num,z+.098,w,i===0||i===num?.11:.039,.07,wood)
  box(0,bottom-.04,z+.105,w+.46,.12,.29,stone)
  if(days)light(0,bottom+h*.64,z+.56,5.1,true)
}
function archCap(w,spring,rise,ceiling,d,k){
  const p=[[-w/2,ceiling],[w/2,ceiling]]
  for(let i=0;i<=32;i++)p.push([cos(i*PI/32)*w/2,spring+rise*sin(i*PI/32)])
  here(0,0,d/4,0,()=>sheet(p,d/2,k))
}
function panels(start,end,h,k,trim,variant='full'){
  let len=end-start;if(len<=.03)return
  const x=(end+start)/2,plaster=variant==='plaster',lowWall=variant==='low'||plaster
  box(x,h/2,.041,len,h,.084,k)
  if(variant==='plain')return
  const high=lowWall?1.01:h-.23
  const edge=variant==='office'?'4348320':plaster?cream:trim
  if(lowWall)box(x,high/2,.09,len,high,.036,plaster?cream:wood)
  for(const [yy,hh,d,t] of [[.11,.22,.115,edge],[.23,.034,.14,edge],[1,.07,.092,edge],[1.063,.045,.125,edge],[h-.19,.16,.10,edge],[h-.1,.058,.17,edge],[h-.033,.068,.22,plaster?cream:trim]]){
    box(x,yy,.06+d/2,len,hh,d,t)
  }
  const count=Math.max(1,Math.round(len/1.36)),span=len/count
  if(span<.4)return
  for(let j=0;j<count;j++){
    let cx=start+span*(j+.5)
    frame(cx,.62,.125,span-.135,.568,.037,.055,edge)
    if(variant==='low')continue
    // Recessed textile wall panels can be changed without interrupting the dado.
    const paper={office:'615e4a105',damask:'ffffff104',rose:'fff9f2105',stripe:'ffffff106',silk:'ccc2a5105',plum:'fcddd2104',tea:'fff4d4107'}[variant]
    if(paper&&span>.5){
      const cy=(h+.88)/2, ph=h-1.65
      face(cx,cy,.089,span-.197,ph-.05,paper)
      frame(cx,cy,.137,span-.195,ph-.062,.011,.016,variant==='office'?'65583e0':antique)
      frame(cx,.62,.145,span-.209,.488,.012,.015,oak)
      for(const a of [-1,1])for(const b of [-1,1]){
        box(cx+a*(span/2-.141),cy+b*(ph/2-.061),.133,.081,.081,.022,edge)
        ball(cx+a*(span/2-.141),cy+b*(ph/2-.061),.147,.027,.027,.013,brass)
      }
    }
    frame(cx,(h+.88)/2,.106,span-.14,h-1.65,.043,.057,edge)
    frame(cx,(h+.88)/2,.11,span-.24,h-1.75,.015,.03,variant==='office'?'7774580':plaster?sand:k===olive?olive:oak)
  }
}
function lintel(w,h,main=false,plaster=false){
  const rise=Math.min(w*.295,.80),spring=main?2.76:2.32
  const k=plaster?cream:wood
  archCap(w,spring,rise,h,.17,plaster?cream:walnut)
  for(const [th,rad,depth,c] of [[.116,.076,.135,k],[.024,.037,.197,plaster?stone:dark],[.07,.012,.213,brass]]){
    for(let i of [-1,1])box(i*(w/2+th),spring/2,depth,rad*2,spring,.14,c)
    arc(0,spring,depth,w/2+th,rise+th,rad,c)
  }
  for(const i of [-1,1])for(const y of [.15,spring-.07])box(i*(w/2+.104),y,.14,.3,.145,.259,k)
}
function room(id,k=walnut,variant='full',options={}){
  const [x,X,z,Z]=areas[id],h=zone.height,W=X-x,D=Z-z
  if(id!=='music')box((x+X)/2,-.075,(z+Z)/2,W,.15,D,'f6e5d35')
  box((x+X)/2,h+.09,(z+Z)/2,W,.175,D,cream)
  // Every shared doorway uses the same plan record as the collision system.
  for(const [px,pz,rot,len,axis] of [[(x+X)/2,z,0,W,'z'],[X,(z+Z)/2,-PI/2,D,'x'],[(x+X)/2,Z,PI,W,'z'],[x,(z+Z)/2,PI/2,D,'x']]){
    here(px,0,pz,rot,()=>{
      let a=-len/2
      const ds=doors.filter(([cx,cz,dir,w,l])=>l===+(zone.base>0)&&axis===dir&&(axis==='x'?Math.abs(cx-px)<.01&&abs(cz-pz)<len/2:Math.abs(cz-pz)<.01&&abs(cx-px)<len/2))
      // Visit openings in the direction of the local wall. Opposite faces
      // have opposite handedness. A later span must never cover an earlier door.
      ds.sort((a,b)=>(a[0]-b[0])*cos(rot)-(a[1]-b[1])*sin(rot))
      for(const [cx,cz,dir,w] of ds){
        let u=(cx-px)*cos(rot)-(cz-pz)*sin(rot)
        panels(a,u-w/2,h,k,wood,options[rot]||variant)
        here(u,0,0,0,()=>lintel(w,h,w>3,variant==='plaster'))
        a=u+w/2
      }
      panels(a,len/2,h,k,wood,options[rot]||variant)
    })
  }
  const cx=(x+X)/2,cz=(z+Z)/2
  if(options.customCeiling)return
  for(let j=0;j<2;j++){
    const t=j*.14+.69
    for(const i of [-1,1]){
      box(cx+i*(W/2-t),h-.025,cz,.06,.058,D-2*t,stone)
      box(cx,h-.025,cz+i*(D/2-t),W-2*t,.058,.06,stone)
    }
  }
}
const mirrorCam=new T.PerspectiveCamera(),flip=new M().makeScale(1,-1,1)
mirrorCam.matrixAutoUpdate=false
export function createHouse(strict=false){
 for(const _ of houseSteps(strict)){}
 return scene
}
export function* houseSteps(strict=false,compact=false){
  tex=textures()
  yield 1;hall();yield 2;passage('west',-7.4);passage('east',7.4)
  yield 3;library();yield 4;games();spiral()
  yield 5;lounge();yield 6;bar();yield 7;garden()
  yield 8;study();yield 9;suites();yield 10
  buf=null
  layout(scene,strict)
  setupLighting(batches,bulbs,drapes);yield 11
  if(typeof window!=='undefined'){
    // Preserve full precision for positions, light coordinates and grain direction.
    // Bounds are computed before compact GPU uploads release CPU arrays.
    for(let mesh of batches){
      const g=mesh.geometry,a=g.attributes
      g.setAttribute('normal',new T.Int16BufferAttribute(Int16Array.from(a.normal.array,c=>Math.round(c*32767)),3,true))
      if(!floorMeshes.includes(mesh))indexBatches(mesh)
      // The static house has no deformations. Keep draw ranges and bounds for
      // culling, releasing duplicate CPU vertex arrays after GPU upload on mobile.
      if(compact){
        g.computeBoundingSphere()
        for(const attr of [...Object.values(g.attributes),g.index])
          attr.onUpload(function(){this.array=null})
      }
      delete mesh.userData.rects
      delete mesh.userData.sources
    }
    for(const id in layouts)delete layouts[id]
  }
  lightHalos()
  scene.background=new T.Color(0xefdcb9)
  return scene
}
// Cull adjacent spaces whose connecting openings are outside the camera frustum.
export const links=[['hall','west'],['hall','east'],['west','library'],['east','music'],['west','cards'],['east','bar'],['library','cards'],['music','bar'],['garden','bar'],['stair','library'],['stair','study'],['study','master'],['master','hall'],['hall','guest']]
const portal=doors.map(([x,z,axis,w,f])=>{
  const dx=axis==='x'?.27:w*.5,dz=axis==='x'?w*.5:.27
  return new T.Box3(new V(x-dx,f*H-.2,z-dz),new V(x+dx,f*H+3.68,z+dz))
})
export let relief=0,reusingRoom=false
export function adjustWork(value){
  relief=value;sceneRevision++
  document.documentElement.classList.toggle('economy',value>0)
}
function indexBatches(mesh){
  const cutouts=!!mesh.material.defines.CUTOUT
  partition(mesh,mesh.userData.parts,cutouts)
  delete mesh.userData.parts
  mesh.userData.runs=[]
  mesh.userData.materials=[mesh.material]
  if(cutouts){
    // Only the runs with round cut-outs or fire require fragment discard.
    // Both variants follow the same lights, drinks, curtains and probes.
    const defines={...mesh.material.defines}
    delete defines.CUTOUT
    mesh.userData.materials.push(new T.ShaderMaterial({defines,vertexShader:vs,
      fragmentShader:fs,uniforms:mesh.material.uniforms,side:T.FrontSide}))
  }
}
function clipRanges(mesh,info,camera,reflected,quality){
  const g=mesh.geometry
  if(!mesh.userData.ranges)return
  g.clearGroups()
  g.setDrawRange(0,Infinity)
  const pool=mesh.userData.runs
  const scale=1.65/camera.projectionMatrix.elements[5]
  const factor=quality?(quality===2?1:.62)*(reflected?2.4:1)*scale:0
  const spans=mesh.userData.ranges
  for(const r of spans){
    if(!inView(info,r.box)){r.level=-1;continue}
    const d=factor&&factor*r.box.distanceToPoint(camera.position)
    // Give the ceilings a little more detail. Use independent thresholds
    // in each direction so small camera movements don't flip a mesh back.
    const last=reflected?r.mirrorLevel:r.mainLevel
    const near=r.box.min.y-camera.position.y>1.5?3.7:3.05
    r.level=d>(last===2?7.75:8.25)?2:d>(last?near-.24:near+.12)?1:0
    if(reflected)r.mirrorLevel=r.level
    else r.mainLevel=r.level
  }
  for(let level=0;level<=(factor?2:0);level++){
    let run
    const bridge=3*(level?1070:1800)
    for(const r of spans){
      if(r.level!==level){if(r.level!==-1)run=null;continue}
      const start=level===2?r.far:level?r.mid:r.start
      const count=level===2?r.farCount:level?r.midCount:r.count
      // A short gap can be cheaper than an extra WebGL call. Never cross a
      // visible span from a different level or it would draw both meshes.
      if(run&&r.material===run.materialIndex&&start-run.start-run.count<=bridge)
        run.count=start+count-run.start
      else{
        run=pool[g.groups.length]??={}
        run.materialIndex=r.material
        run.start=start;run.count=count;g.groups.push(run)
      }
    }
  }
  if(g.groups.length===0)mesh.visible=false
  else mesh.material=mesh.userData.materials
}
let sceneRevision=0
// One reflection probe per lit room, including the upper gallery in the hall.
const probes=new Map()
export function captureInteriors(renderer,selection){
 sceneRevision++
 const bg=scene.background
 for(const mesh of batches)if(mesh.userData.ranges){
   mesh.material=mesh.userData.materials[0]
   mesh.geometry.clearGroups()
   mesh.geometry.setDrawRange(0,mesh.userData.originalCount)
 }
 scene.background=new T.Color(0x513e32)
 for(const h of halos)h.visible=false
 for(const f of floorMeshes)f.material.uniforms.shiny.value=false
 renderer.getDrawingBufferSize(screen)
 for(const [name,x,y,z] of [['hall',0,3.28,2.05],['library',-13.5,1.95,4.44],['study',-15.8,6.18,5.19],['stair',-21.86,3.97,6.29],
    ['master',-9.58,6.21,2.28],['guest',9.86,6.29,5.1],['west',-7.4,1.7,2.2],['east',7.4,1.7,2.2],
    ['music',13.8,1.42,4.5],['cards',-13.3,1.43,-3.74],['bar',15.411,1.59,-4.442],['garden',13.8,1.288,-11.718]]){
   if(selection&&!selection.has(name))continue
   probes.get(name)?.dispose()
   const rt=new T.WebGLCubeRenderTarget(192,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
   const camera=new T.CubeCamera(.063,34,rt)
   camera.position.set(x,y,z)
   for(const mesh of batches){
     mesh.visible=mesh.name===name
     if(mesh.visible){
       mesh.material.uniforms.roomProbe.value=null
       mesh.material.uniforms.hasProbe.value=false
     }
   }
   camera.update(renderer,scene)
   probes.set(name,rt)
   for(const mesh of batches)if(mesh.visible){
     mesh.material.uniforms.roomProbe.value=rt.texture
     mesh.material.uniforms.hasProbe.value=true
   }
 }
 scene.background=bg
}
// Intersect projected door rectangles from room to room. This is conservative
// for arches and for the near plane, and still sees through multiple openings.
const reference=typeof REFERENCE_RENDER!=='undefined'&&REFERENCE_RENDER
const frustum=new T.Frustum(),pv=new M(),corner=new V(),whole=[-1,-1,1,1]
function throughDoors(camera,id,aperture=whole){
  pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  frustum.setFromProjectionMatrix(pv)
  const windows=portal.map(box=>{
    if(!frustum.intersectsBox(box))return null
    const r=[1,1,-1,-1]
    for(let i=0;i<8;i++){
      corner.set((i&1?box.max:box.min).x,(i&2?box.max:box.min).y,(i&4?box.max:box.min).z)
      if(frustum.planes[5].distanceToPoint(corner)<.04)return whole
      corner.applyMatrix4(pv)
      r[0]=Math.min(r[0],corner.x-.014);r[1]=Math.min(r[1],corner.y-.014)
      r[2]=Math.max(r[2],corner.x+.014);r[3]=Math.max(r[3],corner.y+.014)
    }
    return r
  })
  const visible=new Map()
  const test=windows.map((r,i)=>r&&doorway(camera.position,i))
  const floor=camera===mirrorCam?marble(camera.position):null
  function enter(key,clip,used,depth,route=[]){
    const existing=visible.get(key)
    if(existing){
      existing.routes.push(route)
      existing.depth=Math.min(depth,existing.depth)
      for(let i=0;i<4;i++)existing.region[i]=i<2?Math.min(existing.region[i],clip[i]):Math.max(existing.region[i],clip[i])
    }else visible.set(key,{depth,region:clip.slice(),routes:[route],floor})
    for(let i=0;i<links.length;i++){
      const [a,b]=links[i],r=windows[i]
      if((used&(1<<i))||!r||(key!==a&&key!==b))continue
      const x0=Math.max(clip[0],r[0]),x1=Math.min(clip[2],r[2])
      const y0=Math.max(clip[1],r[1]),y1=Math.min(clip[3],r[3])
      if(x0>=x1||y0>=y1)continue
      enter(key===a?b:a,[x0,y0,x1,y1],used|(1<<i),depth+1,test[i]?route.concat(test[i]):route)
    }
  }
  enter(id,aperture,0,0)
  for(let [i,box] of portal.entries())if(box.distanceToPoint(camera.position)<.69)
    for(const key of links[i])if(!visible.has(key))enter(key,aperture,1<<i,1)
  for(const info of visible.values()){
    const cut=info.volume=frustum.clone()
    const e=pv.elements,q=info.region
    // Side planes in world coordinates from the conservative screen-space
    // bounds. Leave near and far planes identical to the main camera.
    for(let j=0;j<4;j++){
      const a=j%2,s=j<2?1:-1
      cut.planes[j].setComponents(s*(e[a]-q[j]*e[3]),s*(e[a+4]-q[j]*e[7]),
        s*(e[a+8]-q[j]*e[11]),s*(e[a+12]-q[j]*e[15])).normalize()
    }
  }
  return visible
}
function show(camera,visible,reflected,cache){
  for(const mesh of batches){
    const floor=floorMeshes.includes(mesh)
    mesh.visible=visible.has(mesh.name)&&(floor?!reflected:cache!==2)
    const info=visible.get(mesh.name)
    mesh.renderOrder=info?.depth??0
    if(mesh.visible&&!reference)clipRanges(mesh,info,camera,reflected,cache===1?0:relief)
  }
  for(const glow of halos)glow.visible=!reflected&&visible.has(glow.name)
}
// Use exactly the same portal and reflected-camera tests as the main pass.
function reflectedCamera(camera){
 mirrorCam.projectionMatrix.copy(camera.projectionMatrix)
 mirrorCam.matrix.copy(flip).multiply(camera.matrixWorld).multiply(flip)
 mirrorCam.matrixWorldNeedsUpdate=true
 mirrorCam.updateMatrixWorld(true)
 return mirrorCam
}
// Only the marble in the hall samples the mirror. Project its quadrilateral,
// clipping the edges in homogeneous coordinates before dividing by w. This
// also works with a shifted lens, or when standing directly above the floor.
const floorCorners=Array.from({length:4},()=>new T.Vector4())
const hit=new T.Vector4()
function mirrorWindow(region){
  const [left,right,back,front]=areas.hall
  const p=floorCorners
  p[0].set(left,0,back,1).applyMatrix4(pv)
  p[1].set(left,0,front,1).applyMatrix4(pv)
  p[2].set(right,0,front,1).applyMatrix4(pv)
  p[3].set(right,0,back,1).applyMatrix4(pv)
  let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity
  function add(v){
    const x=v.x/v.w,y=v.y/v.w
    l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y)
  }
  for(let i=0;i<4;i++){
    const a=p[i],d=p[(i+1)%4],u=a.z+a.w,v=d.z+d.w
    if(u>=0)add(a)
    if((u<0)!==(v<0))add(hit.lerpVectors(a,d,u/(u-v)))
  }
  l=Math.max(l,region[0],-1);r=Math.min(r,region[2],1)
  b=Math.max(b,region[1],-1);t=Math.min(t,region[3],1)
  if(l>=r||b>=t)return null
  // Mirror lookup flips Y. Leave a generous border for waviness and filtered
  // mip levels so that a moving camera never reveals a cropped reflection.
  const padX=.012+40/Math.max(1,target.width),padY=.012+40/Math.max(1,target.height)
  return [Math.max(-1,l-padX),Math.max(-1,-t-padY),Math.min(1,r+padX),Math.min(1,-b+padY)]
}
// Share one set of portal tests between streaming, residents and drawing.
export function planView(camera,pose){
  camera.updateMatrixWorld()
  const location=areaAt(pose)
  const id=location==='steps'||location==='gallery'?'hall':location
  const visible=throughDoors(camera,id),ids=new Set(visible.keys())
  const {x,z}=camera.position
  const aperture=abs(x)<9&&z>-6.5&&visible.has('hall')&&
    (reference?whole:mirrorWindow(visible.get('hall').region))
  const reflection=aperture?throughDoors(reflectedCamera(camera),'hall',aperture):null
  if(reflection)for(const k of reflection.keys())ids.add(k)
  return {visible,reflection,ids}
}
export function roomsInView(camera,pose){return planView(camera,pose).ids}

// A skinned mesh's original bounds describe its bind pose. Test the complete
// moving figure once per camera instead, leaving animation and navigation live.
const envelope=new T.Box3()
let background,reflectionBase
const held=taken.slice()
function depthOnly(on){
  for(const mesh of batches){
    if(!mesh.visible)continue
    const data=mesh.userData
    if(!data.materials)continue
    if(!data.depth){
      data.depth=data.materials.map(mat=>new T.ShaderMaterial({
        defines:mat.defines,uniforms:mat.uniforms,vertexShader:vs,colorWrite:false,
        fragmentShader:`
          varying vec2 U;
          varying vec3 power;
          flat varying float K;
          void main(){
            #ifdef CUTOUT
            int k=int(K+.5);
            if((k==112||k==141||k==142)&&length(U-.5)>.5)discard;
            if(k==139&&power.x<.02)discard;
            #endif
            gl_FragColor=vec4(0.);
          }`
      }))
    }
    mesh.material=on?data.depth:data.materials
  }
}
function drawPass(renderer,camera,visible,reflected){
  const base=reflected?reflectionBase:background
  const size=reflected?target:null
  let cache=base.check(!reference&&relief>0,camera,size?.width??screen.x,size?.height??screen.y,sceneRevision+roomRevision)
  show(camera,visible,reflected,cache)
  const hidden=[]
  const field=visible.values().next().value.volume
  const family=scene.children.find(m=>m.name==='Family')
  if(cache===1){
    const actors=family?.visible
    if(family)family.visible=false
    for(const h of halos)h.visible=false
    for(const m of floorMeshes)m.visible=false
    if(!base.record(renderer,camera,depthOnly))cache=0
    if(family)family.visible=actors
    show(camera,visible,reflected,cache?2:0)
  }
  if(!reflected)reusingRoom=cache===2
  base.image.visible=!!cache
  if(!reference&&family?.visible)for(const group of family.children){
    const {resident,radius,room,marker}=group.userData
    if(marker&&group.visible){
      const {x,y,z}=group.position
      envelope.min.set(x-.67,y-.1,z-.67);envelope.max.set(x+.67,y+1.6,z+.67)
      if(!inView(visible.get(marker),envelope)){
        group.visible=false;hidden.push(group)
      }
    }
    if(!resident||!group.visible)continue
    if(!radius){
      if(group.userData.detail)rigView(group.userData.detail,false)
      continue
    }
    const {x,y,z}=group.position
    envelope.min.set(x-radius,y-.43,z-radius)
    envelope.max.set(x+radius,y+2.92,z+radius)
    // An actor straddling a doorway can project into either room.
    const crossing=portal.some((box,i)=>links[i].includes(room)&&box.intersectsBox(envelope))
    const info=visible.get(room)
    if(!(crossing?field.intersectsBox(envelope):inView(info,envelope))){
      group.visible=false
      hidden.push(group)
    }else if(group.userData.detail){
      const distant=!group.userData.lead&&group.position.distanceToSquared(camera.position)>(relief===2?26:49)
      rigView(group.userData.detail,!!relief&&(reflected||distant))
    }
  }
  try{renderer.render(scene,camera)}
  finally{base.image.visible=false;for(const group of hidden)group.visible=true}
}
export function render(renderer,camera,pose,view=planView(camera,pose)){
  renderer.getDrawingBufferSize(screen)
  const {visible,reflection}=view
  background??=backdrop(scene)
  reflectionBase??=backdrop(scene,true)
  for(let i=1;i<taken.length;i++)if(held[i]!==taken[i]){
    held.set(taken);sceneRevision++;break
  }
  if(reflection){
    const w=Math.max(240,Math.round(Math.min(760,screen.x*.545))),h=Math.round(w*screen.y/screen.x)
    if(target.width!==w||target.height!==h)target.setSize(w,h)
    renderer.setRenderTarget(target)
    try{drawPass(renderer,mirrorCam,reflection,true)}
    finally{renderer.setRenderTarget(null)}
  }
  for(const m of floorMeshes)m.material.uniforms.shiny.value=!!reflection
  drawPass(renderer,camera,visible,false)
}

// Shared construction tools used by the detailed rooms. All geometry is
// in world metres after batching. 'local' also allows a pivot on X or Z.
function local(x,y,z,rx,ry,rz,fn,scale=1){
 const parent=transform
 const s=new M().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'))
 s.scale(new V(scale,scale,scale));s.setPosition(x,y,z)
 transform=parent.clone().multiply(s);fn();transform=parent
}
function source(x,y,z,power,kind=0,radius=.16){
 const p=point(x,y,z)
 zone.sources.push([p.x,p.y,p.z,power,kind,radius])
 if(kind>=2)return
 const l=(kind===1?zone.daylight:zone.lamps).find(v=>!v.w)
 if(l)l.set(p.x,p.y,p.z,power)
}
export {halo,here,point,local,source,start,flush,emit,box,face,ball,cyl,line,arc,solid,frame,panels,lintel,windowPane,light,room,column}
function column(x,y,z,h,r=.28){
  solid(x,z,2.4*r,2.4*r,y)
  box(x,y+.29,z,r*2.59,.58,r*2.59,stone)
  box(x,y+.07,z,r*2.94,.14,r*2.94,sand)
  box(x,y+h-.11,z,r*2.98,.22,r*2.98,cream)
  cyl(x,y+h/2+.16,z,r,h-.81,cream,.91,32)
  for(let i=0;i<18;i++){
    const t=i*tau/18
    cyl(x+.965*r*cos(t),y+h/2+.13,z+.965*r*sin(t),.036,h-1.48,stone,.8,8)
  }
  for(let [yy,u,d,k] of [[.56,1.33,.114,cream],[.678,1.21,.105,stone],[.757,1.05,.038,antique],[h-.56,1.075,.054,brass],[h-.38,1.145,.265,stone],[h-.22,1.38,.126,cream]])
    cyl(x,y+yy,z,r*u,d,k,1,28)
}
