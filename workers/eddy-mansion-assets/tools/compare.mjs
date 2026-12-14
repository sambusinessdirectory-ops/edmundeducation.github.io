// Compare two standalone renderers using real WebGL frames at the same positions.
import {writeFileSync} from 'node:fs'
import {startBrowser} from './browser.mjs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {places} from '../src/plan.js'
import {views,closeups} from '../src/views.js'
import assert from 'node:assert/strict'

const browser=await startBrowser()
try{
 const width=796,height=516
 const samples=process.env.SHOTS?.split(',')||[...places.map(p=>p[0]),...closeups.map(p=>p[0]),'corridor','bararch','stairwell','landing','frombar','lounge','folio','galleryview','studypassage','intoBar']
 if(process.env.EVERY)samples.splice(0,samples.length,...new Set([...places.map(p=>p[0]),...Object.keys(views)]))
 const frames=new Map()
 const errors=[]
 for(let first of [true,false]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
   page.on('pageerror',e=>errors.push(e.message))
   const path=first?(process.argv[2]||'checks/reference.html'):'index.html'
   await page.goto(first?pathToFileURL(resolve(process.env.P3,'index.html')).href:process.env.URL)
   await page.waitForSelector(first?'canvas[data-ready]':'canvas[data-complete]',{timeout:85000});await page.waitForTimeout(550)
   await page.keyboard.press('h')
   for(let key of samples){
     await page.evaluate(async k=>{
       location.hash=k
       for(let i=0;i<4;i++)await new Promise(requestAnimationFrame)
     },key)
     const shot=await page.screenshot({type:'png'})
     if(first){frames.set(key,shot);continue}
     const old=frames.get(key)
     if(old.equals(shot))continue
     const result=await page.evaluate(async ([a,b,w,h])=>{
       const g=new OffscreenCanvas(w,h).getContext('2d')
       const pix=async b=>{
         const bitmap=await createImageBitmap(await (await fetch('data:image/png;base64,'+b)).blob())
         g.drawImage(bitmap,0,0)
         return g.getImageData(0,0,w,h).data
       }
       const A=await pix(a),B=await pix(b)
       let n=0,max=0,minx=w,miny=h,maxx=0,maxy=0
       for(let j=0;j<A.length;j+=4){
         let d=Math.max(Math.abs(A[j]-B[j]),Math.abs(A[j+1]-B[j+1]),Math.abs(A[j+2]-B[j+2]))
         if(d>3){
           n++
           let x=j/4%w,y=Math.floor(j/4/w)
           minx=Math.min(x,minx);miny=Math.min(y,miny)
           maxx=Math.max(x,maxx);maxy=Math.max(y,maxy)
         }
         max=Math.max(max,d)
       }
       return {n,max,minx,miny,maxx,maxy}
     },[old.toString('base64'),shot.toString('base64'),width,height])
     if(result.n)console.log('Pixel differences',key,result)
     if(result.n>30){
       errors.push([key,result])
       writeFileSync('checks/'+key+'-original.png',old)
       writeFileSync('checks/'+key+'-clip.png',shot)
     }
   }
   await page.close()
 }
 assert.deepEqual(errors,[])
 console.log('Checked',samples.length,'pairs of rendered room and close-up views.')
}finally{await browser.close()}
