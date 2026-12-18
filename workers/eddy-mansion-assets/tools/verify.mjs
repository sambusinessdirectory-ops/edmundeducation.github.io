import assert from 'node:assert/strict'
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const base='https://eddy-mansion-assets.edmundeducation.workers.dev'
const files=Object.entries(JSON.parse(read('web-files.json'))).map(([name,bytes])=>['web/'+name,bytes])
for(const [hash,bytes] of Object.entries(JSON.parse(read('allowlist.json'))))files.push(['v1/'+hash+'.bin',bytes])
const jobs=files.flatMap(([file,bytes])=>['','/r2'].map(path=>({url:base+path+'/'+file,hash:file.split('/')[1].split('.')[0],bytes,path})))
const report=[]
const get=async(url,method='GET')=>fetch(url,{method,headers:{origin:'https://edmundeducation.com'},signal:AbortSignal.timeout(65000)})
await Promise.all(Array.from({length:4},async()=>{
 while(jobs.length){
  const {url,hash,bytes,path}=jobs.shift()
  const start=Date.now()
  const res=await get(url)
  assert.equal(res.status,200,url+' '+res.status)
  assert.equal(res.headers.get('access-control-allow-origin'),'*')
  assert.match(res.headers.get('cache-control'),/immutable/)
  if(url.endsWith('.css'))assert.match(res.headers.get('content-type'),/text\/css/)
  if(url.endsWith('.png'))assert.match(res.headers.get('content-type'),/image\/png/)
  if(url.endsWith('.js'))assert.match(res.headers.get('content-type'),/javascript/)
  assert.equal(res.headers.get('x-mansion-source'),path?'r2':null)
  const data=Buffer.from(await res.arrayBuffer())
  assert.equal(data.length,bytes)
  assert.equal(createHash('sha256').update(data).digest('hex'),hash)
  report.push({hash,bytes,path,ms:Date.now()-start})
 }
}))
for(const path of ['/','/v1/'+('0'.repeat(64))+'.bin','/r2/v1/not-a-file.bin']){
 assert.equal((await get(base+path)).status,404)
}
for(const path of ['/','/r2/']){
 const url=base+path+files[0][0]
 assert.equal((await get(url,'HEAD')).status,200)
 // Primary files use simple GET/HEAD only. The explicit R2 route also supports preflight.
 if(path==='/r2/')assert.equal((await get(url,'OPTIONS')).status,204)
}
mkdirSync('checks',{recursive:true})
write('checks/cloud.json',JSON.stringify(report,null,2))
console.log('Verified',report.length,'SHA-256 digests, primary and R2, immutable headers, CORS, HEAD and missing paths.')
