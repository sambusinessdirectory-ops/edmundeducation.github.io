const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const origin = process.env.CURATION_ORIGIN || 'http://127.0.0.1:8815';
const output = path.join(__dirname, 'outputs/2014-b2-part4/screenshots');
fs.mkdirSync(output, {recursive:true});

(async () => {
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage({viewport:{width:1920, height:1080}, deviceScaleFactor:1});
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  try {
    await page.goto(`${origin}/paper3/2014-b2/index.html?curation=1`, {waitUntil:'networkidle'});
    await page.evaluate(() => localStorage.clear());
    await page.reload({waitUntil:'networkidle'});
    await page.waitForFunction(() => window.EDMUND_2014_B2_CURATION_DEBUG?.stage4Version);

    const counts = await page.evaluate(() => Object.fromEntries(Object.entries(window.EDMUND_2014_B2_CURATION_DEBUG.stepsByStage).map(([stage, steps]) => [stage, steps.length])));
    assert.deepEqual(counts, {instruction:47, categorize:20, podcast:21, data:178, writing:237});
    assert.deepEqual(await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.targetAudit), []);
    const atomicAudit = await page.evaluate(() => {
      const debug=window.EDMUND_2014_B2_CURATION_DEBUG, units=debug.sourceUnitInventory, steps=debug.stepsByStage.data;
      const textUnits=units.filter(unit=>unit.targetKind==='text');
      const exactMarks=textUnits.map(unit=>{
        const mark=[...document.querySelectorAll('.curation-stage4-mark')].find(node=>(node.dataset.stepIds||'').split(',').includes(unit.id));
        return {id:unit.id,found:!!mark,quote:unit.excerpt,marked:mark?.textContent.trim()||''};
      });
      return {
        unitCount:units.length,
        uniqueIds:new Set(units.map(unit=>unit.id)).size,
        sourceCounts:Object.fromEntries(debug.stage4Inventory.map(source=>[source.id,units.filter(unit=>unit.sourceId===source.id).length])),
        nativeSteps:steps.filter(step=>!step.manualRoute).length,
        routeSteps:steps.filter(step=>step.manualRoute).map(step=>step.id),
        podcastReviews:steps.filter(step=>step.podcastReview).map(step=>({id:step.id,cue:step.podcastCueId,task:step.task,field:step.field,bankEligible:step.bankEligible,evidenceIds:step.evidenceIds})),
        everyNativeUnitOnce:steps.filter(step=>!step.manualRoute).length===units.length&&new Set(steps.filter(step=>!step.manualRoute).map(step=>step.id)).size===units.length&&units.every(unit=>steps.filter(step=>!step.manualRoute).some(step=>step.id===unit.id)),
        firstStep:steps[0].id,
        bossStarts:{B:steps.findIndex(step=>step.id==='p07-virtual-jungle-u001'),C:steps.findIndex(step=>step.id==='p09-squeers-letter-u001')},
        taskAReviewFirst:steps.slice(0,4).every((step,index)=>step.id===['review-p3-cue-12-like-animals','review-p3-cue-13-communication','review-p3-cue-14-handle-animals','review-p3-cue-15-clinical-duties'][index]),
        taskCReviewAfterSqueers:steps.slice(steps.findIndex(step=>step.id==='p09-squeers-letter-u015')+1,steps.findIndex(step=>step.id==='p09-squeers-letter-u015')+6).every((step,index)=>step.id===['review-p3-cue-16-no-release','review-p3-cue-17-return-shop','review-p3-cue-18-contact-hospital','review-p3-cue-19-orphan-programme','review-p3-cue-20-ten-years'][index]),
        routePairs:[['route-squeers-money-visit','route-squeers-money-return'],['route-squeers-gar-visit','route-squeers-gar-return'],['route-squeers-disease-visit','route-squeers-disease-return']].every(([visit,back])=>steps.findIndex(step=>step.id===back)===steps.findIndex(step=>step.id===visit)+1),
        everyUnitClassified:units.every(unit=>Number.isInteger(unit.type)&&unit.type>=1&&unit.type<=6),
        everyUnitExplained:units.every(unit=>Object.keys(unit.analysis||{}).length===4&&String(unit.decision||'').length>0),
        exactMarks,
        bankEvidenceCount:debug.evidenceLedger.filter(record=>record.bankEligible).length,
        evidenceRecordCount:Object.keys(debug.sourceUnitMappings).length,
        mappedEvidenceCount:Object.values(debug.sourceUnitMappings).filter(ids=>ids.length).length,
        unmappedEvidenceIds:Object.entries(debug.sourceUnitMappings).filter(([,ids])=>!ids.length).map(([id])=>id).sort(),
        forbiddenKinds:units.filter(unit=>['interface-label','publication-note','publication-code','page-number','provider-watermark'].includes(unit.kind)).map(unit=>unit.id),
        forbiddenQuotes:units.filter(unit=>/THIS IS THE LAST PAGE|Sources of materials used in this paper|2014-DSE-ENG LANG 3-B2-DF-11|Provided by dse\.life/.test(unit.excerpt)).map(unit=>unit.id),
        lastStep:steps.at(-1).id
      };
    });
    assert.equal(atomicAudit.unitCount, 163);
    assert.equal(atomicAudit.uniqueIds, 163);
    assert.deepEqual(atomicAudit.sourceCounts, {'p04-online-today':6,'p05-course-ad':13,'p05-gamer':13,'p06-student-podcast':33,'p07-virtual-jungle':10,'p07-hk-times':15,'p08-elderly-news':24,'p09-squeers-letter':15,'p09-telegraph':9,'p10-annual-report':11,'p11-neelay-email':14});
    assert.equal(atomicAudit.nativeSteps, 163);
    assert.deepEqual(atomicAudit.routeSteps, ['review-p3-cue-12-like-animals','review-p3-cue-13-communication','review-p3-cue-14-handle-animals','review-p3-cue-15-clinical-duties','route-squeers-money-visit','route-squeers-money-return','route-squeers-gar-visit','route-squeers-gar-return','route-squeers-disease-visit','route-squeers-disease-return','review-p3-cue-16-no-release','review-p3-cue-17-return-shop','review-p3-cue-18-contact-hospital','review-p3-cue-19-orphan-programme','review-p3-cue-20-ten-years']);
    assert.equal(atomicAudit.podcastReviews.length, 9);
    assert.equal(atomicAudit.podcastReviews.every(step=>step.bankEligible&&step.evidenceIds.length===1&&step.evidenceIds[0]===step.cue&&['A','C'].includes(step.task)&&['3-5','3-6'].includes(step.field)), true);
    assert.equal(atomicAudit.everyNativeUnitOnce, true);
    assert.equal(atomicAudit.firstStep, 'review-p3-cue-12-like-animals');
    assert.equal(atomicAudit.taskAReviewFirst, true);
    assert.equal(atomicAudit.taskCReviewAfterSqueers, true);
    assert(atomicAudit.bossStarts.B > 0 && atomicAudit.bossStarts.C > atomicAudit.bossStarts.B);
    assert.equal(atomicAudit.routePairs, true);
    assert.equal(atomicAudit.everyUnitClassified, true);
    assert.equal(atomicAudit.everyUnitExplained, true);
    assert.equal(atomicAudit.exactMarks.every(item=>item.found&&item.marked===item.quote), true, JSON.stringify(atomicAudit.exactMarks.filter(item=>!item.found||item.marked!==item.quote).slice(0,5)));
    assert.equal(atomicAudit.bankEvidenceCount, 79);
    assert.equal(atomicAudit.evidenceRecordCount, 171);
    assert.equal(atomicAudit.mappedEvidenceCount, 171);
    assert.deepEqual(atomicAudit.unmappedEvidenceIds, []);
    assert.deepEqual(atomicAudit.forbiddenKinds, []);
    assert.deepEqual(atomicAudit.forbiddenQuotes, []);
    assert.equal(atomicAudit.lastStep, 'p11-neelay-email-u014');
    assert.equal(await page.locator('.curation-stage-item[data-stage="data"]').isEnabled(), true);
    assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').isEnabled(), true);

    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.setStage('data'));
    await page.waitForTimeout(100);
    assert.equal(await page.locator('#curation-step-id').count(), 0, 'internal step IDs must not be rendered');
    assert.equal((await page.locator('.curation-dock').innerText()).includes('STEP ID'), false);
    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.goById('p11-neelay-email-u012'));
    const neelayMetadata = await page.locator('#curation-explanation').innerText();
    assert.equal(neelayMetadata.includes('來源 11/11'), false, 'generated source-order metadata must not be shown');
    assert.equal(neelayMetadata.includes('Neelay Shah（AFCD） → Kerry Lam'), false, 'generated writer/reader metadata must not be shown');
    assert.equal(neelayMetadata.includes('recent AFCD open day 之後'), false, 'generated source-date metadata must not be shown');
    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.goById('review-p3-cue-12-like-animals'));
    const first = await page.evaluate(() => ({
      step:window.EDMUND_2014_B2_CURATION_DEBUG.getState().stepId,
      visibleSourceBars:[...document.querySelectorAll('.curation-stage4-source-bar')].filter(node => !node.hidden).length,
      reviewLines:document.querySelectorAll('.curation-stage4-podcast-review [data-podcast-review-id]').length,
      currentReview:document.querySelector('.curation-stage4-podcast-review .curation-stage4-mark.is-current')?.textContent.trim(),
      readerWidth:document.querySelector('#reader').getBoundingClientRect().width,
      writingDisabled:document.querySelector('.curation-stage-item[data-stage="writing"]').disabled
    }));
    assert.equal(first.step, 'review-p3-cue-12-like-animals');
    assert.equal(first.visibleSourceBars, 0);
    assert.equal(first.reviewLines, 9);
    assert.equal(first.currentReview, 'like animals and be interested in them');
    assert(first.readerWidth >= 900, `wide reader expected, got ${first.readerWidth}`);
    assert.equal(first.writingDisabled, false);
    await page.screenshot({path:path.join(output, 'stage4-first-source.png'), fullPage:false});

    const middleId = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.stepsByStage.data[86].id);
    await page.evaluate(id => window.EDMUND_2014_B2_CURATION_DEBUG.goById(id), middleId);
    await page.waitForTimeout(100);
    const middle = await page.evaluate(() => ({
      position:window.EDMUND_2014_B2_CURATION_DEBUG.getState().position,
      visibleMarks:document.querySelectorAll('.curation-stage4-mark.is-revealed').length,
      bankCounts:[...document.querySelectorAll('.curation-task-map section:not([hidden]) strong')].map(node => Number(node.textContent)),
      futureVisible:[...document.querySelectorAll('.curation-stage4-mark.is-revealed')].some(mark => (mark.dataset.stepIds || '').split(',').every(id => window.EDMUND_2014_B2_CURATION_DEBUG.stepsByStage.data.find(item => item.id === id)?.index > 86))
    }));
    assert.equal(middle.position, 86);
    assert(middle.visibleMarks > 30);
    assert.equal(middle.futureVisible, false);
    assert(middle.bankCounts.reduce((sum, count) => sum + count, 0) > 20);
    await page.screenshot({path:path.join(output, 'stage4-middle-evidence-bank.png'), fullPage:false});

    const noiseId = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.sourceUnitInventory.find(record => record.type === 6 && record.targetKind === 'text').id);
    await page.evaluate(id => window.EDMUND_2014_B2_CURATION_DEBUG.goById(id), noiseId);
    const noise = await page.evaluate(id => {
      const mark = [...document.querySelectorAll('.curation-stage4-mark.is-current')].find(node => (node.dataset.stepIds || '').split(',').includes(id));
      return {type:mark?.dataset.type, noise:mark?.classList.contains('curation-stage4-mark-noise'), decoration:mark ? getComputedStyle(mark).textDecorationLine : ''};
    }, noiseId);
    assert.deepEqual(noise, {type:'6', noise:true, decoration:'line-through'});

    const contentId = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.sourceUnitInventory.find(record => [1,2,3].includes(record.type) && record.targetKind === 'text').id);
    await page.evaluate(id => window.EDMUND_2014_B2_CURATION_DEBUG.goById(id), contentId);
    const contentDecoration = await page.evaluate(id => {
      const mark = [...document.querySelectorAll('.curation-stage4-mark.is-current')].find(node => (node.dataset.stepIds || '').split(',').includes(id));
      return mark ? getComputedStyle(mark).textDecorationLine : 'missing';
    }, contentId);
    assert.notEqual(contentDecoration, 'line-through');

    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.goById('route-squeers-gar-visit'));
    await page.waitForTimeout(100);
    assert.equal(await page.locator('.curation-stage4-detour-target').count(), 1);
    assert.equal(await page.locator('#curation-route-arrow').isVisible(), true);
    assert.equal(await page.locator('.curation-route-callout').innerText().then(text=>text.includes('Hong Kong Times')), true);
    await page.screenshot({path:path.join(output, 'stage4-source-detour.png'), fullPage:false});
    await page.locator('#curation-next').click();
    assert.equal(await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.getState().stepId), 'route-squeers-gar-return');
    assert.equal(await page.locator('#page-9 .letter-sheet.curation-stage4-detour-target').count(), 1);

    const beforeBack = await page.locator('.curation-stage4-mark.is-revealed').count();
    await page.locator('#curation-prev').click();
    const afterBack = await page.locator('.curation-stage4-mark.is-revealed').count();
    assert(afterBack <= beforeBack, 'Back must never reveal future marks');

    const bankButton = page.locator('.curation-evidence-jump').last();
    const bankTarget = await bankButton.getAttribute('data-evidence-id');
    await bankButton.click();
    assert.equal(await page.evaluate(evidenceId => {
      const debug=window.EDMUND_2014_B2_CURATION_DEBUG,stepId=debug.getState().stepId,unit=debug.sourceUnitInventory.find(item=>item.id===stepId);
      return unit?.evidenceIds.includes(evidenceId) || unit?.legacyRecordIds.includes(evidenceId);
    }, bankTarget), true);

    const lastId = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.stepsByStage.data.at(-1).id);
    await page.evaluate(id => window.EDMUND_2014_B2_CURATION_DEBUG.goById(id), lastId);
    await page.locator('#curation-next').click();
    const finalState = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.getState());
    assert(finalState.completedStages.includes('data'));
    assert.equal(finalState.completed.data.length, 178);
    assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').isEnabled(), true);
    await page.screenshot({path:path.join(output, 'stage4-final-all-sources.png'), fullPage:false});

    await page.reload({waitUntil:'networkidle'});
    await page.waitForFunction(() => window.EDMUND_2014_B2_CURATION_DEBUG?.stage4Version);
    const restored = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.getState());
    assert.equal(restored.currentStage, 'writing');
    assert.equal(restored.stepId, 'writing-A-0');
    assert(restored.completedStages.includes('data'));

    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.setStage('podcast'));
    const transcriptAudit = await page.evaluate(() => ({
      rows:document.querySelectorAll('.curation-transcript-row').length,
      translated:[...document.querySelectorAll('.curation-transcript-translation')].every(node => node.lang === 'zh-Hant' && node.textContent.trim().length > 0)
    }));
    assert(transcriptAudit.rows > 0);
    assert.equal(transcriptAudit.translated, true);
    const fifthEnd = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.cueLedger[4].sourceEnd);
    await page.evaluate(time => {
      const audio = window.EDMUND_2014_B2_CURATION_DEBUG.getAudio();
      audio.pause(); audio.currentTime = time; audio.dispatchEvent(new Event('seeked'));
    }, fifthEnd);
    await page.waitForTimeout(50);
    const forwardAudio = await page.evaluate(() => ({
      heard:window.EDMUND_2014_B2_CURATION_DEBUG.getState().heard.length,
      transcript:document.querySelectorAll('.curation-transcript-row.is-revealed').length,
      generatedNotes:[...document.querySelectorAll('[data-curation-field]')].reduce((count, field) => count + field.value.split('\n').filter(Boolean).length, 0)
    }));
    assert(forwardAudio.heard >= 5);
    assert(forwardAudio.transcript > 0);
    assert(forwardAudio.generatedNotes > 0);
    const segmentStart = await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.audio.segmentStart);
    await page.evaluate(time => {
      const audio = window.EDMUND_2014_B2_CURATION_DEBUG.getAudio();
      audio.currentTime = time; audio.dispatchEvent(new Event('seeked'));
    }, segmentStart);
    await page.waitForTimeout(50);
    const backwardAudio = await page.evaluate(() => ({
      heard:window.EDMUND_2014_B2_CURATION_DEBUG.getState().heard.length,
      transcript:document.querySelectorAll('.curation-transcript-row.is-revealed').length,
      generatedNotes:[...document.querySelectorAll('[data-curation-field]')].reduce((count, field) => count + field.value.split('\n').filter(Boolean).length, 0)
    }));
    assert.equal(backwardAudio.heard, 0);
    assert.equal(backwardAudio.transcript, 0);
    assert.equal(backwardAudio.generatedNotes, 0);

    for (const width of [1440, 1600, 2560]) {
      await page.setViewportSize({width, height:1000});
      await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.setStage('data'));
      const readerWidth = await page.locator('#reader').evaluate(node => node.getBoundingClientRect().width);
      assert(readerWidth >= 680, `${width}px viewport produced an overly narrow ${readerWidth}px reader`);
    }

    await page.setViewportSize({width:390, height:844});
    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.goById('review-p3-cue-12-like-animals'));
    await page.waitForTimeout(50);
    const mobile = await page.evaluate(() => ({
      overflow:document.documentElement.scrollWidth - innerWidth,
      overflowMode:getComputedStyle(document.documentElement).overflowX,
      dockBottom:document.querySelector('.curation-dock').getBoundingClientRect().bottom,
      targetBottom:document.querySelector('.curation-target').getBoundingClientRect().bottom,
      targetTop:document.querySelector('.curation-target').getBoundingClientRect().top
    }));
    assert.equal(mobile.overflowMode, 'clip');
    assert(mobile.targetBottom > mobile.dockBottom, 'mobile source must remain visible below the teaching panel');
    assert.equal(await page.locator('.curation-mobile-evidence-bank').isVisible(), true);
    await page.screenshot({path:path.join(output, 'stage4-mobile.png'), fullPage:false});

    await page.setViewportSize({width:1920, height:1080});
    await page.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.goById('p11-neelay-email-u014'));
    const finalLearnerStep = await page.evaluate(() => ({id:window.EDMUND_2014_B2_CURATION_DEBUG.getState().stepId,text:document.querySelector('.curation-dock')?.innerText||''}));
    assert.equal(finalLearnerStep.id, 'p11-neelay-email-u014');
    assert.equal(finalLearnerStep.text.includes('The Government of the Hong Kong SAR'), true, 'the final learner step must be the meaningful source attribution');
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('.curation-dock').evaluate(node => getComputedStyle(node).display), 'none');
    assert.equal(await page.locator('.curation-stage4-source-bar').first().evaluate(node => getComputedStyle(node).display), 'none');
    await page.emulateMedia({media:'screen'});
    assert.deepEqual(pageErrors, []);
    const migration = await page.evaluate(() => {
      const lesson=window.EDMUND_2014_B2_CURATION, debug=window.EDMUND_2014_B2_CURATION_DEBUG;
      const previousAtomic={currentStage:'data',positions:{data:'p04-online-today-u001'},completed:{instruction:[],categorize:[],podcast:[],data:['p04-online-today-u001','route-squeers-gar-visit'],writing:[]},completedStages:['data'],bookmarks:['p04-online-today-u001'],data:{highestReached:0},writing:{}};
      return {key:lesson.storageKey,payload:JSON.stringify({schema:7,version:'2014-b2-super-curation-stage4-v4-no-publication-boilerplate-v8.2',state:previousAtomic})};
    });
    const migrationContext = await browser.newContext({viewport:{width:1440,height:900}});
    const migrationPage = await migrationContext.newPage();
    await migrationPage.addInitScript(({key,payload})=>localStorage.setItem(key,payload),migration);
    await migrationPage.goto(`${origin}/paper3/2014-b2/index.html?curation=1&migration=1`,{waitUntil:'networkidle'});
    await migrationPage.waitForFunction(() => window.EDMUND_2014_B2_CURATION_DEBUG?.stage4Version);
    const migrated = await migrationPage.evaluate(() => window.EDMUND_2014_B2_CURATION_DEBUG.getState());
    assert.equal(migrated.stepId, 'p04-online-today-u001');
    assert.equal(migrated.completed.data.includes('p04-online-today-u001'), true, 'the existing atomic unit completion should be retained');
    assert.equal(migrated.completed.data.includes('route-squeers-gar-visit'), true, 'existing route completion should be retained');
    assert.equal(migrated.completed.data.some(id=>id.startsWith('review-p3-cue-')), false, 'new Podcast review steps must not be falsely completed');
    assert.equal(migrated.bookmarks.includes('p04-online-today-u001'), true);
    assert.equal(migrated.completedStages.includes('data'), false);
    await migrationContext.close();
    console.log(JSON.stringify({status:'pass', counts, atomicAudit:{...atomicAudit,exactMarks:`${atomicAudit.exactMarks.length} exact text-unit marks`}, migration:{key:migration.key}, screenshots:fs.readdirSync(output).sort(), pageErrors}, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
