import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium, firefox} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browserName = process.env.BROWSER === 'firefox' ? 'firefox' : 'chromium';
const browserType = browserName === 'firefox' ? firefox : chromium;
const pageUrl = process.env.PAGE_URL || 'http://127.0.0.1:8899/paper3/2017-b1/?curation=1';
const screenshotDir = path.resolve('docs/paper3/screenshots/2017-b1-part1');
await mkdir(screenshotDir, {recursive:true});

const browser = await browserType.launch({headless:true});
const context = await browser.newContext({viewport:{width:1920,height:1200}, deviceScaleFactor:1});
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
await page.goto(pageUrl, {waitUntil:'networkidle'});
await page.evaluate(() => localStorage.clear());
await page.reload({waitUntil:'networkidle'});
await page.waitForFunction(() => Boolean(window.EDMUND_2017_B1_CURATION_DEBUG));

const debug = expression => page.evaluate(expression);
const state = () => debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.getState());
const stampTasks = selector => page.evaluate(value => [...document.querySelectorAll(`${value} .curation-file-stamp`)].map(stamp => stamp.textContent), selector);
const reload = async () => {
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(() => Boolean(window.EDMUND_2017_B1_CURATION_DEBUG));
};
const shot = async name => {
  await page.waitForTimeout(300);
  await page.screenshot({path:path.join(screenshotDir,name), fullPage:false});
};
const assertNoFutureMarks = async () => {
  const leaks = await debug(() => {
    const api = window.EDMUND_2017_B1_CURATION_DEBUG;
    const current = api.getState().position;
    const index = new Map(api.steps.map((step, position) => [step.id, position]));
    const futureMarks = [...document.querySelectorAll('.curation-mark.is-revealed')].filter(mark => {
      const positions = (mark.dataset.stepIds || '').split(',').filter(Boolean).map(id => index.get(id));
      return positions.length && positions.every(position => position > current);
    }).map(mark => ({text:mark.textContent, stepIds:mark.dataset.stepIds}));
    const futureStamps = [...document.querySelectorAll('.curation-file-stamp')].filter(stamp => index.get(stamp.dataset.routeStepId) > current)
      .map(stamp => ({task:stamp.dataset.task, routeStepId:stamp.dataset.routeStepId}));
    return {futureMarks, futureStamps};
  });
  assert.deepEqual(leaks.futureMarks, [], 'Backward navigation revealed a future-only annotation.');
  assert.deepEqual(leaks.futureStamps, [], 'Backward navigation retained a future source stamp.');
};

const steps = await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.steps);
const audit = await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.targetAudit);
assert.equal(steps.length, 63, 'Unexpected Stage 1 step count.');
assert.equal(new Set(steps.map(step => step.id)).size, 63, 'Stable step IDs must be unique.');
assert.deepEqual(audit, [], 'Every step must resolve to its exact source phrase.');
assert.equal(await debug(() => document.querySelectorAll('.curation-stage-item').length), 5);
assert.equal(await debug(() => [...document.querySelectorAll('.curation-stage-item')].slice(1).every(button => button.disabled)), true, 'Stages 2–5 must remain unavailable in Part 1.');
assert.deepEqual(await debug(() => [...document.querySelectorAll('.curation-stage-label')].map(node => node.textContent)), ['任務指示','資料分類','聆聽錄音','逐句取證','三篇寫作']);
assert.equal(await debug(() => document.querySelectorAll('.paper-page').length), 13, 'Native reader must retain all 13 pages.');
await page.click('[data-filter="data"]');
assert.equal(await debug(() => [...document.querySelectorAll('.paper-page')].filter(node => !node.hidden).length), 9, 'Data File filter regressed.');
await page.click('[data-filter="all"]');
assert.equal(await debug(() => [...document.querySelectorAll('.paper-page')].filter(node => !node.hidden).length), 13, 'All-pages filter regressed.');
await page.uncheck('#toggle-zh');
assert.equal(await debug(() => document.body.classList.contains('hide-zh')), true, 'Chinese comparison toggle did not hide translations.');
await page.check('#toggle-zh');
await page.fill('#dragon-answer-11', 'native reader answer field');
assert.equal(await debug(() => document.querySelector('[data-count-for="dragon-answer-11"]').textContent), '4 words', 'Native answer word count regressed.');

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.reset());
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.setSpotlight(false));
assert.equal((await state()).position, 0);
assert.equal((await state()).spotlight, false);
assert.equal(await debug(() => [...document.querySelectorAll('.curation-mask')].every(mask => mask.hidden)), true);
assert.equal(await debug(() => document.querySelectorAll('.curation-mark.is-revealed').length), 1, 'Fresh entry must reveal only the opening annotation.');
await shot('01-first-step.png');

for (let expected = 0; expected < steps.length; expected += 1) {
  assert.equal((await state()).position, expected, `Forward position mismatch at ${expected}.`);
  await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.next());
}
const completed = await state();
assert.equal(completed.position, steps.length - 1);
assert.equal(completed.completedIds.length, steps.length);
assert.equal(completed.stageComplete, true);
assert.equal(await debug(() => document.querySelector('.curation-stage-count').textContent), '63/63');
assert.equal(await debug(() => document.querySelector('#curation-next').disabled), true);

for (let expected = steps.length - 2; expected >= 0; expected -= 1) {
  await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.prev());
  assert.equal((await state()).position, expected, `Reverse position mismatch at ${expected}.`);
  await assertNoFutureMarks();
}

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.reset());
await reload();
assert.equal((await state()).position, 0, 'Beginning reload did not restore step 1.');

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-task-b-required-schedule-briefly'));
const middleBefore = await state();
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.setSpotlight(false));
await shot('02-middle-task-b.png');
await reload();
assert.equal((await state()).stepId, middleBefore.stepId, 'Middle reload did not restore the same stable step ID.');

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-a-graphics-email'));
assert.deepEqual(await stampTasks('#page-5 h2'), ['A'], 'Task A source stamp did not persist on the graphics email.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-a-business-matters-note-sheet'));
assert.deepEqual(await stampTasks('#page-3 h2'), ['A'], 'Task A source stamp did not persist on the note sheet.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-b-whatsapp'));
assert.deepEqual(await stampTasks('#page-7 h2'), ['B'], 'Task B source stamp did not persist on WhatsApp.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-c-residents-email'));
assert.deepEqual(await stampTasks('#page-9 h2'), ['A','C'], 'The shared residents email must accumulate Task A and C stamps.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-c-engineering-report'));
assert.deepEqual(await stampTasks('#page-4 .dragon-report h2'), ['C'], 'Task C source stamp did not persist on the engineering report.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-c-whatsapp'));
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.setSpotlight(false));
assert.deepEqual(await stampTasks('#page-7 h2'), ['B','C'], 'The shared WhatsApp source must accumulate Task B and C stamps.');
assert.equal(await debug(() => !document.querySelector('#curation-route-arrow').hasAttribute('hidden')), true, 'Source route arrow did not render.');
await shot('03-source-route.png');

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-b-whatsapp'));
assert.deepEqual(await stampTasks('#page-7 h2'), ['B'], 'Rewinding before Task C must remove only the future C stamp.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-c-business-matters-note-sheet'));
assert.deepEqual(await stampTasks('#page-3 h2'), ['A','C'], 'The shared note sheet must accumulate Task A and C stamps.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.goById('p1-route-task-c-engineering-report'));

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.setSpotlight(true));
assert.equal((await state()).spotlight, true);
assert.equal(await debug(() => [...document.querySelectorAll('.curation-mask')].some(mask => !mask.hidden)), true, 'Spotlight masks did not activate.');
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.setSpotlight(false));

await page.click('#curation-bookmark');
assert.equal((await state()).bookmarks.includes('p1-route-task-c-engineering-report'), true, 'Bookmark did not persist in state.');
await page.click('#curation-help');
assert.equal(await debug(() => document.querySelector('#curation-help-question')?.matches(':focus')), true, 'Help form must focus its writable question field.');
await page.fill('#curation-help-question', '這句是內容要求還是來源提示？');
await page.click('#curation-help-form button[type="submit"]');
assert.equal((await state()).helpDrafts['p1-route-task-c-engineering-report'], '這句是內容要求還是來源提示？');
await page.click('#curation-help-close');

await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.reset());
assert.equal(await debug(() => document.querySelectorAll('.curation-file-stamp').length), 0, 'Reset must remove all source stamps.');
for (let index = 0; index < steps.length; index += 1) await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.next());
assert.deepEqual(await stampTasks('#page-3 h2'), ['A','C']);
assert.deepEqual(await stampTasks('#page-4 .dragon-report h2'), ['C']);
assert.deepEqual(await stampTasks('#page-5 h2'), ['A']);
assert.deepEqual(await stampTasks('#page-6 h2'), ['A']);
assert.deepEqual(await stampTasks('#page-7 h2'), ['B','C']);
assert.deepEqual(await stampTasks('#page-8 h2'), ['B']);
assert.deepEqual(await stampTasks('#page-9 h2'), ['A','C']);
await debug(() => window.EDMUND_2017_B1_CURATION_DEBUG.setSpotlight(false));
await shot('04-final-step.png');
await reload();
const finalReload = await state();
assert.equal(finalReload.position, steps.length - 1, 'Final reload did not restore the final step.');
assert.equal(finalReload.stageComplete, true, 'Final reload lost Stage 1 completion.');
assert.equal(finalReload.completedIds.length, steps.length, 'Final reload lost completed step IDs.');
assert.deepEqual(errors, [], 'Browser emitted page errors.');

console.log(JSON.stringify({
  ok:true, browser:browserName, stepCount:steps.length, targetAudit:audit.length,
  forwardSteps:steps.length, reverseSteps:steps.length-1,
  reloadChecks:['beginning','middle','final'], spotlightChecks:['off','on'],
  sourceStampChecks:['persistent','shared','rewind','reset','all-seven-sources'], bookmark:true, helpDraft:true, screenshots:4
}, null, 2));

await browser.close();
