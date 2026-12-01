import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../',import.meta.url);
const read = relative => fs.readFileSync(new URL(relative,root));
const text = relative => read(relative).toString('utf8');
const dataSource = text('paper3/2024-b2/super-curation-stage3-data.js');
const controllerSource = text('paper3/2024-b2/super-curation.js');
const indexSource = text('paper3/2024-b2/index.html');
const provenance = JSON.parse(text('paper3/2024-b2/recording-provenance.json'));
const sandbox = {window:{}};
vm.runInNewContext(dataSource,sandbox);
const lesson = sandbox.window.EDMUND_2024_B2_SUPER_CURATION_PART3;
let passed = 0;
const test = (name,fn) => { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); };

test('publishes the paper-specific Stage 3 global and version',() => {
  assert.ok(lesson);
  assert.equal(lesson.version,'2024-b2-part3-v1');
});
test('binds one authentic local meeting recording',() => {
  assert.equal(lesson.audio.src,'part-b-meeting.m4a?v=20261123-clean-v2');
  assert.equal(lesson.audio.duration,495.879);
  assert.ok(fs.statSync(new URL('paper3/2024-b2/part-b-meeting.m4a',root)).size>3_000_000);
});
test('recording digest matches the provenance ledger',() => {
  const digest=crypto.createHash('sha256').update(read('paper3/2024-b2/part-b-meeting.m4a')).digest('hex');
  assert.equal(digest,provenance.outputSha256);
});
test('clean meeting cut preserves the verified meeting boundary',() => {
  assert.equal(provenance.originalTimingReference.meetingCutStartSeconds,2934.99175);
  assert.equal(provenance.meetingCutDurationSeconds,495.879);
  assert.equal(provenance.alignment.outputAlignmentPadSeconds,0.42);
  assert.match(provenance.processing,/ends after the speakers' goodbye/);
  assert.match(provenance.processing,/no generated speech, denoising, time-stretching or content edits/);
});
test('provides all 53 timed bilingual speaker turns',() => {
  assert.equal(lesson.transcript.length,53);
  assert.equal(new Set(Array.from(lesson.transcript,turn=>turn.id)).size,53);
  assert.deepEqual(Object.keys(lesson.transcript.at(-1)),['id','speaker','start','end','text','zh']);
  for(const turn of lesson.transcript) assert.ok(turn.text.trim()&&turn.zh.trim(),`${turn.id} must have aligned English and Traditional Chinese copy`);
});
test('transcript turn starts are ordered and remain inside the cut',() => {
  for(let i=0;i<lesson.transcript.length;i++){
    const turn=lesson.transcript[i];
    assert.ok(turn.start>=0&&turn.end>turn.start&&turn.end<=lesson.audio.duration);
    if(i) assert.ok(turn.start>=lesson.transcript[i-1].start);
  }
});
test('labels the professional Traditional Chinese translation without claiming it is official',() => {
  assert.equal(lesson.source.language,'en');
  assert.equal(lesson.source.chineseTranscriptAvailable,true);
  assert.match(lesson.source.chineseTranscriptStatus,/Professional Traditional Chinese translation/);
  assert.match(lesson.source.chineseTranscriptStatus,/not an official supplied transcript/);
  assert.match(controllerSource,/data-transcript-translation/);
});
test('maps exactly six authentic note-sheet fields',() => {
  assert.deepEqual(Array.from(lesson.fields,field=>field.id),['guided-nature-walk','bird-watching-tour','review-findings','compensation','exhibition','fishing-tour']);
});
test('maps B2 fields to Tasks A, B and C only',() => {
  assert.deepEqual(Array.from(lesson.fields.filter(field=>field.task),field=>`${field.id}:${field.task}`),['review-findings:A','compensation:B','fishing-tour:C']);
});
test('defines 16 answer transactions plus one meeting-end transaction',() => {
  assert.equal(lesson.cues.length,17);
  assert.equal(lesson.cues.filter(cue=>cue.answer).length,16);
  assert.equal(lesson.cues.at(-1).id,'meeting-end');
});
test('uses unique stable cue IDs in chronological order',() => {
  assert.equal(new Set(Array.from(lesson.cues,cue=>cue.id)).size,17);
  for(let i=1;i<lesson.cues.length;i++) assert.ok(lesson.cues[i].endpoint>lesson.cues[i-1].endpoint);
});
test('makes cue playback continuous without skipped intervals',() => {
  assert.equal(lesson.cues[0].playbackStart,0);
  for(let i=1;i<lesson.cues.length;i++) assert.equal(lesson.cues[i].playbackStart,lesson.cues[i-1].endpoint);
  assert.equal(lesson.cues.at(-1).endpoint,lesson.audio.duration);
});
test('keeps every source interval inside its playback transaction',() => {
  for(const cue of lesson.cues) assert.ok(cue.playbackStart<=cue.sourceStart&&cue.sourceStart<=cue.sourceEnd&&cue.sourceEnd<=cue.endpoint);
});
test('contains six B2 answer cues: two per task',() => {
  assert.deepEqual(['A','B','C'].map(task=>lesson.cues.filter(cue=>cue.task===task).length),[2,2,2]);
});
test('captures the three rejected or superseded phrases exactly',() => {
  assert.deepEqual(Array.from(lesson.cues.flatMap(cue=>cue.rejected)),['main entrance','7:30am','outlying islands']);
});
test('contains no 2025-paper answer content',() => {
  for(const forbidden of ['Wellness Month','Sports Day at the Beach','Melissa Henley','volunteers for the Wellness Month']) assert.equal(dataSource.includes(forbidden),false);
});
test('loads Stage 3 data before Stage 4 and the controller with a fresh cache key',() => {
  const dataAt=indexSource.indexOf('super-curation-stage3-data.js?v=');
  const stage4At=indexSource.indexOf('super-curation-stage4-analysis.js?v=20261130-stage4-v3-source-continuous');
  const controllerAt=indexSource.indexOf('super-curation.js?v=20261201-cumulative-stage-projection-v1');
  assert.ok(dataAt>0&&stage4At>dataAt&&controllerAt>stage4At);
});
test('keeps all five implemented stages freely accessible',() => {
  assert.match(controllerSource,/stageThree\.disabled = false/);
  assert.match(controllerSource,/stageFour\.disabled = false/);
  assert.match(controllerSource,/stageFive\.disabled\s*=\s*false/);
  assert.match(controllerSource,/\['instruction','categorize','podcast','data','writing'\]/);
});
test('never blocks Next on an unheard cue or on Stage 2 choices',() => {
  assert.doesNotMatch(controllerSource,/cueBlocked|if \(step\.kind === 'cue' && !state\.podcastHeard\.includes\(step\.cue\.id\)\) return/);
  assert.doesNotMatch(controllerSource,/data-category-task|curation-category-choices/);
});
test('selects the next crossed boundary from the timeline rather than the current card',() => {
  assert.match(controllerSource,/podcastLesson\.cues\.find\(cue => !state\.podcastHeard\.includes\(cue\.id\) && audio\.currentTime >= cue\.endpoint/);
  assert.doesNotMatch(controllerSource,/step\.kind === 'cue' && !state\.podcastHeard\.includes\(step\.cue\.id\)/);
  assert.match(controllerSource,/state\.podcastCurrentId = stepId/);
});
test('projects crossed cues deterministically for both forward and backward seeking',() => {
  assert.match(controllerSource,/function projectPodcastAt\(time\)/);
  assert.match(controllerSource,/cue\.endpoint <= time \+ \.06/);
  assert.match(controllerSource,/state\.podcastHeard = reached\.map/);
  assert.match(controllerSource,/projectPodcastAt\(nextTime\)/);
  assert.doesNotMatch(controllerSource,/rewindPodcastAfter/);
});
test('classifies non-point English sentences for progressive red strike-through',() => {
  assert.match(controllerSource,/sentence\.kind = sentence\.cues\.length \? \(sentence\.tasks\[0\] \|\| 'listening'\) : 'strike'/);
  assert.match(controllerSource,/curation-transcript-\$\{sentence\.kind\}/);
  assert.match(controllerSource,/sentence\.kind === 'strike'/);
});
test('keeps generated evidence separate from learner textareas and persists display state',() => {
  assert.match(controllerSource,/textarea\.after\(generated\)/);
  assert.match(controllerSource,/podcastPlaybackTime/);
  assert.match(controllerSource,/podcastSpeed/);
  assert.match(controllerSource,/podcastTranscriptFollow/);
  assert.match(controllerSource,/podcastTranscriptTranslation/);
  assert.doesNotMatch(controllerSource,/textarea\.value\s*=.*cue\.answer/);
});

assert.equal(passed,23);
console.log(`2024 B2 Super Curation Part 3 static regression passed: ${passed}/23 cases.`);
