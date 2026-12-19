import {createHash} from 'node:crypto'
import {existsSync,readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const inputs={...JSON.parse(read('src/light-packs.json')).assets,...JSON.parse(read('src/residents.json')).assets,...JSON.parse(read('prior-web.json')),...JSON.parse(read('src/friends.json')).assets}
const queue=[...Object.entries(JSON.parse(read('allowlist.json'))).map(([hash,size])=>['v1/'+hash+'.bin',size]),
 ...Object.entries(inputs).map(([name,size])=>['web/'+name,size])]
mkdirSync('public/v1',{recursive:true})
mkdirSync('public/web',{recursive:true})
const sha=data=>createHash('sha256').update(data).digest('hex')
await Promise.all(Array.from({length:4},async()=>{
 while(queue.length){
  const [file,size]=queue.shift()
  const hash=file.split('/')[1].split('.')[0]
  assert.match(file,/^(v1|web)\/[a-f0-9]{64}\.(bin|jpg|webp|png|txt|js|css)$/)
  assert.match(hash,/^[a-f0-9]{64}$/)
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
