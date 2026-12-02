import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.HOME, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')); }

const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8768';
const browserName = process.env.CURATION_BROWSER || 'chromium';
const oracle = JSON.parse(fs.readFileSync(new URL('./2020-b2-stage4-route-oracle.json', import.meta.url), 'utf8'));
assert.ok(['chromium','firefox'].includes(browserName));
const browser = await playwright[browserName].launch({headless:true});
const context = await browser.newContext({viewport:{width:1680,height:1050}, reducedMotion:'reduce'});
const page = await context.newPage();
const errors = [];
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
page.on('pageerror', error => errors.push(error.stack || error.message));

try {
  await page.goto(`${baseUrl}/paper3/2020-b2/?curation=1&preview=stage4`, {waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().active === true);
  await page.evaluate(() => {
    const base = window.EDMUND_2020_B2_CURATION_DEBUG;
    base.goStage('podcast');
    const seek = document.querySelector('.curation-player-seek');
    seek.value = seek.max;
    seek.dispatchEvent(new Event('input', {bubbles:true}));
    window.EDMUND_2020_B2_STAGE4_DEBUG.enter();
  });

  const initial = await page.evaluate(() => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    return {
      records:debug.records.length, steps:debug.steps.length, sources:debug.sources.length, targetAudit:debug.targetAudit,
      routes:debug.routes.length, state:debug.getState(), performance:debug.getPerformance(),
      stage5Disabled:document.querySelector('[data-stage="writing"]').disabled,
      stage4Active:document.body.classList.contains('curation-stage4-active'),
      bankVisible:!document.querySelector('.curation-stage4-bank').hidden,
      controlsAboveContent:document.querySelector('.curation-actions').getBoundingClientRect().bottom <= document.querySelector('.curation-content').getBoundingClientRect().top
    };
  });
  assert.equal(initial.records, 214);
  assert.equal(initial.steps, oracle.totalSteps);
  assert.equal(initial.sources, 8);
  assert.deepEqual(initial.targetAudit, []);
  assert.equal(initial.routes, 7);
  assert.equal(initial.stage5Disabled, false);
  assert.equal(initial.stage4Active, true);
  assert.equal(initial.bankVisible, true);
  assert.equal(initial.controlsAboveContent, true, 'Previous/Help/Next controls must remain at the top of the teaching dock');
  assert.equal(initial.performance.targetCount, oracle.totalSteps);
  assert.equal(initial.performance.rejectionMarkupCount, 27, 'all exact textual Type 6 ranges must have a browser-independent inline target');
  assert.ok(initial.performance.initMs < 1500, `target resolution took ${initial.performance.initMs}ms`);
  const semantics = await page.evaluate(() => ({
    types:[...new Set(window.EDMUND_2020_B2_STAGE4_DEBUG.records.map(record => record.type))].sort(),
    minuteTasks:[...new Set(window.EDMUND_2020_B2_STAGE4_DEBUG.records.filter(record => record.sourceKey === 'minutes' && record.task).map(record => record.task))].sort(),
    visual:window.EDMUND_2020_B2_STAGE4_DEBUG.records.filter(record => record.visual).length,
    type6:window.EDMUND_2020_B2_STAGE4_DEBUG.records.filter(record => record.type === 6).length,
    bank:window.EDMUND_2020_B2_STAGE4_DEBUG.records.filter(record => record.bankEligible).length,
    bankByTask:Object.fromEntries(['A','B','C'].map(task => [task, window.EDMUND_2020_B2_STAGE4_DEBUG.records.filter(record => record.bankEligible && record.task === task).length])),
    sourceMetadataComplete:window.EDMUND_2020_B2_STAGE4_DEBUG.sources.every(source => ['key','documentType','writer','audience','dateTime','provisionalTasks','revisedTasks','references','chronology','obsoleteOrCorrected','rootSelector','translationSelector'].every(key => source[key]?.length)),
    recordSchemaComplete:window.EDMUND_2020_B2_STAGE4_DEBUG.records.every(record => ['order','section','target','title','explanation','help','evidence','addToBank','sourceStamp','routeTo','returnTo','classificationRevision','prerequisite'].every(key => Object.hasOwn(record,key))),
    routesInPaperData:window.EDMUND_2020_B2_STAGE4.routes?.length,
    classificationRevisions:window.EDMUND_2020_B2_STAGE4_DEBUG.sources.filter(source => source.provisionalTasks.join('|') !== source.revisedTasks.join('|')).length
    ,stepKinds:Object.fromEntries(['source','podcast-review','route','route-return','audit'].map(kind => [kind,window.EDMUND_2020_B2_STAGE4_DEBUG.steps.filter(step => step.kind === kind).length]))
    ,reviewIds:window.EDMUND_2020_B2_STAGE4_DEBUG.podcastReviews.map(step => step.id)
  }));
  assert.deepEqual(semantics.types, [1,2,3,4,5,6]);
  assert.deepEqual(semantics.minuteTasks, ['A','B','C']);
  assert.equal(semantics.visual, 7);
  assert.equal(semantics.type6, 27, 'the fact-line ledger requires exactly 27 Stage 4 Type 6 rejection units');
  assert.equal(semantics.bank, 61);
  assert.deepEqual(semantics.bankByTask, {A:14,B:25,C:22});
  assert.equal(semantics.sourceMetadataComplete, true);
  assert.equal(semantics.recordSchemaComplete, true);
  assert.equal(semantics.routesInPaperData, 7);
  assert.equal(semantics.classificationRevisions, 0, 'the authoritative source audit contains no justified Part 2 document reclassification');
  assert.deepEqual(semantics.stepKinds, {source:214,'podcast-review':7,route:7,'route-return':7,audit:1});
  assert.deepEqual(semantics.reviewIds, oracle.podcastReviews.map(item => item.id));
  const routeSequence = await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.routes.map(route => {
    const steps = window.EDMUND_2020_B2_STAGE4_DEBUG.steps;
    return {...route, routeIndex:steps.findIndex(step => step.id === route.routeStepId), returnIndex:steps.findIndex(step => step.id === route.returnStepId), originIndex:steps.findIndex(step => step.id === route.fromId)};
  }));
  assert.deepEqual(routeSequence.map(route => ({id:route.id,routeStepId:route.routeStepId,returnStepId:route.returnStepId,fromId:route.fromId,toId:route.toId})), oracle.routes);
  for (const route of routeSequence) {
    assert.equal(route.routeIndex, route.originIndex + 1, `${route.id} route step must immediately follow its origin`);
    assert.equal(route.returnIndex, route.routeIndex + 1, `${route.id} return step must immediately follow its route step`);
  }

  const sequence = await page.evaluate(() => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    debug.reset();
    const forward = [];
    for (let index = 0; index < debug.steps.length; index += 1) {
      forward.push(debug.getState().stepId);
      debug.next();
    }
    const completed = debug.getState().complete;
    const reverse = [];
    for (let index = debug.steps.length - 1; index >= 0; index -= 1) {
      reverse.push(debug.getState().stepId);
      if (index > 0) debug.prev();
    }
    return {forward, reverse, completed, final:debug.getState()};
  });
  assert.deepEqual(sequence.forward, await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.steps.map(step => step.id)));
  assert.deepEqual(sequence.reverse, [...sequence.forward].reverse());
  assert.equal(sequence.completed, true);
  assert.equal(sequence.final.stepId, sequence.forward[0]);
  assert.equal(sequence.final.completedIds.length, oracle.totalSteps, 'historical stable completions survive backward review');
  assert.equal(sequence.final.visibleCompletedIds.length, 0, 'backward review projects only steps passed with Next');
  const rewoundNavigation = await page.evaluate(() => ({
    steps:[...document.querySelectorAll('#curation-step-jump option')].map(option => option.value),
    bookmarks:[...document.querySelectorAll('#curation-bookmark-jump option')].map(option => option.value).filter(Boolean)
  }));
  assert.deepEqual(rewoundNavigation.steps, sequence.forward, 'rewind must keep every Stage 4 step directly accessible');
  assert.deepEqual(rewoundNavigation.bookmarks, [], 'rewind must remove later bookmarks from the learner picker');

  await page.keyboard.press('ArrowRight');
  let keyboardStep = await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.getState().position);
  assert.equal(keyboardStep, 1);
  await page.keyboard.press('ArrowLeft');
  keyboardStep = await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.getState().position);
  assert.equal(keyboardStep, 0);

  const firstBank = await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.records.find(record => record.bankEligible));
  await page.evaluate(id => window.EDMUND_2020_B2_STAGE4_DEBUG.goById(id), firstBank.id);
  let bank = await page.evaluate(() => ({ids:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().visibleBankIds, rows:document.querySelectorAll('.curation-stage4-bank li').length}));
  assert.ok(!bank.ids.includes(firstBank.id), 'current evidence is previewed but not committed before Next');
  await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.next());
  bank = await page.evaluate(() => ({ids:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().visibleBankIds, rows:document.querySelectorAll('.curation-stage4-bank li').length}));
  assert.ok(bank.ids.includes(firstBank.id));
  assert.equal(bank.rows, bank.ids.length);
  await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.prev());
  bank = await page.evaluate(() => ({ids:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().visibleBankIds, rows:document.querySelectorAll('.curation-stage4-bank li').length}));
  assert.ok(!bank.ids.includes(firstBank.id), 'reverse navigation must remove later evidence');
  assert.equal(bank.rows, bank.ids.length);

  const rejected = await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.records.find(record => record.type === 6 && !record.visual));
  await page.evaluate(id => window.EDMUND_2020_B2_STAGE4_DEBUG.goById(id), rejected.id);
  const rejectedAudit = await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.getCurrentHighlightAudit());
  assert.equal(rejectedAudit.type, 6);
  assert.ok(rejectedAudit.activeRangeCount > 0);
  assert.equal(rejectedAudit.activeRangesInRejected, true);

  const routeAudit = await page.evaluate(() => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    return debug.routes.map(item => {
      debug.goById(item.fromId);
      debug.beginRoute(item.id);
      const visible = !document.querySelector('.curation-stage4-route-callout').hidden;
      const detour = debug.getState().detour;
      debug.returnRoute();
      return {
        id:item.id, visible, detour, log:debug.transactions.slice(-2).map(entry => entry.type),
        arrowHidden:document.querySelector('#curation-stage4-route-arrow').hasAttribute('hidden'),
        remainingTargets:document.querySelectorAll('.curation-stage4-route-target').length
      };
    });
  });
  assert.equal(routeAudit.length, 7);
  for (const item of routeAudit) {
    assert.equal(item.visible, true, `${item.id} did not expose its destination`);
    assert.equal(item.detour.kind, 'source');
    assert.deepEqual(item.log, ['route-visit','route-return']);
    assert.equal(item.arrowHidden, true);
    assert.equal(item.remainingTargets, 0);
  }

  await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.goById(window.EDMUND_2020_B2_STAGE4_DEBUG.steps.at(-1).id));
  await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.next());
  const complete = await page.evaluate(() => ({
    state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState(),
    stage5Disabled:document.querySelector('[data-stage="writing"]').disabled,
    bankRows:document.querySelectorAll('.curation-stage4-bank li').length
  }));
  assert.equal(complete.state.complete, true);
  assert.equal(complete.state.completedIds.length, oracle.totalSteps);
  assert.equal(complete.state.bankIds.length, oracle.completedBank.total);
  assert.equal(complete.bankRows, oracle.completedBank.total);
  assert.equal(complete.stage5Disabled, false);

  const rejectedStyle = await page.evaluate(() => {
    const highlight = CSS.highlights?.get?.('stage4-rejected');
    const inline = [...document.querySelectorAll('.curation-stage4-rejection')];
    const revealed = inline.filter(node => node.classList.contains('is-revealed'));
    const nasa = inline.find(node => node.textContent.trim() === 'on the NASA webpage');
    const style = nasa ? getComputedStyle(nasa) : null;
    const highlightStyle = CSS.highlights ? getComputedStyle(document.documentElement, '::highlight(stage4-rejected)') : null;
    return {
      customHighlightSupported:Boolean(CSS.highlights && typeof Highlight === 'function'),
      ranges:highlight?.size ?? 0,
      inline:inline.length,
      revealed:revealed.length,
      uniqueIds:new Set(inline.map(node => node.dataset.stage4RejectionId)).size,
      nasaText:nasa?.textContent.trim() || '',
      nasaRole:nasa?.getAttribute('role') || '',
      line:style?.textDecorationLine || '',
      color:style?.textDecorationColor || '',
      thickness:style?.textDecorationThickness || '',
      background:style?.backgroundColor || '',
      highlightLine:highlightStyle?.textDecorationLine || ''
    };
  });
  if (rejectedStyle.customHighlightSupported) {
    assert.equal(rejectedStyle.ranges, 27, 'all 27 Type 6 exact ranges must also be registered in the Custom Highlight enhancement');
    assert.match(rejectedStyle.highlightLine, /line-through/);
  }
  assert.equal(rejectedStyle.inline, 27, 'all 27 exact Type 6 text ranges must exist as ordinary DOM strike targets');
  assert.equal(rejectedStyle.revealed, 27, 'all 27 exact Type 6 text ranges must be visibly struck after full traversal');
  assert.equal(rejectedStyle.uniqueIds, 24, 'the 27 text ranges belong to the 24 text-based Type 6 records');
  assert.equal(rejectedStyle.nasaText, 'on the NASA webpage');
  assert.equal(rejectedStyle.nasaRole, 'deletion');
  assert.match(rejectedStyle.line, /line-through/, 'Type 6 text must render with a visible line-through');
  assert.equal(rejectedStyle.color, 'rgb(199, 34, 44)', 'Type 6 line-through must use the red rejection ink');
  assert.equal(rejectedStyle.thickness, '3px');
  assert.equal(rejectedStyle.background, 'rgb(248, 215, 218)', 'Type 6 text must retain its pale-red rejection wash');

  await page.click('[data-bank-filter="B"]');
  const filtered = await page.evaluate(() => ({
    filter:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().bankFilter,
    pressed:document.querySelector('[data-bank-filter="B"]').getAttribute('aria-pressed'),
    visible:[...document.querySelectorAll('.curation-stage4-bank section')].filter(section => !section.hidden).map(section => section.dataset.task)
  }));
  assert.deepEqual(filtered, {filter:'B',pressed:'true',visible:['B']});

  const revisitId = complete.state.bankIds[0];
  const revisit = await page.evaluate(id => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    debug.beginBankRevisit(id);
    return {
      detour:debug.getState().detour,
      callout:document.querySelector('.curation-stage4-route-callout').textContent,
      targetCount:document.querySelectorAll('.curation-stage4-route-target').length,
      log:debug.transactions.at(-1)?.type
    };
  }, revisitId);
  assert.equal(revisit.detour.kind, 'bank');
  assert.match(revisit.callout, /證據庫重訪/);
  assert.ok(revisit.targetCount > 0);
  assert.equal(revisit.log, 'bank-revisit');

  const storageSeed = await page.evaluate(() => {
    const base = window.EDMUND_2020_B2_CURATION_DEBUG;
    const baseState = base.getState();
    return {
      baseKey:'edmund-paper3-2020-b2-curation-v1',
      baseValue:JSON.stringify({schema:6, version:base.version, state:{
        ...baseState, open:true, stageComplete:true, completedIds:base.steps.map(step => step.id), currentStage:'podcast',
        stage2Complete:true, categoryCompletedIds:base.categories.map(step => step.id),
        stage3Complete:true, podcastCompletedIds:base.podcastSteps.map(step => step.id)
      }}),
      stage4Key:window.EDMUND_2020_B2_STAGE4.storageKey,
      stage4Value:JSON.stringify({schema:2, version:window.EDMUND_2020_B2_STAGE4.version, state:{...window.EDMUND_2020_B2_STAGE4_DEBUG.getState(), active:true}})
    };
  });
  // The preview page persists its untouched Stage 1–3 state during pagehide.
  // Seed the genuine completed state at the start of the next document so the
  // pagehide write cannot overwrite the restoration fixture.
  await page.addInitScript(seed => {
    localStorage.setItem(seed.baseKey, seed.baseValue);
    localStorage.setItem(seed.stage4Key, seed.stage4Value);
  }, storageSeed);
  await page.goto(`${baseUrl}/paper3/2020-b2/?curation=1`, {waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().active === true);
  await page.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().detour?.kind === 'bank' && !document.querySelector('.curation-stage4-route-callout').hidden);
  const restored = await page.evaluate(() => ({
    state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState(),
    stage5Disabled:document.querySelector('[data-stage="writing"]').disabled,
    targetAudit:window.EDMUND_2020_B2_STAGE4_DEBUG.targetAudit,
    detourVisible:!document.querySelector('.curation-stage4-route-callout').hidden,
    detourText:document.querySelector('.curation-stage4-route-callout').textContent,
    visibleBankSections:[...document.querySelectorAll('.curation-stage4-bank section')].filter(section => !section.hidden).map(section => section.dataset.task)
  }));
  assert.equal(restored.state.complete, true);
  assert.equal(restored.state.completedIds.length, oracle.totalSteps);
  assert.equal(restored.stage5Disabled, false);
  assert.deepEqual(restored.targetAudit, []);
  assert.equal(restored.state.detour.kind, 'bank');
  assert.equal(restored.detourVisible, true);
  assert.match(restored.detourText, /證據庫重訪/);
  assert.deepEqual(restored.visibleBankSections, ['B']);
  await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.returnRoute());
  const returned = await page.evaluate(() => ({state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState(), hidden:document.querySelector('.curation-stage4-route-callout').hidden, arrowHidden:document.querySelector('#curation-stage4-route-arrow').hasAttribute('hidden'), targets:document.querySelectorAll('.curation-stage4-route-target').length, log:window.EDMUND_2020_B2_STAGE4_DEBUG.transactions.at(-1)?.type}));
  assert.equal(returned.state.detour, null);
  assert.equal(returned.hidden, true);
  assert.equal(returned.arrowHidden, true);
  assert.equal(returned.targets, 0);
  assert.equal(returned.log, 'bank-return');

  await page.evaluate(() => {
    const debug=window.EDMUND_2020_B2_STAGE4_DEBUG;
    debug.goById(debug.records.find(record=>record.type!==6&&!record.visual).id);
    debug.setSpotlight(false);
  });
  await page.waitForTimeout(50);
  let spotlight = await page.evaluate(() => ({
    enabled:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().spotlight,
    visibleMasks:[...document.querySelectorAll('.curation-mask')].filter(mask => !mask.hidden).length,
    highlight:window.EDMUND_2020_B2_STAGE4_DEBUG.getCurrentHighlightAudit().activeRangeCount
  }));
  assert.equal(spotlight.enabled, false);
  assert.equal(spotlight.visibleMasks, 0);
  assert.ok(spotlight.highlight > 0 || await page.evaluate(() => document.querySelectorAll('.curation-stage4-current').length > 0));
  await page.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.setSpotlight(true));
  await page.waitForTimeout(50);
  spotlight = await page.evaluate(() => ({enabled:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().spotlight, visibleMasks:[...document.querySelectorAll('.curation-mask')].filter(mask => !mask.hidden).length}));
  assert.equal(spotlight.enabled, true);
  assert.ok(spotlight.visibleMasks > 0);

  const translationToggle = await page.evaluate(() => {
    const toggle = document.querySelector('#toggle-zh');
    const before = toggle.checked;
    toggle.click();
    const after = toggle.checked;
    toggle.click();
    return {before, after, restored:toggle.checked};
  });
  assert.deepEqual(translationToggle, {before:true,after:false,restored:true});

  const freshContext = await browser.newContext({viewport:{width:1680,height:1050}, reducedMotion:'reduce'});
  const freshPage = await freshContext.newPage();
  freshPage.on('console', message => { if (message.type() === 'error') errors.push(`fresh: ${message.text()}`); });
  freshPage.on('pageerror', error => errors.push(`fresh: ${error.stack || error.message}`));
  await freshPage.addInitScript(seed => localStorage.setItem(seed.baseKey, seed.baseValue), {baseKey:storageSeed.baseKey, baseValue:storageSeed.baseValue});
  await freshPage.goto(`${baseUrl}/paper3/2020-b2/?curation=1`, {waitUntil:'networkidle'});
  await freshPage.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG && document.querySelector('[data-stage="data"]').disabled === false);
  await freshPage.click('[data-stage="data"]');
  await freshPage.waitForFunction(() => document.body.classList.contains('curation-stage4-active'));
  let fresh = await freshPage.evaluate(() => ({state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState(), bankRows:document.querySelectorAll('.curation-stage4-bank li').length, stage5Disabled:document.querySelector('[data-stage="writing"]').disabled}));
  assert.equal(fresh.state.position, 0);
  assert.equal(fresh.state.complete, false);
  assert.equal(fresh.state.completedIds.length, 0);
  assert.equal(fresh.bankRows, 0);
  assert.equal(fresh.stage5Disabled, false);
  let freshNavigation = await freshPage.evaluate(() => ({
    steps:[...document.querySelectorAll('#curation-step-jump option')].map(option => option.value),
    current:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().stepId
  }));
  assert.deepEqual(freshNavigation.steps, await freshPage.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.steps.map(step => step.id)), 'fresh Stage 4 must list every step');

  const futureJump = await freshPage.evaluate(() => {
    const select = document.querySelector('#curation-step-jump');
    const before = window.EDMUND_2020_B2_STAGE4_DEBUG.getState().stepId;
    const target = window.EDMUND_2020_B2_STAGE4_DEBUG.steps[20].id;
    select.value = target;
    select.dispatchEvent(new Event('change', {bubbles:true}));
    return {before, target, after:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().stepId, completed:window.EDMUND_2020_B2_STAGE4_DEBUG.getState().completedIds.length};
  });
  assert.equal(futureJump.after, futureJump.target, 'learner picker must accept a direct future stable ID');
  assert.equal(futureJump.completed, 0, 'direct future access must not fabricate completion');
  await freshPage.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.reset());

  await freshPage.click('#curation-next');
  freshNavigation = await freshPage.evaluate(() => ({
    steps:[...document.querySelectorAll('#curation-step-jump option')].map(option => option.value),
    state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState()
  }));
  assert.equal(freshNavigation.steps.length, oracle.totalSteps);
  assert.equal(freshNavigation.state.completedIds.length, 1);
  assert.equal(freshNavigation.state.visitedIds.length, 2);
  assert.equal(freshNavigation.state.reachedEvidenceIds.length, 2);
  assert.ok(Object.keys(freshNavigation.state.sourceStamps).length > 0);

  await freshPage.reload({waitUntil:'networkidle'});
  await freshPage.waitForFunction(() => document.body.classList.contains('curation-stage4-active'));
  fresh = await freshPage.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.getState());
  assert.equal(fresh.position, 1);
  assert.equal(fresh.completedIds.length, 1);
  assert.equal(fresh.visitedIds.length, 2);
  assert.equal(fresh.reachedEvidenceIds.length, 2);
  assert.ok(Object.keys(fresh.sourceStamps).length > 0);

  await freshPage.evaluate(() => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    const route = debug.routes[0];
    debug.goById(route.fromId);
    debug.beginRoute(route.id);
  });
  await freshPage.reload({waitUntil:'networkidle'});
  await freshPage.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().detour?.kind === 'source' && !document.querySelector('.curation-stage4-route-callout').hidden);
  let sourceDetour = await freshPage.evaluate(() => ({state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState(), text:document.querySelector('.curation-stage4-route-callout').textContent}));
  assert.equal(sourceDetour.state.detour.kind, 'source');
  assert.match(sourceDetour.text, /來源到訪/);
  await freshPage.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.returnRoute());

  const middleId = await freshPage.evaluate(() => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    const record = debug.steps[Math.floor(debug.steps.length / 2)];
    debug.goById(record.id);
    return record.id;
  });
  await freshPage.reload({waitUntil:'networkidle'});
  await freshPage.waitForFunction(id => document.body.classList.contains('curation-stage4-active') && window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().stepId === id, middleId);
  const middle = await freshPage.evaluate(() => window.EDMUND_2020_B2_STAGE4_DEBUG.getState());
  assert.equal(middle.stepId, middleId);
  assert.equal(middle.completedIds.length, Math.floor(oracle.totalSteps / 2));
  assert.equal(middle.complete, false);
  await freshContext.close();

  const legacyFixture = await page.evaluate(() => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    const record = debug.records[73];
    const bookmark = debug.records[2].id;
    return {
      key:debug.storageKey,
      value:JSON.stringify({schema:1, version:debug.version, state:{
        currentId:record.id, complete:false, active:true, spotlight:false,
        bookmarks:[bookmark], helpDrafts:{[record.id]:'migration draft'}, bankFilter:'C'
      }}),
      expected:{id:record.id, position:debug.steps.find(step => step.id === record.id).index, bookmark,
        completed:debug.records.slice(0, record.index).length,
        visited:debug.records.slice(0, record.index + 1).length,
        bank:debug.records.slice(0, record.index).filter(item => item.bankEligible).length}
    };
  });
  const migrationContext = await browser.newContext({viewport:{width:1680,height:1050}, reducedMotion:'reduce'});
  const migrationPage = await migrationContext.newPage();
  migrationPage.on('console', message => { if (message.type() === 'error') errors.push(`migration: ${message.text()}`); });
  migrationPage.on('pageerror', error => errors.push(`migration: ${error.stack || error.message}`));
  await migrationPage.addInitScript(seed => {
    localStorage.setItem(seed.baseKey, seed.baseValue);
    localStorage.setItem(seed.legacy.key, seed.legacy.value);
  }, {baseKey:storageSeed.baseKey, baseValue:storageSeed.baseValue, legacy:legacyFixture});
  await migrationPage.goto(`${baseUrl}/paper3/2020-b2/?curation=1`, {waitUntil:'networkidle'});
  await migrationPage.waitForFunction(id => document.body.classList.contains('curation-stage4-active') && window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().stepId === id, legacyFixture.expected.id);
  const migrated = await migrationPage.evaluate(key => ({
    state:window.EDMUND_2020_B2_STAGE4_DEBUG.getState(),
    stored:JSON.parse(localStorage.getItem(key)),
    stepOptions:document.querySelectorAll('#curation-step-jump option').length
  }), legacyFixture.key);
  assert.equal(migrated.state.position, legacyFixture.expected.position);
  assert.equal(migrated.state.completedIds.length, legacyFixture.expected.completed);
  assert.equal(migrated.state.visitedIds.length, legacyFixture.expected.visited);
  assert.equal(migrated.state.reachedEvidenceIds.length, legacyFixture.expected.visited);
  assert.equal(migrated.state.bankIds.length, legacyFixture.expected.bank);
  assert.ok(migrated.state.visibleBankIds.length <= legacyFixture.expected.bank);
  assert.equal(migrated.stepOptions, oracle.totalSteps);
  assert.deepEqual(migrated.state.bookmarks, [legacyFixture.expected.bookmark]);
  assert.equal(migrated.state.helpDrafts[legacyFixture.expected.id], 'migration draft');
  assert.equal(migrated.state.spotlight, false);
  assert.equal(migrated.state.bankFilter, 'C');
  assert.ok(Object.keys(migrated.state.sourceStamps).length > 0);
  assert.equal(migrated.stored.schema, 3, 'schema-1 progress must be rewritten in the explicit stable-ID sequence schema');
  await migrationContext.close();

  const unreachedContext = await browser.newContext({viewport:{width:1680,height:1050}, reducedMotion:'reduce'});
  const unreachedPage = await unreachedContext.newPage();
  unreachedPage.on('console', message => { if (message.type() === 'error') errors.push(`unreached: ${message.text()}`); });
  unreachedPage.on('pageerror', error => errors.push(`unreached: ${error.stack || error.message}`));
  await unreachedPage.goto(`${baseUrl}/paper3/2020-b2/?curation=1&preview=stage4`, {waitUntil:'networkidle'});
  await unreachedPage.waitForFunction(() => window.EDMUND_2020_B2_STAGE4_DEBUG?.getState().active === true);
  const unreached = await unreachedPage.evaluate(reviewId => {
    const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
    debug.goById(reviewId);
    const before = {
      text:document.querySelector('#curation-explanation').textContent,
      quote:document.querySelector('#curation-quote').textContent,
      translation:document.querySelector('#curation-translation').textContent,
      bankIds:debug.getState().bankIds.slice(),
      completed:debug.getState().completedIds.includes(reviewId),
      allStagesUnlocked:[...document.querySelectorAll('.curation-stage-item')].every(item => item.disabled === false)
    };
    debug.next();
    return {...before, afterStep:debug.getState().stepId, afterCompleted:debug.getState().completedIds.includes(reviewId), afterBank:debug.getState().bankIds.includes(reviewId)};
  }, oracle.podcastReviews[0].id);
  assert.match(unreached.text, /尚未在 Stage 3 取得此筆記/);
  assert.match(unreached.quote, /尚未在 Stage 3 到達/);
  assert.equal(unreached.translation, '');
  assert.equal(unreached.completed, false);
  assert.equal(unreached.afterCompleted, false, 'an unheard Podcast cue must not be fabricated as completed');
  assert.equal(unreached.afterBank, false, 'an unheard Podcast cue must not enter the evidence bank');
  assert.notEqual(unreached.afterStep, oracle.podcastReviews[0].id, 'missing Podcast evidence must not hard-lock navigation');
  assert.equal(unreached.allStagesUnlocked, true);
  await unreachedContext.close();

  if (process.env.CURATION_SCREENSHOT) {
    await page.setViewportSize({width:1680,height:1050});
    await page.evaluate(() => {
      const debug = window.EDMUND_2020_B2_STAGE4_DEBUG;
      const nasa = debug.records.find(record => record.id === 'p4-feedback-on-the-nasa-webpage-6999e89');
      debug.goById(nasa.id);
      debug.setSpotlight(false);
    });
    await page.waitForTimeout(750);
    await page.locator('.curation-stage4-rejection[data-stage4-rejection-id="p4-feedback-on-the-nasa-webpage-6999e89"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    await page.screenshot({path:process.env.CURATION_SCREENSHOT, fullPage:false});
  }

  await page.setViewportSize({width:420,height:860});
  const mobile = await page.evaluate(() => {
    const dock = document.querySelector('.curation-dock').getBoundingClientRect();
    const bank = document.querySelector('.curation-stage4-bank').getBoundingClientRect();
    return {dock:{left:dock.left,right:dock.right,bottom:dock.bottom},bank:{left:bank.left,right:bank.right,bottom:bank.bottom},width:innerWidth};
  });
  assert.ok(mobile.dock.left >= 0 && mobile.dock.right <= mobile.width + 1);
  assert.ok(mobile.bank.left >= 0 && mobile.bank.right <= mobile.width + 1);
  assert.deepEqual(errors, []);
  console.log(`${browserName}: 2020 B2 Stage 4 passed — 214 immutable source records inside 236 sequenced steps, all 27 Type 6 ranges visibly red-struck, 68 bank entries, Podcast review truthfulness, reversible routes, persistence, mobile bounds and open Stage 5 access.`);
} finally {
  await browser.close();
}
