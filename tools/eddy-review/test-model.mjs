import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const errors=[],requests=[]
try{
  const page=await browser.newPage({viewport:{width:1280,height:820},reducedMotion:'reduce',offline:true})
  page.setDefaultTimeout(60000)
  page.on('console',e=>console.log(e.type(),e.text().slice(0,145)))
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  await page.goto(pathToFileURL(process.argv[2]).href)
  console.log('page loaded')
  await page.waitForSelector('.horse.is-3d canvas')
  await page.waitForSelector('[data-action=begin]')
  if(process.argv[3])await page.screenshot({path:process.argv[3],fullPage:true})
  const pose=()=>page.locator('#horse canvas').screenshot()
  const steady=await pose()
  await page.waitForTimeout(180)
  assert.deepEqual((await pose()).equals(steady),true)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.click('#horse');await page.waitForTimeout(450)
  assert.ok(!(await pose()).equals(steady))
  assert.equal(await page.locator('.horse.is-3d canvas').count(),1)
  await page.setViewportSize({width:390,height:844})
  await page.click('[data-action=begin]');await page.waitForSelector('.prompt')
  assert.deepEqual(requests,[]);assert.deepEqual(errors,[])
  console.log('Offline 3D model passed. WebGL rendering, reduced motion, reaction animation, mobile resize, no network.')
}finally{await browser.close()}
