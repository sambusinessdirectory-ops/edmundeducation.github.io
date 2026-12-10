import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium, firefox} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browserName = process.env.BROWSER === 'firefox' ? 'firefox' : 'chromium';
const browserType = browserName === 'firefox' ? firefox : chromium;
const pageUrl = process.env.PAGE_URL || 'http://127.0.0.1:8899/paper3/2013-b1/?curation=1';
const screenshotDir = path.resolve(process.env.SCREENSHOT_DIR || 'docs/paper3/screenshots/2013-b1-part1');
await mkdir(screenshotDir, {recursive:true});

const browser = await browserType.launch({headless:true});
const context = await browser.newContext({viewport:{width:1920,height:1200}, deviceScaleFactor:1});
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.goto(pageUrl, {waitUntil:'networkidle'});
await page.waitForFunction(() => Boolean(window.EDMUND_2013_B1_CURATION_DEBUG));

const debug = expression => page.evaluate(expression);
const state = () => debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.getState());
const reload = async () => {
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(() => Boolean(window.EDMUND_2013_B1_CURATION_DEBUG));
};
const shot = async name => {
  await page.waitForTimeout(250);
  await page.screenshot({path:path.join(screenshotDir,name), fullPage:false});
};
const assertNoFutureMarks = async () => {
  const leaks = await debug(() => {
    const api = window.EDMUND_2013_B1_CURATION_DEBUG;
    const current = api.getState().position;
    const index = new Map(api.steps.map((step, position) => [step.id, position]));
    return [...document.querySelectorAll('.curation-mark.is-revealed')].filter(mark => {
      const positions = (mark.dataset.stepIds || '').split(',').filter(Boolean).map(id => index.get(id));
      return positions.length && positions.every(position => position > current);
    }).map(mark => ({text:mark.textContent, stepIds:mark.dataset.stepIds}));
  });
  assert.deepEqual(leaks, [], 'Backward navigation revealed a future-only annotation.');
};
const sourceStamps = () => debug(() => [...document.querySelectorAll('.curation-fact-heading.has-stamps')].map(wrapper => ({
  heading:wrapper.querySelector('h1,h2,h3')?.textContent.trim(),
  tasks:[...wrapper.querySelectorAll('.curation-fact-stamp')].map(stamp => stamp.dataset.task).join('')
})));
const expectedFinalSourceStamps = [
  {heading:'Listening note-taking sheet for podcast of Travel Report show', tasks:'AC'},
  {heading:'Travel statistics from the World Travel Organisation', tasks:'A'},
  {heading:'Advertisements from holiday companies', tasks:'C'},
  {heading:'Webpage for the Beacon Hotel', tasks:'C'},
  {heading:'Press conference excerpt from the International Airport Committee', tasks:'A'},
  {heading:'Travel bloggers webpage', tasks:'AC'},
  {heading:'Minutes from sales meeting at Asia Life magazine', tasks:'B'},
  {heading:'Advertisement for the next issue from the Plaza Hotel', tasks:'B'}
];

const audit = await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.targetAudit);
const stepCount = await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.steps.length);
assert.equal(stepCount, 81, 'Unexpected Part 1 step count.');
assert.deepEqual(audit, [], 'Every step must resolve to its exact source phrase.');
assert.equal(await debug(() => document.querySelectorAll('.curation-stage-item').length), 5);
assert.equal(await debug(() => document.querySelector('.curation-stage-item[data-stage="categorization"]').disabled), false, 'Stage 2 must be available after its implementation.');
assert.equal(await debug(() => [...document.querySelectorAll('.curation-stage-item')].slice(2).every(button => button.disabled)), true, 'Stages 3–5 must remain unavailable.');

await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.reset());
await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.setSpotlight(false));
assert.equal((await state()).position, 0);
assert.equal((await state()).spotlight, false);
assert.equal(await debug(() => [...document.querySelectorAll('.curation-mask')].every(mask => mask.hidden)), true);
assert.deepEqual(await sourceStamps(), [], 'Step 1 must not reveal any future source-document stamp.');
await shot('01-first-step.png');

for (let expected = 0; expected < stepCount; expected += 1) {
  assert.equal((await state()).position, expected, `Forward position mismatch at ${expected}.`);
  await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.next());
}
const completed = await state();
assert.equal(completed.position, stepCount - 1);
assert.equal(completed.completedIds.length, stepCount);
assert.equal(completed.stageComplete, true);
assert.equal(await debug(() => document.querySelector('.curation-stage-count').textContent), '81/81');

for (let expected = stepCount - 2; expected >= 0; expected -= 1) {
  await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.prev());
  assert.equal((await state()).position, expected, `Reverse position mismatch at ${expected}.`);
  await assertNoFutureMarks();
  const futureStamps = await debug(() => {
    const api = window.EDMUND_2013_B1_CURATION_DEBUG;
    const current = api.getState().position;
    const index = new Map(api.steps.map((step, position) => [step.id, position]));
    return [...document.querySelectorAll('.curation-fact-stamp')]
      .filter(stamp => index.get(stamp.dataset.curationRouteStep) > current)
      .map(stamp => stamp.dataset.curationRouteStep);
  });
  assert.deepEqual(futureStamps, [], 'Backward navigation revealed a future source-document stamp.');
}

await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.reset());
await reload();
assert.equal((await state()).position, 0, 'Beginning reload did not restore step 1.');

await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.goById('task-b-email-needed-changes'));
const middleBefore = await state();
await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.setSpotlight(false));
await shot('02-middle-task-b.png');
await reload();
assert.equal((await state()).stepId, middleBefore.stepId, 'Middle reload did not restore the same stable step ID.');

await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.goById('route-task-b-advert-visit'));
await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.setSpotlight(false));
assert.equal(await debug(() => document.querySelector('[data-curation-route-step="route-task-b-advert-visit"]')?.textContent), 'B', 'Route destination is missing the square Task B stamp.');
await shot('03-source-route.png');

await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.setSpotlight(true));
assert.equal((await state()).spotlight, true);
assert.equal(await debug(() => [...document.querySelectorAll('.curation-mask')].some(mask => !mask.hidden)), true, 'Spotlight masks did not activate.');
await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.setSpotlight(false));

await page.click('#curation-help');
assert.equal(await debug(() => document.querySelector('#curation-help-question')?.matches(':focus')), true, 'Help form must focus its writable question field.');
await page.fill('#curation-help-question', '這句是內容要求還是來源提示？');
await page.click('#curation-help-form button[type="submit"]');
assert.equal((await state()).helpDrafts['route-task-b-advert-visit'], '這句是內容要求還是來源提示？');
await page.click('#curation-help-close');

await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.reset());
for (let index = 0; index < stepCount; index += 1) await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.next());
await debug(() => window.EDMUND_2013_B1_CURATION_DEBUG.setSpotlight(false));
assert.deepEqual(await sourceStamps(), expectedFinalSourceStamps, 'Final Stage 1 source headings must show all eight Boss Letter routes, including both shared A+C sources.');
assert.equal(await debug(() => document.querySelectorAll('.curation-fact-stamp').length), 10, 'Final Stage 1 must show ten task stamps across eight source headings.');
assert.equal(await debug(() => document.querySelectorAll('.curation-route-stamp').length), 0, 'The obsolete current-route-only stamp must not exist.');
await shot('04-final-step.png');
await reload();
const finalReload = await state();
assert.equal(finalReload.position, stepCount - 1, 'Final reload did not restore the final step.');
assert.equal(finalReload.stageComplete, true, 'Final reload lost Stage 1 completion.');
assert.equal(finalReload.completedIds.length, stepCount, 'Final reload lost completed step IDs.');
assert.deepEqual(errors, [], 'Browser emitted page errors.');

console.log(JSON.stringify({
  ok:true, browser:browserName, stepCount, targetAudit:audit.length, forwardSteps:stepCount,
  reverseSteps:stepCount-1, reloadChecks:['beginning','middle','final'],
  spotlightChecks:['off','on'], routeStamps:{headings:8,total:10,shared:['AC','AC']}, helpDraft:true, screenshots:4
}, null, 2));

await browser.close();
