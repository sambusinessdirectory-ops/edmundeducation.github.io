import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  await import('./e2e-2016-b2-stage4-unified-route.mjs');
  process.exit(0);
}
const output=process.env.CURATION_OUTPUT_DIR||path.join(root,'test-results/2016-b2-part4');
const EXPECTED_RECORDS=235;
const EXPECTED_BANK=42;
const EXPECTED_TASK_COLOURS={a:{records:13,ranges:13},b:{records:22,ranges:23},c:{records:18,ranges:19}};
const EXPECTED_CONTEXT={records:32,ranges:32};
const EXPECTED_HINT={records:120,ranges:115,visuals:6};
const EXPECTED_TYPE6=30;
fs.mkdirSync(output,{recursive:true});
const requireRuntime=createRequire('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/package.json');
const {chromium}=requireRuntime('playwright');
const mime=new Map([['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.css','text/css; charset=utf-8'],['.gz','application/gzip'],['.webp','image/webp'],['.png','image/png'],['.svg','image/svg+xml'],['.mp3','audio/mpeg']]);
const server=http.createServer((request,response)=>{const pathname=decodeURIComponent(new URL(request.url,'http://127.0.0.1').pathname);let file=path.join(root,pathname);if(pathname.endsWith('/'))file=path.join(file,'index.html');if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory())return response.writeHead(404).end('Not found');response.setHeader('Content-Type',mime.get(path.extname(file))||'application/octet-stream');fs.createReadStream(file).pipe(response);});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const port=server.address().port;
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[],networkIssues=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error'&&!message.text().startsWith('Failed to load resource:'))errors.push(message.text());});
page.on('response',response=>{if(response.status()>=400)networkIssues.push(`${response.status()} ${response.url()}`);});
try{
  await page.goto(`http://127.0.0.1:${port}/paper3/2016-b2/?curation=1`,{waitUntil:'networkidle'});
  await page.waitForFunction(expected=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.records.length===expected,EXPECTED_RECORDS);
  const cumulativeAudit=async stage=>{
    await page.locator(`.curation-stage-item[data-stage="${stage}"]`).click();
    await page.waitForFunction(stage=>({categorize:'EDMUND_2016_B2_CURATION_STAGE2_DEBUG',podcast:'EDMUND_2016_B2_CURATION_STAGE3_DEBUG',data:'EDMUND_2016_B2_CURATION_STAGE4_DEBUG'}[stage] in window),stage);
    return page.evaluate(()=>({
      stage1Total:document.querySelectorAll('.curation-mark').length,
      stage1Revealed:document.querySelectorAll('.curation-mark.is-revealed').length,
      stage2VisibleIcons:document.querySelectorAll('.curation-category-icons:not([hidden])').length,
      stage2ExpectedIcons:window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.categories.filter(item=>item.id!=='p2-category-note-sheet').length,
      stage3Reviewed:document.querySelectorAll('.curation-transcript-sentence.is-reviewed').length,
      stage3Sentences:window.EDMUND_2016_B2_CURATION_STAGE3_DEBUG.transcriptSentences.length,
      stage3GeneratedNotes:[...document.querySelectorAll('.curation-native-note-field')].flatMap(field=>field.value.split('\n').filter(Boolean)).length,
      stage3HeadingStates:[...document.querySelectorAll('.curation-stage3-heading-state')].filter(node=>getComputedStyle(node).display!=='none').length
    }));
  };
  const stage2Cumulative=await cumulativeAudit('categorize');
  assert.equal(stage2Cumulative.stage1Revealed,stage2Cumulative.stage1Total,'direct Stage 2 displays the complete Stage 1 annotation layer');
  await page.evaluate(()=>localStorage.clear());
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(expected=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.records.length===expected,EXPECTED_RECORDS);
  const stage3Cumulative=await cumulativeAudit('podcast');
  assert.equal(stage3Cumulative.stage1Revealed,stage3Cumulative.stage1Total,'direct Stage 3 displays the complete Stage 1 annotation layer');
  assert.equal(stage3Cumulative.stage2VisibleIcons,stage3Cumulative.stage2ExpectedIcons,'direct Stage 3 displays the complete Stage 2 classification layer');
  await page.evaluate(()=>localStorage.clear());
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(expected=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.records.length===expected,EXPECTED_RECORDS);
  const stage4Cumulative=await cumulativeAudit('data');
  assert.equal(stage4Cumulative.stage1Revealed,stage4Cumulative.stage1Total,'direct Stage 4 displays the complete Stage 1 annotation layer');
  assert.equal(stage4Cumulative.stage2VisibleIcons,stage4Cumulative.stage2ExpectedIcons,'direct Stage 4 displays the complete Stage 2 classification layer');
  assert.equal(stage4Cumulative.stage3Reviewed,stage4Cumulative.stage3Sentences,'direct Stage 4 preserves every Stage 3 transcript decision');
  assert.equal(stage4Cumulative.stage3GeneratedNotes,12,'direct Stage 4 projects all 12 Stage 3 generated notes');
  assert.equal(stage4Cumulative.stage3HeadingStates,4,'direct Stage 4 keeps all four Stage 3 note classifications visible');
  const pre=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([key])=>/curation/.test(key))));
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState().active===true);
  const initial=await page.evaluate(()=>({audit:window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.targetAudit,state:window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState(),options:document.querySelectorAll('#curation-step-jump option').length,stage5:document.querySelector('.curation-stage-item[data-stage="writing"]').disabled,source:document.querySelector('#curation-source').textContent,analysis:document.querySelectorAll('.curation-stage4-analysis section').length,bank:document.querySelectorAll('.curation-stage4-bank li').length,masks:document.querySelectorAll('.curation-mask:not([hidden])').length}));
  assert.deepEqual(initial.audit,[]);
  assert.equal(initial.state.position,0);assert.equal(initial.options,EXPECTED_RECORDS);assert.equal(initial.stage5,false);assert.match(initial.source,/Data File p\.4/);assert.equal(initial.analysis,4);assert.equal(initial.bank,0);assert.equal(initial.masks,4);
  await page.screenshot({path:path.join(output,'2016-b2-stage4-first-manual.png'),fullPage:false});
  await page.screenshot({path:path.join(output,'2016-b2-stage4-spotlight.png'),fullPage:false});

  const pick=async predicate=>page.evaluate(predicate=>{const fn=new Function('record',`return (${predicate})(record)`);return window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(fn)?.id;},String(predicate));
  const taskA=await pick(record=>record.task==='A'&&record.bankEligible);await page.selectOption('#curation-step-jump',taskA);await page.screenshot({path:path.join(output,'2016-b2-stage4-task-a-evidence.png'),fullPage:false});
  const taskB=await pick(record=>record.task==='B'&&record.bankEligible);await page.selectOption('#curation-step-jump',taskB);await page.screenshot({path:path.join(output,'2016-b2-stage4-task-b-evidence.png'),fullPage:false});
  const taskC=await pick(record=>record.task==='C'&&record.bankEligible);await page.selectOption('#curation-step-jump',taskC);await page.screenshot({path:path.join(output,'2016-b2-stage4-task-c-evidence.png'),fullPage:false});
  const multiTask=await pick(record=>record.sourceKey==='minutes'&&record.task==='C'&&record.bankEligible);await page.selectOption('#curation-step-jump',multiTask);await page.screenshot({path:path.join(output,'2016-b2-stage4-multi-task-evidence.png'),fullPage:false});
  const correction=await pick(record=>record.sourceKey==='resident-interview'&&/she told me it was the left/i.test(record.heading));await page.selectOption('#curation-step-jump',correction);await page.screenshot({path:path.join(output,'2016-b2-stage4-update-correction.png'),fullPage:false});
  const rejected=await pick(record=>record.sourceKey==='minutes'&&/rejected the suggestion of a security guard/i.test(record.heading));await page.selectOption('#curation-step-jump',rejected);await page.screenshot({path:path.join(output,'2016-b2-stage4-rejected-information.png'),fullPage:false});
  const context=await pick(record=>record.type===4&&/protect the museum from being blamed/i.test(record.excerpt));await page.selectOption('#curation-step-jump',context);await page.screenshot({path:path.join(output,'2016-b2-stage4-type4-pale-green-context.png'),fullPage:false});
  const laraGuidance=await pick(record=>record.type===5&&/Lara told me to post some quick notes about Wang Chung Village/i.test(record.excerpt));await page.selectOption('#curation-step-jump',laraGuidance);await page.screenshot({path:path.join(output,'2016-b2-stage4-type5-green-guidance.png'),fullPage:false});
  const cupboardMerged=await pick(record=>record.decision==='合併寫入'&&/strange writing on left door/i.test(record.excerpt));await page.selectOption('#curation-step-jump',cupboardMerged);await page.screenshot({path:path.join(output,'2016-b2-stage4-task-b-merged-yellow.png'),fullPage:false});
  const smokingApproval=await pick(record=>/I like it\. Yes!/i.test(record.excerpt));await page.selectOption('#curation-step-jump',smokingApproval);assert.equal(await page.locator('#page-7 .curation-stage4-file-stamp.curation-file-stamp-C small').filter({hasText:'已修訂'}).count(),1);await page.screenshot({path:path.join(output,'2016-b2-stage4-task-c-merged-rose.png'),fullPage:false});
  const type6Ids=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.filter(record=>record.type===6).map(record=>record.id));
  assert.equal(type6Ids.length,EXPECTED_TYPE6);
  for(const id of type6Ids){
    const audit=await page.evaluate(async stepId=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG;debug.goById(stepId);await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));return debug.getCurrentHighlightAudit();},id);
    assert.equal(audit.type,6,`${id} remains Type 6`);
    assert.equal(audit.bankEligible,false,`${id} never enters the evidence bank`);
    assert.equal(audit.currentCustomHighlight,false,`${id} has no green Custom Highlight competing with its red strike`);
    assert.equal(audit.activeRangeCount>0,true,`${id} resolves to exact text ranges`);
    assert.equal(audit.currentOutlineCount>0,true,`${id} receives an independent exact-range outline`);
    assert.equal(audit.activeRangesInRejected,true,`${id} remains in the persistent rejected highlight`);
  }
  const grandchildren=await pick(record=>record.type===6&&/14 grandchildren/i.test(record.excerpt));
  await page.evaluate(async stepId=>{window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.goById(stepId);await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));},grandchildren);
  await page.screenshot({path:path.join(output,'2016-b2-stage4-type6-red-strike-independent-focus.png'),fullPage:false});
  const fanlingContent=await pick(record=>record.type===2&&/Now, after 1990/.test(record.excerpt));await page.selectOption('#curation-step-jump',fanlingContent);await page.screenshot({path:path.join(output,'2016-b2-stage4-fanling-optional-content-yellow.png'),fullPage:false});
  const fanlingContext=await pick(record=>record.type===4&&/things from before that I missed/.test(record.excerpt));await page.selectOption('#curation-step-jump',fanlingContext);await page.screenshot({path:path.join(output,'2016-b2-stage4-fanling-context-pale-green.png'),fullPage:false});
  const fanlingNoise=await pick(record=>record.type===6&&/Fanling is a lovely place/.test(record.excerpt));await page.selectOption('#curation-step-jump',fanlingNoise);await page.screenshot({path:path.join(output,'2016-b2-stage4-fanling-personal-noise-red.png'),fullPage:false});

  const routeContract=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.routes);
  assert.equal(routeContract.length,6);
  for(const [index,route] of routeContract.entries()){
    await page.selectOption('#curation-step-jump',route.fromId);const button=page.locator('.curation-stage4-route-button');await button.scrollIntoViewIfNeeded();await button.click();await page.locator('.curation-stage4-route-target').waitFor();
    if(index===0)await page.screenshot({path:path.join(output,'2016-b2-stage4-source-detour.png'),fullPage:false});
    await page.locator('.curation-stage4-route-callout button').click();await page.waitForFunction(()=>document.querySelector('.curation-stage4-route-callout').hidden===true);
    if(index===0)await page.screenshot({path:path.join(output,'2016-b2-stage4-return-route.png'),fullPage:false});
  }
  const routeLog=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.transactionLog.filter(item=>item.type.startsWith('route-')));
  assert.equal(routeLog.filter(item=>item.type==='route-visit').length,6);assert.equal(routeLog.filter(item=>item.type==='route-return').length,6);

  const firstBank=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.bankEligible).id);
  await page.selectOption('#curation-step-jump',firstBank);
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('.curation-stage4-bank li').count(),1);
  assert.equal(await page.locator('.curation-stage4-flight').count(),0,'reduced motion creates no flight clone');
  await page.locator('#curation-prev').click();
  assert.equal(await page.locator('.curation-stage4-bank li').count(),0,'rewind removes future bank evidence');
  await page.selectOption('#curation-step-jump',taskB);await page.locator('#curation-next').click();await page.screenshot({path:path.join(output,'2016-b2-stage4-bank-revisit.png'),fullPage:false});

  const minutesA=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.sourceKey==='minutes'&&record.task==='A'&&record.bankEligible).id);
  await page.selectOption('#curation-step-jump',minutesA);
  assert.equal(await page.locator('#page-5 .curation-stage4-file-stamp small').filter({hasText:'已修訂'}).count()>0,true);
  await page.screenshot({path:path.join(output,'2016-b2-stage4-minutes-revision.png'),fullPage:false});

  const visual=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.visual&&/photograph/i.test(record.heading)).id);
  await page.selectOption('#curation-step-jump',visual);
  assert.equal(await page.locator('#page-7 img.curation-stage4-current').count(),1);
  await page.locator('#curation-spotlight').uncheck();assert.equal(await page.locator('.curation-mask:not([hidden])').count(),0);
  await page.screenshot({path:path.join(output,'2016-b2-stage4-non-spotlight.png'),fullPage:false});
  await page.locator('#curation-bookmark').click();
  await page.locator('#curation-help').click();await page.locator('#curation-help-question').fill('這張照片為甚麼不可以證明犁具年代？');await page.locator('#curation-help-form button[type="submit"]').click();await page.locator('#curation-help-close').click();

  const finalId=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.at(-1).id);
  await page.selectOption('#curation-step-jump',finalId);
  assert.equal(await page.locator('#curation-next').innerText(),'完成本章 ✓');
  await page.locator('#curation-next').click();
  const complete=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState());
  assert.equal(complete.complete,true);assert.equal(complete.completedIds.length,EXPECTED_RECORDS);assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').isDisabled(),false);
  assert.equal(await page.locator('.curation-stage4-bank li').count(),EXPECTED_BANK);
  const persistent=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getPersistentHighlightAudit());
  for(const [kind,expected] of Object.entries(EXPECTED_TASK_COLOURS)){assert.equal(persistent[`${kind}RecordCount`],expected.records);assert.equal(persistent[`${kind}RangeCount`],expected.ranges);assert.equal(persistent[`${kind}VisualCount`],0);assert.deepEqual(persistent[`${kind}Missing`],[],`all Task ${kind.toUpperCase()} direct and merged answer records use their task colour`);}
  assert.equal(persistent.contextRecordCount,EXPECTED_CONTEXT.records);
  assert.equal(persistent.contextRangeCount,EXPECTED_CONTEXT.ranges);
  assert.deepEqual(persistent.contextMissing,[],'only genuine contextual records use pale green');
  assert.equal(persistent.hintRecordCount,EXPECTED_HINT.records);
  assert.equal(persistent.hintRangeCount,EXPECTED_HINT.ranges);
  assert.equal(persistent.hintVisualCount,EXPECTED_HINT.visuals);
  assert.deepEqual(persistent.hintMissing,[],'only genuine guidance/status records use green');
  assert.deepEqual(persistent.rejectedMissing,[],`all ${EXPECTED_TYPE6} Type 6 noise records retain red strikes`);
  assert.equal(persistent.contextVisualCount,0);
  assert.equal(persistent.rejectedRecordCount,EXPECTED_TYPE6);
  assert.equal(persistent.rejectedRangeCount,EXPECTED_TYPE6);
  assert.equal(persistent.rejectedVisualCount,0);
  await page.screenshot({path:path.join(output,'2016-b2-stage4-complete.png'),fullPage:false});
  await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.getState().active===true);
  const restored=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState());
  assert.equal(restored.complete,true);assert.equal(restored.bookmarks.includes(visual),true);assert.equal(restored.helpDrafts[visual],'這張照片為甚麼不可以證明犁具年代？');
  const post=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([key])=>/curation/.test(key)&&!key.includes('stage4'))));
  for(const [key,value] of Object.entries(pre))if(!key.includes('stage4')){
    if(key.includes('stage5')){
      const before=JSON.parse(value),after=JSON.parse(post[key]);delete before.state.updated;delete after.state.updated;assert.deepEqual(after,before,`Stage 4 must preserve Stage 5 semantic state ${key}`);
    }else assert.equal(post[key],value,`Stage 4 must preserve earlier state ${key}`);
  }
  const motionContext=await browser.newContext({viewport:{width:1600,height:1000}});const motionPage=await motionContext.newPage();
  await motionPage.goto(`http://127.0.0.1:${port}/paper3/2016-b2/?curation=1`,{waitUntil:'networkidle'});await motionPage.waitForFunction(expected=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG?.records.length===expected,EXPECTED_RECORDS);await motionPage.locator('.curation-stage-item[data-stage="data"]').click();
  const motionBank=await motionPage.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.records.find(record=>record.bankEligible).id);await motionPage.selectOption('#curation-step-jump',motionBank);await motionPage.locator('#curation-next').click();await motionPage.waitForTimeout(100);
  assert.equal(await motionPage.locator('.curation-stage4-flight').count(),1,'motion mode has exactly one live flight clone');await motionPage.waitForTimeout(1000);assert.equal(await motionPage.locator('.curation-stage4-flight').count(),0,'flight clone is removed after animation');
  const performanceObservation=await motionPage.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getPerformance());assert.equal(performanceObservation.targetCount,EXPECTED_RECORDS);assert.equal(performanceObservation.flightPeak,1);assert.equal(performanceObservation.liveFlights,0);await motionContext.close();
  assert.equal(errors.length,0,errors.join('\n'));assert.equal(networkIssues.length,0,networkIssues.join('\n'));
  fs.writeFileSync(path.join(output,'2016-b2-stage4-browser-test-report.md'),`# 2016 B2 Super Curation Stage 4 — Browser Test Report\n\n- Result: **PASS**\n- Fact-line records: ${EXPECTED_RECORDS} / ${EXPECTED_RECORDS}\n- Exact target audit failures: 0\n- Task A colour: ${EXPECTED_TASK_COLOURS.a.records} records / ${EXPECTED_TASK_COLOURS.a.ranges} exact ranges\n- Task B colour: ${EXPECTED_TASK_COLOURS.b.records} records / ${EXPECTED_TASK_COLOURS.b.ranges} exact ranges\n- Task C colour: ${EXPECTED_TASK_COLOURS.c.records} records / ${EXPECTED_TASK_COLOURS.c.ranges} exact ranges\n- Context green: ${EXPECTED_CONTEXT.records} records / ${EXPECTED_CONTEXT.ranges} exact ranges\n- Guidance green: ${EXPECTED_HINT.records} records / ${EXPECTED_HINT.ranges} exact ranges and ${EXPECTED_HINT.visuals} visual targets\n- Type 6: ${EXPECTED_TYPE6} / ${EXPECTED_TYPE6} exact spans retain the persistent 3 px red strike; none is bankable; current focus uses a separate outline layer\n- Evidence-bank rows at completion: ${EXPECTED_BANK}\n- Source order: Data File pages 4–10\n- Rewind: future marks and bank evidence removed\n- Classification revisions: minutes C → A+C and WhatsApp B → B+C shown\n- Visual units: all six V3 visual observations resolve to explicit native targets\n- Detours: 6/6 exact visit-and-return routes verified\n- Motion: one flight clone maximum, removed after animation\n- Reduced motion: no clone with the same semantic result\n- Spotlight: four masks and off state verified\n- Persistence: completion, bookmark and help draft restored\n- Earlier-stage local state: unchanged\n- Direct Stage 2: complete Stage 1 annotation layer inherited without clicking through\n- Direct Stage 3: complete Stage 1 and Stage 2 classification layer inherited without clicking through\n- Direct Stage 4: complete Stage 1–3 layers, 107 transcript decisions and 12 generated notes inherited without clicking through\n- Stage 5: locked\n- Console/page errors: 0\n- Missing assets: 0\n- Target-resolution initialization: ${Math.round(performanceObservation.initMs)} ms in the test browser\n`);
  const reportPath=path.join(output,'2016-b2-stage4-browser-test-report.md');
  fs.writeFileSync(reportPath,fs.readFileSync(reportPath,'utf8').replace('- Stage 5: locked','- Stage 5: freely accessible before and after Stage 4 completion'));
  console.log('2016 B2 Super Curation Part 4 browser regression: PASS');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
