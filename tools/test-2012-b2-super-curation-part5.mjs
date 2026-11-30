import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const localRequire=createRequire(import.meta.url);
let chromium;
try{({chromium}=localRequire('playwright'));}catch(error){
  const fallback=process.env.CURATION_PLAYWRIGHT_ROOT;if(!fallback)throw error;
  ({chromium}=createRequire(path.join(fallback,'package.json'))('playwright'));
}

const baseUrl=process.env.CURATION_BASE_URL||'http://127.0.0.1:8774';
const outputDir=process.env.CURATION_OUTPUT_DIR||path.resolve(process.cwd(),'docs/paper3/screenshots/2012-b2-part5');
fs.mkdirSync(outputDir,{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:2520,height:1512},deviceScaleFactor:1,reducedMotion:'reduce'});
const page=await context.newPage();
const browserErrors=[];
const loadedUrls=[];
page.on('console',message=>{if(message.type()==='error')browserErrors.push(message.text());});
page.on('pageerror',error=>browserErrors.push(error.stack||error.message));
page.on('request',request=>{if(request.url().includes('super-curation'))loadedUrls.push(request.url());});
const state=()=>page.evaluate(()=>window.EDMUND_2012_B2_STAGE5_DEBUG.getState());
const go=async id=>{await page.evaluate(value=>window.EDMUND_2012_B2_STAGE5_DEBUG.goById(value),id);await page.waitForTimeout(80);};
const shot=async(name,id,spotlight=false)=>{
  if(id)await go(id);
  await page.evaluate(value=>window.EDMUND_2012_B2_STAGE5_DEBUG.setSpotlight(value),spotlight);
  await page.evaluate(()=>{
    const debug=window.EDMUND_2012_B2_STAGE5_DEBUG,state=debug.getState(),step=debug.steps[state.position];
    if(step.kind==='source')return;
    const task=step.kind==='complete'?'C':step.task;
    const target=(step.kind==='model'||step.kind==='return')
      ? document.querySelector(`[data-unit-id="${step.unitId||step.id}"]`)
      : task?document.querySelector(`.p5-workspace-${task}`):null;
    if(!target)return;const rect=target.getBoundingClientRect(),stage=document.querySelector('.p5-curation-stage'),top=stage.getBoundingClientRect().bottom+12,available=innerHeight-top-24;
    window.scrollTo({left:0,top:Math.max(0,window.scrollY+rect.top-(rect.height>available?top:(window.innerHeight-rect.height)/2)),behavior:'instant'});
  });
  await page.waitForTimeout(90);
  await page.screenshot({path:path.join(outputDir,name),animations:'disabled'});
};

try{
  await page.goto(`${baseUrl}/paper3/2012-b2/?curation=5&v=2012b2p5v20`,{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>localStorage.clear());
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.EDMUND_2012_B2_STAGE5_DEBUG?.getState().activeStage===5);
  for(const expected of [
    'super-curation-stage2.js?v=2012b2p2v19',
    'super-curation-stage3.js?v=2012b2p3v18',
    'super-curation-stage4.js?v=2012b2p5v20',
    'super-curation-stage5.js?v=2012b2p5v20',
    'super-curation.css?v=2012b2p5v19'
  ]) assert.ok(loadedUrls.some(url=>url.includes(expected)),`fresh cache chain did not request ${expected}`);
  assert.equal(await page.locator('#curation-step-id,#p2-step-id,#p3-step-id,#p4-step-id,#p5-step-id').count(),0,'no visible STEP ID elements remain in Stages 1–5');
  assert.equal((await page.locator('body').innerText()).includes('STEP ID'),false,'no STEP ID copy remains visible');

  // Stage 5 remains part of the same continuous reader: all Data File pages
  // stay above the six native writing pages and their model workspaces. A fresh
  // direct entry also projects Stages 1–4 in full without fabricating progress.
  assert.equal(await page.locator('.paper-page[data-kind="data"]:visible').count(),9,'Stage 5 must keep all nine Data File pages visible');
  assert.equal(await page.locator('.paper-page[data-kind="qab"]:visible').count(),6,'Stage 5 must keep all six native writing pages visible');
  assert.equal(await page.locator('[data-filter="all"]').getAttribute('aria-pressed'),'true','Stage 5 must force the continuous all-pages reader');
  const continuousOrder=await page.evaluate(()=>{
    const lastData=document.querySelector('#page-9'),firstWriting=document.querySelector('#page-10');
    return {
      dom:lastData.compareDocumentPosition(firstWriting)&Node.DOCUMENT_POSITION_FOLLOWING,
      vertical:lastData.offsetTop<firstWriting.offsetTop,
      workspaces:[...document.querySelectorAll('.p5-writing-workspace')].map(node=>({page:node.closest('.paper-page')?.id,afterLastData:node.closest('.paper-page')?.offsetTop>lastData.offsetTop}))
    };
  });
  assert.ok(continuousOrder.dom,'the first writing page must follow the last Data File page in the same reader');
  assert.ok(continuousOrder.vertical,'the writing area must render below the last Data File page');
  assert.deepEqual(continuousOrder.workspaces,[{page:'page-10',afterLastData:true},{page:'page-12',afterLastData:true},{page:'page-14',afterLastData:true}]);
  assert.equal(await page.locator('.curation-mark.is-revealed').count(),await page.locator('.curation-mark').count(),'fresh Stage 5 entry must project all Stage 1 marks');
  assert.equal(await page.locator('.p2-category-stamps:not([hidden])').count(),14,'fresh Stage 5 entry must project all Stage 2 stamps');
  const allPodcastNoteCount=await page.evaluate(()=>window.EDMUND_2012_B2_PODCAST.cues.filter(cue=>cue.note).length);
  assert.equal(await page.locator('.p3-generated-note').count(),allPodcastNoteCount,'fresh Stage 5 entry must project all Stage 3 generated notes');
  assert.equal(await page.locator('.p3-transcript-mark.is-revealed').count(),await page.locator('.p3-transcript-mark').count(),'fresh Stage 5 entry must project all Stage 3 transcript marks');
  assert.equal(await page.locator('[data-p4-unit-id].is-p4-revealed').count(),153,'fresh Stage 5 entry must project all Stage 4 evidence marks');
  const honestPriorState=await page.evaluate(()=>({
    p1:window.EDMUND_2012_B2_CURATION_DEBUG.getState().completedIds.length,
    p2:window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().categoryCompletedIds.length,
    p3:window.EDMUND_2012_B2_PODCAST_DEBUG.getState().podcastCompletedIds.length,
    p4:window.EDMUND_2012_B2_STAGE4_DEBUG.getState().dataCompletedIds.length
  }));
  assert.deepEqual(honestPriorState,{p1:0,p2:0,p3:0,p4:0},'cumulative visual projection must not fabricate completion in Stages 1–4');

  // Complete the prerequisite evidence through the implemented controllers;
  // Stage 5 itself still starts at its first untouched stable-ID step.
  await page.evaluate(()=>{
    const p1=window.EDMUND_2012_B2_CURATION_DEBUG,p2=window.EDMUND_2012_B2_CATEGORY_DEBUG;
    const p3=window.EDMUND_2012_B2_PODCAST_DEBUG,p4=window.EDMUND_2012_B2_STAGE4_DEBUG;
    p1.reset();for(let index=0;index<p1.steps.length;index+=1)p1.next();
    p2.reset();for(let index=0;index<p2.steps.length;index+=1)p2.next();
    p3.seek(p3.audio.segmentEnd);
    for(const step of p3.steps){p3.goById(step.id);p3.next();}
    p4.reset();
    for(let index=0;index<p4.steps.length;index+=1)p4.next();
    window.EDMUND_2012_B2_STAGE5_DEBUG.enter();
  });
  await page.waitForTimeout(100);

  const manifest=await page.evaluate(()=>{
    const d=window.EDMUND_2012_B2_STAGE5_DEBUG;
    return {version:d.version,architecture:d.architecture,briefs:d.taskBriefs,units:d.modelUnits,steps:d.steps,audit:d.sourceAudit,state:d.getState()};
  });
  assert.equal(manifest.version,'2012-b2-part5-v1');
  assert.equal(manifest.architecture,'2012-stage5-draft-first-stable-id-source-tracing');
  assert.equal(manifest.steps.length,147);
  assert.equal(manifest.units.length,38);
  assert.equal(new Set(manifest.steps.map(step=>step.id)).size,147);
  assert.equal(new Set(manifest.units.map(unit=>unit.id)).size,38);
  assert.deepEqual(manifest.audit,[],'every Stage 5 source reference resolves');
  assert.deepEqual(Object.fromEntries('ABC'.split('').map(task=>[task,manifest.units.filter(unit=>unit.task===task).length])),{A:9,B:15,C:14});
  assert.deepEqual(Object.fromEntries('ABC'.split('').map(task=>[task,manifest.units.filter(unit=>unit.task===task).flatMap(unit=>unit.sources).length])),{A:12,B:17,C:16});
  assert.equal(await page.locator('.p5-model:visible').count(),0,'all canonical models start hidden');
  assert.deepEqual(await page.locator('.p5-bank-group [data-count]').allTextContents(),['14 項','18 項','20 項']);
  assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').last().isDisabled(),false);
  await shot('01-first-stage5-step.png',manifest.steps[0].id,false);

  // Own draft and planning restore exactly; they never reveal or overwrite models.
  await go('2012-writing-a-plan');
  await page.locator('.p5-workspace-A .p5-plan-panel textarea').fill('A plan with evidence IDs');
  await page.locator('[id="2012-b2-10-response"]').fill('My independent Task A draft.');
  await page.locator('.p5-workspace-A .p5-check-panel summary').click();
  await page.locator('.p5-workspace-A .p5-check-panel input').first().check();
  await page.waitForTimeout(320);
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.EDMUND_2012_B2_STAGE5_DEBUG);
  assert.equal(await page.locator('.p5-workspace-A .p5-plan-panel textarea').inputValue(),'A plan with evidence IDs');
  assert.equal(await page.locator('[id="2012-b2-10-response"]').inputValue(),'My independent Task A draft.');
  assert.equal(await page.locator('.p5-workspace-A .p5-check-panel input').first().isChecked(),true);
  assert.equal((await state()).stepId,'2012-writing-a-plan');
  await shot('02-task-a-planning-and-draft.png','2012-writing-a-draft',false);

  // Empty-draft early reveal is an explicit warning, with both safe return and
  // informed-access paths. Task B is intentionally left blank for this test.
  await go('2012-writing-b-model-gate');
  assert.equal(await page.locator('.p5-model-B:visible').count(),0,'the model remains hidden before its curation gate');
  await page.evaluate(()=>window.EDMUND_2012_B2_STAGE5_DEBUG.next());
  assert.equal(await page.locator('#p5-early-warning').getAttribute('open'),'');
  await page.screenshot({path:path.join(outputDir,'03-early-model-warning.png'),animations:'disabled'});
  await page.locator('#p5-early-warning button[value="draft"]').click();
  await page.waitForFunction(()=>window.EDMUND_2012_B2_STAGE5_DEBUG.getState().stepId==='2012-writing-b-draft');
  assert.equal((await state()).stepId,'2012-writing-b-draft');
  await go('2012-writing-b-model-gate');
  await page.evaluate(()=>window.EDMUND_2012_B2_STAGE5_DEBUG.next());
  await page.locator('#p5-early-warning button[value="reveal"]').click();
  await page.waitForFunction(()=>window.EDMUND_2012_B2_STAGE5_DEBUG.getState().stepId==='2012-writing-b-model-eye-heading');
  assert.equal((await state()).stepId,'2012-writing-b-model-eye-heading');
  assert.equal(await page.locator('.p5-model-B:visible').count(),1);
  assert.equal(await page.locator('.p5-model-B .p5-model-unit:visible').count(),15,'the complete Task B model is visible from curation step 1');
  assert.equal(await page.locator('.p5-model-B .p5-model-unit.is-curated').count(),1,'only the first Task B unit is curated initially');

  await go('2012-writing-c-plan');
  await page.locator('.p5-workspace-C [data-submit-task="C"]').click();
  assert.match(await page.locator('.p5-workspace-C .p5-draft-status small').innerText(),/空白/);

  // All three independent task workspaces survive task switching and reload,
  // including line breaks across the seven native Question-Answer Book fields.
  const draftTexts={};
  for(const task of 'ABC'){
    draftTexts[task]=manifest.briefs[task].draftFieldIds.map((id,index)=>`${task}-${index+1} line one\n${task}-${index+1} line two`);
    await go(`2012-writing-${task.toLowerCase()}-plan`);
    await page.locator(`.p5-workspace-${task} .p5-plan-panel textarea`).fill(`${task}_PLAN_SENTINEL`);
    for(let index=0;index<manifest.briefs[task].draftFieldIds.length;index+=1){
      await page.locator(`[id="${manifest.briefs[task].draftFieldIds[index]}"]`).fill(draftTexts[task][index]);
    }
  }
  await go('2012-writing-a-plan');await go('2012-writing-b-plan');await go('2012-writing-c-plan');
  await page.waitForTimeout(320);
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.EDMUND_2012_B2_STAGE5_DEBUG);
  for(const task of 'ABC'){
    assert.equal(await page.locator(`.p5-workspace-${task} .p5-plan-panel textarea`).inputValue(),`${task}_PLAN_SENTINEL`);
    for(let index=0;index<manifest.briefs[task].draftFieldIds.length;index+=1){
      assert.equal(await page.locator(`[id="${manifest.briefs[task].draftFieldIds[index]}"]`).inputValue(),draftTexts[task][index]);
    }
  }

  // Storage failure is visible and does not clear the in-memory learner text.
  await go('2012-writing-a-plan');
  await page.evaluate(()=>{window.__p5OriginalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('test quota','QuotaExceededError');};});
  await page.locator('.p5-workspace-A .p5-plan-panel textarea').fill('A_PLAN_DURING_STORAGE_FAILURE');
  await page.waitForTimeout(320);
  assert.match(await page.locator('#p5-save-status').innerText(),/未能儲存/);
  assert.equal(await page.locator('.p5-workspace-A .p5-plan-panel textarea').inputValue(),'A_PLAN_DURING_STORAGE_FAILURE');
  await page.evaluate(()=>{Storage.prototype.setItem=window.__p5OriginalSetItem;delete window.__p5OriginalSetItem;});
  await page.locator('.p5-workspace-A .p5-plan-panel textarea').fill('A_PLAN_SENTINEL');
  await page.waitForTimeout(320);

  // Submission is exercised with a local route interception only. Each task
  // sends exactly its own QAB fields, retaining line breaks and excluding
  // planning notes, model text and hidden evidence metadata.
  const submitted=[];
  await page.route('**/writing-submission-proxy?submissionId=*',async route=>{
    submitted.push({url:route.request().url(),payload:route.request().postDataJSON()});
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,id:`test-${submitted.length}`})});
  });
  await page.evaluate(()=>{
    const current=window.EdmundSystemNav||{};
    window.EdmundSystemNav={...current,getStudentSession:()=>({token:'stage5-local-test-token'})};
  });
  const stableUrl=page.url();
  for(const task of 'ABC'){
    await go(`2012-writing-${task.toLowerCase()}-plan`);
    await page.locator(`.p5-workspace-${task} [data-submit-task="${task}"]`).click();
    await page.waitForFunction(value=>document.querySelector(`.p5-workspace-${value} .p5-draft-status small`)?.textContent.includes('已提交'),task);
  }
  assert.equal(submitted.length,3);
  for(let index=0;index<3;index+=1){
    const task='ABC'[index],payload=submitted[index].payload;
    assert.equal(payload.answer,draftTexts[task].join('\n').trim());
    assert.equal(payload.topic,`2012 Paper 3 B2 Task ${manifest.briefs[task].taskNumber} · ${manifest.briefs[task].genre}`);
    assert.equal(payload.topicResource.id,`fill:paper3-2012-b2-task-${manifest.briefs[task].taskNumber}`);
    assert.equal(payload.topicResource.sectionKey,'dse-paper3');
    assert.equal(payload.answer.includes(`${task}_PLAN_SENTINEL`),false);
    assert.equal(manifest.units.some(unit=>payload.answer.includes(unit.text)),false);
  }
  assert.equal(page.url(),stableUrl,'direct submission does not navigate away from Super Curation');
  await shot('15-task-b-planning.png','2012-writing-b-plan',false);
  await shot('16-task-c-planning.png','2012-writing-c-plan',false);
  await go('2012-writing-a-checklist');
  await page.locator('.p5-workspace-A .p5-check-panel').evaluate(node=>{node.open=true;});
  await shot('17-task-a-content-checklist.png',null,false);
  await go('2012-writing-c-checklist');
  await page.locator('.p5-workspace-C .p5-check-panel').evaluate(node=>{node.open=true;});
  await shot('18-task-c-genre-tone-checklist.png',null,false);
  await shot('19-submission-transfer.png','2012-writing-c-plan',false);
  await page.unroute('**/writing-submission-proxy?submissionId=*');

  // Each complete model is visible from its first curation step. Teaching
  // marks and evidence-use state still progress by unit and rewind cleanly.
  await go('2012-writing-a-model-survey-purpose');
  assert.equal(await page.locator('.p5-model-A .p5-model-unit:visible').count(),9);
  assert.equal(await page.locator('.p5-model-A .p5-model-unit.is-curated').count(),1);
  await go('2012-writing-c-model-title');
  assert.equal(await page.locator('.p5-model-C .p5-model-unit:visible').count(),14);
  assert.equal(await page.locator('.p5-model-C .p5-model-unit.is-curated').count(),1);
  await go('2012-writing-a-model-survey-purpose');
  await go('2012-writing-a-model-time-example-return-3-data-2012-evidence-p7-newsletter-business-loses-custom');
  assert.equal(await page.locator('.p5-model-A .p5-model-unit:visible').count(),9);
  assert.ok(await page.locator('.p5-model-A .p5-model-unit.is-curated').count()>1);
  assert.ok(await page.locator('.p5-bank-A li.is-used').count()>0);
  await go('2012-writing-a-model-survey-purpose');
  assert.equal(await page.locator('.p5-model-A .p5-model-unit:visible').count(),9);
  assert.equal(await page.locator('.p5-model-A .p5-model-unit.is-curated').count(),1);
  assert.equal(await page.locator('.p5-bank-A li.is-used').count(),0);

  // Every source step opens the exact source preview and every return closes it
  // while restoring the owning model sentence.
  const sourceSteps=manifest.steps.filter(step=>step.kind==='source');
  const returnSteps=manifest.steps.filter(step=>step.kind==='return');
  assert.equal(sourceSteps.length,45);assert.equal(returnSteps.length,45);
  for(const step of sourceSteps){
    await go(step.id);
    assert.equal(await page.locator('.p5-source-preview').isVisible(),true,step.id);
    assert.equal(await page.locator('.p5-source-preview').getAttribute('data-source-id'),step.source.id,step.id);
    assert.ok((await page.locator('.p5-source-preview-body').innerText()).trim().length>0,step.id);
  }
  for(const step of returnSteps){
    await go(step.id);
    assert.equal(await page.locator('.p5-source-preview').isVisible(),false,step.id);
    assert.equal(await page.locator(`[data-unit-id="${step.unitId}"]`).isVisible(),true,step.id);
  }

  // Representative teaching and source-return captures for all three tasks.
  await shot('04-task-a-sentence-analysis.png','2012-writing-a-model-noise-call',false);
  await shot('05-task-a-source-preview.png','2012-writing-a-model-noise-call-source-1-data-2012-evidence-p7-newsletter-busy-road-call',false);
  await shot('06-task-b-sentence-analysis.png','2012-writing-b-model-arms-percentages',false);
  await shot('07-task-b-source-preview.png','2012-writing-b-model-arms-percentages-source-1-data-2012-evidence-p6-research-listening-agreeing-43',false);
  await shot('08-task-c-sentence-analysis.png','2012-writing-c-model-school-forms',false);
  await shot('09-task-c-podcast-source.png','2012-writing-c-model-school-forms-source-1-podcast-p3-cue-school-two-difficulties',false);
  await shot('10-source-return.png','2012-writing-c-model-school-forms-return-2-podcast-p3-cue-school-written-skills',false);

  // Evidence-bank revisit is non-destructive and never changes the Stage 5 step.
  await go('2012-writing-c-model-friends-help');
  const beforeRevisit=(await state()).stepId;
  await page.locator('.p5-bank-C .p5-bank-revisit').first().click();
  assert.equal((await state()).stepId,beforeRevisit);
  assert.equal(await page.locator('.p5-source-preview').isVisible(),true);
  await page.screenshot({path:path.join(outputDir,'11-evidence-bank-revisit.png'),animations:'disabled'});
  await page.locator('.p5-source-preview header button').click();

  // Spotlight and non-spotlight preserve the same active model sentence.
  await shot('12-spotlight-view.png','2012-writing-b-model-standing-hands-hips',true);
  assert.ok(await page.locator('.p5-curation-mask:visible').count()>0);
  await shot('13-non-spotlight-view.png','2012-writing-b-model-standing-hands-hips',false);
  assert.equal(await page.locator('.p5-curation-mask:visible').count(),0);
  assert.equal(await page.locator('.p5-model-unit.is-current:visible').count(),1);

  // Spotlight is one shared display preference, matching the single setting
  // used across the 2025 reference chapters. Disabling it in any stage updates
  // every mounted controller and survives direct reloads into Stages 1–5.
  const sharedSpotlightState=await page.evaluate(()=>({
    persisted:JSON.parse(localStorage.getItem(window.EDMUND_2012_B2_CURATION.storageKey)).state.spotlight,
    p1:window.EDMUND_2012_B2_CURATION_DEBUG.getState().spotlight,
    p2:window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().categorySpotlight,
    p3:window.EDMUND_2012_B2_PODCAST_DEBUG.getState().podcastSpotlight,
    p4:window.EDMUND_2012_B2_STAGE4_DEBUG.getState().dataSpotlight,
    p5:window.EDMUND_2012_B2_STAGE5_DEBUG.getState().writingSpotlight
  }));
  assert.deepEqual(sharedSpotlightState,{persisted:false,p1:false,p2:false,p3:false,p4:false,p5:false});
  const spotlightControls={1:'#curation-spotlight',2:'#p2-spotlight',3:'#p3-spotlight',4:'#p4-spotlight',5:'#p5-spotlight'};
  for(const [stage,selector] of Object.entries(spotlightControls)){
    await page.goto(`${baseUrl}/paper3/2012-b2/?curation=${stage}&v=2012b2p5v20`,{waitUntil:'domcontentloaded'});
    await page.locator(selector).waitFor({state:'visible'});
    assert.equal(await page.locator(selector).isChecked(),false,`Stage ${stage} must restore the shared spotlight-off preference`);
  }
  await page.evaluate(()=>window.EDMUND_2012_B2_PODCAST_DEBUG.setSpotlight(true));
  assert.deepEqual(await page.evaluate(()=>({
    p1:window.EDMUND_2012_B2_CURATION_DEBUG.getState().spotlight,
    p2:window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().categorySpotlight,
    p3:window.EDMUND_2012_B2_PODCAST_DEBUG.getState().podcastSpotlight,
    p4:window.EDMUND_2012_B2_STAGE4_DEBUG.getState().dataSpotlight,
    p5:window.EDMUND_2012_B2_STAGE5_DEBUG.getState().writingSpotlight
  })),{p1:true,p2:true,p3:true,p4:true,p5:true},'re-enabling spotlight in one stage must update all stages');
  await page.evaluate(()=>window.EDMUND_2012_B2_STAGE5_DEBUG.setSpotlight(false));

  // Keyboard navigation and Chinese display preference remain accessible.
  const keyboardStart=(await state()).position;
  await page.evaluate(()=>document.activeElement?.blur());await page.keyboard.press('ArrowRight');
  assert.equal((await state()).position,keyboardStart+1);await page.keyboard.press('ArrowLeft');
  assert.equal((await state()).position,keyboardStart);
  await page.locator('#p5-chinese').uncheck();assert.equal(await page.locator('#toggle-zh').isChecked(),false);
  await page.locator('#p5-chinese').check();assert.equal(await page.locator('#toggle-zh').isChecked(),true);

  // Full forward/reverse traversal, reload at middle/final, and duplicate-free
  // evidence-use state. Early reveal is accepted through the debug hook only
  // after its warning path has already been browser-tested above.
  await page.evaluate(()=>{window.EDMUND_2012_B2_STAGE5_DEBUG.reset();for(const task of 'ABC')window.EDMUND_2012_B2_STAGE5_DEBUG.acceptEarlyReveal(task);});
  const started=Date.now();
  await page.evaluate(total=>{for(let i=0;i<total;i++)window.EDMUND_2012_B2_STAGE5_DEBUG.next();},manifest.steps.length);
  const forwardMs=Date.now()-started;
  let finalState=await state();
  assert.equal(finalState.writingCompletedIds.length,147);
  assert.equal(new Set(finalState.writingCompletedIds).size,147);
  assert.equal(finalState.writingStageComplete,true);
  await shot('14-final-stage5-step.png','2012-writing-stage5-complete',false);
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.EDMUND_2012_B2_STAGE5_DEBUG);
  finalState=await state();assert.equal(finalState.stepId,'2012-writing-stage5-complete');assert.equal(finalState.writingStageComplete,true);
  const reverseStarted=Date.now();
  await page.evaluate(total=>{for(let i=1;i<total;i++)window.EDMUND_2012_B2_STAGE5_DEBUG.prev();},manifest.steps.length);
  const reverseMs=Date.now()-reverseStarted;
  assert.equal((await state()).stepId,manifest.steps[0].id);
  assert.equal(await page.locator('.p5-model:visible').count(),0);
  assert.equal(await page.locator('.p5-bank-group li.is-used').count(),0);
  await go('2012-writing-stage5-complete');
  assert.equal(await page.locator('.p5-model-C .p5-model-unit:visible').count(),14);
  assert.equal(await page.locator('.p5-model-C .p5-model-unit.is-curated').count(),14);

  assert.deepEqual(browserErrors,[],`browser console/page errors: ${browserErrors.join('\n')}`);
  console.log(JSON.stringify({ok:true,steps:147,modelUnits:38,sourceVisits:45,returns:45,models:{A:9,B:15,C:14},sourceRefs:{A:12,B:17,C:16},forwardMs,reverseMs,screenshots:fs.readdirSync(outputDir).sort()},null,2));
}finally{await browser.close();}
