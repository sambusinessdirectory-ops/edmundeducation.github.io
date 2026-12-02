#!/usr/bin/env node

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium,firefox} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const output = path.resolve(__dirname,'../../tmp/2017-b2-stage4-screenshots');
fs.mkdirSync(output,{recursive:true});
for(const name of fs.readdirSync(output))if(name.endsWith('.png'))fs.unlinkSync(path.join(output,name));
const url = process.env.CURATION_URL || 'http://127.0.0.1:8766/paper3/2017-b2/?curation=1';

(async()=>{
  const browser = await chromium.launch({headless:true});
  try{
    const page = await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await page.evaluate(()=>localStorage.removeItem('edmund-paper3-2017-b2-curation'));
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});

    // Recover an inconsistent legacy session that retained Stage 4 progress
    // but lost all three prerequisite progress arrays.
    await page.evaluate(()=>{
      const saved=JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation'));
      const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
      Object.assign(saved.state,{
        currentStage:'data',dataStepId:stage4.steps[44].id,
        dataCompletedIds:stage4.steps.slice(0,44).map(step=>step.id),dataVisitedIds:stage4.steps.slice(0,45).map(step=>step.id),
        completedIds:[],categoryCompletedIds:[],podcastCompletedIds:[],heardCueIds:[],
        stageComplete:false,stage2Complete:false,stage3Complete:false,open:true
      });
      saved.schema=4;
      localStorage.setItem('edmund-paper3-2017-b2-curation',JSON.stringify(saved));
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});
    for (const stageId of ['instruction','categorize','podcast']) assert.equal(await page.locator(`[data-stage-id="${stageId}"] .curation-stage-status`).innerText(),'完成');
    const recovered=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')));
    assert.equal(recovered.schema,6);
    assert.equal(recovered.state.stage4PrerequisitesRecovered,true);
    assert.ok(recovered.state.completedIds.length>0);
    assert.ok(recovered.state.categoryCompletedIds.length>0);
    assert.ok(recovered.state.podcastCompletedIds.length>0);
    assert.ok(recovered.state.heardCueIds.length>0);
    assert.match(await page.locator('#notes-2017-mall').inputValue(),/40-metre waterfall/);

    await page.evaluate(()=>localStorage.removeItem('edmund-paper3-2017-b2-curation'));
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});

    // Stage 4 is cumulative even when Stages 1–3 are only partly complete.
    // Prove that every reached mark, classification, cue and progress count
    // survives a direct Stage 4 entry and reload.
    const partial = await page.evaluate(()=>{
      const saved=JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation'));
      const stage1=window.EDMUND_2017_B2_SUPER_CURATION_PART1;
      const stage2=window.EDMUND_2017_B2_SUPER_CURATION_PART2;
      const stage3=window.EDMUND_2017_B2_SUPER_CURATION_PART3;
      const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
      Object.assign(saved.state,{
        currentStage:'data',currentStepId:stage1.steps[6].id,completedIds:stage1.steps.slice(0,7).map(step=>step.id),stageComplete:false,
        categoryStepId:stage2.steps[4].id,categoryCompletedIds:stage2.steps.slice(0,5).map(step=>step.id),stage2Complete:false,
        podcastStepId:stage3.steps[5].id,podcastCompletedIds:stage3.steps.slice(0,6).map(step=>step.id),heardCueIds:stage3.podcastCues.slice(0,4).map(cue=>cue.id),stage3Complete:false,
        dataStepId:stage4.steps[0].id,dataCompletedIds:[],dataVisitedIds:[],stage4Complete:false,open:true
      });
      localStorage.setItem('edmund-paper3-2017-b2-curation',JSON.stringify(saved));
      return {stage1:stage1.steps.length,stage2:stage2.steps.length,cues:stage3.podcastCues.length};
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});
    assert.equal(await page.locator('[data-stage-id="instruction"] .curation-stage-status').innerText(),`7/${partial.stage1}`);
    assert.equal(await page.locator('[data-stage-id="categorize"] .curation-stage-status').innerText(),`5/${partial.stage2}`);
    assert.equal(await page.locator('[data-stage-id="podcast"] .curation-stage-status').innerText(),`4/${partial.cues} cues`);
    assert.ok(await page.locator('.curation-mark.is-revealed').count()>0);
    assert.equal(await page.locator('.curation-category-stamps').count(),5);
    assert.match(await page.locator('#notes-2017-jade-facts').inputValue(),/Completed in four years/);
    assert.match(await page.locator('#notes-2017-jade-problems').inputValue(),/litter on the beaches/);

    // Now seed completed Stages 1–3 and prove that completion, contracts and
    // Stage 3 notes remain visible in their original fields, but they do not
    // enter the Stage 4 evidence bank until their explicit reading steps.
    await page.evaluate(()=>{
      const saved=JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation'));
      const stage1=window.EDMUND_2017_B2_SUPER_CURATION_PART1;
      const stage2=window.EDMUND_2017_B2_SUPER_CURATION_PART2;
      const stage3=window.EDMUND_2017_B2_SUPER_CURATION_PART3;
      Object.assign(saved.state,{
        currentStepId:stage1.steps.at(-1).id,completedIds:stage1.steps.map(step=>step.id),stageComplete:true,
        categoryStepId:stage2.steps.at(-1).id,categoryCompletedIds:stage2.steps.map(step=>step.id),stage2Complete:true,
        podcastStepId:stage3.steps.at(-1).id,podcastCompletedIds:stage3.steps.map(step=>step.id),heardCueIds:stage3.podcastCues.map(cue=>cue.id),stage3Complete:true
      });
      localStorage.setItem('edmund-paper3-2017-b2-curation',JSON.stringify(saved));
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});
    for (const stageId of ['instruction','categorize','podcast']) assert.equal(await page.locator(`[data-stage-id="${stageId}"] .curation-stage-status`).innerText(),'完成');
    const cumulativeBank=await page.locator('#curation-contract-bank').innerText();
    for (const label of ['Stage 1 · 任務指示','Stage 2 · 資料分類']) assert.ok(cumulativeBank.includes(label),label);
    assert.ok(!cumulativeBank.includes('Stage 3 · 聆聽錄音'));
    assert.ok(await page.locator('.curation-category-stamps').count()>0);
    await page.waitForFunction(()=>document.querySelector('#notes-2017-mall').value.length>0&&document.querySelector('#notes-2017-island').value.length>0);
    assert.ok((await page.locator('#notes-2017-mall').inputValue()).length>0);
    assert.ok((await page.locator('#notes-2017-island').inputValue()).length>0);
    assert.equal(await page.locator('.curation-data-source-stamps b').count(),0);
    assert.doesNotMatch((await page.locator('.curation-data-source-stamps').allInnerTexts()).join(' '),/已確認|已更新|已修訂/);
    assert.doesNotMatch((await page.locator('.curation-source-stamps').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('aria-label')).join(' '))),/已確認|已更新/);
    assert.doesNotMatch((await page.locator('.curation-category-stamps').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('aria-label')).join(' '))),/已確認|已更新/);

    await page.evaluate(()=>localStorage.removeItem('edmund-paper3-2017-b2-curation'));
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});
    assert.equal(await page.locator('[data-stage-id="data"]').isEnabled(),true);
    assert.equal(await page.locator('[data-stage-id="writing"]').isEnabled(),true);
    const diagnostics=JSON.parse(await page.locator('#curation-stage4-diagnostics').textContent());
    const writingTotal=await page.evaluate(()=>window.EDMUND_2017_B2_STAGE5.steps.length);
    assert.deepEqual(diagnostics.unresolved,[]);
    assert.deepEqual(diagnostics.ambiguous,[]);
    assert.equal(diagnostics.authorityUnits,424);
    assert.equal(diagnostics.resolvedUnits,301);
    assert.equal(diagnostics.uniqueSourceSteps,230);
    assert.equal(diagnostics.sourceUnitSteps,220);
    assert.equal(diagnostics.routePairs,4);
    assert.equal(diagnostics.reviewSteps,2);
    assert.equal(diagnostics.podcastReadingSteps,9);
    assert.equal(diagnostics.duplicateUnitsMerged,7);
    assert.equal(diagnostics.activeRecordUnits,227);
    assert.equal(diagnostics.removedPreludeSteps,78);
    const type6Diagnostics=JSON.parse(await page.locator('#curation-type6-diagnostics').textContent());
    assert.deepEqual(type6Diagnostics,{authority:112,data:62,recording:50,dataResolved:62,recordingResolved:50,stage1Mapped:3,unresolved:[]});
    assert.equal(await page.locator('html').getAttribute('data-type6-coverage'),'passed');
    const mappedType6Ids=await page.locator('[data-type6-record-ids]').evaluateAll(nodes=>[...new Set(nodes.flatMap(node=>(node.dataset.type6RecordIds||'').split(/\s+/).filter(Boolean)))].sort());
    assert.equal(mappedType6Ids.length,112,'every Type 6 authority record has a red-strike target');

    // Exact regression for the reported contradictory state: jumping to the
    // final audit must not turn position 240/240 into a false completion claim.
    await page.evaluate(()=>{
      const saved=JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation'));
      const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
      Object.assign(saved.state,{
        currentStage:'data',dataStepId:stage4.steps.at(-1).id,
        dataCompletedIds:stage4.steps.slice(0,68).map(step=>step.id),
        dataVisitedIds:[...stage4.steps.slice(0,68).map(step=>step.id),stage4.steps.at(-1).id],
        stage4Complete:false,open:true
      });
      localStorage.setItem('edmund-paper3-2017-b2-curation',JSON.stringify(saved));
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#curation-dock').waitFor({state:'visible'});
    assert.equal(await page.locator('#curation-step-count').innerText(),'240 / 240');
    assert.equal(await page.locator('#curation-completion-count').innerText(),'68 已完成');
    assert.equal(await page.locator('[data-stage-id="data"] .curation-stage-status').innerText(),'68/240 已完成');
    assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),`0/${writingTotal}`);
    assert.match(await page.locator('#curation-next').innerText(),/尚有 171 步未完成/);
    await page.screenshot({path:path.join(output,'00-reported-final-position-incomplete.png')});
    await page.locator('[data-stage-id="writing"]').click();
    assert.equal(await page.locator('#curation-writing-workspace').isVisible(),true);
    assert.equal(await page.locator('#curation-writing-step-count').innerText(),`1 / ${writingTotal}`);
    assert.equal(await page.locator('[data-stage-id="writing"]').getAttribute('aria-current'),'step');
    for(const stageId of ['instruction','categorize','podcast','data'])assert.equal(await page.locator(`[data-stage-id="${stageId}"] .curation-stage-status`).innerText(),'完成');
    const promoted=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
    assert.equal(promoted.stage4Complete,true);
    assert.equal(promoted.dataCompletedIds.length,240);
    await page.locator('[data-stage-id="instruction"]').click();
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#curation-reset').click();
    await page.locator('[data-stage-id="data"]').click();
    assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 240$/);
    assert.equal(await page.locator('#curation-title').innerText(),'“Email from Norman Kwok to Activities and Engineering Teams, 2 March”');
    const firstStage4Id=await page.evaluate(()=>window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps[0].id);
    assert.ok((await page.locator('.curation-data-inline.curation-data-current').first().getAttribute('data-curation-step-ids')).includes(firstStage4Id));
    assert.ok(await page.locator('.curation-data-inline.curation-data-current').count()>0);
    assert.equal(await page.locator('.curation-data-focus-layer,.curation-data-ink-layer').count(),0);
    await page.screenshot({path:path.join(output,'01-fresh-entry.png')});

    // Regression: at 2/240, later Type 6 decisions must not leak onto the
    // document. Only the three Stage 1 rejections plus Type 6 records authored
    // by the first two Stage 4 steps may be visible.
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('#curation-step-count').innerText(),'2 / 240');
    const earlyType6=await page.evaluate(()=>{
      const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
      const stage4Type6=new Set(stage4.steps.flatMap(step=>(step.records||[]).filter(record=>record.type===6).map(record=>record.id)));
      const expected=new Set();
      for(const step of stage4.steps.slice(0,2)) for(const record of step.records||[]) if(record.type===6) expected.add(record.id);
      const visible=new Set();
      for(const node of document.querySelectorAll('[data-type6-record-ids].is-revealed')){
        for(const id of (node.dataset.type6RecordIds||'').split(/\s+/).filter(Boolean)) if(stage4Type6.has(id)) visible.add(id);
      }
      return {expected:[...expected].sort(),visible:[...visible].sort()};
    });
    assert.deepEqual(earlyType6.visible,earlyType6.expected,'Stage 4 step 2 exposes a future red strike');
    await page.screenshot({path:path.join(output,'01b-step-2-no-future-red-strikes.png')});
    await page.locator('#curation-prev').click();
    await page.locator('#curation-step-jump').click();
    assert.equal(await page.locator('.curation-picker-option').count(),240);
    await page.locator('#curation-picker-close').click();

    const runtimeAudit = await page.evaluate(()=>window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps.map(step=>({
      index:step.index,id:step.id,kind:step.kind,title:step.title,quote:step.quote,translation:step.translation,inlineTargetCount:step.inlineTargets?.length || 0,
      sourceId:step.sourceId,readerPage:step.readerPage,printedPage:step.printedPage,selector:step.selector || null,matchMode:step.matchMode || null,
      tasks:step.tasks,types:step.types,obsolete:step.obsolete === true,provisional:step.provisional === true,updatesLater:step.updatesLater === true,replacesEarlier:step.replacesEarlier === true,
      addToBank:step.addToBank === true,bankEntries:(step.bankEntries||[]).map(item=>({id:item.id,task:item.task,text:item.text,recordId:item.recordId})),
      routeId:step.routeId || null,routeTo:step.routeTo || null,returnTo:step.returnTo || null,recordIds:step.records.map(record=>record.id)
    })));
    fs.writeFileSync(path.resolve(__dirname,'../../tmp/2017-b2-stage4-runtime-audit.json'),JSON.stringify(runtimeAudit,null,2));
    const runtime = runtimeAudit.map(step=>({...step,records:step.recordIds.length}));
    const expectedSourceRuns=[
      ['df-concept-email',0,14],['df-concept-plan',15,19],['df-mari-email',20,38],['df-ripple-email',39,59],
      ['df-norman-query',60,71],['df-alison-reply',72,88],['df-forwarding-email',89,96],['df-skype-chat',97,132],
      ['df-real-estate-article',137,155],['df-flora-extract',156,168],['df-team-minutes',176,217],['df-mariana-profile',218,238]
    ];
    assert.equal(runtime.length,240);
    assert.deepEqual(runtime.slice(133,136).map(step=>step.kind),['podcast-reading','podcast-reading','podcast-reading']);
    assert.deepEqual(runtime.slice(133,136).map(step=>step.tasks[0]),['A','A','A']);
    assert.equal(runtime[136].id,'2017-review-stage3-task-a-mall');
    assert.deepEqual(runtime.slice(169,175).map(step=>step.kind),Array(6).fill('podcast-reading'));
    assert.deepEqual(runtime.slice(169,175).map(step=>step.tasks[0]),Array(6).fill('B'));
    assert.equal(runtime[175].id,'2017-review-stage3-task-b-island');
    assert.equal(runtime[239].id,'2017-data-final-verification');
    for(const [sourceId,start,end] of expectedSourceRuns){
      const substantive=runtime.map((step,index)=>({step,index})).filter(({step})=>step.sourceId===sourceId&&!['route','return','review','podcast-reading','complete'].includes(step.kind));
      assert.ok(substantive.length>0,sourceId);
      assert.equal(substantive[0].index,start,`${sourceId} starts at approved position`);
      assert.ok(substantive.at(-1).index<=end,`${sourceId} ends within approved continuous run`);
      assert.ok(substantive.every(({index},offset)=>offset===0||index>substantive[offset-1].index),`${sourceId} retains source order`);
      assert.ok(runtime.slice(start,end+1).every(step=>step.sourceId===sourceId||['route','return'].includes(step.kind)),`${sourceId} is not split by another unread source`);
    }
    const firstRead=new Map();
    runtime.forEach((step,index)=>{if(!firstRead.has(step.sourceId)&&!['route','return','review','podcast-reading','complete'].includes(step.kind))firstRead.set(step.sourceId,index);});
    for(const step of runtime.filter(item=>item.kind==='route')) assert.ok(step.routeTo==='df-listening-sheet'||firstRead.get(step.routeTo)<step.index,`${step.id} only visits already-read evidence`);
    assert.deepEqual(runtime.filter(step=>step.kind==='route').map(step=>step.routeId),[
      '2017-route-forwarded-email-to-listening','2017-route-alison-to-ripple-claim','2017-route-minutes-to-coral-donation','2017-route-profile-to-minutes-decision'
    ]);
    assert.equal(runtime.filter(step=>step.recordIds.length&&step.matchMode==='contextual-authority').length,0);
    assert.equal(runtime.filter(step=>step.recordIds.length&&step.matchMode!=='visual-authority'&&step.inlineTargetCount===0).length,0);
    const goto = async index => { await page.locator('#curation-step-jump').click(); await page.locator('.curation-picker-option').nth(index).click(); };

    // Stage 3 obtains the notes; Stage 4 must read and curate each relevant
    // argument before it appears as Stage 4 evidence for Stage 5.
    await goto(132);
    const taskABeforePodcast=Number((await page.locator('[data-contract-count="A"]').innerText()).match(/\d+/)[0]);
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('#curation-step-count').innerText(),'134 / 240');
    assert.match(await page.locator('#curation-type').innerText(),/錄音論點閱讀 · Task A/);
    assert.match(await page.locator('#curation-explanation').innerText(),/Stage 3 筆記/);
    assert.equal(await page.locator('[data-replay-cue="2017-cue-mall-waterfall-forty-metres"]').locator('xpath=ancestor::details').getAttribute('open'),'');
    assert.equal(Number((await page.locator('[data-contract-count="A"]').innerText()).match(/\d+/)[0]),taskABeforePodcast+1);
    await goto(168);
    const taskBBeforePodcast=Number((await page.locator('[data-contract-count="B"]').innerText()).match(/\d+/)[0]);
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('#curation-step-count').innerText(),'170 / 240');
    assert.match(await page.locator('#curation-type').innerText(),/錄音論點閱讀 · Task B/);
    assert.equal(Number((await page.locator('[data-contract-count="B"]').innerText()).match(/\d+/)[0]),taskBBeforePodcast+1);
    const shotKind = async (number,predicate,name) => { const index=runtime.findIndex(predicate); assert.ok(index>=0,name); await goto(index); await page.screenshot({path:path.join(output,`${String(number).padStart(2,'0')}-${name}.png`)}); return index; };
    await shotKind(2,s=>s.types?.includes(1),'type-1-task-a');
    await shotKind(3,s=>s.types?.includes(2),'type-2-task-b');
    await shotKind(4,s=>s.types?.includes(3),'type-3-task-c');
    await shotKind(5,s=>s.types?.includes(4),'type-4-semantic');
    await shotKind(6,s=>s.types?.includes(5),'type-5-update');
    await shotKind(7,s=>s.types?.includes(6),'type-6-noise');
    await shotKind(8,s=>s.tasks?.length>1,'multi-task');
    const routeIndex=await shotKind(9,s=>s.kind==='route','route-visit');
    await page.locator('#curation-next').click();
    assert.equal(runtime[routeIndex+1].kind,'return');
    await page.screenshot({path:path.join(output,'10-route-return.png')});
    await shotKind(11,s=>s.obsolete||s.replacesEarlier,'classification-revision');

    // The authored clause is the spotlight geometry; its containing paragraph
    // must not be treated as the selected source unit.
    const clauseIndex=runtime.findIndex(step=>step.recordIds.includes('2017-fact-056-this-butterfly-is-quite-common-in-asia'));
    assert.ok(clauseIndex>=0);
    await goto(clauseIndex);
    const clauseGeometry=await page.evaluate(()=>{
      const step=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps.find(item=>item.records.some(record=>record.id==='2017-fact-056-this-butterfly-is-quite-common-in-asia'));
      const rects=step.inlineTargets.flatMap(target=>[...target.getClientRects()]);
      const left=Math.min(...rects.map(rect=>rect.left)),right=Math.max(...rects.map(rect=>rect.right));
      const top=Math.min(...rects.map(rect=>rect.top)),bottom=Math.max(...rects.map(rect=>rect.bottom));
      const paragraph=step.inlineTargets[0].closest('p').getBoundingClientRect();
      return {inline:{width:right-left,height:bottom-top},paragraph:{width:paragraph.width,height:paragraph.height},matchMode:step.matchMode,paragraphCurrent:step.inlineTargets[0].closest('p').classList.contains('curation-current')};
    });
    assert.equal(clauseGeometry.matchMode,'exact-normalized');
    assert.equal(clauseGeometry.paragraphCurrent,false);
    assert.ok(clauseGeometry.inline.width < clauseGeometry.paragraph.width || clauseGeometry.inline.height < clauseGeometry.paragraph.height);

    // The first two-column Mariana authority line is four exact label ranges. The
    // profile container and its descriptive paragraphs must never be painted.
    const marianaLabelsIndex=runtime.findIndex(step=>step.recordIds.includes('2017-fact-230-early-years-discography-career-personal-life'));
    assert.ok(marianaLabelsIndex>=0);
    await goto(marianaLabelsIndex);
    const marianaHighlight=await page.evaluate(()=>{
      const step=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps.find(item=>item.records.some(record=>record.id==='2017-fact-230-early-years-discography-career-personal-life'));
      const profile=document.querySelector('#page-5 .profile-columns');
      return {
        inlineTargetCount:step.inlineTargets.length,
        currentInlineCount:profile.querySelectorAll('.curation-data-inline.curation-data-current').length,
        profileCurrent:profile.classList.contains('curation-data-current')||profile.classList.contains('curation-current'),
        overlayCount:document.querySelectorAll('.curation-data-focus-layer,.curation-data-ink-layer').length
      };
    });
    assert.deepEqual(marianaHighlight,{inlineTargetCount:4,currentInlineCount:4,profileCurrent:false,overlayCount:0});
    await page.screenshot({path:path.join(output,'15-mariana-exact-line-ranges.png')});

    const bankIndex=runtime.findIndex((s,index)=>index>100&&s.tasks?.includes('A'));
    await goto(bankIndex);
    assert.ok(Number((await page.locator('[data-contract-count="A"]').innerText()).match(/\d+/)[0])>0);
    await page.screenshot({path:path.join(output,'12-progressive-evidence-bank.png')});
    const beforeRewind=await page.locator('[data-contract-count="A"]').innerText();
    await goto(13);
    const afterRewind=await page.locator('[data-contract-count="A"]').innerText();
    assert.notEqual(beforeRewind,afterRewind);
    assert.equal(afterRewind,'0 項');

    await page.locator('#curation-spotlight').uncheck();
    await page.screenshot({path:path.join(output,'13-spotlight-off.png')});
    const rippleCastleIndex=runtime.findIndex(step=>step.recordIds.includes('2017-fact-100-i-agree-with-mari-about-the-castle'));
    assert.ok(rippleCastleIndex>=0);
    await goto(rippleCastleIndex);
    const rippleCastleHighlight=await page.evaluate(()=>{
      const step=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps.find(item=>item.records.some(record=>record.id==='2017-fact-100-i-agree-with-mari-about-the-castle'));
      const paragraph=step.inlineTargets[0].closest('p');
      return {
        text:step.inlineTargets.map(target=>target.textContent).join(''),
        inlineTargetCount:step.inlineTargets.length,
        currentInlineCount:paragraph.querySelectorAll('.curation-data-inline.curation-data-current').length,
        paragraphCurrent:paragraph.classList.contains('curation-data-current')||paragraph.classList.contains('curation-current'),
        overlayCount:document.querySelectorAll('.curation-data-focus-layer,.curation-data-ink-layer').length
      };
    });
    assert.match(rippleCastleHighlight.text,/I agree with Mari about the castle/);
    assert.ok(rippleCastleHighlight.inlineTargetCount>0);
    assert.equal(rippleCastleHighlight.currentInlineCount,rippleCastleHighlight.inlineTargetCount);
    assert.equal(rippleCastleHighlight.paragraphCurrent,false);
    assert.equal(rippleCastleHighlight.overlayCount,0);
    await page.screenshot({path:path.join(output,'18-ripple-castle-no-spotlight-inline.png')});
    await page.locator('#curation-spotlight').check();
    await page.evaluate(()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',altKey:true,bubbles:true})));
    assert.equal(await page.locator('#curation-step-count').innerText(),`${rippleCastleIndex+2} / 240`);

    await goto(0);
    const started=Date.now();
    for(let index=0;index<239;index+=1) await page.locator('#curation-next').click();
    const traversalMs=Date.now()-started;
    assert.match(await page.locator('#curation-step-count').innerText(),/^240 \/ 240$/);
    assert.equal(await page.locator('#curation-next').isEnabled(),true);
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('[data-stage-id="data"] .curation-stage-status').innerText(),'完成');
    assert.equal(await page.locator('[data-stage-id="writing"]').isEnabled(),true);
    assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),`0/${writingTotal}`);
    assert.doesNotMatch(await page.locator('#curation-stage').innerText(),/尚未實作/);
    let saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')));
    assert.equal(saved.schema,6);
    assert.equal(saved.state.stage4Complete,true);
    assert.equal(saved.state.dataCompletedIds.length,240);
    assert.equal(saved.state.dataVisitedIds.length,240);
    assert.equal(Object.keys(saved.state.dataClassificationRevisions).length,17);
    await page.screenshot({path:path.join(output,'14-stage4-complete-stage5-ready.png')});

    await page.locator('[data-stage-id="writing"]').click();
    await page.locator('#curation-writing-dock').waitFor({state:'visible'});
    assert.equal(await page.locator('#curation-writing-step-count').innerText(),`1 / ${writingTotal}`);
    assert.equal(await page.locator('#curation-writing-title').innerText(),'Stage 5 · 三項寫作');
    await page.locator('[data-stage-id="data"]').click();
    await page.locator('#curation-dock').waitFor({state:'visible'});

    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('[data-stage-id="data"]').click();
    assert.match(await page.locator('#curation-step-count').innerText(),/^240 \/ 240$/);
    assert.equal(await page.locator('#curation-next').innerText(),'Stage 4 已完成 ✓');

    // Rewind Stage 4 to an early step and explicitly clear Stage 4 completion.
    // Rejection marks must obey the same canonical step boundary as accepted
    // evidence; later red strikes must disappear on rewind.
    await page.evaluate(()=>{
      const saved=JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation'));
      const stage1=window.EDMUND_2017_B2_SUPER_CURATION_PART1;
      const stage2=window.EDMUND_2017_B2_SUPER_CURATION_PART2;
      const stage3=window.EDMUND_2017_B2_SUPER_CURATION_PART3;
      const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
      Object.assign(saved.state,{
        currentStage:'data',currentStepId:stage1.steps.at(-1).id,completedIds:stage1.steps.map(step=>step.id),stageComplete:true,
        categoryStepId:stage2.steps.at(-1).id,categoryCompletedIds:stage2.steps.map(step=>step.id),stage2Complete:true,
        podcastStepId:stage3.steps.at(-1).id,podcastCompletedIds:stage3.steps.map(step=>step.id),heardCueIds:stage3.podcastCues.map(cue=>cue.id),stage3Complete:true,
        dataStepId:stage4.steps[81].id,dataCompletedIds:stage4.steps.slice(0,81).map(step=>step.id),dataVisitedIds:stage4.steps.slice(0,82).map(step=>step.id),stage4Complete:false
      });
      localStorage.setItem('edmund-paper3-2017-b2-curation',JSON.stringify(saved));
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('[data-stage-id="data"]').click();
    await goto(81);
    assert.equal(await page.locator('#curation-step-count').innerText(),'82 / 240');
    const visibleType6=await page.locator('[data-type6-record-ids]').evaluateAll((nodes,limit)=>{
      const byId=new Map();
      for(const node of nodes){
        const ids=(node.dataset.type6RecordIds||'').split(/\s+/).filter(Boolean);
        const visible=node.classList.contains('is-revealed');
        for(const id of ids) byId.set(id,(byId.get(id)||false)||visible);
      }
      const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
      const stage4Type6=new Set(stage4.steps.flatMap(step=>(step.records||[]).filter(record=>record.type===6).map(record=>record.id)));
      const expected=new Set();
      for(const step of stage4.steps.slice(0,limit+1)) for(const record of step.records||[]) if(record.type===6) expected.add(record.id);
      return {total:byId.size,visible:[...byId].filter(([id,shown])=>shown&&stage4Type6.has(id)).map(([id])=>id).sort(),expected:[...expected].sort()};
    },81);
    assert.equal(visibleType6.total,112);
    assert.deepEqual(visibleType6.visible,visibleType6.expected,'rewind exposes future Type 6 authority');
    assert.ok(visibleType6.visible.length<112,'rewind should hide later red strikes');
    await page.screenshot({path:path.join(output,'19-progressive-type6-red-strikes.png')});

    // Firefox must show the same exact authored sentence framing without
    // relying on CSS Custom Highlight painting.
    const firefoxBrowser=await firefox.launch({headless:true});
    try{
      const firefoxPage=await firefoxBrowser.newPage({viewport:{width:1680,height:1050},reducedMotion:'no-preference'});
      const firefoxErrors=[];
      firefoxPage.on('pageerror',error=>firefoxErrors.push(error.message));
      await firefoxPage.goto(url,{waitUntil:'domcontentloaded'});
      await firefoxPage.evaluate(()=>localStorage.removeItem('edmund-paper3-2017-b2-curation'));
      await firefoxPage.reload({waitUntil:'domcontentloaded'});
      await firefoxPage.locator('[data-stage-id="data"]').click();
      const firstFocus=firefoxPage.locator('.curation-data-inline.curation-data-current');
      assert.ok(await firstFocus.count()>0);
      const firefoxFirstId=await firefoxPage.evaluate(()=>window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps[0].id);
      assert.ok((await firstFocus.first().getAttribute('data-curation-step-ids')).includes(firefoxFirstId));
      assert.equal(await firstFocus.first().evaluate(node=>getComputedStyle(node).animationName),'curation-data-inline-focus');
      const legibility=await firstFocus.first().evaluate(node=>({boxShadow:getComputedStyle(node).boxShadow,color:getComputedStyle(node).color,overlayCount:document.querySelectorAll('.curation-data-focus-layer,.curation-data-ink-layer').length}));
      assert.notEqual(legibility.boxShadow,'none');
      assert.notEqual(legibility.color,'rgba(0, 0, 0, 0)');
      assert.equal(legibility.overlayCount,0);
      await firefoxPage.screenshot({path:path.join(output,'16-firefox-first-line-frame.png')});
      const firstId=await firstFocus.first().getAttribute('data-curation-step-ids');
      await firefoxPage.locator('#curation-next').click();
      assert.notEqual(await firefoxPage.locator('.curation-data-inline.curation-data-current').first().getAttribute('data-curation-step-ids'),firstId);
      const multilineIndex=await firefoxPage.evaluate(()=>window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps.findIndex(step=>{
        const keys=(step.inlineTargets||[]).flatMap(target=>[...target.getClientRects()]).filter(rect=>rect.width>1&&rect.height>1)
          .map(rect=>[rect.left,rect.top,rect.width,rect.height].map(value=>Math.round(value*2)/2).join(':'));
        return new Set(keys).size>1;
      }));
      assert.ok(multilineIndex>=0);
      await firefoxPage.locator('#curation-step-jump').click();
      await firefoxPage.locator('.curation-picker-option').nth(multilineIndex).click();
      const authoredLineCount=await firefoxPage.evaluate(index=>{
        const step=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4.steps[index];
        const keys=step.inlineTargets.flatMap(target=>[...target.getClientRects()]).filter(rect=>rect.width>1&&rect.height>1)
          .map(rect=>[rect.left,rect.top,rect.width,rect.height].map(value=>Math.round(value*2)/2).join(':'));
        return new Set(keys).size;
      },multilineIndex);
      assert.ok(authoredLineCount>1);
      assert.ok(await firefoxPage.locator('.curation-data-inline.curation-data-current').count()>0);
      await firefoxPage.screenshot({path:path.join(output,'17-firefox-multiline-frame.png')});
      assert.deepEqual(firefoxErrors,[]);
    }finally{await firefoxBrowser.close();}

    assert.equal((await fs.promises.readdir(output)).filter(name=>name.endsWith('.png')).length,21);
    assert.deepEqual(errors,[]);
    const summary={ok:true,browsers:['chromium','firefox'],steps:240,resolvedUnits:301,activeRecordUnits:227,removedPreludeSteps:78,type6AuthorityUnits:112,type6DataUnits:62,type6RecordingUnits:50,type6Progressive:true,routes:4,reviews:2,screenshots:21,traversalMs,output};
    fs.writeFileSync(path.join(output,'test-summary.json'),JSON.stringify(summary,null,2));
    console.log(JSON.stringify(summary,null,2));
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
