const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(
  process.env.PLAYWRIGHT_MODULE ||
  process.env.HOME + '/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'
);

const root = path.resolve(__dirname, '..');
const outDir = process.env.PAPER3_EVIDENCE_DIR || path.join(root, 'tools/paper3/2022-b2-stage4-audit/screenshots');
const liveUrl = process.env.PAPER3_LIVE_URL || 'https://edmundeducation.com/paper3/2022-b2/?curation=1&release=dd0e8f766';
const viewport = { width: 1900, height: 1080 };

const digest = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const safeName = value => value.replace(/[^a-z0-9-]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const page = await context.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });

  const response = await page.goto(liveUrl, { waitUntil: 'domcontentloaded', timeout: 120000 });
  assert.equal(response.status(), 200, 'live route status');
  await page.locator('#curation-dock').waitFor({ state: 'visible', timeout: 60000 });
  await page.locator('[data-chapter="data"]').click();

  const candidates = await page.evaluate(() => {
    const api = window.__EDMUND_2022_CURATION_TEST__;
    const records = window.EDMUND_2022_B2_STAGE4.records;
    const byId = id => api.steps.data.find(step => step.id === id);
    const eligible = task => api.steps.data.find(step => step.stage4 && step.addToBank && step.bankTask === task);
    const multiRecord = records.find(record => record.taskAssociations.length > 1 && record.sourceId === 'p7-report');
    const updateRecord = records.find(record => /doctors confirmed today the ankle is badly sprained/i.test(record.exactPhrase)) || records.find(record => record.sourceId === 'p11-minutes' && record.type === 5);
    const rejectedRecord = records.find(record => record.type === 6);
    const revisionRecord = records.find(record => record.sourceId === 'p5-blog');
    const routeOrigin = api.steps.data.find(step => step.route && !step.routeVisit && !step.routeReturn);
    const spotlightStep = api.steps.data.find(step => step.stage4 && step.addToBank && step.bankTask === 'B');
    const result = {
      first: api.steps.data[0],
      taskA: eligible('A'),
      taskB: eligible('B'),
      taskC: eligible('C'),
      multi: byId(multiRecord?.id),
      update: byId(updateRecord?.id),
      rejected: byId(rejectedRecord?.id),
      revision: byId(revisionRecord?.id),
      routeOrigin,
      spotlight: spotlightStep,
      final: api.steps.data.at(-1),
    };
    return Object.fromEntries(Object.entries(result).map(([key, step]) => [key, step ? { id: step.id, index: step.index } : null]));
  });
  for (const [name, step] of Object.entries(candidates)) assert.ok(step, `missing screenshot candidate ${name}`);

  const captures = [];
  async function resetTo(stepId, options = {}) {
    await page.evaluate(({ stepId, spotlight, evidenceTask, evidenceId }) => {
      const api = window.__EDMUND_2022_CURATION_TEST__;
      const step = api.steps.data.find(item => item.id === stepId);
      if (!step) throw new Error(`Unknown Stage 4 step ${stepId}`);
      const state = api.state();
      state.chapter = 'data';
      state.positions.data = step.index;
      state.stage4StepId = step.id;
      state.stage4Complete = false;
      state.detour = null;
      state.evidence = { A: [], B: [], C: [] };
      state.reachedEvidence = [];
      const dataIds = new Set(api.steps.data.map(item => item.id));
      state.completed = state.completed.filter(id => !dataIds.has(id));
      state.spotlight = spotlight;
      if (evidenceTask && evidenceId) {
        state.evidence[evidenceTask] = [evidenceId];
        state.reachedEvidence = [evidenceId];
        if (!state.completed.includes(evidenceId)) state.completed.push(evidenceId);
      }
      api.render(true, true);
    }, {
      stepId,
      spotlight: options.spotlight !== false,
      evidenceTask: options.evidenceTask || null,
      evidenceId: options.evidenceId || null,
    });
    await page.waitForTimeout(320);
  }

  async function capture(label, stepId, options = {}) {
    if (!options.skipReset) await resetTo(stepId, options);
    const file = `${String(captures.length + 1).padStart(2, '0')}-${safeName(label)}.png`;
    const absolute = path.join(outDir, file);
    await page.screenshot({ path: absolute, fullPage: false });
    const runtime = await page.evaluate(() => {
      const api = window.__EDMUND_2022_CURATION_TEST__;
      const step = api.steps.data[api.state().positions.data];
      return {
        stepId: step.id,
        position: api.state().positions.data,
        spotlight: api.state().spotlight,
        bank: Object.fromEntries('ABC'.split('').map(task => [task, api.state().evidence[task].length])),
        detour: api.state().detour,
        stage5Locked: document.querySelector('[data-chapter="writing"]').disabled,
      };
    });
    captures.push({ label, file, sha256: digest(absolute), viewport, ...runtime });
  }

  await capture('first-stage-4-step', candidates.first.id);
  await capture('representative-task-a-evidence', candidates.taskA.id, { evidenceTask: 'A', evidenceId: candidates.taskA.id });
  await capture('representative-task-b-evidence', candidates.taskB.id, { evidenceTask: 'B', evidenceId: candidates.taskB.id });
  await capture('representative-task-c-evidence', candidates.taskC.id, { evidenceTask: 'C', evidenceId: candidates.taskC.id });
  await capture('multi-task-evidence', candidates.multi.id);
  await capture('update-or-correction', candidates.update.id);
  await capture('rejected-information', candidates.rejected.id);
  await capture('classification-revision', candidates.revision.id);

  await resetTo(candidates.routeOrigin.id);
  await page.locator('#curation-next').click();
  await page.waitForTimeout(320);
  await capture('source-detour', (await page.evaluate(() => {
    const api = window.__EDMUND_2022_CURATION_TEST__;
    return api.steps.data[api.state().positions.data].id;
  })), { skipReset: true });
  await page.locator('#curation-next').click();
  await page.waitForTimeout(320);
  await capture('return-route', (await page.evaluate(() => {
    const api = window.__EDMUND_2022_CURATION_TEST__;
    return api.steps.data[api.state().positions.data].id;
  })), { skipReset: true });

  await resetTo(candidates.taskA.id);
  await page.locator('#curation-next').click();
  await page.waitForTimeout(320);
  assert.equal(await page.locator('.curation-bank-A li button').count(), 1, 'canonical Task A transfer creates one bank revisit control');
  await page.locator('.curation-bank-A summary').click();
  const bankRevisit = page.locator('.curation-bank-A li button').first();
  await bankRevisit.focus();
  await capture('evidence-bank-revisit', (await page.evaluate(() => {
    const api = window.__EDMUND_2022_CURATION_TEST__;
    return api.steps.data[api.state().positions.data].id;
  })), { skipReset: true });
  await bankRevisit.click();
  await page.waitForTimeout(320);
  assert.equal((await page.evaluate(() => window.__EDMUND_2022_CURATION_TEST__.state().detour?.kind)), 'bank', 'bank revisit enters the canonical source detour');
  assert.equal((await page.evaluate(() => window.__EDMUND_2022_CURATION_TEST__.state().positions.data)), candidates.taskA.index, 'bank revisit returns to the originating evidence source');

  await capture('final-stage-4-step', candidates.final.id);
  await capture('spotlight-view', candidates.spotlight.id, { spotlight: true });
  await capture('non-spotlight-view', candidates.spotlight.id, { spotlight: false });

  assert.equal(captures.length, 14, 'required screenshot count');
  assert.ok(captures.every(item => item.stage5Locked), 'Stage 5 stays locked in every capture');
  assert.deepEqual(pageErrors, [], 'no page errors during capture');
  assert.deepEqual(consoleErrors, [], 'no console errors during capture');

  const manifest = {
    version: '2022-b2-stage4-screenshots-v1',
    source: liveUrl,
    releaseCommit: 'dd0e8f766d2182cec625c70519461d11915a47b6',
    workflowRun: 46950986160,
    browser: 'Chromium',
    viewport,
    status: 'AUTOMATED_CAPTURE_PASS_VISUAL_HUMAN_REVIEW_NOT_RUN',
    captures,
  };
  const manifestPath = path.join(outDir, 'SCREENSHOT_MANIFEST.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  const table = captures.map(item => `| ${item.label} | \`${item.stepId}\` | \`${item.file}\` | \`${item.sha256}\` |`).join('\n');
  fs.writeFileSync(path.join(outDir, 'README.md'), `# 2022 B2 Stage 4 screenshot evidence\n\nStatus: **AUTOMATED CAPTURE PASS · VISUAL HUMAN REVIEW NOT RUN**\n\nSource: \`${liveUrl}\`\n\nRelease: \`dd0e8f766d2182cec625c70519461d11915a47b6\`\n\nViewport: \`${viewport.width} × ${viewport.height}\`\n\n| Required state | Runtime step | File | SHA-256 |\n| --- | --- | --- | --- |\n${table}\n\nEvery capture was produced in a fresh headless Chromium context with Stage 5 locked and no page or console errors. This automated evidence does not replace the required human visual, native-reader, student-without-marking-scheme or project-owner reviews.\n`);
  console.log(JSON.stringify({ status: 'PASS', outDir, captures: captures.length, manifestPath }, null, 2));
  await browser.close();
})().catch(error => {
  console.error(error);
  process.exit(1);
});
