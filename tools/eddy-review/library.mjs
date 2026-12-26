// Package the public curriculum for local quality review. No personal history or credentials.
import fs from 'node:fs'
import path from 'node:path'
import {gunzipSync} from 'node:zlib'
import {build} from 'esbuild'
import {courses} from '../../eddy-review/history.mjs'
const target=process.argv[2]
if(!target)throw Error('Supply a destination HTML filename')
const folder='workers/edmund-eddy-review-bank/public/bank/',scripts='tools/eddy-review/'
const catalog=JSON.parse(gunzipSync(fs.readFileSync(folder+'catalog.bin')))
const index=[],parts={},names=new Map()
for(const file of fs.readdirSync(folder).filter(x=>/^[0-9a-f]{20}\.bin$/.test(x))){
  const bytes=fs.readFileSync(folder+file)
  const part=file.slice(0,-4)
  parts[part]=bytes.toString('base64')
  for(const [key,unit] of Object.entries(JSON.parse(gunzipSync(bytes)))){
    if(unit.source==='writing'||/^(custom-setup|student-custom)\//.test(unit.unit))throw Error('Unexpected private material')
    if(catalog.sources[unit.source][unit.unit].part!==part)throw Error('Unexpected lesson')
    names.set(key,unit.title)
  }
}
let total=0
for(const s of Object.keys(courses)){
  if(s==='writing'){
    index.push({s,u:'sample',title:'示範訂正 · Fictional examples',count:12})
    continue
  }
  for(const [u,v] of Object.entries(catalog.sources[s])){
    const name=names.get(s+'/'+u)
    const title=s==='flash'?u.replaceAll('/','  /  ').replaceAll('-',' '):name||u
    if(!parts[v.part])throw Error('Missing lesson')
    const count=v.count||v.ids.length
    index.push({s,u,title,part:v.part,count})
    total+=count
  }
}
const bundle=await build({entryPoints:[scripts+'review.mjs'],bundle:true,minify:true,platform:'browser',target:'es2022',format:'iife',write:false,define:{'import.meta.url':'location.href'}})
const payload=JSON.stringify({total,index,parts}).replaceAll('<','\\u003c')
const html=fs.readFileSync(scripts+'review.html','utf8')
  .replace('<!-- style -->',()=>'<style>'+fs.readFileSync(scripts+'review.css','utf8')+'</style>')
  .replace('<!-- app -->',()=>'<script>window.LIBRARY='+payload+';\n'+bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'\n</script>')
fs.mkdirSync(path.dirname(target),{recursive:true})
fs.writeFileSync(target,html)
console.log('Built offline teacher library',index.length-1,'units,',total,'public source items + one fictional lesson')
