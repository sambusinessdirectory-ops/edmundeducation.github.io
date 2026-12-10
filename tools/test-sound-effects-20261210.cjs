const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

// Real media playback and autoplay policy are tested in test-homepage-elsie-audio-browser.cjs.
(async () => {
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
  console.log('PASS: bronze frame; homepage-only login; armour cue; release assets.');
})().catch(error => { console.error(error); process.exitCode = 1; });
