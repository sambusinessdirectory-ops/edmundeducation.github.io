import {createHash} from 'node:crypto'
import {existsSync,readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const queue=Object.entries(JSON.parse(read('allowlist.json')))
mkdirSync('public/v1',{recursive:true})
const sha=data=>createHash('sha256').update(data).digest('hex')
await Promise.all(Array.from({length:4},async()=>{
 while(queue.length){
  const [hash,size]=queue.shift()
  assert.match(hash,/^[a-f0-9]{64}$/)
  const file='v1/'+hash+'.bin'
  if(existsSync('public/'+file)&&sha(read('public/'+file))===hash)continue
  const r=await fetch('https://eddy-mansion-assets.edmundeducation.workers.dev/r2/'+file,{signal:AbortSignal.timeout(60000)})
  assert.equal(r.status,200)
  const bytes=Buffer.from(await r.arrayBuffer())
  assert.equal(bytes.length,size)
  assert.equal(sha(bytes),hash)
  write('public/'+file,bytes)
 }
}))
console.log('Verified scene inputs.')
