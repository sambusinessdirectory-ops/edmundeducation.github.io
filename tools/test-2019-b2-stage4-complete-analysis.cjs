const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const runtime = '/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const { chromium } = require(runtime);
const root = path.resolve(__dirname, '..');
const qaDir = path.join(root, 'tmp', '2019-stage4-qa');
const mime = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.webp': 'image/webp',
};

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

const normalize = value => String(value || '')
  .replace(/[’‘]/g, "'")
  .replace(/[“”*]/g, '')
  .replace(/[—–-]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .toLocaleLowerCase();

const expectedStage3Notes = {
  poster: 'Correct URL: www.isvms.hk;\nQR code at the bottom-left corner.',
  deadline: 'Extended deadline: 13 May.',
  brighthouse: 'Isabel will still attend the screening in a wheelchair;\nwheelchair access and a ramp to the stage are required;\n3D headsets must be distributed quickly to avoid delays;\nat least 10 ushers are needed;\nnoodles will be given out during the metal noodles scene as a key fun element;\npermission to bring in outside food is essential.',
  prize: 'Cultural Plaza, Central;\nSaturday 22 June;\n7:30 p.m.',
  'cinema-home': 'Home VR can provide the same 360-degree experience from the sofa;\nthere is no need to go to the cinema.',
  'film-budget': 'Big studios focus more resources on expensive blockbusters;\nsuccessful blockbusters can make bigger profits;\nstudios launch enormous multi-million-dollar advertising and marketing campaigns;\nsmall low-budget filmmakers cannot compete.',
};
const routeManifest = JSON.parse(fs.readFileSync(path.join(root, 'tools', '2019-b2-stage4-route-manifest.json'), 'utf8'));
const sourceAnalysisSha256 = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'paper3', '2019-b2', 'source-units.js'))).digest('hex');

(async () => {
  assert.equal(sourceAnalysisSha256, routeManifest.sourceAnalysis.sha256, 'Stage 4 routing must not modify the canonical per-step curation source');
  assert.deepEqual(routeManifest.canonicalCounts, { sourceRuns: 6, sourceAtomicUnits: 214, podcastReviews: 3, finalAudits: 1, displayedStage4Steps: 218 });
  fs.mkdirSync(qaDir, { recursive: true });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.goto(`http://127.0.0.1:${server.address().port}/paper3/2019-b2/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-tab="evidence"]', { timeout: 60000 });

    await page.locator('[data-tab="categorize"]').click();
    const stage2Projection = await page.evaluate(() => ({
      total: document.querySelectorAll('.gm-contract-mark').length,
      revealed: document.querySelectorAll('.gm-contract-mark.is-revealed').length,
      status: document.querySelector('#gm-cumulative-status')?.innerText || '',
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
    }));
    assert.ok(stage2Projection.total > 0);
    assert.equal(stage2Projection.revealed, stage2Projection.total, 'Stage 2 must project every Stage 1 teaching mark');
    assert.equal(stage2Projection.status, '', 'internal projection notices must stay hidden from learners');
    assert.equal(stage2Projection.state.contractIndex, 0, 'Stage 2 projection must not advance Stage 1 progress');
    assert.deepEqual(stage2Projection.state.completedTabs, []);

    await page.locator('[data-tab="listen"]').click();
    const stage3Projection = await page.evaluate(() => ({
      contractTotal: document.querySelectorAll('.gm-contract-mark').length,
      contractRevealed: document.querySelectorAll('.gm-contract-mark.is-revealed').length,
      noteTotal: document.querySelectorAll('.gm-category-note-target').length,
      noteRevealed: document.querySelectorAll('.gm-category-note-target.is-revealed').length,
      pageGroups: [...document.querySelectorAll('.gm-category-page-stamps')].map(node => ({ id: node.dataset.categoryStampGroup, count: node.children.length, tasks: node.dataset.tasks, stamps: [...node.children].map(stamp => stamp.textContent) })),
      status: document.querySelector('#gm-cumulative-status')?.innerText || '',
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
    }));
    assert.equal(stage3Projection.contractRevealed, stage3Projection.contractTotal);
    assert.equal(stage3Projection.noteRevealed, stage3Projection.noteTotal, 'Stage 3 must project every Stage 2 note classification');
    assert.equal(stage3Projection.pageGroups.length, 9, 'Stage 3 must retain the eight Stage 2 source steps and split page 9 into two source-owned stamp groups');
    assert.ok(stage3Projection.pageGroups.every(group => group.tasks !== undefined), 'Stage 3 must resolve every Stage 2 page classification, including intentionally empty routes');
    assert.deepEqual(stage3Projection.pageGroups.find(group => group.id === 'category-page-5'), { id: 'category-page-5', count: 2, tasks: '9,10', stamps: ['B', 'C'] }, 'FilmTalk Forum must carry both B and C');
    assert.deepEqual(stage3Projection.pageGroups.find(group => group.id === 'page9-interview'), { id: 'page9-interview', count: 1, tasks: '10', stamps: ['C'] }, 'the continued Plato’s Cave interview must carry only C');
    assert.deepEqual(stage3Projection.pageGroups.find(group => group.id === 'page9-regulations'), { id: 'page9-regulations', count: 1, tasks: '8', stamps: ['A'] }, 'Government Regulations must own the A stamp');
    assert.equal(stage3Projection.status, '', 'internal projection notices must stay hidden from learners');
    assert.equal(stage3Projection.state.categoryIndex, 0, 'Stage 3 projection must not advance Stage 2 progress');
    assert.deepEqual(stage3Projection.state.categoryCompleted, []);

    await page.locator('[data-tab="evidence"]').click();
    const stage4PriorProjection = await page.evaluate(() => ({
      cues: document.querySelectorAll('.gm-floating-cue').length,
      projectedCues: document.querySelectorAll('.gm-floating-cue.is-reviewed.is-projected').length,
      notes: Object.fromEntries([...document.querySelectorAll('[data-curation-note]')].map(field => [field.dataset.curationNote, field.value])),
      readonlyNotes: [...document.querySelectorAll('[data-curation-note]')].filter(field => field.readOnly && field.dataset.projected === 'true').length,
      projectedCards: document.querySelectorAll('.gm-native-evidence.is-revealed.is-projected').length,
      status: document.querySelector('#gm-cumulative-status')?.innerText || '',
      state: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState(),
    }));
    assert.equal(stage4PriorProjection.projectedCues, stage4PriorProjection.cues, 'Stage 4 must project all Stage 3 transcript teaching');
    assert.deepEqual(stage4PriorProjection.notes, expectedStage3Notes, 'Stage 4 must project all six completed Stage 3 transcript notes');
    assert.equal(stage4PriorProjection.readonlyNotes, 6, 'Stage 4 note projection must be visibly read-only');
    assert.equal(stage4PriorProjection.projectedCards, 6);
    assert.equal(stage4PriorProjection.status, '', 'internal projection notices must stay hidden from learners');
    assert.deepEqual(stage4PriorProjection.state.listenCompleted, []);
    assert.deepEqual(stage4PriorProjection.state.heardCues, []);
    assert.deepEqual(stage4PriorProjection.state.notes, {}, 'Stage 4 projection must not fabricate saved notes');
    assert.deepEqual(stage4PriorProjection.state.generatedNotes, {}, 'Stage 4 projection must not fabricate generated-note completion');
    assert.deepEqual(stage4PriorProjection.state.noteRevealed, []);

    await page.locator('[data-tab="writing"]').click();
    const stage5Projection = await page.evaluate(() => {
      const state = window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState();
      const visibleIds = [...new Set([...document.querySelectorAll('.gm-source-mark[data-unit].is-revealed')].map(node => node.dataset.unit))];
      const bankCounts = Object.fromEntries([8, 9, 10].map(task => [task, Number(document.querySelector(`.gm-rail-task.task${task} summary strong`)?.textContent.match(/\d+/)?.[0] || 0)]));
      const blockOverlays = [...document.querySelectorAll('.gm-source-overlay-block.is-revealed')].map(node => {
        const style = getComputedStyle(node);
        return { unit: node.dataset.unit, backgroundColor: style.backgroundColor, backgroundImage: style.backgroundImage };
      });
      const notes = Object.fromEntries([...document.querySelectorAll('[data-curation-note]')].map(field => [field.dataset.curationNote, field.value]));
      const readonlyNotes = [...document.querySelectorAll('[data-curation-note]')].filter(field => field.readOnly && field.dataset.projected === 'true').length;
      return { state, visibleIds, bankCounts, blockOverlays, notes, readonlyNotes, status: document.querySelector('#gm-cumulative-status')?.innerText || '' };
    });
    assert.equal(stage5Projection.visibleIds.length, 214, 'Stage 5 must project all Stage 4 source annotations, including six source-title units');
    assert.deepEqual(stage5Projection.bankCounts, { 8: 18, 9: 19, 10: 26 }, 'Stage 5 must expose the complete Stage 4 evidence bank without click-through');
    assert.equal(stage5Projection.status, '', 'internal projection notices must stay hidden from learners');
    assert.deepEqual(stage5Projection.notes, expectedStage3Notes, 'Stage 5 must preserve the complete Stage 3 notes');
    assert.equal(stage5Projection.readonlyNotes, 6);
    assert.deepEqual(stage5Projection.state.evidenceCompleted, [], 'Stage 5 projection must not fabricate Stage 4 completion');
    assert.deepEqual(stage5Projection.state.bank, { 8: [], 9: [], 10: [] }, 'Stage 5 projection must not mutate the saved evidence bank');
    assert.deepEqual(stage5Projection.state.notes, {});
    assert.deepEqual(stage5Projection.state.generatedNotes, {});
    assert.doesNotMatch(await page.locator('#gm-rail-groups').innerText(), /2019-B2-U\d+/i, 'evidence rail must show readable evidence, not internal IDs');
    assert.doesNotMatch(await page.locator('#gm-rail-groups').innerText(), /完整投影|不改寫進度/i, 'evidence rail must not expose projection implementation notes');
    assert.ok(stage5Projection.blockOverlays.length > 0, 'large source targets must use the block-overlay treatment');
    assert.ok(stage5Projection.blockOverlays.every(item => item.backgroundColor === 'rgba(0, 0, 0, 0)' && item.backgroundImage === 'none'), `large targets must never receive a page-sized colour wash: ${JSON.stringify(stage5Projection.blockOverlays)}`);
    await page.locator('#page-5').screenshot({ path: path.join(qaDir, 'stage5-page-5-filmtalk-b-c-stamps.png') });
    await page.locator('#page-9').screenshot({ path: path.join(qaDir, 'stage5-page-9-no-green-wash.png') });
    await page.screenshot({ path: path.join(qaDir, 'stage5-full-prior-stage-projection.png'), fullPage: true });

    await page.locator('[data-tab="evidence"]').click();

    const inventory = await page.evaluate(() => {
      const diagnostics = window.EDMUND_2019_B2_CURATION_DIAGNOSTICS;
      const sourceSteps = diagnostics.evidenceSteps
        .map((step, index) => ({ ...step, index }))
        .filter(step => step.kind === 'source');
      return {
        version: diagnostics.version,
        count: diagnostics.evidenceStepCount,
        sourceCount: diagnostics.evidenceSourceUnitCount,
        reviewCount: diagnostics.evidencePodcastReviewCount,
        auditCount: diagnostics.evidenceAuditCount,
        ids: diagnostics.evidenceIds,
        steps: diagnostics.evidenceSteps,
        sourceSteps,
        sourceIds: sourceSteps.map(step => step.id),
        reviews: diagnostics.evidenceSteps.filter(step => step.kind === 'podcast-review'),
        first: diagnostics.evidenceFirstId,
        last: diagnostics.evidenceLastId,
        pageCounts: diagnostics.evidencePageCounts,
        bankableCounts: diagnostics.evidenceBankableCounts,
        missingAnalysis: diagnostics.missingStage4Analysis,
      };
    });
    assert.equal(inventory.version, '2019-b2-super-curation-v11');
    assert.equal(inventory.count, 218);
    assert.equal(inventory.sourceCount, 214);
    assert.equal(inventory.reviewCount, 3);
    assert.equal(inventory.auditCount, 1);
    assert.equal(inventory.first, '2019-B2-U0141');
    assert.equal(inventory.last, '2019-stage4-final-evidence-audit');
    assert.deepEqual(inventory.pageCounts, { 5: 51, 6: 31, 7: 36, 8: 35, 9: 31, 10: 19, 11: 11 });
    assert.deepEqual(inventory.bankableCounts, { 8: 18, 9: 19, 10: 26 });
    assert.deepEqual(inventory.missingAnalysis, []);
    assert.deepEqual(inventory.reviews.map(step => [step.id, step.noteId]), [
      ['2019-review-podcast-brighthouse', 'brighthouse'],
      ['2019-review-podcast-cinema-home', 'cinema-home'],
      ['2019-review-podcast-film-budget', 'film-budget'],
    ]);
    assert.deepEqual(inventory.steps.map(step => step.id).slice(0, 4), ['2019-B2-U0141', '2019-B2-U0142', '2019-B2-U0143', '2019-B2-U0144']);
    assert.equal(inventory.steps[78].id, '2019-review-podcast-brighthouse');
    assert.equal(inventory.steps[79].id, '2019-B2-U0208');
    assert.equal(inventory.steps[134].id, '2019-B2-U0090');
    assert.equal(inventory.steps[185].id, '2019-B2-U0274');
    assert.equal(inventory.steps[215].id, '2019-review-podcast-cinema-home');
    assert.equal(inventory.steps[216].id, '2019-review-podcast-film-budget');
    assert.equal(inventory.steps[217].id, '2019-stage4-final-evidence-audit');
    assert.match(await page.locator('.gm-evidence-instruction').innerText(), /三組相關 Podcast 筆記/);
    const learnerFacingStage4Text = await page.locator('#super-curation').innerText();
    assert.doesNotMatch(learnerFacingStage4Text, /2019-B2-U\d+/i, 'stable unit IDs must not be learner-facing');
    assert.doesNotMatch(learnerFacingStage4Text, /CP T\d+-\d+/i, 'internal content-point codes must not be learner-facing');
    assert.doesNotMatch(learnerFacingStage4Text, /顯示投影|完整投影|不改寫進度|不會冒充/i, 'internal state-projection explanations must not be learner-facing');
    await page.screenshot({ path: path.join(qaDir, 'stage4-first-fact-line.png') });

    const select = page.locator('[data-evidence-jump]');
    const firstProjection = await page.evaluate(() => ({
      completed: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().evidenceCompleted,
      bank: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().bank,
      revealed: [...new Set([...document.querySelectorAll('.gm-source-mark[data-unit].is-revealed')].map(node => node.dataset.unit))],
    }));
    assert.deepEqual(firstProjection.completed, []);
    assert.deepEqual(firstProjection.bank, { 8: [], 9: [], 10: [] });
    assert.deepEqual(firstProjection.revealed, [inventory.first]);
    await select.selectOption(String(inventory.ids.length - 1));
    const finalProjection = await page.evaluate(() => ({
      completed: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().evidenceCompleted,
      bank: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().bank,
      revealed: [...new Set([...document.querySelectorAll('.gm-source-mark[data-unit].is-revealed')].map(node => node.dataset.unit))],
      page11: [...new Set([...document.querySelectorAll('.gm-source-mark[data-unit].is-revealed')].filter(node => {
        const unit = window.EDMUND_2019_B2_SOURCE_UNITS.units.find(item => item.id === node.dataset.unit);
        const overrides = new Map([['2019-B2-U0152',6],['2019-B2-U0275',10],['2019-B2-U0278',10],['2019-B2-U0290',10],['2019-B2-U0291',10],['2019-B2-U0292',10]]);
        return (overrides.get(unit?.id) || unit?.page) === 11;
      }).map(node => node.dataset.unit))],
    }));
    assert.deepEqual(finalProjection.completed, [], 'jumping must not fabricate completion');
    assert.deepEqual(finalProjection.bank, { 8: [], 9: [], 10: [] }, 'jumping must not fabricate bank evidence');
    const missingProjectedIds = inventory.sourceIds.filter(id => !finalProjection.revealed.includes(id));
    assert.equal(finalProjection.revealed.length, inventory.sourceIds.length, `the final audit must reveal exactly one annotation identity per source unit; missing ${missingProjectedIds.join(', ')}`);
    assert.deepEqual(new Set(finalProjection.revealed), new Set(inventory.sourceIds), 'the final audit must project every source annotation through the current cutoff');
    assert.equal(finalProjection.page11.length, 11, 'all eleven final-page annotations must be visible at the final audit');
    const overlayAlignment = await page.evaluate(() => {
      const overlays = [...document.querySelectorAll('.gm-source-overlay')];
      const misplaced = overlays.flatMap(node => {
        const host = node.closest('.paper-page');
        const expectedId = `page-${node.dataset.sourcePage}`;
        if (!host || host.id !== expectedId) return [{ unit: node.dataset.unit, host: host?.id || null, expectedId }];
        const mark = node.getBoundingClientRect(), page = host.getBoundingClientRect(), tolerance = 2;
        return mark.left < page.left - tolerance || mark.right > page.right + tolerance || mark.top < page.top - tolerance || mark.bottom > page.bottom + tolerance
          ? [{ unit: node.dataset.unit, host: host.id, mark: { left: mark.left, top: mark.top, right: mark.right, bottom: mark.bottom }, page: { left: page.left, top: page.top, right: page.right, bottom: page.bottom } }]
          : [];
      });
      return { count: overlays.length, misplaced };
    });
    assert.ok(overlayAlignment.count > 0, 'persistent non-inline annotations must exist');
    assert.deepEqual(overlayAlignment.misplaced, [], 'persistent annotations must remain inside their own fact-file page coordinate box');
    await page.screenshot({ path: path.join(qaDir, 'stage4-final-audit-cumulative-annotations.png'), fullPage: true });
    await page.locator('#page-11').screenshot({ path: path.join(qaDir, 'stage4-final-audit-page-11-annotations.png') });

    const page11Start = inventory.sourceSteps.find(step => step.page === 11).index;
    await select.selectOption(String(page11Start));
    await page.waitForTimeout(300);
    const manualScrollBefore = await page.evaluate(() => ({ y: window.scrollY, pageTop: document.querySelector('#page-11').getBoundingClientRect().top }));
    await page.evaluate(() => window.scrollBy(0, 260));
    await page.waitForTimeout(100);
    const manualScrollAfter = await page.evaluate(() => ({ y: window.scrollY, pageTop: document.querySelector('#page-11').getBoundingClientRect().top }));
    const manualScroll = { before: manualScrollBefore, after: manualScrollAfter };
    assert.ok(manualScrollAfter.y - manualScrollBefore.y >= 250, `manual scrolling must remain available inside one fact-file page: ${JSON.stringify(manualScroll)}`);
    const samePageBefore = await page.evaluate(() => ({ y: window.scrollY, max: document.documentElement.scrollHeight - innerHeight, pageTop: document.querySelector('#page-11').getBoundingClientRect().top }));
    await page.locator('#gm-next-step').click();
    await page.waitForFunction(expected => window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().evidenceIndex === expected, page11Start + 1);
    await page.waitForTimeout(80);
    const samePageAfter = await page.evaluate(() => ({ y: window.scrollY, max: document.documentElement.scrollHeight - innerHeight, pageTop: document.querySelector('#page-11').getBoundingClientRect().top }));
    assert.ok(Math.abs(samePageAfter.y - samePageBefore.y) <= 1, `next step on the same fact-file page moved the viewport: ${JSON.stringify({ manualScroll, before: samePageBefore, after: samePageAfter, delta: samePageAfter.y - samePageBefore.y })}`);

    await select.selectOption(String(page11Start - 1));
    await page.waitForTimeout(100);
    await page.evaluate(() => window.scrollBy({ top: 220, behavior: 'auto' }));
    await page.locator('#gm-next-step').click();
    await page.waitForFunction(expected => window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().evidenceIndex === expected, page11Start);
    const pageTransition = await page.evaluate(() => ({
      top: document.querySelector('#page-11').getBoundingClientRect().top,
      expected: innerWidth <= 1099 ? 150 : 174,
    }));
    assert.ok(Math.abs(pageTransition.top - pageTransition.expected) <= 2, `entering the next fact-file page aligned it at ${pageTransition.top}px instead of ${pageTransition.expected}px`);
    await select.selectOption('0');
    const rewoundProjection = await page.evaluate(() => [...new Set([...document.querySelectorAll('.gm-source-mark[data-unit].is-revealed')].map(node => node.dataset.unit))]);
    assert.deepEqual(rewoundProjection, [inventory.first], 'jumping back to Step 1 must hide later annotations without deleting progress');
    const targetKinds = {};
    for (let sourceIndex = 0; sourceIndex < inventory.sourceSteps.length; sourceIndex += 1) {
      const sourceStep = inventory.sourceSteps[sourceIndex];
      await select.selectOption(String(sourceStep.index));
      const snapshot = await page.evaluate(expectedId => {
        const unit = window.EDMUND_2019_B2_SOURCE_UNITS.units.find(item => item.id === expectedId);
        const fields = Object.fromEntries([...document.querySelectorAll('.gm-unit [data-analysis-field]')].map(node => [
          node.dataset.analysisField,
          node.querySelector('p')?.innerText || '',
        ]));
        const current = document.querySelector('.gm-native-current');
        return {
          id: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().unitId,
          excerpt: document.querySelector('.gm-unit .gm-excerpt')?.innerText || '',
          fields,
          fidelity: document.querySelector('.gm-analysis-fidelity')?.innerText || '',
          expectedPrompts: unit.prompts,
          expectedExcerpt: unit.excerpt,
          isVisual: /^Visual element:/i.test(unit.excerpt),
          target: current ? {
            tag: current.tagName,
            classes: current.className,
            text: current.innerText || current.textContent || '',
            unit: current.dataset.unit || current.dataset.evidenceTarget || '',
            broad: current.matches('.native-document,.paper-page,[id^="page-"]'),
          } : null,
        };
      }, sourceStep.id);
      assert.equal(snapshot.id, sourceStep.id);
      assert.equal(normalize(snapshot.excerpt), normalize(snapshot.expectedExcerpt));
      assert.deepEqual(snapshot.fields, snapshot.expectedPrompts, `${snapshot.id} omitted or rewrote canonical analysis`);
      assert.match(snapshot.fidelity, /完整原稿分析 · 4\/4/);
      assert.ok(snapshot.target, `${snapshot.id} has no native target`);
      assert.equal(snapshot.target.broad, false, `${snapshot.id} fell back to a whole document/page`);
      if (!snapshot.isVisual && snapshot.target.text) {
        const targetText = normalize(snapshot.target.text);
        const excerptVariants = [
          normalize(snapshot.expectedExcerpt),
          normalize(snapshot.expectedExcerpt.replace(/\[([^\]]+)\]/g, '$1')),
          normalize(snapshot.expectedExcerpt.replace(/\[[^\]]+\]/g, ' ')),
        ].filter((value, index, list) => value && list.indexOf(value) === index);
        const matchedExcerpt = excerptVariants.find(excerpt => targetText === excerpt || targetText.includes(excerpt) || excerpt.includes(targetText));
        assert.ok(
          snapshot.target.unit === snapshot.id || matchedExcerpt,
          `${snapshot.id} target does not contain the exact fact line: ${JSON.stringify(snapshot.target)} vs ${JSON.stringify(snapshot.expectedExcerpt)}`,
        );
        assert.ok(
          snapshot.target.unit === snapshot.id || targetText.length <= (matchedExcerpt || excerptVariants[0]).length + 8,
          `${snapshot.id} selected a broader paragraph instead of one fact line: ${JSON.stringify(snapshot.target)} vs ${JSON.stringify(snapshot.expectedExcerpt)}`,
        );
      }
      targetKinds[snapshot.target.classes || snapshot.target.tag] = (targetKinds[snapshot.target.classes || snapshot.target.tag] || 0) + 1;
      if (sourceIndex === 100) await page.screenshot({ path: path.join(qaDir, 'stage4-mid-fact-line.png') });
    }

    for (const review of inventory.reviews) {
      const reviewIndex = inventory.steps.findIndex(step => step.id === review.id);
      await select.selectOption(String(reviewIndex));
      await page.waitForTimeout(100);
      const snapshot = await page.evaluate(() => ({
        id: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().unitId,
        text: document.querySelector('.gm-podcast-review-text')?.innerText || '',
        listenCompleted: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().listenCompleted,
        heardCues: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().heardCues,
        notes: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().notes,
        generatedNotes: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().generatedNotes,
        targetNote: document.querySelector('.gm-native-current')?.dataset.noteCard || document.querySelector('.gm-native-current')?.dataset.curationNote || '',
        targetTop: document.querySelector('.gm-native-current')?.getBoundingClientRect().top ?? null,
      }));
      assert.equal(snapshot.id, review.id);
      assert.equal(snapshot.text, expectedStage3Notes[review.noteId]);
      assert.deepEqual(snapshot.listenCompleted, []);
      assert.deepEqual(snapshot.heardCues, []);
      assert.deepEqual(snapshot.notes, {});
      assert.deepEqual(snapshot.generatedNotes, {});
      assert.equal(snapshot.targetNote, review.noteId, `${review.id} must target its exact Stage 3 note field`);
      assert.ok(Math.abs(snapshot.targetTop - 174) <= 2, `${review.id} note field must be aligned to the fixed desktop reading position: ${snapshot.targetTop}`);
      if (review.noteId === 'brighthouse') await page.screenshot({ path: path.join(qaDir, 'stage4-podcast-brighthouse-reading.png') });
      await page.locator('#gm-next-step').click();
      const after = await page.evaluate(id => ({
        completed: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().evidenceCompleted.includes(id),
        listenCompleted: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().listenCompleted,
        heardCues: window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().heardCues,
      }), review.id);
      assert.equal(after.completed, true, `${review.id} must be a genuine Stage 4 completion step`);
      assert.deepEqual(after.listenCompleted, []);
      assert.deepEqual(after.heardCues, []);
    }

    const migrationFixture = await page.evaluate(() => {
      const currentKey = 'edmund-paper3-2019-b2-curation-v11';
      const legacyKey = 'edmund-paper3-2019-b2-curation-v10';
      const current = JSON.parse(localStorage.getItem(currentKey));
      const slotId = String(current.activeSlot);
      const slot = current.slots[slotId];
      const currentIds = window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.evidenceIds;
      const targetId = currentIds[73];
      current.version = '2019-b2-super-curation-v10';
      slot.version = '2019-b2-super-curation-v10';
      slot.tab = 'evidence';
      slot.unitId = targetId;
      slot.evidenceIndex = currentIds.indexOf(targetId);
      slot.evidenceCompleted = [targetId];
      slot.completedTabs = ['contracts', 'categorize', 'listen', 'evidence', 'writing'];
      localStorage.setItem(legacyKey, JSON.stringify(current));
      localStorage.removeItem(currentKey);
      return { targetId, newIndex: currentIds.indexOf(targetId) };
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-tab="evidence"]');
    const migrated = await page.evaluate(() => window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState());
    assert.equal(migrated.version, '2019-b2-super-curation-v11');
    assert.equal(migrated.unitId, migrationFixture.targetId);
    assert.equal(migrated.evidenceIndex, migrationFixture.newIndex);
    assert.deepEqual(migrated.evidenceCompleted, [migrationFixture.targetId]);
    assert.deepEqual(migrated.completedTabs, ['contracts', 'categorize', 'listen', 'evidence', 'writing'], 'the UX-only v10→v11 migration must preserve completed stages');

    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-tab="evidence"]');
    await page.locator('[data-tab="evidence"]').click();
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const nextDurations = [];
    for (let index = 0; index < inventory.count; index += 1) {
      const started = Date.now();
      await page.locator('#gm-next-step').click();
      if (index < inventory.count - 1) {
        await page.waitForFunction(expected => window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().evidenceIndex === expected, index + 1);
      } else {
        await page.waitForFunction(() => window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState().tab === 'writing');
      }
      if (index < 12) nextDurations.push(Date.now() - started);
    }
    assert.ok(Math.max(...nextDurations) < 500, `Stage 4 Next must not wait on per-step animation/loading: ${JSON.stringify(nextDurations)}`);
    const completedRoute = await page.evaluate(() => {
      const state = window.EDMUND_2019_B2_CURATION_DIAGNOSTICS.getState();
      return {
        tab: state.tab,
        completedTabs: state.completedTabs,
        completedCount: state.evidenceCompleted.length,
        bankCounts: Object.fromEntries([8, 9, 10].map(task => [task, state.bank[task].length])),
        reviews: ['2019-review-podcast-brighthouse', '2019-review-podcast-cinema-home', '2019-review-podcast-film-budget'].map(id => state.evidenceCompleted.includes(id)),
        listenCompleted: state.listenCompleted,
        heardCues: state.heardCues,
      };
    });
    assert.equal(completedRoute.tab, 'writing');
    assert.ok(completedRoute.completedTabs.includes('evidence'));
    assert.equal(completedRoute.completedCount, inventory.count);
    assert.deepEqual(completedRoute.bankCounts, { 8: 18, 9: 19, 10: 26 });
    assert.deepEqual(completedRoute.reviews, [true, true, true]);
    assert.deepEqual(completedRoute.listenCompleted, []);
    assert.deepEqual(completedRoute.heardCues, []);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('[data-tab="evidence"]').click();
    await page.locator('[data-evidence-jump]').selectOption('0');
    assert.equal(await page.locator('.gm-unit [data-analysis-field]').count(), 4);
    await page.screenshot({ path: path.join(qaDir, 'stage4-mobile-fact-line.png') });
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(JSON.stringify({ status: 'PASS', inventory, targetKinds, migrationFixture, migrated: {
      version: migrated.version,
      unitId: migrated.unitId,
      evidenceIndex: migrated.evidenceIndex,
      evidenceCompleted: migrated.evidenceCompleted,
    } }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
