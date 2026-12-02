import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=process.env.CURATION_OUTPUT_DIR||path.join(root,'test-results/2016-b2-stage4-unified');
fs.mkdirSync(output,{recursive:true});
const requireRuntime=createRequire('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/package.json');
const {chromium}=requireRuntime('playwright');
const mime=new Map([['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.css','text/css; charset=utf-8'],['.gz','application/gzip'],['.webp','image/webp'],['.png','image/png'],['.svg','image/svg+xml'],['.mp3','audio/mpeg']]);
const server=http.createServer((request,response)=>{const pathname=decodeURIComponent(new URL(request.url,'http://127.0.0.1').pathname);let file=path.join(root,pathname);if(pathname.endsWith('/'))file=path.join(file,'index.html');if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory())return response.writeHead(404).end('Not found');response.setHeader('Content-Type',mime.get(path.extname(file))||'application/octet-stream');fs.createReadStream(file).pipe(response);});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const port=server.address().port;
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1800,height:1100},reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[],networkIssues=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error'&&!message.text().startsWith('Failed to load resource:'))errors.push(message.text());});
page.on('response',response=>{if(response.status()>=400)networkIssues.push(`${response.status()} ${response.url()}`);});

try{
  await page.goto(`http://127.0.0.1:${port}/paper3/2016-b2/?curation=1`,{waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.steps.length===241);
  await page.evaluate(()=>localStorage.clear());await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.steps.length===241);
  await page.locator('.curation-stage-item[data-stage="data"]').click();
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState().active===true);

  const initial=await page.evaluate(()=>({
    state:window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState(),
    options:document.querySelectorAll('#curation-step-jump option').length,
    targetAudit:window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.targetAudit,
    stage1:[document.querySelectorAll('.curation-mark.is-revealed').length,document.querySelectorAll('.curation-mark').length],
    stage2Visible:[...document.querySelectorAll('.curation-category-icons:not([hidden])')].filter(node=>getComputedStyle(node).display!=='none').length,
    stage3Reviewed:document.querySelectorAll('.curation-transcript-sentence.is-reviewed').length,
    previewAbsent:document.querySelector('.curation-stage4-preview')===null,
    stage5Disabled:document.querySelector('.curation-stage-item[data-stage="writing"]').disabled
  }));
  assert.equal(initial.state.stepId,'2016-p4-orientation-unified-route');assert.equal(initial.options,241);assert.deepEqual(initial.targetAudit,[]);
  assert.equal(initial.stage1[0],initial.stage1[1],'direct Stage 4 preserves the full Stage 1 layer');assert.equal(initial.stage2Visible>0,true);assert.equal(initial.stage3Reviewed>0,true);
  assert.equal(initial.previewAbsent,true,'Stage 4 must not create the Stage 5 source-preview window');assert.equal(initial.stage5Disabled,false,'Stage 5 remains freely accessible');
  await page.screenshot({path:path.join(output,'01-unified-orientation.png')});
  const go=async id=>{await page.evaluate(stepId=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.goById(stepId),id);await page.waitForFunction(stepId=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState().stepId===stepId,id);};

  const continuity=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG;return{detours:debug.route.detours,forbidden:debug.steps.filter(step=>['routeVisit','routeReturn'].includes(step.kind)),windows:debug.route.sourceRuns.map(run=>{const positions=run.evidenceIds.map(id=>debug.steps.findIndex(step=>step.id===id));return{sourceId:run.sourceId,between:debug.steps.slice(positions[0],positions.at(-1)+1).map(step=>({kind:step.kind,sourceId:step.sourceId}))};}),sample225to227:debug.steps.slice(224,227).map(step=>({id:step.id,kind:step.kind,sourceId:step.sourceId}))};});
  assert.deepEqual(continuity.detours,[]);assert.deepEqual(continuity.forbidden,[],'served route contains no cross-file visit/return steps');
  for(const window of continuity.windows)assert.equal(window.between.every(step=>step.sourceId===window.sourceId&&['evidence','classificationRevision'].includes(step.kind)),true,`${window.sourceId} stays uninterrupted in the served runtime`);
  assert.equal(continuity.sample225to227.every(step=>!['routeVisit','routeReturn'].includes(step.kind)),true,'steps 225–227 cannot jump between files');

  const reversible=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG,steps=debug.steps;const laterIndex=steps.findIndex((step,index)=>index>1&&step.kind==='evidence'&&steps[index-1].kind==='evidence'&&step.record.bankEligible);const later=steps[laterIndex],earlier=steps[laterIndex-1];debug.goById(later.id);const forward=debug.getProjectionAudit();debug.prev();const backward=debug.getProjectionAudit();return{laterId:later.id,earlierId:earlier.id,forward,backward,completedIds:debug.getState().completedIds};});
  assert.equal(reversible.forward.stepId,reversible.laterId);assert.equal(reversible.backward.stepId,reversible.earlierId);
  assert.equal(reversible.forward.visibleEvidenceIds.includes(reversible.laterId),true,'forward travel reveals the current annotation');
  assert.equal(reversible.backward.visibleEvidenceIds.includes(reversible.laterId),false,'backward travel removes the annotation beyond the cursor');
  assert.equal(reversible.backward.visibleEvidenceIds.length,reversible.forward.visibleEvidenceIds.length-1);assert.equal(reversible.backward.renderedAnnotationCount<reversible.forward.renderedAnnotationCount,true,'painted native-source annotations shrink on Previous');
  assert.equal(reversible.forward.bankIds.includes(reversible.laterId),true);assert.equal(reversible.backward.bankIds.includes(reversible.laterId),false,'evidence-bank projection also rewinds at the cursor');
  assert.deepEqual(reversible.completedIds,[],'visual travel does not fabricate completion');

  const checkpoints=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG,evidence=debug.steps.filter(step=>step.kind==='evidence'),ids=[evidence[12].id,evidence[Math.floor(evidence.length/2)].id,evidence.at(-1).id,evidence[12].id];return ids.map(id=>{debug.goById(id);const audit=debug.getProjectionAudit(),expected=debug.steps.slice(0,audit.boundaryIndex+1).filter(step=>step.kind==='evidence').map(step=>step.id);return{id,audit,expected};});});
  for(const checkpoint of checkpoints)assert.deepEqual(checkpoint.audit.visibleEvidenceIds,checkpoint.expected,`annotation projection follows cursor at ${checkpoint.id}`);
  assert.equal(checkpoints.at(-1).audit.visibleEvidenceIds.length,checkpoints[0].audit.visibleEvidenceIds.length,'jumping backward removes all later annotations, not only the last one');

  await page.selectOption('#curation-step-jump','2016-p4-review-a-plough');
  await page.locator('textarea[data-note="3-4"].curation-stage4-current').waitFor();
  assert.equal(await page.locator('.curation-stage4-preview,.curation-stage4-podcast-reading').count(),0);
  await page.screenshot({path:path.join(output,'02-podcast-a-reading.png')});
  await go('2016-p4-review-b-farmhouse');await page.locator('textarea[data-note="3-2"].curation-stage4-current').waitFor();

  const rejected=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.type===6&&/Fanling is a lovely place/.test(record.excerpt)).id);
  await go(rejected);
  const strike=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getCurrentHighlightAudit());
  assert.equal(strike.type,6);assert.equal(strike.activeRangeCount>0,true);assert.equal(strike.activeRangesInRejected,true,'Type 6 ranges remain in the native reader red-strike highlight');
  assert.equal(await page.locator('.curation-stage4-preview').count(),0);
  await page.screenshot({path:path.join(output,'03-native-reader-red-strike-no-popup.png')});

  const type4=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.type===4).id);await go(type4);assert.equal((await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getPersistentHighlightAudit())).contextRecordCount>0,true);
  const type5=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.type===5).id);await go(type5);assert.equal((await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getPersistentHighlightAudit())).hintRecordCount>0,true);

  assert.equal(await page.locator('#page-4 > header .curation-stage4-file-stamps').count(),0,'boss-letter/page header receives no Stage 4 stamp');
  assert.equal(await page.locator('#page-4 h2:nth-of-type(2) > .curation-stage4-file-stamps').count(),1,'manual stamp belongs beside its own heading');
  assert.equal(await page.locator('.curation-stage2-file-stamps').first().evaluate(node=>getComputedStyle(node).display),'none','Stage 2 upper-left stamps are hidden in Stage 4');

  await go('2016-p4-revision-whatsapp-b-c');
  assert.equal(await page.locator('#page-7 h2 .curation-file-stamp-C small').filter({hasText:'已修訂'}).count(),1);
  await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.prev());
  assert.equal(await page.locator('#page-7 h2 .curation-file-stamp-C').count(),0,'backward travel removes a classification revision that is beyond the cursor');
  await go('2016-p4-revision-whatsapp-b-c');
  await go('2016-p4-revision-minutes-c-a');
  assert.equal(await page.locator('#page-5 h2 .curation-file-stamp-A small').filter({hasText:'已修訂'}).count(),1);
  await page.screenshot({path:path.join(output,'04-progressive-classification-revision.png')});

  await go('2016-p4-final-audit');await page.locator('#curation-next').click();
  assert.equal((await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState())).complete,false,'jumping to the audit cannot fabricate completion');
  assert.match(await page.locator('#curation-save-status').innerText(),/未通過/);

  const migrationSeed=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG,oldKey=debug.route.migratesFrom[0];return{oldKey,value:JSON.stringify({schema:2,version:'2016-b2-stage4-route-v1',state:{stepId:'2016-p4-detour-b-left-door-visit',active:true,spotlight:true,complete:false,completedIds:['p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f','2016-p4-detour-b-left-door-visit'],bookmarks:['2016-p4-detour-b-left-door-return'],helpDrafts:{'2016-p4-detour-b-left-door-visit':'keep this draft'}}})};});
  const migrationContext=await browser.newContext({viewport:{width:1800,height:1100},reducedMotion:'reduce'});await migrationContext.addInitScript(({oldKey,value})=>localStorage.setItem(oldKey,value),migrationSeed);const migrationPage=await migrationContext.newPage();await migrationPage.goto(`http://127.0.0.1:${port}/paper3/2016-b2/?curation=1`,{waitUntil:'networkidle'});await migrationPage.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.getState().active===true);const migrated=await migrationPage.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState());assert.equal(migrated.stepId,'p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f','obsolete detour cursor migrates to its origin evidence');assert.deepEqual(migrated.completedIds,['p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f']);assert.deepEqual(migrated.bookmarks,['p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f']);await migrationContext.close();

  const seed=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG,state=debug.getState();state.stepId='2016-p4-final-audit';state.active=true;state.complete=false;state.completedIds=debug.steps.filter(step=>step.id!=='2016-p4-final-audit').map(step=>step.id);return{key:debug.storageKey,value:JSON.stringify({schema:3,version:debug.version,state})};});
  const completionContext=await browser.newContext({viewport:{width:1800,height:1100},reducedMotion:'reduce'});
  await completionContext.addInitScript(({key,value})=>{if(!localStorage.getItem(key))localStorage.setItem(key,value);},seed);
  const completionPage=await completionContext.newPage();
  await completionPage.goto(`http://127.0.0.1:${port}/paper3/2016-b2/?curation=1`,{waitUntil:'networkidle'});await completionPage.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.getState().active===true);
  await completionPage.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.next());
  const complete=await completionPage.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState());assert.equal(complete.complete,true);assert.equal(complete.completedIds.length,241);
  assert.equal(await completionPage.locator('.curation-stage4-bank li').count(),49,'final bank contains 42 raw + 6 Podcast + 1 derived fact');
  const podcastRows=await completionPage.locator('.curation-stage4-bank li[data-evidence-id^="podcast:"]').count();assert.equal(podcastRows,6);
  await completionPage.screenshot({path:path.join(output,'05-complete-49-fact-bank.png')});
  await completionPage.reload({waitUntil:'networkidle'});await completionPage.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.getState().complete===true);
  assert.equal((await completionPage.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState())).completedIds.length,241,'unified completion restores');
  await completionContext.close();
  assert.equal(errors.length,0,errors.join('\n'));assert.equal(networkIssues.length,0,networkIssues.join('\n'));
  fs.writeFileSync(path.join(output,'browser-report.md'),`# 2016 B2 Stage 4 continuous-source browser report\n\n- Result: **PASS**\n- Unified steps: 241\n- Existing evidence records: 235 unchanged\n- Podcast review boundaries: 2 (2 + 4 exact Stage 3 cue steps)\n- Classification revisions: 2\n- Cross-file visit/return steps: 0\n- Stage 4 popup: absent by Golden Manual contract\n- Annotation projection: reveals through the current cursor and removes all later marks on Previous/backward jump\n- Source navigation: every Data File remains an uninterrupted authored-order run\n- Type 6: red line-through remains on the native reader\n- Saved-state migration: obsolete detour cursor maps to its origin without fabricated completion\n- Final bank: 49 entries\n- Fail-closed completion: verified\n- Direct Stage 4 inheritance: Stage 1–3 layers visible without clicking through\n- Console/page errors: 0\n- Missing assets: 0\n`);
  console.log('2016 B2 Stage 4 continuous-source browser regression: PASS');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
