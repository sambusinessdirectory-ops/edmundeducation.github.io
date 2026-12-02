import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8771';
const outputDir = process.env.CURATION_OUTPUT_DIR || path.resolve(process.cwd(), '../../outputs');
fs.mkdirSync(outputDir, {recursive: true});
const mapping = fs.readFileSync(path.resolve(process.cwd(), 'docs/paper3/2015_B2_PART1_SOURCE_MAPPING.md'), 'utf8');

const browser = await chromium.launch({headless: true});
const context = await browser.newContext({
  viewport: {width: 2520, height: 1512},
  deviceScaleFactor: 1,
  reducedMotion: 'reduce'
});
const page = await context.newPage();
const consoleErrors = [];
page.on('console', message => {
  if (message.type() === 'error') consoleErrors.push(message.text());
});
page.on('pageerror', error => consoleErrors.push(error.stack || error.message));

async function state() {
  return page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.getState());
}
async function waitForStep(id) {
  await page.waitForFunction(expected => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().stepId === expected, id);
}
async function next() {
  const before = await state();
  await page.locator('#curation-next').click();
  if (before.position < 53) await page.waitForFunction(position => window.EDMUND_2015_B2_CURATION_DEBUG.getState().position !== position, before.position);
}
async function screenshot(name) {
  await page.waitForFunction(() => {
    const target = document.querySelector('.curation-target');
    if (!target) return false;
    const rect = target.getBoundingClientRect();
    return rect.bottom > 166 && rect.top < innerHeight - 20;
  });
  await page.waitForTimeout(250);
  await page.screenshot({path: path.join(outputDir, name), animations: 'disabled'});
}
async function futureRevealCount() {
  return page.evaluate(() => {
    const debug = window.EDMUND_2015_B2_CURATION_DEBUG;
    const at = debug.getState().position;
    const indexById = new Map(debug.steps.map((step, index) => [step.id, index]));
    return [...document.querySelectorAll('.curation-mark.is-revealed, .curation-route-stamp:not([hidden])')].filter(mark => {
      const ids = (mark.dataset.stepIds || '').split(',').filter(Boolean);
      return ids.length && ids.every(id => (indexById.get(id) ?? -1) > at);
    }).length;
  });
}

try {
  await page.goto(`${baseUrl}/paper3/2015-b2/?curation=1`, {waitUntil: 'networkidle'});
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().open === true);

  const manifest = await page.evaluate(() => ({
    steps: window.EDMUND_2015_B2_CURATION_DEBUG.steps,
    audit: window.EDMUND_2015_B2_CURATION_DEBUG.targetAudit,
    enabledStages: [...document.querySelectorAll('.curation-stage-item:not(:disabled)')].map(item => item.dataset.stage),
    disabledStages: [...document.querySelectorAll('.curation-stage-item:disabled')].map(item => item.dataset.stage)
  }));
  assert.equal(manifest.steps.length, 54, 'Stage 1 must contain 54 mapped steps');
  assert.equal(new Set(manifest.steps.map(step => step.id)).size, 54, 'step IDs must be unique');
  assert.equal(manifest.steps.filter(step => step.sourceJump).length, 7, 'Stage 1 must contain seven non-revealing source routes');
  for (const step of manifest.steps) {
    assert.ok(mapping.includes(`\`${step.id}\``), `source mapping is missing ${step.id}`);
    assert.ok(mapping.includes(step.phrase || step.quote), `source mapping is missing the exact phrase for ${step.id}`);
  }
  assert.deepEqual(manifest.audit, [], 'every exact source phrase must resolve');
  assert.deepEqual(manifest.enabledStages, ['instruction', 'categorize', 'podcast', 'data', 'writing'], 'all implemented stages must be freely accessible from a fresh state');
  assert.deepEqual(manifest.disabledStages, [], 'no implemented stage may be progress-gated');
  assert.equal((await state()).stepId, manifest.steps[0].id);
  assert.equal(await page.locator('#curation-step-jump option:disabled').count(), 0, 'every Stage 1 step must be freely accessible');
  await page.locator('#curation-step-jump').selectOption(manifest.steps.at(-1).id);
  assert.equal((await state()).stepId, manifest.steps.at(-1).id, 'the final Stage 1 step must be directly selectable');
  await page.locator('#curation-step-jump').selectOption(manifest.steps[0].id);
  assert.equal((await state()).stepId, manifest.steps[0].id, 'the first Stage 1 step must remain directly selectable');
  assert.equal(await futureRevealCount(), 0);
  await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0, 'spotlight off must hide all masks');
  assert.equal(await page.locator('.curation-target').count(), 1, 'active outline must remain with spotlight off');
  await screenshot('2015-b2-stage1-01-first-step-wide.png');

  await page.locator('#curation-bookmark').click();
  assert.deepEqual((await state()).bookmarks, [manifest.steps[0].id]);
  await page.locator('#curation-help').click();
  assert.equal(await page.locator('.curation-help-dialog[open]').count(), 1, 'help must open a writable question form');
  await page.locator('#curation-help-question').fill('這句為甚麼只控制寫作身分？');
  await page.locator('#curation-help-form button[type="submit"]').click();
  assert.match(await page.locator('#curation-help-status').textContent(), /未有傳送/);
  await page.locator('#curation-help-close').click();

  while ((await state()).stepId !== 'p1-task-a-source-myface-selection') await next();
  assert.equal(await page.locator('.curation-target.curation-mark-hint').count(), 1, 'the MyFace source clause must use the green hint class');
  assert.equal(await page.locator('.curation-target').textContent(), 'You could have a look at the Bubblegum MyFace page that we set up');
  await screenshot('2015-b2-stage1-myface-hint-green.png');
  await next();
  assert.equal((await state()).stepId, 'p1-route-a-myface-page');
  await next();
  assert.equal((await state()).stepId, 'p1-task-a-required-popularity-comments');
  assert.equal(await page.locator('.curation-target.curation-mark-A').count(), 1, 'the popularity-and-comments requirement must keep the blue Task A class');
  await screenshot('2015-b2-stage1-myface-requirement-blue.png');

  const middleId = 'p1-task-b-required-concerns';
  while ((await state()).stepId !== middleId) await next();
  assert.equal(await futureRevealCount(), 0);
  await screenshot('2015-b2-stage1-02-middle-step-wide.png');

  const routeId = 'p1-route-c-gossip-week';
  while ((await state()).stepId !== routeId) await next();
  await page.waitForSelector('#curation-route-arrow:not([hidden])');
  assert.equal(await page.locator('#curation-route-arrow:not([hidden])').count(), 1, 'source route arrow must be visible');
  assert.match(await page.locator('.curation-route-callout:not(.stage4-route-callout)').textContent(), /Data File p\.9/);
  assert.equal(await page.locator('.curation-route-stamp-A:not([hidden])').count(), 3, 'all three completed Task A routes must carry an A stamp');
  assert.equal(await page.locator('.curation-route-stamp-B:not([hidden])').count(), 1, 'the completed Task B route must carry a B stamp');
  assert.equal(await page.locator('.curation-route-stamp-C:not([hidden])').count(), 1, 'the current Task C route must carry a C stamp');
  await screenshot('2015-b2-stage1-03-source-route-wide.png');

  while (!(await state()).stageComplete) await next();
  const completed = await state();
  assert.equal(completed.stepId, 'p1-stage-complete');
  assert.equal(completed.completedIds.length, 54);
  assert.equal(completed.stageComplete, true);
  assert.equal(await page.locator('.curation-stage-item[data-stage="instruction"].done').count(), 1);
  assert.match(await page.locator('#curation-next').textContent(), /Stage 1 已完成/);
  await screenshot('2015-b2-stage1-04-final-step-wide.png');

  await page.reload({waitUntil: 'networkidle'});
  await waitForStep('p1-stage-complete');
  assert.equal((await state()).stageComplete, true, 'final reload must restore completion');

  await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.reset());
  await page.reload({waitUntil: 'networkidle'});
  await waitForStep(manifest.steps[0].id);
  assert.equal((await state()).completedIds.length, 0, 'beginning reload must stay at the beginning');

  for (let index = 0; index < Math.floor(manifest.steps.length / 2); index += 1) await next();
  const middleReload = await state();
  await page.reload({waitUntil: 'networkidle'});
  await waitForStep(middleReload.stepId);
  assert.equal((await state()).completedIds.length, middleReload.completedIds.length, 'middle reload must retain completion count');

  while (!(await state()).stageComplete) await next();
  for (let index = manifest.steps.length - 1; index > 0; index -= 1) {
    await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.prev());
    assert.equal(await futureRevealCount(), 0, `backward projection leaked after index ${index}`);
  }
  assert.equal((await state()).position, 0, 'reverse navigation must reach the first step');

  await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.goById('p1-route-c-gossip-week'));
  await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.setSpotlight(true));
  await page.waitForFunction(() => document.querySelectorAll('.curation-mask:not([hidden])').length === 4);
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 4, 'spotlight on must create four visible masks');
  await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0);

  assert.deepEqual(consoleErrors, [], `browser console errors:\n${consoleErrors.join('\n')}`);
  console.log('2015 B2 Super Curation Part 1 browser test passed: 54 freely selectable steps, Stage 2 available immediately, exact targets, mixed MyFace hint/requirement colours, routes, help, bookmarks, reloads, spotlight, reverse navigation and six wide screenshots.');
} finally {
  await browser.close();
}
