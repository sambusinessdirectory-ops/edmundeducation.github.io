import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH || '/Users/sammak/.npm/_npx/d537ee5ee2a13f03/node_modules/playwright';
const { chromium } = require(playwrightPath);
const base = process.env.STAGE4_BASE_URL || 'http://127.0.0.1:8771/paper3/2015-b2/';
const browser = await chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:1600,height:1000}, reducedMotion:'reduce'});
await context.route('**/*.mp3*', route => route.fulfill({status:204, body:''}));

const seedPage = await context.newPage();
await seedPage.goto(base, {waitUntil:'networkidle'});
const shellSeed = await seedPage.evaluate(() => {
  const lesson = window.EDMUND_2015_B2_CURATION;
  const category = window.EDMUND_2015_B2_CATEGORIZATION;
  return {key:lesson.storageKey, value:JSON.stringify({schema:3, version:lesson.version, state:{
    activeStage:'data', open:true, currentStepId:lesson.steps.at(-1).id,
    completedIds:lesson.steps.map(step => step.id), bookmarks:[], spotlight:true, stageComplete:true, helpDrafts:{},
    categoryStepId:category.documents.at(-1).id, categoryCompletedIds:category.documents.map(step => step.id),
    categoryBookmarks:[], categories:{}, categoryOriginalChoices:{}, categorizeComplete:true,
    podcastCueId:'', podcastHeardIds:[], podcastCompletedIds:[], podcastVisitedIds:[], podcastBookmarks:[],
    podcastGeneratedNotes:{}, podcastAudioRevision:'', podcastPlayhead:0, podcastTranscriptThrough:0,
    podcastTranscriptReviewComplete:true, podcastTranslation:false, podcastFollow:true, podcastPins:true,
    podcastLearnerNotes:{}, podcastComplete:true
  }})};
});
await seedPage.close();
await context.addInitScript(({key, value}) => localStorage.setItem(key, value), shellSeed);

let page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', error => consoleErrors.push(`pageerror: ${error.message}`));
page.on('console', message => { if (message.type() === 'error') consoleErrors.push(`console: ${message.text()}`); });
await page.goto(`${base}?curation=1&stage=data&acceptance=1`, {waitUntil:'networkidle'});

const results = [];
async function test(number, name, fn) {
  const started = performance.now();
  await fn();
  results.push({number, name, status:'pass', ms:Math.round(performance.now() - started)});
}
const evaluate = callback => page.evaluate(callback);
const reload = async () => { await page.reload({waitUntil:'networkidle'}); };

await test(1, 'Fresh Stage 4 entry after completed Stage 3', async () => {
  const value = await evaluate(() => ({active:window.EDMUND_2015_B2_STAGE4_DEBUG.getState().active, done:[...document.querySelectorAll('.curation-stage-item')].slice(0,3).every(item => item.classList.contains('done'))}));
  assert.deepEqual(value, {active:true, done:true});
});
await test(2, 'Every Stage 4 step in order', async () => {
  const value = await evaluate(() => { const debug=window.EDMUND_2015_B2_STAGE4_DEBUG; const started=performance.now(); for(let i=0;i<debug.steps.length;i++) debug.go(i); return {id:debug.getState().stepId, ms:performance.now()-started}; });
  assert.equal(value.id, '2015-data-stage4-final-coverage-audit'); assert.ok(value.ms < 3000);
});
await test(3, 'Every Stage 4 step in reverse', async () => {
  const id = await evaluate(() => { const debug=window.EDMUND_2015_B2_STAGE4_DEBUG; for(let i=debug.steps.length-1;i>=0;i--) debug.go(i); return debug.getState().stepId; });
  assert.equal(id, windowFirstId());
});
function windowFirstId() { return '2015-data-ultimatum-information-information-page-for-ultimatum-products'; }
await test(4, 'Every source-document transition', async () => {
  const value = await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; const ids=[...new Set(d.unitSteps.map(step=>step.sourceId))]; return {ids, targets:ids.every(id=>d.unitSteps.find(step=>step.sourceId===id).target)}; });
  assert.equal(value.ids.length, 9); assert.equal(value.targets, true);
});
await test(5, 'Every exact phrase and visual target', async () => {
  const value = await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; return {diagnostics:d.diagnostics, text:d.unitSteps.filter(s=>s.targetKind==='text'&&s.range).length, visual:d.unitSteps.filter(s=>s.targetKind==='visual'&&s.targets.length).length}; });
  assert.deepEqual(value, {diagnostics:[], text:163, visual:43});
});
await test(6, 'Repeated phrases remain source-scoped', async () => {
  const value = await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; const groups=new Map; for(const step of d.unitSteps){const key=step.normalizedPhrase;(groups.get(key)||groups.set(key,[]).get(key)).push(step);} const repeated=[...groups.values()].filter(group=>new Set(group.map(s=>s.sourceId)).size>1); return {count:repeated.length, distinct:repeated.every(group=>new Set(group.map(s=>s.target)).size===group.length)}; });
  assert.equal(value.distinct, true);
});

await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.reset());
const bankable = await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.filter(step=>step.addToBank).map(step=>step.id));
for (const id of bankable) {
  await page.evaluate(id => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; d.select(id); document.querySelector('#stage4-next').click(); }, id);
  await page.waitForTimeout(0);
}
const bankCounts = await evaluate(() => Object.fromEntries(Object.entries(window.EDMUND_2015_B2_STAGE4_DEBUG.getState().evidence).map(([task,ids])=>[task,ids.length])));
await test(7, 'Every Task A evidence entry', async () => assert.equal(bankCounts.A, 10));
await test(8, 'Every Task B evidence entry', async () => assert.equal(bankCounts.B, 14));
await test(9, 'Every Task C evidence entry', async () => assert.equal(bankCounts.C, 28));
await test(10, 'Multi-task source evidence', async () => {
  const value = await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.filter(step=>step.tasks.length>1).length);
  assert.ok(value > 0);
});
await test(11, 'Type 4 semantic/tone evidence', async () => assert.ok(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.some(step=>step.type===4))));
await test(12, 'Type 5 update/correction evidence', async () => assert.ok(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.some(step=>step.type===5&&step.laterUpdate))));
await test(13, 'Type 6 rejected information', async () => assert.equal(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.filter(step=>step.type===6).length), 27));
await test(14, 'Every Part 2 classification revision', async () => {
  const value = await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; const step=d.unitSteps.find(s=>s.classificationRevision); d.select(step.id); return {count:d.unitSteps.filter(s=>s.classificationRevision).length, stamps:[...document.querySelectorAll('#page-8 .curation-stage4-source-stamps .curation-category-stamp')].map(x=>x.textContent)}; });
  assert.deepEqual(value, {count:1, stamps:['B','C']});
});
await test(15, 'Every source detour', async () => assert.equal(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.steps.filter(step=>step.kind==='route-visit').length), 5));
await test(16, 'Every return route', async () => assert.equal(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.steps.filter(step=>step.kind==='route-return').length), 5));
await test(17, 'Evidence-bank revisit and return', async () => {
  const value = await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; d.go(210); document.querySelector('.curation-stage4-bank details').open=true; const button=document.querySelector('.curation-stage4-bank li button'); button.click(); const revisit=d.getState().index; const back=document.querySelector('.stage4-bank-return'); back.click(); return {revisit, returned:d.getState().index}; });
  assert.ok(value.revisit < 210); assert.equal(value.returned, 210);
});
await test(18, 'Duplicate evidence prevention', async () => {
  const value = await evaluate(async () => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; const step=d.unitSteps.find(s=>s.addToBank); const task=step.tasks[0]; const before=d.getState().evidence[task].length; d.select(step.id); document.querySelector('#stage4-next').click(); await new Promise(r=>setTimeout(r,0)); d.select(step.id); document.querySelector('#stage4-next').click(); await new Promise(r=>setTimeout(r,0)); return {before,after:d.getState().evidence[task].length}; });
  assert.equal(value.after, value.before);
});
await test(19, 'Reload first, middle and final steps', async () => {
  for (const index of [0,109,218]) { await page.evaluate(index=>window.EDMUND_2015_B2_STAGE4_DEBUG.go(index),index); await reload(); assert.equal(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.getState().index), index); }
});
await test(20, 'Reload after classification revision', async () => {
  await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; d.select(d.unitSteps.find(s=>s.classificationRevision).id); }); await reload();
  assert.equal(await evaluate(() => Object.keys(window.EDMUND_2015_B2_STAGE4_DEBUG.getState().classificationRevisions).length), 1);
});
await test(21, 'Reload after evidence-bank addition', async () => {
  const id=await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.getState().evidence.A[0]); await reload();
  assert.ok((await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.getState().evidence.A)).includes(id));
});
await test(22, 'Backward navigation removes future annotations', async () => {
  const value=await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; d.go(180); const later=[...Array(6)].reduce((n,_,i)=>n+(CSS.highlights.get(`stage4-type-${i+1}`)?.size||0),0); d.go(5); const earlier=[...Array(6)].reduce((n,_,i)=>n+(CSS.highlights.get(`stage4-type-${i+1}`)?.size||0),0); return {later,earlier}; }); assert.ok(value.later>value.earlier);
});
await test(23, 'Forward navigation restores annotations', async () => {
  const value=await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; d.go(5); const earlier=[...Array(6)].reduce((n,_,i)=>n+(CSS.highlights.get(`stage4-type-${i+1}`)?.size||0),0); d.go(180); const later=[...Array(6)].reduce((n,_,i)=>n+(CSS.highlights.get(`stage4-type-${i+1}`)?.size||0),0); return {later,earlier}; }); assert.ok(value.later>value.earlier);
});
await test(24, 'Spotlight enabled and disabled', async () => {
  const value=await evaluate(() => { const input=document.querySelector('#stage4-spotlight'); if(!input.checked)input.click(); const on=[...document.querySelectorAll('.curation-mask')].some(mask=>!mask.hidden); input.click(); const off=[...document.querySelectorAll('.curation-mask')].every(mask=>mask.hidden); return {on,off}; }); assert.deepEqual(value,{on:true,off:true});
});
await test(25, 'Wide-desktop layout', async () => {
  const value=await evaluate(() => { const dock=document.querySelector('.curation-stage4-dock').getBoundingClientRect(),reader=document.querySelector('#reader').getBoundingClientRect(),bank=document.querySelector('.curation-stage4-bank').getBoundingClientRect(); return {ordered:dock.right<reader.right&&bank.left>reader.left,viewport:innerWidth}; }); assert.equal(value.viewport,1600); assert.equal(value.ordered,true);
});
await test(26, 'Translation on and off', async () => {
  const value=await evaluate(() => { const input=document.querySelector('#stage4-translation'),copy=document.querySelector('#stage4-translation-copy'); if(!input.checked)input.click(); const on=!copy.hidden; input.click(); const off=copy.hidden; input.click(); return {on,off}; }); assert.deepEqual(value,{on:true,off:true});
});
await test(27, 'Keyboard navigation', async () => {
  await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.go(50)); await page.keyboard.press('ArrowRight'); assert.equal(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.getState().index),51); await page.keyboard.press('ArrowLeft'); assert.equal(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.getState().index),50);
});
await test(28, 'Browser console and runtime diagnostics', async () => { assert.deepEqual(consoleErrors,[]); assert.deepEqual(await evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.diagnostics),[]); });
await test(29, 'Rapid navigation performance', async () => {
  const ms=await evaluate(() => { const d=window.EDMUND_2015_B2_STAGE4_DEBUG; const start=performance.now(); for(let n=0;n<4;n++){for(let i=0;i<d.steps.length;i++)d.go(i);for(let i=d.steps.length-1;i>=0;i--)d.go(i);}return performance.now()-start;}); assert.ok(ms<5000);
});
await test(30, 'Stages 1–3 regression surfaces intact', async () => {
  const value=await evaluate(() => ({shellAudit:window.EDMUND_2015_B2_CURATION_DEBUG.targetAudit,stage3Audit:window.EDMUND_2015_B2_STAGE3_DEBUG.cueAudit,stage1:window.EDMUND_2015_B2_CURATION_DEBUG.steps.length,stage2:window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps.length,stage3:window.EDMUND_2015_B2_STAGE3_DEBUG.cues.length})); assert.deepEqual(value.shellAudit,[]); assert.deepEqual(value.stage3Audit,[]); assert.ok(value.stage1&&value.stage2&&value.stage3);
});
await test(31, 'Stage 5 is freely accessible and model content stays inactive outside Stage 5', async () => {
  const value=await evaluate(() => ({disabled:document.querySelector('[data-stage="writing"]').disabled,stage5:!!window.EDMUND_2015_B2_STAGE5_DEBUG,models:!!document.querySelector('.curation-model,.model-answer,.stage5-model')})); assert.equal(value.disabled,false); assert.equal(value.stage5,true); assert.equal(value.models,false);
});

await test(32, 'Reduced-motion keeps the complete semantic state', async () => {
  const value=await evaluate(() => {
    const d=window.EDMUND_2015_B2_STAGE4_DEBUG;
    const step=d.unitSteps.find(item=>item.type===5&&item.range);
    d.go(0); d.select(step.id);
    return {motion:d.getMotionState(), revealed:CSS.highlights.get('stage4-type-5')?.size||0};
  });
  assert.equal(value.motion.reduced,true); assert.equal(value.motion.inkSegments,0); assert.ok(value.revealed>0);
});

const cssSource=fs.readFileSync(new URL('../paper3/2015-b2/super-curation.css',import.meta.url),'utf8');
const stage4Css=cssSource.slice(cssSource.indexOf('/* 2015 Stage 4:'));
await test(33, 'Stage 4 contains no purple evidence treatment', async () => {
  assert.doesNotMatch(stage4Css,/\b(?:purple|violet)\b|#e3d8ef|#8970a1|#8b70a1|#f1eaf7|#604b73/i);
  assert.match(stage4Css,/::highlight\(stage4-type-5\)\{background:#b9e7aa/);
  assert.match(stage4Css,/::highlight\(stage4-type-6\)\{background:transparent[^}]+line-through 3px #c7222c/);
});

const motionContext=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:'no-preference'});
await motionContext.route('**/*.mp3*', route => route.fulfill({status:204, body:''}));
await motionContext.addInitScript(({key,value})=>localStorage.setItem(key,value),shellSeed);
const motionPage=await motionContext.newPage();
motionPage.on('pageerror',error=>consoleErrors.push(`motion pageerror: ${error.message}`));
motionPage.on('console',message=>{if(message.type()==='error')consoleErrors.push(`motion console: ${message.text()}`);});
await motionPage.goto(`${base}?curation=1&stage=data&acceptance-motion=1`,{waitUntil:'networkidle'});

await test(34, 'Forward step draws source ink and enters the teaching card', async () => {
  const id=await motionPage.evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;d.reset();return d.unitSteps.find(step=>step.index>8&&step.type===4&&step.range).id;});
  await motionPage.evaluate(id=>window.EDMUND_2015_B2_STAGE4_DEBUG.select(id),id);
  await motionPage.waitForTimeout(80);
  const live=await motionPage.evaluate(()=>({motion:window.EDMUND_2015_B2_STAGE4_DEBUG.getMotionState(),names:[...document.querySelectorAll('.stage4-ink-segment')].map(node=>getComputedStyle(node).animationName),card:document.querySelector('.curation-stage4-dock .curation-content').classList.contains('is-stage4-entering')}));
  assert.ok(live.motion.inkSegments>0); assert.ok(live.names.every(name=>name==='stage4-ink-reveal')); assert.equal(live.card,true);
  await motionPage.waitForTimeout(520);
  const settled=await motionPage.evaluate(()=>window.EDMUND_2015_B2_STAGE4_DEBUG.getMotionState());
  assert.equal(settled.inkSegments,0);
});

await test(35, 'Type 6 draws the required red strike', async () => {
  const id=await motionPage.evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;d.go(0);return d.unitSteps.find(step=>step.index>10&&step.type===6&&step.range).id;});
  await motionPage.evaluate(id=>window.EDMUND_2015_B2_STAGE4_DEBUG.select(id),id);
  await motionPage.waitForTimeout(90);
  const value=await motionPage.evaluate(()=>{const line=document.querySelector('.stage4-ink-type-6');const style=getComputedStyle(line);return {present:!!line,name:style.animationName,color:style.backgroundColor,height:style.height};});
  assert.deepEqual(value,{present:true,name:'stage4-strike-draw',color:'rgb(199, 34, 44)',height:'3px'});
});

await test(36, 'Route arrow draws on a normalized path and then ghosts', async () => {
  await motionPage.evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;d.go(0);d.select(d.unitSteps.find(step=>step.routeTo).id);});
  await motionPage.waitForTimeout(80);
  const drawing=await motionPage.evaluate(()=>{const arrow=document.querySelector('#stage4-route-arrow'),path=arrow.querySelector('.curation-route-path');return {hidden:arrow.hasAttribute('hidden'),pathLength:path.getAttribute('pathLength'),name:getComputedStyle(path).animationName};});
  assert.deepEqual(drawing,{hidden:false,pathLength:'1',name:'curation-route-draw'});
  await motionPage.click('#stage4-next'); await motionPage.waitForTimeout(30); await motionPage.click('#stage4-next'); await motionPage.waitForTimeout(30);
  assert.equal(await motionPage.evaluate(()=>document.querySelector('#stage4-route-arrow').classList.contains('is-faded')),true);
});

await test(37, 'Back removes later ink and Forward replays it', async () => {
  const ids=await motionPage.evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;const step=d.unitSteps.find(item=>item.index>30&&item.type!==6&&item.range);return {id:step.id,index:step.index};});
  await motionPage.evaluate(({id})=>window.EDMUND_2015_B2_STAGE4_DEBUG.select(id),ids); await motionPage.waitForTimeout(600);
  const later=await motionPage.evaluate(()=>[...Array(6)].reduce((sum,_,i)=>sum+(CSS.highlights.get(`stage4-type-${i+1}`)?.size||0),0));
  await motionPage.evaluate(()=>window.EDMUND_2015_B2_STAGE4_DEBUG.go(4));
  const earlier=await motionPage.evaluate(()=>[...Array(6)].reduce((sum,_,i)=>sum+(CSS.highlights.get(`stage4-type-${i+1}`)?.size||0),0));
  await motionPage.evaluate(({id})=>window.EDMUND_2015_B2_STAGE4_DEBUG.select(id),ids); await motionPage.waitForTimeout(80);
  const replay=await motionPage.evaluate(()=>window.EDMUND_2015_B2_STAGE4_DEBUG.getMotionState().inkSegments);
  assert.ok(later>earlier); assert.ok(replay>0);
});

await motionContext.close();

await test(38, 'Fact files are contiguous in Task A then B then C order', async () => {
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;return {sources:d.sourceSequence,passes:[...new Set(d.unitSteps.map(step=>step.sequenceTask))],monotonic:d.unitSteps.every((step,index,list)=>index===0||({A:0,B:1,C:2,'':3}[list[index-1].sequenceTask]<=({A:0,B:1,C:2,'':3}[step.sequenceTask])))};});
  assert.deepEqual(value.sources,['ultimatum-information','bubblegum-myface','anca-email','hket-article','equipment-email','skype-chat','gossip-week','uk-news-transcript','data-file-footer']);
  assert.deepEqual(value.passes,['A','B','C','']); assert.equal(value.monotonic,true);
});

await test(39, 'Task jump buttons open the first fact file in each pass', async () => {
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG,result={};for(const task of 'ABC'){document.querySelector(`#stage4-task-jump [data-task="${task}"]`).click();const step=d.steps[d.getState().index];result[task]={pass:step.sequenceTask,source:step.sourceId};}return result;});
  assert.deepEqual(value,{A:{pass:'A',source:'ultimatum-information'},B:{pass:'B',source:'anca-email'},C:{pass:'C',source:'gossip-week'}});
});

await test(40, 'Stable saved IDs survive the task-order migration', async () => {
  const expected=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;const step=d.unitSteps.find(item=>item.sourceId==='equipment-email');const raw={...d.getState(),stepId:step.id,bookmarks:[step.id],completed:[step.id]};delete raw.active;delete raw.index;delete raw.total;localStorage.setItem(window.EDMUND_2015_B2_STAGE4.storageKey,JSON.stringify(raw));return step.id;});
  await reload();
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG,state=d.getState();const equipment=d.unitSteps.find(step=>step.sourceId==='equipment-email').index,gossip=d.unitSteps.find(step=>step.sourceId==='gossip-week').index;return {stepId:state.stepId,bookmarked:state.bookmarks.includes(state.stepId),completed:state.completed.includes(state.stepId),equipmentBeforeGossip:equipment<gossip};});
  assert.deepEqual(value,{stepId:expected,bookmarked:true,completed:true,equipmentBeforeGossip:true});
});

await test(41, 'Equipment email frame stays white while evidence rows are highlighted', async () => {
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;const frame=d.unitSteps.find(step=>step.id==='2015-data-equipment-email-equipment-email-frame');const lights=d.unitSteps.find(step=>step.id==='2015-data-equipment-email-lights-with-stands-45-kg');d.select(frame.id);const email=document.querySelector('#page-9 .bubble-gossip > .email-window');const frameBackground=getComputedStyle(email).backgroundColor;d.select(lights.id);const rows=[...document.querySelectorAll('#page-9 .bubble-gossip > .email-window table > tbody > tr')];return {frameBackground,emailBackground:getComputedStyle(email).backgroundColor,craneBackground:getComputedStyle(rows[1]).backgroundColor,lightsBackground:getComputedStyle(rows[4]).backgroundColor};});
  assert.deepEqual(value,{frameBackground:'rgb(255, 255, 255)',emailBackground:'rgb(255, 255, 255)',craneBackground:'rgb(255, 224, 138)',lightsBackground:'rgb(255, 224, 138)'});
});

await test(42, 'Fresh browser opens Stage 4 directly with no earlier completion', async () => {
  const cleanContext=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
  await cleanContext.route('**/*.mp3*', route => route.fulfill({status:204, body:''}));
  const cleanPage=await cleanContext.newPage();
  await cleanPage.goto(`${base}?curation=1&stage=data&fresh-entry=${Date.now()}`,{waitUntil:'networkidle'});
  const value=await cleanPage.evaluate(()=>{const shell=window.EDMUND_2015_B2_CURATION_DEBUG.getState(),stage4=window.EDMUND_2015_B2_STAGE4_DEBUG.getState(),button=document.querySelector('[data-stage="data"]');return {earlierComplete:[shell.stageComplete,shell.categorizeComplete,shell.podcastComplete],active:stage4.active,total:stage4.total,stepId:stage4.stepId,buttonDisabled:button.disabled,buttonActive:button.classList.contains('active'),count:button.querySelector('.curation-stage-count').textContent};});
  assert.deepEqual(value,{earlierComplete:[false,false,false],active:true,total:219,stepId:windowFirstId(),buttonDisabled:false,buttonActive:true,count:'1/219'});
  await cleanContext.close();
});

await test(43, 'Every Type 6 text range starts and ends on whole words', async () => {
  const value=await evaluate(()=>{
    const normalize=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/\u00a0/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
    const rows=window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.filter(step=>step.type===6&&step.range).map(step=>({id:step.id,expected:normalize(step.exactPhrase),actual:normalize(step.range.toString())}));
    const wholeWords=rows.every(row=>{let cursor=0;for(const token of row.expected.split(' ')){const padded=` ${row.actual} `,at=padded.indexOf(` ${token} `,cursor);if(at<0)return false;cursor=at+token.length+1;}return true;});
    return {count:rows.length,wholeWords,rows};
  });
  assert.equal(value.count,22); assert.equal(value.wholeWords,true);
  const exactIds=['2015-data-ultimatum-information-at-highly-competitive-prices','2015-data-skype-chat-100-extra-security-guards','2015-data-skype-chat-that-photographer-is-a-liar'];
  for(const id of exactIds){const row=value.rows.find(item=>item.id===id);assert.equal(row.actual,row.expected);}
});

await test(44, 'All 27 Type 6 units have persistent visible red strikes', async () => {
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG;d.go(d.steps.length-1);const lines=[...document.querySelectorAll('.stage4-persistent-strike')];return {unitIds:[...new Set(lines.map(line=>line.dataset.stage4StepId))],segments:lines.length,styles:lines.every(line=>{const style=getComputedStyle(line);return style.backgroundColor==='rgb(199, 34, 44)'&&style.height==='3px'&&Number.parseFloat(style.width)>0;})};});
  assert.equal(value.unitIds.length,27); assert.ok(value.segments>=27); assert.equal(value.styles,true);
});

await test(45, 'Backward navigation removes future Type 6 strikes', async () => {
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG,first=d.unitSteps.find(step=>step.type===6);d.go(0);const before=new Set([...document.querySelectorAll('.stage4-persistent-strike')].map(line=>line.dataset.stage4StepId)).size;d.select(first.id);const reached=new Set([...document.querySelectorAll('.stage4-persistent-strike')].map(line=>line.dataset.stage4StepId)).size;d.go(0);const rewound=new Set([...document.querySelectorAll('.stage4-persistent-strike')].map(line=>line.dataset.stage4StepId)).size;return {before,reached,rewound};});
  assert.deepEqual(value,{before:0,reached:1,rewound:0});
});

await test(46, 'Visual Type 6 strikes target UI details rather than whole containers', async () => {
  const value=await evaluate(()=>{const d=window.EDMUND_2015_B2_STAGE4_DEBUG,skype=d.unitSteps.find(step=>step.id==='2015-data-skype-chat-skype-interface-and-timestamps'),myface=d.unitSteps.find(step=>step.id==='2015-data-bubblegum-myface-myface-interface-and-page-furniture');d.select(skype.id);return {skypeTargets:skype.targets.length,skypeWholeWindow:skype.targets.some(target=>target.classList.contains('skype-window')),myfaceTargets:myface.targets.length,myfaceWholeWindow:myface.targets.some(target=>target.classList.contains('myface-window')),skypeBackground:getComputedStyle(document.querySelector('#page-8 .skype-window')).backgroundImage};});
  assert.deepEqual(value,{skypeTargets:12,skypeWholeWindow:false,myfaceTargets:2,myfaceWholeWindow:false,skypeBackground:'none'});
});

await test(47, 'Persistent strikes stay aligned while travelling through the page', async () => {
  const id='2015-data-skype-chat-100-extra-security-guards';
  await page.evaluate(id=>window.EDMUND_2015_B2_STAGE4_DEBUG.select(id),id);
  const aligned=async()=>page.evaluate(id=>{const step=window.EDMUND_2015_B2_STAGE4_DEBUG.unitSteps.find(item=>item.id===id),rect=step.range.getClientRects()[0],line=document.querySelector(`.stage4-persistent-strike[data-stage4-step-id="${id}"]`)?.getBoundingClientRect();return !!line&&Math.abs(line.top-(rect.top+rect.height*.55))<1&&Math.abs(line.left-rect.left)<1;},id);
  assert.equal(await aligned(),true); await page.evaluate(()=>scrollBy(0,180)); await page.waitForTimeout(50); assert.equal(await aligned(),true);
});

await test(48, 'Podcast reviews sit at the approved boundaries without moving Stage 3', async () => {
  const value=await evaluate(()=>{
    const d=window.EDMUND_2015_B2_STAGE4_DEBUG,stage3=window.EDMUND_2015_B2_STAGE3_DEBUG;
    const before=stage3.getState();
    const reviews=d.steps.filter(step=>step.kind==='podcast-review').map(step=>({id:step.id,index:step.index+1,fieldId:step.fieldId,runtimeFieldId:step.runtimeFieldId,target:!!step.target}));
    for(const review of d.steps.filter(step=>step.kind==='podcast-review'))d.select(review.id);
    const after=stage3.getState();
    return {reviews,before:{playhead:before.playhead,heard:before.heard,completed:before.completed},after:{playhead:after.playhead,heard:after.heard,completed:after.completed}};
  });
  assert.deepEqual(value.reviews,[
    {id:'2015-stage4-review-podcast-merchandise',index:50,fieldId:'3-4',runtimeFieldId:'merchandise',target:true},
    {id:'2015-stage4-review-podcast-video',index:152,fieldId:'3-2',runtimeFieldId:'video',target:true}
  ]);
  assert.deepEqual(value.after,value.before);
});

await test(49, 'All five detours point backward and return to the exact origin', async () => {
  const value=await evaluate(()=>{
    const d=window.EDMUND_2015_B2_STAGE4_DEBUG;
    return d.steps.filter(step=>step.kind==='route-visit').map(visit=>{
      const origin=d.steps.find(step=>step.id===visit.routeFrom);
      const destination=visit.route.destinationEvidence?d.unitSteps.find(step=>step.id===visit.route.destinationEvidence):d.unitSteps.find(step=>step.sourceId===visit.route.to);
      const returned=d.steps[visit.index+1];
      return {origin:origin.id,originIndex:origin.index,destinationIndex:destination.index,returnTo:returned.returnTo,returnKind:returned.kind};
    });
  });
  assert.equal(value.length,5);
  assert.equal(value.every(route=>route.destinationIndex<route.originIndex),true);
  assert.equal(value.every(route=>route.returnKind==='route-return'&&route.returnTo===route.origin),true);
  assert.deepEqual(value.slice(3).map(route=>route.origin),['2015-data-gossip-week-mad-mark','2015-data-uk-news-transcript-he-falls-over']);
});

await test(50, 'Legacy 217-step saves migrate without granting new-route completion', async () => {
  const legacyStage4=await evaluate(()=>{
    const d=window.EDMUND_2015_B2_STAGE4_DEBUG,data=window.EDMUND_2015_B2_STAGE4;
    const oldOrigins=['2015-data-skype-chat-did-starsky-get-in-touch','2015-data-skype-chat-wants-to-know-weight','2015-data-skype-chat-i-ll-send-you-an-email-now','2015-data-skype-chat-is-he-really-so-violent','2015-data-gossip-week-according-to-ruari-king'];
    const oldRouteIds=oldOrigins.flatMap(id=>[`${id}--route-visit`,`${id}--route-return`]);
    const oldCompleted=[...d.unitSteps.map(step=>step.id),...oldRouteIds,'2015-data-stage4-final-coverage-audit'];
    return {key:data.storageKey,value:JSON.stringify({version:'2015-b2-stage4-v1',stepId:'2015-data-skype-chat-is-he-really-so-violent--route-visit',completed:oldCompleted,visited:oldCompleted,bookmarks:['2015-data-gossip-week-according-to-ruari-king--route-return'],evidence:{A:[],B:[],C:[]},classificationRevisions:{},bankReturnStepId:'',bankRevisitStepId:'',spotlight:true,translation:true,complete:true,open:true})};
  });
  const legacyShell=JSON.parse(shellSeed.value);
  legacyShell.state.podcastLearnerNotes={merchandise:'saved merchandise note',video:'saved video note'};
  const migrationContext=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
  await migrationContext.route('**/*.mp3*', route => route.fulfill({status:204, body:''}));
  await migrationContext.addInitScript(({shellKey,shellValue,stageKey,stageValue})=>{localStorage.setItem(shellKey,shellValue);localStorage.setItem(stageKey,stageValue);},{shellKey:shellSeed.key,shellValue:JSON.stringify(legacyShell),stageKey:legacyStage4.key,stageValue:legacyStage4.value});
  const migrationPage=await migrationContext.newPage();
  await migrationPage.goto(`${base}?curation=1&stage=data&legacy-migration=${Date.now()}`,{waitUntil:'networkidle'});
  const value=await migrationPage.evaluate(()=>{
    const d=window.EDMUND_2015_B2_STAGE4_DEBUG,state=d.getState();
    const newRoutes=['2015-data-gossip-week-mad-mark--route-visit','2015-data-gossip-week-mad-mark--route-return','2015-data-uk-news-transcript-he-falls-over--route-visit','2015-data-uk-news-transcript-he-falls-over--route-return'];
    return {stepId:state.stepId,bookmarks:state.bookmarks,reviews:d.steps.filter(step=>step.kind==='podcast-review').map(step=>state.completed.includes(step.id)),newRoutes:newRoutes.map(id=>state.completed.includes(id)),complete:state.complete,total:state.total};
  });
  await migrationContext.close();
  assert.equal(value.stepId,'2015-data-skype-chat-is-he-really-so-violent');
  assert.deepEqual(value.bookmarks,['2015-data-gossip-week-according-to-ruari-king']);
  assert.deepEqual(value.reviews,[true,true]);
  assert.deepEqual(value.newRoutes,[false,false,false,false]);
  assert.equal(value.complete,false); assert.equal(value.total,219);
});

await test(51, 'Final audit refuses completion while any earlier step is missing', async () => {
  const value=await evaluate(async()=>{
    const d=window.EDMUND_2015_B2_STAGE4_DEBUG;d.reset();d.go(d.steps.length-1);document.querySelector('#stage4-next').click();await new Promise(resolve=>setTimeout(resolve,0));return {index:d.getState().index,complete:d.getState().complete,completed:d.getState().completed.length};
  });
  assert.deepEqual(value,{index:0,complete:false,completed:0});
});

const report = {base, passed:results.length, failed:0, bankCounts, consoleErrors, results};
fs.writeFileSync(new URL('../tmp/stage4-acceptance.json', import.meta.url), `${JSON.stringify(report,null,2)}\n`);
console.log(JSON.stringify(report,null,2));
await browser.close();
