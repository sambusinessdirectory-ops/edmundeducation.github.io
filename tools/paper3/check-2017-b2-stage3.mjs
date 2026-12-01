#!/usr/bin/env node

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '../..');
const rel = path => resolve(root, path);
const sourceText = readFileSync(rel('paper3/2017-b2/recording-transcript-source.js'), 'utf8');
const dataText = readFileSync(rel('paper3/2017-b2/super-curation-stage3-data.js'), 'utf8');
const indexText = readFileSync(rel('paper3/2017-b2/index.html'), 'utf8');
const controllerText = readFileSync(rel('paper3/2017-b2/super-curation.js'), 'utf8');
const styleText = readFileSync(rel('paper3/2017-b2/super-curation.css'), 'utf8');
const provenance = JSON.parse(readFileSync(rel('paper3/2017-b2/recording-provenance.json'), 'utf8'));
const context = { window: {} };
vm.runInNewContext(sourceText, context, { filename: 'recording-transcript-source.js' });
vm.runInNewContext(dataText, context, { filename: 'super-curation-stage3-data.js' });
const data = context.window.EDMUND_2017_B2_SUPER_CURATION_PART3;

assert.ok(data, 'Stage 3 data loads after the supplied transcript');
assert.equal(data.podcastCues.length, 16, '16 guided cues');
assert.equal(data.transcriptSegments.length, 92, '92 supplied Part B transcript segments');
assert.equal(data.listeningFields.length, 4, 'four authentic note-sheet fields');
assert.equal(data.steps.length, 20, '20 Stage 3 steps: orientation, controls, 16 cues, verification and completion');
assert.equal(data.programmeEnd - data.programmeStart, data.programmeDuration);
assert.equal(data.chineseTranscriptAvailable, true);
assert.ok(data.transcriptSegments.every(segment => typeof segment.zh === 'string' && segment.zh.trim()), 'every transcript row has a Traditional Chinese translation');
assert.equal(data.steps.some(step => step.kind === 'transcript'), false, 'transcript rows are not separate guided steps');

const unique = (items, label) => assert.equal(new Set(items).size, items.length, `${label} are unique`);
unique(data.steps.map(step => step.id), 'step IDs');
unique(data.podcastCues.map(cue => cue.id), 'cue IDs');
unique(data.transcriptSegments.map(segment => segment.id), 'transcript IDs');

const fieldIds = new Set(data.listeningFields.map(field => field.id));
const transcriptIds = new Set(data.transcriptSegments.map(segment => segment.id));
let cursor = data.programmeStart;
for (const cue of data.podcastCues) {
  assert.match(cue.id, /^2017-cue-[a-z0-9-]+$/);
  assert.equal(cue.playbackStart, cursor, `${cue.id}: continuous playback interval`);
  assert.ok(cue.replayStart >= data.programmeStart && cue.replayStart < cue.sourceStart, `${cue.id}: replay margin`);
  assert.ok(cue.sourceStart <= cue.endpoint && cue.sourceEnd === cue.endpoint, `${cue.id}: source interval`);
  assert.ok(cue.endpoint <= data.programmeEnd, `${cue.id}: endpoint within programme`);
  assert.equal(cue.page, 3);
  assert.ok(cue.speaker && cue.quote && cue.explanationZh && cue.timingMethod);
  assert.ok(transcriptIds.has(cue.transcriptTarget), `${cue.id}: transcript target exists`);
  assert.equal(cue.confidence, 'high');
  if (cue.field) assert.ok(fieldIds.has(cue.field), `${cue.id}: authentic field exists`);
  if (cue.task === 'A') assert.equal(cue.field, '3-3');
  if (cue.task === 'B') assert.equal(cue.field, '3-4');
  cursor = cue.endpoint;
}
assert.equal(cursor, data.programmeEnd, 'cue intervals cover the full guided programme');
assert.deepEqual(
  [...data.podcastCues.find(cue => cue.id.endsWith('seventy-percent')).rejectedAlternatives],
  ['Consultants proposed 50% as a protected area / nature park']
);
assert.deepEqual(
  [...data.podcastCues.find(cue => cue.id.endsWith('vegetation-wall')).rejectedAlternatives],
  ['Charlie misheard “vegetation” as “vegetables”']
);

const transcript = data.transcriptSegments;
assert.equal(transcript[0].start, data.programmeStart);
assert.equal(transcript.at(-1).end, data.programmeEnd);
for (let index = 1; index < transcript.length; index += 1) {
  assert.ok(transcript[index].start >= transcript[index - 1].end, `${transcript[index].id}: monotonic transcript timing`);
}

for (const field of data.listeningFields) {
  assert.match(indexText, new RegExp(`id=["']${field.headingId}["']`));
  assert.match(indexText, new RegExp(`id=["']${field.textareaId}["']`));
}
const scriptOrder = [
  'recording-transcript-source.js',
  'super-curation-stage1-data.js',
  'super-curation-stage2-data.js',
  'super-curation-stage3-data.js',
  'super-curation.js'
].map(name => indexText.indexOf(name));
assert.ok(scriptOrder.every(index => index >= 0));
assert.deepEqual([...scriptOrder].sort((a, b) => a - b), scriptOrder, 'scripts load in dependency order');
assert.match(controllerText, /const STORAGE_SCHEMA = 5/);
assert.match(controllerText, /button\.disabled = index > 4/);
assert.match(controllerText, /readyForCompletion = podcastSteps\.slice\(0,completeIndex\)\.every/);
assert.match(controllerText, /if \(!armedCueId\) armForPlayback\(\)/);
assert.match(controllerText, /item\.endpoint <= next \+ \.02/);
assert.match(controllerText, /已同步 \$\{synced\} 個經過的 cue 筆記/);
assert.match(controllerText, /顯示中文對照/);
assert.match(styleText, /curation-listening-heading\.is-listening-only::after/);
assert.match(styleText, /curation-transcript-row\.is-rejected \.curation-transcript-en/);

const audioPath = rel('paper3/2017-b2/part-b-recording.mp3');
const audioSha = createHash('sha256').update(readFileSync(audioPath)).digest('hex');
const duration = Number(execFileSync('ffprobe', [
  '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', audioPath
], { encoding: 'utf8' }).trim());
assert.equal(audioSha, provenance.sha256);
assert.ok(Math.abs(duration - provenance.fullDurationSeconds) < 0.001);
assert.ok(Math.abs(duration - data.fullAudioDuration) < 0.001);

console.log(JSON.stringify({
  ok: true,
  cues: data.podcastCues.length,
  transcriptSegments: data.transcriptSegments.length,
  steps: data.steps.length,
  programme: [data.programmeStart, data.programmeEnd],
  fullAudioDuration: duration,
  audioSha256: audioSha
}, null, 2));
