// Run after publishing the static worker. Never send account credentials.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
const base='https://edmund-eddy-review-bank.edmundeducation.workers.dev/bank/'
const dir='workers/edmund-eddy-review-bank/public/bank/'
const files=fs.readdirSync(dir)
assert.ok(files.every(s=>/^(?:[a-f0-9]{20}\.bin|catalog\.bin|coverage\.json)$/.test(s)))
let done=0
async function verify(name){
  for(let i=0;i<3;i++)try{
    const result=await fetch(base+name,{headers:{Origin:'https://edmundeducation.com'},redirect:'error',credentials:'omit',signal:AbortSignal.timeout(20000)})
    assert.equal(result.status,200,name+' HTTP '+result.status)
    assert.equal(result.headers.get('access-control-allow-origin'),'*',name+' CORS')
    const bytes=Buffer.from(await result.arrayBuffer())
    assert.ok(fs.readFileSync(dir+name).equals(bytes),name+' contents differ from build')
    if(++done%100===0)console.log('Verified '+done+' public resources')
    return
  }catch(e){if(i===2)throw e;await wait(900*(1+i))}
}
await verify('catalog.bin')
await Promise.all(Array.from({length:4},async()=>{while(files.length){const f=files.pop();if(f!=='catalog.bin')await verify(f)}}))
console.log('Verified '+done+' files from the deployed bank including CORS and byte comparisons.')
