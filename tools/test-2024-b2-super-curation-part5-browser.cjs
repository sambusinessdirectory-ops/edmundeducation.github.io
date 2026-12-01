const fs=require('fs');
const path=require('path');
const http=require('http');
const assert=require('node:assert/strict');
const {chromium}=require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const root=path.resolve(__dirname,'..');
const output=process.env.CURATION_SCREENSHOT_DIR||path.join(root,'work','2024-b2-part5-artifacts');
fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.m4a':'audio/mp4'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!file.startsWith(root+'/'))return res.writeHead(403).end();fs.readFile(file,(error,data)=>{if(error)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':data.length});res.end(data);});});
const shot=(page,name)=>page.screenshot({path:path.join(output,name),fullPage:false});
const jump=async(page,query)=>{await page.locator('#curation-step-jump').click();await page.locator('#curation-picker-search').fill(query);const option=page.locator('.curation-picker-option:visible').first();await option.waitFor();await option.click();};

(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1728,height:1117},reducedMotion:'reduce'}),errors=[],missingResponses=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',message=>{if(message.type()==='error'&&!message.text().includes('Failed to load resource'))errors.push(message.text());});
    page.on('response',response=>{if(response.status()===404)missingResponses.push(response.url());});
    await page.route('https://**/*',route=>route.abort());
    const url=`http://127.0.0.1:${server.address().port}/paper3/2024-b2/index.html?curation=1`;
    await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
    assert.equal(await page.locator('.curation-stage-item').count(),5);
    assert.equal(await page.locator('.curation-stage-item:disabled').count(),0,'all five stages must be freely accessible');
    await page.evaluate(()=>{const stage1=window.EDMUND_2024_B2_SUPER_CURATION_PART1,stage2=window.EDMUND_2024_B2_SUPER_CURATION_PART2,stage3=window.EDMUND_2024_B2_SUPER_CURATION_PART3,stage4=window.EDMUND_2024_B2_STAGE4,stage5=window.EDMUND_2024_B2_STAGE5;localStorage.setItem('edmund-paper3-2024-b2-curation',JSON.stringify({schema:6,state:{open:true,activeStage:'writing',sequenceVersion:stage1.version,currentStepId:stage1.steps.at(-1).id,completedIds:stage1.steps.map(item=>item.id),bookmarks:[stage1.steps[2].id],stageComplete:true,categorySequenceVersion:stage2.version,categoryCurrentId:stage2.documents.at(-1).id,categoryCompletedIds:stage2.documents.map(item=>item.id),categoryBookmarks:[stage2.documents[1].id],categorySelections:{[stage2.documents[0].id]:{currentTasks:stage2.documents[0].initialTasks,currentExcluded:false,revisionSeen:true}},categoryStageComplete:true,podcastSequenceVersion:stage3.version,podcastCurrentId:'podcast-complete',podcastCompletedIds:[...stage3.cues.map(item=>`cue-${item.id}`),'podcast-complete'],podcastBookmarks:[`cue-${stage3.cues[0].id}`],podcastPlaybackTime:stage3.audio.duration,podcastStageComplete:true,dataSequenceVersion:stage4.version,dataCurrentId:stage4.steps.at(-1).id,dataCompletedIds:stage4.steps.map(item=>item.id),dataVisitedIds:stage4.steps.map(item=>item.id),dataEvidenceBankIds:stage4.evidence.filter(item=>item.addToBank).map(item=>item.id),dataReachedEvidenceIds:stage4.evidence.map(item=>item.id),dataBookmarks:[stage4.steps[5].id],dataEvidenceFilter:'C',dataStageComplete:true,writingSequenceVersion:stage5.version,writingCurrentId:stage5.steps[0].id}}));});
    await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
    await page.locator('[data-stage-id="writing"]').click();
    await page.locator('#curation-writing-workspace').waitFor({state:'visible'});
    assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 127$/);
    assert.equal(await page.locator('[data-writing-task]').count(),3);
    assert.equal(await page.locator('.curation-writing-task[data-task="A"] .curation-model-unit:visible').count(),8,'the complete Task A essay must be visible from its overview');
    assert.equal(await page.locator('.curation-writing-task[data-task="A"] .curation-writing-model-label').innerText(),'Task A · 完整參考範文');
    assert.equal(await page.locator('.curation-writing-authority').count(),0,'the removed authority banner must not be created');
    assert.equal(await page.locator('#curation-type').isHidden(),true,'Stage 5 must not create the removed authority/type label');
    for(const selector of ['.curation-mark.is-revealed','.curation-category-stamp','.curation-podcast-field-stamp','.curation-data-mark.is-revealed'])assert.ok(await page.locator(selector).count()>0,`Stage 1–4 progress annotation missing in Stage 5: ${selector}`);
    for(const selector of ['[data-writing-plan]','[data-writing-draft]','[data-writing-check]','[data-reveal-model]','[data-writing-compare]','[data-writing-transfer]'])assert.equal(await page.locator(selector).count(),0,`${selector} must be removed`);
    const forbidden=['Planning notes','Your independent draft','locally saved','Task fulfilment','Draft first','Reveal teacher-created draft model','Compare decisions, not wording','Transfer my Task','精準度與限制','教師擬寫參考範文（高水平目標；非官方 HKEAA 答案）','2024_B2_Full_Marks_Target_Model_Essays.md','項已核實原文支援'];
    const text=await page.locator('body').innerText();for(const copy of forbidden)assert.equal(text.includes(copy),false,`removed interface copy remains: ${copy}`);
    const priorProgress=await page.evaluate(()=>{const state=JSON.parse(localStorage.getItem('edmund-paper3-2024-b2-curation')).state,keys=['currentStepId','completedIds','bookmarks','stageComplete','categoryCurrentId','categoryCompletedIds','categoryBookmarks','categorySelections','categoryStageComplete','podcastCurrentId','podcastCompletedIds','podcastBookmarks','podcastHeard','podcastGenerated','podcastPlaybackTime','podcastStageComplete','dataCurrentId','dataCompletedIds','dataVisitedIds','dataReachedEvidenceIds','dataEvidenceBankIds','dataBookmarks','dataSourceStamps','dataClassificationRevisions','dataEvidenceFilter','dataStageComplete'];return Object.fromEntries(keys.map(key=>[key,state[key]]));});
    await shot(page,'01-stage5-task-a-overview.png');

    await jump(page,'2024-writing-a-model-unit-a-s2');
    assert.equal(await page.locator('[data-model-unit="A-S2"]').getAttribute('aria-hidden'),'false');
    assert.equal(await page.locator('.curation-model-unit.is-current').count(),1);
    assert.equal(await page.locator('.curation-model-unit.is-current .curation-writing-structure').first().evaluate(node=>getComputedStyle(node).backgroundColor),'rgb(232, 218, 250)','sentence structure must use the reference pale-purple grammar');
    for(const label of ['寫作功能','形式與語意','可遷移句型'])assert.ok((await page.locator('#curation-step-actions').innerText()).includes(label),`missing TC guide label ${label}`);
    assert.equal((await page.locator('#curation-step-actions').innerText()).includes('精準度與限制'),false,'the precision/limitation field must be removed');
    const firstA2Evidence=await page.evaluate(()=>window.EDMUND_2024_B2_STAGE5.tasks.A.units.find(unit=>unit.id==='A-S2').evidenceIds[0]);
    const firstA2Bank=page.locator(`[data-revisit-evidence="${firstA2Evidence}"]`).locator('xpath=..');
    assert.equal(await firstA2Bank.evaluate(node=>node.classList.contains('curation-bank-used')),false,'model sentence must not consume evidence before its source-use step');
    await shot(page,'02-task-a-sentence-guide.png');
    const essayScroll=await page.evaluate(()=>scrollY);
    await page.locator('#curation-next').click();
    assert.equal(await page.locator('.curation-writing-source-card').isVisible(),true);
    assert.match(await page.locator('#curation-writing-source-title').innerText(),/原文取證與改寫/);
    assert.equal(await page.locator('#curation-writing-source-preview .paper-page').count(),1,'data evidence must open in a bounded original-page preview');
    assert.ok(Math.abs((await page.evaluate(()=>scrollY))-essayScroll)<2,'source preview must not scroll away from the model essay');
    assert.equal(await firstA2Bank.evaluate(node=>node.classList.contains('curation-bank-used')),true,'source-use step must consume the matching evidence-bank line');
    assert.match(await firstA2Bank.locator('.curation-bank-ink').evaluate(node=>getComputedStyle(node).backgroundImage),/199, 34, 44|c7222c/i,'used evidence must receive the red bank strike');
    const previewInk=page.locator('#curation-writing-source-preview .curation-writing-source-new').first();
    assert.equal(await previewInk.count(),1,'preview must identify the exact original source');
    assert.match(await previewInk.evaluate(node=>getComputedStyle(node).backgroundImage),/36, 111, 189|246fbd/i,'original source use must receive navy ink');
    assert.match(await page.locator('#curation-writing-source-transform').innerText(),/^證據用法：/);
    await shot(page,'03-source-reference.png');
    await page.locator('#curation-writing-source-return').click();
    assert.equal(await page.locator('.curation-writing-source-card').isVisible(),false);
    assert.match(await page.locator('#curation-title').innerText(),/返回完整範文 A-S2/);
    await shot(page,'04-return-to-model.png');

    for(const task of ['B','C']){await page.locator(`[data-writing-task="${task}"]`).click();assert.match(await page.locator('#curation-stage-focus').innerText(),new RegExp(`Task ${task}`));assert.equal(await page.locator(`.curation-writing-task[data-task="${task}"]`).isVisible(),true);}
    await shot(page,'05-task-c-overview.png');
    const bankStatuses=await page.locator('.curation-evidence-model-status').allInnerTexts();
    assert.ok(bankStatuses.length>0,'writing evidence bank must render');
    for(const status of bankStatuses)assert.ok(['已到達證據（本範文未使用）','已到達證據（尚未取用）','已在範文取用','本步取用：核對右側紅線與原文藍線'].includes(status),`English or unknown bank status: ${status}`);
    await jump(page,'2024-writing-c-source-reference-c-s5-1');
    assert.equal(await page.locator('#curation-writing-source-preview .curation-writing-transcript-preview').count(),1,'podcast evidence must open in the bounded transcript preview');
    assert.equal(await page.locator('[data-revisit-evidence="cue-fishing-beaches"]').locator('xpath=..').evaluate(node=>node.classList.contains('curation-bank-used')),true,'podcast evidence must join the same red-strike bank grammar');
    await shot(page,'05b-podcast-source-reference.png');

    const audit=await page.evaluate(()=>({steps:window.__EDMUND_2024_B2_CURATION_AUDIT__.stage5StepCount,units:window.__EDMUND_2024_B2_CURATION_AUDIT__.stage5ModelUnitCount,ledger:window.__EDMUND_2024_B2_CURATION_AUDIT__.stage5LedgerCounts(),references:window.__EDMUND_2024_B2_CURATION_AUDIT__.stage5SourceTargetAudit()}));
    assert.equal(audit.steps,127);assert.equal(audit.units,27);assert.deepEqual(audit.ledger,{A:8,B:9,C:9});assert.equal(audit.references.length,48);assert.equal(audit.references.filter(item=>!item.resolved).length,0,'every source route must resolve');
    await page.locator('#curation-spotlight').check();await shot(page,'06-spotlight-view.png');await page.locator('#curation-spotlight').uncheck();
    await jump(page,'2024-writing-stage-complete');await shot(page,'07-stage5-complete.png');await page.locator('#curation-next').click();
    assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),'完成');
    assert.equal(await page.locator('#curation-next').isDisabled(),true);
    await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
    const restoredProgress=await page.evaluate(keys=>{const state=JSON.parse(localStorage.getItem('edmund-paper3-2024-b2-curation')).state;return Object.fromEntries(keys.map(key=>[key,state[key]]));},Object.keys(priorProgress));
    assert.deepEqual(restoredProgress,priorProgress,'Stage 5 navigation/reload must preserve every saved Stage 1–4 progress field');

    const navContext=await browser.newContext({viewport:{width:1728,height:1117},reducedMotion:'reduce'}),nav=await navContext.newPage(),navErrors=[];
    nav.on('pageerror',error=>navErrors.push(error.message));await nav.route('https://**/*',route=>route.abort());await nav.goto(url,{waitUntil:'domcontentloaded'});await nav.locator('#curation-dock').waitFor({state:'visible'});
    const priorKeys=['currentStepId','completedIds','stageComplete','categoryCurrentId','categoryCompletedIds','categorySelections','categoryStageComplete','podcastCurrentId','podcastCompletedIds','podcastHeard','podcastGenerated','podcastPlaybackTime','podcastStageComplete','dataCurrentId','dataCompletedIds','dataReachedEvidenceIds','dataEvidenceBankIds','dataStageComplete'];
    const freshProgress=await nav.evaluate(keys=>{const state=JSON.parse(localStorage.getItem('edmund-paper3-2024-b2-curation')).state;return Object.fromEntries(keys.map(key=>[key,state[key]]));},priorKeys);
    await nav.locator('[data-stage-id="categorize"]').click();
    assert.equal(await nav.locator('.curation-mark.is-revealed').count(),await nav.locator('.curation-mark').count(),'direct Stage 2 must inherit every Stage 1 mark');
    assert.ok(await nav.locator('.curation-source-stamps').count()>0,'direct Stage 2 must inherit the complete Stage 1 source route');
    await nav.locator('[data-stage-id="podcast"]').click();
    const expectedStage2=await nav.evaluate(()=>{const docs=window.EDMUND_2024_B2_SUPER_CURATION_PART2.documents;return {stamps:docs.filter(doc=>!(doc.requiresDecision?doc.possibleRevisedExcluded:doc.initiallyExcluded)&&(doc.requiresDecision?doc.possibleRevisedTasks:doc.initialTasks).length).length,excluded:docs.filter(doc=>doc.requiresDecision?doc.possibleRevisedExcluded:doc.initiallyExcluded).length};});
    assert.equal(await nav.locator('.curation-category-stamps').count(),expectedStage2.stamps,'direct Stage 3 must inherit every applicable Stage 2 stamp');
    assert.equal(await nav.locator('.curation-category-excluded').count(),expectedStage2.excluded,'direct Stage 3 must inherit every Stage 2 exclusion');
    await nav.locator('[data-stage-id="data"]').click();
    const expectedPodcast=await nav.evaluate(()=>({generated:window.EDMUND_2024_B2_SUPER_CURATION_PART3.cues.filter(cue=>cue.answer).length,transcript:document.querySelectorAll('.curation-transcript-sentence').length}));
    assert.equal(await nav.locator('.curation-generated-row').count(),expectedPodcast.generated,'direct Stage 4 must inherit every generated Stage 3 note');
    assert.equal(await nav.locator('.curation-podcast-field-stamp').count(),3,'direct Stage 4 must inherit all three B2 podcast field stamps');
    assert.equal(await nav.locator('.curation-transcript-sentence.is-revealed').count(),expectedPodcast.transcript,'direct Stage 4 must inherit the complete Stage 3 transcript analysis');
    await nav.locator('[data-stage-id="writing"]').click();
    assert.match(await nav.locator('#curation-step-count').innerText(),/^1 \/ 127$/,'Stage 5 must open directly from a fresh session');
    assert.equal(await nav.locator('.curation-data-mark.is-revealed').count(),await nav.locator('.curation-data-mark').count(),'direct Stage 5 must inherit every Stage 4 data mark');
    assert.ok(await nav.locator('.curation-data-source-stamps').count()>0,'direct Stage 5 must inherit final Stage 4 source stamps');
    assert.ok(await nav.locator('.curation-bank-entry').count()>0,'direct Stage 5 must inherit the completed prior-stage evidence bank');
    const projectedProgress=await nav.evaluate(keys=>{const state=JSON.parse(localStorage.getItem('edmund-paper3-2024-b2-curation')).state;return Object.fromEntries(keys.map(key=>[key,state[key]]));},priorKeys);
    assert.deepEqual(projectedProgress,freshProgress,'direct later-stage entry must project prior work without fabricating completion or saved clicks');
    await nav.reload({waitUntil:'domcontentloaded'});await nav.locator('#curation-dock').waitFor({state:'visible'});
    assert.match(await nav.locator('#curation-step-count').innerText(),/^1 \/ 127$/,'direct Stage 5 projection must survive reload');
    assert.equal(await nav.locator('.curation-data-mark.is-revealed').count(),await nav.locator('.curation-data-mark').count(),'reloaded Stage 5 must retain every projected Stage 4 mark');
    for(let expected=2;expected<=127;expected++){await nav.locator('#curation-next').click();assert.match(await nav.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 127$`),`forward step ${expected}`);}
    for(let expected=126;expected>=1;expected--){await nav.locator('#curation-prev').click();assert.match(await nav.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 127$`),`reverse step ${expected}`);}
    assert.equal(navErrors.length,0,navErrors.join('\n'));await navContext.close();
    assert.equal(errors.length,0,errors.join('\n'));assert.equal(missingResponses.length,0,`Missing local resources: ${[...new Set(missingResponses)].join(', ')}`);
    fs.writeFileSync(path.join(output,'runtime-audit.json'),JSON.stringify({viewport:{width:1728,height:1117},stepCount:audit.steps,forwardNavigationSteps:127,reverseNavigationSteps:127,modelUnitCount:audit.units,ledgerCounts:audit.ledger,sourceReferenceCount:audit.references.length,unresolvedSourceReferences:audit.references.filter(item=>!item.resolved),consoleErrors:errors,missingResponses:[...new Set(missingResponses)]},null,2));
    console.log(`2024 B2 Part 5 browser regression passed; screenshots and audit: ${output}`);
  }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;server.close();});
