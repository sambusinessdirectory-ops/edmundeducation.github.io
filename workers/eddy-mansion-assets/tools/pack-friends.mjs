// Run only to replace the licensed source characters. Normal builds use the pinned packs.
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const base=process.argv[2]
assert(base,'Pass the unpacked Five-Friends-Source folder')
const hash=b=>createHash('sha256').update(b).digest('hex')
const input=path=>read(join(base,path))
const assets={},cast={},finishes={}
mkdirSync('public/web',{recursive:true})
function store(b,ext='bin'){
 const filename=hash(b)+'.'+ext
 assert(b.length<24*1024*1024)
 assets[filename]=b.length
 write('public/web/'+filename,b)
 return filename
}
function compressed(buf){
 const zipped=gzipSync(buf,{level:8})
 assert(gunzipSync(zipped).equals(buf))
 return store(zipped)
}
function pictures(path){
 const icons={}
 for(const file of readdirSync(join(base,path)).sort())if(/^[A-Za-z0-9]+\.png$/.test(file))
   icons[file.slice(0,-4)]='data:image/png;base64,'+input(path+'/'+file).toString('base64')
 return compressed(Buffer.from(JSON.stringify(icons)))
}
// Separate identical embedded textures across the five wardrobes. Transpose
// byte lanes of long streams so gzip can compress them without quantisation.
function model(path,wardrobe=false){
 const data=input(path),sha=hash(data)
 const start=data.readUInt32LE(12)+28
 const g=JSON.parse(data.toString('utf8',20,start-8))
 assert.equal(g.skins[0].joints.length,29)
 if(!wardrobe)assert.equal(g.animations.length,17)
 const images=[],blocks=[],strides=[],groups=new Map()
 if(wardrobe)for(const {bufferView} of g.images){
   const view=g.bufferViews[bufferView],pos=start+view.byteOffset
   images.push([pos,view.byteLength])
   blocks.push(Buffer.from(data.subarray(pos,pos+view.byteLength)))
   data.fill(0,pos,pos+view.byteLength)
 }
 const atlas=blocks.length?compressed(Buffer.concat(blocks)):null
 for(const a of g.accessors){
   if(a.bufferView==null)continue
   const v=g.bufferViews[a.bufferView]
   const n=v.byteStride||({5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}[a.componentType]*{SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type])
   if(n>1&&v.byteLength>=2048&&v.byteLength%n===0)groups.set(a.bufferView,n)
 }
 for(const [key,n] of groups){
   const v=g.bufferViews[key],offset=start+(v.byteOffset||0),size=v.byteLength
   const temp=Buffer.from(data.subarray(offset,offset+size))
   let dst=offset
   for(let j=0;j<n;j++)for(let i=j;i<size;i+=n)data[dst++]=temp[i]
   strides.push([offset,size,n])
 }
 const header=Buffer.from(JSON.stringify({strides,images})+'\n')
 const file=compressed(Buffer.concat([header,data]))
 return {file,atlas,sha}
}
for(const name of ['Eddy','Phoebe','Noir','Celeste','Elsie']){
 const dir='cast/'+name+'/'
 const actor=cast[name]={name,model:model(dir+'Model.glb'),outfit:model(dir+'Wardrobe.glb',true),portrait:store(input(dir+'Portrait.png'),'png'),actions:pictures(dir+'actions')}
 if(existsSync(join(base,dir+'poses.json')))actor.poses=compressed(input(dir+'poses.json'))
 console.log(name,'body',assets[actor.model.file],'outfit',assets[actor.outfit.file])
}
for(const name of readdirSync(join(base,'finishes')).sort())if(/^[0-9a-f]+\.(png|jpeg|jpg)$/.test(name)){
 finishes[name]=store(input('finishes/'+name),name.endsWith('.png')?'png':'jpg')
}
const icons=pictures('icons')
assert.equal(new Set(Object.values(cast).map(v=>v.outfit.atlas)).size,1)
write('src/friends.json',JSON.stringify({cast,finishes,icons,assets},null,2)+'\n')
console.log('Unique resources',Object.keys(assets).length,'total',Object.values(assets).reduce((a,b)=>a+b,0))
