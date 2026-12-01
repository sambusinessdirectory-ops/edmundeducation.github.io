import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH || '/Users/sammak/.npm/_npx/d537ee5ee2a13f03/node_modules/playwright';
const {chromium} = require(playwrightPath);
const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8771';
const outputDir = process.env.CURATION_OUTPUT_DIR || path.resolve(process.cwd(), '../../outputs');
fs.mkdirSync(outputDir, {recursive: true});

const browser = await chromium.launch({headless: true});
const context = await browser.newContext({viewport: {width: 2520, height: 1512}, deviceScaleFactor: 1, reducedMotion: 'reduce'});
await context.route('**/*.mp3*', route => route.fulfill({status: 204, body: ''}));
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });

const state = () => page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.getState());
const next = () => page.locator('#curation-next').click();
const prev = () => page.locator('#curation-prev').click();
const screenshot = name => page.screenshot({path: path.join(outputDir, name), animations: 'disabled'});
const checked = () => page.locator('.curation-category-choices input[data-category-task]:checked').evaluateAll(nodes => nodes.map(node => node.value));
const uncertainChecked = () => page.locator('.curation-category-choices input[data-category-uncertain]').isChecked();
const visibleStampText = id => page.locator(`.curation-category-stamps[data-step-id="${id}"]:not([hidden])`).textContent();
const podcastDocumentStampText = () => page.locator('.curation-category-document-stamps:not([hidden])').textContent();

try {
  await page.goto(`${baseUrl}/paper3/2015-b2/?curation=1`, {waitUntil: 'networkidle'});
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().open === true);

  const manifest = await page.evaluate(() => ({
    steps: window.EDMUND_2015_B2_CURATION_DEBUG.categorySteps,
    audit: window.EDMUND_2015_B2_CURATION_DEBUG.targetAudit
  }));
  assert.equal(manifest.steps.length, 12, 'Stage 2 must contain eight document and four note-heading units');
  assert.equal(new Set(manifest.steps.map(step => step.id)).size, 12, 'Stage 2 IDs must be unique');
  assert.deepEqual(manifest.audit, [], 'all Stage 1 and Stage 2 native targets must resolve');
  assert.equal(manifest.steps.filter(step => step.page === 9).length, 2, 'page 9 documents must remain separate');
  assert.equal(manifest.steps.filter(step => step.page === 3).length, 4, 'all authentic note headings must be separate');

  assert.equal(await page.locator('[data-stage="categorize"]').isEnabled(), true, 'Stage 2 must be accessible before Stage 1 is complete');
  await page.locator('[data-stage="categorize"]').click();
  assert.equal((await state()).stage, 2, 'fresh entry may open Stage 2 directly');
  assert.equal((await state()).stageComplete, false, 'free Stage 2 access must not falsely complete Stage 1');
  assert.equal(await page.locator('#curation-step-jump option:disabled').count(), 0, 'every Stage 2 step must be freely accessible');
  assert.ok(await page.locator('#page-4 .email-window .curation-mark.is-revealed').count() > 0, 'Stage 2 must retain the Stage 1 boss-letter annotations');
  assert.equal(await page.locator('#page-4 [data-curation-task].curation-task-revealed').count(), 3, 'Stage 2 must retain the boss-letter A/B/C task annotations');
  assert.equal((await podcastDocumentStampText()).replace(/\s+/g, ''), 'AB', 'the podcast document must carry upper-left A and B stamps');
  await page.locator('#page-4 .bubble-email > h2:first-of-type').scrollIntoViewIfNeeded();
  await screenshot('2015-b2-stage2-boss-letter-annotations.png');
  await screenshot('2015-b2-free-navigation-stage2-before-part1.png');
  await page.locator('#curation-step-jump').selectOption('p2-note-performance');
  await page.locator('#page-3 .conference-notes > h2').scrollIntoViewIfNeeded();
  await screenshot('2015-b2-stage2-podcast-ab-document-stamps.png');
  await page.locator('#curation-step-jump').selectOption(manifest.steps.at(-1).id);
  assert.equal((await state()).stepId, manifest.steps.at(-1).id, 'the final Stage 2 step must be directly selectable');
  await page.locator('#curation-step-jump').selectOption(manifest.steps[0].id);
  assert.equal((await state()).stepId, manifest.steps[0].id, 'the first Stage 2 step must remain directly selectable');
  await page.locator('[data-stage="instruction"]').click();
  assert.equal((await state()).stage, 1, 'Stage 1 remains freely accessible after visiting Stage 2');
  assert.equal(await page.locator('.curation-category-document-stamps').isHidden(), true, 'podcast document stamps remain specific to Stage 2');

  while (!(await state()).stageComplete) await next();
  assert.equal(await page.locator('[data-stage="categorize"]').isEnabled(), true, 'Stage 2 remains accessible after Stage 1');
  await next();
  assert.equal((await state()).stage, 2, 'completed Stage 1 transitions into Stage 2');
  assert.equal((await state()).stepId, manifest.steps[0].id);
  assert.equal(await page.locator('.curation-route-stamp:not([hidden])').count(), 0, 'Stage 2 must not duplicate Stage 1 route stamps');
  await screenshot('2015-b2-part2-01-first-document-wide.png');

  // First-step reload preserves the Stage 2 entry point and provisional default.
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().stage === 2);
  assert.equal((await state()).stepId, manifest.steps[0].id);
  assert.deepEqual(await checked(), ['A']);

  const shotById = new Map([
    ['p2-doc-myface', '2015-b2-part2-02-task-a-wide.png'],
    ['p2-doc-anca-email', '2015-b2-part2-03-task-b-wide.png'],
    ['p2-doc-gossip-week', '2015-b2-part2-04-task-c-wide.png'],
    ['p2-doc-skype-chat', '2015-b2-part2-05-multi-task-wide.png'],
    ['p2-note-performance', '2015-b2-part2-06-uncertain-wide.png']
  ]);

  for (let index = 0; index < manifest.steps.length; index += 1) {
    const step = manifest.steps[index];
    assert.equal((await state()).stepId, step.id, `forward step ${index + 1} must match manifest`);
    assert.equal(await page.locator(step.selector).count(), 1, `${step.id} must target one native heading`);
    assert.equal(await page.locator(step.selector).getAttribute('data-category-step-id'), step.id);
    const targetRect = await page.locator(step.selector).evaluate(node => {
      const rect = node.getBoundingClientRect();
      return {top: rect.top, bottom: rect.bottom, height: innerHeight};
    });
    assert.ok(targetRect.bottom > 150 && targetRect.top < targetRect.height, `${step.id} must be visible after navigation`);
    assert.deepEqual((await checked()).sort(), [...step.initialTasks].sort(), `${step.id} default tasks`);
    assert.equal(await uncertainChecked(), step.uncertain === true && step.initialTasks.length === 0, `${step.id} uncertain default`);
    const stampText = (await visibleStampText(step.id)).replace(/\s+/g, '');
    assert.equal(stampText, step.initialTasks.length ? step.initialTasks.join('') : '?', `${step.id} visible stamp`);

    if (step.id === 'p2-doc-skype-chat') {
      await page.locator('input[data-category-task][value="C"]').check();
      assert.deepEqual((await checked()).sort(), ['B', 'C']);
      assert.equal((await visibleStampText(step.id)).replace(/\s+/g, ''), 'BC');
      await page.reload({waitUntil: 'networkidle'});
      await page.waitForFunction(id => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().stepId === id, step.id);
      assert.deepEqual((await checked()).sort(), ['B', 'C'], 'multi-task choice survives reload');
      assert.deepEqual((await state()).categoryOriginalChoices[step.id], {tasks: ['B'], uncertain: false}, 'original provisional choice remains available for future revision');
    }

    if (shotById.has(step.id)) await screenshot(shotById.get(step.id));

    if (index === 5) {
      await page.reload({waitUntil: 'networkidle'});
      await page.waitForFunction(id => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().stepId === id, step.id);
      assert.equal((await state()).stage, 2, 'midpoint reload returns to Stage 2');
    }
    await next();
  }

  const finished = await state();
  assert.equal(finished.categorizeComplete, true);
  assert.equal(finished.categoryCompletedIds.length, 12);
  assert.match(await page.locator('#curation-next').textContent(), /Stage 2 已完成/);
  assert.equal(await page.locator('[data-stage="podcast"]').isDisabled(), false, 'implemented Stage 3 remains freely accessible');
  assert.equal(await page.locator('[data-stage="data"]').isDisabled(), false, 'implemented Stage 4 remains freely accessible without Stage 3 completion');
  assert.equal(await page.locator('[data-stage="writing"]').isDisabled(), false, 'implemented Stage 5 remains freely accessible without Stage 2 completion');
  await screenshot('2015-b2-part2-07-final-wide.png');

  // End reload, chapter return/resume and spotlight persistence.
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().categorizeComplete === true);
  assert.equal((await state()).stepId, manifest.steps.at(-1).id);
  await page.locator('[data-stage="instruction"]').click();
  assert.equal((await state()).stage, 1);
  assert.ok(await page.locator('.curation-route-stamp:not([hidden])').count() > 0, 'returning to Stage 1 restores its route stamps');
  await page.locator('[data-stage="categorize"]').click();
  assert.equal((await state()).stepId, manifest.steps.at(-1).id, 'return to Stage 2 resumes last position');
  await page.locator('#curation-spotlight').uncheck();
  assert.equal((await state()).spotlight, false);
  await page.reload({waitUntil: 'networkidle'});
  assert.equal((await state()).spotlight, false, 'spotlight choice survives reload');
  await page.locator('#curation-spotlight').check();

  // Full reverse walk: each future stamp disappears, then forward return restores it.
  for (let index = manifest.steps.length - 1; index > 0; index -= 1) {
    await prev();
    assert.equal((await state()).stepId, manifest.steps[index - 1].id);
    assert.equal(await page.locator(`.curation-category-stamps[data-step-id="${manifest.steps[index].id}"]`).isHidden(), true, 'future stamp hides on rewind');
  }
  assert.equal(await page.locator('#curation-prev').isDisabled(), true);
  for (let index = 1; index < manifest.steps.length; index += 1) {
    await next();
    assert.equal((await state()).stepId, manifest.steps[index].id);
  }

  assert.deepEqual(errors, [], `browser console errors: ${errors.join(' | ')}`);
  console.log('2015 B2 Super Curation Part 2 browser test passed: Stage 1 boss-letter annotations retained in Stage 2, podcast document-level A/B stamps, fresh Stage 2 entry before Part 1, 12 freely selectable native units, A/B/C, multi-task, uncertainty, saved selections, forward/reverse navigation, Stage 1 return/resume, reloads, spotlight and ten wide screenshots.');
} finally {
  await browser.close();
}
