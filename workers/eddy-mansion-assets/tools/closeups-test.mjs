import {startBrowser} from './browser.mjs'
import {closeups} from '../src/views.js'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'

const browser=await startBrowser()
try{
 const page=await browser.newPage({viewport:{width:1300,height:828},reducedMotion:'reduce'})
 const errors=[]
 page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,144))})
 page.on('pageerror',err=>errors.push(err.message))
 const url=process.env.URL||pathToFileURL(resolve('index.html')).href
 await page.goto(url+'#master')
 await page.waitForSelector('[data-ready]',{timeout:40000})
 const menu=async()=>{
   await page.keyboard.press('m')
   await page.getByRole('button',{name:'Close-ups',exact:true}).click()
   assert.equal(await page.locator('#details button').count(),12)
   await page.waitForFunction(()=>document.querySelectorAll('#details img').length===12&&[...document.querySelectorAll('#details img')].every(im=>im.complete&&im.naturalWidth>0))
   assert.ok(await page.locator('#plan').evaluate(n=>n.scrollWidth<=n.clientWidth+1))
 }
 for(let [i,[id,title,room]] of closeups.entries()){
   await menu()
   if(i===0)await page.screenshot({path:'checks/close-ups.jpg',quality:91})
   await page.locator('button[data-view="'+id+'"]').click()
   await page.waitForFunction(room=>!document.getElementById('plan').open&&document.getElementById('name').textContent===room,room,{timeout:4000})
   assert.equal(new URL(page.url()).hash,'#'+id)
 }
 await page.setViewportSize({width:390,height:844})
 await menu()
 await page.screenshot({path:'checks/details-phone.jpg',quality:89})
 await page.getByRole('button',{name:'Tea service Conservatory'}).click()
 assert.equal(await page.locator('#name').textContent(),'Conservatory')
 await page.keyboard.press('m')
 await page.getByRole('button',{name:'Upper floor',exact:true}).click()
 await page.locator('#rooms button').filter({hasText:'Private Study'}).click()
 await page.waitForFunction(()=>document.getElementById('name').textContent==='Private Study')
 assert.deepEqual(errors,[])
 console.log('All 12 close-ups, embedded thumbnails, mobile selection and upper-floor navigation passed.')
}finally{await browser.close()}
