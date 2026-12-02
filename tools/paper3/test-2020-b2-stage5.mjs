import assert from 'node:assert/strict';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);let playwright;
try{playwright=require('playwright');}catch{playwright=require(process.env.PLAYWRIGHT_MODULE||path.join(process.env.HOME,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));}
const baseUrl=process.env.CURATION_BASE_URL||'http://127.0.0.1:8768';
const browserName=process.env.CURATION_BROWSER||'chromium';
const browser=await playwright[browserName].launch({headless:true});
const context=await browser.newContext({viewport:{width:1680,height:1050},reducedMotion:'reduce'});
const page=await context.newPage();const errors=[];
page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});page.on('pageerror',error=>errors.push(error.stack||error.message));
try{
  await page.goto(`${baseUrl}/paper3/2020-b2/?curation=1`,{waitUntil:'networkidle'});
  await page.click('.curation-stage-item[data-stage="writing"]');
  await page.waitForFunction(()=>document.body.classList.contains('curation-stage5-active')&&window.EDMUND_2020_B2_STAGE5_DEBUG?.getState().active===true);
  const initial=await page.evaluate(()=>{
    const debug=window.EDMUND_2020_B2_STAGE5_DEBUG;
    const dock=document.querySelector('.curation-stage5-dock');
    return {
      steps:debug.steps.length,unresolvedEvidence:debug.unresolvedEvidence,models:document.querySelectorAll('.curation-stage5-model').length,
      podcastEvidence:debug.steps.filter(step=>step.type==='source'&&step.evidence?.kind==='podcast').map(step=>({id:step.evidence.id,stage4ReviewId:step.evidence.stage4ReviewId})),
      visibleModels:[...document.querySelectorAll('.curation-stage5-model')].filter(node=>getComputedStyle(node).display!=='none').length,
      units:document.querySelectorAll('.curation-stage5-unit').length,
      contentInk:Object.fromEntries(['A','B','C'].map(task=>[task,document.querySelectorAll(`.curation-stage5-model.task-${task} .curation-stage5-content.task-${task}`).length])),
      syntaxInk:Object.fromEntries(['A','B','C'].map(task=>[task,document.querySelectorAll(`.curation-stage5-model.task-${task} .curation-stage5-syntax`).length])),
      modelText:[...document.querySelectorAll('.curation-stage5-model-paper')].map(node=>node.innerText.replace(/\s+/g,' ').trim()),
      canonicalModelText:['A','B','C'].map(task=>window.EDMUND_2020_B2_STAGE5.tasks[task].canonicalText.replace(/\s+/g,' ').trim()),
      pedagogy:['A','B','C'].flatMap(task=>window.EDMUND_2020_B2_STAGE5.tasks[task].units.map(unit=>({id:unit.id,structure:unit.structure,formMeaning:unit.formMeaning,contextEffect:unit.contextEffect,formula:unit.formula,syntaxPhrases:unit.syntaxPhrases}))),
      dockText:dock.textContent,controlsTop:dock.querySelector('.curation-actions').getBoundingClientRect().bottom<=dock.querySelector('.curation-content').getBoundingClientRect().top,
      rejectionSpans:document.querySelectorAll('.curation-stage4-rejection.is-revealed').length,
      base:window.EDMUND_2020_B2_CURATION_DEBUG.getState(),stage4:window.EDMUND_2020_B2_STAGE4_DEBUG.getState()
    };
  });
  assert.deepEqual(initial.unresolvedEvidence,[],`unresolved evidence: ${JSON.stringify(initial.unresolvedEvidence)}`);assert.ok(initial.steps>40);assert.equal(initial.models,3);assert.equal(initial.visibleModels,3);assert.equal(initial.units,29);assert.equal(initial.controlsTop,true);assert.ok(initial.podcastEvidence.length>0);assert.equal(initial.podcastEvidence.every(item=>item.stage4ReviewId?.startsWith('2020-review-podcast-')),true,'every Stage 5 Podcast citation must link through its Stage 4 review step');
  for(const task of ['A','B','C']){assert.ok(initial.contentInk[task]>=8,`Task ${task} content ink`);assert.ok(initial.syntaxInk[task]>=8,`Task ${task} syntax ink`);}
  assert.match(initial.modelText[0],/Welcome, young explorers!/);assert.match(initial.modelText[1],/Report on the M\.A\.T\. Incident/);assert.match(initial.modelText[2],/Subject: Your request and an invitation/);
  assert.deepEqual(initial.modelText,initial.canonicalModelText,'rendered essays must preserve every canonical word');
  assert.equal(initial.pedagogy.length,29);assert.equal(new Set(initial.pedagogy.map(unit=>unit.formMeaning)).size,29);assert.equal(new Set(initial.pedagogy.map(unit=>unit.contextEffect)).size,29);
  for(const unit of initial.pedagogy){
    assert.equal(unit.formMeaning.includes('句子把「'),false,`${unit.id} must not use the rejected generic main-clause boilerplate`);
    assert.equal(unit.contextEffect.includes('配合本段的讀者、文類和語氣'),false,`${unit.id} must not use the rejected generic context boilerplate`);
    for(const phrase of unit.syntaxPhrases)assert.ok(unit.formMeaning.toLocaleLowerCase('en').includes(phrase.toLocaleLowerCase('en')),`${unit.id} must explain highlighted structure “${phrase}”`);
  }
  const c07=initial.pedagogy.find(unit=>unit.id==='C-07');assert.match(c07.formMeaning,/falls within.*25 April.*23–27 April/);assert.match(c07.formMeaning,/only.*不包括其他設施/);
  for(const forbidden of ['Planning notes','Your independent draft','Draft first','Accuracy & limits','精準度與限制','可遷移句型'])assert.equal(initial.dockText.includes(forbidden),false,forbidden);
  assert.equal(initial.rejectionSpans,27,'Stage 5 must display the complete Stage 4 Type 6 projection');
  assert.equal(initial.base.stageComplete,false);assert.equal(initial.base.stage2Complete,false);assert.equal(initial.base.stage3Complete,false);assert.equal(initial.stage4.complete,false);
  if(process.env.CURATION_SCREENSHOT)await page.screenshot({path:process.env.CURATION_SCREENSHOT,fullPage:false});
  if(process.env.CURATION_SCREENSHOT_C07){await page.evaluate(()=>window.EDMUND_2020_B2_STAGE5_DEBUG.goById('p5-c-07'));await page.screenshot({path:process.env.CURATION_SCREENSHOT_C07,fullPage:false});}
  if(process.env.CURATION_SCREENSHOT_DIR){
    for(const task of ['A','B','C']){
      await page.selectOption('#stage5-task',task);
      await page.locator(`#curation-stage5-model-${task}`).scrollIntoViewIfNeeded();
      await page.screenshot({path:path.join(process.env.CURATION_SCREENSHOT_DIR,`stage5-task-${task.toLowerCase()}.png`),fullPage:false});
    }
  }
  const sourceId=await page.evaluate(()=>window.EDMUND_2020_B2_STAGE5_DEBUG.steps.find(step=>step.type==='source').id);
  await page.evaluate(id=>window.EDMUND_2020_B2_STAGE5_DEBUG.goById(id),sourceId);
  await page.waitForFunction(()=>!document.querySelector('.curation-stage5-preview').hidden);
  assert.ok(await page.locator('.curation-stage5-preview-body').innerText());
  assert.ok(await page.locator('.curation-stage5-source-ink').count(),'source phrase must be visibly inked');
  const previewGeometry=await page.evaluate(()=>{const node=document.querySelector('.curation-stage5-preview');const before=node.getBoundingClientRect();node.style.width=`${Math.round(before.width+24)}px`;node.style.height=`${Math.round(before.height+16)}px`;const after=node.getBoundingClientRect();return {before:[before.width,before.height],after:[after.width,after.height],resize:getComputedStyle(node).resize};});
  assert.equal(previewGeometry.resize,'both');assert.ok(previewGeometry.after[0]>previewGeometry.before[0]);assert.ok(previewGeometry.after[1]>previewGeometry.before[1]);
  const sourceIds=await page.evaluate(()=>window.EDMUND_2020_B2_STAGE5_DEBUG.steps.filter(step=>step.type==='source').map(step=>step.id));
  assert.equal(sourceIds.length,48);
  for(const id of sourceIds){
    await page.evaluate(stepId=>window.EDMUND_2020_B2_STAGE5_DEBUG.goById(stepId),id);
    await page.waitForFunction(()=>!document.querySelector('.curation-stage5-preview').hidden);
    const sourceAudit=await page.evaluate(stepId=>({evidence:window.EDMUND_2020_B2_STAGE5_DEBUG.steps.find(step=>step.id===stepId).evidence,preview:document.querySelector('.curation-stage5-preview-body').innerText}),id);
    assert.ok(await page.locator('.curation-stage5-source-ink').count(),`${id} must ink its exact source phrase: ${JSON.stringify(sourceAudit)}`);
  }
  if(process.env.CURATION_SCREENSHOT_DIR){
    for(const [id,name] of [['p5-a-03-source-2','stage5-source-podcast.png'],['p5-b-06-source-1','stage5-source-visual.png']]){
      await page.evaluate(stepId=>window.EDMUND_2020_B2_STAGE5_DEBUG.goById(stepId),id);
      await page.screenshot({path:path.join(process.env.CURATION_SCREENSHOT_DIR,name),fullPage:false});
    }
  }
  await page.click('#stage5-help');assert.equal(await page.locator('.curation-stage5-help').getAttribute('open'),'');await page.locator('.curation-stage5-help button[value="cancel"]').click();
  await page.click('.curation-stage-item[data-stage="data"]');
  await page.waitForFunction(()=>document.body.classList.contains('curation-stage4-active')&&!document.body.classList.contains('curation-stage5-active'));
  assert.equal(await page.locator('.curation-stage5-dock').isHidden(),true);
  await page.click('.curation-stage-item[data-stage="podcast"]');
  await page.waitForFunction(()=>document.body.classList.contains('curation-podcast-active')&&!document.body.classList.contains('curation-stage4-active'));
  assert.deepEqual(errors,[]);
  console.log(`${browserName}: 2020 B2 Stage 5 passed — ${initial.steps} source/model/return steps, 29 full-model units, cumulative Stage 1–4 projection, no draft/checklist gate and exclusive 5→4→3 navigation.`);
}finally{await browser.close();}
