const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };

async function loaderCase({ blocked = false, muted = false, variant = 'elsie', fallback = false } = {}) {
  const events = new Map(), frames = [], timers = [], calls = [];
  const classes = new Set();
  let pauses = 0;
  const scene = { replaceChildren() {} };
  const loader = { querySelector: () => scene, classList: { add: c => classes.add(c) }, setAttribute() {}, remove() {} };
  const document = { readyState: 'complete', documentElement: { dataset: { homepageLoadingVariant: variant } },
    querySelector: () => loader, body: { classList: { remove() {} } }, importNode: x => x,
    addEventListener(type, fn) { events.set(type, fn); }, removeEventListener(type, fn) { if (events.get(type) === fn) events.delete(type); } };
  class Audio { play() { calls.push(classes.has('has-animation')); return blocked ? Promise.reject(new Error('autoplay')) : Promise.resolve(); } pause() { pauses++; } }
  const window = { requestAnimationFrame: fn => frames.push(fn), setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; }, clearTimeout() {}, EdmundUISounds: { play() { throw Error('Loader must not enqueue audio'); } } };
  vm.runInNewContext(read('homepage-loading.js'), { document, window, Audio, localStorage: { getItem: () => muted ? 'off' : null }, performance: { now: () => 0 }, fetch: async () => ({ ok: !fallback, text: async () => '<svg/>' }), DOMParser: class { parseFromString() { return { querySelector: () => null, documentElement: { localName: 'svg' } }; } } });
  assert.equal(calls.length, 0, 'No sound before animation loads');
  await flush();
  while (frames.length) frames.shift()();
  await flush();
  const expected = variant === 'elsie' && !muted && !fallback ? 1 : 0;
  assert.equal(calls.length, expected);
  assert.ok(calls.every(Boolean), 'Audio starts with the animation visible');
  if (expected && blocked) { events.get('pointerdown')(); await flush(); assert.equal(calls.length, 2, 'Blocked audio retries during animation'); }
  else if (expected) { events.get('pointerdown')(); await flush(); assert.equal(calls.length, 1, 'Playing audio never duplicates'); }
  timers.find(t => t.ms === 1500).fn();
  const count = calls.length;
  assert.ok(!events.has('pointerdown') && !events.has('touchend') && !events.has('keydown'), 'No late gesture retries');
  assert.equal(calls.length, count);
  if (variant === 'elsie') assert.ok(pauses > 0, 'Audio stops with loader');
}
(async () => {
  for (const options of [{}, { blocked: true }, { muted: true }, { variant: 'eddy' }, { fallback: true }]) await loaderCase(options);
  const sounds = [], frames = [];
  const context = { document: { createElement: () => ({ dataset: {}, classList: { add() {} } }), body: { append() {} } }, window: { EdmundUISounds: { play: src => sounds.push(src) } }, requestAnimationFrame: fn => frames.push(fn) };
  vm.createContext(context);
  vm.runInContext(read('sentence-trophy-milestones.mjs').replaceAll('export ', '') + '\nglobalThis.frame = dialogueFrame;', context);
  for (const tier of ['bronze', 'silver', 'gold']) for (const kind of ['polish', 'trophy']) { context.frame({ tier, label: '獎盃', trophyText: '', polishText: '' }, kind); frames.shift()(); }
  assert.deepEqual(sounds, ['/ui-sounds/bronze-trophy-obtained.mp3'], 'Only the bronze holding frame plays the trophy cue');
  const nav = read('shared-system-nav.js');
  const selection = nav.match(/const SUCCESSFUL_STUDENT_LOGIN_SOUND = ([\s\S]*?);/)[1];
  assert.equal(vm.runInNewContext(selection, { isHomepage: () => true }), '/ui-sounds/homepage-login-success.mp3');
  assert.equal(vm.runInNewContext(selection, { isHomepage: () => false }), '/shared-student-login-success.mp3?v=20261118-1');
  assert.match(read('eddy-first-question-dialogue.js'), /document\.body\.append\(overlay\);\s*if \(stage === 1\) window\.EdmundUISounds\?\.play\('\/ui-sounds\/eddy-armour-ready\.mp3'\)/);
  for (const asset of ['bronze-trophy-obtained.mp3', 'homepage-login-success.mp3', 'eddy-armour-ready.mp3']) {
    assert.ok(fs.statSync(path.join(root, 'ui-sounds', asset)).size > 1000);
    assert.ok(read('tools/pages-media-saved-links.txt').includes('ui-sounds/' + asset));
  }
  console.log('PASS: Elsie visibility, autoplay rejection, retry cleanup, mute/fallback; bronze frame; homepage-only login; armour cue; release assets.');
})().catch(error => { console.error(error); process.exitCode = 1; });
