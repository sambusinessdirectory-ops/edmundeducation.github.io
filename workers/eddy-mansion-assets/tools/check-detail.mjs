import assert from 'node:assert/strict'
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {governor} from '../src/pacing.js'
import {createHouse,batches,floorMeshes} from '../src/model.js'
import {parseObjects} from '../src/resources.js'
import {MeshoptSimplifier} from 'three/addons/libs/meshopt_simplifier.module.js'

const pace=governor()
let time=1
function run(n,dt,still=false){for(let i=0;i<n;i++)pace.sample(time+=dt,still)}
run(200,16)
run(1,350)
run(100,16)
assert.equal(pace.tier,0)
run(4,180)
assert.equal(pace.tier,2)
pace.pause()
run(1700,16,true)
assert.equal(pace.tier,2)
run(1700,16)
assert.equal(pace.tier,0)
pace.pause()
run(60,33)
assert.equal(pace.tier,1)
pace.pause()
run(1,300000)
assert.equal(pace.tier,1)

const {rooms,assets}=JSON.parse(fs.readFileSync('src/light-packs.json'))
const {packs,meshes}=JSON.parse(fs.readFileSync('src/scene.json'))
assert.equal(Object.keys(rooms).length,12)
let rgba=0,blocks=0
for(const [key,{sha,bytes,width,height}] of Object.entries(rooms)){
  assert.equal(packs[key].items[0][0],key)
  const data=fs.readFileSync('public/web/'+sha+'.bin')
  assert.equal(data.length,assets[sha+'.bin'])
  assert.equal(data.length,bytes)
  assert.equal(createHash('sha256').update(data).digest('hex'),sha)
  const length=gunzipSync(data).length
  assert.equal(length,16*Math.ceil(width/5)*Math.ceil(height/5))
  rgba+=width*height*4;blocks+=length
}
assert.ok(blocks<rgba*.17)
console.log('Frame timing and 12 lighting packs verified', {rgba,blocks})

await MeshoptSimplifier.ready
parseObjects(meshes,new Uint8Array(fs.readFileSync('public/v1/'+packs.fittings.sha+'.bin')).buffer)
// Exercise the actual browser batch builder, without a GPU.
globalThis.window={}
try{createHouse()}finally{delete globalThis.window}
let total=0,medium=0,distant=0
for(const mesh of batches){
  if(floorMeshes.includes(mesh))continue
  const {geometry:g,userData:d}=mesh
  const count=g.attributes.position.count
  assert.ok(count<=65534)
  assert.ok(g.index.array instanceof Uint16Array)
  assert.equal(d.collision.length,d.originalCount)
  assert.equal(g.drawRange.count,d.originalCount)
  let first=0,mid=d.originalCount,far=mid+d.ranges.reduce((s,r)=>s+r.midCount,0)
  for(const r of d.ranges){
    assert.equal(r.start,first)
    assert.equal(r.mid,mid)
    assert.equal(r.far,far)
    assert.ok(r.midCount>0&&r.farCount>0&&r.count>=r.midCount&&r.midCount>=r.farCount)
    first+=r.count;mid+=r.midCount;far+=r.farCount
    assert.ok(d.materials[r.material])
    total+=r.count;medium+=r.midCount;distant+=r.farCount
  }
  assert.equal(first,d.originalCount)
  assert.equal(far,g.index.count)
  for(const v of g.index.array)if(v>=count)throw Error('Invalid vertex in '+mesh.name)
}
assert.ok(distant<total*.55)
console.log('All index ranges verified', {batches:batches.length,triangles:[total/3,medium/3,distant/3]})
