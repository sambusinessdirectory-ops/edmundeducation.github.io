// Black-box movement checks against the built WebGL page. Watch actual framebuffer
// size and passes independently of the app. Keep one frame while W is still down.
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
import {startBrowser} from './browser.mjs'
const browser=await startBrowser()
const width=Number(process.env.W||1080),height=Number(process.env.H||690),dpr=Number(process.env.DPR||1.5)
const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:dpr})
let errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,360))})
await page.addInitScript(()=>{
  const f=[],can=[],state={f,can,start:0,count:0,tris:0,off:0}
  window.walkAudit=state
  const gl=WebGL2RenderingContext.prototype
  const bind=gl.bindFramebuffer
  gl.bindFramebuffer=function(t,b){if(t!==this.READ_FRAMEBUFFER)this.onTexture=b;return bind.call(this,t,b)}
  const draw=gl.drawElements
  gl.drawElements=function(...args){
    if(this.canvas.id==='world'){
      state.count++
      state.tris+=args[1]/3
      if(this.onTexture)state.off++
    }
    return draw.apply(this,args)
  }
  const raf=window.requestAnimationFrame.bind(window)
  let last=-1
  function sample(t){
    const c=document.querySelector('canvas#world')
    if(c&&state.count&&last!==t){
      const g=c.getContext('webgl2')
      f.push({t:Math.round(t),size:[g.drawingBufferWidth,g.drawingBufferHeight],passes:state.count,reflected:state.off,faces:Math.round(state.tris)})
      state.count=0;state.tris=0;state.off=0;last=t
    }
    raf(sample)
  }
  raf(sample)
  document.addEventListener('DOMContentLoaded',()=>{
    const c=document.querySelector('canvas#world')
    new MutationObserver(()=>can.push([c.width,c.height])).observe(c,{attributes:true,attributeFilter:['width','height']})
  })
})
const url=process.env.URL||pathToFileURL(resolve('index.html')).href
try{
  await page.goto(url)
  await page.waitForSelector('[data-ready]',{timeout:28000})
  await page.waitForFunction(()=>walkAudit.f.length>0)
  const {gpu,size}=await page.evaluate(()=>{
    const c=document.querySelector('canvas'),gl=c.getContext('webgl2'),debug=gl.getExtension('WEBGL_debug_renderer_info')
    walkAudit.can.length=0
    return {gpu:debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'unknown',size:walkAudit.f.at(-1).size}
  })
  console.log('GPU',gpu,'resolution',size)
  assert.deepEqual(size,[Math.floor(width*dpr),Math.floor(height*dpr)])
  await page.keyboard.down('w')
  await page.waitForFunction(()=>walkAudit.f.length>=6,null,{timeout:40000})
  await page.screenshot({path:'checks/moving.jpg',quality:95,timeout:25000})
  await page.keyboard.up('w')
  await page.waitForTimeout(540)
  await page.screenshot({path:'checks/still.jpg',quality:95})
  await page.keyboard.down('ArrowRight')
  const n=await page.evaluate(()=>walkAudit.f.length)
  await page.waitForFunction(n=>walkAudit.f.length>=n+4,n,{timeout:28000})
  await page.keyboard.up('ArrowRight')
  await page.mouse.move(356,276);await page.mouse.down()
  await page.mouse.move(549,316,{steps:3});await page.mouse.up()
  await page.waitForTimeout(490)
  // Hold keys across boundaries. Jump only to the starting point of each route.
  const trips=[]
  const go=async id=>{
    await page.evaluate(async id=>{
      location.hash=id
      for(let j=0;j<5;j++)await new Promise(requestAnimationFrame)
    },id)
  }
  async function walkTo(name){
    await page.waitForFunction(name=>document.getElementById('name').innerText===name,name,{timeout:26000})
    trips.push([name,await page.evaluate(()=>walkAudit.f.length)])
  }
  if(process.env.TOUR){
    await go('corridor')
    await page.keyboard.down('w')
    await walkTo('West Passage')
    await walkTo('Grand Library')
    await page.keyboard.up('w')
    await go('landing')
    await page.keyboard.down('Shift')
    await page.keyboard.down('a')
    await page.waitForTimeout(1650)
    await page.keyboard.up('a')
    await page.keyboard.down('w')
    await walkTo('Upper Gallery')
    await page.keyboard.up('w')
    await page.keyboard.up('Shift')
    await go('suitehall')
    await page.keyboard.down('w')
    await walkTo('Principal Suite')
    await page.keyboard.up('w')
    await go('studypassage')
    await page.keyboard.down('w')
    await walkTo('Private Study')
    await walkTo('Hidden Stair')
    await page.keyboard.up('w')
    await page.waitForTimeout(400)
    for(const [view,end] of [['upperEast','Guest Suite'],['barFromEast','Private Bar'],['towardGarden','Conservatory'],['intoCards','Card Room'],['toLibrary','Grand Library'],['acrossPit','Sunken Lounge'],['fromLounge','Private Bar']]){
      await go(view)
      await page.keyboard.down('w')
      await walkTo(end)
      if(view==='acrossPit')await page.waitForTimeout(1470)
      await page.keyboard.up('w')
    }
    console.log('Arrivals',trips)
  }
  const r=await page.evaluate(()=>walkAudit)
  let dt=r.f.slice(1).map((a,j)=>a.t-r.f[j].t).sort((a,b)=>a-b)
  console.log(r.f.length+' frames, '+r.can.length+' resizes,',r.f[0],r.f.at(5),'median ms',dt[Math.floor(dt.length*.5)])
  assert.ok(r.f.length>=10)
  assert.equal(r.can.length,0)
  assert.ok(r.f.every(frame=>frame.size.join()===size.join()))
  assert.ok(r.f.filter(frame=>frame.reflected<frame.passes).slice(0,6).every(frame=>frame.reflected>0))
  assert.deepEqual(errors,[])
  writeFileSync('checks/motion.json',JSON.stringify({gpu,width,height,dpr,trips,...r},null,2))
}finally{await browser.close()}
