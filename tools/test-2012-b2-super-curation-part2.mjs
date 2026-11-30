import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8772';
const outputDir = process.env.CURATION_OUTPUT_DIR || path.resolve(process.cwd(), '../../outputs');
fs.mkdirSync(outputDir, {recursive: true});
const mapping = fs.readFileSync(path.resolve(process.cwd(), 'docs/paper3/2012_B2_PART2_SOURCE_MAPPING.md'), 'utf8');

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

const p1State = () => page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.getState());
const p2State = () => page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.getState());
const waitForP2Step = id => page.waitForFunction(expected => window.EDMUND_2012_B2_CATEGORY_DEBUG?.getState().stepId === expected, id);

async function nextP2() {
  const before = await p2State();
  await page.locator('#p2-next').click();
  if (before.position < 13) {
    await page.waitForFunction(position => window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().position !== position, before.position);
  } else {
    await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().categoryStageComplete);
  }
}

async function screenshot(name) {
  await page.waitForFunction(() => {
    const target = document.querySelector('.p2-category-target');
    if (!target) return false;
    const rect = target.getBoundingClientRect();
    return rect.bottom > 166 && rect.top < innerHeight - 20;
  });
  await page.waitForTimeout(100);
  await page.screenshot({path: path.join(outputDir, name), animations: 'disabled'});
}

async function currentSourceWords() {
  return page.evaluate(() => {
    const target = document.querySelector('.p2-category-target');
    const source = target?.closest('.recreated-page');
    if (!source) return null;
    return {
      text: source.innerText.replace(/\s+/g, ' ').trim(),
      display: getComputedStyle(source).display,
      visibility: getComputedStyle(source).visibility,
      pageDisplay: getComputedStyle(source.closest('.paper-page')).display
    };
  });
}

async function assertSourceWordsVisible(label) {
  const source = await currentSourceWords();
  assert.ok(source, `${label}: current source document must resolve`);
  assert.notEqual(source.display, 'none', `${label}: source document must be displayed`);
  assert.notEqual(source.visibility, 'hidden', `${label}: source document must be visible`);
  assert.notEqual(source.pageDisplay, 'none', `${label}: source page must remain displayed`);
  assert.ok(source.text.length > 120, `${label}: source words must remain readable, not redacted`);
}

async function visibleFutureStampCount() {
  return page.evaluate(() => {
    const debug = window.EDMUND_2012_B2_CATEGORY_DEBUG;
    const at = debug.getState().position;
    return debug.steps.filter(step => step.index > at).filter(step => {
      const target = document.querySelector(step.selector);
      const stamp = target?.querySelector(':scope > .p2-category-stamps');
      return stamp && !stamp.hidden;
    }).length;
  });
}

try {
  await page.goto(`${baseUrl}/paper3/2012-b2/?curation=1`, {waitUntil: 'networkidle'});
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG && window.EDMUND_2012_B2_CURATION_DEBUG?.getState().open);

  const manifest = await page.evaluate(() => ({
    steps: window.EDMUND_2012_B2_CATEGORY_DEBUG.steps,
    audit: window.EDMUND_2012_B2_CATEGORY_DEBUG.targetAudit,
    stageTwoDisabled: document.querySelector('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="categorize"]').disabled,
    stageThreeEnabled: !document.querySelector('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="podcast"]').disabled,
    stageFourEnabled: !document.querySelector('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="data"]').disabled,
    stageFiveDisabled: document.querySelector('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="writing"]').disabled,
    futureStageLabels: [...document.querySelectorAll('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="podcast"] .curation-stage-count, .curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="data"] .curation-stage-count, .curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="writing"] .curation-stage-count')].map(node => node.textContent.trim()),
    loadedStageTwoScripts: [...document.scripts].filter(script => /^2-/.test(script.dataset.curationStage || '')).map(script => script.src)
  }));
  assert.equal(manifest.steps.length, 14, 'Stage 2 must contain 14 real source-classification steps');
  assert.equal(new Set(manifest.steps.map(step => step.id)).size, 14, 'Stage 2 step IDs must be unique');
  assert.ok(manifest.steps.every(step => step.kind === 'category'), 'Stage 2 must not contain artificial transition or completion steps');
  assert.equal(manifest.steps[0].id, 'p2-doc-bookmark-note-sheet');
  assert.equal(manifest.steps.at(-1).id, 'p2-note-lionel-book');
  for (const [index, step] of manifest.steps.entries()) {
    assert.equal(step.order, index, `source order must be explicit for ${step.id}`);
    for (const field of ['id', 'selector', 'exactPhrase', 'title', 'documentType', 'initialExplanation', 'verificationReminder', 'sourceRef']) {
      assert.equal(typeof step[field], 'string', `${step.id} is missing ${field}`);
      assert.ok(step[field].trim(), `${step.id} has an empty ${field}`);
    }
    assert.ok(mapping.includes(`\`${step.id}\``), `source mapping is missing ${step.id}`);
    assert.ok(mapping.includes(`\`${step.selector}\``), `source mapping is missing the DOM target for ${step.id}`);
    assert.ok(mapping.includes(step.initialExplanation), `source mapping is missing the initial reason for ${step.id}`);
  }
  assert.deepEqual(manifest.audit, [], 'every Stage 2 selector and exact heading must resolve');
  assert.equal(manifest.stageTwoDisabled, false, 'Stage 2 must be freely selectable before Part 1 completion');
  assert.equal(manifest.stageThreeEnabled, true, 'implemented Stage 3 must be freely selectable');
  assert.equal(manifest.stageFourEnabled, true, 'implemented Stage 4 must be freely selectable');
  assert.equal(manifest.stageFiveDisabled, false, 'implemented Stage 5 must be freely selectable');
  assert.deepEqual(manifest.futureStageLabels, ['可選擇', '可選擇', '可選擇']);
  assert.equal(manifest.loadedStageTwoScripts.length, 2, 'Stage 2 data and controller must load separately');

  // Enter Stage 2 immediately, jump directly to its final card, and verify
  // that free browsing records only the reviewed card—not false completion.
  await page.locator('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) [data-stage="categorize"]').click();
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().activeStage === 2);
  assert.equal(await page.locator('.curation-mark.is-revealed').count(), await page.locator('.curation-mark').count(), 'fresh free Stage 2 access must reveal every Stage 1 annotation');
  assert.equal(await page.locator('.curation-task-revealed').count(), 3, 'fresh free Stage 2 access must reveal all Stage 1 A/B/C paragraph labels');
  assert.equal(await page.locator('#p2-step-jump option').count(), 14);
  assert.equal(await page.locator('#p2-step-jump option:disabled').count(), 0);
  await page.locator('#p2-step-jump').selectOption('p2-note-lionel-book');
  await waitForP2Step('p2-note-lionel-book');
  await page.locator('#p2-next').click();
  assert.equal((await p2State()).categoryCompletedIds.length, 1);
  assert.equal((await p2State()).categoryStageComplete, false, 'direct final-step access must not complete Stage 2');
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.returnToPartOne());
  assert.equal((await p1State()).completedIds.length, 0, 'free Stage 2 access must not fabricate Stage 1 progress');
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.reset());

  while (!(await p1State()).stageComplete) await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.next());
  assert.equal((await p1State()).completedIds.length, 67, 'Part 1 completion must be preserved');
  await page.locator('#curation-next').click();
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.getState().activeStage === 2);
  assert.equal((await p2State()).stepId, 'p2-doc-bookmark-note-sheet');
  assert.equal(await page.locator('.p2-curation-stage:not([hidden])').count(), 1);
  assert.equal(await page.locator('.p2-category-bank:not([hidden])').count(), 1);
  assert.ok(await page.locator('.curation-mark.is-revealed').evaluateAll(nodes => nodes.some(node => {
    const color = getComputedStyle(node).backgroundColor;
    return color !== 'transparent' && color !== 'rgba(0, 0, 0, 0)';
  })), 'completed Stage 1 colour markings must remain visible throughout Stage 2');
  assert.deepEqual(await page.locator('#p2-choices input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['A', 'B', 'C']);
  await assertSourceWordsVisible('first step');
  assert.equal(await page.locator('#page-3 .notes-form-body').evaluate(node => getComputedStyle(node).visibility), 'visible');
  assert.notEqual(await page.locator('#page-3 textarea').first().evaluate(node => getComputedStyle(node).visibility), 'hidden');
  assert.ok(await page.locator('#page-3').innerText().then(text => text.includes('Listen to the weekly podcast programme Bookmark')));
  assert.ok(await page.locator('.paper-page').evaluateAll(nodes => nodes.filter(node => getComputedStyle(node).display !== 'none').length) >= 9, 'surrounding Data File pages must remain available');
  assert.ok(await page.locator('.reference-scan').evaluateAll(nodes => nodes.some(node => getComputedStyle(node).display !== 'none')), 'original-scan disclosures must remain available');
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.setSpotlight(false));
  await screenshot('2012-b2-stage2-01-first-multitask-wide.png');

  await page.locator('#p2-bookmark').click();
  assert.deepEqual((await p2State()).categoryBookmarks, ['p2-doc-bookmark-note-sheet']);
  await page.locator('#p2-revision-toggle').click();
  assert.equal(await page.locator('#p2-revision-panel:not([hidden])').count(), 1);
  await page.locator('#p2-help').click();
  await page.locator('#p2-help-question').fill('標題不足時應怎樣暫定分類？');
  await page.locator('#p2-save-help').click();
  assert.match(await page.locator('#p2-help-status').textContent(), /未有傳送/);

  await nextP2();
  assert.equal((await p2State()).stepId, 'p2-doc-boss-email');
  assert.deepEqual(await page.locator('#p2-choices input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['I']);
  assert.ok(await page.locator('#page-4').innerText().then(text => text.includes("I've got three things for you to do.")));
  await assertSourceWordsVisible('instruction document');

  await nextP2();
  assert.equal((await p2State()).stepId, 'p2-doc-nepalese-blog');
  assert.ok(await page.locator('#page-5').innerText().then(text => text.includes('Today the school secretary asked me')));
  await assertSourceWordsVisible('blog source');
  await nextP2();
  assert.equal((await p2State()).stepId, 'p2-doc-isobel-research');
  assert.ok(await page.locator('#page-6').innerText().then(text => text.includes('There is sufficient evidence at this stage')));
  await assertSourceWordsVisible('Task B source');
  assert.deepEqual(await page.locator('#page-6 .p2-stamp-B:not([hidden])').evaluate(node => {
    const style = getComputedStyle(node);
    return {color:style.color,background:style.backgroundColor};
  }), {color:'rgb(149, 119, 0)',background:'rgb(255, 247, 184)'}, 'Task B stamp must use the gold Task B palette');
  await screenshot('2012-b2-stage2-02-task-b-source-wide.png');

  await nextP2();
  assert.equal((await p2State()).stepId, 'p2-doc-living-newsletter');
  assert.ok(await page.locator('#page-7').innerText().then(text => text.includes('Imagine waking up in a brand new country')));
  await assertSourceWordsVisible('Task A source');
  assert.deepEqual(await page.locator('#page-7 .p2-stamp-A:not([hidden])').evaluate(node => {
    const style = getComputedStyle(node);
    return {color:style.color,background:style.backgroundColor};
  }), {color:'rgb(7, 136, 148)',background:'rgb(201, 245, 247)'}, 'Task A stamp must use the turquoise Task A palette');
  await screenshot('2012-b2-stage2-03-task-a-source-wide.png');

  await nextP2();
  assert.equal((await p2State()).stepId, 'p2-doc-lionel-statistics');
  await assertSourceWordsVisible('Task C source');
  await screenshot('2012-b2-stage2-04-task-c-source-wide.png');

  // Preserve the learner's first confirmed choice when a later revision is saved.
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.goById('p2-doc-living-newsletter'));
  assert.deepEqual((await p2State()).categoryInitialSelections['p2-doc-living-newsletter'], ['A']);
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.setSelection(['A', 'C']));
  await nextP2();
  assert.deepEqual((await p2State()).categorySelections['p2-doc-living-newsletter'], ['A', 'C']);
  assert.deepEqual((await p2State()).categoryInitialSelections['p2-doc-living-newsletter'], ['A']);

  while ((await p2State()).stepId !== 'p2-note-fun-day-details') await nextP2();
  assert.deepEqual(await page.locator('#p2-choices input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['U']);
  await assertSourceWordsVisible('uncertain note heading');
  assert.notEqual(await page.locator('#page-3 .notes-form-body textarea').first().evaluate(node => getComputedStyle(node).visibility), 'hidden');
  await screenshot('2012-b2-stage2-05-uncertain-note-wide.png');

  const reentryStep = (await p2State()).stepId;
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.returnToPartOne());
  assert.equal((await p1State()).stageComplete, true);
  assert.equal((await p1State()).completedIds.length, 67);
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.enter());
  await waitForP2Step(reentryStep);

  while (!(await p2State()).categoryStageComplete) await nextP2();
  const completed = await p2State();
  assert.equal(completed.stepId, 'p2-note-lionel-book');
  assert.equal(completed.categoryCompletedIds.length, 14);
  assert.equal(completed.categoryConfirmedIds.length, 14);
  assert.deepEqual(completed.categorySelections['p2-note-lionel-book'], ['U']);
  assert.match(await page.locator('#p2-next').textContent(), /Stage 2 已完成/);
  assert.equal(await page.locator('.p2-bank-task').count(), 3);
  assert.ok(await page.locator('.p2-bank-task').evaluateAll(nodes => nodes.every(node => /0 句/.test(node.textContent))), 'Stage 2 evidence bank must remain empty');
  assert.equal(await page.locator('.p2-curation-stage [data-stage="podcast"]:not(:disabled)').count(), 1);
  assert.equal(await page.locator('.p2-curation-stage [data-stage="data"]:not(:disabled)').count(), 1);
  assert.equal(await page.locator('.p2-curation-stage [data-stage="writing"]:not(:disabled)').count(), 1);
  await assertSourceWordsVisible('final real step');
  await screenshot('2012-b2-stage2-06-final-real-step-wide.png');

  // Migrate the persisted v2 mistake that stamped Lionel Chan's book A+B+C.
  await page.evaluate(() => {
    const key = 'edmund-paper3-2012-b2-super-curation-v1';
    const stored = JSON.parse(localStorage.getItem(key));
    stored.state.categorySequenceVersion = 2;
    stored.state.categorySelections['p2-note-lionel-book'] = ['A', 'B', 'C'];
    stored.state.categoryInitialSelections['p2-note-lionel-book'] = ['A', 'B', 'C'];
    localStorage.setItem(key, JSON.stringify(stored));
  });
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG?.getState().activeStage === 2);
  await waitForP2Step('p2-note-lionel-book');
  assert.deepEqual((await p2State()).categorySelections['p2-note-lionel-book'], ['U'], 'legacy A+B+C book stamp must migrate to Uncertain');
  assert.deepEqual(await page.locator('#p2-choices input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['U']);
  assert.equal(await page.locator('#page-3 .notes-form-body h3:nth-of-type(6) .p2-stamp-U:not([hidden])').count(), 1);

  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG?.getState().activeStage === 2);
  await waitForP2Step('p2-note-lionel-book');
  assert.equal((await p2State()).categoryStageComplete, true, 'final reload must restore completion on the last real step');
  assert.equal((await p1State()).stageComplete, true, 'Stage 2 persistence must not overwrite Part 1 state');

  for (let index = 13; index > 0; index -= 1) {
    assert.equal(await visibleFutureStampCount(), 0, `future category stamp leaked at index ${index}`);
    await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.prev());
    await assertSourceWordsVisible(`reverse step ${index}`);
  }
  assert.equal((await p2State()).position, 0);
  assert.equal(await visibleFutureStampCount(), 0);
  assert.equal(await page.locator('#p2-next').isEnabled(), true, 'completed Stage 2 must still allow forward review from an earlier step');
  assert.match(await page.locator('#p2-next').textContent(), /下一步/);
  await page.setViewportSize({width: 402, height: 844});
  const narrowActions = await page.locator('.p2-actions-top').evaluate(node => {
    const buttons = [...node.querySelectorAll('button')].map(button => button.getBoundingClientRect());
    const dock = node.closest('.p2-curation-dock').getBoundingClientRect();
    return {dockLeft: dock.left, dockRight: dock.right, buttons: buttons.map(box => ({left: box.left, right: box.right}))};
  });
  assert.ok(narrowActions.buttons.every(box => box.left >= narrowActions.dockLeft && box.right <= narrowActions.dockRight), 'narrow Stage 2 actions must stay inside the dock');
  assert.ok(narrowActions.buttons.every((box, index, boxes) => index === 0 || box.left >= boxes[index - 1].right), 'narrow Stage 2 actions must not overlap');
  await page.setViewportSize({width: 2520, height: 1512});
  await nextP2();
  assert.equal((await p2State()).position, 1, 'forward review must advance after returning to step 1');

  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.reset());
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG?.getState().activeStage === 2);
  await waitForP2Step('p2-doc-bookmark-note-sheet');
  assert.equal((await p2State()).categoryCompletedIds.length, 0, 'beginning reload must remain at the first real step');

  for (let index = 0; index < 7; index += 1) await nextP2();
  const middle = await p2State();
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_CATEGORY_DEBUG?.getState().activeStage === 2);
  await waitForP2Step(middle.stepId);
  assert.equal((await p2State()).categoryCompletedIds.length, middle.categoryCompletedIds.length, 'middle reload must preserve completion count');

  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.setSpotlight(true));
  await page.evaluate(() => {
    const debug = window.EDMUND_2012_B2_CATEGORY_DEBUG;
    debug.goById(debug.getState().stepId);
  });
  await page.waitForFunction(() => document.querySelectorAll('.p2-curation-mask:not([hidden])').length === 4);
  assert.equal(await page.locator('.p2-curation-mask:not([hidden])').count(), 4);
  await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.p2-curation-mask:not([hidden])').count(), 0);

  assert.deepEqual(consoleErrors, [], `browser console errors:\n${consoleErrors.join('\n')}`);
  console.log('2012 B2 Super Curation Part 2 browser test passed: 14 freely selectable real classification steps, honest completion, full source words visible, six wide screenshots, saved first/revised choices, Stage 1 re-entry, three reload positions, reverse stamp projection, spotlight, revision/help, bookmarks, empty evidence bank, and free Stage 3/4/5 access.');
} finally {
  await browser.close();
}
