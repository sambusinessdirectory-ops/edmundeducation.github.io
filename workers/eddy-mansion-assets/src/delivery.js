// Content-addressed scene packs. The published assets and the R2 recovery
// path must pass the same byte count and SHA-256 before any data is decoded.
import manifest from './scene.json'
import lightPacks from './light-packs.json'
import {attachBlocks} from './resources.js'
import {attachImage,parseObjects,prepareTextures} from './resources.js'
import land from './source/land.json'
const {packs,thumbs,meshes}=manifest
for(const id in thumbs)thumbs[id]=MANSION_MEDIA[id]
export {thumbs}
const host='https://eddy-mansion-assets.edmundeducation.workers.dev'
const common=['fittings','house','fabrics']
const completed=new Map()
const settle=new Map(),job=new Map(),queue=[]
let active=0,stored,initial=[],loader=null
const img={},limit=navigator.connection?.saveData?3:5
let blocks=false,sendTexture
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const storage=async()=>{
 try {
  if(!stored)stored=await caches.open('eddy-mansion-v1')
  return stored
 }catch{return null}
}
async function matches(bytes,pack){
 if(bytes.byteLength!==pack.bytes)return false
 const digest=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')===pack.sha
}
function progress(key,n){
 completed.set(key,n)
 if(!loader)return
 let size=0,total=0
 for(const p of initial){
  size+=completed.get(p)||0;total+=packs[p].bytes
 }
 loader(size/total)
}
async function network(key,url,attempt,pack){
 const abort=new AbortController()
 let timer
 function reset(){
  clearTimeout(timer)
  timer=setTimeout(()=>abort.abort(),attempt===0?13500:24000)
 }
 try{
  reset()
  const res=await fetch(url,{mode:'cors',credentials:'omit',signal:abort.signal,
   cache:attempt?'reload':'default',priority:initial.includes(key)?'high':'low'})
  if(!res.ok)throw Error('Network '+res.status)
  if(!res.body?.getReader)return await res.arrayBuffer()
  const r=res.body.getReader(),target=new Uint8Array(pack.bytes)
  let received=0
  for(;;){
   const {value,done}=await r.read()
   if(done)break
   reset()
   if(received+value.length>target.byteLength)throw Error('Invalid size')
   target.set(value,received)
   received+=value.length
   progress(key,received)
  }
  if(received!==pack.bytes)throw Error('Partial pack')
  return target.buffer
 }finally{clearTimeout(timer)}
}
async function read(key,compressed=false){
 const pack=compressed?lightPacks.rooms[key]:packs[key]
 const file=(compressed?'/web/':'/v1/')+pack.sha+'.bin',url=host+file
 const cache=await storage()
 if(cache){
  try{
   const hit=await cache.match(url)
   if(hit){
    const bytes=await hit.arrayBuffer()
    if(await matches(bytes,pack)){
     progress(key,pack.bytes)
     return bytes
    }
    await cache.delete(url)
   }
  }catch{}
 }
 for(let n=0;n<3;n++){
  try{
   if(n===2)await wait(750)
   const bytes=await network(key,n===1?host+'/r2'+file:url,n,pack)
   if(!await matches(bytes,pack))throw Error('Pack integrity check')
   progress(key,pack.bytes)
   if(cache)cache.put(url,new Response(bytes,{headers:{'content-type':'application/octet-stream'}})).catch(()=>{})
   return bytes
  }catch(e){
   if(n===2||(compressed&&n===1))throw new Error('A mansion file could not be loaded. Please check your connection and try again.',{cause:e})
  }
 }
}
async function unpack(key){
 if(blocks&&lightPacks.rooms[key]){
   try{
     const data=await read(key,true)
     attachBlocks(key,lightPacks.rooms[key],data,sendTexture)
     progress(key,packs[key].bytes)
     return
   }catch{
     // A cache or CDN failure must never block a room or dim its lights.
     // Use the original verified pack and normal image decoder instead.
   }
 }
 const data=await read(key)
 await Promise.all(packs[key].items.map(async([name,offset,count,ext])=>{
  const bytes=new Uint8Array(data,offset,count)
  if(name==='objects'){
   parseObjects(meshes,bytes.slice().buffer)
   return
  }
  const image=new Image(),url=URL.createObjectURL(new Blob([bytes],{type:ext==='jpg'?'image/jpeg':'image/webp'}))
  image.decoding='async'
  try{
   image.src=url
   await image.decode()
   if(common.includes(key))img[name]=image
   else attachImage(name,image)
  }finally{URL.revokeObjectURL(url)}
 }))
}
function pump(){
 while(active<limit&&queue.length){
  const key=queue.shift()
  active++
  unpack(key).then(()=>settle.get(key).resolve(),e=>settle.get(key).reject(e)).finally(()=>{active--;pump()})
 }
}
export function promote(ids){
 for(const id of [...ids].reverse()){
  const i=queue.indexOf(id)
  if(i>=0){queue.splice(i,1);queue.unshift(id)}
 }
}
export function loadScene(ordered,update,upload,useBlocks=false){
 blocks=useBlocks;sendTexture=upload
 initial=[...common,...ordered]
 loader=update
 for(const key of new Set([...initial,...Object.keys(packs)])){
  job.set(key,new Promise((resolve,reject)=>settle.set(key,{resolve,reject})))
  queue.push(key)
 }
 pump()
 const ready=Promise.all(common.map(k=>job.get(k))).then(async()=>{
  await prepareTextures(img,land,upload)
  for(const key in img)delete img[key]
 })
 const full=Promise.all(job.values())
 // The caller handles individual failures even if background delivery ends first.
 full.catch(()=>{})
 return {ready,full,waitFor:ids=>{
  promote(ids)
  return Promise.all([...ids].map(k=>job.get(k)))
 },stopMeter:()=>{loader=null}}
}
