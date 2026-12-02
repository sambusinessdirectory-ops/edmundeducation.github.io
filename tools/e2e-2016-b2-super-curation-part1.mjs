import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = process.env.CURATION_OUTPUT_DIR || path.join(root, 'test-results/2016-b2-part1');
fs.mkdirSync(output, {recursive: true});

const requireRuntime = createRequire('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/package.json');
const {chromium} = requireRuntime('playwright');
const mime = new Map([['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.css','text/css; charset=utf-8'],['.webp','image/webp'],['.png','image/png'],['.svg','image/svg+xml']]);

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
  let file = path.join(root, pathname);
  if (pathname.endsWith('/')) file = path.join(file, 'index.html');
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    response.writeHead(404).end('Not found');
    return;
  }
  response.setHeader('Content-Type', mime.get(path.extname(file)) || 'application/octet-stream');
  fs.createReadStream(file).pipe(response);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await chromium.launch({headless: true});
const context = await browser.newContext({viewport: {width: 1440, height: 900}, reducedMotion: 'reduce'});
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
  const advanceTo = async stepId => {
    for (let guard = 0; guard < 100; guard += 1) {
      const currentId = await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.getState().stepId);
      if (currentId === stepId) return;
      await page.locator('#curation-next').click();
    }
    throw new Error(`Could not advance to ${stepId}`);
  };
  const initial = await page.evaluate(() => ({
    audit: window.EDMUND_2016_B2_CURATION_DEBUG.targetAudit,
    state: window.EDMUND_2016_B2_CURATION_DEBUG.getState(),
    steps: window.EDMUND_2016_B2_CURATION_DEBUG.steps.length,
    revealed: document.querySelectorAll('.curation-mark.is-revealed').length,
    disabledStages: document.querySelectorAll('.curation-stage-item:disabled').length,
    disabledStepOptions: document.querySelectorAll('#curation-step-jump option:disabled').length,
    masks: [...document.querySelectorAll('.curation-mask')].filter(mask => !mask.hidden).length
  }));
  assert.equal(await page.evaluate(() => Boolean(window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG)), true, errors.join('\n'));
  assert.equal(initial.steps, 57);
  assert.deepEqual(initial.audit, []);
  assert.equal(initial.revealed, 1);
  assert.equal(initial.disabledStages, 0);
  assert.equal(initial.disabledStepOptions, 0);
  assert.equal(initial.masks, 4);
  await page.selectOption('#curation-step-jump', 'p1-stage-complete');
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-stage-complete/);
  await page.selectOption('#curation-step-jump', 'p1-situation-writer-indy-wong');
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-situation-writer-indy-wong/);
  await page.screenshot({path: path.join(output, '2016-b2-stage1-first.png')});

  await page.locator('#curation-bookmark').click();
  await page.locator('#curation-help').click();
  await page.locator('#curation-help-question').fill('測試：這句為甚麼只是身分提示？');
  await page.locator('#curation-help-form button[type="submit"]').click();
  await page.locator('#curation-help-close').click();

  await advanceTo('p1-task-a-read-and-answer-ms-ip');
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.setSpotlight(false));
  await page.screenshot({path: path.join(output, '2016-b2-stage1-task-a-hint-adjusted.png')});
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.setSpotlight(true));

  await advanceTo('p1-route-ms-ip-email-visit');
  const taskASourceMarkers = await page.evaluate(() => ({
    inline: [...document.querySelectorAll('#page-6 .curation-source-task-A')].filter(node => getComputedStyle(node).display !== 'none').length,
    file: [...document.querySelectorAll('#page-6 .curation-file-stamp-A')].filter(node => !node.hidden && getComputedStyle(node).display !== 'none').length,
    headerStamped: document.querySelector('#page-6 > header').classList.contains('curation-has-file-stamps')
  }));
  assert.deepEqual(taskASourceMarkers, {inline: 1, file: 1, headerStamped: true});
  await page.screenshot({path: path.join(output, '2016-b2-stage1-task-a-source-stamps.png')});

  await advanceTo('p1-task-b-website-context');
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-task-b-website-context/);
  const taskAHint = await page.evaluate(() => {
    const marks = [...document.querySelectorAll('.curation-mark')];
    const hint = marks.find(mark => mark.textContent === 'Have a look at her email');
    const requirement = marks.find(mark => mark.textContent === 'respond to her questions');
    return {
      hintClass: hint?.className,
      hintBackground: hint ? getComputedStyle(hint).backgroundColor : null,
      requirementClass: requirement?.className
    };
  });
  assert.match(taskAHint.hintClass, /curation-mark-hint/);
  assert.notEqual(taskAHint.hintBackground, 'rgba(0, 0, 0, 0)');
  assert.match(taskAHint.requirementClass, /curation-mark-A/);
  await page.screenshot({path: path.join(output, '2016-b2-stage1-middle.png')});

  await advanceTo('p1-route-whatsapp-visit');
  await page.locator('.curation-route-callout').waitFor({state: 'visible'});
  const route = await page.evaluate(() => ({
    step: document.querySelector('#curation-step-id').textContent,
    page: document.querySelector('.paper-page .curation-target')?.closest('.paper-page')?.id,
    arrow: !document.querySelector('#curation-route-arrow').hasAttribute('hidden'),
    callout: document.querySelector('.curation-route-callout').textContent
  }));
  assert.match(route.step, /p1-route-whatsapp-visit/);
  assert.equal(route.page, 'page-7');
  assert.equal(route.arrow, true);
  assert.match(route.callout, /Data File p\.7/);
  await page.screenshot({path: path.join(output, '2016-b2-stage1-source-route.png')});

  await page.reload({waitUntil: 'networkidle'});
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-route-whatsapp-visit/);
  assert.equal(await page.locator('#curation-bookmark-count').innerText(), '1 個書籤');
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.goById('p1-situation-writer-indy-wong'));
  await page.locator('#curation-help').click();
  assert.equal(await page.locator('#curation-help-question').inputValue(), '測試：這句為甚麼只是身分提示？');
  await page.locator('#curation-help-close').click();
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.goById('p1-route-whatsapp-visit'));

  await advanceTo('p1-stage-complete');
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-stage-complete/);
  const badgeAudit = await page.evaluate(() => {
    const letter = document.querySelector('#page-4 .email-window').getBoundingClientRect();
    return [...document.querySelectorAll('.curation-task-badge')].map(badge => {
      const rect = badge.getBoundingClientRect();
      const style = getComputedStyle(badge);
      return {
        task: badge.textContent,
        insideLetter: rect.right <= letter.right + 1,
        visible: style.opacity === '1',
        border: style.borderStyle,
        background: style.backgroundColor,
        rotated: style.transform !== 'none',
        circular: parseFloat(style.borderRadius) >= rect.width / 2
      };
    });
  });
  assert.deepEqual(badgeAudit.map(item => item.task), ['A', 'B', 'C']);
  assert.equal(badgeAudit.every(item => item.insideLetter && item.visible && item.border === 'solid' && item.rotated && item.circular), true, JSON.stringify(badgeAudit));
  const bossHighlightAudit = await page.evaluate(() => {
    const result = {};
    for (const task of ['A', 'B', 'C']) {
      const paragraph = document.querySelector(`[data-curation-task="${task}"]`);
      const marks = [...paragraph.querySelectorAll(`.curation-mark-${task}, .curation-mark-hint`)];
      const points = [...paragraph.querySelectorAll(`.curation-mark-${task}[data-point]`)].map(mark => mark.dataset.point);
      const plainLength = paragraph.textContent.replace(/[ABC]$/, '').trim().length;
      const markedLength = marks.reduce((total, mark) => total + mark.textContent.length, 0);
      result[task] = {points, ratio: markedLength / plainLength};
    }
    return result;
  });
  assert.deepEqual(bossHighlightAudit.A.points, ['1', '2', '3']);
  assert.deepEqual(bossHighlightAudit.B.points, ['1', '2', '3']);
  assert.deepEqual(bossHighlightAudit.C.points, ['1', '2', '3']);
  assert.equal(Object.values(bossHighlightAudit).every(item => item.ratio < 0.7), true, JSON.stringify(bossHighlightAudit));
  const stampAudit = await page.evaluate(() => ({
    inline: [...document.querySelectorAll('.curation-source-task.is-revealed')].map(node => node.textContent).sort(),
    files: [...document.querySelectorAll('.curation-file-stamp:not([hidden])')].map(node => `${node.closest('.paper-page').id}:${node.textContent}`).sort()
  }));
  assert.deepEqual(stampAudit.inline, ['A', 'B', 'C', 'C']);
  assert.deepEqual(stampAudit.files, ['page-10:C', 'page-5:C', 'page-6:A', 'page-7:B']);
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.setSpotlight(false));
  await page.screenshot({path: path.join(output, '2016-b2-stage1-badges-adjusted.png')});
  await page.locator('#page-4 .email-window').screenshot({path: path.join(output, '2016-b2-stage1-boss-letter-highlights.png')});
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_DEBUG.setSpotlight(true));
  await page.screenshot({path: path.join(output, '2016-b2-stage1-final.png')});

  await page.locator('#curation-next').click();
  await page.waitForFunction(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.getState().active === true);
  assert.match(await page.locator('#curation-step-id').innerText(), /p2-category-staff-manual/);
  assert.equal(await page.locator('.curation-stage-item[data-stage="instruction"] .curation-stage-count').innerText(), '57/57');
  assert.equal(await page.locator('.curation-stage-item:disabled').count(), 0);
  const stage2BossLetter = await page.evaluate(() => ({
    coloredAnnotations: [...document.querySelectorAll('#page-4 .curation-mark.is-revealed')].filter(mark => getComputedStyle(mark).backgroundColor !== 'rgba(0, 0, 0, 0)').length,
    numberedAnnotations: [...document.querySelectorAll('#page-4 .curation-mark.is-revealed[data-point]')].filter(mark => getComputedStyle(mark, '::before').display !== 'none').length,
    stage2PageStamps: document.querySelectorAll('#page-4 .curation-stage2-file-stamps').length,
    redundantPromptPresent: document.body.textContent.includes('你會先標哪個任務？')
  }));
  assert.equal(stage2BossLetter.coloredAnnotations > 0, true);
  assert.equal(stage2BossLetter.numberedAnnotations > 0, true);
  assert.equal(stage2BossLetter.stage2PageStamps, 0);
  assert.equal(stage2BossLetter.redundantPromptPresent, false);
  await page.locator('#page-4 .email-window').screenshot({path: path.join(output, '2016-b2-stage2-boss-letter-annotations.png')});
  await page.evaluate(() => window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.leave());
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-stage-complete/);
  assert.equal(await page.locator('#curation-next').innerText(), 'Stage 1 已完成 ✓');

  await page.reload({waitUntil: 'networkidle'});
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-stage-complete/);
  assert.equal(await page.locator('#curation-next').isDisabled(), true);

  const reverseFailures = [];
  for (let index = 0; index < 56; index += 1) {
    await page.locator('#curation-prev').click();
    const check = await page.evaluate(() => {
      const options = [...document.querySelectorAll('#curation-step-jump option')];
      const current = options.findIndex(option => option.selected);
      const indexById = new Map(options.map((option, itemIndex) => [option.value, itemIndex]));
      const future = [...document.querySelectorAll('.curation-mark.is-revealed')].filter(mark =>
        (mark.dataset.stepIds || '').split(',').filter(Boolean).every(id => (indexById.get(id) ?? 999) > current)
      );
      return {current, future: future.length};
    });
    if (check.future) reverseFailures.push(check);
  }
  assert.deepEqual(reverseFailures, []);
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-situation-writer-indy-wong/);
  assert.equal(await page.locator('.curation-mark.is-revealed').count(), 1);

  await page.locator('#curation-spotlight').uncheck();
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0);
  await page.locator('#curation-spotlight').check();
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 4);
  await page.reload({waitUntil: 'networkidle'});
  assert.match(await page.locator('#curation-step-id').innerText(), /p1-situation-writer-indy-wong/);
  assert.equal(errors.length, 0, errors.join('\n'));

  const report = `# 2016 B2 Super Curation Part 1 — Browser Test Report\n\n- Result: **PASS**\n- Viewport: 1440 × 900 desktop\n- Exact target audit: 0 failures across 57 stable-ID steps\n- Task A hint split: “Have a look at her email” uses the green hint class; “and respond to her questions.” remains Task A\n- Boss-letter task markers: A/B/C are visible circles inside their respective task paragraphs\n- Source heading icons: A/B/C rounded-square icons reveal on the four task-linked source headings\n- Data File stamps: A on p.6, B on p.7, and C on p.5/p.10 persist after discovery\n- Forward flow: 57/57 completed\n- Reverse flow: 56 Previous actions; 0 future-reveal failures\n- Reload: begin, middle and final positions restored\n- Source route: WhatsApp visit resolved to Data File p.7 with arrow and callout\n- Spotlight: 4 masks on, 0 masks off\n- Persistence: bookmark and help draft restored\n- Stage navigation: all stages remain directly accessible without prerequisite clicks\n- Console/page errors: 0\n- Sparse-checkout missing assets: ${networkIssues.length ? networkIssues.join('; ') : '0'}\n`;
  fs.writeFileSync(path.join(output, '2016-b2-stage1-browser-test-report.md'), report);
  console.log('2016 B2 Super Curation Part 1 browser regression: PASS');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
