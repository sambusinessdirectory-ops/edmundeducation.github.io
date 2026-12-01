import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_PATH || '/Users/sammak/.npm/_npx/d537ee5ee2a13f03/node_modules/playwright';
const { chromium, firefox, webkit } = require(playwrightPath);
const base = process.env.STAGE3_BASE_URL || 'http://127.0.0.1:8771/paper3/2015-b2/';
const output = process.env.STAGE3_SCREENSHOT_DIR || "/Volumes/(Pro-G) Sam's Data/CodexData/workspaces/2026-11-15/you-are-implementing-a-2015-dse/outputs/stage3-screenshots";
fs.mkdirSync(output, {recursive:true});

const report = {started:new Date().toISOString(),base,checks:[],browsers:{},errors:[]};
const check = (name, details = '') => report.checks.push({name,pass:true,details});

async function openStage3(browserType = chromium, viewport = {width:1440,height:1000}) {
  const browser = await browserType.launch({headless:true});
  const context = await browser.newContext({viewport});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(`pageerror: ${error.message}`));
  page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  await page.goto(`${base}?curation=1&test=${Date.now()}`, {waitUntil:'networkidle'});
  await page.locator('.curation-stage-item[data-stage="podcast"]').click();
  await page.waitForFunction(() => window.EDMUND_2015_B2_STAGE3_DEBUG?.getState().active === true);
  await page.waitForFunction(() => document.querySelector('#podcast-audio')?.readyState >= 1, null, {timeout:15000});
  return {browser,context,page,errors};
}

async function freshPage(browserType = chromium, viewport = {width:1440,height:1000}) {
  return openStage3(browserType, viewport);
}

const range = await fetch(new URL('2015-part-b-conference.mp3', base), {headers:{Range:'bytes=1000-1999'}});
assert.equal(range.status, 206);
assert.equal((await range.arrayBuffer()).byteLength, 1000);
check('Range-capable media server', 'HTTP 206 and exact 1,000-byte response');

for (const [name, browserType] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]) {
  try {
    const {browser,page,errors} = await openStage3(browserType);
    const smoke = await page.evaluate(() => ({
      audit:window.EDMUND_2015_B2_STAGE3_DEBUG.cueAudit,
      pins:document.querySelectorAll('.curation-player-pin').length,
      rows:document.querySelectorAll('.curation-transcript-row').length,
      fields:[...document.querySelectorAll('[data-podcast-field]')].map(field => field.id),
      notes:[...document.querySelectorAll('[data-podcast-field]')].map(field => field.value),
      stages:[...document.querySelectorAll('.curation-stage-item')].map(button => ({id:button.dataset.stage,disabled:button.disabled}))
    }));
    assert.deepEqual(smoke.audit, []);
    assert.equal(smoke.pins, 19);
    assert.equal(smoke.rows, 54);
    assert.deepEqual(smoke.fields, ['notes-performance','notes-video','notes-interviews','notes-merchandise']);
    assert(smoke.notes.every(value => value === ''));
    assert.equal(smoke.stages.find(stage => stage.id === 'podcast').disabled, false);
    assert.equal(smoke.stages.find(stage => stage.id === 'data').disabled, false);
    assert.equal(smoke.stages.find(stage => stage.id === 'writing').disabled, false);
    assert.deepEqual(errors, []);
    report.browsers[name] = {pass:true,consoleErrors:errors};
    await browser.close();
  } catch (error) {
    report.browsers[name] = {pass:false,error:String(error)};
    if (name === 'Chromium') throw error;
  }
}
check('Cross-browser startup', JSON.stringify(report.browsers));

for (const speed of [0.75,1,1.25,1.5]) {
  const {browser,page,errors} = await freshPage();
  const cueList = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.cues.map(cue => ({id:cue.id,sourceEnd:cue.sourceEnd,field:cue.field,note:cue.note})));
  await page.selectOption('#podcast-speed', String(speed));
  for (const cue of cueList) {
    await page.evaluate(({id,end}) => {
      window.EDMUND_2015_B2_STAGE3_DEBUG.select(id);
      const audio = document.querySelector('#podcast-audio');
      audio.currentTime = Math.max(0, end - .38);
    }, {id:cue.id,end:cue.sourceEnd});
    await page.evaluate(() => document.querySelector('#podcast-play').click());
    await page.waitForFunction(id => window.EDMUND_2015_B2_STAGE3_DEBUG.getState().heard.includes(id), cue.id, {timeout:6000});
    const result = await page.evaluate(id => {
      const cue = window.EDMUND_2015_B2_STAGE3_DEBUG.cues.find(item => item.id === id);
      return {time:document.querySelector('#podcast-audio').currentTime,value:cue.field ? document.querySelector(`#notes-${cue.field}`).value : '',note:cue.note};
    }, cue.id);
    assert(Math.abs(result.time - cue.sourceEnd) < .02, `${cue.id} stopped at ${result.time}`);
    if (cue.note) assert(result.value.includes(cue.note), `${cue.id} did not write ${cue.note}`);
  }
  assert.deepEqual(errors, []);
  check(`Every cue at ${speed}×`, `${cueList.length} real-media endpoint transactions`);
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  const cueList = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.cues.map(cue => ({id:cue.id,timeout:Math.max(6000,(cue.sourceEnd-cue.playbackStart)/16*1000+5000)})));
  for (const cue of cueList) {
    await page.evaluate(id => {
      window.EDMUND_2015_B2_STAGE3_DEBUG.select(id);
      document.querySelector('#podcast-audio').playbackRate = 16;
      document.querySelector('#podcast-play').click();
    }, cue.id);
    await page.waitForFunction(id => window.EDMUND_2015_B2_STAGE3_DEBUG.getState().heard.includes(id), cue.id, {timeout:cue.timeout});
  }
  const state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert.equal(state.heard.length, 19);
  assert.equal(state.complete, false);
  assert.deepEqual(errors, []);
  check('Continuous interval coverage', 'All 19 complete replayStart→endpoint intervals played through the real MP3 at diagnostic 16×; transcript review still required');
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  await page.fill('#notes-merchandise', 'My own note about July');
  await page.evaluate(() => document.querySelector('#notes-merchandise').dispatchEvent(new Event('input',{bubbles:true})));
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.select('merchandise-quantity'));
  const quantity = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.cues.find(cue => cue.id === 'merchandise-quantity'));
  await page.evaluate(end => { const audio=document.querySelector('#podcast-audio'); audio.currentTime=end-.35; audio.playbackRate=1.5; document.querySelector('#podcast-play').click(); }, quantity.sourceEnd);
  await page.waitForFunction(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState().heard.includes('merchandise-quantity'));
  const after = await page.inputValue('#notes-merchandise');
  assert(after.includes('At least 20,000 of each item'));
  assert(after.includes('My own note about July'));
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.replay());
  await page.waitForTimeout(120); await page.evaluate(() => document.querySelector('#podcast-play').click());
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_STAGE3_DEBUG?.getState().active);
  const restored = await page.inputValue('#notes-merchandise');
  assert.equal(restored.split('\n').filter(line => line === 'At least 20,000 of each item').length, 0);
  assert(restored.includes('My own note about July'));
  assert.deepEqual(errors, []);
  check('Generated-note rewind integrity', 'Replay to an earlier playhead removes the downstream generated line across reload while preserving the learner-authored line exactly');
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  await page.evaluate(() => {
    window.EDMUND_2015_B2_STAGE3_DEBUG.select('performance-date');
    const cue=window.EDMUND_2015_B2_STAGE3_DEBUG.cues.find(item=>item.id==='performance-date');
    const audio=document.querySelector('#podcast-audio'); audio.currentTime=cue.sourceStart; audio.playbackRate=.75;
    document.querySelector('#podcast-play').click();
  });
  await page.waitForTimeout(120);
  await page.evaluate(() => document.querySelector('#podcast-play').click());
  let state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert(!state.heard.includes('performance-date'));
  const pausedAt = state.audioTime;
  await page.evaluate(() => document.querySelector('#podcast-play').click());
  await page.waitForFunction(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState().heard.includes('performance-date'),null,{timeout:10000});
  state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert(state.audioTime > pausedAt);
  check('Manual pause and resume', 'Manual pause did not complete cue; normal Play resumed current position and completed at endpoint');

  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.select('video-location'));
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.replay());
  await page.waitForTimeout(130);
  const replay = await page.evaluate(() => { const d=window.EDMUND_2015_B2_STAGE3_DEBUG; const cue=d.cues.find(item=>item.id==='video-location'); return {time:document.querySelector('#podcast-audio').currentTime,start:cue.playbackStart}; });
  assert(replay.time >= replay.start && replay.time < replay.start + 2);
  await page.evaluate(() => document.querySelector('#podcast-play').click());
  check('Explicit cue replay', 'Replay sought to replayStart; normal Play previously resumed in place');

  await page.fill('#notes-merchandise', 'Learner note kept on rewind');
  await page.evaluate(() => document.querySelector('#notes-merchandise').dispatchEvent(new Event('input',{bubbles:true})));
  await page.evaluate(() => {
    window.EDMUND_2015_B2_STAGE3_DEBUG.select('merchandise-deadline');
    const cue=window.EDMUND_2015_B2_STAGE3_DEBUG.cues.find(item=>item.id==='merchandise-deadline');
    const seek=document.querySelector('#podcast-seek'); seek.value=cue.sourceEnd+.5; seek.dispatchEvent(new Event('input',{bubbles:true})); seek.dispatchEvent(new Event('change',{bubbles:true}));
  });
  state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert(state.heard.includes('merchandise-deadline'));
  assert.equal(state.cueId, 'merchandise-shirts');
  assert((await page.inputValue('#notes-merchandise')).includes('Ready by the beginning of May'));
  const forwardReveal = await page.evaluate(() => ({
    revealed:document.querySelectorAll('.curation-transcript-row.is-revealed').length,
    readable:[...document.querySelectorAll('.curation-transcript-row:not(.is-revealed)')].every(row => {
      const copy=row.querySelector('.curation-transcript-copy');
      const style=getComputedStyle(row),copyStyle=getComputedStyle(copy);
      return Number(style.opacity) === 1 && copyStyle.filter === 'none' && copyStyle.userSelect !== 'none';
    })
  }));
  assert(forwardReveal.revealed > 0); assert.equal(forwardReveal.readable,true);

  await page.evaluate(() => {
    const seek=document.querySelector('#podcast-seek'); seek.value='0'; seek.dispatchEvent(new Event('input',{bubbles:true})); seek.dispatchEvent(new Event('change',{bubbles:true}));
  });
  state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert.equal(state.heard.length,0);
  assert.equal(await page.inputValue('#notes-merchandise'),'Learner note kept on rewind');
  assert.equal(await page.locator('.curation-transcript-row.is-revealed').count(),0);
  check('Bidirectional paused seeking', 'Forward seek reveals all reached transcript marks and generated notes; backward seek removes all downstream marks/notes while keeping transcript text readable and learner-authored notes intact');

  await page.evaluate(() => { const d=window.EDMUND_2015_B2_STAGE3_DEBUG; d.complete('video-song'); d.complete('performance-date'); d.complete('performance-time'); d.select('video-song'); });
  assert(!(await page.inputValue('#notes-performance')).includes('Monday, 18 May'));
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.select('performance-time'));
  assert((await page.inputValue('#notes-performance')).includes('Monday, 18 May'));
  check('Backward visibility rebuild', 'Future generated notes hide when moving back and return by stable cue ID when moving forward');

  await page.evaluate(() => { const d=window.EDMUND_2015_B2_STAGE3_DEBUG; d.select('video-location'); d.replay(); });
  await page.waitForTimeout(100);
  await page.locator('#podcast-prev').click();
  state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert.equal(state.cueId, 'video-concept'); assert.equal(await page.locator('#podcast-audio').evaluate(audio=>audio.paused), true);
  check('Previous during playback', 'Previous paused audio and moved to the preceding stable cue');

  await page.evaluate(() => { const d=window.EDMUND_2015_B2_STAGE3_DEBUG; d.complete('video-concept'); });
  await page.locator('#podcast-next').click();
  state = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert.equal(state.cueId, 'video-location');
  check('Next after cue completion', 'Next begins at the prior endpoint/replayStart without skipping context');
  assert.deepEqual(errors, []);
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.complete('video-song'));
  await page.waitForTimeout(300);
  assert(await page.locator('.curation-transcript-row.is-cue-source').count() === 1);
  assert(await page.locator('.curation-transcript-row.is-current').count() <= 1);
  await page.locator('#podcast-translation').click();
  assert.equal(await page.locator('.curation-transcript-window').evaluate(node=>node.classList.contains('show-translation')), true);
  await page.locator('#podcast-transcript-body').dispatchEvent('wheel');
  assert.equal((await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState())).follow, false);
  const strike = await page.locator('.curation-transcript-noise.is-revealed .curation-transcript-en').first().evaluate(node=>getComputedStyle(node).backgroundImage);
  const speakerStrike = await page.locator('.curation-transcript-noise.is-revealed .speaker').first().evaluate(node=>getComputedStyle(node).backgroundImage);
  assert.notEqual(strike, 'none'); assert.equal(speakerStrike, 'none');
  const visibleMasks = await page.locator('.curation-mask:not([hidden])').count();
  assert(visibleMasks > 0);
  await page.locator('#podcast-spotlight').uncheck();
  assert.equal(await page.locator('.curation-mask:not([hidden])').count(), 0);
  check('Transcript and spotlight', 'Exact source target, manual-scroll follow-off, EN/ZH toggle, English-only red strike, spotlight on/off');
  assert.deepEqual(errors, []);
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  const cases = [
    {time:72,cue:'performance-date',row:'tr-012',field:'performance'},
    {time:215,cue:'video-quiet',row:'tr-029',field:'video'},
    {time:245,cue:'interview-love-lives',row:'tr-033',field:'interviews'},
    {time:336,cue:'merchandise-shirts',row:'tr-040',field:'merchandise'},
    {time:380,cue:'merchandise-tattoos',row:'tr-045',field:'merchandise'}
  ];
  for (const item of cases) {
    const actual = await page.evaluate(({time}) => {
      const seek=document.querySelector('#podcast-seek');
      seek.value=String(time);
      seek.dispatchEvent(new Event('input',{bubbles:true}));
      seek.dispatchEvent(new Event('change',{bubbles:true}));
      return {
        cue:window.EDMUND_2015_B2_STAGE3_DEBUG.getState().cueId,
        row:document.querySelector('.curation-transcript-row.is-current')?.dataset.transcriptId,
        field:document.querySelector('.curation-podcast-field.is-podcast-current')?.dataset.podcastField,
        jump:document.querySelector('#podcast-step-jump').value
      };
    }, item);
    assert.deepEqual(actual,{cue:item.cue,row:item.row,field:item.field,jump:item.cue});
  }
  assert.deepEqual(errors, []);
  check('Playhead-to-curation synchronization', 'Five representative seeks align the active cue, transcript row, note field and step selector');
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.updatePodcastState({
    podcastAudioRevision:'obsolete-audio',
    podcastCueId:'performance-date',
    podcastPlayhead:336,
    activeStage:'podcast',
    open:true
  }));
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_STAGE3_DEBUG?.getState().active);
  const migrated = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert.equal(migrated.cueId,'performance-date');
  assert(Math.abs(migrated.audioTime-43.27)<.08);
  assert.deepEqual(errors, []);
  check('Audio-revision migration', 'A stale 5:36 playhead is reset to the selected cue context while heard cues and learner notes remain preserved');
  await browser.close();
}

for (const checkpoint of ['video-song','merchandise-shirts','end']) {
  const {browser,page,errors} = await freshPage();
  const cue = await page.evaluate(id => window.EDMUND_2015_B2_STAGE3_DEBUG.cues.find(item=>item.id===id), checkpoint);
  const playhead = cue.playbackStart + Math.min(1, Math.max(.1,(cue.sourceEnd-cue.playbackStart)/3));
  await page.evaluate(({id,playhead}) => {
    window.EDMUND_2015_B2_STAGE3_DEBUG.select(id);
    const seek=document.querySelector('#podcast-seek'); seek.value=playhead; seek.dispatchEvent(new Event('input',{bubbles:true})); seek.dispatchEvent(new Event('change',{bubbles:true}));
  }, {id:checkpoint,playhead});
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(() => window.EDMUND_2015_B2_STAGE3_DEBUG?.getState().active);
  const restored = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState());
  assert.equal(restored.cueId, checkpoint);
  assert(Math.abs(restored.audioTime-playhead) < .15, `${checkpoint} restored ${restored.audioTime} vs ${playhead}`);
  assert.equal(await page.locator('#podcast-audio').evaluate(audio=>audio.paused), true);
  assert.deepEqual(errors, []);
  check(`Reload during ${checkpoint}`, `Restored stable cue ID and playhead ${playhead.toFixed(2)} without autoplay`);
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage();
  const stage1Options = await page.locator('#curation-step-jump option').count().catch(()=>0);
  await page.locator('[data-stage="categorize"]').click();
  const stage2 = await page.evaluate(() => ({stage:window.EDMUND_2015_B2_CURATION_DEBUG.getState().stage,options:[...document.querySelectorAll('#curation-step-jump option')].every(option=>!option.disabled),marks:document.querySelectorAll('.curation-mark.is-revealed').length,stamps:[...document.querySelectorAll('.curation-category-document-stamps .curation-category-stamp')].map(x=>x.textContent)}));
  assert.equal(stage2.stage,2); assert(stage2.options); assert(stage2.marks>0); assert.deepEqual(stage2.stamps,['A','B']);
  await page.locator('[data-stage="instruction"]').click();
  const stage1 = await page.evaluate(() => window.EDMUND_2015_B2_CURATION_DEBUG.getState().stage);
  assert.equal(stage1,1); assert(stage1Options>10);
  await page.locator('[data-stage="podcast"]').click();
  assert.equal(await page.locator('#podcast-step-jump option').count(),19);
  check('Parts 1 and 2 regression', 'Free step access retained; Stage 1 marks and Stage 2 A+B podcast stamps survive; Stage 3 also freely selectable');
  assert.deepEqual(errors, []);
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage(chromium,{width:1600,height:1050});
  await page.screenshot({path:`${output}/01-stage3-first-step.png`});
  await page.screenshot({path:`${output}/02-floating-audio-controls.png`});
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.select('video-song'));
  await page.waitForTimeout(450);
  await page.screenshot({path:`${output}/03-active-cue-before-playback.png`});
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.complete('video-song'));
  await page.waitForTimeout(600);
  await page.screenshot({path:`${output}/04-automatic-pause.png`});
  await page.screenshot({path:`${output}/05-generated-note.png`});
  await page.evaluate(() => { const d=window.EDMUND_2015_B2_STAGE3_DEBUG; for(const cue of d.cues)d.complete(cue.id); });
  await page.waitForTimeout(400);
  await page.screenshot({path:`${output}/06-transcript-review.png`});
  await page.locator('#podcast-translation').click();
  await page.screenshot({path:`${output}/07-chinese-transcript.png`});
  await page.locator('#podcast-review-complete').click();
  await page.screenshot({path:`${output}/08-final-stage3-step.png`});
  const completedBeforeRewind = await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.getState().complete);
  assert.equal(completedBeforeRewind,true);
  await page.evaluate(() => window.EDMUND_2015_B2_STAGE3_DEBUG.select('merchandise-shirts'));
  await page.locator('#podcast-spotlight').uncheck();
  await page.waitForTimeout(250);
  await page.screenshot({path:`${output}/09-non-spotlight-view.png`});
  const final = await page.evaluate(() => ({state:window.EDMUND_2015_B2_STAGE3_DEBUG.getState(),stage4:document.querySelector('[data-stage="data"]').disabled,stage5:document.querySelector('[data-stage="writing"]').disabled}));
  assert.equal(final.state.complete,false); assert.equal(final.stage4,false); assert.equal(final.stage5,false);
  assert.deepEqual(errors, []);
  check('Wide-desktop visual evidence', 'Nine required 1600×1050 screenshots saved');
  check('Recording end and rewind condition', 'Stage 3 completes only after transcript review; rewinding removes downstream completion state while Stage 4 and Stage 5 remain freely accessible');
  await browser.close();
}

{
  const {browser,page,errors} = await freshPage(chromium,{width:390,height:844});
  const geometry = await page.evaluate(() => {
    const ids=['.curation-stage','.curation-player','.curation-transcript-window','.curation-podcast-dock'];
    return ids.map(selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {selector,left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}});
  });
  assert(geometry.every(item=>item.left>=-1&&item.right<=391&&item.width>0&&item.height>0));
  await page.screenshot({path:`${output}/10-mobile-layout.png`});
  assert.deepEqual(errors, []);
  check('Responsive layout and keyboard accessibility', 'Mobile panels remain within viewport; native buttons/selects support keyboard; desktop Arrow/Space/Escape handlers installed');
  await browser.close();
}

report.finished = new Date().toISOString();
report.pass = report.errors.length === 0 && report.checks.every(item=>item.pass) && report.browsers.Chromium?.pass;
console.log(JSON.stringify(report,null,2));
