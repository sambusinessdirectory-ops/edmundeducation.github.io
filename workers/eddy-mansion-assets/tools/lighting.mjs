// Optional authoring step on the Mac. Normal checkouts use restore.mjs.
// Convert the original baked light for each room without resampling. Keep
// the legacy WebP packs for unsupported devices and for delivery fallback.
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const encoder=process.env.TEXTURE_CONVERTER||'/Applications/Xcode.app/Contents/Developer/usr/bin/TextureConverter'
const digest=b=>createHash('sha256').update(b).digest('hex')
const scene=JSON.parse(read('src/scene.json'))
const rooms={},assets={}
mkdirSync('checks/tiles',{recursive:true})
let before=0,after=0
for(const [id,pack] of Object.entries(scene.packs)){
 if(pack.items.length!==1||pack.items[0][0]!==id)continue
 const src=read('public/v1/'+pack.sha+'.bin')
 assert.equal(digest(src),pack.sha)
 const [,offset,size,ext]=pack.items[0]
 const file='checks/tiles/'+id
 write(file+'.'+ext,src.subarray(offset,offset+size))
 execFileSync(encoder,['--compression_format=ASTC5x5','--compression_quality=Production',
   '--max_mipmaps=1','--output='+file+'.ktx2',file+'.'+ext])
 const data=read(file+'.ktx2')
 assert.equal(data.readUInt32LE(12),161) // VK_FORMAT_ASTC_5x5_UNORM_BLOCK
 assert.equal(data.readUInt32LE(40),1)
 assert.equal(data.readUInt32LE(44),0)
 const width=data.readUInt32LE(20),height=data.readUInt32LE(24)
 const pos=Number(data.readBigUInt64LE(80)),length=Number(data.readBigUInt64LE(88))
 assert.equal(length,16*Math.ceil(width/5)*Math.ceil(height/5))
 const compressed=gzipSync(data.subarray(pos,pos+length),{level:9})
 before+=width*height*4;after+=length
 const sha=digest(compressed),name=sha+'.bin'
 write('public/web/'+name,compressed)
 assets[name]=compressed.length
 rooms[id]={sha,bytes:compressed.length,width,height}
}
assert.equal(Object.keys(rooms).length,12)
write('src/light-packs.json',JSON.stringify({rooms,assets},null,2)+'\n')
console.log({before,after,download:Object.values(assets).reduce((a,b)=>a+b,0)})
