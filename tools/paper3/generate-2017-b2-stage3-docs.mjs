#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '../..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const transcriptSource = read('paper3/2017-b2/recording-transcript-source.js');
const dataSource = read('paper3/2017-b2/super-curation-stage3-data.js');
const context = { window: {} };
vm.runInNewContext(transcriptSource, context);
vm.runInNewContext(dataSource, context);
const data = context.window.EDMUND_2017_B2_SUPER_CURATION_PART3;
const cueById = new Map(data.podcastCues.map(cue => [cue.id, cue]));
const fieldById = new Map(data.listeningFields.map(field => [field.id, field]));
const lineOf = needle => dataSource.slice(0, dataSource.indexOf(needle)).split('\n').length;
const md = value => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');
const time = seconds => Number.isFinite(seconds) ? seconds.toFixed(2) : '—';

function cueLedger() {
  const rows = data.podcastCues.map(cue => {
    const field = cue.field ? `${cue.field} · ${fieldById.get(cue.field).title}` : '—';
    return `| ${cue.number} | \`${cue.id}\` | ${time(cue.playbackStart)} | ${time(cue.sourceStart)}–${time(cue.endpoint)} | ${time(cue.replayStart)} | ${md(cue.speaker)} | ${md(cue.quote)} | ${md(field)} | ${md(cue.note)} | ${cue.task ? `Task ${cue.task}` : 'Listening only'} | ${cue.finalDecision ? 'Yes' : 'No / provisional'} | ${md(cue.rejectedAlternatives.join('; '))} | \`${cue.transcriptTarget}\` | ${cue.confidence} |`;
  });
  return [
    '| # | Stable cue ID | Playback interval start | Answer interval / endpoint | Replay start | Speaker | Distinguishing quotation | Page 3 field | Generated note | Task | Final? | Rejected/corrected | Transcript target | Confidence |',
    '| ---: | --- | ---: | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...rows
  ].join('\n');
}

function implementationDoc() {
  const fields = data.listeningFields.map(field => `- \`${field.id}\` — **${field.title}** (${field.task ? `Task ${field.task}` : 'listening-only'}) — \`#${field.textareaId}\``).join('\n');
  return `# 2017 B2 Stage 3 implementation and acceptance record

## Teaching flow and exact scope

Stage 3 contains **20 stable steps**: two orientation/control steps, **16 guided audio cues**, one four-field verification step and one completion step. The 92 transcript rows remain in the floating transcript as a bilingual reference and are deliberately **not** separate guided steps. It uses the four authentic page-3 note fields. It does not extract Data File evidence or begin writing.

Normal Play resumes the current position. Cue Replay starts at the cue-specific replay margin and stops at the audited endpoint. Reaching an endpoint focuses the authentic field, projects the generated note without overwriting learner text, explains the decision in Traditional Chinese and preserves the English transcript target. Completion requires all 20 guided steps; it stops at Stage 3.

## Recording and transcript provenance

- Local recording: \`paper3/2017-b2/part-b-recording.mp3\`
- Full MP3: **908.927710 s**, mono, 44.1 kHz, approximately 96 kbps
- Guided programme: **413.21–878.57 s** (**465.36 s / 7:45.36**)
- Audio SHA-256: \`3ff30f329e83b04488bab941d485be6c6387446ed11867fba861f6e7f105d213\`
- Existing English transcript: \`recording-transcript-source.js\`, SHA-256 \`7b00b1424639e1f4d0bfccec9635514d5beb8e38b1bf6ac0e230d89cc456dda9\`
- Timing method: existing website Part B segment alignment was checked against the supplied MP3; each automatic stop uses the aligned answer-segment endpoint with event-drift tolerance.
- All **92 aligned English rows** now have a contextual Traditional Chinese learner translation. It is an instructional translation authored on 2026-11-22, not an official HKEAA transcript; the timestamped English source remains authoritative.

## Authentic note-sheet fields

${fields}

Task C has no recording cue. Jade Islands facts/problems remain listening-only notes.

## Complete cue ledger

All times below are absolute seconds in the original MP3. \`playbackStart\` intervals are continuous; \`replayStart\` may overlap the previous interval to provide listening context.

${cueLedger()}

## Correction and rejected-information audit

| Branch | Keep | Reject / defer | Teaching decision |
| --- | --- | --- | --- |
| Nature park | 70% final commitment | Consultants' earlier 50% proposal | Listen beyond the first number; Norman explicitly replaces it. |
| Vegetation wall | vegetation = trees/plants | Charlie's “vegetables” mishearing | Preserve the corrected technical term and its noise/light function. |
| Golden Flower transport | no vehicles or roads; walking paths only | Jade Islands' underground road/rail arrangement | Similar traffic topics belong to different developments and fields. |
| Mall waterfall | original plan: 40 metres | Any later 30-metre redesign detail | Stage 3 records the recording only; later document correction belongs to Stage 4. |
| UK precedent | clouds → electricity disruption → power failure | vague “there was a problem” | Keep the complete causal chain. |
| Prevention promise | DPP says it learnt and will avoid a repeat | invented technical fix | The recording provides no method; do not import later Data File evidence. |

## State and accessibility

- Saved-state schema 3 persists stable step ID, completed/visited work, heard cue IDs, generated and learner notes, bilingual transcript display, bookmarks, spotlight, cue pins, playback rate and audio currentTime.
- Re-entry never autoplays. Timeline, Cue Replay and cue-pin rewinds remove future heard cues and generated notes. Forward seeking immediately reconciles every passed cue and restores the corresponding authentic note-field entries.
- Pause invalidates any outstanding browser play request, so a delayed media promise/event cannot restart playback after the learner has paused.
- Play, pause, replay, Previous, Next, speed, timeline, pins, bookmarks and transcript rows are keyboard-accessible.
- Live status text announces play/pause and cue stops without relying on colour. Reduced-motion mode removes typing/scroll animation.
- Spotlight and non-spotlight modes are both usable; non-spotlight has no dark mask.

## Acceptance evidence (2026-11-22)

- Browser matrix: all 16 cue endpoints passed at **0.75×, 1×, 1.25×, 1.5×, 1.75× and 2×**. Local startup-buffer observations were repeated after \`readyState=4\`; every repeat stopped at the exact endpoint and produced no console warning/error.
- End-to-end: **20/20** completed, 16/16 cues heard; reload restored the final step at 878.57 s, paused.
- Reload: first (Cue 1), middle (Cue 8) and final (Cue 16) restored by stable ID with the correct endpoint and no autoplay.
- Interaction: manual pause held position across delayed media events; Normal Play resumed forward; Cue Replay and cue-pin rewind both removed downstream cue state and notes; Previous during Cue 2 rewound Cue 1 and removed its future note; Next stayed gated until the active cue was heard.
- Transcript: all 92 English rows have line-matched Traditional Chinese; the comparison toggle preserves English, speaker separation and learner-controlled scrolling. Cue highlight and rejection ink apply to English text only, never the Chinese comparison line.
- Direct navigation: Parts 1 (44 steps), 2 (16 steps) and 3 (20 steps) remain directly accessible. Parts 1 and 2 retained their positions and controls.
- Terminal boundary: Stage 3 completion remained in Stage 3; Stages 4 and 5 stayed disabled/unimplemented.
- Localhost server: permanent LaunchAgent returns \`206 Partial Content\` and \`Accept-Ranges: bytes\`, so MP3 cue seeking works.
- Static audit: \`node tools/paper3/check-2017-b2-stage3.mjs\` passes; controller/data syntax checks pass; compliance verifier is recorded in the compliance report.

## Screenshot evidence captured

Wide-desktop browser captures were visually inspected for: first step and floating controls; forward seek with restored notes; both persistent listening-only heading strikes; bilingual transcript view; English-only rejection ink; representative non-spotlight mode; and final 20/20 completion.

## Known limitations / timing uncertainty

- Cue confidence is **high**, based on the existing timestamped transcript plus actual MP3 playback. The alignment is segment-level rather than word-level; replay margins therefore begin several seconds before the target phrase.
- Traditional Chinese is a professionally authored contextual learning translation aligned row by row to the supplied English transcript; in any discrepancy, use the English recording and transcript as authoritative.
- A cold localhost media request may briefly buffer after an aggressive programmatic seek. The production controller waits for real media progress and does not falsely mark the cue; normal learner playback is unaffected.
- Browser progress is local to that browser profile and is not a submission or grade.

## Concise Part 4 plan (not implemented)

After user approval, Stage 4 should audit the 2017 Data File/Fact File sentence by sentence, preserve the Stage 2 classifications and Stage 3 notes, map evidence to Tasks A/B/C with stable IDs, resolve provisional recording items such as the waterfall design only from authoritative 2017 documents, add reversible saved projections and stop before model writing. No Part 4 work was started here.
`;
}

function sourceMapDoc() {
  const rows = data.steps.map((step, index) => {
    const cue = step.cueId ? cueById.get(step.cueId) : null;
    const cueId = cue?.id || '—';
    const timestamp = cue ? `${time(cue.sourceStart)}–${time(cue.endpoint)} (stop ${time(cue.endpoint)})` : '—';
    const quote = cue?.quote || (step.kind === 'orientation' ? 'Four authentic page-3 note headings' : step.kind === 'controls' ? 'Normal Play / Cue Replay / seek reconciliation contract' : step.kind === 'verification' ? 'Verify all four authentic note fields' : 'Stage 3 terminal boundary');
    const field = cue?.field || (step.kind === 'orientation' ? '3-1 to 3-4' : '—');
    const target = cue?.transcriptTarget || '—';
    const dataLine = cue ? lineOf(`id:'${cue.id}'`) : lineOf(`{id:'${step.id}'`);
    return `| ${index + 1} | \`${step.id}\` | ${step.kind} | ${cueId === '—' ? '—' : `\`${cueId}\``} | ${timestamp} | ${md(quote)} | ${md(field)} | ${target === '—' ? '—' : `\`${target}\``} | \`paper3/2017-b2/super-curation-stage3-data.js:${dataLine}\`; \`paper3/2017-b2/super-curation.js\` |`;
  });
  const transcriptRows = data.transcriptSegments.map(segment => {
    const cue = data.podcastCues.find(item => item.transcriptTarget === segment.id);
    return `| \`${segment.id}\` | ${time(segment.start)}–${time(segment.end)} | ${md(segment.speaker)} | ${md(segment.text)} | ${md(segment.zh)} | ${cue ? `\`${cue.id}\`` : '—'} |`;
  });
  return `# 2017 B2 Stage 3 step-to-source mapping

This ledger covers every one of the **20 guided Stage 3 steps**. Times are absolute seconds in the original MP3. The 92 bilingual transcript rows are mapped separately because they are a reference surface, not guided steps.

| Step | Stable step ID | Kind | Cue ID | Audio timestamp | Exact quotation / source focus | Note field | Transcript target | Implementation location |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
${rows.join('\n')}

## Bilingual transcript ledger

The English text is the timestamped source. Traditional Chinese is the contextual learner translation; it does not replace the English authority.

| Transcript row | Audio timestamp | Speaker | English source | Traditional Chinese | Answer cue |
| --- | --- | --- | --- | --- | --- |
${transcriptRows.join('\n')}

## Shared implementation locations

- Transcript segmentation, translation and speaker/task/rejected roles: \`paper3/2017-b2/super-curation-stage3-data.js\`
- Cue ledger and continuous playback intervals: \`paper3/2017-b2/super-curation-stage3-data.js\`
- State schema/migration: \`paper3/2017-b2/super-curation.js:11\`
- Seek reconciliation, cue stop, note projection and replay: \`paper3/2017-b2/super-curation.js\`
- Bilingual transcript toggle, English-only cue highlight and English-only rejection ink: \`paper3/2017-b2/super-curation.js\`; \`paper3/2017-b2/super-curation.css\`
- Completion gating: \`paper3/2017-b2/super-curation.js\`
`;
}

const mode = process.argv[2];
if (mode === 'implementation') process.stdout.write(implementationDoc());
else if (mode === 'mapping') process.stdout.write(sourceMapDoc());
else throw new Error('Use: implementation | mapping');
