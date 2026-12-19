import assert from 'node:assert/strict'
import {startBrowser} from './browser.mjs'
import {writeFileSync} from 'node:fs'
import {webkit,firefox} from 'playwright'
const url=process.env.URL||'http://127.0.0.1:8394/eddys-mansion/'
const tablet=process.env.TABLET==='1',phone=process.env.PHONE==='1',touch=phone||tablet
const engine=process.env.ENGINE||'chromium'
const prefix=process.env.TAG||engine+(tablet?'-tablet':phone?'-phone':'')
const browser=await (engine==='chromium'?startBrowser():engine==='webkit'?webkit.launch({executablePath:process.env.WEBKIT_PATH}):firefox.launch())
const errors=[],times=[]
try{
 const viewport=tablet?{width:1133,height:744}:phone?{width:390,height:844}:{width:1312,height:808}
 const page=await browser.newPage({viewport,deviceScaleFactor:tablet?2:phone?3:1,hasTouch:touch,isMobile:touch&&engine!=='firefox'})
 if(tablet)await page.addInitScript(()=>localStorage.setItem('eddy-render-mode','full'))
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,180))})
 page.on('console',e=>{if(e.type()==='error'||/WebGL/.test(e.text()))console.log(e.type(),e.text().slice(0,140))})
 page.on('requestfailed',r=>console.log('failed',r.url().slice(0,85),r.failure()))
 let count=0
 page.on('request',r=>{if(r.url().endsWith('.bin'))count++})
 const shot=name=>page.screenshot({path:'checks/'+prefix+'-'+name+'.jpg',quality:91,scale:'css'})
 const load=async warm=>{
  const start=Date.now()
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:70000})
  if(!warm)await shot('loading')
  await page.waitForSelector('#world[data-ready],#notice:not([hidden])',{state:'attached',timeout:80000})
  if(!await page.locator('#notice').getAttribute('hidden')&&await page.locator('#notice').isVisible())throw Error(await page.locator('#notice').innerText())
  await page.waitForSelector('#world[data-complete]',{timeout:70000})
  await page.waitForTimeout(500)
  const metrics=await page.evaluate(()=>{const c=document.getElementById('world');return {marks:performance.getEntriesByType('mark').map(m=>[m.name,Math.round(m.startTime)]),resolution:[c.width,c.height],quality:c.dataset.quality,label:document.querySelector('#name').innerText,overflow:document.body.scrollWidth>innerWidth}})
  console.log(prefix,warm?'warm':'cold',Date.now()-start,'ms',count,'requests',JSON.stringify(metrics))
  times.push({count,...metrics})
  assert.equal(metrics.overflow,false)
 }
 await load(false)
 await shot('arrival')
 if(tablet){
   const check=async(w,h)=>{
     await page.waitForFunction(([w,h])=>{
       const c=document.getElementById('world')
       return c.dataset.quality==='full'&&c.width===2*w&&c.height===2*h
     },[w,h])
   }
   for(const [width,height] of [[1133,744],[744,1133],[1024,768],[1133,744]]){
     await page.setViewportSize({width,height})
     await check(width,height)
     await page.keyboard.down('ArrowLeft')
     await page.waitForTimeout(230)
     await page.keyboard.up('ArrowLeft')
     await check(width,height)
   }
 }
 if(touch){
  const s=await page.locator('#stick').boundingBox()
  assert.ok(s)
  if(engine==='chromium'){
   const cd=await page.context().newCDPSession(page)
   const touch=(type,points)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:points})
   await touch('touchStart',[{x:s.x+51,y:s.y+51}]);await touch('touchMove',[{x:s.x+51,y:s.y+8}])
   await page.waitForTimeout(780)
   await touch('touchEnd',[])
   await shot('moved')
  }
 }
 await page.locator('#settings').click()
 await shot('options')
 for(const m of (tablet?['light','balanced','full']:['light','full','balanced'])){
  await page.locator('[data-mode='+m+']').click()
  assert.equal(await page.locator('canvas').getAttribute('data-quality'),m)
 }
 if(tablet){
  await page.locator('#showRate').click()
  assert.equal(await page.locator('#showRate').getAttribute('aria-checked'),'true')
 }
 await page.locator('#closeSettings').click()
 if(tablet){
   await page.waitForFunction(()=>/fps.*2266 × 1488/.test(document.querySelector('#frameRate').textContent))
   await page.locator('#settings').click()
   await page.locator('#showRate').click()
   await page.locator('#closeSettings').click()
   assert.ok(await page.locator('#frameRate').isHidden())
 }
 await page.locator('#next').click()
 await page.waitForFunction(()=>document.getElementById('name').textContent==='West Passage')
 await page.locator('#planBtn').click()
 await page.getByText('Upper floor',{exact:true}).first().click()
 await page.locator('#rooms button').filter({hasText:'Private Study'}).click()
 await page.waitForFunction(()=>document.getElementById('name').textContent==='Private Study')
 await page.waitForTimeout(450)
 await shot('study')
 if(!process.env.QUICK){
  count=0
  await page.goto('about:blank')
  await load(true)
  assert.equal(count,0)
 }
 assert.deepEqual(errors,[])
 writeFileSync('checks/'+prefix+'-timing.json',JSON.stringify(times,null,2))
}finally{await browser.close()}
