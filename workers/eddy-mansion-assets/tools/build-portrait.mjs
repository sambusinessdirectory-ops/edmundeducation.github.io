// Publish a same-origin module. Both modes use the website's pinned Three.js.
import {build} from 'esbuild'
import {writeFileSync as write} from 'node:fs'
const entry='../../schedule-companion-upright.mjs'
const result=await build({entryPoints:['src/adventure.js'],format:'esm',preserveSymlinks:true,target:['es2021','safari15.4'],bundle:true,write:false,
 plugins:[{name:'three-site',setup(b){
  b.onResolve({filter:/^three$/},()=>({path:'./vendor/three/three.module.js',external:true}))
  b.onResolve({filter:/^three\/addons\/loaders\/GLTFLoader\.js$/},()=>({path:'./vendor/three/loaders/GLTFLoader.js',external:true}))
 }}],
 banner:{js:'// Generated from workers/eddy-mansion-assets/src/adventure.js by tools/build-portrait.mjs.'}})
write(entry,result.outputFiles[0].contents)
