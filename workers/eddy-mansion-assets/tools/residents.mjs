// Produce lightweight background rigs from the approved full-resolution GLBs.
// Simplify each material island independently, keeping borders, skin weights,
// morph frames, inverse bind matrices, all clips and original materials.
import {MeshoptSimplifier as simplify} from 'three/addons/libs/meshopt_simplifier.module.js'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
await simplify.ready
const friends=JSON.parse(fs.readFileSync('src/friends.json'))
const sha=a=>createHash('sha256').update(a).digest('hex')
const make=n=>{const b=Buffer.alloc(4);b.writeUInt32LE(n);return b}
const assets={},models={}
for(const [name,{model}] of Object.entries(friends.cast)){
 const data=gunzipSync(fs.readFileSync('public/web/'+model.file))
 const i=data.indexOf(10),{strides,images}=JSON.parse(data.subarray(0,i))
 assert(!images.length)
 const b=Buffer.from(data.subarray(i+1))
 for(const [offset,size,n] of strides){
   let src=i+1+offset
   for(let j=0;j<n;j++)for(let k=j;k<size;k+=n)b[offset+k]=data[src++]
 }
 assert.equal(sha(b),model.sha)
 const start=28+b.readUInt32LE(12),g=JSON.parse(b.toString('utf8',20,start-8))
 const views=g.bufferViews.map(v=>b.subarray(start+(v.byteOffset||0),start+(v.byteOffset||0)+v.byteLength))
 const instances=g.accessors.slice()
 const constructors={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
 function stream(view,offset,type,count){
   const bytes=views[view],C=constructors[type]
   return new C(bytes.buffer,bytes.byteOffset+(offset||0),count)
 }
 function decode(key){
   const a=instances[key],N={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],size=a.count*N
   const v=a.bufferView!=null?stream(a.bufferView,a.byteOffset,a.componentType,size):new constructors[a.componentType](size)
   if(a.sparse){
     const {indices:r,values:f,count}=a.sparse,src=stream(f.bufferView,f.byteOffset,a.componentType,count*N),ix=stream(r.bufferView,r.byteOffset,r.componentType,count)
     for(let n=0;n<count;n++)for(let k=0;k<N;k++)v[ix[n]*N+k]=src[n*N+k]
   }
   return [v,N]
 }
 const keep=new Set(),saved=new Map()
 for(const clip of g.animations)for(const track of clip.samplers){keep.add(track.input);keep.add(track.output)}
 for(const skin of g.skins)keep.add(skin.inverseBindMatrices)
 let old=0,total=0
 for(const mesh of g.meshes)for(const p of mesh.primitives){
   saved.clear() // Source indices can be shared by different vertex streams.
   const [indices]=decode(p.indices),[pos]=decode(p.attributes.POSITION)
   old+=indices.length/3
   const face=/cheek|gaze|eye|lash|mouth|smile|teeth|brow/i.test(mesh.name)
   const cap=face?.28:.123
   const goal=Math.floor(indices.length/3*cap)*3
   let reduced=indices
   if(indices.length>480) [reduced]=simplify.simplify(indices,pos,3,goal,face?.0032:.011,['LockBorder'])
   total+=reduced.length/3
   const mapping=[...new Set(reduced)],lookup=new Map(mapping.map((v,i)=>[v,i]))
   function store(id,index=false){
     if(mapping.length===pos.length/3&&indices===reduced){keep.add(id);return id}
     const key=id+':'+p.indices
     if(saved.has(key))return saved.get(key)
     const a={...instances[id]},[src,n]=decode(id),count=index?reduced.length:mapping.length
     const out=new src.constructor(count*n)
     if(index)for(let j=0;j<count;j++)out[j]=lookup.get(reduced[j])
     else for(let j=0;j<count;j++)for(let k=0;k<n;k++)out[j*n+k]=src[mapping[j]*n+k]
     delete a.sparse;delete a.byteOffset
     a.count=count
     if(a.max||a.min){
       a.min=Array(n).fill(Infinity);a.max=Array(n).fill(-Infinity)
       for(let j=0;j<out.length;j++){
        a.min[j%n]=Math.min(a.min[j%n],out[j]);a.max[j%n]=Math.max(a.max[j%n],out[j])
       }
     }
     if(out.some(v=>v!==0)){
       a.bufferView=views.length;views.push(Buffer.from(out.buffer))
       g.bufferViews.push({buffer:0,byteLength:out.byteLength,target:index?34963:34962})
     }else delete a.bufferView
     const result=g.accessors.push(a)-1
     keep.add(result);saved.set(key,result)
     return result
   }
   for(const item of [p.attributes,...(p.targets||[])])
     for(const attrib in item)item[attrib]=store(item[attrib])
   p.indices=store(p.indices,true)
 }
 for(const mesh of g.meshes)for(const p of mesh.primitives){
   const n=g.accessors[p.attributes.POSITION].count
   for(const obj of [p.attributes,...p.targets||[]])for(const id of Object.values(obj))assert.equal(g.accessors[id].count,n)
   const a=g.accessors[p.indices]
   for(const j of stream(a.bufferView,a.byteOffset,a.componentType,a.count))assert(j<n,mesh.name)
 }
 const keys=[...keep],rank=new Map(keys.map((k,i)=>[k,i]))
 g.accessors=keys.map(k=>g.accessors[k])
 for(const mesh of g.meshes)for(const p of mesh.primitives){
   p.indices=rank.get(p.indices)
   for(const item of [p.attributes,...(p.targets||[])])for(const attrib in item)item[attrib]=rank.get(item[attrib])
 }
 for(const clip of g.animations)for(const t of clip.samplers){t.input=rank.get(t.input);t.output=rank.get(t.output)}
 for(const skin of g.skins)skin.inverseBindMatrices=rank.get(skin.inverseBindMatrices)
 const chunks=[],fresh=[],moved=new Map()
 let end=0
 function move(o){
   const k=o.bufferView
   if(k==null)return
   if(!moved.has(k)){
     const v=views[k],pad=(4-v.length%4)%4
     moved.set(k,fresh.length)
     fresh.push({...g.bufferViews[k],byteOffset:end})
     chunks.push(v,Buffer.alloc(pad));end+=v.length+pad
   }
   o.bufferView=moved.get(k)
 }
 for(const a of g.accessors){move(a);if(a.sparse){move(a.sparse.indices);move(a.sparse.values)}}
 for(const im of g.images||[])move(im)
 g.bufferViews=fresh;g.buffers[0].byteLength=end
 const text=Buffer.from(JSON.stringify(g)),header=Buffer.concat([text,Buffer.alloc((4-text.length%4)%4,32)])
 const glb=Buffer.concat([b.subarray(0,8),make(header.length+end+28),make(header.length),Buffer.from('JSON'),header,make(end),Buffer.from('BIN\0'),...chunks])
 const blob=gzipSync(Buffer.concat([Buffer.from('{"strides":[],"images":[]}\n'),glb]),{level:7})
 const file=sha(blob)+'.bin'
 assets[file]=blob.length
 models[name]={file,sha:sha(glb)}
 fs.writeFileSync('public/web/'+file,blob)
 console.log(name,old,'→',total,'triangles,',blob.length,'bytes')
}
fs.writeFileSync('src/residents.json',JSON.stringify({models,assets},null,2)+'\n')
