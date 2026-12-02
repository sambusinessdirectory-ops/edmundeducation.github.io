const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const paper = path.join(root, 'paper3/2022-b2');
const docs = path.join(root, 'docs/paper3');

function load(file, globalName) {
  const sandbox = {};
  sandbox.window = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(paper, file), 'utf8'), sandbox, { filename: file });
  return sandbox[globalName];
}

const curation = load('curation-data.js', 'EDMUND_2022_B2_CURATION');
const analysis = load('sentence-analysis-data.js', 'EDMUND_2022_B2_ANALYSIS');
const cues = curation.podcast.cues;

const bands = [
  { from: 136, to: 141, section: 'Awards', start: 0, end: 54.8 },
  { from: 142, to: 153, section: 'Products and services', start: 54.8, end: 182.8 },
  { from: 154, to: 160, section: 'History', start: 182.8, end: 272.8 },
  { from: 161, to: 163, section: 'Jobs', start: 272.8, end: 349.8 },
  { from: 164, to: 173, section: '3D projections and neon', start: 349.8, end: 443.5 },
];

function speaker(record) {
  const source = Number(record.provenance?.sourceRecord);
  const part = Number(record.id.match(/-(\d{2})$/)?.[1] || 1);
  const fixed = {
    136: 'Julia', 137: part === 1 ? 'Pris' : 'Rick', 138: 'Julia', 139: 'Pris',
    140: 'Julia', 141: 'Rick', 142: 'Julia', 144: 'Rick', 145: part <= 2 ? 'Julia' : part === 3 ? 'Rick' : 'Julia',
    146: 'Julia', 147: 'Rick', 148: part === 1 ? 'Julia' : 'Rick', 149: 'Julia', 150: 'Pris',
    151: 'Julia', 152: 'Rick', 153: part <= 3 ? 'Julia' : 'Rick', 154: 'Julia', 155: 'Pris',
    156: 'Julia', 157: 'Pris', 158: 'Rick', 159: 'Pris', 160: 'Pris', 161: 'Julia',
    162: 'Pris', 163: part <= 5 ? 'Julia' : 'Pris', 164: 'Julia', 165: 'Pris', 166: 'Rick',
    167: 'Julia', 168: 'Pris', 169: 'Pris', 170: 'Pris', 171: 'Rick', 172: 'Pris', 173: 'Julia',
  };
  return fixed[source] || 'Speaker';
}

const transcript = [];
for (const band of bands) {
  const records = analysis.records.filter((record) => {
    const source = Number(record.provenance?.sourceRecord);
    return record.section === 'podcast' && source >= band.from && source <= band.to;
  });
  const totalWeight = records.reduce((sum, record) => sum + Math.max(12, record.quote.length), 0);
  let elapsedWeight = 0;
  for (const record of records) {
    const start = band.start + (band.end - band.start) * (elapsedWeight / totalWeight);
    elapsedWeight += Math.max(12, record.quote.length);
    const end = band.start + (band.end - band.start) * (elapsedWeight / totalWeight);
    transcript.push({
      id: record.id,
      section: band.section,
      start,
      end,
      speaker: speaker(record),
      type: record.type,
      status: record.answerStatus,
      quote: record.quote,
    });
  }
}

if (transcript.length !== 97) throw new Error(`Expected 97 atomic transcript records; found ${transcript.length}`);

const fields = {
  '3-1': 'Awards',
  '3-2': 'Products and Services of Shiny Diamond Lighting Ltd',
  '3-3': 'History of Shiny Diamond Lighting Ltd',
  '3-4': 'Jobs at Shiny Diamond Lighting Ltd',
  '3-5': '3D Projections and Neon',
};

const cueEvidence = {
  opening: {
    quoteIds: ['2022-podcast-136-01'],
    speakers: 'Julia',
    decision: 'Orientation only',
    rejected: 'None; identifies host and guests rather than an answer.',
  },
  awards: {
    quoteIds: ['2022-podcast-139-01', '2022-podcast-141-03'],
    speakers: 'Pris / Rick',
    decision: 'Final award evidence',
    rejected: 'None; “last year” is resolved to the named 2021 Neon Award.',
  },
  products: {
    quoteIds: ['2022-podcast-144-04', '2022-podcast-145-03', '2022-podcast-147-03', '2022-podcast-150-02', '2022-podcast-152-01'],
    speakers: 'Julia / Pris / Rick',
    decision: 'Final note-sheet details; not B2 writing evidence',
    rejected: 'Earlier unchecked small-size wording is superseded by the repeated 34 cm × 20 cm confirmation.',
  },
  'history-start': {
    quoteIds: ['2022-podcast-155-03', '2022-podcast-157-02', '2022-podcast-157-04'],
    speakers: 'Pris',
    decision: '1980 decision and trainer confirmed',
    rejected: '1980 is not the founding year; Pris explicitly corrects it to 1981 after training.',
  },
  'history-finish': {
    quoteIds: ['2022-podcast-157-06', '2022-podcast-160-01', '2022-podcast-160-02'],
    speakers: 'Pris',
    decision: '1981 founding and six-month training confirmed',
    rejected: 'Do not merge the current paid trainee programme with Pris’s historical training.',
  },
  jobs: {
    quoteIds: ['2022-podcast-162-03', '2022-podcast-162-05', '2022-podcast-163-06'],
    speakers: 'Pris',
    decision: 'Current recruitment details confirmed',
    rejected: 'Recruitment details belong in the listening notes, not any of the three B2 writing products.',
  },
  projections: {
    quoteIds: ['2022-podcast-165-02', '2022-podcast-166-02', '2022-podcast-166-03'],
    speakers: 'Pris / Rick',
    decision: 'Correction followed by usable Task C explanation',
    rejected: 'True science-fiction-style 3D projections do not currently exist; only 3D-like effects made with tricks are retained.',
  },
  neon: {
    quoteIds: ['2022-podcast-169-04', '2022-podcast-171-01', '2022-podcast-171-02'],
    speakers: 'Pris / Rick',
    decision: 'Task C reasons confirmed',
    rejected: 'LEDs are the comparison, not the preferred answer; customers prefer neon for its art and craft.',
  },
};

const byId = new Map(transcript.map((line) => [line.id, line]));
const esc = (value) => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');
const stamp = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds - minutes * 60).toFixed(2).padStart(5, '0')}`;
};
const overlaps = (line, cue) => line.end > cue.from && line.start < cue.at;
const cueTargets = (cue) => transcript.filter((line) => overlaps(line, cue)).map((line) => line.id);

let ledger = `# 2022 B2 Stage 3 cue ledger\n\n`;
ledger += `Status: \`AUTOMATEDLY VERIFIED · UNCERTIFIED\`\n\n`;
ledger += `The 2022 Part B podcast is the timing authority: **445.370 seconds**, MP3, SHA-256 \`${curation.podcast.sha256}\`. It was cut from \`2022 DSE Listening.mp4\` (SHA-256 \`37d0a5871616ea31587524587055ae9b50333e476a77b6a81b8cb6f6bba7b9ab\`) at 2597.90–3043.27 seconds. The remote object is \`DSE Listening - Recordings/DSE 2022 Part B.mp3\`; full remote readback matched the recorded hash.\n\n`;
ledger += `Cue endpoints below were tested against the actual MP3 by \`tools/test-2022-b2-real-audio-boundaries.cjs\`. Cue times are high-confidence transaction boundaries. The 97 sentence spans are medium-confidence navigation targets proportionally placed inside five manually verified section bands; they are not claimed as word-perfect subtitle timings.\n\n`;
ledger += `## Authentic note-sheet fields\n\n| Field | Printed heading | Page |\n|---|---|---:|\n`;
for (const [id, title] of Object.entries(fields)) ledger += `| \`${id}\` | ${title} | Data File 3 |\n`;
ledger += `\n## Cue transactions\n\n| # | Stable cue ID | Start → endpoint | Replay start | Speaker | Exact distinguishing quotation(s) | Field / note | Task | Decision / correction | Chinese teaching explanation | Transcript target(s) | Confidence |\n|---:|---|---|---|---|---|---|---|---|---|---|---|\n`;
cues.forEach((cue, index) => {
  const evidence = cueEvidence[cue.id];
  const quotations = evidence.quoteIds.map((id) => `“${byId.get(id).quote}”`).join(' / ');
  const targetIds = cueTargets(cue).map((id) => `\`${id}\``).join(', ');
  ledger += `| ${index + 1} | \`${cue.id}\` | ${stamp(cue.from)} → ${stamp(cue.at)} | ${stamp(cue.from)} | ${esc(evidence.speakers)} | ${esc(quotations)} | ${cue.field ? `\`${cue.field}\` ${fields[cue.field]} — ${cue.note}` : 'No field — orientation'} | ${cue.task || 'None'} | ${esc(evidence.decision)}; ${esc(evidence.rejected)} | ${esc(cue.help || cue.note)} | ${targetIds} | High cue boundary / medium sentence span |\n`;
});

ledger += `\n## Corrections and rejected information\n\n| Cue | Earlier, distracting or superseded information | Final answer action |\n|---|---|---|\n`;
for (const cue of cues) {
  const evidence = cueEvidence[cue.id];
  ledger += `| \`${cue.id}\` | ${esc(evidence.rejected)} | ${esc(evidence.decision)}${cue.field ? `; write only to \`${cue.field}\`` : ''}. |\n`;
}
ledger += `\n## Provenance and review status\n\n- Candidate-visible note surface: native reconstruction of Data File page 3 in \`paper3/2022-b2/index.html\`.\n- Spoken source: official recording/tapescript layer represented by the 97 \`official-recording-tapescript\` records in \`sentence-analysis-data.js\`.\n- Chinese transcript: interface-authored Traditional Chinese teaching translation from the revised benchmark analysis; it is not labelled as an official transcript.\n- Native-reader review: \`NOT RUN\`.\n- Student-without-marking-scheme review: \`NOT RUN\`.\n- Project-owner approval: \`NOT RUN\`.\n\nThe artifact therefore remains **UNCERTIFIED** even when automated checks pass.\n`;

let mapping = `# 2022 B2 Stage 3 source mapping\n\n`;
mapping += `This ledger maps every one of the **105 Stage 3 runtime steps**: 8 cue transactions followed by 97 atomic transcript-review steps. It is generated from the same cue data and atomic analysis records used by the controller.\n\n`;
mapping += `## Cue steps (8)\n\n| Runtime step | Cue ID | Audio | Exact quotation | Field | Transcript target(s) | Implementation location |\n|---|---|---|---|---|---|---|\n`;
cues.forEach((cue) => {
  const evidence = cueEvidence[cue.id];
  const quotations = evidence.quoteIds.map((id) => `“${byId.get(id).quote}”`).join(' / ');
  const targets = cueTargets(cue).map((id) => `\`${id}\``).join(', ');
  mapping += `| \`cue-${cue.id}\` | \`${cue.id}\` | ${stamp(cue.from)}–${stamp(cue.at)} | ${esc(quotations)} | ${cue.field ? `\`${cue.field}\` ${fields[cue.field]}` : 'None'} | ${targets} | \`curation-data.js → podcast.cues[${cue.id}]\`; \`super-curation-v4.js → steps.podcast / completeCue() / syncNotes() / seeked\` |\n`;
});

mapping += `\n## Atomic transcript-review steps (97)\n\n| # | Runtime step / source ID | Speaker | Approx. audio span | Exact official-tapescript excerpt | Type / answer status | Overlapping cue(s) | Field(s) | Implementation location |\n|---:|---|---|---|---|---|---|---|---|\n`;
transcript.forEach((line, index) => {
  const related = cues.filter((cue) => overlaps(line, cue));
  const cueIds = related.map((cue) => `\`${cue.id}\``).join(', ') || '—';
  const lineFields = [...new Set(related.map((cue) => cue.field).filter(Boolean))].map((id) => `\`${id}\``).join(', ') || '—';
  mapping += `| ${index + 1} | \`transcript-${line.id}\` / \`${line.id}\` | ${esc(line.speaker)} | ${stamp(line.start)}–${stamp(line.end)} | ${esc(line.quote)} | Type ${line.type} / \`${line.status}\` | ${cueIds} | ${lineFields} | \`sentence-analysis-data.js → records[${line.id}]\`; \`super-curation-v4.js → officialTranscript / transcript step / syncTranscriptMarks()\` |\n`;
});

mapping += `\n## Timing and implementation boundaries\n\n- Cue start and endpoint times come from \`paper3/2022-b2/curation-data.js\` and are exercised against the real 445.370-second MP3.\n- Sentence spans are calculated by the controller from source-record order and quote length within the five verified section bands. They support stable transcript targeting but remain medium-confidence approximations.\n- Forward seek deterministically projects every crossed cue, generated note and transcript mark. Backward seek removes later generated state while preserving learner-authored textarea text.\n- Normal Play and explicit Cue Replay remain separate; cue completion pauses once at the endpoint and does not use Next as proof of listening.\n- Stage 3 entry scrolls the main document to the authentic page-3 note sheet once. Later transcript review does not continuously fight manual document scrolling.\n- Type 6 transcript copy receives the red strike; the speaker label and Traditional Chinese teaching translation remain outside the strike wrapper.\n- Audio \`currentTime\` is intentionally **not persisted**. Stable step IDs, completed/heard cue IDs, bookmarks and display state persist; re-entry never autoplays.\n`;

fs.writeFileSync(path.join(docs, '2022_B2_STAGE3_CUE_LEDGER.md'), ledger);
fs.writeFileSync(path.join(docs, '2022_B2_STAGE3_SOURCE_MAPPING.md'), mapping);
console.log(`PASS generated cue ledger and ${cues.length + transcript.length}-step source map`);
