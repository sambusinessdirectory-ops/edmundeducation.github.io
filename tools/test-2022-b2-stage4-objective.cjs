const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || process.env.HOME + '/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const root = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const bundle = '<link rel="stylesheet" href="/paper3/2022-b2/super-curation.css?v=objective"><script defer src="/paper3/2022-b2/curation-data.js?v=objective"></script><script defer src="/paper3/2022-b2/sentence-analysis-data.js?v=objective"></script><script defer src="/paper3/2022-b2/stage4-data.js?v=objective"></script><script defer src="/paper3/2022-b2/super-curation-v4.js?v=objective"></script><script defer src="/shared-system-nav.js?v=objective"></script><script type="module" src="/paper3-writing-reader.mjs?v=objective"></script>';
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://local');
  const requestPath = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
  const file = path.resolve(root, '.' + decodeURIComponent(requestPath));
  if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (error, data) => {
    if (error) return res.writeHead(404).end();
    let body = data;
    if (requestPath === '/paper3/2022-b2/index.html') body = Buffer.from(data.toString().replace('</head>', bundle + '</head>').replace('</body>', '<script type="module" src="/study-support.mjs?v=objective"></script></body>'));
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Content-Length': body.length });
    res.end(body);
  });
});

async function main() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('https://**/*', (route) => route.abort());
    await page.goto('http://127.0.0.1:' + server.address().port + '/paper3/2022-b2/?curation=1', { waitUntil: 'domcontentloaded' });
    await page.locator('#curation-dock').waitFor({ state: 'visible' });
    await page.locator('[data-chapter="data"]').click();

    const shape = await page.evaluate(() => {
      const data = __EDMUND_2022_CURATION_TEST__.steps.data;
      return {
        records: EDMUND_2022_B2_STAGE4.records.length,
        text: EDMUND_2022_B2_STAGE4.records.filter((record) => record.unitKind === 'text').length,
        visual: EDMUND_2022_B2_STAGE4.records.filter((record) => record.unitKind === 'visual').length,
        steps: data.length,
        visits: data.filter((step) => step.routeVisit).length,
        returns: data.filter((step) => step.routeReturn).length,
        finals: data.filter((step) => step.finalAudit).length,
        bank: Object.fromEntries('ABC'.split('').map((task) => [task, data.filter((step) => step.stage4 && step.addToBank && step.bankTask === task).length])),
      };
    });
    assert.deepEqual(shape, { records: 212, text: 190, visual: 22, steps: 221, visits: 4, returns: 4, finals: 1, bank: { A: 19, B: 17, C: 21 } }, 'complete Stage 4 objective shape');

    const binding = await page.evaluate(() => {
      const records = EDMUND_2022_B2_STAGE4.records;
      const groups = Object.values(records.reduce((all, record) => {
        if (record.unitKind === 'text') {
          const prefix = record.normalizedPhrase.split(/\s+/).slice(0, 2).join(' ');
          if (prefix) (all[prefix] ||= []).push(record);
        }
        return all;
      }, {})).filter((group) => group.length > 1);
      const failures = [];
      for (const record of records) {
        if (record.target.status !== 'VERIFIED_EXACT_BINDING_CHROMIUM_FIREFOX') failures.push(record.id + ':status');
        const target = document.querySelector(record.target.selector);
        const scope = document.querySelector(record.target.scope);
        if (!target || !scope || !scope.contains(target)) failures.push(record.id + ':scope');
      }
      return { duplicateGroups: groups.length, failures };
    });
    assert.ok(binding.duplicateGroups > 0, 'fixture contains repeated phrase prefixes requiring scoped identity');
    assert.deepEqual(binding.failures, [], 'all 212 targets carry verified status and resolve inside their declared source scope');

    await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const state = api.state();
      state.chapter = 'data';
      state.positions.data = 0;
      state.completed = state.completed.filter((id) => !api.steps.data.some((step) => step.id === id));
      state.visited = state.visited.filter((id) => !api.steps.data.some((step) => step.id === id));
      state.evidence = { A: [], B: [], C: [] };
      state.reachedEvidence = [];
      state.revisedClassifications = {};
      state.sourceStamps = {};
      state.detour = null;
      state.stage4StepId = null;
      state.stage4Complete = false;
      state.spotlight = false;
      api.render(false, true);
    });

    const started = Date.now();
    const routeEvents = [];
    for (let index = 0; index < shape.steps - 1; index += 1) {
      const before = await page.evaluate(() => {
        const api = __EDMUND_2022_CURATION_TEST__;
        const step = api.steps.data[api.state().positions.data];
        return { index: step.index, id: step.id, routeVisit: !!step.routeVisit, routeReturn: !!step.routeReturn };
      });
      assert.equal(before.index, index, 'forward traversal reaches ordered step ' + index + ' (' + before.id + ')');
      await page.locator('#curation-next').click();
      await page.waitForFunction((expected) => __EDMUND_2022_CURATION_TEST__.state().positions.data === expected, index + 1);
      if (before.routeVisit || before.routeReturn) {
        const detour = await page.evaluate(() => __EDMUND_2022_CURATION_TEST__.state().detour);
        routeEvents.push({ ...before, detour });
        if (before.routeVisit) assert.equal(detour?.kind, 'source', 'route visit records its exact origin and destination');
        if (before.routeReturn) assert.equal(detour, null, 'route return clears the temporary source detour');
      }
    }
    assert.equal(routeEvents.filter((event) => event.routeVisit).length, 4, 'all four route visits traversed');
    assert.equal(routeEvents.filter((event) => event.routeReturn).length, 4, 'all four route returns traversed');

    const beforeFinal = await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const step = api.steps.data[api.state().positions.data];
      return { index: step.index, id: step.id, finalAudit: !!step.finalAudit };
    });
    assert.deepEqual(beforeFinal, { index: 220, id: '2022-data-final-evidence-audit', finalAudit: true }, 'forward traversal reaches the final audit without Stage 5');
    await page.locator('#curation-next').click();
    const final = await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const state = api.state();
      return {
        chapter: state.chapter,
        complete: state.stage4Complete,
        position: state.positions.data,
        bank: Object.fromEntries('ABC'.split('').map((task) => [task, state.evidence[task].length])),
        uniqueBank: Object.fromEntries('ABC'.split('').map((task) => [task, new Set(state.evidence[task]).size])),
        revisions: state.revisedClassifications,
        originalCategories: state.categories,
      };
    });
    assert.equal(final.chapter, 'data', 'completion remains in Stage 4');
    assert.equal(final.complete, true, 'final audit commits Stage 4 completion');
    assert.equal(final.position, 220, 'completion remains on final audit');
    assert.deepEqual(final.bank, { A: 19, B: 17, C: 21 }, 'full traversal creates the exact audited evidence bank');
    assert.deepEqual(final.uniqueBank, final.bank, 'full traversal creates no duplicate evidence');
    assert.deepEqual(final.originalCategories, {}, 'Stage 4 revisions do not overwrite the learner’s original Part 2 choices');
    const documentTasks = await page.evaluate(() => Object.fromEntries(EDMUND_2022_B2_STAGE4.documents.map((document) => [document.id, document.tasks])));
    assert.deepEqual(final.revisions, documentTasks, 'every reached document receives its audited Stage 4 classification projection');
    assert.equal(await page.locator('[data-chapter="writing"]').isDisabled(), true, 'Stage 5 stays locked after exhaustive completion');
    assert.equal(await page.locator('#curation-models').isHidden(), true, 'model content stays hidden after exhaustive completion');

    for (let index = shape.steps - 2; index >= 0; index -= 1) {
      await page.locator('#curation-prev').click();
      await page.waitForFunction((expected) => __EDMUND_2022_CURATION_TEST__.state().positions.data === expected, index);
      const actualId = await page.evaluate(() => {
        const api = __EDMUND_2022_CURATION_TEST__;
        return api.steps.data[api.state().positions.data].id;
      });
      const expectedId = await page.evaluate((position) => __EDMUND_2022_CURATION_TEST__.steps.data[position].id, index);
      assert.equal(actualId, expectedId, 'reverse traversal reaches ordered step ' + index);
    }
    assert.deepEqual(await page.evaluate(() => Object.fromEntries('ABC'.split('').map((task) => [task, Number(document.querySelector('.curation-bank-' + task + ' [data-count]').textContent.split(' ')[0])]))), { A: 0, B: 0, C: 0 }, 'rewind projection hides all future evidence without deleting saved evidence');
    assert.deepEqual(await page.evaluate(() => Object.fromEntries('ABC'.split('').map((task) => [task, __EDMUND_2022_CURATION_TEST__.state().evidence[task].length]))), { A: 19, B: 17, C: 21 }, 'rewind preserves the underlying evidence ledger');

    const duplicateSnapshot = await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const eligible = api.steps.data.find((step) => step.stage4 && step.addToBank && step.bankTask === 'A');
      api.state().positions.data = eligible.index;
      api.render(false, true);
      return JSON.stringify(api.state().evidence);
    });
    await page.locator('#curation-next').click();
    assert.equal(await page.evaluate(() => JSON.stringify(__EDMUND_2022_CURATION_TEST__.state().evidence)), duplicateSnapshot, 'revisiting eligible evidence cannot duplicate it');

    await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      api.state().positions.data = api.steps.data.length - 1;
      api.render(false, true);
    });
    await page.locator('.curation-bank-A summary').click();
    const originId = await page.evaluate(() => __EDMUND_2022_CURATION_TEST__.steps.data[__EDMUND_2022_CURATION_TEST__.state().positions.data].id);
    await page.locator('.curation-bank-A ol button').first().click();
    const bankDetour = await page.evaluate(() => __EDMUND_2022_CURATION_TEST__.state().detour);
    assert.deepEqual({ kind: bankDetour.kind, originStepId: bankDetour.originStepId }, { kind: 'bank', originStepId: originId }, 'bank revisit records the exact origin');
    await page.locator('[aria-label="返回證據庫跳轉前的步驟"]').click();
    assert.deepEqual(await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      return { id: api.steps.data[api.state().positions.data].id, detour: api.state().detour };
    }), { id: originId, detour: null }, 'bank return restores the exact prior step and clears its detour');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#curation-dock').waitFor({ state: 'visible' });
    const restored = await page.evaluate(() => {
      const api = __EDMUND_2022_CURATION_TEST__;
      const state = api.state();
      return {
        chapter: state.chapter,
        id: api.steps.data[state.positions.data].id,
        bank: Object.fromEntries('ABC'.split('').map((task) => [task, state.evidence[task].length])),
        revisions: state.revisedClassifications,
        categories: state.categories,
      };
    });
    assert.equal(restored.chapter, 'data', 'reload restores Stage 4');
    assert.equal(restored.id, originId, 'reload restores the exact final-audit origin');
    assert.deepEqual(restored.bank, { A: 19, B: 17, C: 21 }, 'reload preserves all audited evidence');
    assert.deepEqual(restored.revisions, documentTasks, 'reload preserves all revised document classifications');
    assert.deepEqual(restored.categories, {}, 'reload keeps original Part 2 categories separate');
    assert.equal(await page.locator('[data-chapter="writing"]').isDisabled(), true, 'reload cannot unlock Stage 5');

    const elapsedMs = Date.now() - started;
    assert.ok(elapsedMs < 120000, 'complete forward/reverse/revisit/reload journey finishes within 120 seconds; actual ' + elapsedMs + ' ms');
    assert.equal(await page.locator('#curation-dock').count(), 1, 'rapid exhaustive navigation leaves one controller dock');
    assert.equal(await page.locator('#curation-bank').count(), 1, 'rapid exhaustive navigation leaves one evidence bank');
    assert.deepEqual(errors, [], 'no page errors during exhaustive Stage 4 journey');
    console.log('PASS 2022 B2 Stage 4 objective gate ' + JSON.stringify({ shape, duplicatePhraseGroups: binding.duplicateGroups, routeEvents: routeEvents.length, elapsedMs }));
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((error) => {
  console.error(error);
  server.close();
  process.exitCode = 1;
});
