import assert from 'node:assert/strict';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.HOME, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')); }

const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8879';
const browserName = process.env.CURATION_BROWSER || 'chromium';
assert.ok(['chromium', 'firefox'].includes(browserName), `Unsupported browser: ${browserName}`);
const browser = await playwright[browserName].launch(browserName === 'chromium'
  ? {headless: true, args: ['--autoplay-policy=no-user-gesture-required']}
  : {headless: true});
const context = await browser.newContext({viewport: {width: 1600, height: 1000}, reducedMotion: 'reduce'});
const page = await context.newPage();
const consoleErrors = [];
page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
page.on('pageerror', error => consoleErrors.push(error.stack || error.message));

async function moveTimeline(time) {
  await page.evaluate(value => {
    const seek = document.querySelector('.curation-player-seek');
    seek.value = String(value);
    seek.dispatchEvent(new Event('input', {bubbles: true}));
  }, time);
  await page.waitForFunction(value => Math.abs(window.EDMUND_2020_B2_CURATION_DEBUG.getAudioState().currentTime - value) < .35, time);
}

async function snapshot() {
  return page.evaluate(() => ({
    state: window.EDMUND_2020_B2_CURATION_DEBUG.getState(),
    audio: window.EDMUND_2020_B2_CURATION_DEBUG.getAudioState(),
    notes: [...document.querySelectorAll('.curation-generated-note:not([hidden]) li')].map(node => node.textContent.trim()),
    revealed: document.querySelectorAll('.curation-transcript-turn.is-revealed').length,
    status: document.querySelector('.curation-player-status').textContent,
    saved: localStorage.getItem('edmund-paper3-2020-b2-curation-v1')
  }));
}

try {
  await page.goto(`${baseUrl}/paper3/2020-b2/?curation=1&preview=stage3`, {waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2020_B2_CURATION_DEBUG?.getAudioState().readyState >= 1);
  const manifest = await page.evaluate(() => ({
    cues: window.EDMUND_2020_B2_STAGE3.podcastCues,
    turns: window.EDMUND_2020_B2_STAGE3.transcriptTurns
  }));

  const forwardTime = manifest.cues[4].endpoint + .5;
  await moveTimeline(forwardTime);
  let view = await snapshot();
  assert.deepEqual(view.state.heardCueIds, manifest.cues.slice(0, 5).map(cue => cue.id));
  assert.equal(view.notes.length, 5);
  assert.deepEqual(view.notes, manifest.cues.slice(0, 5).map(cue => cue.note));
  assert.equal(view.revealed, manifest.turns.filter(turn => turn.end <= forwardTime + .08).length);
  assert.ok(Math.abs(view.state.completedThrough - forwardTime) < .05);
  assert.match(view.status, /已快轉至.*播放會由這個位置繼續/);
  assert.equal(view.saved, null, 'preview seek must not overwrite learner progress');

  await page.locator('.curation-player-play').click();
  await page.waitForFunction(value => window.EDMUND_2020_B2_CURATION_DEBUG.getAudioState().currentTime > value + .2, forwardTime, {timeout: 5000});
  view = await snapshot();
  assert.ok(view.audio.currentTime > forwardTime, 'Play must continue from the selected forward position');
  assert.ok(view.audio.currentTime < manifest.cues[5].endpoint, 'Play must not jump to another cue boundary');
  await page.locator('.curation-player-play').click();

  const backwardTime = manifest.cues[1].endpoint + .5;
  await moveTimeline(backwardTime);
  view = await snapshot();
  assert.deepEqual(view.state.heardCueIds, manifest.cues.slice(0, 2).map(cue => cue.id));
  assert.deepEqual(view.notes, manifest.cues.slice(0, 2).map(cue => cue.note));
  assert.equal(view.revealed, manifest.turns.filter(turn => turn.end <= backwardTime + .08).length);
  assert.ok(Math.abs(view.state.completedThrough - backwardTime) < .05);
  assert.match(view.status, /已倒退至.*之後的系統筆記及逐句稿標記已收起/);

  await page.locator('.curation-player-play').click();
  await page.waitForFunction(value => window.EDMUND_2020_B2_CURATION_DEBUG.getAudioState().currentTime > value + .2, backwardTime, {timeout: 5000});
  view = await snapshot();
  assert.ok(view.audio.currentTime > backwardTime, 'Play must continue from the selected backward position');
  await page.locator('.curation-player-play').click();

  const beforeFirstCue = manifest.cues[0].endpoint - 1;
  await moveTimeline(beforeFirstCue);
  view = await snapshot();
  assert.deepEqual(view.state.heardCueIds, []);
  assert.deepEqual(view.notes, []);
  assert.equal(view.revealed, manifest.turns.filter(turn => turn.end <= beforeFirstCue + .08).length);
  assert.deepEqual(consoleErrors, []);
  console.log(`${browserName}: 2020 B2 Stage 3 seek regression passed: forward projection, backward cleanup, and resume-from-selected-playhead.`);
} finally {
  await browser.close();
}
