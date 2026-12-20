// Build from the isolated mansion directory. Only the small shell goes to Pages.
import './tools/build-portrait.mjs'
import {build,transform} from 'esbuild'
import {createHash} from 'node:crypto'
import {readFileSync as read,writeFileSync as write,copyFileSync as copy,mkdirSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const host='https://eddy-mansion-assets.edmundeducation.workers.dev'
const root='../../eddys-mansion'
const sha=data=>createHash('sha256').update(data).digest('hex')
const scene=JSON.parse(read('src/scene.json'))
const packs=JSON.parse(read('allowlist.json'))
const list={...JSON.parse(read('src/light-packs.json')).assets,...JSON.parse(read('src/residents.json')).assets,...JSON.parse(read('prior-web.json')),...JSON.parse(read('src/friends.json')).assets}
for(const [key,len] of Object.entries(list)){
 const b=read('public/web/'+key)
 assert.equal(b.length,len)
 assert.equal(sha(b),key.split('.')[0])
}
mkdirSync(root,{recursive:true})
mkdirSync('public/web',{recursive:true})
copy('_headers','public/_headers')
for(const {sha:digest,bytes} of Object.values(scene.packs)){
 const data=read('public/v1/'+digest+'.bin')
 assert.equal(sha(data),digest)
 assert.equal(data.length,bytes)
 assert.equal(packs[digest],bytes)
}
assert.equal(Object.keys(scene.packs).length,15)
function publish(data,ext){
 const hash=sha(data),name=hash+'.'+ext
 list[name]=data.length
 write('public/web/'+name,data)
 return host+'/web/'+name
}
const media={}
for(const [id,name] of Object.entries(scene.thumbs))media[id]=publish(read('art/'+name),'jpg')
const poster=publish(read('art/grand-hall.webp'),'webp')
const button=publish(read('art/mansion.webp'),'webp')
const credits=publish(read('art/credits.txt'),'txt')
const js=await build({define:{REFERENCE_RENDER:'false',MANSION_MEDIA:JSON.stringify(media)},entryPoints:['src/app.js'],bundle:true,target:['es2021','safari15.4'],format:'iife',charset:'utf8',minify:true,write:false,legalComments:'inline'})
const code=js.outputFiles[0].contents
const script=publish(code,'js')
const sri='sha384-'+createHash('sha384').update(code).digest('base64')
const css=Buffer.from((await transform(read('src/interface.css','utf8')+'\n'+read('src/living.css','utf8'),{loader:'css',minify:true,target:'safari15.4'})).code)
const theme=publish(css,'css')
const styleIntegrity='sha384-'+createHash('sha384').update(css).digest('base64')
const html=read('src/shell.html','utf8')
 .replace('<!--controls-->',()=>'<link rel="stylesheet" href="'+theme+'" crossorigin="anonymous" integrity="'+styleIntegrity+'">')
 .replaceAll('https://edmundeducation.com/eddys-mansion/grand-hall.webp',poster)
 .replaceAll('./grand-hall.webp',poster)
 .replace('./credits.txt',credits)
 .replace('<!--bundle-->',()=>'<script src="'+script+'" integrity="'+sri+'" crossorigin="anonymous" defer onerror="window.mansionError(\'The tour could not start. Check your connection and try again.\')"></script>')
assert.ok(html.includes(script)&&html.includes(poster)&&html.includes(credits))
assert.ok(Buffer.byteLength(html)<24000)
const home=read('../../index.html','utf8')
const updated=home.replace(/(<a class="homepage-mansion-card"[^>]+>\s*<img src=")[^"]+(" width=")\d+(" height=")\d+"/,(_a,b,c,d)=>b+button+c+'1280'+d+'800"')
assert.ok(updated.includes(button),'Homepage button is missing')
if(home!==updated)write('../../index.html',updated)
write(root+'/index.html',html)
write('web-files.json',JSON.stringify(list,null,2)+'\n')
for(const file of readdirSync('public/web'))assert.ok(Object.hasOwn(list,file),'Move stale output out of public/web before deploying: '+file)
for(const file of readdirSync('public/v1'))assert.ok(Object.hasOwn(packs,file.slice(0,-4))&&file.endsWith('.bin'))
assert.deepEqual(readdirSync('public').sort(),['_headers','v1','web'])
console.log('Scene verified. Pages shell',Buffer.byteLength(html),'bytes. Web resources',Object.keys(list).length,'files. Code',code.byteLength,'bytes.')
