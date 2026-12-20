import * as T from 'three'
import {sipContact} from './sipping.js'
import {progress,blend} from './life.js'

// Overlay an articulated pose on the existing breathing, ears and eye keys.
// Each quaternion is solved in character space, then returned to its parent.
const {sin,cos}=Math
const up=new T.Vector3(0,1,0),right=new T.Vector3(1,0,0),q=new T.Quaternion(),axis=new T.Vector3()
const states=new WeakMap()
function prepare(body){
 const bones={},channels=[]
 body.traverse(o=>{
   if(o.isBone)bones[o.name]=o
   const d=o.morphTargetDictionary
   if(d&&Object.keys(d).some(k=>k.startsWith('Blink.'))){
     const keys=Object.entries(d).filter(([k])=>k.startsWith('Blink.')||k.startsWith('Lid arc'))
     channels.push({o,keys,base:[]})
   }
 })
 const saved=[]
 function parentRotation(b){
   const result=new T.Quaternion()
   for(let o=b.parent;o&&o!==body;o=o.parent)result.premultiply(o.quaternion)
   return result
 }
 function rewind(){
   for(let i=saved.length-1;i>=0;i--)saved[i][0].quaternion.copy(saved[i][1])
   if(saved.length)for(const {o,keys,base} of channels)keys.forEach(([,i],j)=>{o.morphTargetInfluences[i]=base[j]})
   saved.length=0
 }
 function direct(name,x,y,z,t){
   const b=bones[name]
   if(!b)return
   saved.push([b,b.quaternion.clone()])
   const local=new T.Vector3(x,y,z).normalize().applyQuaternion(parentRotation(b).invert())
   axis.copy(up).applyQuaternion(b.quaternion)
   q.setFromUnitVectors(axis,local).multiply(b.quaternion)
   b.quaternion.slerp(q,t)
 }
 function pitch(name,angle,roll=0){
   const b=bones[name]
   if(!b)return
   saved.push([b,b.quaternion.clone()])
   const p=parentRotation(b)
   q.setFromEuler(new T.Euler(angle,0,roll,'ZXY'))
   b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p))
 }
 function reach(d,t){
   // Swing the shoulder forward, bend the elbow outwards and solve the
   // two segments to meet the handle or side of the glass without stretching.
   direct('ShoulderR',-.84,.22,.65,t)
   bones.Head.updateWorldMatrix(true,false)
   bones.UpperArmR.updateWorldMatrix(true,false)
   const {grip}=d.contact=sipContact(body,bones.Head,d)
   const from=body.worldToLocal(new T.Vector3().setFromMatrixPosition(bones.UpperArmR.matrixWorld))
   const direction=grip.clone().sub(from)
   const a=bones.ForearmR.position.length(),b=bones.HandR.position.length()+.079
   const length=T.MathUtils.clamp(direction.length(),Math.abs(a-b)+.001,a+b-.001)
   direction.normalize()
   const pole=new T.Vector3(-1,-.73,0)
   pole.addScaledVector(direction,-pole.dot(direction)).normalize()
   const along=(length*length+a*a-b*b)/(2*length)
   const elbow=pole.multiplyScalar(Math.sqrt(Math.max(0,a*a-along*along))).addScaledVector(direction,along)
   const forearm=direction.multiplyScalar(length).sub(elbow)
   direct('UpperArmR',elbow.x,elbow.y,elbow.z,t)
   direct('ForearmR',forearm.x,forearm.y,forearm.z,t)
   direct('HandR',forearm.x,forearm.y,forearm.z,t)
 }
 function apply(v,r){
   const {sit:s,lie:l,bounce}=v
   const clock=r.clock
   const sway=sin(clock*1.55),breath=sin(clock*2.24)
   const tuck=s*(1-l),sip=r.drink?.lift||0
   // Lean forward for take-off, shift weight to the hips, then ease into the pillows.
   pitch('Pelvis',.18*bounce+.035*tuck-1.255*l,.034*l)
   pitch('Chest',-.048*tuck-.03*l-.13*bounce+.022*breath*s)
   pitch('Neck',.014*tuck+.087*l)
   pitch('Head',-.125*sip-.061*tuck+.16*l+.032*sway*s+.09*bounce,(-.103*l+.035*tuck*sin(clock*.73)))
   if(r.headTurn){
     const node=bones.Head
     saved.push([node,node.quaternion.clone()])
     node.quaternion.premultiply(q.setFromAxisAngle(axis.set(0,1,0).applyQuaternion(parentRotation(node).invert()),r.headTurn))
   }
   for(const sign of [1,-1]){
     const side=sign===1?'L':'R',kick=sin(clock*2.12+sign*1.02)
     direct('Thigh'+side,.21*sign,-.045+.13*l,.996,s)
     direct('Shin'+side,.075*sign,blend(-.82,.014,l),blend(.58+.13*kick,.97,l),s)
     direct('Hoof'+side,.08*sign,blend(-.33,.51,l)+.09*kick*tuck,1,s)
     direct('UpperArm'+side,sign*(.43-.153*l),-.78*(1-l)+.43*l,.51+.008*breath,s)
     direct('Forearm'+side,-sign*(.51+.19*l),.06+.68*l+.074*sway,.82-.91*l,s)
     direct('Hand'+side,-sign*.68,.02+.35*l,.57-.4*l,s)
   }
   if(r.drink){
     const k=r.drink.hand
     direct('UpperArmR',-.53,-.48+.61*sip,.77,k)
     direct('ForearmR',.36+.22*sip,.32+.026*sip,.83,k)
     direct('HandR',.11+.25*sip,.29-.04*sip,.78,k)
     if(sip>0)reach(r.drink,sip)
   }
   // Bring the tail round the hip rather than leaving it behind the seat back.
   direct('Tail',.97,.41-.13*l,-.27+.055*sway,s)
   direct('Tailmid',.96,-.14+.36*l,.08+.12*sway,s)
   direct('Tailtip',.34,-.95+.96*l,.22+.62*l,s)
   for(const {keys,o,base} of channels){
     const sipBlink=progress((1.28-(r.drink?.sip||0))/.18)*progress(((r.drink?.sip||0)-.56)/.23)*sip
     const close=Math.max(progress((l-.22)/.67),sipBlink,r.helloEyes||0)
     for(const [j,[k,i]] of keys.entries()){
       const values=o.morphTargetInfluences
       base[j]=values[i]
       values[i]=blend(values[i],/^Blink\.(100|L|R)$/.test(k)?1:0,close)
     }
   }
 }
 const rig={apply,rewind}
 states.set(body,rig)
 return rig
}
export function unpose(body){states.get(body)?.rewind()}
export function poseRest(body,at,r){
 if(at.sit||at.bounce||r.drink||r.helloEyes||r.headTurn)(states.get(body)||prepare(body)).apply(at,r)
}
