#!/usr/bin/env node

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const url=process.env.CURATION_URL||'http://127.0.0.1:8789/paper3/2017-b2/?curation=1';
const output=path.resolve(__dirname,'../../tmp/2017-b2-stages1-5-journey');
fs.mkdirSync(output,{recursive:true});

async function expectStep(page,expected,total){assert.equal(await page.locator('#curation-step-count').innerText(),`${expected} / ${total}`);}
async function completeWritingInput(page){const plan=page.locator('[data-writing-plan]');if(await plan.count())await plan.fill('Verified evidence plan');const draft=page.locator('[data-writing-draft]');if(await draft.count())await draft.fill('Independent complete draft with verified facts and suitable tone.');const checks=page.locator('[data-writing-check]');for(let index=0;index<await checks.count();index++)await checks.nth(index).check();}

(async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
    await page.evaluate(()=>{localStorage.removeItem('edmund-paper3-2017-b2-curation');localStorage.removeItem('edmund-paper3-2017-b2-writing-v1');});
    await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});

    await expectStep(page,1,44);
    for(let expected=2;expected<=44;expected++){await page.locator('#curation-next').click();await expectStep(page,expected,44);}
    await page.locator('#curation-next').click();await expectStep(page,1,16);
    assert.equal(await page.locator('[data-stage-id="instruction"] .curation-stage-status').innerText(),'完成');

    for(let expected=2;expected<=16;expected++){await page.locator('#curation-next').click();await expectStep(page,expected,16);}
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('[data-stage-id="categorize"] .curation-stage-status').innerText(),'完成');

    await page.locator('[data-stage-id="podcast"]').click();await expectStep(page,1,20);
    await page.locator('#curation-next').click();await page.locator('#curation-next').click();
    await page.locator('#curation-audio-seek').evaluate(input=>{input.value='878.57';input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));});
    await expectStep(page,19,20);await page.locator('#curation-next').click();await expectStep(page,20,20);await page.locator('#curation-next').click();
    assert.equal(await page.locator('[data-stage-id="podcast"] .curation-stage-status').innerText(),'完成');

    await page.locator('[data-stage-id="data"]').click();await expectStep(page,1,231);
    for(let expected=2;expected<=231;expected++){await page.locator('#curation-next').click();await expectStep(page,expected,231);}
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('[data-stage-id="data"] .curation-stage-status').innerText(),'完成');

    await page.locator('[data-stage-id="writing"]').click();await page.locator('#curation-writing-dock').waitFor({state:'visible'});
    const stage5Total=await page.evaluate(()=>window.EDMUND_2017_B2_STAGE5.steps.length);assert.equal(stage5Total,151);
    assert.equal(await page.locator('#curation-writing-step-count').innerText(),`1 / ${stage5Total}`);
    for(let expected=2;expected<=stage5Total;expected++){await completeWritingInput(page);await page.locator('#curation-writing-next').click();assert.equal(await page.locator('#curation-writing-step-count').innerText(),`${expected} / ${stage5Total}`);}
    await page.locator('#curation-writing-next').click();
    assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),'完成');

    const main=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    const writing=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-writing-v1')).state);
    assert.deepEqual([main.completedIds.length,main.categoryCompletedIds.length,main.podcastCompletedIds.length,main.dataCompletedIds.length],[44,16,20,231]);
    assert.equal(main.stageComplete&&main.stage2Complete&&main.stage3Complete&&main.stage4Complete,true);
    assert.equal(writing.completedIds.length,stage5Total);
    assert.equal(writing.completedIds.at(-1),'2017-writing-stage-complete');
    assert.deepEqual(errors,[]);
    await page.screenshot({path:path.join(output,'stages1-5-complete.png'),fullPage:false});
    const summary={ok:true,url,samePage:true,reloadsAfterStart:0,stages:{stage1:44,stage2:16,stage3:20,stage4:231,stage5:stage5Total},finalId:writing.completedIds.at(-1),screenshot:path.join(output,'stages1-5-complete.png')};
    fs.writeFileSync(path.join(output,'test-summary.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
