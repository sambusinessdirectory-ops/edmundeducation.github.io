import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH || '/Users/sammak/.npm/_npx/d537ee5ee2a13f03/node_modules/playwright';
const { chromium } = require(playwrightPath);
const base = process.env.STAGE4_BASE_URL || 'http://127.0.0.1:8771/paper3/2015-b2/';
const browser = await chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:1600,height:1000}});
await context.route('**/*.mp3*', route => route.fulfill({status:204, body:''}));
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
await page.goto(`${base}?curation=1&stage=data&stage4-test=${Date.now()}`, {waitUntil:'networkidle'});

const construction = await page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  return {
    present:!!debug,
    diagnostics:debug?.diagnostics || [],
    steps:debug?.steps.length || 0,
    units:debug?.unitSteps.length || 0,
    active:debug?.getState().active || false,
    jumpOptions:document.querySelectorAll('#stage4-step-jump option').length,
    stage5Disabled:document.querySelector('[data-stage="writing"]')?.disabled,
    dockHidden:document.querySelector('.curation-stage4-dock')?.hidden,
    bankHidden:document.querySelector('.curation-stage4-bank')?.hidden,
    highlightApi:!!(window.CSS?.highlights && window.Highlight),
    analysisLines:document.querySelectorAll('#stage4-analysis .stage4-analysis-line').length,
    kinds:Object.fromEntries([...new Set(debug.steps.map(step => step.kind))].map(kind => [kind, debug.steps.filter(step => step.kind === kind).length])),
    sourceSequence:debug.sourceSequence
  };
});
assert.equal(construction.present, true);
assert.deepEqual(construction.diagnostics, []);
assert.equal(construction.steps, 219);
assert.equal(construction.units, 206);
assert.equal(construction.active, true);
assert.equal(construction.jumpOptions, 219);
assert.equal(construction.stage5Disabled, false);
assert.equal(construction.dockHidden, false);
assert.equal(construction.bankHidden, false);
assert.equal(construction.highlightApi, true);
assert.equal(construction.analysisLines, 4);
assert.deepEqual(construction.kinds, {unit:206,'podcast-review':2,'route-visit':5,'route-return':5,'final-audit':1});
assert.deepEqual(construction.sourceSequence, ['ultimatum-information','bubblegum-myface','anca-email','hket-article','equipment-email','skype-chat','gossip-week','uk-news-transcript','data-file-footer']);

const approvedRoute = await page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const reviews = debug.steps.filter(step => step.kind === 'podcast-review').map(step => ({id:step.id,index:step.index + 1,fieldId:step.fieldId,runtimeFieldId:step.runtimeFieldId}));
  const visits = debug.steps.filter(step => step.kind === 'route-visit').map(step => {
    const origin = debug.steps.find(item => item.id === step.routeFrom);
    const destination = step.route.destinationEvidence
      ? debug.unitSteps.find(item => item.id === step.route.destinationEvidence)
      : debug.unitSteps.find(item => item.sourceId === step.route.to);
    return {origin:origin.id,originIndex:origin.index,destinationIndex:destination.index};
  });
  return {reviews,visits,invalidOldRoutes:debug.steps.filter(step => /is-he-really-so-violent--route|according-to-ruari-king--route/.test(step.id)).length};
});
assert.deepEqual(approvedRoute.reviews, [
  {id:'2015-stage4-review-podcast-merchandise',index:50,fieldId:'3-4',runtimeFieldId:'merchandise'},
  {id:'2015-stage4-review-podcast-video',index:152,fieldId:'3-2',runtimeFieldId:'video'}
]);
assert.equal(approvedRoute.visits.length, 5);
assert.equal(approvedRoute.visits.every(route => route.destinationIndex < route.originIndex), true);
assert.equal(approvedRoute.invalidOldRoutes, 0);

const progression = await page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  debug.go(35);
  const forward = [...Array(6)].map((_, index) => CSS.highlights.get(`stage4-type-${index + 1}`)?.size || 0);
  debug.go(8);
  const backward = [...Array(6)].map((_, index) => CSS.highlights.get(`stage4-type-${index + 1}`)?.size || 0);
  return {forward, backward, forwardTotal:forward.reduce((a,b) => a + b, 0), backwardTotal:backward.reduce((a,b) => a + b, 0)};
});
assert.ok(progression.forwardTotal > progression.backwardTotal);

const visual = await page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const step = debug.unitSteps.find(item => item.id === '2015-data-bubblegum-myface-clothes-vote-counts-234-and-3');
  debug.select(step.id);
  const target = document.querySelector(step.targetSelector);
  return {current:target.classList.contains('curation-stage4-current'), type:target.dataset.stage4Type, text:target.textContent.trim()};
});
assert.equal(visual.current, true);
assert.equal(visual.type, '4');
assert.match(visual.text, /234/);

const revision = await page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const step = debug.unitSteps.find(item => item.classificationRevision);
  debug.select(step.id);
  return [...document.querySelectorAll('#page-8 .curation-stage4-source-stamps .curation-category-stamp')].map(item => item.textContent);
});
assert.deepEqual(revision, ['B','C']);

const route = await page.evaluate(async () => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const step = debug.unitSteps.find(item => item.routeTo);
  debug.select(step.id);
  document.querySelector('#stage4-next').click();
  await new Promise(resolve => setTimeout(resolve, 30));
  const visit = debug.getState().stepId;
  document.querySelector('#stage4-next').click();
  await new Promise(resolve => setTimeout(resolve, 30));
  return {visit, returned:debug.getState().stepId};
});
assert.match(route.visit, /--route-visit$/);
assert.match(route.returned, /--route-return$/);

const bank = await page.evaluate(async () => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const step = debug.unitSteps.find(item => item.addToBank);
  debug.select(step.id);
  document.querySelector('#stage4-next').click();
  await new Promise(resolve => setTimeout(resolve, 800));
  const stored = debug.getState().evidence[step.tasks[0]].includes(step.id);
  const visibleForward = document.querySelectorAll(`.curation-bank-${step.tasks[0]} li`).length;
  debug.go(0);
  const hiddenBackward = document.querySelectorAll(`.curation-bank-${step.tasks[0]} li`).length;
  debug.select(step.id);
  const visibleAgain = document.querySelectorAll(`.curation-bank-${step.tasks[0]} li`).length;
  debug.go(Math.min(210, debug.steps.length - 2));
  document.querySelector(`.curation-bank-${step.tasks[0]} li button`).click();
  const revisit = debug.getState().stepId === step.id;
  const returnControl = !!document.querySelector('.stage4-bank-return');
  document.querySelector('.stage4-bank-return')?.click();
  const returned = debug.getState().index === Math.min(210, debug.steps.length - 2);
  return {stored, visibleForward, hiddenBackward, visibleAgain, revisit, returnControl, returned};
});
assert.equal(bank.stored, true);
assert.ok(bank.visibleForward > 0);
assert.equal(bank.hiddenBackward, 0);
assert.ok(bank.visibleAgain > 0);
assert.equal(bank.revisit, true);
assert.equal(bank.returnControl, true);
assert.equal(bank.returned, true);

await page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const data = window.EDMUND_2015_B2_STAGE4;
  const state = debug.getState();
  localStorage.setItem(data.storageKey, JSON.stringify({...state, version:data.version, stepId:debug.steps.at(-1).id, completed:debug.steps.slice(0,-1).map(step => step.id), complete:false, open:true}));
});
await page.reload({waitUntil:'networkidle'});
const completion = await page.evaluate(async () => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  document.querySelector('#stage4-next').click();
  await new Promise(resolve => setTimeout(resolve, 30));
  return {
    complete:debug.getState().complete,
    stage5Disabled:document.querySelector('[data-stage="writing"]').disabled,
    stage4Done:document.querySelector('[data-stage="data"]').classList.contains('done')
  };
});
assert.deepEqual(completion, {complete:true, stage5Disabled:false, stage4Done:true});
assert.deepEqual(errors, []);

console.log(JSON.stringify({construction, approvedRoute, progression, visual, revision, route, bank, completion, errors}, null, 2));
await browser.close();
