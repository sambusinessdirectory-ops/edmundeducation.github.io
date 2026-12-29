// Exercise first entry with an empty HTTP cache. All resources are local.
'use strict';
const {chromium,webkit}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../paper3/2023-b2/curation');
const base='https://reader.test/paper3/2023-b2/curation/';

async function check(browser,scenario){
  const page=await browser.newPage({viewport:{width:1480,height:960},reducedMotion:'reduce',serviceWorkers:'block'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  let resume,attempts=0;
  const stylesheet=new Promise(resolve=>{resume=resolve});
  await page.route('**/*',async route=>{
    const url=route.request().url();
    if(!url.startsWith(base))return route.abort();
    const file=path.resolve(root,decodeURIComponent(url.slice(base.length).split('?')[0]));
    if(!file.startsWith(root+path.sep))return route.abort();
    if(file===path.join(root,'reference/native.css') && ++attempts===1){
      if(scenario!=='immediate failure')await stylesheet;
      if(scenario!=='delayed success')return route.fulfill({status:503,contentType:'text/css',body:''});
    }
    return route.fulfill({path:file,headers:{'Cache-Control':'no-store'}});
  });
  try{
    await page.goto(base+'index.html?curation=1',{waitUntil:'commit'});
    // WebKit can suspend animation frames while the stylesheet is withheld.
    await page.waitForFunction(()=>document.readyState!=='loading' && !!window.evidenceReader23,null,{polling:30});
    const writing=page.locator('.curation-stage-item[data-chapter=writing]');
    assert.equal(await writing.count(),1);
    assert.equal(await writing.isVisible(),false,'Early click could open an unstyled lesson');
    assert.equal(await page.locator('html[data-loading]').count(),1);
    resume();
    if(scenario!=='delayed success'){
      const retry=page.locator('#reader-start button');
      await retry.waitFor({state:'visible'});
      assert.match(await page.locator('#reader-start p').innerText(),/導讀版面尚未載入/);
      assert.equal(await writing.isVisible(),false);
      await retry.click();
    }
    await writing.click();
    assert.equal(attempts,scenario==='delayed success'?1:2);
    const unit=page.locator('.curation-essay-unit.is-current');
    await unit.waitFor({state:'visible'});
    const position=()=>unit.evaluate(async el=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const box=el.getBoundingClientRect();
      const x=box.x+box.width/2,y=box.y+box.height/2,root=el.getRootNode();
      return {key:el.dataset.unit,ink:getComputedStyle(el).backgroundColor,y,scrollY,
        visible:document.elementFromPoint(x,y)===root.host && el.contains(root.elementFromPoint(x,y))};
    });
    const first=await position();
    assert.equal(first.key,'a1');
    assert.equal(first.ink,'rgb(142, 234, 240)');
    assert(first.visible,'First heading is obscured');
    await page.waitForLoadState('load');
    assert.deepEqual(await position(),first,'First heading shifted after page load');
    assert.deepEqual(errors,[]);
    console.log(browser.browserType().name(),scenario,'passed');
  }finally{
    resume();
    await page.close();
  }
}
(async()=>{
  for(const engine of [chromium,webkit]){
    const browser=await engine.launch();
    try{
      for(const scenario of ['delayed success','immediate failure','delayed failure'])await check(browser,scenario);
    }finally{await browser.close()}
  }
})().catch(error=>{console.error(error);process.exitCode=1});
