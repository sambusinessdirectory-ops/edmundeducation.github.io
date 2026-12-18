import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {readFileSync as read,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
mkdirSync('checks',{recursive:true})
await build({entryPoints:['src/vault.js'],bundle:true,platform:'node',format:'esm',outfile:'checks/unpack.mjs'})
const {family,readBinary,readJSON}=await import('../checks/unpack.mjs')
for(const [name,len] of Object.entries(family.assets)){
 const b=read('public/web/'+name)
 assert.equal(b.length,len)
 assert.equal(createHash('sha256').update(b).digest('hex'),name.split('.')[0])
}
let corrupt=true,backup=0
globalThis.fetch=async url=>{
 const payload=read('public/web/'+url.split('/').pop())
 if(url.includes('/r2/'))backup++
 else if(corrupt){corrupt=false;payload[5]^=128}
 return new Response(payload)
}
const parse=b=>{const v=Buffer.from(b);return JSON.parse(v.toString('utf8',20,20+v.readUInt32LE(12)))}
for(const actor of Object.values(family.cast)){
 const body=parse(await readBinary(actor.model))
 const outfit=parse(await readBinary(actor.outfit))
 const bones=g=>g.skins[0].joints.map(i=>g.nodes[i].name)
 assert.deepEqual(bones(body),bones(outfit))
 assert.equal(bones(body).length,29)
 assert.equal(body.animations.length,17)
 const ids=Object.keys(await readJSON(actor.actions))
 for(const id of ['Run','Walk','Idle',...ids])assert(body.animations.some(a=>a.name===id))
 assert.equal(ids.length,14)
 if(actor.poses)assert(Object.keys(await readJSON(actor.poses)).length>=6)
 console.log(actor.name,'body and fitted outfit SHA-256 verified, 17 clips')
}
assert.equal(backup,1)
assert.equal(Object.keys(await readJSON(family.icons)).length,8)
console.log('Corrupted primary recovered via fallback and all assets verified')
