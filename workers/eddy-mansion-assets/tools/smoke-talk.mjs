import {mkdirSync} from 'node:fs'
import {startBrowser} from './browser.mjs'
import {webkit} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
mkdirSync('checks',{recursive:true})
const tablet=!!process.env.TABLET, wk=!!process.env.WEBKIT_PATH,tag=wk?'safari':tablet?'touch':'desktop'
const browser=wk?await webkit.launch({executablePath:process.env.WEBKIT_PATH}):await startBrowser()
try{
 const page=await browser.newPage({viewport:tablet?{width:1133,height:744}:{width:1260,height:808},hasTouch:tablet,isMobile:tablet,deviceScaleFactor:tablet?2:1})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(String(e).slice(0,240))})
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,245))})
 await page.addInitScript(()=>{try{localStorage.setItem('family.v1.wander','false');localStorage.setItem('eddy-render-mode','full')}catch{}})
 await page.goto(process.env.URL||pathToFileURL(resolve(process.argv[2]||'Eddys-Mansion.html')).href,{waitUntil:'domcontentloaded',timeout:100000})
 const shot=id=>page.screenshot({path:'checks/'+tag+'-'+id+'.jpg',quality:91,scale:'css',timeout:10000})
 await page.waitForSelector('#world[data-ready],#notice:not([hidden])',{state:'attached',timeout:72000})
 if(await page.locator('#notice').isVisible())throw Error(await page.locator('#notice').innerText())
 await page.waitForTimeout(1750)
 const info=()=>page.evaluate(()=>[document.querySelector('#current-name').textContent,document.querySelector('#interact').textContent,document.querySelector('#npcLine').innerText,world.width,world.height])
 console.log('Arrival',await info())
 await shot('entry')
 const key=page.keyboard
 const wait=async(ms)=>page.waitForTimeout(ms)
 async function walk(k,d){await key.down(k);await wait(d);await key.up(k);await wait(90)}
 if(!await page.locator('[data-use^="talk-"]').count()){
    await walk('d',1680)
    if(!await page.locator('[data-use^="talk-"]').count())await walk('w',1050)
 }
 console.log('After move',await info())
 await shot('greet')
 const btn=page.locator('[data-use^="talk-"]').first()
 if(!await btn.count())throw Error('No prompt yet')
 await page.locator('#npcLine').waitFor({state:'hidden',timeout:5000})
 if(tablet)await btn.tap()
 else await key.press('e')
 await wait(1000)
 await shot('talk')
 console.log('chat',await page.locator('#friendTalk').innerText())
 assert.equal(await page.locator('#friendTalk[open] .answers button').count(),3)
 const player=await page.locator('#current-name').innerText()
 if(tablet)await page.locator('.answers button').nth(1).tap()
 else await key.press('2')
 await wait(350)
 console.log('reply',await page.locator('#talkText').textContent())
 assert.equal(await page.locator('#current-name').innerText(),player)
 for(const [width,height] of [[744,1133],[390,844],[844,390]]){
   if(!tablet)break
   await page.setViewportSize({width,height});await wait(460)
   await page.waitForFunction(([w,h])=>{
     const c=document.getElementById('world')
     return c.width===w*2&&c.height===h*2
   },[width,height],{timeout:6000})
   await shot(width)
   assert.equal(await page.evaluate(()=>document.querySelector('#friendTalk').scrollWidth>document.querySelector('#friendTalk').clientWidth+1),false)
 }
 await key.press('Escape')
 await wait(500)
 assert.equal(await page.locator('#friendTalk[open]').count(),0)
 assert.equal(errors.length,0)
 console.log('OK',tag)
}finally{await browser.close()}
