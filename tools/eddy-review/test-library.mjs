import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
const require=createRequire(import.meta.url)
const playwright=require(process.env.EDDY_PLAYWRIGHT||'playwright')
const engine=process.argv[3]||'chromium'
const browser=await playwright[engine].launch(),errors=[],outside=[]
try {
  const page=await browser.newPage({viewport:{width:1320,height:900},acceptDownloads:true})
  page.setDefaultTimeout(9000)
  page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
  page.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,160))})
  page.on('request',req=>{if(/^https?:/.test(req.url()))outside.push(req.url().split('?')[0])})
  await page.route(/^https?:/,route=>route.abort())
  await page.goto(pathToFileURL(process.argv[2]).href)
  await page.context().setOffline(true)
  await page.waitForSelector('[data-pick]')
  const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await fits()
  if(process.env.EDDY_SNAP)await page.screenshot({path:'../library.jpg',quality:92})
  const click=id=>page.click('#'+id)
  const choose=async s=>{
    await page.selectOption('#subject',s)
    try{await page.waitForSelector('[data-pick]')}
    catch(e){console.log('Missing question',s,await page.innerText('#unit'),await page.innerText('#card'));throw e}
  }
  const names=await page.locator('option').evaluateAll(nodes=>nodes.map(b=>b.value))
  assert.equal(names.length,10)
  for(const s of names){
    await choose(s)
    await page.locator('#lessons button').last().click()
    await page.waitForSelector('[data-pick]')
    const n=await page.getAttribute('#number','max')
    await page.fill('#number',n);await page.keyboard.press('Tab')
    await page.waitForSelector('[data-pick]')
    await page.locator('[data-variant]').last().click()
    await page.locator('[data-pick]').first().click()
    assert.equal(await page.locator('.picks .yes').count(),1)
    await fits()
    await click('random')
    await page.waitForSelector('[data-pick]')
  }
  await choose('polysemy');await page.fill('#search','menu')
  await page.waitForSelector('[data-pick]')
  assert.match(await page.innerText('#lessonName'),/menu/i)
  await page.setViewportSize({width:320,height:750});await fits()
  if(process.env.EDDY_SNAP)await page.screenshot({path:'../library-small.jpg',quality:92,fullPage:true})
  await click('mark');await page.fill('#note','測試 <strong>literal</strong>');await click('save')
  await click('reports');assert.equal(await page.locator('.reported strong').count(),0)
  const [file]=await Promise.all([page.waitForEvent('download'),click('export')])
  const bytes=fs.readFileSync(await file.path())
  const doc=JSON.parse(bytes)
  assert.equal(doc.items[0].note,'測試 <strong>literal</strong>')
  await page.click('.reported');await page.waitForSelector('[data-pick]')
  await click('mark');await click('unflag')
  assert.equal(await page.innerText('#counter'),'0')
  await click('reports')
  // WebKit's emulated offline switch denies file:// reads, including imported
  // local files. HTTP(S) stays intercepted and is asserted absent throughout.
  if(engine==='webkit')await page.context().setOffline(false)
  await page.setInputFiles('#file',{name:'import.json',mimeType:'application/json',buffer:bytes})
  await page.waitForSelector('.reported');assert.equal(await page.innerText('#counter'),'1')
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[])
  console.log(engine+' teacher library passed. All subjects, search, last lessons, variants, grading, mobile, flagging, JSON export and import, zero external requests.')
}finally{await browser.close()}
