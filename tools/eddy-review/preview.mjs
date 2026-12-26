import fs from 'node:fs'
import path from 'node:path'
import {gunzipSync} from 'node:zlib'
import {build} from 'esbuild'
const target=process.argv[2]
if(!target)throw Error('Supply a destination HTML filename')
const read=file=>fs.readFileSync(file,'utf8')
const dataURL=(type,file)=>'data:'+type+';base64,'+fs.readFileSync(file).toString('base64')
const load=name=>JSON.parse(gunzipSync(fs.readFileSync('workers/edmund-eddy-review-bank/public/bank/'+name+'.bin')))
const catalog=load('catalog')
const data={catalog}
for(const [source,units] of Object.entries(catalog.sources)){
  const subset=Object.entries(units).slice(0,source==='flash'?1:4)
  catalog.sources[source]=Object.fromEntries(subset)
  for(const [unit,meta] of subset){
    const key=source+'/'+unit
    const part=load(meta.part)[key]
    if(source!=='flash'){
      meta.ids=meta.ids.slice(0,3)
      delete meta.marks
      part.items=Object.fromEntries(meta.ids.map(id=>[id,part.items[id]]))
    }
    ;(data[meta.part]??={})[key]=part
  }
}
const bundle=await build({entryPoints:['eddy-review/app.mjs'],bundle:true,minify:true,platform:'browser',target:'es2022',format:'iife',write:false,define:{'import.meta.url':'location.href'}})
const config=JSON.stringify({data,glb:dataURL('model/gltf-binary','schedule-character-level/wardrobe-v1/upright-eddy-v2.glb')}).replaceAll('<','\\u003c')
const style=read('eddy-review/style.css').replace('url(study.svg)','url('+dataURL('image/svg+xml','eddy-review/study.svg')+')')
const html=read('eddy-review.html')
  .replace(/^  <link (?!rel="stylesheet" href="eddy-review\/style\.css").*\n/gm,'')
  .replace('  <script defer src="/pwa-register.js"></script>','')
  .replace('<link rel="stylesheet" href="eddy-review/style.css">',()=>'<style>'+style+'</style>')
  .replace('schedule-character-level/eddy-upright-3d-v1.webp',dataURL('image/webp','schedule-character-level/eddy-upright-3d-v1.webp'))
  .replace('href="schedule-system.html"','href="#"')
  .replace('<script type="module" src="eddy-review/app.mjs"></script>',()=>'<script>window.EDDY_PREVIEW='+config+';\n'+bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'\n</script>')
  .replace('</body>',()=>'\n<!--\nThree.js\n'+read('vendor/three/LICENSE')+read('schedule-character-level/wardrobe-v1/meshopt-decoder.mjs').split('*/')[0]+'\n-->\n</body>')
fs.mkdirSync(path.dirname(target),{recursive:true})
fs.writeFileSync(target,html)
console.log('Built standalone preview:',target,html.length,'bytes')
