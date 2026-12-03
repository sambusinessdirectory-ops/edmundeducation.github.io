const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const runtime = '/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const { chromium } = require(runtime);
const root = path.resolve(__dirname, '..');
const qaDir = path.join(root, 'tmp', '2019-stage5-full-model-qa');
const mime = { '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp' };

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://local').pathname);
  const file = path.resolve(root, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`);
  if (!file.startsWith(`${root}/`)) return response.writeHead(403).end();
  fs.readFile(file, (error, data) => {
    if (error) return response.writeHead(404).end();
    response.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    response.end(data);
  });
});

const snapshot = page => page.evaluate(() => ({
  label: document.querySelector('.gm-model-essay-label')?.textContent.trim(),
  units: document.querySelectorAll('.gm-benchmark .gm-practice-unit').length,
  hidden: document.querySelectorAll('.gm-benchmark .gm-practice-unit[hidden]').length,
  paragraphs: document.querySelectorAll('.gm-benchmark .gm-practice-paragraph').length,
  paragraphSentenceCounts: [...document.querySelectorAll('.gm-benchmark .gm-practice-paragraph')].map(node => node.querySelectorAll('.gm-practice-sentence').length),
  nonInlineSentences: document.querySelectorAll('.gm-benchmark .gm-practice-sentence:not(span)').length,
  jumpOptions: document.querySelectorAll('[data-writing-jump] option').length,
  jumpValue: document.querySelector('[data-writing-jump]')?.value,
  rows: [...document.querySelectorAll('.gm-analysis-row h4')].map(node => node.textContent.replace(/\s+/g, ' ').trim()),
  state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
}));

(async () => {
  fs.mkdirSync(qaDir, { recursive: true });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(`http://127.0.0.1:${server.address().port}/paper3/2019-b2/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-tab="writing"]').click();

    const task8 = await snapshot(page);
    assert.equal(task8.label, 'Model essay');
    assert.equal(task8.units, 16);
    assert.equal(task8.hidden, 0, 'all Task 8 model units must be visible immediately');
    assert.equal(task8.paragraphs, 6);
    assert.deepEqual(task8.paragraphSentenceCounts, [1, 2, 2, 2, 4, 1]);
    assert.equal(task8.nonInlineSentences, 0, 'Task 8 sentences must remain individually selectable inside paragraphs');
    assert.equal(task8.jumpOptions, 281, 'the direct step list must expose every Stage 5 step');
    assert.doesNotMatch(await page.locator('#gm-writing-practice').innerText(), /Revised benchmark essay|teaching units/i);

    await page.locator('#gm-writing [data-writing-task="9"]').click();
    const task9 = await snapshot(page);
    assert.equal(task9.units, 10);
    assert.equal(task9.hidden, 0, 'all Task 9 model units must be visible immediately');
    assert.equal(task9.paragraphs, 4);
    assert.deepEqual(task9.paragraphSentenceCounts, [2, 3, 2, 1]);
    assert.equal(task9.nonInlineSentences, 0, 'Task 9 sentences must remain individually selectable inside paragraphs');

    await page.locator('#gm-writing [data-writing-task="10"]').click();
    const task10 = await snapshot(page);
    assert.equal(task10.units, 21);
    assert.equal(task10.hidden, 0, 'all Task 10 model units must be visible immediately');
    assert.equal(task10.paragraphs, 8);
    assert.deepEqual(task10.paragraphSentenceCounts, [1, 1, 3, 1, 3, 3, 2, 2]);
    assert.equal(task10.nonInlineSentences, 0, 'Task 10 sentences must remain individually selectable inside paragraphs');

    await page.locator('[data-writing-jump]').selectOption('76');
    const step77 = await snapshot(page);
    assert.equal(step77.jumpValue, '76');
    assert.equal(step77.state.writingIndex, 76);
    assert.deepEqual(step77.state.writingCompleted, [], 'direct navigation must not fabricate completion');
    assert.equal(step77.units, 16);
    assert.equal(step77.hidden, 0);
    assert.deepEqual(step77.rows, [
      '01 原註解 Original note',
      '02 形式與語意 Form & meaning',
      '03 教學設計 Pedagogical move',
      '04 語境與效果 Context & effect',
      '05 句子公式',
    ]);
    assert.ok(step77.rows.every(row => !/06|Accuracy\s*&\s*limits|可遷移句型/i.test(row)));
    assert.match(await page.locator('.gm-analysis-row').first().innerText(), /[\u3400-\u9fff]/, 'the original-note analysis must use the Traditional Chinese guide');

    const practiceTop = await page.locator('#gm-writing-practice').evaluate(node => node.getBoundingClientRect().top + window.scrollY);
    await page.evaluate(top => window.scrollTo({ top: top + 720, behavior: 'auto' }), practiceTop);
    const scrollBeforeNext = await page.evaluate(() => window.scrollY);
    await page.locator('#gm-next-step').click();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const scrollAfterNext = await page.evaluate(() => window.scrollY);
    assert.ok(Math.abs(scrollAfterNext - scrollBeforeNext) <= 1, `Next Step moved the Stage 5 viewport from ${scrollBeforeNext} to ${scrollAfterNext}`);

    await page.reload({ waitUntil: 'domcontentloaded' });
    const restored = await snapshot(page);
    assert.equal(restored.jumpValue, '77', 'the Next Step destination must persist after reload');
    assert.equal(restored.units, 16);
    assert.equal(restored.hidden, 0);
    assert.equal(restored.state.writingCompleted.length, 1, 'Next Step must complete only the step that the student advanced from');

    await page.setViewportSize({ width: 390, height: 844 });
    const mobile = await page.evaluate(() => [...document.querySelectorAll('.gm-analysis-row')].map(row => ({ client: row.clientWidth, scroll: row.scrollWidth })));
    assert.equal(mobile.length, 5);
    assert.ok(mobile.every(row => row.scroll <= row.client + 1), `sentence-analysis rows overflow on mobile: ${JSON.stringify(mobile)}`);
    const mobileParagraphs = await page.evaluate(() => [...document.querySelectorAll('.gm-practice-paragraph')].map(paragraph => ({ client: paragraph.clientWidth, scroll: paragraph.scrollWidth })));
    assert.equal(mobileParagraphs.length, 6);
    assert.ok(mobileParagraphs.every(paragraph => paragraph.scroll <= paragraph.client + 1), `model paragraphs overflow on mobile: ${JSON.stringify(mobileParagraphs)}`);
    await page.screenshot({ path: path.join(qaDir, 'stage5-step-77-mobile.png') });
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ status: 'PASS', taskUnits: { 8: task8.units, 9: task9.units, 10: task10.units }, paragraphs: { 8: task8.paragraphs, 9: task9.paragraphs, 10: task10.paragraphs }, jumpOptions: task8.jumpOptions, step: Number(restored.jumpValue) + 1, viewportDelta: scrollAfterNext - scrollBeforeNext, analysisRows: restored.rows.length, errors }, null, 2));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
