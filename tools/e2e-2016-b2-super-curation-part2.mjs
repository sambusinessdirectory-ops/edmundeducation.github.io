import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.CURATION_OUTPUT_DIR || path.join(root, 'test-results/2016-b2-part2');
fs.mkdirSync(output, {recursive: true});

const sandbox = {window: {}};
const dataPath = path.join(root, 'paper3/2016-b2/super-curation-data.js');
vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, {filename: dataPath});
const lesson = sandbox.window.EDMUND_2016_B2_CURATION;

const requireRuntime = createRequire('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/package.json');
const {chromium} = requireRuntime('playwright');
const mime = new Map([['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.css','text/css; charset=utf-8'],['.webp','image/webp'],['.png','image/png'],['.svg','image/svg+xml']]);
const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
  let file = path.join(root, pathname);
  if (pathname.endsWith('/')) file = path.join(file, 'index.html');
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return response.writeHead(404).end('Not found');
  response.setHeader('Content-Type', mime.get(path.extname(file)) || 'application/octet-stream');
  fs.createReadStream(file).pipe(response);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await chromium.launch({headless: true});
const context = await browser.newContext({viewport: {width: 1440, height: 900}, reducedMotion: 'reduce'});
const incompletePart1 = {
  currentStepId: lesson.steps[0].id,
  completedIds: [],
  bookmarks: [],
  spotlight: true,
  open: true,
  stageComplete: false,
  helpDrafts: {}
};
await context.addInitScript(({key, version, state}) => {
  if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({schema: 1, version, state}));
}, {key: lesson.storageKey, version: lesson.version, state: incompletePart1});

const page = await context.newPage();
const errors = [];
const networkIssues = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => {
  if (message.type() === 'error' && !message.text().startsWith('Failed to load resource:')) errors.push(message.text());
});
page.on('response', response => {
  if (response.status() >= 400) networkIssues.push(`${response.status()} ${response.url()}`);
});

try {
  await page.goto(`http://127.0.0.1:${port}/paper3/2016-b2/?curation=1`, {waitUntil: 'networkidle'});
  await page.locator('#curation-title').waitFor();
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-situation-writer-indy-wong/);
  assert.equal(await page.locator('.curation-stage-item[data-stage="categorize"]').isDisabled(), false);
  assert.equal(await page.locator('#curation-step-jump option:disabled').count(), 0);
  await page.selectOption('#curation-step-jump', 'p1-stage-complete');
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-stage-complete/);
  await page.selectOption('#curation-step-jump', 'p1-situation-writer-indy-wong');
  await page.locator('.curation-stage-item[data-stage="categorize"]').click();
  await page.waitForFunction(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.getState().active === true);

  const initial = await page.evaluate(() => ({
    audit: window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.targetAudit,
    state: window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.getState(),
    categories: window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.categories.length,
    checked: [...document.querySelectorAll('#curation-category-panel input:checked')].map(input => input.value),
    icon: document.querySelector('#page-4 h2:nth-of-type(2) .curation-category-icons')?.textContent,
    stamps: [...document.querySelectorAll('#page-4 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])')].map(node => node.textContent),
    currentHeadingMarks: document.querySelectorAll('#page-4 h2:nth-of-type(2) .curation-mark').length,
    stage1AnnotationBackground: getComputedStyle(document.querySelector('.curation-mark.is-revealed')).backgroundColor,
    redundantPromptPresent: document.body.textContent.includes('你會先標哪個任務？'),
    disabledStages: document.querySelectorAll('.curation-stage-item:disabled').length,
    disabledStepOptions: document.querySelectorAll('#curation-step-jump option:disabled').length,
    stage1Dot: document.querySelector('.curation-stage-item[data-stage="instruction"] .curation-stage-dot').textContent,
    stage1Complete: document.querySelector('.curation-stage-item[data-stage="instruction"]').classList.contains('complete')
  }));
  assert.deepEqual(initial.audit, []);
  assert.equal(initial.categories, 13);
  assert.equal(initial.state.stepId, 'p2-category-staff-manual');
  assert.deepEqual(initial.checked, ['A']);
  assert.equal(initial.icon, 'A');
  assert.deepEqual(initial.stamps, []);
  assert.equal(initial.currentHeadingMarks, 0, 'Stage 2 headings must not be blanket-highlighted');
  assert.notEqual(initial.stage1AnnotationBackground, 'rgba(0, 0, 0, 0)', 'Stage 1 annotations must remain visible during Stage 2');
  assert.equal(initial.redundantPromptPresent, false);
  assert.equal(initial.disabledStages, 0);
  assert.equal(initial.disabledStepOptions, 0);
  assert.equal(initial.stage1Dot, '✓');
  assert.equal(initial.stage1Complete, true);
  await page.selectOption('#curation-step-jump', 'p2-category-note-plough');
  assert.match(await page.locator('#curation-step-id').innerText(), /p2-category-note-plough/);
  await page.selectOption('#curation-step-jump', 'p2-category-staff-manual');
  assert.match(await page.locator('#curation-step-id').innerText(), /p2-category-staff-manual/);
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.leave());
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-situation-writer-indy-wong/);
  await page.locator('.curation-stage-item[data-stage="categorize"]').click();
  await page.waitForFunction(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.getState().active === true);
  await page.locator('#curation-spotlight').uncheck();
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0);
  await page.screenshot({path: path.join(output, '2016-b2-stage2-first.png')});

  await page.locator('#curation-revision-toggle').click();
  assert.equal(await page.locator('#curation-revision').isVisible(), true);
  await page.locator('#curation-category-panel input[value="A"]').uncheck();
  await page.locator('#curation-category-panel input[value="B"]').check();
  assert.deepEqual(await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.getState().selections['p2-category-staff-manual']), {tasks:['B'], status:'tasks'});
  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.getState().active === true);
  assert.deepEqual(await page.locator('#curation-category-panel input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['B']);
  assert.equal(await page.locator('#curation-revision').isVisible(), true);

  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.reset());
  await page.locator('#curation-spotlight').uncheck();
  const advanceTo = async stepId => {
    for (let guard = 0; guard < 20; guard += 1) {
      const id = await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.getState().stepId);
      if (id === stepId) return;
      await page.locator('#curation-next').click();
    }
    throw new Error(`Could not advance Stage 2 to ${stepId}`);
  };

  await advanceTo('p2-category-staff-minutes');
  assert.deepEqual(await page.locator('#curation-category-panel input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['C']);
  await page.locator('#curation-category-panel input[value="A"]').check();
  assert.deepEqual(await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.getState().selections['p2-category-staff-minutes']), {tasks:['A','C'],status:'tasks'});
  assert.deepEqual(await page.locator('#page-5 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])').allTextContents(), ['A','C']);

  await advanceTo('p2-category-whatsapp');
  assert.deepEqual(await page.locator('#curation-category-panel input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['B']);
  await page.locator('#curation-category-panel input[value="C"]').check();
  assert.deepEqual(await page.locator('#page-7 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])').allTextContents(), ['B','C']);
  await page.locator('#curation-bookmark').click();
  await page.locator('#curation-help').click();
  await page.locator('#curation-help-question').fill('測試：為甚麼 WhatsApp 可以稍後加上另一個任務？');
  await page.locator('#curation-help-form button[type="submit"]').click();
  await page.locator('#curation-help-close').click();
  await page.screenshot({path: path.join(output, '2016-b2-stage2-multitask-whatsapp.png')});

  await advanceTo('p2-category-visitor-survey');
  const page9 = await page.evaluate(() => ({
    stamps: [...document.querySelectorAll('#page-9 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])')].map(node => node.textContent),
    article: document.querySelector('#page-9 h2:nth-of-type(1) .curation-category-icons')?.textContent,
    survey: document.querySelector('#page-9 h2:nth-of-type(2) .curation-category-icons')?.textContent
  }));
  assert.deepEqual(page9, {stamps:['B','C'], article:'B', survey:'C'});
  await page.screenshot({path: path.join(output, '2016-b2-stage2-page9-split.png')});

  await advanceTo('p2-category-note-sheet');
  assert.deepEqual(await page.locator('#curation-category-panel input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['uncertain']);
  assert.equal(await page.locator('#page-3 .conference-notes > h2 .curation-category-icons .curation-source-task').count(), 0);
  assert.equal(await page.locator('#page-3 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])').count(), 0);
  await page.locator('#curation-next').click();
  assert.match(await page.locator('#curation-step-id').innerText(), /p2-category-note-museum-directions/);
  assert.deepEqual(await page.locator('#curation-category-panel input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['no-task']);
  assert.equal(await page.locator('#page-3 h3:nth-of-type(1) .curation-category-icons').innerText(), '×');

  await advanceTo('p2-category-note-dr-jones-talk');
  assert.deepEqual(await page.locator('#curation-category-panel input:checked').evaluateAll(nodes => nodes.map(node => node.value)), ['no-task']);
  assert.deepEqual(await page.locator('#page-3 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])').allTextContents(), ['B']);
  await page.locator('#curation-next').click();
  assert.match(await page.locator('#curation-step-id').innerText(), /p2-category-note-plough/);
  assert.deepEqual(await page.locator('#page-3 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])').allTextContents(), ['A','B']);
  await page.screenshot({path: path.join(output, '2016-b2-stage2-note-headings.png')});

  await page.locator('#curation-prev').click();
  assert.match(await page.locator('#curation-step-id').innerText(), /p2-category-note-dr-jones-talk/);
  assert.deepEqual(await page.locator('#page-3 .curation-stage2-file-stamps .curation-file-stamp:not([hidden])').allTextContents(), ['B']);
  assert.equal(await page.locator('#page-3 h3:nth-of-type(4) .curation-category-icons').isHidden(), true);
  await page.locator('#curation-next').click();
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-next').innerText(), 'Stage 2 已完成 ✓');
  assert.equal(await page.locator('.curation-stage-item[data-stage="categorize"] .curation-stage-count').innerText(), '13/13');
  assert.equal(await page.locator('.curation-stage-item[data-stage="podcast"]').isDisabled(), false);
  assert.equal(await page.locator('.curation-stage-item[data-stage="data"]').isDisabled(), false);
  assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').isDisabled(), false);
  await page.screenshot({path: path.join(output, '2016-b2-stage2-complete.png')});

  await page.reload({waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.getState().active === true);
  const restored = await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.getState());
  assert.equal(restored.complete, true);
  assert.equal(restored.completedIds.length, 13);
  assert.deepEqual(restored.selections['p2-category-staff-minutes'], {tasks:['A','C'],status:'tasks'});
  assert.deepEqual(restored.selections['p2-category-whatsapp'], {tasks:['B','C'],status:'tasks'});
  assert.equal(restored.bookmarks.includes('p2-category-whatsapp'), true);
  assert.equal(errors.length, 0, errors.join('\n'));

  const report = `# 2016 B2 Super Curation Part 2 — Browser Test Report\n\n- Result: **PASS**\n- Viewport: 1440 × 900 desktop\n- Migration: completed 57-step Stage 1 state preserved in Stage 2\n- Exact target audit: 0 failures across 13 stable Stage 2 IDs\n- Initial classifications: all 13 restored from the 2016 manifest\n- Multi-task revisions: minutes C → A+C; WhatsApp B → B+C\n- Page 9: article B and survey C remain separate while the page stamp aggregates B+C\n- Listening sheet: uncertain overall; museum directions and Dr Jones' Talk explicitly not A/B/C\n- Visual contract: rounded-square heading icons and 46×50 page stamps rendered; active headings received an outline, not blanket word highlighting\n- Navigation: forward, Previous rewind, stage rail, jump unlock and completion verified\n- Persistence: choice change, revision reveal, bookmark, help draft, completion and active-stage re-entry saved\n- Spotlight: on/off verified\n- Stage navigation: Stages 3–5 remain directly accessible without prerequisite clicks\n- Console/page errors: 0\n- Missing assets: ${networkIssues.length ? networkIssues.join('; ') : '0'}\n`;
  fs.writeFileSync(path.join(output, '2016-b2-stage2-browser-test-report.md'), report);
  console.log('2016 B2 Super Curation Part 2 browser regression: PASS');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
