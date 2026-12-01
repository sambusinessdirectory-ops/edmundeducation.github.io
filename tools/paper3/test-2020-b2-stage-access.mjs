import assert from 'node:assert/strict';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.HOME, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')); }

const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8768';
const browserName = process.env.CURATION_BROWSER || 'chromium';
const browser = await playwright[browserName].launch({headless:true});
const context = await browser.newContext({viewport:{width:1440,height:900}, reducedMotion:'reduce'});
const page = await context.newPage();
const errors = [];
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
page.on('pageerror', error => errors.push(error.stack || error.message));

try {
  await page.goto(`${baseUrl}/paper3/2020-b2/?curation=1`, {waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2020_B2_CURATION_DEBUG && window.EDMUND_2020_B2_STAGE4_DEBUG);

  const initial = await page.evaluate(() => ({
    disabled:[...document.querySelectorAll('.curation-stage-item')].filter(item => item.disabled).map(item => item.dataset.stage),
    unavailable:[...document.querySelectorAll('.curation-stage-count')].filter(item => item.textContent.includes('未開放')).length,
    state:window.EDMUND_2020_B2_CURATION_DEBUG.getState()
  }));
  assert.deepEqual(initial.disabled, []);
  assert.equal(initial.unavailable, 0);
  assert.equal(initial.state.stageComplete, false);
  assert.equal(initial.state.stage2Complete, false);
  assert.equal(initial.state.stage3Complete, false);
  const initialProgress = await page.evaluate(() => {
    const state = window.EDMUND_2020_B2_CURATION_DEBUG.getState();
    return {
      currentStepId:state.currentStepId, completedIds:state.completedIds,
      categoryStepId:state.categoryStepId, categoryCompletedIds:state.categoryCompletedIds,
      podcastStepId:state.podcastStepId, podcastCompletedIds:state.podcastCompletedIds,
      heardCueIds:state.heardCueIds, transcriptReviewIds:state.transcriptReviewIds,
      generatedNotes:state.generatedNotes, completedThrough:state.completedThrough,
      stageComplete:state.stageComplete, stage2Complete:state.stage2Complete, stage3Complete:state.stage3Complete
    };
  });

  await page.click('[data-stage="categorize"]');
  assert.equal(await page.evaluate(() => window.EDMUND_2020_B2_CURATION_DEBUG.getState().stageId), 'categorize');
  const stage2Projection = await page.evaluate(() => ({
    total:document.querySelectorAll('.curation-mark').length,
    revealed:document.querySelectorAll('.curation-mark.is-revealed').length,
    level:window.EDMUND_2020_B2_CURATION_DEBUG.getProjectionLevel()
  }));
  assert.ok(stage2Projection.total > 0);
  assert.equal(stage2Projection.revealed, stage2Projection.total);
  assert.equal(stage2Projection.level, 1);

  await page.click('[data-stage="podcast"]');
  assert.equal(await page.evaluate(() => window.EDMUND_2020_B2_CURATION_DEBUG.getState().stageId), 'podcast');
  const stage3Projection = await page.evaluate(() => ({
    stage1Complete:[...document.querySelectorAll('.curation-mark')].every(mark => mark.classList.contains('is-revealed')),
    stage2Stamps:document.querySelectorAll('.curation-category-stamps').length,
    expectedStage2Stamps:window.EDMUND_2020_B2_CURATION_DEBUG.categories.filter(item => !item.final && !item.authority).length,
    level:window.EDMUND_2020_B2_CURATION_DEBUG.getProjectionLevel()
  }));
  assert.equal(stage3Projection.stage1Complete, true);
  assert.equal(stage3Projection.stage2Stamps, stage3Projection.expectedStage2Stamps);
  assert.equal(stage3Projection.level, 2);

  await page.click('[data-stage="data"]');
  await page.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG.getState().active === true);
  assert.equal(await page.evaluate(() => document.querySelector('[data-stage="writing"]').disabled), false);
  const stage4Projection = await page.evaluate(() => ({
    stage1Complete:[...document.querySelectorAll('.curation-mark')].every(mark => mark.classList.contains('is-revealed')),
    stage2Stamps:document.querySelectorAll('.curation-category-stamps').length,
    expectedStage2Stamps:window.EDMUND_2020_B2_CURATION_DEBUG.categories.filter(item => !item.final && !item.authority).length,
    stage3Notes:document.querySelectorAll('.curation-generated-note:not([hidden]) li').length,
    expectedStage3Notes:window.EDMUND_2020_B2_CURATION_DEBUG.podcastCues.length,
    transcriptReached:document.querySelectorAll('.curation-transcript-turn[data-reached="true"]').length,
    expectedTranscriptTurns:window.EDMUND_2020_B2_CURATION_DEBUG.transcriptTurns.length,
    level:window.EDMUND_2020_B2_CURATION_DEBUG.getProjectionLevel()
  }));
  assert.equal(stage4Projection.stage1Complete, true);
  assert.equal(stage4Projection.stage2Stamps, stage4Projection.expectedStage2Stamps);
  assert.equal(stage4Projection.stage3Notes, stage4Projection.expectedStage3Notes);
  assert.equal(stage4Projection.transcriptReached, stage4Projection.expectedTranscriptTurns);
  assert.equal(stage4Projection.level, 3);
  const projectedProgress = await page.evaluate(() => {
    const state = window.EDMUND_2020_B2_CURATION_DEBUG.getState();
    return {
      currentStepId:state.currentStepId, completedIds:state.completedIds,
      categoryStepId:state.categoryStepId, categoryCompletedIds:state.categoryCompletedIds,
      podcastStepId:state.podcastStepId, podcastCompletedIds:state.podcastCompletedIds,
      heardCueIds:state.heardCueIds, transcriptReviewIds:state.transcriptReviewIds,
      generatedNotes:state.generatedNotes, completedThrough:state.completedThrough,
      stageComplete:state.stageComplete, stage2Complete:state.stage2Complete, stage3Complete:state.stage3Complete
    };
  });
  assert.deepEqual(projectedProgress, initialProgress, 'cumulative projection must not fabricate saved prior-stage progress');

  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().active === true && window.EDMUND_2020_B2_CURATION_DEBUG?.getProjectionLevel() === 3);
  const reloadedProjection = await page.evaluate(() => ({
    stage1Complete:[...document.querySelectorAll('.curation-mark')].every(mark => mark.classList.contains('is-revealed')),
    stage2Stamps:document.querySelectorAll('.curation-category-stamps').length,
    stage3Notes:document.querySelectorAll('.curation-generated-note:not([hidden]) li').length,
    transcriptReached:document.querySelectorAll('.curation-transcript-turn[data-reached="true"]').length
  }));
  assert.deepEqual(reloadedProjection, {
    stage1Complete:true,
    stage2Stamps:stage4Projection.expectedStage2Stamps,
    stage3Notes:stage4Projection.expectedStage3Notes,
    transcriptReached:stage4Projection.expectedTranscriptTurns
  });

  await page.click('[data-stage="writing"]');
  await page.waitForFunction(() => document.body.classList.contains('curation-writing-active'));
  const writing = await page.evaluate(() => ({
    active:document.querySelector('[data-stage="writing"]').classList.contains('active'),
    current:document.querySelector('[data-stage="writing"]').getAttribute('aria-current'),
    dockHidden:document.querySelector('.curation-dock').hidden,
    qabPressed:document.querySelector('[data-filter="qab"]').getAttribute('aria-pressed'),
    page12Hidden:document.querySelector('#page-12').hidden,
    disabled:[...document.querySelectorAll('.curation-stage-item')].filter(item => item.disabled).map(item => item.dataset.stage)
  }));
  assert.deepEqual(writing, {active:true,current:'step',dockHidden:true,qabPressed:'true',page12Hidden:false,disabled:[]});

  await page.click('[data-stage="instruction"]');
  await page.waitForFunction(() => window.EDMUND_2020_B2_CURATION_DEBUG.getState().stageId === 'instruction');
  const returned = await page.evaluate(() => ({
    writingMode:document.body.classList.contains('curation-writing-active'),
    dockHidden:document.querySelector('.curation-dock').hidden,
    allPressed:document.querySelector('[data-filter="all"]').getAttribute('aria-pressed'),
    disabled:[...document.querySelectorAll('.curation-stage-item')].filter(item => item.disabled).map(item => item.dataset.stage)
  }));
  assert.deepEqual(returned, {writingMode:false,dockHidden:false,allPressed:'true',disabled:[]});
  assert.deepEqual(errors, []);
  console.log(`${browserName}: 2020 B2 cumulative access passed — Stage 2 projects Stage 1, Stage 3 projects Stages 1–2, Stage 4 projects Stages 1–3 without changing saved prior-stage progress; Stage 5 opens the Question-Answer Book.`);
} finally {
  await browser.close();
}
