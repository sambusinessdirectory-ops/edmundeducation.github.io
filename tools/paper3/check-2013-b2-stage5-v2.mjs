import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const baseUrl = process.argv[2] || 'http://127.0.0.1:4174';
const outputDir = process.argv[3] || path.resolve('outputs/2013-b2-stage5-v2');
fs.mkdirSync(outputDir, {recursive:true});
for (const name of fs.readdirSync(outputDir)) if (name.endsWith('.png')) fs.rmSync(path.join(outputDir, name));

const browser = await chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:1800,height:1100},deviceScaleFactor:1});
const page = await context.newPage();
const errors = [];
const checks = [];
page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
const pass = name => checks.push(name);
const url = `${baseUrl}/paper3/2013-b2/?curation=1&stage=5`;
const shot = async name => {
  await page.waitForTimeout(180);
  await page.screenshot({path:path.join(outputDir,`${name}.png`),animations:'disabled'});
};
const waitReady = () => page.waitForFunction(() => window.__EDMUND_2013_STAGE5__?.steps?.length > 0);
const go = async id => {
  await page.evaluate(stepId => window.__EDMUND_2013_STAGE5__.goById(stepId), id);
  await page.waitForFunction(stepId => window.__EDMUND_2013_STAGE5__.getState().stepId === stepId, id);
};

await page.goto(url,{waitUntil:'networkidle'});
await page.evaluate(() => localStorage.clear());
await page.reload({waitUntil:'networkidle'});
await waitReady();

// Direct stage selection must materialise cumulative prerequisite progress.
// Verify the production rail clicks in order, without using any intermediate
// Next buttons, and prove the same state survives reload.
const transitionContext=await browser.newContext({viewport:{width:1800,height:1100},deviceScaleFactor:1});
const transitionPage=await transitionContext.newPage();
await transitionPage.goto(`${baseUrl}/paper3/2013-b2/?curation=1&stage=1`,{waitUntil:'networkidle'});
await transitionPage.waitForFunction(()=>window.__EDMUND_2013_SUPER_CURATION__?.dataSteps?.length===207);
const baseRailCounts=()=>transitionPage.locator('#curation-stage [data-stage-id] .curation-stage-count').allTextContents();
assert.deepEqual((await baseRailCounts()).slice(0,4),['1/52','0/14','0/185','0/207']);

await transitionPage.locator('[data-stage-id="categorization"]').click();
let transitionState=await transitionPage.evaluate(()=>window.__EDMUND_2013_SUPER_CURATION__.getState());
assert.equal(transitionState.completed.length,52);
assert.equal(transitionState.stageComplete,true);
assert.deepEqual((await baseRailCounts()).slice(0,4),['52/52','1/14','0/185','0/207']);

await transitionPage.locator('[data-stage-id="podcast"]').click();
transitionState=await transitionPage.evaluate(()=>window.__EDMUND_2013_SUPER_CURATION__.getState());
assert.equal(transitionState.completed.length,52);
assert.equal(transitionState.categoryCompleted.length,14);
assert.equal(transitionState.categoryStageComplete,true);
assert.deepEqual((await baseRailCounts()).slice(0,4),['52/52','14/14','1/185','0/207']);

await transitionPage.locator('[data-stage-id="data-file"]').click();
transitionState=await transitionPage.evaluate(()=>window.__EDMUND_2013_SUPER_CURATION__.getState());
assert.equal(transitionState.podcastCompleted.length,185);
assert.equal(transitionState.podcastStageComplete,true);
const transitionCueCount=await transitionPage.evaluate(()=>window.EDMUND_2013_B2_PODCAST.cues.length);
assert.equal(transitionState.heardCueIds.length,transitionCueCount);
assert.equal(transitionState.generatedCueIds.length,transitionCueCount);
assert.deepEqual((await baseRailCounts()).slice(0,4),['52/52','14/14','185/185','1/207']);

await transitionPage.locator('[data-stage-id="writing"]').click();
await transitionPage.waitForFunction(()=>window.__EDMUND_2013_STAGE5__&&document.body.classList.contains('curation-stage5-active'));
transitionState=await transitionPage.evaluate(()=>window.__EDMUND_2013_SUPER_CURATION__.getState());
assert.equal(transitionState.dataCompleted.length,1);
assert.equal(transitionState.reachedEvidenceIds.length,1);
assert.equal(transitionState.dataStageComplete,false);
assert.deepEqual((await transitionPage.locator('.p5-curation-stage [data-p5-stage-id] .curation-stage-count').allTextContents()).slice(0,4),['52/52','14/14','185/185','1/207']);
await transitionPage.reload({waitUntil:'networkidle'});
await transitionPage.waitForFunction(()=>window.__EDMUND_2013_STAGE5__&&document.body.classList.contains('curation-stage5-active'));
assert.deepEqual((await transitionPage.locator('.p5-curation-stage [data-p5-stage-id] .curation-stage-count').allTextContents()).slice(0,4),['52/52','14/14','185/185','1/207']);
await transitionContext.close();
pass('direct-stage-clicks-backfill-and-reload-exact-prerequisite-counts');

// Migrate the exact 20261130g generated 52-record prefix back to the genuine
// first Stage 4 unit. This must not affect any state that progressed beyond or
// differs from that obsolete auto-fill signature.
const legacyBackfillSeed=await page.evaluate(()=>{
  const state=window.__EDMUND_2013_SUPER_CURATION__.getState();
  const authored=window.EDMUND_2013_B2_DATA_FILE.steps;
  const legacy=authored.slice(0,52);
  state.dataCompleted=legacy.map(item=>item.id);
  state.reachedEvidenceIds=legacy.map(item=>item.id);
  state.evidenceBankIds=legacy.filter(item=>item.bank).map(item=>item.id);
  state.dataCurrentStepId=legacy.at(-1).id;
  state.dataPosition=51;
  state.dataStageComplete=false;
  delete state.writingState;
  return {version:'2013-b2-stage4-v3-v4-source-rebuilt',activeSlot:'1',slots:{'1':state}};
});
const legacyBackfillContext=await browser.newContext({viewport:{width:1800,height:1100},deviceScaleFactor:1});
await legacyBackfillContext.addInitScript(seed=>localStorage.setItem('edmund-paper3-2013-b2-super-curation-stage1-v1',JSON.stringify(seed)),legacyBackfillSeed);
const legacyBackfillPage=await legacyBackfillContext.newPage();
await legacyBackfillPage.goto(url,{waitUntil:'networkidle'});
await legacyBackfillPage.waitForFunction(()=>window.__EDMUND_2013_STAGE5__?.steps?.length===180);
const migratedLegacyBackfill=await legacyBackfillPage.evaluate(()=>{
  const runtime=window.__EDMUND_2013_SUPER_CURATION__;
  const state=runtime.getState();
  return {dataCompleted:state.dataCompleted,reachedEvidenceIds:state.reachedEvidenceIds,evidenceBankIds:state.evidenceBankIds,current:state.dataCurrentStepId,first:runtime.dataSteps[0].id};
});
assert.deepEqual(migratedLegacyBackfill.dataCompleted,[migratedLegacyBackfill.first]);
assert.deepEqual(migratedLegacyBackfill.reachedEvidenceIds,[migratedLegacyBackfill.first]);
assert.deepEqual(migratedLegacyBackfill.evidenceBankIds,[]);
assert.equal(migratedLegacyBackfill.current,migratedLegacyBackfill.first);
assert.equal(await legacyBackfillPage.locator('.p5-curation-stage [data-p5-stage-id="data-file"] .curation-stage-count').textContent(),'1/207');
await legacyBackfillContext.close();
pass('legacy-generated-52-record-prefix-migrates-to-first-stage4-step');

const inventory = await page.evaluate(() => {
  const runtime = window.__EDMUND_2013_STAGE5__;
  return {
    version:runtime.version,
    architecture:runtime.architecture,
    steps:runtime.steps.map(({id,kind,task,index,unitId,source})=>({id,kind,task,index,unitId,sourceId:source?.id,exact:source?.exactPhrase})),
    units:runtime.modelUnits,
    ledger:runtime.contentLedger,
    sourceAudit:runtime.sourceAudit
  };
});
assert.equal(inventory.version,'2013-b2-stage5-v2');
assert.equal(inventory.architecture,'2013-stage5-full-essay-stable-id-source-tracing');
assert.equal(inventory.steps.length,180);
assert.equal(new Set(inventory.steps.map(step=>step.id)).size,180);
assert.equal(inventory.units.length,39);
assert.deepEqual(Object.fromEntries('ABC'.split('').map(task=>[task,inventory.units.filter(unit=>unit.task===task).length])),{A:11,B:13,C:15});
assert.equal(inventory.steps.filter(step=>step.kind==='source').length,67);
assert.equal(inventory.steps.filter(step=>step.kind==='return').length,67);
assert.equal(inventory.ledger.length,67);
assert.deepEqual(inventory.sourceAudit,[]);
pass('stable-180-step-source-derived-sequence');

const highlightAndPedagogyAudit=await page.evaluate(()=>{
  const canonical=value=>String(value).replace(/[’‘]/g,"'").toLocaleLowerCase();
  const failures=[];
  for(const unit of window.__EDMUND_2013_STAGE5__.modelUnits){
    const node=document.querySelector(`[data-unit-id="${CSS.escape(unit.id)}"]`);
    for(const [kind,phrases] of [['keyword',unit.keywords],['structure',unit.structurePhrases]]){
      for(const phrase of phrases){
        const fragments=[...node.querySelectorAll(`[data-highlight-phrase="${CSS.escape(phrase)}"]`)].filter(mark=>mark.classList.contains(kind==='keyword'?'p5-model-keyword':'p5-model-structure'));
        if(canonical(fragments.map(mark=>mark.textContent).join(''))!==canonical(phrase))failures.push({id:unit.id,kind,phrase,fragments:fragments.map(mark=>mark.textContent)});
      }
    }
    const fields=[unit.guide.communicativePurpose,unit.guide.languageFeature,unit.analysis.originalNote,unit.analysis.formMeaning,unit.analysis.pedagogicalMove,unit.analysis.contextEffect,unit.analysis.transfer,unit.analysis.limits];
    if(fields.some(value=>!String(value||'').trim()))failures.push({id:unit.id,kind:'pedagogy'});
  }
  return failures;
});
assert.deepEqual(highlightAndPedagogyAudit,[]);
pass('all-39-units-exact-highlights-and-six-angle-pedagogy');

const forbidden = await page.evaluate(() => ({
  workspaces:document.querySelectorAll('.p5-writing-workspace').length,
  plans:document.querySelectorAll('.p5-plan-panel').length,
  comparisons:document.querySelectorAll('.p5-compare-panel').length,
  checklists:document.querySelectorAll('.p5-check-panel').length,
  submissions:document.querySelectorAll('.p5-submission-panel').length,
  warnings:document.querySelectorAll('#p5-early-warning').length,
  text:document.body.innerText
}));
assert.deepEqual({...forbidden,text:undefined},{workspaces:0,plans:0,comparisons:0,checklists:0,submissions:0,warnings:0,text:undefined});
for (const phrase of ['Planning notes / 構思與證據','與 benchmark 比較／修訂筆記','專屬校對清單','安全轉交／提交']) assert.equal(forbidden.text.includes(phrase),false);
await page.evaluate(() => {
  const legacy=document.createElement('section');
  legacy.className='p5-writing-workspace';
  legacy.innerHTML='<details class="p5-plan-panel"><summary>Planning notes / 構思與證據</summary></details><details class="p5-compare-panel"><summary>與 benchmark 比較／修訂筆記</summary></details><details class="p5-check-panel"><summary>Task A 專屬校對清單 0/19</summary></details><details class="p5-submission-panel"><summary>安全轉交／提交</summary></details>';
  document.body.append(legacy);
  window.dispatchEvent(new Event('pageshow'));
});
assert.equal(await page.locator('.p5-writing-workspace,.p5-plan-panel,.p5-compare-panel,.p5-check-panel,.p5-submission-panel').count(),0,'BFCache restoration must remove any rejected legacy workspace');
pass('rejected-ui-absent');

const first = inventory.steps[0];
assert.equal(first.id,'2013-writing-a-full-essay');
await go(first.id);
const firstView = await page.evaluate(() => ({
  taskAHidden:document.querySelector('.p5-model-A').hidden,
  taskBHidden:document.querySelector('.p5-model-B').hidden,
  taskCHidden:document.querySelector('.p5-model-C').hidden,
  units:document.querySelectorAll('.p5-model-A .p5-model-unit').length,
  visibleUnits:[...document.querySelectorAll('.p5-model-A .p5-model-unit')].filter(node=>getComputedStyle(node).display!=='none').length,
  curated:document.querySelectorAll('.p5-model-A .p5-model-unit.is-curated').length,
  current:document.querySelectorAll('.p5-model-A .p5-model-unit.is-current').length,
  paperPagesVisible:[...document.querySelectorAll('#reader>.paper-page')].filter(node=>getComputedStyle(node).display!=='none').length
}));
assert.deepEqual(firstView,{taskAHidden:false,taskBHidden:true,taskCHidden:true,units:11,visibleUnits:11,curated:0,current:0,paperPagesVisible:0});
await shot('01-first-full-essay');
pass('task-a-full-essay-visible-from-first-step');

const firstAUnit = inventory.steps.find(step=>step.kind==='model'&&step.task==='A');
await go(firstAUnit.id);
assert.deepEqual(await page.evaluate(() => ({
  visible:[...document.querySelectorAll('.p5-model-A .p5-model-unit')].filter(node=>getComputedStyle(node).display!=='none').length,
  curated:document.querySelectorAll('.p5-model-A .p5-model-unit.is-curated').length,
  current:document.querySelectorAll('.p5-model-A .p5-model-unit.is-current').length
})),{visible:11,curated:1,current:1});
const futureText = inventory.units.find(unit=>unit.task==='A'&&unit.id!==firstAUnit.id).text;
assert.equal(await page.getByText(futureText,{exact:true}).count(),1);
pass('future-essay-text-visible-without-future-annotations');

const middleC = inventory.steps.find(step=>step.kind==='model'&&step.id==='2013-writing-c-model-sauri-webpage');
assert.ok(middleC);
await go(middleC.id);
assert.equal(await page.locator('.p5-model-C .p5-model-unit').count(),15);
assert.equal(await page.locator('.p5-model-C .p5-model-unit:not([hidden])').count(),15);
assert.equal(await page.locator('.p5-model-C .p5-model-unit.is-current').count(),1);
await shot('02-representative-middle');
pass('task-c-full-essay-visible-at-middle-step');

const sourceStep = inventory.steps.find(step=>step.kind==='source'&&step.task==='B');
assert.ok(sourceStep);
await go(sourceStep.id);
await page.waitForFunction(id => {
  const preview=document.querySelector('.p5-source-preview');
  return !preview.hidden&&preview.dataset.sourceId===id;
},sourceStep.sourceId);
assert.equal(await page.locator('.p5-source-preview .p5-original-used').count()>0,true);
assert.equal((await page.locator('.p5-transform-card').innerText()).includes(sourceStep.exact),true);
assert.equal(await page.locator('.p5-model-B .p5-model-unit').count(),13);
await shot('03-source-route');
await page.evaluate(() => window.__EDMUND_2013_STAGE5__.next());
await page.waitForFunction(() => window.__EDMUND_2013_STAGE5__.steps[window.__EDMUND_2013_STAGE5__.getState().position].kind==='return');
assert.equal(await page.locator('.p5-source-preview').evaluate(node=>node.hidden),true);
pass('source-overlay-and-return');

const lastAUnit = [...inventory.steps].reverse().find(step=>step.kind==='model'&&step.task==='A');
await go(lastAUnit.id);
assert.equal(await page.locator('.p5-model-A .p5-model-unit.is-curated').count(),11);
await go(firstAUnit.id);
assert.equal(await page.locator('.p5-model-A .p5-model-unit.is-curated').count(),1);
assert.equal(await page.locator('.p5-model-A .p5-model-unit').count(),11);
pass('backward-navigation-removes-future-annotations-not-text');

await go(middleC.id);
await page.locator('.p5-task-jump button[data-task="A"]').click();
assert.equal((await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.getState().stepId)),firstAUnit.id);
await page.locator('.p5-task-jump button[data-task="C"]').click();
assert.equal((await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.getState().stepId)),middleC.id);
pass('task-switch-restores-each-task-position');

await page.locator('#p5-help').click();
assert.equal(await page.locator('#p5-support').evaluate(node=>node.hidden),false);
assert.equal(await page.locator('.p5-help-card').count(),6);
await page.locator('#p5-help').click();
assert.equal(await page.locator('#p5-support').evaluate(node=>node.hidden),true);
await page.locator('#p5-bookmark').click();
assert.equal(await page.locator('#p5-bookmark').getAttribute('aria-pressed'),'true');
pass('help-and-bookmark');

await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.setSpotlight(false));
assert.equal(await page.locator('.p5-curation-mask:not([hidden])').count(),0);
await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.setSpotlight(true));
assert.equal(await page.locator('.p5-curation-mask:not([hidden])').count()>0,true);
pass('spotlight-on-and-off');

const baseBefore = await page.evaluate(() => {
  const state=window.__EDMUND_2013_SUPER_CURATION__.getState();
  return {completed:state.completed,categoryCompleted:state.categoryCompleted,podcastCompleted:state.podcastCompleted,dataCompleted:state.dataCompleted,evidenceBankIds:state.evidenceBankIds,heardCueIds:state.heardCueIds};
});
const middleId = middleC.id;
await go(middleId);
await page.reload({waitUntil:'networkidle'});
await waitReady();
assert.equal(await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.getState().stepId),middleId);
const baseAfter = await page.evaluate(() => {
  const state=window.__EDMUND_2013_SUPER_CURATION__.getState();
  return {completed:state.completed,categoryCompleted:state.categoryCompleted,podcastCompleted:state.podcastCompleted,dataCompleted:state.dataCompleted,evidenceBankIds:state.evidenceBankIds,heardCueIds:state.heardCueIds};
});
assert.deepEqual(baseAfter,baseBefore);
pass('middle-reload-and-stages-1-to-4-preserved');

await go(first.id);
await page.reload({waitUntil:'networkidle'});
await waitReady();
assert.equal(await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.getState().stepId),first.id);
pass('beginning-reload');

// Every source route opens the exact source and its following return closes it.
const routeFailures=[];
for (const step of inventory.steps.filter(item=>item.kind==='source')) {
  await go(step.id);
  const opened=await page.evaluate(({sourceId,exact})=>{
    const preview=document.querySelector('.p5-source-preview');
    return !preview.hidden&&preview.dataset.sourceId===sourceId&&document.querySelector('.p5-transform-card')?.innerText.includes(exact);
  },{sourceId:step.sourceId,exact:step.exact});
  if(!opened)routeFailures.push(`${step.id}:open`);
  await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.next());
  const returned=await page.evaluate(()=>document.querySelector('.p5-source-preview').hidden&&window.__EDMUND_2013_STAGE5__.steps[window.__EDMUND_2013_STAGE5__.getState().position].kind==='return');
  if(!returned)routeFailures.push(`${step.id}:return`);
}
assert.deepEqual(routeFailures,[]);
pass('all-67-source-routes-open-and-return');

// Reverse traversal: complete essay text remains visible; only annotations at or before the current unit remain.
const reverseFailures=[];
for (const step of [...inventory.steps].reverse()) {
  await go(step.id);
  if (!step.task) continue;
  const result=await page.evaluate(({task,index})=>{
    const runtime=window.__EDMUND_2013_STAGE5__;
    const all=[...document.querySelectorAll(`.p5-model-${task} .p5-model-unit`)];
    const expected=runtime.steps.filter(candidate=>candidate.task===task&&candidate.kind==='model'&&candidate.index<=index).length;
    return {all:all.length,visible:all.filter(node=>getComputedStyle(node).display!=='none').length,curated:all.filter(node=>node.classList.contains('is-curated')).length,expected};
  },step);
  const unitTotal={A:11,B:13,C:15}[step.task];
  if(result.all!==unitTotal||result.visible!==unitTotal||result.curated!==result.expected)reverseFailures.push({id:step.id,...result});
}
assert.deepEqual(reverseFailures,[]);
pass('all-180-steps-reverse-safe');

// Forward traversal through Next marks every step complete and reaches the final state.
await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.reset());
for(let index=0;index<inventory.steps.length;index++){
  await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.next());
}
const completeState=await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.getState());
assert.equal(completeState.stepId,'2013-writing-stage5-complete');
assert.equal(completeState.writingCompletedIds.length,180);
assert.equal(completeState.writingStageComplete,true);
assert.match(await page.locator('#p5-next').innerText(),/Stage 5 已完成/);
await shot('04-final-stage');
pass('all-180-steps-forward-and-final-complete');

await page.reload({waitUntil:'networkidle'});
await waitReady();
const restoredFinal=await page.evaluate(()=>window.__EDMUND_2013_STAGE5__.getState());
assert.equal(restoredFinal.stepId,'2013-writing-stage5-complete');
assert.equal(restoredFinal.writingStageComplete,true);
assert.equal(restoredFinal.writingCompletedIds.length,180);
pass('final-reload');

// Seed valid, non-empty earlier-stage state in a separate browser profile and
// prove Stage 5 navigation plus reload preserve it and a native podcast note.
const preservationSeed=await page.evaluate(()=>{
  const runtime=window.__EDMUND_2013_SUPER_CURATION__;
  const state=runtime.getState();
  const data=runtime.dataSteps.find(step=>step.bank);
  const cue=runtime.podcastCues.find(item=>item.task&&!item.rejected);
  state.completed=[runtime.steps[0].id];
  state.categoryCompleted=[runtime.categories[0].id];
  state.podcastCompleted=[runtime.podcastSteps[0].id];
  state.heardCueIds=[cue.id];
  state.generatedCueIds=[cue.id];
  state.dataCompleted=[data.id];
  state.reachedEvidenceIds=[data.id];
  state.evidenceBankIds=[data.id];
  delete state.writingState;
  return {
    // This real earlier-release version was not covered by the former hard-coded
    // allow-list and reproduced Stage 5 progress beside 0/0/0/0 earlier stages.
    wrapper:{version:'2013-b2-stage3-v2.3-direct-entry-cumulative-paper',activeSlot:'1',slots:{'1':state}},
    expected:{completed:state.completed,categoryCompleted:state.categoryCompleted,podcastCompleted:state.podcastCompleted,heardCueIds:state.heardCueIds,generatedCueIds:state.generatedCueIds,dataCompleted:state.dataCompleted,reachedEvidenceIds:state.reachedEvidenceIds,evidenceBankIds:state.evidenceBankIds},
    note:'Stage 3 learner note must survive Stage 5',cueTask:cue.task,cueSourceId:`podcast:${cue.id}`,firstDataId:runtime.dataSteps[0].id
  };
});
const preservationContext=await browser.newContext({viewport:{width:1800,height:1100},deviceScaleFactor:1});
await preservationContext.addInitScript(seed=>{
  const nativeSetItem=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key,value){
    if(this===localStorage&&key==='edmund-paper3-2013-b2-super-curation-stage1-v1')throw new DOMException('The quota has been exceeded.','QuotaExceededError');
    return nativeSetItem.call(this,key,value);
  };
  if(localStorage.getItem('stage5-preservation-seeded'))return;
  sessionStorage.setItem('edmund-paper3-2013-b2-super-curation-stage1-v1',JSON.stringify(seed.wrapper));
  localStorage.setItem('edmund-paper3-native-2013-b2-v1',JSON.stringify({zh:true,'note-3-4':seed.note}));
  localStorage.setItem('stage5-preservation-seeded','1');
},preservationSeed);
const preservationPage=await preservationContext.newPage();
const preservationErrors=[];
preservationPage.on('pageerror',error=>preservationErrors.push(error.message));
await preservationPage.goto(url,{waitUntil:'networkidle'});
await preservationPage.waitForFunction(()=>window.__EDMUND_2013_STAGE5__?.steps?.length===180);
const preservedBefore=await preservationPage.evaluate(()=>{
  const state=window.__EDMUND_2013_SUPER_CURATION__.getState();
  return {completed:state.completed,categoryCompleted:state.categoryCompleted,podcastCompleted:state.podcastCompleted,heardCueIds:state.heardCueIds,generatedCueIds:state.generatedCueIds,dataCompleted:state.dataCompleted,reachedEvidenceIds:state.reachedEvidenceIds,evidenceBankIds:state.evidenceBankIds,note:document.querySelector('[data-note="3-4"]').value};
});
for (const [key,ids] of Object.entries(preservationSeed.expected)) {
  assert.ok(ids.every(id=>preservedBefore[key].includes(id)),`${key} must preserve every pre-existing ID`);
}
assert.equal(preservedBefore.completed.length,52);
assert.equal(preservedBefore.categoryCompleted.length,14);
assert.equal(preservedBefore.podcastCompleted.length,185);
const preservedDataCount=new Set([...preservationSeed.expected.dataCompleted,preservationSeed.firstDataId]).size;
assert.equal(preservedBefore.dataCompleted.length,preservedDataCount);
assert.equal(preservedBefore.reachedEvidenceIds.length,preservedDataCount);
assert.equal(preservedBefore.note,preservationSeed.note);
assert.deepEqual((await preservationPage.locator('.p5-curation-stage [data-p5-stage-id] .curation-stage-count').allTextContents()).slice(0,4),['52/52','14/14','185/185',`${preservedDataCount}/207`]);
await preservationPage.locator(`.p5-bank-filters button[data-filter="${preservationSeed.cueTask}"]`).click();
assert.equal(await preservationPage.locator(`#p5-bank-list li[data-source-id="${preservationSeed.cueSourceId}"]`).count(),1);
await preservationPage.evaluate(id=>window.__EDMUND_2013_STAGE5__.goById(id),middleId);
await preservationPage.reload({waitUntil:'networkidle'});
await preservationPage.waitForFunction(()=>window.__EDMUND_2013_STAGE5__?.getState().stepId===window.__EDMUND_2013_STAGE5__.steps.find(step=>step.id==='2013-writing-c-model-sauri-webpage').id);
const preservedAfter=await preservationPage.evaluate(()=>{
  const state=window.__EDMUND_2013_SUPER_CURATION__.getState();
  return {completed:state.completed,categoryCompleted:state.categoryCompleted,podcastCompleted:state.podcastCompleted,heardCueIds:state.heardCueIds,generatedCueIds:state.generatedCueIds,dataCompleted:state.dataCompleted,reachedEvidenceIds:state.reachedEvidenceIds,evidenceBankIds:state.evidenceBankIds,note:document.querySelector('[data-note="3-4"]').value};
});
assert.deepEqual(preservedAfter,preservedBefore);
assert.equal(await preservationPage.evaluate(()=>document.querySelector('#p5-save-status').textContent.includes('配額已滿')),true);
await preservationPage.waitForFunction(()=>document.querySelector('#p5-save-status')?.textContent.includes('永久保存在瀏覽器資料庫'));
await preservationPage.close();
const durablePage=await preservationContext.newPage();
durablePage.on('pageerror',error=>preservationErrors.push(error.message));
await durablePage.goto(url,{waitUntil:'networkidle'});
await durablePage.waitForFunction(()=>window.__EDMUND_2013_STAGE5__?.steps?.length===180);
const durableAfterNewTab=await durablePage.evaluate(()=>{
  const state=window.__EDMUND_2013_SUPER_CURATION__.getState();
  return {completed:state.completed,categoryCompleted:state.categoryCompleted,podcastCompleted:state.podcastCompleted,heardCueIds:state.heardCueIds,generatedCueIds:state.generatedCueIds,dataCompleted:state.dataCompleted,reachedEvidenceIds:state.reachedEvidenceIds,evidenceBankIds:state.evidenceBankIds,note:document.querySelector('[data-note="3-4"]').value};
});
assert.deepEqual(durableAfterNewTab,preservedBefore);
assert.deepEqual((await durablePage.locator('.p5-curation-stage [data-p5-stage-id] .curation-stage-count').allTextContents()).slice(0,4),['52/52','14/14','185/185',`${preservedDataCount}/207`]);
assert.deepEqual(preservationErrors,[]);
await preservationContext.close();
pass('non-empty-stages-1-to-4-and-podcast-note-preserved-through-quota-and-new-tab');

assert.deepEqual(errors,[]);
pass('no-browser-errors');
await browser.close();
console.log(JSON.stringify({ok:true,checks,steps:180,units:39,routes:67,screenshots:fs.readdirSync(outputDir).filter(name=>name.endsWith('.png')).sort()},null,2));
