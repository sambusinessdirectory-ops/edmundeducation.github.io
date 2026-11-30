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
    turns: window.EDMUND_2020_B2_STAGE3.transcriptTurns,
    recording: window.EDMUND_2020_B2_STAGE3.recording
  }));

  const initialTranscript = await page.evaluate(() => ({
    uncovered: window.EDMUND_2020_B2_STAGE3.transcriptTurns.filter(turn => {
      const row = document.getElementById(turn.id);
      return row.querySelector('p[lang="en"]').textContent !== turn.text;
    }).map(turn => turn.id),
    evidence: document.querySelectorAll('.curation-transcript-evidence').length,
    expectedEvidence: window.EDMUND_2020_B2_STAGE3.transcriptTurns.reduce((sum, turn) => sum + turn.highlightPhrases.length, 0),
    visibleEvidence: [...document.querySelectorAll('.curation-transcript-evidence')].filter(node => getComputedStyle(node).backgroundColor !== 'rgba(0, 0, 0, 0)').length,
    visibleStrikes: [...document.querySelectorAll('.curation-rejected-copy')].filter(node => getComputedStyle(node).backgroundSize !== '0px 3px').length,
    speakerStrikes: document.querySelectorAll('.speaker .curation-pen-line,.speaker .curation-rejected-copy').length,
    legend: document.querySelector('.curation-transcript-legend')?.textContent || ''
  }));
  assert.deepEqual(initialTranscript.uncovered, [], 'semantic spans must preserve every English source character');
  assert.equal(initialTranscript.evidence, initialTranscript.expectedEvidence, 'every audited evidence phrase must render once');
  assert.equal(initialTranscript.visibleEvidence, 0, 'fresh entry must not reveal evidence colour');
  assert.equal(initialTranscript.visibleStrikes, 0, 'fresh entry must not reveal rejection ink');
  assert.equal(initialTranscript.speakerStrikes, 0, 'speaker labels must never receive rejection ink');
  assert.match(initialTranscript.legend, /色底＝抄入筆記.*紅線＝不抄.*講者名稱不劃線/);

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

  await moveTimeline(manifest.recording.duration - .05);
  const completedTranscript = await page.evaluate(() => ({
    revealed: document.querySelectorAll('.curation-transcript-turn.is-revealed').length,
    visibleEvidence: [...document.querySelectorAll('.curation-transcript-evidence')].filter(node => getComputedStyle(node).backgroundColor !== 'rgba(0, 0, 0, 0)').length,
    expectedEvidence: window.EDMUND_2020_B2_STAGE3.transcriptTurns.reduce((sum, turn) => sum + turn.highlightPhrases.length, 0),
    rejectionSpans: document.querySelectorAll('.curation-rejected-copy').length,
    visibleStrikes: [...document.querySelectorAll('.curation-rejected-copy')].filter(node => getComputedStyle(node).backgroundSize !== '0px 3px').length,
    taskAContextBackground: getComputedStyle(document.getElementById('2020-transcript-030')).backgroundColor,
    taskCContextBackground: getComputedStyle(document.getElementById('2020-transcript-064')).backgroundColor,
    fillerTaskPatches: ['2020-transcript-030','2020-transcript-064'].filter(id => document.getElementById(id).querySelector('.curation-transcript-task-patch')).length,
    evidenceTaskPatches: ['2020-transcript-034','2020-transcript-063'].filter(id => document.getElementById(id).querySelector('.curation-transcript-task-patch')).length,
    speakerStrikes: document.querySelectorAll('.speaker .curation-pen-line,.speaker .curation-rejected-copy').length
  }));
  assert.equal(completedTranscript.revealed, manifest.turns.length);
  assert.equal(completedTranscript.visibleEvidence, completedTranscript.expectedEvidence);
  assert.equal(completedTranscript.visibleStrikes, completedTranscript.rejectionSpans);
  assert.equal(completedTranscript.taskAContextBackground, 'rgba(0, 0, 0, 0)', 'Task A context rows must not be fully blue');
  assert.equal(completedTranscript.taskCContextBackground, 'rgba(0, 0, 0, 0)', 'Task C context rows must not be fully pink');
  assert.equal(completedTranscript.fillerTaskPatches, 0, 'filler rows must not claim a Task evidence badge');
  assert.equal(completedTranscript.evidenceTaskPatches, 2);
  assert.equal(completedTranscript.speakerStrikes, 0);

  const beforeFirstCue = manifest.cues[0].endpoint - 1;
  await moveTimeline(beforeFirstCue);
  view = await snapshot();
  assert.deepEqual(view.state.heardCueIds, []);
  assert.deepEqual(view.notes, []);
  assert.equal(view.revealed, manifest.turns.filter(turn => turn.end <= beforeFirstCue + .08).length);

  await moveTimeline(0);
  const rewoundTranscript = await page.evaluate(() => ({
    visibleEvidence: [...document.querySelectorAll('.curation-transcript-evidence')].filter(node => getComputedStyle(node).backgroundColor !== 'rgba(0, 0, 0, 0)').length,
    visibleStrikes: [...document.querySelectorAll('.curation-rejected-copy')].filter(node => getComputedStyle(node).backgroundSize !== '0px 3px').length
  }));
  assert.equal(rewoundTranscript.visibleEvidence, 0, 'rewind must remove later evidence colour');
  assert.equal(rewoundTranscript.visibleStrikes, 0, 'rewind must remove later rejection ink');
  assert.deepEqual(consoleErrors, []);
  console.log(`${browserName}: 2020 B2 Stage 3 regression passed: exact evidence colour, red rejection ink, forward projection, backward cleanup, and resume-from-selected-playhead.`);
} finally {
  await browser.close();
}
