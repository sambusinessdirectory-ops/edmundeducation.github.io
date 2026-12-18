// Upload only build outputs with a locally verified release digest.
import {createHash} from 'node:crypto'
import {readFileSync as read} from 'node:fs'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import assert from 'node:assert/strict'
const exec=promisify(execFile)
const previous=JSON.parse(read('prior-web.json'))
const friends=JSON.parse(read('src/friends.json')).assets
const all=JSON.parse(read('web-files.json'))
const source=process.argv.includes('--friends')?friends:process.argv.includes('--code')?
 Object.fromEntries(Object.entries(all).filter(([key])=>!(key in friends)&&!(key in previous))):all
const list=Object.entries(source).map(([name,size])=>['web/'+name,size])
if(process.argv.includes('--with-scene'))for(const [sha,size] of Object.entries(JSON.parse(read('allowlist.json'))))list.push(['v1/'+sha+'.bin',size])
const mime={css:'text/css',png:'image/png',webp:'image/webp',jpg:'image/jpeg',js:'application/javascript',txt:'text/plain',bin:'application/octet-stream'}
for(const [path,bytes] of list){
 assert.match(path,/^(web|v1)\/[a-f0-9]{64}\.(bin|webp|jpg|js|txt|css|png)$/)
 const data=read('public/'+path)
 assert.equal(data.length,bytes)
 assert.equal(createHash('sha256').update(data).digest('hex'),path.split('/')[1].split('.')[0])
}
let done=0
const jobs=list.slice()
await Promise.all(Array.from({length:3},async()=>{
 while(jobs.length){
  const [file]=jobs.shift()
  for(let n=1;n<=3;n++){
   try{
    await exec(process.env.WR||'wrangler',['r2','object','put','edmund-assets/eddy-mansion/'+file,'--remote','--file','public/'+file,'--content-type',mime[file.split('.')[1]],'--cache-control','public, max-age=31536000, immutable'],{timeout:120000})
    console.log('R2',++done,'of',list.length,file.slice(0,16))
    break
   }catch(e){
    if(n===3){
     console.error('Upload failed',file,(e.stderr||e.message).slice(-650))
     throw Error('Cloud upload failed')
    }
    await new Promise(r=>setTimeout(r,n*1500))
   }
  }
 }
}))
