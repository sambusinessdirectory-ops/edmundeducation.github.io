import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH
  || '/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const {chromium} = require(playwrightPath);
const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8771';

const browser = await chromium.launch({headless:true});
const errors = [];

async function freshPage(stage = '') {
  const context = await browser.newContext({viewport:{width:1600,height:1100}, reducedMotion:'reduce'});
  await context.addInitScript(() => localStorage.clear());
  await context.route('**/*.mp3*', route => route.fulfill({status:204, body:''}));
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const suffix = stage ? `&stage=${stage}` : '';
  await page.goto(`${baseUrl}/paper3/2015-b2/?curation=1${suffix}`, {waitUntil:'networkidle'});
  return {context, page};
}

async function priorLayerSnapshot(page) {
  return page.evaluate(() => ({
    bossTotal:document.querySelectorAll('.curation-mark').length,
    bossRevealed:document.querySelectorAll('.curation-mark.is-revealed').length,
    taskParagraphs:document.querySelectorAll('#page-4 [data-curation-task].curation-task-revealed').length,
    categoryTotal:document.querySelectorAll('.curation-category-stamps[data-step-id]').length,
    categoryVisible:[...document.querySelectorAll('.curation-category-stamps[data-step-id]')].filter(node => !node.hidden).length,
    podcastDocument:document.querySelector('.curation-category-document-stamps:not([hidden])')?.textContent.replace(/\s+/g, '') || ''
  }));
}

try {
  {
    const {context, page} = await freshPage();
    await page.waitForFunction(() => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().open === true);
    await page.locator('[data-stage="categorize"]').click();
    await page.waitForFunction(() => window.EDMUND_2015_B2_CURATION_DEBUG?.getState().stage === 2);
    const snapshot = await priorLayerSnapshot(page);
    assert.ok(snapshot.bossTotal > 0, 'Stage 1 must expose mapped boss-letter marks');
    assert.equal(snapshot.bossRevealed, snapshot.bossTotal, 'Stage 2 must show every Stage 1 mark without replaying Stage 1');
    assert.equal(snapshot.taskParagraphs, 3, 'Stage 2 must preserve all A/B/C boss-letter paragraph annotations');
    assert.equal((await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.getState())).stageComplete, false, 'cumulative projection must not falsify Stage 1 completion');
    await context.close();
  }

  {
    const {context, page} = await freshPage('podcast');
    await page.waitForFunction(() => document.body.classList.contains('curation-podcast-active'));
    const snapshot = await priorLayerSnapshot(page);
    assert.equal(snapshot.bossRevealed, snapshot.bossTotal, 'Stage 3 must preserve every Stage 1 annotation');
    assert.equal(snapshot.categoryVisible, snapshot.categoryTotal, 'Stage 3 must preserve every Stage 2 classification stamp');
    assert.equal(snapshot.podcastDocument, 'AB', 'Stage 3 must preserve the podcast document A+B classification');
    const stage3 = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
    assert.deepEqual(stage3.heard, [], 'prior-layer projection must not falsely complete Stage 3 cues');
    assert.deepEqual(stage3.completed, [], 'prior-layer projection must not mutate Stage 3 progress');
    assert.equal(await page.locator('#page-3 textarea').evaluateAll(nodes => nodes.every(node => node.value === '')), true, 'fresh Stage 3 notes must remain empty');
    await context.close();
  }

  {
    const {context, page} = await freshPage('data');
    await page.waitForFunction(() => document.body.classList.contains('curation-stage4-active'));
    const snapshot = await priorLayerSnapshot(page);
    assert.equal(snapshot.bossRevealed, snapshot.bossTotal, 'Stage 4 must preserve every Stage 1 annotation');
    assert.equal(snapshot.categoryVisible, snapshot.categoryTotal, 'Stage 4 must preserve every Stage 2 classification stamp');
    assert.equal(snapshot.podcastDocument, 'AB', 'Stage 4 must preserve the Stage 2 podcast document classification');

    const notes = await page.evaluate(() => {
      const cues = window.EDMUND_2015_B2_STAGE3.cues.filter(cue => cue.field && cue.note);
      const expected = cues.reduce((groups, cue) => {
        (groups[cue.field] ||= []).push(cue);
        return groups;
      }, {});
      const actual = Object.fromEntries([...document.querySelectorAll('#page-3 textarea[data-podcast-field]')]
        .map(node => [node.dataset.podcastField, node.value.split(/\n/).filter(Boolean)]));
      const stamps = Object.fromEntries([...document.querySelectorAll('.curation-podcast-field-stamps')]
        .map(node => [node.dataset.field, node.textContent.replace(/\s+/g, '')]));
      return {
        expected:Object.fromEntries(Object.entries(expected).map(([field, items]) => [field, items.map(item => item.note)])),
        actual,
        stamps
      };
    });
    assert.deepEqual(notes.actual, notes.expected, 'Stage 4 must project every Stage 3 generated note without clicking through the audio');
    assert.equal(notes.stamps.merchandise, 'A', 'Stage 4 must retain the Task A merchandise note stamp');
    assert.equal(notes.stamps.video, 'B', 'Stage 4 must retain the Task B video note stamp');

    const progress = await page.evaluate(() => ({
      stage3:window.EDMUND_2015_B2_STAGE3_DEBUG.getState(),
      shell:window.EDMUND_2015_B2_CURATION_DEBUG.getState()
    }));
    assert.deepEqual(progress.stage3.heard, [], 'Stage 4 context projection must not mark Stage 3 audio as heard');
    assert.deepEqual(progress.stage3.completed, [], 'Stage 4 context projection must not mark Stage 3 cues complete');
    assert.equal(progress.shell.stageComplete, false, 'Stage 4 context projection must not mark Stage 1 complete');
    assert.equal(progress.shell.categorizeComplete, false, 'Stage 4 context projection must not mark Stage 2 complete');

    await page.locator('[data-stage="podcast"]').click();
    await page.waitForFunction(() => document.body.classList.contains('curation-podcast-active'));
    assert.equal(await page.locator('#page-3 textarea').evaluateAll(nodes => nodes.every(node => node.value === '')), true, 'returning to fresh Stage 3 must remove later-stage-only generated notes');
    await context.close();
  }

  assert.deepEqual(errors, [], `browser console errors: ${errors.join(' | ')}`);
  console.log('2015 B2 cumulative stage projection passed: Stage 2 carries Stage 1; Stage 3 carries Stages 1–2; Stage 4 carries Stages 1–3 without replay or false completion.');
} finally {
  await browser.close();
}
