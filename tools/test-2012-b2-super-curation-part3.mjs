import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const baseUrl = process.env.CURATION_BASE_URL || 'http://127.0.0.1:8772';
const outputDir = process.env.CURATION_OUTPUT_DIR || path.resolve(process.cwd(), '../../outputs');
fs.mkdirSync(outputDir, {recursive:true});

const browser = await chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:2520,height:1512},deviceScaleFactor:1,reducedMotion:'reduce'});
const page = await context.newPage();
const consoleErrors = [];
page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
page.on('pageerror', error => consoleErrors.push(error.stack || error.message));

const state = () => page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.getState());
const go = id => page.evaluate(value => window.EDMUND_2012_B2_PODCAST_DEBUG.goById(value), id);
const screenshot = name => page.screenshot({path:path.join(outputDir,name),animations:'disabled'});

async function playBoundary(cue, rate) {
  const lead = Math.max(0.65, 0.4 * rate);
  await page.evaluate(({id,endpoint,rate,lead}) => {
    const debug = window.EDMUND_2012_B2_PODCAST_DEBUG;
    debug.goById(id);
    debug.setRate(rate);
    debug.seek(endpoint - lead);
  }, {id:cue.id,endpoint:cue.endpoint,rate,lead});
  await page.waitForFunction(target => {
    const audio = document.querySelector('#p3-audio');
    return audio && !audio.seeking && Math.abs(audio.currentTime - target) < 0.08;
  }, cue.endpoint - lead, {timeout:5000});
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.play());
  try {
    await page.waitForFunction(id => {
      const value = window.EDMUND_2012_B2_PODCAST_DEBUG.getState();
      return value.podcastHeardCueIds.includes(id) && value.audioPaused;
    }, cue.id, {timeout:8000});
  } catch (error) {
    const diagnostic = await state();
    throw new Error(`${cue.id} timed out at ${rate}x: ${JSON.stringify(diagnostic)}`, {cause:error});
  }
  const result = await state();
  assert.ok(Math.abs(result.audioCurrentTime - cue.endpoint) < 0.08, `${cue.id} failed to stop at ${cue.endpoint} at ${rate}x`);
}

try {
  await page.goto(`${baseUrl}/paper3/2012-b2/?curation=3`, {waitUntil:'domcontentloaded'});
  await page.evaluate(() => localStorage.clear());
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_PODCAST_DEBUG?.getState().activeStage === 3);
  await page.waitForFunction(() => {
    const audio = document.querySelector('#p3-audio');
    return audio?.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 879;
  }, null, {timeout:20000});

  // Free/direct Stage 3 access must reveal the complete prior-stage teaching
  // layers even when the saved completion counters are honestly still zero.
  assert.equal((await page.evaluate(() => window.EDMUND_2012_B2_CURATION_DEBUG.getState())).completedIds.length, 0);
  assert.equal((await page.evaluate(() => window.EDMUND_2012_B2_CATEGORY_DEBUG.getState())).categoryConfirmedIds.length, 0);
  assert.equal(await page.locator('.curation-mark.is-revealed').count(), await page.locator('.curation-mark').count(), 'fresh direct Stage 3 access must reveal every Stage 1 annotation');
  assert.equal(await page.locator('.curation-task-revealed').count(), 3, 'fresh direct Stage 3 access must reveal all Stage 1 A/B/C paragraph labels');
  assert.equal(await page.locator('.p2-category-stamps:not([hidden])').count(), 14, 'fresh direct Stage 3 access must reveal all Stage 2 heading classifications');

  const manifest = await page.evaluate(() => {
    const debug = window.EDMUND_2012_B2_PODCAST_DEBUG;
    return {
      version:debug.version,architecture:debug.architecture,steps:debug.steps,cues:debug.cues,turns:debug.turns,transcriptMarks:debug.transcriptMarks,audio:debug.audio,
      fields:[...document.querySelectorAll('#page-3 textarea[data-note]')].map(node => node.dataset.note),
      generated:document.querySelectorAll('.p3-generated-notes').length,
      players:document.querySelectorAll('.p3-player').length,
      transcripts:document.querySelectorAll('.p3-transcript').length,
      pins:document.querySelectorAll('.p3-pin').length,
      enabledP1:[...document.querySelectorAll('.curation-stage:not(.p2-curation-stage):not(.p3-curation-stage):not(.p4-curation-stage):not(.p5-curation-stage) .curation-stage-item:not(:disabled)')].map(node => node.dataset.stage),
      enabledP2:[...document.querySelectorAll('.p2-curation-stage .curation-stage-item:not(:disabled)')].map(node => node.dataset.stage),
      disabledP3:[...document.querySelectorAll('.p3-curation-stage .curation-stage-item:disabled')].map(node => node.dataset.stage)
    };
  });
  assert.equal(manifest.architecture, '2012-stage3-continuous-single-owner');
  assert.equal(manifest.steps.length, 37, 'Stage 3 must contain 37 derived steps');
  assert.equal(manifest.cues.length, 27, '26 answer cues plus the recording-close cue are required');
  assert.equal(manifest.turns.length, 56, 'the structured Podcast transcript must contain 56 speaker turns');
  assert.equal(manifest.transcriptMarks.length, 28, 'all 28 exact 2012 content phrases must have independent marks');
  assert.equal(new Set(manifest.transcriptMarks.map(mark => mark.id)).size, manifest.transcriptMarks.length);
  assert.deepEqual([...new Set(manifest.transcriptMarks.map(mark => mark.kind))].sort(), ['A','B','C','U']);
  assert.equal(new Set(manifest.steps.map(step => step.id)).size, manifest.steps.length);
  assert.equal(new Set(manifest.cues.map(cue => cue.id)).size, manifest.cues.length);
  assert.deepEqual(manifest.fields, ['3-1','3-2','3-3','3-4','3-5','3-6']);
  assert.equal(manifest.generated, 6);
  assert.equal(manifest.players, 1);
  assert.equal(manifest.transcripts, 1);
  assert.equal(manifest.pins, 27);
  assert.ok(manifest.enabledP1.includes('podcast'), 'Stage 3 must be freely selectable from Stage 1');
  assert.ok(manifest.enabledP2.includes('podcast'), 'Stage 3 must be freely selectable from Stage 2');
  assert.deepEqual(manifest.disabledP3, []);
  assert.equal(await page.locator('.p3-curation-stage [data-stage="data"]:not(:disabled)').count(), 1, 'implemented Stage 4 must be freely selectable from Stage 3');
  assert.equal(manifest.audio.sha256, '6a4614b7cadbfc1952ba2012c83d033df28a40da0d4a360d7ddce7e356d471cb');
  assert.equal(manifest.cues[0].playbackStart, 400.92);
  assert.equal(manifest.cues.at(-1).endpoint, 858.45);
  manifest.cues.slice(1).forEach((cue,index) => assert.equal(cue.playbackStart, manifest.cues[index].endpoint, `${cue.id} must continue from the prior endpoint`));
  assert.ok(manifest.cues.every(cue => cue.sourceStart <= cue.sourceEnd && cue.replayStart >= cue.playbackStart));
  assert.equal(manifest.cues.find(cue => cue.id === 'p3-cue-book-title').task, 'U');
  assert.equal(manifest.cues.find(cue => cue.id === 'p3-cue-recording-close').note, null);
  assert.equal(await page.locator('#p3-step-jump option').count(), 37);
  assert.equal(await page.locator('#p3-step-jump option:disabled').count(), 0);

  // Stage 3 is cumulative: close the Stage 2 teaching shell while preserving
  // every completed Stage 1 marking and Stage 2 classification on the source
  // pages, including after a direct Stage 3 re-entry.
  await page.evaluate(() => {
    const instructions = window.EDMUND_2012_B2_CURATION_DEBUG;
    while (!instructions.getState().stageComplete) instructions.next();
    const categories = window.EDMUND_2012_B2_CATEGORY_DEBUG;
    for (const step of categories.steps) {
      categories.goById(step.id);
      categories.setSelection(step.initialTasks);
      categories.next();
    }
    window.EDMUND_2012_B2_PODCAST_DEBUG.enter();
  });
  assert.equal(await page.locator('.p2-category-stamps:not([hidden])').count(), 14, 'all confirmed Stage 2 labels must remain visible in Stage 3');
  assert.ok(await page.locator('.curation-mark').count() > 0, 'Stage 1 must supply source-document markings');
  assert.equal(await page.locator('.curation-mark.is-revealed').count(), await page.locator('.curation-mark').count(), 'all completed Stage 1 markings must remain visible in Stage 3');
  assert.equal(await page.locator('.curation-task-revealed').count(), 3, 'all three completed Stage 1 task paragraph treatments must remain visible in Stage 3');
  assert.deepEqual(await page.locator('#page-5 .p2-stamp').allTextContents(), ['C'], 'the Nepalese blog must retain its Stage 2 Task C label');
  assert.equal(await page.locator('.p2-curation-dock').isHidden(), true, 'only the Stage 2 teaching shell should close');
  assert.equal(await page.locator('.p3-curation-stage [data-stage="categorize"] .curation-stage-count').textContent(), '14/14', 'Stage 3 progress rail must refresh the completed Stage 2 count');
  assert.equal(await page.locator('.p3-curation-stage [data-stage="categorize"]').getAttribute('class').then(value => value.includes('done')), true);
  assert.equal(await page.locator('.p3-turn.is-locked').count(), 0, 'all transcript turns must be visible immediately');
  assert.equal(await page.locator('.p3-turn p[lang="en"]:visible').count(), 56, 'all English transcript turns must be revealed');
  assert.equal(await page.locator('.p3-transcript-A').count() > 0, true);
  assert.equal(await page.locator('.p3-transcript-B').count() > 0, true);
  assert.equal(await page.locator('.p3-transcript-C').count() > 0, true);
  assert.equal(await page.locator('.p3-transcript-listening').count() > 0, true);
  assert.equal(await page.locator('.p3-transcript-strike').count() > 0, true);
  const topLayout = await page.evaluate(() => {
    const stage = document.querySelector('.p3-curation-stage').getBoundingClientRect();
    const player = document.querySelector('.p3-player').getBoundingClientRect();
    const transcript = document.querySelector('.p3-transcript').getBoundingClientRect();
    return {stageBottom:stage.bottom,playerTop:player.top,playerBottom:player.bottom,transcriptTop:transcript.top,viewportHeight:innerHeight};
  });
  assert.ok(Math.abs(topLayout.playerTop - (topLayout.stageBottom + 8)) <= 2, 'audio player must sit directly below the stage rail');
  assert.ok(topLayout.playerBottom < topLayout.viewportHeight / 2, 'audio player must be at the top, not fixed to the viewport bottom');
  assert.ok(topLayout.transcriptTop >= topLayout.playerBottom + 8, 'default transcript panel must begin below the top audio player');
  assert.equal(await page.locator('.p3-transcript-mark.is-revealed').count(), 0, 'raw transcript stays visible before playback but annotations start hidden');

  // Phrase annotations follow the playback position in both directions. A
  // forward seek reveals exact task colours and red pen strokes; rewind removes
  // those annotations without hiding any transcript words.
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.seek(805));
  for (const kind of ['A','B','C','listening']) {
    assert.ok(await page.locator(`.p3-transcript-${kind}.is-revealed`).count() > 0, `${kind} content highlighting must be revealed`);
  }
  const revealedPen = page.locator('.p3-transcript-strike.is-revealed .p3-pen-line').first();
  assert.ok(await revealedPen.count() > 0, 'non-content must use an inline red pen stroke');
  assert.match(await revealedPen.evaluate(node => getComputedStyle(node).backgroundSize), /^100%/);
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.seek(401));
  assert.equal(await page.locator('.p3-transcript-mark.is-revealed').count(), 0, 'rewind must remove future transcript annotations');
  assert.equal(await page.locator('.p3-turn p[lang="en"]:visible').count(), 56, 'rewind must never hide raw transcript text');
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.setSpotlight(false));
  await screenshot('2012-b2-stage3-01-first-step-wide.png');

  // Generated notes remain separate from authentic learner text.
  await page.locator('#page-3 textarea[data-note="3-1"]').fill('My own Fun Day note');
  await playBoundary(manifest.cues[0], 3);
  assert.equal(await page.locator('#page-3 textarea[data-note="3-1"]').inputValue(), 'My own Fun Day note');
  assert.equal(await page.locator('.p3-generated-note[data-cue-id="p3-cue-fun-day-place-date"]').count(), 1);
  assert.equal(await page.locator('#p3-next').isEnabled(), true);
  await screenshot('2012-b2-stage3-02-first-cue-wide.png');

  await playBoundary(manifest.cues[1], 3);
  assert.equal((await state()).podcastHeardCueIds.length, 2);
  await go(manifest.cues[0].id);
  assert.equal(await page.locator('.p3-generated-note[data-cue-id="p3-cue-fun-day-sunday"]').count(), 1, 'step navigation must not hide notes already reached in the recording');
  assert.equal(await page.locator('.p3-generated-note[data-cue-id="p3-cue-fun-day-place-date"]').count(), 1);

  // Timeline position is the sole note projection: fast-forward reveals every
  // passed cue and rewinding removes notes after the new position.
  await page.evaluate(time => window.EDMUND_2012_B2_PODCAST_DEBUG.seek(time), manifest.cues[23].endpoint + 0.1);
  assert.equal((await state()).podcastHeardCueIds.length, 24);
  assert.equal(await page.locator('.p3-generated-note').count(), 24);
  await page.evaluate(time => window.EDMUND_2012_B2_PODCAST_DEBUG.seek(time), manifest.cues[4].endpoint + 0.1);
  assert.equal((await state()).podcastHeardCueIds.length, 5);
  assert.equal(await page.locator('.p3-generated-note').count(), 5);

  // Transcript scrolling is learner-owned; playback must not force it.
  await page.evaluate(({id,endpoint}) => {
    const debug = window.EDMUND_2012_B2_PODCAST_DEBUG;
    debug.goById(id); debug.setRate(3); debug.seek(endpoint - 0.7);
  }, {id:manifest.cues[2].id,endpoint:manifest.cues[2].endpoint});
  await page.waitForTimeout(250);
  await page.locator('.p3-transcript-body').evaluate(node => { node.scrollTop = 260; });
  const scrollBefore = await page.locator('.p3-transcript-body').evaluate(node => node.scrollTop);
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.play());
  await page.waitForFunction(id => window.EDMUND_2012_B2_PODCAST_DEBUG.getState().podcastHeardCueIds.includes(id), manifest.cues[2].id);
  const scrollAfter = await page.locator('.p3-transcript-body').evaluate(node => node.scrollTop);
  assert.ok(Math.abs(scrollAfter - scrollBefore) < 4, 'audio playback must preserve manual transcript position');

  await go('p3-cue-body-long-eye-multiple');
  await screenshot('2012-b2-stage3-03-body-language-middle-wide.png');
  await go('p3-cue-barrier-definition');
  await screenshot('2012-b2-stage3-04-task-a-route-wide.png');
  await go('p3-cue-book-title');
  assert.match(await page.locator('#p3-task-route').textContent(), /未指定任務/);
  await screenshot('2012-b2-stage3-05-book-question-mark-wide.png');

  // Every configured rate must trigger every real boundary transaction. The
  // test uses a short real-audio lead-in; no note helper is called directly.
  for (const rate of [0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3]) {
    await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.reset());
    for (const cue of manifest.cues) await playBoundary(cue, rate);
    const result = await state();
    assert.equal(result.podcastHeardCueIds.length, 27, `all cues must be heard at ${rate}x`);
    assert.equal(result.podcastRate, rate);
  }

  // Rewind invalidates future generated state but preserves learner text.
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.seek(500));
  assert.ok((await state()).podcastHeardCueIds.length < 27);
  assert.equal(await page.locator('#page-3 textarea[data-note="3-1"]').inputValue(), 'My own Fun Day note');

  // Rebuild the complete heard set at 3x, then complete non-audio steps through
  // the ordinary Next action and verify final saved re-entry.
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.reset());
  await page.locator('#page-3 textarea[data-note="3-1"]').fill('My own Fun Day note');
  for (const cue of manifest.cues) await playBoundary(cue, 3);
  await go(manifest.steps[0].id);
  for (const step of manifest.steps.slice(0,-1)) {
    await go(step.id);
    assert.equal(await page.locator('#p3-next').isEnabled(), true, `${step.id} should be reviewable after required audio`);
    await page.locator('#p3-next').click();
  }
  assert.equal((await state()).stepId, 'p3-stage-complete');
  assert.equal(await page.locator('#p3-next').isEnabled(), true);
  await page.locator('#p3-next').click();
  let finalState = await state();
  assert.equal(finalState.podcastStageComplete, true);
  assert.equal(finalState.podcastCompletedIds.length, 37);
  await screenshot('2012-b2-stage3-06-final-wide.png');
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => window.EDMUND_2012_B2_PODCAST_DEBUG?.getState().activeStage === 3);
  finalState = await state();
  assert.equal(finalState.stepId, 'p3-stage-complete');
  assert.equal(finalState.podcastStageComplete, true);
  assert.equal(finalState.audioPaused, true, 'reload must never autoplay');
  assert.equal(await page.locator('#page-3 textarea[data-note="3-1"]').inputValue(), 'My own Fun Day note');
  assert.equal(await page.locator('.p2-category-stamps:not([hidden])').count(), 14, 'saved Stage 2 labels must survive Stage 3 reload');
  assert.equal(await page.locator('.curation-mark.is-revealed').count(), await page.locator('.curation-mark').count(), 'completed Stage 1 markings must survive Stage 3 reload');
  assert.equal(await page.locator('.curation-task-revealed').count(), 3, 'completed Stage 1 task paragraph treatments must survive Stage 3 reload');

  // Step navigation is freely reviewable and no longer hides notes already
  // reached by playback. Only rewinding the timeline removes later notes.
  for (let index = manifest.steps.length - 1; index > 0; index -= 1) {
    await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.prev());
    assert.equal(await page.locator('.p3-generated-note').count(), 26, `time-projected notes disappeared at reverse step ${index}`);
  }
  assert.equal((await state()).position, 0);

  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.setSpotlight(true));
  await page.waitForFunction(() => document.querySelectorAll('.p3-curation-mask:not([hidden])').length === 4);
  assert.equal(await page.locator('.p3-curation-mask:not([hidden])').count(), 4);
  await page.evaluate(() => window.EDMUND_2012_B2_PODCAST_DEBUG.setSpotlight(false));
  assert.equal(await page.locator('.p3-curation-mask:not([hidden])').count(), 0);

  await page.locator('#p3-toggle-transcript').click();
  assert.equal(await page.locator('.p3-transcript').isHidden(), true);
  await page.locator('#p3-toggle-transcript').click();
  assert.equal(await page.locator('.p3-transcript').isVisible(), true);
  await page.locator('#p3-chinese').uncheck();
  assert.ok(await page.locator('.p3-turn-zh').evaluateAll(nodes => nodes.every(node => node.hidden)));
  await page.locator('#p3-chinese').check();
  assert.ok(await page.locator('.p3-turn-zh').evaluateAll(nodes => nodes.every(node => !node.hidden)));

  assert.deepEqual(consoleErrors, [], `browser console errors:\n${consoleErrors.join('\n')}`);
  console.log('2012 B2 Super Curation Part 3 browser test passed: top audio player, 28 exact content marks plus timed red strikes, 37 freely selectable steps, all 56 transcript turns visible, fast-forward annotation/note projection, rewind removal, 27 continuous real-audio pauses at all 11 speeds, six authentic note fields, learner-note preservation, saved final re-entry, spotlight and six wide screenshots.');
} finally {
  await browser.close();
}
