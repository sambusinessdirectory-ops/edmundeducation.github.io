import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const localRequire = createRequire(import.meta.url);
let chromium;
try {
  ({chromium} = localRequire('playwright'));
} catch (error) {
  const fallback = process.env.CURATION_PLAYWRIGHT_ROOT;
  if (!fallback) throw error;
  ({chromium} = createRequire(path.join(fallback, 'package.json'))('playwright'));
}

const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8772';
const outputDir = process.env.CURATION_OUTPUT_DIR || path.resolve(process.cwd(), 'docs/paper3/screenshots/2012-b2-part4');
const analysisSourcePath = process.env.CURATION_2012_ANALYSIS_SOURCE || '/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2012_B2_Fact_Line_Deep_Analysis.md';
const analysisSource = fs.readFileSync(analysisSourcePath, 'utf8').replace(/\r\n/g, '\n');
fs.mkdirSync(outputDir, {recursive:true});

const browser = await chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:2520,height:1512},deviceScaleFactor:1,reducedMotion:'reduce'});
const page = await context.newPage();
const browserErrors = [];
page.on('console', message => { if (message.type() === 'error') browserErrors.push(message.text()); });
page.on('pageerror', error => browserErrors.push(error.stack || error.message));

const debugState = () => page.evaluate(() => window.EDMUND_2012_B2_STAGE4_DEBUG.getState());
const go = async id => {
  await page.evaluate(value => window.EDMUND_2012_B2_STAGE4_DEBUG.goById(value), id);
  // Focus/spotlight/route geometry is committed after two animation frames.
  await page.waitForTimeout(100);
};
const shot = async (name, id, spotlight = true) => {
  if (id) await go(id);
  await page.evaluate(value => window.EDMUND_2012_B2_STAGE4_DEBUG.setSpotlight(value), spotlight);
  // Ensure the screenshot records the active source, not an intermediate
  // smooth-scroll frame on long reconstructed pages.
  await page.evaluate(() => {
    const target = document.querySelector('.p4-current-target');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    window.scrollTo({left:0,top:Math.max(0,window.scrollY + rect.top - (window.innerHeight - rect.height) / 2),behavior:'instant'});
  });
  await page.waitForTimeout(120);
  await page.screenshot({path:path.join(outputDir, name),animations:'disabled'});
};
const bankCounts = () => page.locator('.p4-bank-group [data-count]').allTextContents();
const visibleUnitIds = () => page.locator('.is-p4-revealed').evaluateAll(nodes => nodes.map(node => node.dataset.p4UnitId));

try {
  await page.goto(`${baseUrl}/paper3/2012-b2/?curation=4`, {waitUntil:'domcontentloaded'});
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_STAGE4_DEBUG?.getState().activeStage === 4);

  const manifest = await page.evaluate(() => {
    const debug = window.EDMUND_2012_B2_STAGE4_DEBUG;
    return {version:debug.version,architecture:debug.architecture,sources:debug.sources,units:debug.units,taskSequenceGroups:debug.taskSequenceGroups,podcastReviews:debug.podcastReviews,routes:debug.routes,steps:debug.steps,targetAudit:debug.targetAudit,analysisAudit:debug.analysisAudit,authoredAnalysis:debug.authoredAnalysis,state:debug.getState()};
  });
  assert.equal(manifest.version, '2012-b2-part4-v9');
  assert.equal(manifest.architecture, '2012-stage4-stable-id-progressive-evidence');
  assert.equal(manifest.sources.length, 6, 'six independently audited Stage 4 sources');
  assert.equal(manifest.units.length, 153, '153 atomic source units');
  assert.equal(manifest.routes.length, 6, 'six explicit detours');
  assert.deepEqual(manifest.podcastReviews.map(review => review.id), [
    '2012-review-podcast-communication-barriers',
    '2012-review-podcast-body-language',
    '2012-review-podcast-practical-difficulties'
  ], 'three task-labelled Podcast fields must be revisited in A/B/C order');
  assert.equal(manifest.steps.length, 169, '153 source + 3 podcast reviews + 12 route/return + final audit');
  assert.deepEqual(manifest.targetAudit, [], 'every exact target must match exactly once');
  assert.deepEqual(manifest.analysisAudit, [], 'every authored fact-line analysis block must map to at least one live Stage 4 step');
  assert.equal(manifest.authoredAnalysis.recordCount, 107, 'all 107 authored Data File page 5–9 analysis blocks must load');
  assert.deepEqual(manifest.authoredAnalysis.pageCounts, {'5':26,'6':16,'7':21,'8':24,'9':20});
  assert.equal(manifest.authoredAnalysis.sourceSha256, '9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba');
  for (const record of manifest.authoredAnalysis.records) {
    assert.ok(analysisSource.includes(record.rawBlock), `${record.ref} must remain a verbatim block from the supplied analysis Markdown`);
  }
  const renderedAnalysisAudit = await page.evaluate(() => {
    const debug = window.EDMUND_2012_B2_STAGE4_DEBUG;
    const failures = [];
    for (const record of debug.authoredAnalysis.records) {
      const step = debug.units.find(unit => String(unit.analysisRef || '').split(',').map(value => value.trim()).includes(record.ref));
      if (!step) { failures.push({ref:record.ref,reason:'no-live-step'}); continue; }
      debug.goById(step.id);
      const panel = document.querySelector(`.p4-authored-analysis[data-analysis-ref="${record.ref}"]`);
      if (!panel) failures.push({ref:record.ref,stepId:step.id,reason:'panel-missing'});
      else {
        const expectedLines = record.rawBlock.split('\n').filter(line => line.trim());
        const lineNodes = [...panel.querySelectorAll('[data-source-line]')];
        const renderedLines = lineNodes.map(node => node.dataset.sourceLine);
        if (panel.dataset.rawBlock !== record.rawBlock) failures.push({ref:record.ref,stepId:step.id,reason:'verbatim-source-mismatch'});
        else if (JSON.stringify(renderedLines) !== JSON.stringify(expectedLines)) failures.push({ref:record.ref,stepId:step.id,reason:'line-coverage-mismatch'});
        else if (lineNodes.some(node => (node.dataset.sourceLine.trim() !== '---' && !node.textContent.trim()) || !node.getClientRects().length)) failures.push({ref:record.ref,stepId:step.id,reason:'hidden-or-empty-line'});
        else if (panel.textContent.includes('原分析全文') || panel.textContent.includes('###') || panel.textContent.includes('**')) failures.push({ref:record.ref,stepId:step.id,reason:'raw-markdown-visible'});
      }
    }
    return failures;
  });
  assert.deepEqual(renderedAnalysisAudit, [], 'every authored analysis line must be visibly rendered as designed content without shortening or raw Markdown');
  const lawyerIdentity = manifest.units.find(unit => unit.id === '2012-data-p8-news-lawyers-identity');
  const lawyerService = manifest.units.find(unit => unit.id === '2012-data-p8-news-lawyers-pro-bono');
  assert.equal(lawyerIdentity.analysisRef, 'p8-15', 'lawyer identity must have its own authored analysis step');
  assert.equal(lawyerService.analysisRef, 'p8-16', 'pro-bono service must have its own authored analysis step');
  assert.ok(!lawyerIdentity.exactPhrase.includes('provide pro bono services'), 'identity target must not select the full paragraph');
  assert.ok(!lawyerService.exactPhrase.includes('Venny Wong and Theresa Lam'), 'service target must not select the full paragraph');
  assert.equal(manifest.steps.findIndex(step => step.id === lawyerService.id), manifest.steps.findIndex(step => step.id === lawyerIdentity.id) + 1, 'identity and service analyses must be taught as consecutive fact lines');
  assert.equal(new Set(manifest.steps.map(step => step.id)).size, 169, 'stable step IDs must be unique');
  assert.equal(new Set(manifest.units.map(step => step.id)).size, 153, 'stable source-unit IDs must be unique');
  assert.deepEqual(manifest.taskSequenceGroups.map(group => ({task:group.task,sources:group.sourceIds,count:group.unitIds.length,first:group.unitIds[0],last:group.unitIds.at(-1)})), [
    {task:'A',sources:['2012-src-p7-living-newsletter'],count:29,first:'2012-data-p7-newsletter-source-title',last:'2012-data-p7-newsletter-closing-thanks'},
    {task:'B',sources:['2012-src-p6-isobel-research'],count:15,first:'2012-data-p6-research-source-title',last:'2012-data-p6-research-chart-layout'},
    {task:'C',sources:['2012-src-p8-lionel-statistics','2012-src-p5-nepalese-blog','2012-src-p8-kowloon-herald','2012-src-p9-cultural-commons'],count:109,first:'2012-data-p8-statistics-source-title',last:'2012-data-p9-web-source-acknowledgement'}
  ], 'task-first source passes must remain A, then B, then C without splitting documents');
  assert.deepEqual([...new Set(manifest.steps.filter(step => step.kind === 'source').map(step => step.teachingTask))], ['A','B','C'], 'source passes must remain A, then B, then C');
  const sourceRuns = [];
  for (const step of manifest.steps.filter(step => step.kind === 'source')) {
    const run = sourceRuns.at(-1);
    if (run?.sourceId === step.sourceId) run.count += 1;
    else sourceRuns.push({teachingTask:step.teachingTask,sourceId:step.sourceId,count:1});
  }
  assert.deepEqual(sourceRuns, [
    {teachingTask:'A',sourceId:'2012-src-p7-living-newsletter',count:29},
    {teachingTask:'B',sourceId:'2012-src-p6-isobel-research',count:15},
    {teachingTask:'C',sourceId:'2012-src-p8-lionel-statistics',count:14},
    {teachingTask:'C',sourceId:'2012-src-p5-nepalese-blog',count:42},
    {teachingTask:'C',sourceId:'2012-src-p8-kowloon-herald',count:16},
    {teachingTask:'C',sourceId:'2012-src-p9-cultural-commons',count:37}
  ], 'once a fact file starts, every one of its lines must be taught before the next document');
  for (const [sourceId,reviewId,nextSourceId] of [
    ['2012-src-p7-living-newsletter','2012-review-podcast-communication-barriers','2012-src-p6-isobel-research'],
    ['2012-src-p6-isobel-research','2012-review-podcast-body-language','2012-src-p8-lionel-statistics'],
    ['2012-src-p8-lionel-statistics','2012-review-podcast-practical-difficulties','2012-src-p5-nepalese-blog']
  ]) {
    const sourceLast = manifest.steps.filter(step => step.kind === 'source' && step.sourceId === sourceId).at(-1);
    const review = manifest.steps.find(step => step.id === reviewId);
    const nextSource = manifest.steps.find(step => step.kind === 'source' && step.sourceId === nextSourceId);
    assert.ok(sourceLast.index < review.index && review.index < nextSource.index, `${reviewId} must sit between its starting source and the next source`);
  }
  for (const [id,sourceId,label,stage2Stamp] of [
    ['2012-data-p7-newsletter-source-title','2012-src-p7-living-newsletter','Task A 閱讀線','A'],
    ['2012-data-p6-research-source-title','2012-src-p6-isobel-research','Task B 閱讀線','B'],
    ['2012-data-p8-statistics-source-title','2012-src-p8-lionel-statistics','Task C 閱讀線','C'],
    ['2012-data-p5-blog-source-title','2012-src-p5-nepalese-blog','Stage 2 暫定 · Task C 閱讀線','C']
  ]) {
    await go(id);
    assert.equal(await page.locator(`.p4-pass-stamp[data-source-id="${sourceId}"]:not([hidden])`).textContent(), label);
    const sourceStep = manifest.units.find(step => step.id === id);
    const historicalStamp = page.locator(`${sourceStep.selector} > .p2-category-stamps:not([hidden])`);
    assert.equal(await historicalStamp.count(), 1, 'Stage 2 source stamp must remain present in Stage 4');
    assert.equal((await historicalStamp.textContent()).trim(), stage2Stamp, 'Stage 2 provisional classification must remain unchanged');
  }
  await go(manifest.steps[0].id);
  assert.equal(await page.locator('.curation-mark.is-revealed').count(), await page.locator('.curation-mark').count(), 'all Stage 1 teaching marks must remain visible in Stage 4');
  assert.equal(await page.locator('.p2-category-stamps:not([hidden])').count(), 14, 'all fourteen Stage 2 classification stamps must remain visible in Stage 4');
  const allPodcastNoteCount = await page.evaluate(() => window.EDMUND_2012_B2_PODCAST.cues.filter(cue => cue.note).length);
  assert.equal(await page.locator('.p3-generated-note').count(), allPodcastNoteCount, 'fresh Stage 4 entry must project every Stage 3 generated note without replaying the podcast');
  assert.equal(await page.locator('.p3-transcript-mark.is-revealed').count(), await page.locator('.p3-transcript-mark').count(), 'fresh Stage 4 entry must project every Stage 3 transcript mark');
  const freshPodcastState = await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.getState());
  assert.equal(freshPodcastState.podcastHeardCueIds.length, 0, 'cumulative Stage 3 projection must not fabricate heard cues');
  assert.equal(freshPodcastState.podcastCompletedIds.length, 0, 'cumulative Stage 3 projection must not fabricate completed steps');
  assert.deepEqual([...new Set(manifest.units.map(step => step.type))].sort(), [1,2,3,4,5,6], 'all six semantic evidence types are represented');
  assert.equal(await page.locator('[data-p4-unit-id]').count(), 153, 'every source unit owns one DOM target');
  assert.equal(await page.locator('#page-9 .source-acknowledgement').count(), 1, 'original page 9 source acknowledgement restored');
  assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').last().isDisabled(), false, 'implemented Stage 5 remains freely selectable');

  // Fresh entry and first screenshot.
  assert.equal((await debugState()).stepId, manifest.steps[0].id);
  assert.deepEqual(await bankCounts(), ['0 句','0 句','0 句']);
  assert.deepEqual(await visibleUnitIds(), [manifest.steps[0].id]);
  await shot('01-first-stage4-step.png', manifest.steps[0].id, false);

  // A v2 saved state must migrate by stable IDs, never by the old numeric
  // position. Completion history is retained while the sequence version moves.
  const legacyWrapper = await page.evaluate(() => JSON.parse(localStorage.getItem('edmund-paper3-2012-b2-super-curation-v1')));
  legacyWrapper.version = '2012-b2-part4-v2';
  legacyWrapper.state.dataSequenceVersion = 2;
  legacyWrapper.state.dataCurrentStepId = '2012-data-p5-blog-week2-heading';
  legacyWrapper.state.dataCompletedIds = ['2012-data-p5-blog-source-title','2012-data-p5-blog-week2-heading'];
  await page.addInitScript(payload => {
    if (sessionStorage.getItem('stage4-v1-migration-seeded')) return;
    localStorage.setItem(payload.key, JSON.stringify(payload.wrapper));
    sessionStorage.setItem('stage4-v1-migration-seeded','yes');
  }, {key:'edmund-paper3-2012-b2-super-curation-v1',wrapper:legacyWrapper});
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_STAGE4_DEBUG?.getState().activeStage === 4);
  const migrated = await debugState();
  assert.equal(migrated.stepId, '2012-data-p5-blog-week2-heading');
  assert.equal(migrated.dataSequenceVersion, 9);
  assert.deepEqual(migrated.dataCompletedIds, ['2012-data-p5-blog-source-title','2012-data-p5-blog-week2-heading']);
  await page.evaluate(() => window.EDMUND_2012_B2_STAGE4_DEBUG.reset());

  // Fast-forward must materialise all earlier notes; moving backwards must hide
  // them without erasing the stable saved evidence history.
  await go('2012-data-p7-newsletter-noise-barrier');
  assert.deepEqual(await bankCounts(), ['6 句','0 句','0 句']);
  const noiseIndex = manifest.steps.find(step => step.id === '2012-data-p7-newsletter-noise-barrier').index;
  assert.equal((await visibleUnitIds()).length, manifest.steps.filter(step => step.kind === 'source' && step.index <= noiseIndex).length);
  await go(manifest.steps[0].id);
  assert.deepEqual(await bankCounts(), ['0 句','0 句','0 句']);
  assert.equal((await visibleUnitIds()).length, 1);
  await go('2012-data-p7-newsletter-noise-barrier');
  assert.deepEqual(await bankCounts(), ['6 句','0 句','0 句']);

  // Classification revisions occur only after their triggering evidence.
  await go('2012-data-p5-blog-interrupted-assumption');
  assert.equal(await page.locator('#page-5 .p4-source-stamp').filter({hasText:'Task A + Task C'}).count(), 1);
  await go('2012-data-p5-blog-practice-standing-tips');
  assert.equal(await page.locator('#page-5 .p4-source-stamp').filter({hasText:'Task A + Task B + Task C'}).count(), 1);
  await go('2012-data-p7-newsletter-noise-barrier');
  assert.equal(await page.locator('#page-7 .p4-source-stamp').getAttribute('aria-label'), 'Stage 2 暫定分類：Task A');
  await go('2012-data-p7-newsletter-four-free-clinics');
  assert.equal(await page.locator('#page-7 .p4-source-stamp').getAttribute('aria-label'), 'Stage 4 讀後修訂：Task A、Task C');

  // Every source transition retains the correct page and atomic target.
  for (const [id,pageId] of [
    ['2012-data-p5-blog-source-title','page-5'],
    ['2012-data-p6-research-source-title','page-6'],
    ['2012-data-p7-newsletter-source-title','page-7'],
    ['2012-data-p8-statistics-source-title','page-8'],
    ['2012-data-p8-news-date-title','page-8'],
    ['2012-data-p9-web-source-title','page-9']
  ]) {
    await go(id);
    assert.equal(await page.locator('.p4-current-target').getAttribute('data-p4-unit-id'), id);
    assert.equal(await page.locator('.p4-current-target').evaluate(node => node.closest('.paper-page')?.id), pageId);
  }

  // All six detours and returns must target their declared source unit.
  for (const route of manifest.routes) {
    await go(route.id);
    assert.equal(await page.locator('.p4-current-target').getAttribute('data-p4-unit-id'), route.destinationId, `${route.id} destination`);
    assert.equal(await page.locator('#p4-route-arrow').evaluate(node => !node.hidden), true, `${route.id} arrow`);
    await go(route.returnId);
    assert.equal(await page.locator('.p4-current-target').getAttribute('data-p4-unit-id'), route.originId, `${route.returnId} origin`);
    assert.equal(await page.locator('#p4-route-arrow').evaluate(node => !node.hidden), true, `${route.returnId} arrow`);
  }

  // Evidence-bank revisit preserves and restores the exact origin step.
  await go('2012-data-p9-web-sports-teams');
  const beforeRevisit = (await debugState()).stepId;
  await page.locator('.p4-bank-entry button').first().click();
  assert.notEqual((await debugState()).stepId, beforeRevisit);
  assert.equal(await page.locator('#p4-return-bank').isVisible(), true);
  await page.screenshot({path:path.join(outputDir,'11-evidence-bank-revisit.png'),animations:'disabled'});
  await page.locator('#p4-return-bank').click();
  assert.equal((await debugState()).stepId, beforeRevisit);

  // Reload at first, middle, revision and near-final positions.
  for (const id of [manifest.steps[0].id,'2012-data-p7-newsletter-noise-barrier','2012-data-p7-newsletter-four-free-clinics','2012-data-p9-web-sports-teams']) {
    await go(id);
    const before = await debugState();
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => window.EDMUND_2012_B2_STAGE4_DEBUG);
    const after = await debugState();
    assert.equal(after.stepId, before.stepId, `reload restores ${id}`);
    assert.equal(await page.locator('html').getAttribute('data-stage4-target-audit'), '0');
  }

  // Spotlight, non-spotlight, translation, and keyboard access.
  await go('2012-data-p8-statistics-housing-12-88');
  await page.evaluate(() => window.EDMUND_2012_B2_STAGE4_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.p4-curation-mask:visible').count(), 0);
  assert.equal(await page.locator('.p4-current-target').count(), 1);
  await page.evaluate(() => window.EDMUND_2012_B2_STAGE4_DEBUG.setSpotlight(true));
  await page.waitForTimeout(30);
  assert.ok(await page.locator('.p4-curation-mask:visible').count() > 0, 'spotlight must darken the area outside the target');
  await page.locator('#p4-chinese').uncheck();
  assert.equal(await page.locator('#page-8 .translation').first().isVisible(), false);
  await page.locator('#p4-chinese').check();
  assert.equal(await page.locator('#page-8 .translation').first().isVisible(), true);
  const keyboardStart = (await debugState()).position;
  await page.locator('#p4-title').click();
  await page.keyboard.press('ArrowRight');
  assert.equal((await debugState()).position, keyboardStart + 1);
  await page.keyboard.press('ArrowLeft');
  assert.equal((await debugState()).position, keyboardStart);

  // Screenshots required by the Stage 4 acceptance package.
  await shot('02-task-a-evidence.png','2012-data-p7-newsletter-noise-barrier',false);
  await shot('03-task-b-evidence.png','2012-data-p6-research-neutral-position-advice',false);
  await shot('04-task-c-evidence.png','2012-data-p8-statistics-housing-12-88',false);
  await shot('05-multi-task-source.png','2012-data-p5-blog-practice-standing-tips',false);
  await shot('06-update-decision-clue.png','2012-data-p8-statistics-majority-note',false);
  await shot('07-rejected-information.png','2012-data-p8-news-talking-businesses',false);
  await shot('08-classification-revision.png','2012-data-p7-newsletter-four-free-clinics',false);
  await shot('09-source-detour.png','2012-route-p8-medical-to-p7-clinics',false);
  await shot('10-source-return.png','2012-return-p7-clinics-to-p8-medical',false);
  await shot('13-spotlight-view.png','2012-data-p8-news-commission-free-housing',true);
  await shot('14-non-spotlight-view.png','2012-data-p8-news-commission-free-housing',false);

  // Full forward completion, reverse traversal, and forward restoration.
  await page.evaluate(() => window.EDMUND_2012_B2_STAGE4_DEBUG.reset());
  const started = Date.now();
  await page.evaluate(total => { for (let index=0; index<total; index+=1) window.EDMUND_2012_B2_STAGE4_DEBUG.next(); }, manifest.steps.length);
  const forwardMs = Date.now() - started;
  let completed = await debugState();
  assert.equal(completed.dataCompletedIds.length, 169);
  assert.equal(completed.dataStageComplete, true);
  assert.equal(new Set(completed.dataEvidenceBankIds).size, completed.dataEvidenceBankIds.length, 'bank IDs are duplicate-free');
  assert.equal(new Set(completed.dataReachedEvidenceIds).size, completed.dataReachedEvidenceIds.length, 'reached evidence IDs are duplicate-free');
  assert.deepEqual(await bankCounts(), ['10 句','10 句','15 句']);
  await shot('12-final-stage4-step.png','2012-data-stage4-evidence-audit-complete',false);

  const reverseStarted = Date.now();
  await page.evaluate(total => { for (let index=1; index<total; index+=1) window.EDMUND_2012_B2_STAGE4_DEBUG.prev(); }, manifest.steps.length);
  const reverseMs = Date.now() - reverseStarted;
  assert.equal((await debugState()).stepId, manifest.steps[0].id);
  assert.equal((await visibleUnitIds()).length, 1);
  assert.deepEqual(await bankCounts(), ['0 句','0 句','0 句']);
  await go('2012-data-stage4-evidence-audit-complete');
  assert.equal((await visibleUnitIds()).length, 153);
  assert.deepEqual(await bankCounts(), ['10 句','10 句','15 句']);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_STAGE4_DEBUG);
  completed = await debugState();
  assert.equal(completed.stepId, '2012-data-stage4-evidence-audit-complete');
  assert.equal(completed.dataStageComplete, true);
  assert.equal(await page.locator('.p4-curation-stage .curation-stage-item[data-stage="data"]').getAttribute('class').then(value => value.includes('done')), true);

  // Cumulative-stage regression: Stage 4 projects the complete Stage 3 teaching
  // layer alongside all Stage 1 marks and Stage 2 stamps. The projection is
  // visual only: the learner's genuinely reached Stage 3 state stays unchanged.
  const cumulativeContext = await browser.newContext({viewport:{width:2520,height:1512},deviceScaleFactor:1,reducedMotion:'reduce'});
  const cumulativePage = await cumulativeContext.newPage();
  await cumulativePage.goto(`${baseUrl}/paper3/2012-b2/?curation=3&v=2012b2p5v19`,{waitUntil:'domcontentloaded'});
  await cumulativePage.evaluate(() => localStorage.clear());
  await cumulativePage.reload({waitUntil:'domcontentloaded'});
  await cumulativePage.waitForFunction(() => window.EDMUND_2012_B2_PODCAST_DEBUG?.getState().activeStage === 3);
  await cumulativePage.waitForFunction(() => document.querySelector('#p3-audio')?.readyState >= 1);
  await cumulativePage.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.seek(858.45));
  const reachedNotes = await cumulativePage.locator('.p3-generated-note').count();
  const reachedState = await cumulativePage.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.getState());
  assert.ok(reachedNotes > 0, 'Stage 3 must project reached generated notes before the transition');
  await cumulativePage.evaluate(() => window.EDMUND_2012_B2_STAGE4_DEBUG.enter());
  await cumulativePage.waitForFunction(() => window.EDMUND_2012_B2_STAGE4_DEBUG?.getState().activeStage === 4);
  assert.equal(await cumulativePage.locator('.p3-generated-note').count(), allPodcastNoteCount, 'Stage 4 must project all Stage 3 generated notes');
  assert.equal(await cumulativePage.locator('.p3-transcript-mark.is-revealed').count(), await cumulativePage.locator('.p3-transcript-mark').count(), 'Stage 4 must project all Stage 3 transcript marks');
  const projectedState = await cumulativePage.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.getState());
  assert.deepEqual(projectedState.podcastHeardCueIds, reachedState.podcastHeardCueIds, 'Stage 4 projection must preserve the honest Stage 3 heard-cue history');
  assert.deepEqual(projectedState.podcastCompletedIds, reachedState.podcastCompletedIds, 'Stage 4 projection must preserve the honest Stage 3 completion history');
  assert.equal(await cumulativePage.locator('.p2-category-stamps:not([hidden])').count(), 14, 'Stage 4 must preserve all Stage 2 stamps after a real Stage 3 transition');
  assert.equal(await cumulativePage.locator('.curation-mark.is-revealed').count(), await cumulativePage.locator('.curation-mark').count(), 'Stage 4 must preserve all Stage 1 teaching marks after a real Stage 3 transition');
  await cumulativeContext.close();

  assert.deepEqual(browserErrors, [], `browser console/page errors: ${browserErrors.join('\n')}`);
  console.log(JSON.stringify({
    ok:true,steps:manifest.steps.length,sourceUnits:manifest.units.length,sources:manifest.sources.length,
    routes:manifest.routes.length,targetAudit:manifest.targetAudit.length,
    authoredAnalysisRecords:manifest.authoredAnalysis.recordCount,analysisAudit:manifest.analysisAudit.length,
    bank:{A:10,B:10,C:15},
    forwardMs,reverseMs,screenshots:fs.readdirSync(outputDir).sort()
  }, null, 2));
} finally {
  await browser.close();
}
