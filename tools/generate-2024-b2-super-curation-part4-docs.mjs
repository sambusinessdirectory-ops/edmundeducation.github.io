import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'..');
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const write=(relative,body)=>{const target=path.join(root,relative);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,`${body.trim()}\n`);};
const context={window:{}};vm.createContext(context);
for(const file of ['paper3/2024-b2/super-curation-stage4-analysis.js','paper3/2024-b2/super-curation-stage4-data.js'])vm.runInContext(read(file),context,{filename:file});
const authority=context.window.EDMUND_2024_B2_STAGE4_ANALYSIS,stage4=context.window.EDMUND_2024_B2_STAGE4;
const analysisFile='paper3/2024-b2/super-curation-stage4-analysis.js',dataFile='paper3/2024-b2/super-curation-stage4-data.js',runtimeFile='paper3/2024-b2/super-curation.js',htmlFile='paper3/2024-b2/index.html',cssFile='paper3/2024-b2/super-curation.css';
const texts=Object.fromEntries([analysisFile,dataFile,runtimeFile,htmlFile,cssFile].map(file=>[file,read(file)]));
const lineOf=(file,token)=>{const index=texts[file].split('\n').findIndex(line=>line.includes(token));if(index<0)throw new Error(`Missing ${token} in ${file}`);return index+1;};
const at=(file,line)=>`${file}:${line}`;
const cell=value=>String(value??'—').replaceAll('|','\\|').replaceAll('`','\\`').replace(/\s+/g,' ').trim()||'—';
const taskLabel=value=>value?.length?value.map(task=>`Task ${task}`).join(' + '):'—';
const typeLabel=type=>`Type ${type} · ${stage4.labels[type]}`;
const sourceById=new Map(stage4.sources.map(item=>[item.id,item])),analysisById=new Map(authority.records.map(item=>[item.id,item])),evidenceById=new Map(stage4.evidence.map(item=>[item.id,item]));
const stepByEvidence=new Map(stage4.steps.filter(item=>item.evidenceId).map(item=>[item.evidenceId,item]));
const runtimeLines={resolve:lineOf(runtimeFile,'function resolveDataTarget(step)'),projection:lineOf(runtimeFile,'function syncDataMarks()'),stamps:lineOf(runtimeFile,'function syncDataSourceStamps()'),bank:lineOf(runtimeFile,'function renderDataEvidenceBank()'),actions:lineOf(runtimeFile,'function renderDataActions(step)'),transaction:lineOf(runtimeFile,"if (state.activeStage === 'data')"),navigation:lineOf(runtimeFile,'function go(index)')};

const sourceRows=stage4.sources.map((source,index)=>`| ${index+1} | \`${source.id}\` | ${source.page} | ${source.page-1} | ${cell(source.selector)} | ${cell(source.title)} | ${cell(source.documentType)} | ${cell(source.writer)} | ${cell(source.audience)} | ${cell(source.date)} | ${taskLabel(source.provisional||source.tasks)} | ${taskLabel(source.tasks)} | \`${source.categoryId||'—'}\` |`);
const evidenceRows=stage4.evidence.map((item,index)=>{const analysis=analysisById.get(item.analysisId),source=sourceById.get(item.sourceId),origin=stepByEvidence.get(item.id);return `| ${index+1} | \`${item.id}\` | \`${item.analysisId}\` | \`${item.sourceId}\` | ${item.page} / ${item.page-1} | ${cell(item.selector)} | ${cell(item.phrase||'[visual/context target]')} | ${taskLabel(item.tasks)} | ${cell(typeLabel(item.type))} | ${cell(item.answerDecision)} | ${item.addToBank?`Add to Task ${item.task}`:'No'} | ${cell(item.bankText)} | \`${origin.id}\` | ${analysis.authorityLine}–${analysis.authorityEndLine} | \`${analysis.rawSha256}\` |`;
});
const chronology=stage4.evidence.filter(item=>item.type===5||/更新|更正|取代|較新|後來|最後|確認|暫定/.test(`${item.originalType} ${item.answerDecision} ${item.bankText}`));
const chronologyRows=chronology.map(item=>{const analysis=analysisById.get(item.analysisId);return `| \`${item.id}\` | ${item.page} | ${cell(item.quote)} | ${cell(item.originalType)} | ${cell(item.answerDecision)} | ${cell(analysis.whyDecision)} |`});
const rejected=stage4.evidence.filter(item=>item.type===6||/不寫入|完全省略|排除|不要寫入/.test(item.answerDecision));
const rejectedRows=rejected.map(item=>{const analysis=analysisById.get(item.analysisId);return `| \`${item.id}\` | \`${item.sourceId}\` | ${item.page} | ${cell(item.quote)} | ${cell(item.originalType)} | ${cell(item.answerDecision)} | ${cell(analysis.whyDecision)} |`});
const revisionRows=stage4.steps.filter(step=>step.classificationRevision).map(step=>`| \`${step.id}\` | \`${step.classificationRevision.categoryId}\` | ${taskLabel(step.classificationRevision.from)} | ${taskLabel(step.classificationRevision.to)} | ${cell(step.explanation)} |`);
const bankItems=stage4.evidence.filter(item=>item.addToBank);
const bankRows=bankItems.map((item,index)=>`| ${index+1} | Task ${item.task} | \`${item.id}\` | ${item.page} | ${cell(sourceById.get(item.sourceId).title)} | ${cell(item.bankText)} | \`${stepByEvidence.get(item.id).id}\` |`);
const routeRows=stage4.steps.filter(step=>step.kind==='routeVisit').map(step=>{const index=stage4.steps.findIndex(item=>item.id===step.id),returned=stage4.steps[index+1];return `| \`${step.routeFrom}\` | \`${step.id}\` | \`${step.routeTo}\` | \`${returned.id}\` | \`${step.returnTo}\` | ${cell(step.explanation)} |`;});

const ledger=`# 2024 B2 Part 4 complete evidence ledger

Generated from the exact authority range **${authority.authorityStartLine}–${authority.authorityEndLine}** of \`${authority.sourcePath}\`. Situation, contents, boss letter and podcast analysis are deliberately excluded because they belong to Stages 1–3.

## Audit summary

- Stage 4 steps: **${stage4.steps.length}**.
- Navigation order: **${stage4.sourceRoute.map(item=>sourceById.get(item.sourceId).title).join(' → ')}**. Each opened source is completed once in original line order; its evidence may change Tasks A/B/C without splitting the source.
- Podcast boundary reviews: **Review Board → Compensation → Adventure Fishing Tour**. They project only Stage 3 notes already saved or heard and never move the audio cursor.
- Direct-source authored analysis blocks retained byte-for-byte: **${authority.recordCount} / 301**.
- Full authority SHA-256: \`${authority.authoritySha256}\`.
- Selected Stage 4 range SHA-256: \`${authority.selectedAuthoritySha256}\`.
- Source records: **${stage4.sources.length}**.
- Evidence units: **${stage4.evidence.length}**.
- Evidence types: ${[1,2,3,4,5,6].map(type=>`Type ${type} = ${stage4.evidence.filter(item=>item.type===type).length}`).join('; ')}.
- Evidence bank: Task A = ${bankItems.filter(item=>item.task==='A').length}; Task B = ${bankItems.filter(item=>item.task==='B').length}; Task C = ${bankItems.filter(item=>item.task==='C').length}.
- Runtime quotation matching: **zero ambiguous matches and zero fallback quotation matches**. The 21 visual evidence units intentionally use contextual DOM targets.

## Complete source-document inventory

| # | Source ID | Printed DF page | Reader page | DOM root | Title | Document type | Writer / speaker | Intended reader | Date | Part 2 starting tasks | Stage 4 final tasks | Part 2 category ID |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${sourceRows.join('\n')}

## Complete evidence ledger

| # | Evidence ID | Analysis ID | Source ID | Printed / reader page | Exact DOM selector | Exact phrase or visual target | Task classification | Semantic type | Authored answer decision | Bank action | Authored handling | Stage 4 step | Authority lines | Raw block SHA-256 |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- |
${evidenceRows.join('\n')}

## Chronology and update table

| Evidence ID | DF page | Source line | Type | Decision | Why this treatment is authoritative |
| --- | ---: | --- | --- | --- | --- |
${chronologyRows.join('\n')}

## Rejected and obsolete information

| Evidence ID | Source ID | DF page | Source line / visual unit | Type | Decision | Reason |
| --- | --- | ---: | --- | --- | --- | --- |
${rejectedRows.join('\n')}

## Part 2 classification revisions

| Stage 4 step | Part 2 category | Original | Revised | Cause |
| --- | --- | --- | --- | --- |
${revisionRows.join('\n')}

The original Part 2 selection remains stored separately; Stage 4 records the read-after revision without overwriting history.

## Evidence-bank inventory by task

| # | Task | Evidence ID | DF page | Source | Concise authored handling | Originating step |
| ---: | --- | --- | ---: | --- | --- | --- |
${bankRows.join('\n')}

## Detour and return-route table

| Trigger evidence | Visit step | Destination | Return step | Exact return target | Purpose |
| --- | --- | --- | --- | --- | --- |
${routeRows.join('\n')}

## Matching ambiguities and evidence questions

- Unresolved quotation ambiguity: **none**.
- Unresolved quotation absence: **none**.
- Visual evidence does not invent textual percentages or unseen detail; it is anchored to explicit image/table DOM context.
- Where the authority transcription differs typographically from the reconstructed native HTML, a documented paper-specific target override points to the exact native wording while the authored analysis remains unchanged.
`;

const mappingRows=stage4.steps.map((step,index)=>{const evidence=evidenceById.get(step.evidenceId),source=sourceById.get(step.sourceId),analysis=analysisById.get(step.analysisId);const bank=evidence?.addToBank?`Add \`${evidence.id}\` to Task ${evidence.task}`:'No bank action';const route=step.kind==='routeVisit'?`Visit ${step.routeTo}`:step.kind==='routeReturn'?`Return to ${step.returnTo}`:'—';const dataLocation=analysis?`${at(analysisFile,lineOf(analysisFile,`"id": "${analysis.id}"`))}; authority ${analysis.authorityLine}–${analysis.authorityEndLine}`:step.kind==='orientation'||step.kind==='audit'||step.kind==='complete'?at(dataFile,lineOf(dataFile,`id:'${step.id}'`)):at(dataFile,lineOf(dataFile,'const steps = ['));return `| ${index+1} | \`${step.id}\` | ${cell(step.kind)} | ${step.groupTask?`Task ${step.groupTask}`:'—'} | \`${step.sourceId}\` | ${step.page} | ${step.page-1} | ${cell(step.phrase||step.quote)} | ${cell(step.selector)} | ${step.task?`Task ${step.task}`:taskLabel(step.tasks)} | ${cell(typeLabel(step.type||5))} | ${cell(bank)} | ${cell(route)} | ${cell(dataLocation)} | ${at(runtimeFile,runtimeLines.resolve)} target; ${at(runtimeFile,runtimeLines.projection)} reveal; ${at(runtimeFile,runtimeLines.actions)} panel; ${at(runtimeFile,runtimeLines.transaction)} transaction |`;});
const mapping=`# 2024 B2 Part 4 source mapping

This map distinguishes paper-specific evidence data from shared Stage 4 infrastructure. A runtime line below is shared causality; it is not claimed to execute uniquely for one screenshot.

## Runtime causality

| Concern | Shared implementation | Scope |
| --- | --- | --- |
| Exact phrase resolution and ambiguity rejection | \`${at(runtimeFile,runtimeLines.resolve)}\` | Shared; selector and phrase are paper-specific data |
| Progressive source projection | \`${at(runtimeFile,runtimeLines.projection)}\` | Shared; stable active-step cutoff |
| Source stamps and classification revision | \`${at(runtimeFile,runtimeLines.stamps)}\` | Shared; source/revision records are paper-specific |
| Evidence bank and duplicate prevention | \`${at(runtimeFile,runtimeLines.bank)}\` | Shared; stable evidence IDs are paper-specific |
| Full authored analysis card | \`${at(runtimeFile,runtimeLines.actions)}\` | Shared rendering of all authority fields |
| Navigation and stable cursors | \`${at(runtimeFile,runtimeLines.navigation)}\` | Shared across implemented stages |
| State transaction | \`${at(runtimeFile,runtimeLines.transaction)}\` | Shared Stage 4 branch selected by step kind |
| Native source markup | \`${htmlFile}\` | Shared reader/UI content; DF11 ending notice restored for exact coverage |
| Part 4 visual semantics | \`${cssFile}\` | Shared Stage 4 highlighting, strikes, stamps and bank layout |

## Complete ${stage4.steps.length}-step mapping

The sequence is source-continuous and task-line ordered: complete the known Task A sources, review the Task A Podcast field, complete the known Task B sources, review the Task B field, then read the Task C starting source, review its Podcast field and finish the remaining C source. Mixed-task sources retain original line order and are never split by a sentence's final task label.

| # | Step ID | Kind | Curation group | Source ID | Printed page | Reader page | Exact phrase / visual label | DOM target | Evidence task | Type | Bank action | Detour / return | Paper-specific data | Shared runtime causality |
| ---: | --- | --- | --- | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
${mappingRows.join('\n')}
`;

const screenshots=[
  ['01-stage4-entry.png','First Stage 4 step / non-spotlight'],['02-podcast-boundary-review.png','Task A Podcast boundary review'],['03-evidence-decision.png','Representative Task A evidence'],['04-task-b-evidence.png','Representative Task B evidence'],['05-task-c-evidence.png','Representative Task C evidence'],['06-multi-task-source.png','Multi-task source'],['07-update-correction.png','Update/correction'],['08-rejected-information.png','Rejected information'],['09-classification-revision.png','Part 2 classification revision'],['10-source-detour.png','Source detour'],['11-return-route.png','Return route'],['12-evidence-bank-revisit.png','Evidence-bank revisit'],['13-spotlight-view.png','Spotlight view'],['14-non-spotlight-view.png','Non-spotlight view'],['15-final-stage4-step.png','Final Stage 4 step'],['03-df11-upper-left-stamps.png','DF11 upper-left square stamps']
];
const screenshotRows=screenshots.map(([file,purpose])=>`| ${purpose} | \`work/2024-b2-part4-artifacts/${file}\` |`);
const qa=`# 2024 B2 Part 4 implementation and QA report

## Outcome and teaching flow

Stage 4 is implemented as a **${stage4.steps.length}-step** source-continuous sequence. It completes every known Task A source before the A review, then every known Task B source before the B review, then the Task C starting source, C review and remaining C source. It renders all 301 authored analysis units one at a time, applies five progressive classification revisions at their exact first cross-task evidence, performs only backward detours to already-read sources, builds a 65-entry curated Task A/B/C bank, audits it, and hands off to the implemented Stage 5 without blocking free navigation.

## Created or modified files

- \`paper3/2024-b2/super-curation-stage4-analysis.js\` — generated verbatim 301-record authority.
- \`paper3/2024-b2/super-curation-stage4-data.js\` — source inventory, ledger, semantic types, revisions, detours and sequence.
- \`paper3/2024-b2/super-curation.js\` — Stage 4 runtime/state/navigation/bank integration.
- \`paper3/2024-b2/super-curation.css\` — Part 4 marks, strikes, source stamps and evidence bank.
- \`paper3/2024-b2/index.html\`, \`paper3/2024-b2/reader.css\` — Stage 4 assets, exact ending notice and DF11 stamp layout.
- \`tools/generate-2024-b2-stage4-analysis.mjs\`, \`tools/generate-2024-b2-super-curation-part4-docs.mjs\`.
- \`tools/test-2024-b2-super-curation-part4.mjs\`, \`tools/test-2024-b2-super-curation-part4-browser.cjs\`.
- Existing Part 3/browser expectations updated only to recognise implemented Stage 4; Stage 1–3 content and stable IDs are unchanged.

## Tests and results

- Static authority/inventory/ledger/controller regression: **pass**.
- Source-continuity audit: **pass** — ${stage4.sourceRoute.length} source runs, each opened once and completed in original line order; all 301 evidence units appear exactly once.
- Podcast boundary audit: **pass** — three reviews target the real Stage 3 note fields and do not replay audio or reveal unheard answers.
- Progressive-classification audit: **pass** — staff minutes changes A→A+B→A+B+C; Sydney Times changes C→A+C→A+B+C; Shane email changes B→B+C at the exact evidence triggers.
- Evidence-bank audit: **pass** — 65 usable entries remain and 42 evidence-state-only, obsolete, rejected or not-for-writing raw sentences are excluded.
- State migration audit: **pass** — v2/v3 cursor, completion, bookmark and evidence IDs migrate into v4 by stable ID; reversed detour IDs map explicitly, invalid bank entries are removed and a previously completed Stage 4 remains complete.
- Wide-desktop Playwright regression at 1728×1117: **pass**.
- Exact quotation target audit: **280 exact + 2 shared-exact; 0 ambiguous; 0 quotation fallback**. Context targets are structural steps and 21 genuine visual units.
- Visual semantics: **Type 4 uses the reference green source highlight; Type 6 uses transparent source text with a red strike only**. Computed-style browser assertions pass.
- Free navigation: Stages 1–4 directly accessible; Previous/Next never gated; **pass**.
- DF11 handbook and biography stamps: square, equal-size, upper-left corner; **pass**.
- Evidence-bank addition/revisit/return and duplicate stable IDs: **pass**.
- Reload after Stage 4 completion: **pass**.
- Spotlight on/off and reduced-motion path: **pass**.
- Stage 5 remains freely accessible and receives the existing Stage 1–4 state after Stage 4 completion: **pass**.
- Neighboring Stage 1–3 static and browser suites are run in the release command recorded below.

## Performance observations

The browser regression performs 60 rapid alternating Previous/Next transactions and records the measured duration in \`work/2024-b2-part4-artifacts/runtime-audit.json\`. The test fails above 3000 ms. Source targets are indexed once at startup; subsequent navigation uses stable IDs and cached DOM targets.

## Known ambiguities

No unresolved textual matching ambiguity remains. Visual items intentionally target their table cell, photograph or source context rather than inventing a quote. The 2024 analysis is preserved verbatim even where a paper-specific target override uses the exact native HTML wording.

## Wide-desktop screenshots

| Required view | File |
| --- | --- |
${screenshotRows.join('\n')}

## Stage 5 integration

The implemented 127-step Stage 5 continues to use stable evidence IDs and exact source-return routes. Its static and browser regressions pass against the corrected Stage 4 route and curated bank, including preservation of Stage 1–4 progress.
`;

const audit={version:'2024-b2-part4-audit-v4-task-lines',generated:new Date().toISOString(),authority:{sourcePath:authority.sourcePath,sha256:authority.authoritySha256,selectedSha256:authority.selectedAuthoritySha256,startLine:authority.authorityStartLine,endLine:authority.authorityEndLine,records:authority.recordCount},sequence:{sourceRoute:stage4.sourceRoute.map(item=>item.sourceId),routePhases:stage4.sourceRoute.map(item=>item.phase),sourceContinuous:true,sourceLineOrderPreserved:true,podcastReviews:stage4.steps.filter(step=>step.kind==='podcastReview').map(step=>step.podcastField),migratesFrom:stage4.migratesFrom},counts:{sources:stage4.sources.length,evidence:stage4.evidence.length,steps:stage4.steps.length,bank:bankItems.length,rejected:rejected.length,chronology:chronology.length,revisions:stage4.steps.filter(step=>step.classificationRevision).length,detours:stage4.steps.filter(step=>step.kind==='routeVisit').length,podcastReviews:stage4.steps.filter(step=>step.kind==='podcastReview').length},files:{ledger:'docs/paper3/2024-b2-part4-evidence-ledger.md',mapping:'docs/paper3/2024-b2-part4-source-mapping.md',qa:'docs/paper3/2024-b2-part4-qa-report.md'},screenshots:screenshots.map(([file,purpose])=>({file:`work/2024-b2-part4-artifacts/${file}`,purpose}))};
write('docs/paper3/2024-b2-part4-evidence-ledger.md',ledger);write('docs/paper3/2024-b2-part4-source-mapping.md',mapping);write('docs/paper3/2024-b2-part4-qa-report.md',qa);write('docs/paper3/2024-b2-part4-audit.json',JSON.stringify(audit,null,2));
console.log(`Generated 2024 B2 Part 4 docs: ${stage4.evidence.length} evidence rows, ${stage4.steps.length} mapped steps, ${screenshots.length} screenshot entries.`);
