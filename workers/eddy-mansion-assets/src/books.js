import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {books,distance} from './paths.js'
import {roomId,zoneId} from './rooms.js'

// Curved sheets, gilded edges, cloth covers and a ribbon. One shared atlas.
function folio(){
 const group=new T.Group()
 const c=document.createElement('canvas');c.width=768;c.height=512
 const g=c.getContext('2d')
 const paper=g.createLinearGradient(0,0,768,0)
 for(const [n,v] of [[0,'#f1d497'],[.24,'#fffae8'],[.44,'#ffe9b5'],[.5,'#cb9556'],[.56,'#ffe9b5'],[.76,'#fff9e6'],[1,'#f4d596']])paper.addColorStop(n,v)
 g.fillStyle=paper;g.fillRect(0,0,768,512)
 for(const x of [19,404]){
   g.strokeStyle='#ba8031';g.lineWidth=4;g.strokeRect(x,20,345,472)
   g.lineWidth=1.6;g.strokeRect(x+8,28,329,456)
   g.lineWidth=5
   for(let i=0;i<4;i++){
     const y=142+i*72
     g.strokeStyle='#734526'
     for(let j=0;j<3;j++){
       g.beginPath();g.moveTo(x+48,y+18*j);g.lineTo(x+(j<2?297:183),y+18*j);g.stroke()
     }
   }
   g.fillStyle='#844829';g.font='italic 58px Georgia';g.textAlign='center'
   g.fillText(x<100?'Edmund':'✦ ✦ ✦',x+171,100)
   g.fillStyle='#bd7c2d';g.fillText('❦',x+172,462)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const sheet=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 const leather=new T.MeshStandardMaterial({color:0x234463,roughness:.59})
 const gold=new T.MeshStandardMaterial({color:0xffcc68,metalness:.26})
 const body=(x,y,z,w,h,d,mat,angle=0)=>{
   const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat)
   m.position.set(x,y,z);m.rotation.z=angle;group.add(m);return m
 }
 for(const sign of [-1,1]){
   body(.174*sign,.012,0,.366,.026,.493,leather,sign*.18)
   body(.172*sign,.041,0,.346,.043,.456,gold,sign*.18)
   const geo=new T.PlaneGeometry(1,1,28,2),p=geo.attributes.position
   for(let i=0;i<p.count;i++){
     const u=geo.attributes.uv.getX(i),v=geo.attributes.uv.getY(i),a=sign===1?u:1-u
     p.setXYZ(i,a*.345*sign,.045+.088*a+.024*Math.sin(a*Math.PI),(.5-v)*.458)
     geo.attributes.uv.setX(i,(u+(sign===1?1:0))*.5)
   }
   group.add(new T.Mesh(geo,sheet))
   for(const end of [-1,1])body(sign*.326,.045,.213*end,.054,.032,.066,gold,.18*sign)
 }
 body(0,.01,0,.034,.064,.509,gold)
 body(.069,.062,.206,.04,.01,.218,new T.MeshBasicMaterial({color:0xae322a}),.14)
 // The leaves, corners and covers move as one book.
 for(const mat of [gold,leather,sheet]){
   const pieces=group.children.filter(m=>m.material===mat)
   const joined=mergeGeometries(pieces.map(m=>{m.updateMatrix();return m.geometry.applyMatrix4(m.matrix)}))
   group.remove(...pieces)
   group.add(new T.Mesh(joined,mat))
 }
 group.rotation.x=.54
 return group
}
export function studyMarkers(family){
 const model=folio(),gold=new T.MeshBasicMaterial({color:0xffdf82,transparent:true,opacity:.84})
 const groups=books.map(o=>{
   const parent=new T.Group(),book=model.clone()
   parent.add(book)
   const loop=new T.Mesh(new T.TorusGeometry(.43,.009,6,60),gold)
   loop.rotation.x=-Math.PI/2;loop.position.y=.035;parent.add(loop)
   const gem=new T.OctahedronGeometry(.016)
   const sparks=new T.InstancedMesh(gem,gold,10)
   sparks.instanceMatrix.setUsage(T.DynamicDrawUsage)
   sparks.boundingSphere=new T.Sphere(new T.Vector3(0,.75,0),.89)
   parent.add(sparks)
   parent.userData.marker=zoneId(o.room)
   parent.position.set(o.x,o.y,o.z);parent.rotation.y=o.spin;family.add(parent)
   return {parent,book,sparks,loop,o}
 })
 const matrix=new T.Matrix4()
 let clock=0
 return (dt,p,visible,enabled=true)=>{
   clock+=dt
   for(const {parent,book,sparks,o} of groups){
     parent.visible=enabled&&visible.has(zoneId(o.room))&&Math.abs(p.y-o.y)<3.5
     if(!parent.visible)continue
     const d=distance(p,o)
     const face=Math.atan2(p.x-o.x,p.z-o.z)
     parent.rotation.y=d<2?p.yaw:d<4?face:o.spin
     book.position.y=.971+.043*Math.sin(clock*1.72)
     book.rotation.z=.037*Math.sin(clock*1.34)
     book.scale.setScalar(d<.57?.23:1)
     sparks.rotation.y=clock*.27
     for(let i=0;i<sparks.count;i++){
       const t=(i*.317+clock*.285)%1,a=i*2.4,s=.18+Math.sin(t*Math.PI)
       matrix.makeScale(s,s*2,s).setPosition(.398*Math.sin(a),.07+t*1.37,.398*Math.cos(a))
       sparks.setMatrixAt(i,matrix)
     }
     sparks.instanceMatrix.needsUpdate=true
   }
 }
}
