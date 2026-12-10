import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';

const bidiUrl = process.env.BIDI_URL || 'ws://127.0.0.1:9223/session';
const pageUrl = process.env.PAGE_URL || 'http://127.0.0.1:8899/paper3/2014-b1/?curation=1';
const screenshotDir = path.resolve('docs/paper3/screenshots/2014-b1-part1');

const socket = new WebSocket(bidiUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, {once:true});
  socket.addEventListener('error', reject, {once:true});
});

let sequence = 0;
const pending = new Map();
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const {resolve, reject} = pending.get(message.id);
  pending.delete(message.id);
  if (message.type === 'error') reject(new Error(`${message.error}: ${message.message}`));
  else resolve(message.result);
});

function command(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, {resolve, reject});
    socket.send(JSON.stringify({id, method, params}));
  });
}

await command('session.new', {capabilities:{alwaysMatch:{acceptInsecureCerts:true}}});
const created = await command('browsingContext.create', {type:'tab'});
const context = created.context;
await command('browsingContext.setViewport', {context, viewport:{width:1920, height:1200}, devicePixelRatio:1});
await command('browsingContext.navigate', {context, url:pageUrl, wait:'complete'});

async function evaluate(expression) {
  const response = await command('script.evaluate', {
    expression,
    target:{context},
    awaitPromise:true,
    resultOwnership:'none'
  });
  return response.result;
}

async function json(expression) {
  const remote = await evaluate(`JSON.stringify(${expression})`);
  assert.equal(remote.type, 'string', `Expected JSON string result for ${expression}`);
  return JSON.parse(remote.value);
}

async function waitForDebug() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const ready = await json('Boolean(window.EDMUND_2014_B1_CURATION_DEBUG)');
    if (ready) return;
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error('2014 B1 curation debug API did not initialize.');
}

async function state() {
  return json('window.EDMUND_2014_B1_CURATION_DEBUG.getState()');
}

async function reload() {
  await command('browsingContext.reload', {context, wait:'complete'});
  await waitForDebug();
}

async function screenshot(name) {
  await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 700))))');
  const result = await command('browsingContext.captureScreenshot', {context, origin:'viewport'});
  await mkdir(screenshotDir, {recursive:true});
  await writeFile(path.join(screenshotDir, name), Buffer.from(result.data, 'base64'));
}

async function assertNoFutureMarks() {
  const leaks = await json(`(() => {
    const debug = window.EDMUND_2014_B1_CURATION_DEBUG;
    const current = debug.getState().position;
    const index = new Map(debug.steps.map((step, position) => [step.id, position]));
    return [...document.querySelectorAll('.curation-mark.is-revealed')].filter(mark => {
      const positions = (mark.dataset.stepIds || '').split(',').filter(Boolean).map(id => index.get(id));
      return positions.length && positions.every(position => position > current);
    }).map(mark => ({text:mark.textContent, stepIds:mark.dataset.stepIds}));
  })()`);
  assert.deepEqual(leaks, [], 'Backward navigation revealed a future-only annotation.');
}

async function stamps(selector) {
  return json(`[...document.querySelector(${JSON.stringify(selector)}).querySelectorAll('.curation-file-stamp')].map(stamp => stamp.dataset.task)`);
}

await waitForDebug();
const audit = await json('window.EDMUND_2014_B1_CURATION_DEBUG.targetAudit');
const stepCount = await json('window.EDMUND_2014_B1_CURATION_DEBUG.steps.length');
assert.equal(stepCount, 74, 'Unexpected Part 1 step count.');
assert.deepEqual(audit, [], 'Every step must resolve to its exact source phrase.');

if (process.env.EXPECTED_INITIAL_STEP) {
  assert.equal((await state()).stepId, process.env.EXPECTED_INITIAL_STEP, 'The direct step URL did not open the requested curation step.');
  const directSourceStyles = await json(`['the HK Exotic Pets Forum webpage','the Foreword from the Exotic Pet Owner’s Guide'].map(text => {
    const mark = [...document.querySelectorAll('#page-4 .curation-mark')].find(item => item.textContent === text);
    return {text, className:mark?.className || '', backgroundColor:mark ? getComputedStyle(mark).backgroundColor : ''};
  })`);
  assert.equal(directSourceStyles.every(source => source.className.includes('curation-mark-grouped-source') && source.backgroundColor !== 'rgba(0, 0, 0, 0)' && source.backgroundColor !== 'transparent'), true, `Direct source-tip view is missing a green fill: ${JSON.stringify(directSourceStyles)}`);
  console.log(JSON.stringify({ok:true, directStep:process.env.EXPECTED_INITIAL_STEP, directSourceStyles}, null, 2));
  await command('session.end');
  socket.close();
  process.exit(0);
}

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.reset()');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(false)');
assert.equal((await state()).position, 0);
assert.equal((await state()).spotlight, false);
assert.equal(await json('[...document.querySelectorAll(".curation-mask")].every(mask => mask.hidden)'), true);
await screenshot('01-first-step.png');

for (let expected = 0; expected < stepCount; expected += 1) {
  const before = await state();
  assert.equal(before.position, expected, `Forward position mismatch at ${expected}.`);
  await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.next()');
}
const completed = await state();
assert.equal(completed.position, stepCount - 1);
assert.equal(completed.completedIds.length, stepCount);
assert.equal(completed.stageComplete, true);

for (let expected = stepCount - 2; expected >= 0; expected -= 1) {
  await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.prev()');
  assert.equal((await state()).position, expected, `Reverse position mismatch at ${expected}.`);
  await assertNoFutureMarks();
}

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.reset()');
await reload();
assert.equal((await state()).position, 0, 'Beginning reload did not restore step 1.');

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("task-b-explain-sugar-glider-disadvantages")');
const middleBefore = await state();
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(false)');
await screenshot('02-middle-task-b.png');
await reload();
assert.equal((await state()).stepId, middleBefore.stepId, 'Middle reload did not restore the same stable step ID.');

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("task-b-source-sugar-glider-association")');
const groupedTaskBSources = await json(`['webpage from the Hong Kong Sugar Glider Association','the HK Exotic Pets Forum webpage','the Foreword from the Exotic Pet Owner’s Guide'].map(text => {
  const mark = [...document.querySelectorAll('#page-4 .curation-mark')].find(item => item.textContent === text);
  const style = mark ? getComputedStyle(mark) : null;
  return {text, revealed:Boolean(mark?.classList.contains('is-revealed')), className:mark?.className || '', backgroundColor:style?.backgroundColor || '', boxShadow:style?.boxShadow || ''};
})`);
assert.equal(groupedTaskBSources.every(source => source.revealed), true, 'The three written Task B source tips were not grouped visibly.');
assert.equal(groupedTaskBSources.every(source => source.className.includes('curation-mark-hint')), true, 'A grouped Task B source tip lost its green source class.');
assert.equal(groupedTaskBSources.every(source => source.backgroundColor !== 'rgba(0, 0, 0, 0)' && source.backgroundColor !== 'transparent'), true, `A grouped Task B source tip has no visible green background: ${JSON.stringify(groupedTaskBSources)}`);
assert.equal(groupedTaskBSources.slice(1).every(source => source.className.includes('curation-mark-grouped-source')), true, `The Forum or Foreword source tip lost its dedicated green class: ${JSON.stringify(groupedTaskBSources)}`);
assert.equal(new Set(groupedTaskBSources.slice(1).map(source => source.backgroundColor)).size, 1, `The Forum and Foreword source tips do not share the same strong green fill: ${JSON.stringify(groupedTaskBSources)}`);
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(false)');
await screenshot('02b-task-b-source-tips.png');

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("route-task-a-forum-visit")');
assert.deepEqual(await stamps('#page-7 h2'), ['A'], 'Task A forum route did not add its square A stamp.');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("route-task-b-forum-visit")');
assert.deepEqual(await stamps('#page-7 h2'), ['A','B'], 'Shared forum source did not accumulate square A and B stamps.');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("route-task-a-forum-visit")');
assert.deepEqual(await stamps('#page-7 h2'), ['A'], 'Backward travel did not remove the future B stamp.');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("route-task-b-foreword-visit")');
assert.deepEqual(await stamps('#page-8 h2:first-of-type'), ['A','B'], 'Shared Foreword source did not accumulate square A and B stamps.');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("route-task-c-statistics-visit")');
assert.deepEqual(await stamps('#page-8 h2:nth-of-type(2)'), ['C'], 'Statistics source did not receive its square C stamp.');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.reset()');
assert.equal(await json('document.querySelectorAll(".curation-file-stamp").length'), 0, 'Reset did not remove future source stamps.');

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.goById("route-task-b-complaint-letter-visit")');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(false)');
await screenshot('03-source-route.png');

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(true)');
assert.equal((await state()).spotlight, true);
assert.equal(await json('[...document.querySelectorAll(".curation-mask")].some(mask => !mask.hidden)'), true, 'Spotlight masks did not activate.');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(false)');

await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.reset()');
for (let index = 0; index < stepCount; index += 1) await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.next()');
await evaluate('window.EDMUND_2014_B1_CURATION_DEBUG.setSpotlight(false)');
await screenshot('04-final-step.png');
await reload();
const finalReload = await state();
assert.equal(finalReload.position, stepCount - 1, 'Final reload did not restore the final step.');
assert.equal(finalReload.stageComplete, true, 'Final reload lost the Stage 1 completion state.');
assert.equal(finalReload.completedIds.length, stepCount, 'Final reload lost completed step IDs.');

console.log(JSON.stringify({
  ok:true,
  stepCount,
  targetAudit:audit.length,
  forwardSteps:stepCount,
  reverseSteps:stepCount - 1,
  reloadChecks:['beginning','middle','final'],
  spotlightChecks:['off','on'],
  sourceTipChecks:['Task B written-source grouping'],
  sourceStampChecks:['A','A+B','rewind','C','reset'],
  screenshots:5
}, null, 2));

await command('session.end');
socket.close();
