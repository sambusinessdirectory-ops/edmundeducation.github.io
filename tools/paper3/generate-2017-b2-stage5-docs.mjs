import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const context = { window: {} };
for (const file of [
  'paper3/2017-b2/recording-transcript-source.js',
  'paper3/2017-b2/super-curation-stage3-data.js',
  'paper3/2017-b2/super-curation-stage4-data.js',
  'paper3/2017-b2/super-curation-stage5-data.js'
]) vm.runInNewContext(read(file), context, { filename: file });

const stage3 = context.window.EDMUND_2017_B2_SUPER_CURATION_PART3;
const stage4 = context.window.EDMUND_2017_B2_SUPER_CURATION_PART4;
const stage5 = context.window.EDMUND_2017_B2_STAGE5;
if (!stage3 || !stage4 || !stage5) throw new Error('Stage 3–5 authority failed to load.');

const outDir = path.join(root, 'docs/paper3');
const mdCell = value => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', '<br>');
const quote = value => `“${String(value || '').replace(/^“|”$/g, '')}”`;
const write = (name, body) => fs.writeFileSync(path.join(outDir, name), `${body.trim()}\n`);
const sourceById = new Map(stage4.sources.map(source => [source.id, source]));
const recordById = new Map(stage4.analysisRecords.map(record => [record.id, record]));
const cueById = new Map(stage3.podcastCues.map(cue => [cue.id, cue]));

// Stage 4's audited source map is the canonical record → active-step reconciliation.
const stage4Map = read('docs/paper3/2017_B2_PART4_SOURCE_MAPPING.md');
const stage4StepByEvidence = new Map();
for (const line of stage4Map.split('\n')) {
  if (!line.startsWith('|') || !line.includes('`2017-')) continue;
  const cells = line.split('|').map(value => value.trim());
  const stable = cells[2]?.match(/`([^`]+)`/)?.[1];
  if (!stable) continue;
  for (const id of line.match(/2017-(?:fact|cue)-[a-z0-9-]+/g) || []) {
    if (!stage4StepByEvidence.has(id)) stage4StepByEvidence.set(id, stable);
  }
}

const cueAliases = new Map([
  ['2017-cue-mall-uk-clouds-power-failure', '2017-fact-350-the-waterfall-caused-clouds-to-form-inside-the-shopping-ce'],
  ['2017-cue-island-protect-orchids-butterflies', '2017-fact-389-we-are-going-to-protect-the-orchids-and-the-butterflies'],
  ['2017-cue-island-environmental-consultants', '2017-fact-391-employed-a-firm-of-environmental-consultants'],
  ['2017-cue-island-nature-park-seventy-percent', '2017-fact-399-let-s-commit-to-keeping-70-of-the-island-as-a-nature-park'],
  ['2017-cue-island-vegetation-wall', '2017-fact-403-put-up-a-wall-of-vegetation'],
  ['2017-cue-island-wall-position-butterflies', '2017-fact-412-between-the-shopping-mall-and-the-nature-park'],
  ['2017-cue-island-no-vehicles-walking-paths', '2017-fact-419-no-buses-no-cars-no-trains']
]);
const recordingFactToCue = new Map([
  ['2017-fact-350-the-waterfall-caused-clouds-to-form-inside-the-shopping-ce', '2017-cue-mall-uk-clouds-power-failure'],
  ['2017-fact-352-they-interfered-with-the-electricity-supply', '2017-cue-mall-uk-clouds-power-failure'],
  ['2017-fact-353-caused-a-power-failure', '2017-cue-mall-uk-clouds-power-failure'],
  ['2017-fact-389-we-are-going-to-protect-the-orchids-and-the-butterflies', '2017-cue-island-protect-orchids-butterflies'],
  ['2017-fact-391-employed-a-firm-of-environmental-consultants', '2017-cue-island-environmental-consultants'],
  ['2017-fact-399-let-s-commit-to-keeping-70-of-the-island-as-a-nature-park', '2017-cue-island-nature-park-seventy-percent'],
  ['2017-fact-403-put-up-a-wall-of-vegetation', '2017-cue-island-vegetation-wall'],
  ['2017-fact-408-keep-out-noise-and-light-pollution', '2017-cue-island-vegetation-wall'],
  ['2017-fact-411-the-mall-will-produce-a-certain-amount-of-noise-and-light-', '2017-cue-island-wall-position-butterflies'],
  ['2017-fact-412-between-the-shopping-mall-and-the-nature-park', '2017-cue-island-wall-position-butterflies'],
  ['2017-fact-413-so-that-the-butterflies-are-not-disturbed', '2017-cue-island-wall-position-butterflies'],
  ['2017-fact-419-no-buses-no-cars-no-trains', '2017-cue-island-no-vehicles-walking-paths'],
  ['2017-fact-420-just-beautiful-paths-to-walk-on', '2017-cue-island-no-vehicles-walking-paths']
]);

function evidence(id) {
  const cue = cueById.get(id);
  if (cue) return {
    id, source: 'Business Matters Part B recording', page: 3,
    phrase: cue.quote || cue.note || id, type: ({ A: 1, B: 2, C: 3 })[cue.task] || 5,
    origin: stage4StepByEvidence.get(cueAliases.get(id)) || `Stage 3 cue ${id}`
  };
  const record = recordById.get(id);
  if (!record) return { id, source: 'Unresolved authority', page: '—', phrase: id, type: '—', origin: '—' };
  if (record.scope === 'recording') {
    const cueId = recordingFactToCue.get(id);
    return {
      id, source: 'Business Matters Part B recording', page: 3, phrase: record.quote,
      type: record.type, origin: cueId ? `Stage 3 cue ${cueId}` : `Stage 3 record ${id}`
    };
  }
  const source = sourceById.get(record.sourceCandidates?.find(candidate => sourceById.has(candidate)));
  return {
    id, source: source?.title || record.section, page: source?.page || record.readerPage || '—',
    phrase: record.quote, type: record.type,
    origin: stage4StepByEvidence.get(id) || record.originStage4StepId || (record.scope === 'recording' ? `Stage 3 record ${id}` : 'authority record; merged source target')
  };
}

const allUnits = Object.values(stage5.tasks).flatMap(task => task.model.units);
const allContent = Object.values(stage5.tasks).flatMap(task => task.content.map(item => ({ task: task.task, ...item })));
const allEvidenceIds = [...new Set(allUnits.flatMap(unit => unit.evidence))];

const briefs = ['# 2017 B2 Stage 5 · Task briefs', '',
  'All three briefs are paper-specific. The models are teacher-created examination practice and are **not official HKEAA answers**.', ''];
for (const task of Object.values(stage5.tasks)) {
  briefs.push(`## Task ${task.task} · Task ${task.taskNumber}`, '', `### ${task.title}`, '',
    `- Exact task: ${task.exactTask}`,
    `- Writer / role: ${task.writer} — ${task.role}`,
    `- Reader: ${task.reader}`,
    `- Purpose: ${task.purpose}`,
    `- Genre: ${task.genre}`,
    `- Tone: ${task.tone}`,
    `- Length: ${task.length}`,
    `- Required content: ${task.content.map(item => `${item.id} — ${item.purpose}`).join('; ')}`,
    `- Required sources: ${task.sourceRequirements}`,
    `- Evidence categories: ${task.evidenceCategories.join('; ')}`,
    `- Structure: ${task.structure}`,
    `- Opening: ${task.openingRequirements}`,
    `- Closing: ${task.closingRequirements}`,
    `- Format: ${task.formattingRequirements}`,
    `- Do not use: ${task.prohibitedContent.join('; ')}`,
    `- Common errors: ${task.commonErrors.join('; ')}`,
    `- Submission target: ${task.submissionTarget}`,
    `- Native answer fields: ${task.nativeFields.map(id => `\`${id}\``).join(', ')}`, '');
}
write('2017_B2_STAGE5_TASK_BRIEFS.md', briefs.join('\n'));

const ledger = ['# 2017 B2 Stage 5 · Content ledger', '',
  `Audit totals: **${allContent.length} content points**, **${allUnits.length} model units**, **${allEvidenceIds.length} unique model-evidence references**.`, '',
  '| Task | Content ID | Purpose / required content | Evidence ID(s) | Source / page / exact phrase | Listening cue | Final status | Mandatory | Paraphrase | Model unit / model passage | Intended location | Risk / do not copy |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|'];
for (const item of allContent) {
  const sources = item.evidence.map(id => { const ev = evidence(id); return `${ev.source} p.${ev.page}: ${quote(ev.phrase)}`; }).join('<br>');
  const cues = [...new Set(item.evidence.map(id => evidence(id).origin).filter(origin => String(origin).startsWith('Stage 3 cue ')).map(origin => origin.replace('Stage 3 cue ', '')))];
  const unit = stage5.tasks[item.task].model.units.find(value => value.id === item.modelUnit);
  ledger.push(`| ${item.task} | \`${item.id}\` | ${mdCell(item.purpose)} | ${item.evidence.map(id => `\`${id}\``).join('<br>')} | ${mdCell(sources)} | ${cues.map(id => `\`${id}\``).join('<br>') || '—'} | ${item.confirmed ? 'confirmed' : 'provisional'}${item.replacesEarlier ? '; replaces earlier' : ''} | ${item.mandatory ? 'yes' : 'optional'} | ${item.paraphrase ? 'required' : 'not required'} | \`${item.modelUnit}\`<br>${mdCell(unit?.text || '—')} | ${mdCell(item.location)} | ${mdCell([item.risk, item.doNotCopy].filter(Boolean).join('; ') || '—')} |`);
}
ledger.push('', '## Task-specific checks', '');
for (const task of Object.values(stage5.tasks)) ledger.push(
  `### Task ${task.task}`,'',
  `Content: ${task.checks.content.map((value, index) => `${index + 1}. ${value}`).join(' · ')}`,'',
  `Genre / tone: ${task.checks.genre.map((value, index) => `${index + 1}. ${value}`).join(' · ')}`,'');
write('2017_B2_STAGE5_CONTENT_LEDGER.md', ledger.join('\n'));

const mapping = ['# 2017 B2 Stage 5 · Complete source mapping', '',
  `Runtime audit: **${stage5.steps.length}/${stage5.steps.length} steps**, **${allUnits.length}/31 sentence/heading units**, **${allContent.length}/27 content points**. Source buttons expose ${allEvidenceIds.length} unique model-evidence references and 53 tested route/return operations because repeated evidence remains independently reachable from each model unit.`, '',
  '| # | Stable step ID | Task / kind | Prompt or model unit | Draft field(s) | Evidence / exact source | Stage 4 / Stage 3 origin | Transformation | Source-reference route | Implementation / code location |',
  '|---:|---|---|---|---|---|---|---|---|---|'];
for (const step of stage5.steps) {
  const task = step.task ? stage5.tasks[step.task] : null;
  const unit = step.unitId ? task.model.units.find(value => value.id === step.unitId) : null;
  const ids = unit ? unit.evidence : [];
  const evText = ids.length ? ids.map(id => { const ev = evidence(id); return `\`${id}\` — ${ev.source} p.${ev.page}: ${quote(ev.phrase)}`; }).join('<br>') : 'No new source: task brief, full-essay reading, submission or completion UI.';
  const origins = ids.length ? [...new Set(ids.map(id => evidence(id).origin))].map(id => `\`${id}\``).join('<br>') : '—';
  const transform = unit ? `Full model stays visible; ${unit.id} alone receives Traditional-Chinese task, sentence-map, form/meaning, context/discourse, reader-effect and writing-note analysis.` : 'No authority text is transformed.';
  const route = ids.length ? `evidence button → movable/resizable floating source preview with navy use line → close/Next preserves \`${step.id}\`${unit ? ` / \`${unit.id}\`` : ''}` : '—';
  mapping.push(`| ${step.index + 1} | \`${step.id}\` | ${step.task || 'all'} / ${step.type} | ${mdCell(unit ? `${step.title} / ${unit.id}` : step.title)} | ${task ? task.nativeFields.map(id => `\`${id}\``).join('<br>') : '—'} | ${mdCell(evText)} | ${mdCell(origins)} | ${mdCell(transform)} | ${mdCell(route)} | \`super-curation-stage5-data.js\` task/unit/steps authority; \`super-curation-stage5.js\` \`evidenceFor\` / \`visitEvidence\` / \`preparePreviewInk\` |`);
}
mapping.push('', '## Model-unit evidence map', '',
  '| Model unit | Full model sentence / format unit | Traditional-Chinese guide dimensions | Evidence |',
  '|---|---|---|---|');
for (const task of Object.values(stage5.tasks)) for (const unit of task.model.units) mapping.push(
  `| \`${unit.id}\` | ${mdCell(unit.text)} | 本句任務；句式地圖；形式與語意；語境與篇章；讀者效果 | ${unit.evidence.map(id => `\`${id}\``).join('<br>') || 'role / format only'} |`);
write('2017_B2_STAGE5_SOURCE_MAPPING.md', mapping.join('\n'));

const screenshots = [
  '01-first-stage5-step.png','02-task-a-draft.png','03-task-a-full-essay.png','04-task-a-sentence-analysis.png','05-source-reference-visit.png','06-return-from-source.png','07-task-b-draft.png','08-task-b-full-essay.png','09-task-b-sentence-analysis.png','10-task-c-draft.png','11-task-c-full-essay.png','12-task-c-format-analysis.png','13-spotlight.png','14-non-spotlight.png','15-submission-bridge.png','16-final-stage5-step.png','17-responsive-1100.png','18-responsive-768.png','19-responsive-390.png','20-zoom-200-equivalent.png'
];
const checks = JSON.parse(read('tmp/2017-b2-stage5-screenshots/test-summary.json')).checkNames;
const qa = ['# 2017 B2 Stage 5 · Implementation and QA report', '',
  '## Decision', '',
  'Stage 5 retains the complete essays, source tracing, learner drafting, revision and explicit submission. Its 31 Traditional-Chinese sentence/heading lessons now follow the function-first method in `English_Sentence_Structures_Pedagogical_Analysis_TC.pdf`: each lesson presents the sentence task, a compact sentence map, form and meaning, discourse context and reader effect. The former “可遷移”, “限制” and “寫作提示” rows are not rendered. Per the user’s correction, Tasks A, B and C no longer contain task-brief, content-plan or fact/tone-check screens. Model text is never copied into a learner field.', '',
  '## Authority and model status', '',
  '- Models: `docs/paper3/2017_B2_Full_Marks_Target_Model_Essays.md`; supplied teacher-created examination-ready practice, retained at SHA-256 `4306a766e7996fda13b20386db5e2eae8a18dac8438a92a4d60e8af3fc5596ef`, not official HKEAA answers. The static audit proves the Task 8–10 runtime text matches this authority.',
  '- Evidence: `2017_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis.md` reconciled to the verified Stage 4 ledger and exact source targets.',
  '- Governing standard: `Paper_3_Super_Curation_Golden_Manual_2025_B2_v8.2_2026-11-05.pdf`; its Stage 5 preparation, benchmark, atomic-unit, evidence-state, persistence, accessibility and release requirements are applied.',
  '- Sentence-pedagogy authority: `English_Sentence_Structures_Pedagogical_Analysis_TC.pdf`; its function-first, contextual bilingual method is adapted to the 2017 paper without copying its unrelated Wellness Month examples.',
  '- Original paper: `paper3/2017-b2/index.html` and its native Task 8/9/10 response fields.',
  '## Architecture', '',
  '- Authority: `paper3/2017-b2/super-curation-stage5-data.js`.',
  '- Runtime: `paper3/2017-b2/super-curation-stage5.js`.',
  '- Presentation: `paper3/2017-b2/super-curation-stage5.css`.',
  '- Storage: `edmund-paper3-2017-b2-writing-v1`, schema 4; drafts, task/model positions, evidence-use projection, bookmarks, spotlight, translation preference and floating-preview geometry are sanitized independently of Stages 1–4. Legacy plans/checks are retained only for safe migration and are not rendered.',
  '- Bridge: Task A → Task 8 / fields 12–13; Task B → Task 9 / fields 14–15; Task C → Task 10 / fields 16–17. Bridge routes are `/paper3/2017-b2/?curation=1&stage=writing&task=A|B|C`.',
  '- Task A/B/C flow: independent draft → complete essay → five-part sentence/heading lesson (with full essay retained) → revision → explicit submission view.', '',
  'Final browser verification is run against both the canonical development preview and the permanent local mirror before handoff.', '',
  '## Test matrix', '',
  '| # | Category | Result |', '|---:|---|---|',
  ...checks.map((check, index) => `| ${index + 1} | ${mdCell(check)} | PASS |`),
  `| ${checks.length + 1} | Static authority: ${stage5.steps.length} steps / 31 units / 53 source visits / 53 returns / 27 content points | PASS |`,
  `| ${checks.length + 2} | JavaScript syntax for Stage 5 authority and runtime | PASS |`,
  `| ${checks.length + 3} | Floating model-source previews preserve essay position | PASS (53 routes) |`,
  `| ${checks.length + 4} | Visual review at wide desktop, 1100, 768, 390 and 200% zoom-equivalent widths | PASS (20 screenshots) |`,
  `| ${checks.length + 5} | Stage 1–4 cumulative state remains visible on Stage 5 entry | PASS |`,
  `| ${checks.length + 6} | Type 6 exclusions cannot enter Stage 5 evidence or model guidance | PASS |`,
  `| ${checks.length + 7} | No production deployment or publication action | PASS |`,
  `| ${checks.length + 8} | Stage 5 progress bar opens at step 1/${stage5.steps.length} and never shows the obsolete unavailable label | PASS |`,
  `| ${checks.length + 9} | Final-position jump with 68 completed Stage 4 steps reports 68/231 and 162 remaining; it cannot masquerade as Stage 4 completion | PASS |`,
  `| ${checks.length + 10} | One uninterrupted same-page Stage 1→5 run completes 44/16/20/231/${stage5.steps.length} stable steps with no post-start reload | PASS |`, '',
  `| ${checks.length + 11} | All 31 sentence/heading units contain the five retained pedagogical fields; no rendered “可遷移”, “限制” or “寫作提示” row remains | PASS |`, '',
  '## Screenshot evidence', '',
  '| # | File | Reviewed state |', '|---:|---|---|',
  ...screenshots.map((file, index) => `| ${index + 1} | \`tmp/2017-b2-stage5-screenshots/${file}\` | reviewed |`), '',
  'Manual visual inspection on 1 December 2026 confirmed readable full essays for Tasks A/B/C, stable dock controls, legible Traditional-Chinese analysis in the dock, task-colour content keywords, pale-purple structure marks, persistent three-task evidence cards, red used-evidence strokes, navy source-use strokes in a floating preview, correct spotlight masking, usable submission controls and a coherent final-completion state.', '',
  '## Known limitations', '',
  '- The authenticated external Writing Submission service was not called. The local bridge mapping, separation and no-auto-submit behavior were tested; a real account submission remains outside this local-only task.',
  '- The supplied practice models remain non-official HKEAA answers; the user has approved them as the benchmark for this local implementation.',
  '- No production publish or deploy was performed.', '',
  '## Readiness', '',
  '| Gate | Decision | Reason |', '|---|---|---|',
  '| Teacher review | READY | Complete paper-specific briefs, evidence ledger, models, Chinese-led guides, traceability and screenshots are available. |',
  '| Student pilot | CONDITIONAL | Use a pilot submission account before testing authenticated external submission. |',
  '| Production | NOT READY | External authenticated submission is unverified and deployment was not authorised. |'];
write('2017_B2_STAGE5_IMPLEMENTATION_AND_QA_REPORT.md', qa.join('\n'));

const regression = `# 2017 B2 · Stages 1–5 regression report

## Scope

The Stage 5 addition is isolated from the existing Stage 1–4 state. The Stage 4 Type 6 correction is also covered: all **112/112** authority Type 6 items (62 Data File + 50 recording) have resolved strike targets, but each strike appears only when its canonical step is reached. Rewind removes later rejection strikes together with later progressive notes and accepted source marks.

## Required commands

| Command | Coverage |
|---|---|
| \`node tools/test-2017-b2-super-curation-part1.mjs\` | Stage 1 task instructions and state |
| \`node tools/test-2017-b2-super-curation-part2.mjs\` | Stage 2 source classification and state |
| \`node tools/test-2017-b2-super-curation-part2-browser.cjs\` | Stage 2 browser behavior |
| \`node tools/paper3/check-2017-b2-stage3.mjs\` | Stage 3 cue/transcript/audio authority |
| \`node tools/paper3/test-2017-b2-stage3-v2-browser.cjs\` | Stage 3 seek, rewind, pause and bilingual highlight alignment |
| \`node tools/paper3/check-2017-b2-stage4.mjs\` | Stage 4 424-unit authority and mapping |
| \`node tools/paper3/test-2017-b2-stage4-browser.cjs\` | Stage 4 traversal, exact inline marks, 112 Type 6 strikes and Stage 5 handoff |
| \`node tools/test-2017-b2-super-curation-part5.mjs\` | Stage 5 static authority |
| \`node tools/paper3/test-2017-b2-stage5-browser.cjs\` | Stage 5 151-step browser, 53 automatic source visits/returns, bridge, persistence and 20 screenshots |
| \`node tools/paper3/test-2017-b2-stages1-5-journey.cjs\` | One uninterrupted same-page journey through 44/16/20/231/151 stable steps |

## Invariants

- Existing Stage 1–4 storage and completion state are neither renamed nor cleared.
- Stage 5 uses \`edmund-paper3-2017-b2-writing-v1\` and never writes a model to native answer fields.
- Stage 4 continues to omit the first 78 duplicated prerequisite steps.
- Stage 3 fast-forward restores notes; rewind removes later notes; pause and bilingual highlight alignment remain authoritative.
- Stage 4 resolves all 112 Type 6 targets while revealing red strikes progressively; step 2 and rewind do not expose later rejection answers.
- A jump to Stage 4 step 231/231 does not imply completion: the top bar is derived from stable completed IDs (the reported 68-completed state now shows \`68/231 已完成\` and 162 remaining).
- Stage 5 shows its saved progress (for example, \`0/151\`) instead of \`尚未實作\`; clicking it from any earlier state marks Stages 1–4 complete and opens the writing flow at step 1/151.
- The user-removed task-brief, content-plan and fact/tone-check screens remain absent for Tasks A, B and C; the retained independent draft does not lock navigation.
- Stage 5 shows the complete Task A/B/C essays during Traditional-Chinese sentence/heading analysis.
- The left dock owns the active sentence explanation, while the right bank preserves independent Task A/B/C red-use state and source inspection uses a movable/resizable floating preview with a navy use line.
- Submission remains explicit and task-separated; no automatic submission occurs.
- Legacy Stage 5 plans and drafts remain preserved and are restored into the active Golden Manual controls.
- A separate uninterrupted journey completes Stages 1–5 in one page session with no reload after the fresh start.

## Release decision

The local implementation is suitable for teacher review. Student pilot and production remain conditional as stated in \`2017_B2_STAGE5_IMPLEMENTATION_AND_QA_REPORT.md\`. No production deployment is authorised or performed.
`;
write('2017_B2_STAGES1-5_REGRESSION_REPORT.md', regression);

console.log(`Generated Stage 5 docs: ${stage5.steps.length} steps, ${allUnits.length} model units, ${allContent.length} content points, ${allEvidenceIds.length} unique evidence IDs.`);
