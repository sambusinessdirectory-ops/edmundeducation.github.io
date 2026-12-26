import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const require=createRequire(import.meta.url)
const playwright=require(process.env.EDDY_PLAYWRIGHT||'playwright')
const target=pathToFileURL(process.argv[2]).href
const engine=process.argv[3]||'chromium'
const browser=await playwright[engine].launch(engine==='chromium'?{args:['--disable-webgl']}:{}),errors=[],outside=[]
try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',offline:engine!=='webkit'})
  page.setDefaultTimeout(9000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',req=>{if(/^https?:/.test(req.url()))outside.push(req.url().split('?')[0])})
  await page.route(/^https?:/,route=>route.abort())
  await page.goto(target)
  await page.context().setOffline(true)
  await page.waitForSelector('[data-action=begin]')
  const click=action=>page.locator('[data-action="'+action+'"]').click()
  const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  const round=async n=>{
    await click('begin')
    const seen=new Set()
    for(let i=0;i<n;i++){
      await page.waitForSelector('.prompt')
      await fits()
      const p=await page.locator('.prompt').innerText()
      assert.ok(!seen.has(p),p)
      seen.add(p)
      assert.ok(await page.locator('.answer').count()>=2)
      if(i===0)await page.keyboard.press('1')
      else await page.locator('.answer').first().click()
      assert.equal(await page.locator('.answer.right').count(),1)
      assert.equal(await page.locator('.answer:not(:disabled)').count(),0)
      await fits()
      await click('next')
    }
    await page.waitForSelector('.result')
    await fits()
    await click('home')
  }
  for(const width of [320,375,390,680,804,960,1440]){
    await page.setViewportSize({width,height:860})
    await fits()
  }
  await page.setViewportSize({width:390,height:844})
  await page.locator('[data-size="5"]').click()
  await page.locator('[data-mode="missed"]').click()
  await round(5)
  await page.locator('[data-mode="random"]').click()
  await page.locator('[data-size="20"]').click()
  await round(20)
  await page.locator('#stats').click()
  assert.equal(await page.locator('.grid3 b').first().innerText(),'25')
  assert.equal(await page.locator('.day').count(),7)
  await click('due');await page.waitForSelector('.prompt')
  await click('leave');await click('home')
  await page.locator('[data-size="5"]').click()
  await page.locator('[data-mode="smart"]').click()
  await click('choose')
  const subjects=await page.locator('[data-source]').evaluateAll(nodes=>nodes.map(b=>b.dataset.source))
  assert.equal(subjects.length,10)
  await click('close')
  for(const s of subjects){
    await click('choose');await click('all')
    await page.locator('[data-source="'+s+'"]').click()
    await click('apply')
    await round(5)
  }
  await page.locator('#stats').click()
  assert.equal(await page.locator('.grid3 b').first().innerText(),'75')
  assert.deepEqual(outside,[])
  assert.deepEqual(errors,[])
  console.log(engine+': standalone passed offline. 75 answers across all ten sources. Mobile, desktop, keyboard controls, statistics, date filters and no HTTP requests.')
}finally{await browser.close()}
