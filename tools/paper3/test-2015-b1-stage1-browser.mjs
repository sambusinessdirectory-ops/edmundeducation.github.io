import assert from 'node:assert/strict';
import fs from 'node:fs';

const endpoint = process.env.FIREFOX_BIDI_URL || 'ws://127.0.0.1:49218/session';
const screenshots = process.env.SCREENSHOT_DIR || '/private/tmp/2015-b1-stage1-screenshots';
fs.mkdirSync(screenshots, { recursive: true });

const socket = new WebSocket(endpoint);
const pending = new Map();
let commandId = 0;

socket.addEventListener('message', event => {
  const message = JSON.parse(String(event.data));
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  message.type === 'error' ? reject(new Error(`${message.error}: ${message.message}`)) : resolve(message.result);
});

await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});

function command(method, params = {}) {
  const id = ++commandId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
await command('session.new', { capabilities: { alwaysMatch: {} } });
const tree = await command('browsingContext.getTree');
const context = tree.contexts[0].context;
await command('browsingContext.setViewport', { context, viewport: { width: 1920, height: 1200 }, devicePixelRatio: 1 });

async function evaluate(expression) {
  const response = await command('script.evaluate', {
    expression,
    target: { context },
    awaitPromise: true,
    resultOwnership: 'none',
    serializationOptions: { maxObjectDepth: 4 }
  });
  assert.equal(response.type, 'success', response.exceptionDetails?.text || 'browser evaluation failed');
  return response.result?.value;
}

async function json(expression) {
  const value = await evaluate(`JSON.stringify(${expression})`);
  return JSON.parse(value);
}

async function screenshot(name) {
  const result = await command('browsingContext.captureScreenshot', { context, origin: 'viewport', format: { type: 'image/png' } });
  fs.writeFileSync(`${screenshots}/${name}.png`, Buffer.from(result.data, 'base64'));
}

await evaluate(`localStorage.removeItem('paper3:2015-b1:super-curation')`);
await command('browsingContext.reload', { context, wait: 'complete' });
await pause(250);
await evaluate(`document.querySelector('#curation-launch').click()`);
await pause(300);

const initial = await json(`({
  active: document.body.classList.contains('curation-active'),
  dockVisible: !document.querySelector('#curation-dock').hidden,
  railVisible: !document.querySelector('#curation-stage-rail').hidden,
  stages: document.querySelectorAll('.curation-stage').length,
  enabledStages: [...document.querySelectorAll('.curation-stage')].filter(button => !button.disabled).length,
  steps: window.PAPER3_2015_B1_STAGE1.steps.length
})`);
assert.deepEqual(initial, { active: true, dockVisible: true, railVisible: true, stages: 5, enabledStages: 1, steps: 36 });
const initialFocus = await json(`(() => { const page=document.querySelector('#page-4'); const current=document.querySelector('.curation-phrase.curation-current'); const p=page.getBoundingClientRect(); const c=current.getBoundingClientRect(); return { pageNear:p.top < innerHeight && p.bottom > 0, currentNear:c.top >= 0 && c.top < innerHeight }; })()`);
assert.deepEqual(initialFocus, { pageNear: true, currentNear: true }, 'opening Stage 1 did not restore the Boss Letter');

const stepIds = await json(`window.PAPER3_2015_B1_STAGE1.steps.map(step => step.id)`);
const routeById = await json(`Object.fromEntries(window.PAPER3_2015_B1_STAGE1.steps.filter(step => step.route).map(step => [step.id, step.route.pages]))`);

async function selectStep(id) {
  await evaluate(`(() => { const select=document.querySelector('#curation-step-select'); select.value=${JSON.stringify(id)}; select.dispatchEvent(new Event('change',{bubbles:true})); })()`);
  await pause(80);
  const snapshot = await json(`(() => {
    const data=window.PAPER3_2015_B1_STAGE1;
    const index=data.steps.findIndex(step=>step.id===${JSON.stringify(id)});
    const seen=[...document.querySelectorAll('.curation-phrase.curation-seen')];
    const current=[...document.querySelectorAll('.curation-phrase.curation-current')];
    const expected=new Map();
    data.steps.slice(0,index+1).forEach(step => step.route?.pages.forEach(page => {
      if(!expected.has(page)) expected.set(page,new Set());
      expected.get(page).add(step.task);
    }));
    const actual={};
    document.querySelectorAll('.curation-file-stamps').forEach(holder => {
      const page=Number(holder.closest('.paper-page').id.replace('page-',''));
      actual[page]=[...holder.querySelectorAll('.curation-file-stamp')].map(stamp=>stamp.textContent).join('');
    });
    return {
      id:document.querySelector('#curation-step-id').textContent,
      selected:document.querySelector('#curation-step-select').value,
      currentCount:current.length,
      currentTexts:current.map(el=>el.textContent),
      expectedTexts:data.steps[index].targets.map(target=>target.text),
      stamps:actual,
      expectedStamps:Object.fromEntries([...expected].map(([page,tasks])=>[page,[...tasks].join('')]))
    };
  })()`);
  assert.equal(snapshot.selected, id);
  assert.match(snapshot.id, new RegExp(`${id}$`));
  assert.ok(snapshot.currentCount >= 1, `${id} has no current exact-phrase annotation`);
  for (const text of snapshot.expectedTexts) assert.ok(snapshot.currentTexts.includes(text), `${id} did not highlight ${text}`);
  assert.deepEqual(snapshot.stamps, snapshot.expectedStamps, `${id} source stamps do not match reached routes`);
}

for (let index = 0; index < stepIds.length; index += 1) {
  await selectStep(stepIds[index]);
  if (index === 0) await screenshot('01-first-step');
  if (index === 17) await screenshot('02-middle-step');
  if (index === 32) await screenshot('03-source-route-step');
  if (index === stepIds.length - 1) await screenshot('04-final-step');
}

const finalState = await json(`({
  complete: !document.querySelector('#curation-complete').hidden,
  stage: document.querySelector('.curation-stage-active small').textContent,
  nextDisabled: document.querySelector('#curation-next').disabled,
  progress: Number(document.querySelector('#curation-progress').value)
})`);
assert.deepEqual(finalState, { complete: true, stage: '完成', nextDisabled: true, progress: 36 });

for (let index = stepIds.length - 1; index >= 0; index -= 1) await selectStep(stepIds[index]);
const rewound = await json(`({ stamps:document.querySelectorAll('.curation-file-stamp').length, seen:document.querySelectorAll('.curation-phrase.curation-seen').length, selected:document.querySelector('#curation-step-select').value })`);
assert.deepEqual(rewound, { stamps: 0, seen: 1, selected: stepIds[0] });

for (const index of [0, 17, 35]) {
  await selectStep(stepIds[index]);
  await command('browsingContext.reload', { context, wait: 'complete' });
  await pause(220);
  const restored = await json(`({ active:document.body.classList.contains('curation-active'), selected:document.querySelector('#curation-step-select').value })`);
  assert.deepEqual(restored, { active: true, selected: stepIds[index] }, `reload failed at step ${index + 1}`);
}

await evaluate(`document.querySelector('#curation-spotlight').click()`);
let spotlight = await json(`({ checked:document.querySelector('#curation-spotlight').checked, active:document.documentElement.classList.contains('curation-spotlight-on') })`);
assert.deepEqual(spotlight, { checked: true, active: true });
await evaluate(`document.querySelector('#curation-spotlight').click()`);
spotlight = await json(`({ checked:document.querySelector('#curation-spotlight').checked, active:document.documentElement.classList.contains('curation-spotlight-on') })`);
assert.deepEqual(spotlight, { checked: false, active: false });

for (const [id, pages] of Object.entries(routeById)) {
  await selectStep(id);
  await pause(180);
  const destination = await json(`(() => { const el=document.querySelector('#page-${pages[0]}'); const r=el.getBoundingClientRect(); return { page:el.id, nearViewport:r.top < innerHeight && r.bottom > 0 }; })()`);
  assert.equal(destination.page, `page-${pages[0]}`);
  assert.equal(destination.nearViewport, true, `${id} did not automatically visit page ${pages[0]}`);
  const routeButtons = await json(`[...document.querySelectorAll('#curation-route-actions [data-route-page]')].map(button=>Number(button.dataset.routePage))`);
  assert.deepEqual(routeButtons, pages, `${id} did not expose every referenced source page`);
  await command('browsingContext.reload', { context, wait: 'complete' });
  await pause(540);
  const restoredRoute = await json(`(() => { const el=document.querySelector('#page-${pages[0]}'); const r=el.getBoundingClientRect(); return { selected:document.querySelector('#curation-step-select').value, nearViewport:r.top < innerHeight && r.bottom > 0 }; })()`);
  assert.deepEqual(restoredRoute, { selected:id, nearViewport:true }, `${id} route position did not survive reload`);
  await evaluate(`document.querySelector('#curation-route-actions button:last-child').click()`);
  await pause(160);
  const returnedBoss = await json(`(() => { const el=document.querySelector('.curation-phrase.curation-current'); const r=el.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; })()`);
  assert.equal(returnedBoss, true, `${id} did not return to its Boss Letter phrase`);
  const index = stepIds.indexOf(id);
  const ordinary = stepIds.slice(index + 1).find(candidate => !routeById[candidate]);
  if (ordinary) {
    await selectStep(ordinary);
    await pause(180);
    const ordinaryFocus = await json(`(() => { const el=document.querySelector('.curation-phrase.curation-current'); const page=el.closest('.paper-page'); const r=el.getBoundingClientRect(); return { page:page.id, nearViewport:r.top >= 0 && r.top < innerHeight }; })()`);
    assert.deepEqual(ordinaryFocus, { page:'page-4', nearViewport:true }, `${ordinary} did not return to the Boss Letter`);
  }
}

socket.close();
console.log(`2015 B1 Stage 1 browser journey: PASS (36 forward, 36 reverse, opening focus, 3 position reloads, 13 automatic route reloads, Boss Letter returns, spotlight on/off)`);
console.log(`Screenshots: ${screenshots}`);
