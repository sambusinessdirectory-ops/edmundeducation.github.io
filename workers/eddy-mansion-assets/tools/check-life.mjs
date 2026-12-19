// Exercise the real collision mesh, navigation graph and room/prop states.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Vector3} from 'three'
import {sipContact} from '../src/sipping.js'
import {furniture,drapes,bulbs,vessels} from './house-data.mjs'
import {books,pathways,distance,canStand,readingView} from '../src/paths.js'
import {lamps,setFixtures,changeFixture,animateRooms,roomId} from '../src/rooms.js'
import {H,places} from '../src/plan.js'
import {taken} from '../src/model.js'
import {glassManager} from '../src/drinks.js'
let seed=1359
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const {createLife,visual}=await import('../src/life.js')
const cast=JSON.parse(readFileSync('src/friends.json')).cast
const life=createLife(cast,furniture,drapes),nav=pathways()
const drinks=glassManager(vessels,taken)
const base={x:0,y:0,z:4,yaw:0,pitch:.1}
const pose={...base}
const lead=life.transfer('Eddy',pose)
for(const a of life.everyone)a.holder=new Group()
const step=(n,dt=.075)=>{for(let i=0;i<n;i++)life.tick(lead,dt)}
assert.equal(life.everyone.length,5)
assert.equal(furniture.length,41)
assert.equal(life.points.length,55)
assert.equal(drapes.length,9)
assert.equal(vessels.length,40)
assert.equal(books.length,6)
assert.equal(lamps.reduce((n,l)=>n+l.total,0),bulbs.length)
setFixtures(lamps,false);animateRooms(2)
assert(lamps.every(l=>!l.on&&l.value===0))
setFixtures(lamps,true);animateRooms(2)
assert(lamps.every(l=>l.on&&l.value===1))
for(const [id] of places){
 const group=lamps.filter(l=>l.room===id)
 assert(group.length,id)
 setFixtures(group,false);animateRooms(2)
 assert(lamps.every(l=>l.value===+(l.room!==id)),id)
 changeFixture(group[0]);animateRooms(1)
 assert.equal(group[0].value,1)
 setFixtures(group,true);animateRooms(2)
}
for(const o of books){
 const p=readingView(o)
 assert(canStand(p)&&roomId(p)===o.room,o.room)
 assert(nav.route(base,p).length)
 assert.equal(life.choices(p)[0]?.key,o.id)
 life.showBooks=false
 assert(!life.choices(p).some(v=>v.kind==='book'))
 life.showBooks=true
 assert.equal(life.choices(p)[0]?.key,o.id)
}
for(const d of drapes){
 const at=nav.nearest(d)
 assert(nav.route(base,at).length)
 assert(life.choices({...at,yaw:0}).some(o=>o.key===d.id),d.id)
 changeFixture(d);animateRooms(2);assert.equal(d.value,1)
 changeFixture(d);animateRooms(2);assert.equal(d.value,0)
}
for(const s of life.points){
 const p=s.entry
 assert(p&&distance(s,p)<1.33&&nav.route(base,p).length,s.key)
 const at={x:p.x,y:p.y,z:p.z,yaw:s.spin+Math.PI}
 assert(life.choices(at).some(o=>o.item?.id===s.id),'sit '+s.key)
 life.reset(at);assert(life.sit(s))
 assert(life.occupied(s,life.everyone[1]))
 step(18)
 assert.equal(visual(lead).sit,1)
 if(s.bed){
   life.sleep();step(24);assert.equal(visual(lead).lie,1)
 }
 life.stand();step(32)
 assert(!lead.rest)
 assert(distance(visual(lead),at)<1e-6)
}
for(const item of vessels){
 const at=nav.nearest({...item,y:item.room==='study'?H:item.room==='music'?-.63:0},3)
 assert(at&&nav.route(base,at).length&&roomId(at)===item.room&&drinks.nearby(at,item.room).includes(item),item.id)
 assert(canStand(at))
 assert(drinks.take(lead,item))
 assert(!drinks.take(life.everyone[2],item))
 assert.equal(taken[item.index],1)
 for(let i=0;i<13;i++)drinks.tick(lead,.08)
 // Check the contact point with the same item near and far from the table.
 const body=new Group(),palm=new Group(),head=new Group()
 body.name='Eddy';body.scale.setScalar(1.09);palm.name='HandR'
 head.position.set(0,.785,.025);head.rotation.set(-.14,.19,.05)
 body.add(palm,head);lead.holder.add(body);lead.model={body}
 const d=lead.drink
 d.lift=1
 for(const delta of [0,7]){
   lead.holder.position.set(item.x+delta,item.y,item.z)
   lead.holder.updateMatrixWorld(true)
   d.contact=sipContact(body,head,d)
   drinks.fit(lead)
   const rim=d.obj.localToWorld(new Vector3(0,d.h,item.type==='Teacup'?-.09:item.type==='Tumbler'?-.053:-.036))
   const lip=head.localToWorld(new Vector3(0,.016,.3489))
   assert(rim.distanceTo(lip)<.00001,'rim contact '+item.id)
 }
 lead.holder.position.set(0,0,0);body.removeFromParent();lead.model=null;d.lift=0
 for(const n of [2,1,0,3]){
   drinks.act(lead,'sip')
   for(let i=0;i<24;i++)drinks.tick(lead,.08)
   assert.equal(lead.drink.amount,n)
 }
 drinks.act(lead,'return')
 for(let i=0;i<13;i++)drinks.tick(lead,.08)
 assert(!lead.drink&&!item.owner&&!taken[item.index])
}
console.log(life.points.length,'anchors, 6 books,',lamps.length,'circuits, 9 curtain sets and 40 drinks OK')
life.reset(Object.assign(pose,base));life.prime()
const elsie=life.actors.get('Elsie')
life.transfer('Elsie',pose)
assert.equal(pose.y,H);assert.equal(visual(elsie).lie,1)
life.transfer('Eddy',pose)
assert.equal(pose.y,0)
life.toggle('wander',false)
for(const who of life.everyone){
 const start={...who.p}
 for(let j=0;j<120;j++)life.tick(who,.12)
 assert.deepEqual(who.p,start)
}
life.toggle('wander',true)
const rooms=new Set(),crossed=new Set(),sat=new Set(),emoted=new Set()
for(let i=0;i<14000;i++){
 const claimed=new Set()
 for(const a of life.everyone){
   if(a===lead)continue
   const before={...a.p}
   life.tick(a,.08)
   assert(distance(a.p,before)<.095)
   const id=roomId(a.p)
   rooms.add(id)
   if(a.p.y===H||a.p.y===0){
     if(a.storey!==undefined&&a.storey!==a.p.y)crossed.add(a.name)
     a.storey=a.p.y
   }
   if(a.rest){
     assert(!claimed.has(a.rest.seat.slot));claimed.add(a.rest.seat.slot)
     sat.add(a.name)
   }
   if(a.emote){emoted.add(a.name);a.emote=''}
   if(!a.route.length&&a.rest==null&&a.wait< -1)throw Error('Stuck '+a.name)
 }
}
console.log('Simulated 1,120 seconds across',rooms.size,'rooms. Changed floors',...crossed,'Sat',...sat,'Performed',...emoted)
assert(crossed.size>=2&&sat.size===4&&emoted.size===4)
