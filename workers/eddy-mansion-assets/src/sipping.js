import * as T from 'three'
import {progress} from './life.js'

// Local to the Head bone in both the full and resident rigs. The muzzle
// slopes away below each nose. Fit a small lip to its measured curvature.
// y, z at lip centre, slope, vertical and horizontal curvature, width, height.
export const heldScale=1.12
const shape={
 Eddy:   [.018,.3389,.23,1.4,2.9,.032,.0245],
 Phoebe: [-.007,.3144,.95,23,6.2,.024,.017],
 Noir:   [-.009,.3338,.52,17,5.2,.026,.0185],
 Celeste:[-.003,.3188,.68,10,7.6,.024,.018],
 Elsie:  [.004,.3226,.58,9,7.3,.026,.020]
}
function lipPoint(name,out){
 const [y,z]=shape[name]
 return out.set(0,y-.002,z+.010)
}
// The arm and glass solve against the same point on the moving rim. Work on
// the unscaled model, then account for the authored cup and character scales.
export function sipContact(body,head,d){
 const local=new T.Matrix4().copy(body.matrixWorld).invert().multiply(head.matrixWorld)
 const forward=new T.Vector3(0,0,1).transformDirection(local)
 const amount=d.lift,type=d.item.type,tea=type==='Teacup',stem=type==='Stem glass'
 const radius=tea?.09:stem?.036:.053
 const tilt=-amount*(.84+.13*progress((2-d.amount-(d.sipped?progress((d.sip-.4)/.45):0))*.9))
 const yaw=amount*Math.atan2(forward.x,forward.z)
 const rot=new T.Euler(tilt,yaw,0,'YXZ')
 const size=heldScale/body.scale.x
 const rim=new T.Vector3(0,d.h,-radius).multiplyScalar(size).applyEuler(rot)
 const base=lipPoint(body.name,new T.Vector3()).applyMatrix4(local).sub(rim)
 const grip=new T.Vector3(tea?-.113:stem?-.076:-.096,tea?.052:stem?.085:.057,-.015)
 grip.multiplyScalar(size).applyEuler(rot).add(base)
 return {grip,base:base.applyMatrix4(body.matrix),tilt,yaw}
}
function sipping(d){
 if(!d?.sip||!d.hand)return 0
 // Anticipate the rim and release after the glass has started to lower.
 return progress((1.745-d.sip)/.255)*progress((d.sip-.033)/.265)*d.hand
}
function lips(name){
 const [, ,slope,cy,cx,w,h]=shape[name]
 const rose=name==='Celeste'||name==='Noir'
 const ring=[
   [0,.002,0x1b0b15],[.41,.003,0x220e18],[.60,.005,0x2b101b],
   [.66,.008,0x32121e],[.77,.010,rose?0x69334c:0x853f38],
   [.88,.008,rose?0x4a2438:0x542020],[.96,.004,0x341520],[1,.0007,0x421d22],[1.04,-.003,0x4b2429]
 ]
 const positions=[],colors=[],indices=[],count=48
 for(const [i,[r,z,tint]] of ring.entries()){
   for(let j=0;j<count;j++){
     const a=j*Math.PI*2/count,c=Math.cos(a),s=Math.sin(a)
     const x=c*r*w,y=s*r*h*(1-.08*s)
     const relief=z-cx*x*x-cy*y*y+slope*y
     positions.push(x,y,relief)
     const color=new T.Color(tint)
     if(s<0&&(i===1||i===2||i===4))color.lerp(new T.Color(rose?0xd57698:0xf08379),(-s)**4*(i===4?.68:.38))
     colors.push(...color.toArray())
     if(!i)continue
     const k=i*count+j,next=i*count+(j+1)%count
     indices.push(k-count,k,next,k-count,next,next-count)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.61,side:T.DoubleSide}))
 o.name='Sipping lips'
 o.position.set(0,shape[name][0],shape[name][1])
 o.visible=false
 return o
}
// Eddy's smile belongs to the face atlas. Compress only that patch towards
// the lips. Sample clean fur at the same height to preserve its shading.
function painted(material,amount){
 material.customProgramCacheKey=()=> 'mansion-painted-sip-1'
 material.onBeforeCompile=shader=>{
   shader.uniforms.uPurse=amount
   shader.fragmentShader='uniform float uPurse;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     #ifdef USE_MAP
     if(uPurse>0.0){
       vec2 p=vMapUv*vec2(3072.0,1536.0)-vec2(1536.0,1316.0);
       float edge=(1.0-smoothstep(158.0,175.0,abs(p.x)))*
         smoothstep(-140.0,-126.0,p.y)*(1.0-smoothstep(134.0,151.0,p.y));
         vec2 src=p/(1.0-uPurse*vec2(.93,.90));
         vec2 st=vec2(1536.0,1316.0)+clamp(src,vec2(-168.0,-129.0),vec2(168.0,139.0));
         vec3 smile=texture2D(map,st/vec2(3072.0,1536.0)).rgb;
         vec3 fur=texture2D(map,vec2(.556,vMapUv.y)).rgb;
         float keep=(1.0-smoothstep(152.0,168.0,abs(src.x)))*
           smoothstep(-132.0,-125.0,src.y)*(1.0-smoothstep(132.0,139.0,src.y));
         vec3 result=mix(fur,smile,keep*(1.0-smoothstep(.64,.93,uPurse)));
         diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*result,edge*smoothstep(0.,.18,uPurse));
     }
     #endif
   `)
 }
 material.needsUpdate=true
}
function sculpted(mesh,name,amount){
 const [y,z]=shape[name],mat=mesh.material
 mat.customProgramCacheKey=()=> 'mansion-smile-sip-1'
 mat.onBeforeCompile=shader=>{
   shader.uniforms.uPurse=amount
   // All four skinned smile meshes share the same bind-space Head origin.
   shader.uniforms.uLip={value:new T.Vector3(0,.785+y,.025+z)}
   shader.vertexShader='uniform float uPurse; uniform vec3 uLip;\n'+shader.vertexShader.replace('#include <morphtarget_vertex>',`
     #include <morphtarget_vertex>
     if(uPurse>0.0){
       vec3 d=transformed-uLip;
       transformed=mix(transformed,uLip+vec3(0.,0.,-.002),uPurse);
       transformed.z+=uPurse*(1.0-uPurse)*min(.035,d.x*d.x*5.5);
     }
   `)
 }
 mat.needsUpdate=true
}
const states=new WeakMap()
export function fitExpression(body){
 if(states.has(body))return
 const amount={value:0},name=body.name
 let smile
 body.traverse(o=>{
   if(!o.isSkinnedMesh)return
   if(name==='Eddy'&&o.name.includes('Head_and_muzzle'))painted(o.material,amount)
   if(/smile/i.test(o.material.name)){smile=o;sculpted(o,name,amount)}
 })
 const mouth=lips(name)
 body.getObjectByName('Head').add(mouth)
 states.set(body,{mouth,amount,smile})
}
export function express(body,drink){
 const state=states.get(body)
 if(!state)return
 const {amount,mouth,smile}=state
 const t=sipping(drink)
 if(!t&&!amount.value)return
 amount.value=t
 if(smile)smile.visible=t<.93
 const growth=progress((t-.35)/.62)
 mouth.visible=growth>.025
 if(mouth.visible){
   const swallow=Math.exp(-(((drink.sip-.85)/.106)**2))
   // Small rounded intake, then a quick compression on the swallow.
   const r=growth*(1-.12*swallow)
   mouth.scale.set(r*(1.18-.18*growth),r,r)
 }
}
