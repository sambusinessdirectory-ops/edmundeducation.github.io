import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH || '/Users/sammak/.npm/_npx/d537ee5ee2a13f03/node_modules/playwright';
const { chromium } = require(playwrightPath);
const base = process.env.STAGE4_BASE_URL || 'http://127.0.0.1:8771/paper3/2015-b2/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'tmp/stage4-screenshots');
fs.mkdirSync(output, {recursive:true});

const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1600,height:1000}, deviceScaleFactor:1});
await page.emulateMedia({reducedMotion:'reduce'});
await page.goto(`${base}?curation=1&stage=data&capture=seed`, {waitUntil:'networkidle'});
const shellSeed = await page.evaluate(() => {
  const lesson = window.EDMUND_2015_B2_CURATION;
  const category = window.EDMUND_2015_B2_CATEGORIZATION;
  localStorage.setItem(lesson.storageKey, JSON.stringify({schema:3, version:lesson.version, state:{
    activeStage:'data', open:true,
    currentStepId:lesson.steps.at(-1).id, completedIds:lesson.steps.map(step => step.id), bookmarks:[], spotlight:true,
    stageComplete:true, helpDrafts:{}, categoryStepId:category.documents.at(-1).id,
    categoryCompletedIds:category.documents.map(step => step.id), categoryBookmarks:[], categories:{}, categoryOriginalChoices:{},
    categorizeComplete:true, podcastCueId:'', podcastHeardIds:[], podcastCompletedIds:[], podcastVisitedIds:[], podcastBookmarks:[],
    podcastGeneratedNotes:{}, podcastAudioRevision:'', podcastPlayhead:0, podcastTranscriptThrough:0,
    podcastTranscriptReviewComplete:true, podcastTranslation:false, podcastFollow:true, podcastPins:true,
    podcastLearnerNotes:{}, podcastComplete:true
  }}));
  localStorage.removeItem(window.EDMUND_2015_B2_STAGE4.storageKey);
  return {key:lesson.storageKey, value:localStorage.getItem(lesson.storageKey)};
});
await page.addInitScript(({key, value}) => localStorage.setItem(key, value), shellSeed);
await page.reload({waitUntil:'networkidle'});

const shot = async (number, name, setup) => {
  await setup?.();
  await page.waitForTimeout(120);
  const file = path.join(output, `${String(number).padStart(2,'0')}-${name}.png`);
  await page.screenshot({path:file});
  return file;
};
const select = async predicate => page.evaluate(source => {
  const predicate = new Function('step', `return (${source})(step)`);
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const step = debug.unitSteps.find(predicate);
  if (!step) throw new Error(`No screenshot step for ${source}`);
  debug.select(step.id);
  return step.id;
}, predicate.toString());
const openBank = async task => page.evaluate(task => {
  for (const group of document.querySelectorAll('.curation-stage4-bank details')) group.open = group.dataset.task === task;
}, task);
const collect = async predicate => {
  await select(predicate);
  await page.click('#stage4-next');
  await page.waitForTimeout(30);
  await page.click('#stage4-prev');
};

const files = [];
files.push(await shot(1, 'first-step', async () => page.evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.go(0))));

await collect(step => step.addToBank && step.tasks.includes('A'));
files.push(await shot(2, 'task-a-evidence', async () => { await select(step => step.addToBank && step.tasks.includes('A')); await openBank('A'); }));

await collect(step => step.addToBank && step.tasks.includes('B'));
files.push(await shot(3, 'task-b-evidence', async () => { await select(step => step.addToBank && step.tasks.includes('B')); await openBank('B'); }));

await collect(step => step.addToBank && step.tasks.includes('C'));
files.push(await shot(4, 'task-c-evidence', async () => { await select(step => step.addToBank && step.tasks.includes('C')); await openBank('C'); }));

files.push(await shot(5, 'multi-task-evidence', async () => select(step => step.tasks.length > 1)));
files.push(await shot(6, 'update-correction', async () => select(step => step.type === 5 && step.laterUpdate && !step.routeTo)));
files.push(await shot(7, 'rejected-information', async () => select(step => step.type === 6)));
files.push(await shot(8, 'classification-revision', async () => select(step => !!step.classificationRevision)));

files.push(await shot(9, 'source-detour', async () => select(step => !!step.routeTo)));
files.push(await shot(10, 'return-route', async () => page.evaluate(() => {
  const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
  const step = debug.unitSteps.find(item => item.routeTo);
  debug.select(`${step.id}--route-return`);
})));

files.push(await shot(11, 'evidence-bank-revisit', async () => {
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.go(210));
  await openBank('A');
  await page.click('.curation-stage4-bank .curation-bank-A li button');
  await page.evaluate(() => { const content = document.querySelector('.curation-stage4-dock .curation-content'); content.scrollTop = content.scrollHeight; });
}));

files.push(await shot(12, 'final-step', async () => page.evaluate(() => window.EDMUND_2015_B2_STAGE4_DEBUG.go(216))));
files.push(await shot(13, 'spotlight-view', async () => {
  await select(step => step.type === 2 && step.addToBank);
  await page.evaluate(() => { const input = document.querySelector('#stage4-spotlight'); if (!input.checked) input.click(); });
}));
files.push(await shot(14, 'non-spotlight-view', async () => {
  await page.evaluate(() => { const input = document.querySelector('#stage4-spotlight'); if (input.checked) input.click(); });
}));

const motionContext = await browser.newContext({viewport:{width:1600,height:1000}, deviceScaleFactor:1, reducedMotion:'no-preference'});
await motionContext.addInitScript(({key, value}) => localStorage.setItem(key, value), shellSeed);
const motionPage = await motionContext.newPage();
await motionPage.goto(`${base}?curation=1&stage=data&capture=motion`, {waitUntil:'networkidle'});
const motionShot = async (number, name, predicate, delay = 90) => {
  await motionPage.evaluate(source => {
    const predicate = new Function('step', `return (${source})(step)`);
    const debug = window.EDMUND_2015_B2_STAGE4_DEBUG;
    debug.go(0);
    const step = debug.unitSteps.find(predicate);
    if (!step) throw new Error(`No motion screenshot step for ${source}`);
    debug.select(step.id);
  }, predicate.toString());
  await motionPage.waitForTimeout(delay);
  const file = path.join(output, `${String(number).padStart(2,'0')}-${name}.png`);
  await motionPage.screenshot({path:file});
  files.push(file);
};
await motionShot(15, 'motion-source-reveal', step => step.index > 8 && step.type === 1 && step.range);
await motionShot(16, 'motion-type5-green', step => step.index > 8 && step.type === 5 && step.range && !step.routeTo);
await motionShot(17, 'motion-type6-red-strike', step => step.index > 8 && step.type === 6 && step.range);
await motionShot(18, 'motion-route-draw', step => !!step.routeTo, 110);
await motionContext.close();

for (const [number, task] of [[19,'A'],[20,'B'],[21,'C']]) {
  files.push(await shot(number, `task-${task.toLowerCase()}-pass-start`, async () => {
    await page.evaluate(task => document.querySelector(`#stage4-task-jump [data-task="${task}"]`).click(), task);
  }));
}

console.log(JSON.stringify({output, files}, null, 2));
await browser.close();
