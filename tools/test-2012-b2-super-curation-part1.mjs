import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8772';
const outputDir = process.env.CURATION_OUTPUT_DIR || path.resolve(process.cwd(), '../../outputs');
fs.mkdirSync(outputDir, {recursive: true});
const mapping = fs.readFileSync(path.resolve(process.cwd(), 'docs/paper3/2012_B2_PART1_SOURCE_MAPPING.md'), 'utf8');

const browser = await chromium.launch({headless: true});
const context = await browser.newContext({
  viewport: {width: 2520, height: 1512},
  deviceScaleFactor: 1,
  reducedMotion: 'reduce'
});
const page = await context.newPage();
const consoleErrors = [];
page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
page.on('pageerror', error => consoleErrors.push(error.stack || error.message));

async function state() {
  return page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.getState());
}
async function waitForStep(id) {
  await page.waitForFunction(expected => window.EDMUND_2012_B2_CURATION_DEBUG?.getState().stepId === expected, id);
}
async function next() {
  const before = await state();
  await page.locator('#curation-next').click();
  if (before.position < 66) {
    await page.waitForFunction(position => window.EDMUND_2012_B2_CURATION_DEBUG.getState().position !== position, before.position);
  }
}
async function screenshot(name) {
  await page.waitForFunction(() => {
    const target = document.querySelector('.curation-target');
    if (!target) return false;
    const rect = target.getBoundingClientRect();
    return rect.bottom > 166 && rect.top < innerHeight - 20;
  });
  await page.waitForTimeout(200);
  await page.screenshot({path: path.join(outputDir, name), animations: 'disabled'});
}
async function futureRevealCount() {
  return page.evaluate(() => {
    const debug = window.EDMUND_2012_B2_CURATION_DEBUG;
    const at = debug.getState().position;
    const indexById = new Map(debug.steps.map((step, index) => [step.id, index]));
    return [...document.querySelectorAll('.curation-mark.is-revealed')].filter(mark => {
      const ids = (mark.dataset.stepIds || '').split(',').filter(Boolean);
      return ids.length && ids.every(id => (indexById.get(id) ?? -1) > at);
    }).length;
  });
}

try {
  await page.goto(`${baseUrl}/paper3/2012-b2/?curation=1`, {waitUntil: 'networkidle'});
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_CURATION_DEBUG?.getState().open === true);

  const manifest = await page.evaluate(() => ({
    steps: window.EDMUND_2012_B2_CURATION_DEBUG.steps,
    audit: window.EDMUND_2012_B2_CURATION_DEBUG.targetAudit,
    enabledStages: [...document.querySelectorAll('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item:not(:disabled)')].map(item => item.dataset.stage),
    disabledStages: [...document.querySelectorAll('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item:disabled')].map(item => item.dataset.stage),
    jumpOptionCount: document.querySelectorAll('#curation-step-jump option').length,
    disabledJumpOptionCount: document.querySelectorAll('#curation-step-jump option:disabled').length,
    futureStageLabels: [...document.querySelectorAll('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="podcast"] .curation-stage-count, .curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="data"] .curation-stage-count, .curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="writing"] .curation-stage-count')].map(node => node.textContent.trim()),
    loadedScripts: [...document.scripts].map(script => script.src),
    futureSurfaceText: document.querySelector('.curation-dock')?.textContent || ''
  }));
  assert.equal(manifest.steps.length, 67, 'Stage 1 must contain 67 mapped steps');
  assert.equal(new Set(manifest.steps.map(step => step.id)).size, 67, 'step IDs must be unique');
  assert.equal(manifest.steps.filter(step => step.sourceJump).length, 6, 'Stage 1 must contain six non-revealing source routes');
  for (const step of manifest.steps) {
    assert.ok(mapping.includes(`\`${step.id}\``), `source mapping is missing ${step.id}`);
    assert.ok(mapping.includes(step.phrase || step.quote), `source mapping is missing the exact phrase for ${step.id}`);
  }
  assert.deepEqual(manifest.audit, [], 'every exact source phrase must resolve');
  assert.deepEqual(manifest.enabledStages, ['instruction', 'categorize', 'podcast', 'data', 'writing'], 'all five implemented stages must be freely selectable');
  assert.deepEqual(manifest.disabledStages, []);
  assert.equal(manifest.jumpOptionCount, 67, 'all Stage 1 steps must appear in the jump menu');
  assert.equal(manifest.disabledJumpOptionCount, 0, 'no Stage 1 jump option may be locked');
  assert.deepEqual(manifest.futureStageLabels, ['可選擇', '可選擇', '可選擇']);
  assert.ok(manifest.loadedScripts.some(src => src.includes('/2012-b2/super-curation-data.js')));
  assert.ok(manifest.loadedScripts.some(src => src.includes('/2012-b2/super-curation.js')));
  assert.doesNotMatch(manifest.futureSurfaceText, /模範文章|開始分類|播放錄音|開始寫作/, 'future-stage answers or controls must not appear');
  assert.equal((await state()).stepId, manifest.steps[0].id);
  assert.equal(await futureRevealCount(), 0);

  // Free browsing does not fake completion: a direct final-card review records
  // only that card, then a reset restores the clean sequential QA baseline.
  await page.locator('#curation-step-jump').selectOption('p1-stage-complete');
  await waitForStep('p1-stage-complete');
  await page.locator('#curation-next').click();
  assert.equal((await state()).completedIds.length, 1);
  assert.equal((await state()).stageComplete, false, 'direct final-step access must not complete Stage 1');
  await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.reset());
  await waitForStep(manifest.steps[0].id);

  await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0, 'spotlight off must hide all masks');
  assert.equal(await page.locator('.curation-target').count(), 1, 'active outline must remain when spotlight is off');
  await screenshot('2012-b2-stage1-01-first-step-wide.png');

  await page.locator('#curation-bookmark').click();
  assert.deepEqual((await state()).bookmarks, [manifest.steps[0].id]);
  await page.locator('#curation-help').click();
  assert.equal(await page.locator('.curation-help-dialog[open]').count(), 1, 'help must open a writable question form');
  await page.locator('#curation-help-question').fill('這句為甚麼只控制寫作身分？');
  await page.locator('#curation-help-form button[type="submit"]').click();
  assert.match(await page.locator('#curation-help-status').textContent(), /未有傳送/);
  await page.locator('#curation-help-close').click();

  const visitedForward = [];
  while ((await state()).stepId !== 'p1-task-b-required-advice') {
    visitedForward.push((await state()).stepId);
    assert.equal(await futureRevealCount(), 0);
    await next();
  }
  assert.equal(new Set(visitedForward).size, visitedForward.length, 'forward navigation must visit unique ordered steps');
  await screenshot('2012-b2-stage1-02-middle-step-wide.png');

  while ((await state()).stepId !== 'p1-route-c-lionel-statistics') await next();
  await page.waitForSelector('#curation-route-arrow:not([hidden])');
  assert.equal(await page.locator('#curation-route-arrow:not([hidden])').count(), 1, 'source route arrow must be visible');
  assert.match(await page.locator('.curation-route-callout').textContent(), /Data File p\.8/);
  assert.equal(await page.locator('#page-8 h2').first().evaluate(node => getComputedStyle(node).visibility), 'visible', 'route destination heading must remain visible');
  assert.equal(await page.locator('#page-8 table').evaluate(node => getComputedStyle(node).visibility), 'hidden', 'route must not reveal linked evidence during Part 1');
  await screenshot('2012-b2-stage1-03-source-route-wide.png');

  while (!(await state()).stageComplete) await next();
  const completed = await state();
  assert.equal(completed.stepId, 'p1-stage-complete');
  assert.equal(completed.completedIds.length, 67);
  assert.equal(completed.stageComplete, true);
  assert.equal(await page.locator('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage) .curation-stage-item[data-stage="instruction"].done').count(), 1);
  assert.match(await page.locator('#curation-next').textContent(), /進入 Stage 2/);
  assert.equal(await page.locator('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item[data-stage="categorize"]:not(:disabled)').count(), 1, 'Stage 2 must remain freely selectable');
  assert.equal(await page.locator('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item[data-stage="podcast"]:not(:disabled)').count(), 1, 'implemented Stage 3 must remain freely selectable');
  assert.equal(await page.locator('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item[data-stage="data"]:not(:disabled)').count(), 1, 'implemented Stage 4 must remain freely selectable');
  assert.equal(await page.locator('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item[data-stage="writing"]:not(:disabled)').count(), 1, 'implemented Stage 5 must remain freely selectable');
  await screenshot('2012-b2-stage1-04-final-step-wide.png');

  await page.reload({waitUntil: 'networkidle'});
  await waitForStep('p1-stage-complete');
  assert.equal((await state()).stageComplete, true, 'final reload must restore completion');

  await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.reset());
  await page.reload({waitUntil: 'networkidle'});
  await waitForStep(manifest.steps[0].id);
  assert.equal((await state()).completedIds.length, 0, 'beginning reload must stay at the beginning');

  for (let index = 0; index < Math.floor(manifest.steps.length / 2); index += 1) await next();
  const middleReload = await state();
  await page.reload({waitUntil: 'networkidle'});
  await waitForStep(middleReload.stepId);
  assert.equal((await state()).completedIds.length, middleReload.completedIds.length, 'middle reload must retain completion count');

  while (!(await state()).stageComplete) await next();
  const visitedReverse = [];
  for (let index = manifest.steps.length - 1; index > 0; index -= 1) {
    visitedReverse.push((await state()).stepId);
    await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.prev());
    assert.equal(await futureRevealCount(), 0, `backward projection leaked after index ${index}`);
  }
  assert.equal((await state()).position, 0, 'reverse navigation must reach the first step');
  assert.equal(new Set(visitedReverse).size, 66, 'reverse navigation must visit every later step exactly once');

  await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.goById('p1-route-c-lionel-statistics'));
  await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.setSpotlight(true));
  await page.waitForFunction(() => document.querySelectorAll('.curation-mask:not([hidden])').length === 4);
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 4, 'spotlight on must create four visible masks');
  await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0);

  assert.deepEqual(consoleErrors, [], `browser console errors:\n${consoleErrors.join('\n')}`);
  console.log('2012 B2 Super Curation Part 1 browser test passed: 67 freely selectable steps, honest completion, exact targets, six routes, help, bookmarks, reloads, spotlight, reverse navigation and four wide screenshots.');
} finally {
  await browser.close();
}
