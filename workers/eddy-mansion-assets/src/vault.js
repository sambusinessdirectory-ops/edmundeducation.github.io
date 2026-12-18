import pack from './friends.json'
import {gunzipSync} from 'three/addons/libs/fflate.module.js'

const host='https://eddy-mansion-assets.edmundeducation.workers.dev'
const url=file=>host+'/web/'+file
export const family={...pack,cast:Object.fromEntries(Object.entries(pack.cast).map(([name,actor])=>
 [name,{...actor,portrait:url(actor.portrait)}]))}
const sha=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('')
const check=async(b,file)=>b.byteLength===pack.assets[file] && await sha(b)===file.split('.')[0]
export async function resource(file,signal){
 if(!Object.hasOwn(pack.assets,file))throw Error('Unknown friend resource')
 const src=url(file)
 signal?.throwIfAborted()
 let cache
 try{
  cache=await caches.open('edmund-friends-v1')
  const hit=await cache.match(src)
  if(hit){
   const data=await hit.arrayBuffer()
   if(await check(data,file))return data
   await cache.delete(src)
  }
 }catch{}
 for(const route of [src,host+'/r2/web/'+file]){
  signal?.throwIfAborted()
  const abort=new AbortController(),stop=()=>abort.abort()
  let timer
  signal?.addEventListener('abort',stop,{once:true})
  function arm(){clearTimeout(timer);timer=setTimeout(stop,20000)}
  try{
   arm()
   const res=await fetch(route,{signal:abort.signal,credentials:'omit',mode:'cors'})
   if(!res.ok)throw Error('Friend resource HTTP '+res.status)
   const reader=res.body.getReader(),data=new Uint8Array(pack.assets[file])
   let offset=0
   for(;;){
    const {done,value}=await reader.read()
    if(done)break
    arm()
    data.set(value,offset);offset+=value.length
   }
   if(offset!==data.byteLength||!await check(data,file))throw Error('Friend resource integrity error')
   cache?.put(src,new Response(data)).catch(()=>{})
   return data.buffer
  }catch(e){
   if(signal?.aborted||route!==src)throw e
  }finally{clearTimeout(timer);signal?.removeEventListener('abort',stop)}
 }
}
async function inflate(file,signal){
 const bytes=await resource(file,signal)
 signal?.throwIfAborted()
 if(!globalThis.DecompressionStream)return gunzipSync(new Uint8Array(bytes))
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 return new Uint8Array(await new Response(stream).arrayBuffer())
}
export async function readJSON(file,signal){
 return JSON.parse(new TextDecoder().decode(await inflate(file,signal)))
}
export async function readBinary(spec,signal){
 const [bytes,atlas]=await Promise.all([inflate(spec.file,signal),spec.atlas&&inflate(spec.atlas,signal)])
 signal?.throwIfAborted()
 const end=bytes.indexOf(10)
 const {strides,images}=JSON.parse(new TextDecoder().decode(bytes.subarray(0,end)))
 const glb=bytes.slice(end+1)
 for(const [offset,size,n] of strides){
  let src=end+1+offset
  for(let j=0;j<n;j++)for(let i=j;i<size;i+=n)glb[offset+i]=bytes[src++]
 }
 let p=0
 for(const [offset,size] of images){
  glb.set(atlas.subarray(p,p+size),offset)
  p+=size
 }
 if(await sha(glb)!==spec.sha)throw Error('Model reconstruction failed')
 return glb.buffer
}
