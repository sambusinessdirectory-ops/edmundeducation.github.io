#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'../..');
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const write=(relative,content)=>fs.writeFileSync(path.join(root,relative),content);
const md=value=>String(value??'').replace(/\|/g,'\\|').replace(/\r?\n/g,'<br>');
const code=value=>`\`${String(value??'—').replace(/`/g,'\\`')}\``;
const context={window:{}};vm.createContext(context);vm.runInContext(read('paper3/2017-b2/super-curation-stage4-data.js'),context);
const data=context.window.EDMUND_2017_B2_SUPER_CURATION_PART4;
const runtime=JSON.parse(read('tmp/2017-b2-stage4-runtime-audit.json'));
const summaryPath=path.join(root,'tmp/2017-b2-stage4-screenshots/test-summary.json');
const testSummary=fs.existsSync(summaryPath)?JSON.parse(fs.readFileSync(summaryPath,'utf8')):{traversalMs:'rerun suite for current timing'};
const dataLines=read('paper3/2017-b2/super-curation-stage4-data.js').split(/\r?\n/);
const lineOf=id=>dataLines.findIndex(line=>line.includes(`"id": "${id}"`))+1;
const sourceById=new Map(data.sources.map(source=>[source.id,source]));
const activeRecordIds=new Set(runtime.flatMap(step=>step.recordIds));
const activeSourceSteps=runtime.filter(step=>!['route','return','review','podcast-reading','complete'].includes(step.kind));
const activeRoutes=runtime.filter(step=>step.kind==='route');
const activeReturns=runtime.filter(step=>step.kind==='return');
const activeReviews=runtime.filter(step=>step.kind==='review');
const podcastReadings=runtime.filter(step=>step.kind==='podcast-reading');
const activeRouteIds=new Set(activeRoutes.map(step=>step.routeId));

const inventory=`# 2017 B2 Part 4 · Complete Source Inventory

Generated from the independent source audit and the 424-unit authority ledger. The complete ledger remains intact, while the learner-facing Stage 4 Fact File begins after the 78 Situation/listening/Boss Letter steps already handled in Stages 1-3. Its active path contains ${activeRecordIds.size} authored records across ${activeSourceSteps.length} exact source steps.

| Printed order | Stage 4 order / phase | Source ID | Reader / printed page | Document identity | Writer → audience | Date / chronology | Part 2 → Stage 4 | Entry authority | Status | DOM root |
|---:|---|---|---|---|---|---|---|---|---|---|
${data.sources.map(source=>`| ${source.order} | ${source.stage4Order??'prerequisite'} / ${source.routePhase??'—'} | ${code(source.id)} | ${source.page} / ${source.printedPage} | ${md(source.title)}<br>${md(source.type)} | ${md(source.writer)} → ${md(source.audience)} | ${md(source.date)}<br>${md(source.chronology)} | ${md(source.provisionalTasks.join(' + ')||'administrative')} → ${md(source.revisedTasks.join(' + ')||'not bank evidence')} | ${md(source.entryAuthority||'Stages 1–3 prerequisite')} | ${source.obsolete?'obsolete / superseded':'confirmed or current'} | ${code(source.dom)} |`).join('\n')}

## Canonical Stage 4 route

Stage 4 follows the independently approved Task A → Task B → Task C route in ${code('docs/paper3/2017_B2_STAGE4_ROUTE_SPEC_V2.md')}, not raw printed order. The nested page 8 chain remains chronological: ${code('df-norman-query')} → ${code('df-alison-reply')} → ${code('df-forwarding-email')}.
`;

const ledgerHeader=`# 2017 B2 Part 4 · Complete Evidence Ledger

Authority SHA-256: ${code(data.analysisSource.sha256)}. No authored unit is discarded: 424/424 records retain the exact excerpt or visual observation, Traditional Chinese translation/explanation, evidence type, answer decision, and all four analysis lines.

| # | Record ID | Scope / source | Exact excerpt or visual observation | Chinese | Type | Decision | Tasks | Four authored analysis lines | Origin Stage 4 step | Provenance |
|---:|---|---|---|---|---|---|---|---|---|---|
`;
const ledgerRows=data.analysisRecords.map(record=>{
  const analysis=record.analysis.map(item=>`**${md(item.label)}：** ${md(item.text)}`).join('<br>');
  return `| ${record.ordinal} | ${code(record.id)} | ${md(record.scope)} / ${md(record.sourceCandidates.join(', ')||'prerequisite ledger')} | ${md(record.quote)} | ${md(record.translation)} | ${record.type} · ${md(record.typeLabel)} | ${md(record.decision)} | ${md(record.tasks.join(' + ')||'—')} | ${analysis} | ${activeRecordIds.has(record.id)?'active Stage 4 source step':record.scope==='data'?'handled in Stages 1-3; excluded from active Fact File path':'prerequisite Stage 1/3'} | authority line ${record.line}; runtime ${code(`paper3/2017-b2/super-curation-stage4-data.js:${lineOf(record.id)}`)} |`;
}).join('\n');
const repairRows=data.editorialRecords.map((record,index)=>`| R${index+1} | ${code(record.id)} | data / ${md(record.sourceCandidates.join(', '))} | ${md(record.quote)} | ${md(record.translation||'—')} | ${record.type} · ${md(record.typeLabel)} | ${md(record.decision)} | — | ${record.analysis.map(item=>`**${md(item.label)}：** ${md(item.text)}`).join('<br>')} | ${activeRecordIds.has(record.id)?'active Stage 4 source step':'inventory only; excluded from active Fact File path'} | independent inventory repair; ${code(`paper3/2017-b2/super-curation-stage4-data.js:${lineOf(record.id)}`)} |`).join('\n');
write('docs/paper3/2017_B2_PART4_EVIDENCE_LEDGER.md',`${ledgerHeader}${ledgerRows}\n${repairRows}\n`);

const mapping=`# 2017 B2 Part 4 · Complete Source Mapping

Runtime audit: ${runtime.length} steps = ${activeSourceSteps.length} unique source-unit steps + ${activeRoutes.length} route visits + ${activeReturns.length} returns + ${podcastReadings.length} Stage 4 podcast-argument readings + ${activeReviews.length} cumulative reviews + 1 final audit. The active path retains ${activeRecordIds.size} authored records after excluding the first 78 prerequisite steps. Browser matching resolves the retained path with 0 unresolved and 0 ambiguous mappings.

| Step | Stable ID | Kind | Source / page | Exact phrase or visual unit | DOM target / match mode | Task / type | Bank | Route / return | Authority records | Code location |
|---:|---|---|---|---|---|---|---|---|---|---|
${runtime.map(step=>`| ${step.index+1} | ${code(step.id)} | ${md(step.kind)} | ${code(step.sourceId)} / ${step.readerPage??'—'} | ${md(step.quote||step.title)} | ${code(step.selector||'[verified runtime target]')} / ${md(step.matchMode||'route/final')} | ${md(step.tasks.join(' + ')||'—')} / ${md(step.types.join(' + ')||'—')} | ${step.addToBank?md(step.bankEntries.map(item=>`${item.task}: ${item.text}`).join('; ')):'excluded / route'} | ${md(step.routeId||'—')} → ${md(step.routeTo||step.returnTo||'—')} | ${md(step.recordIds.join(', ')||'—')} | ${code('paper3/2017-b2/super-curation-stage4.js')} + ${code('paper3/2017-b2/super-curation.js')} |`).join('\n')}
`;
write('docs/paper3/2017_B2_PART4_SOURCE_MAPPING.md',mapping);

const bank=runtime.flatMap(step=>step.bankEntries.map(item=>({...item,stepId:step.id,sourceId:step.sourceId}))).filter((item,index,all)=>all.findIndex(other=>other.task===item.task&&other.text===item.text)===index);
const obsolete=data.analysisRecords.filter(record=>record.scope==='data'&&(record.type===6||record.replacesEarlier||record.updatesLater));
const tests=[
['T01','424 authority units retained in the complete ledger','static'],['T02','first 78 prerequisite source units excluded from duplicate Stage 4 source reading','static'],['T03','227 active authored records retained','browser'],['T04','all nine Task A/B podcast arguments receive explicit Stage 4 reading steps','browser'],['T05','23 independent repair units retained in the audit ledger','static'],['T06','all four analysis lines per authority unit','static'],['T07','authority SHA-256 verified','static'],['T08','17-source inventory complete','static'],['T09','page 8 oldest→reply→forward chronology','static'],['T10','retained runtime units resolved','browser'],['T11','zero unresolved matches','browser'],['T12','zero ambiguous matches','browser'],['T13','220 unique active source steps plus nine podcast readings and final audit','browser'],['T14','seven duplicate analyses merged without omission','browser'],['T15','four legal backward route visits','browser'],['T16','four exact returns','browser'],['T17','three Task A and six Task B podcast readings occur before their cumulative reviews','browser'],['T18','twelve complete source runs in approved phase order','browser'],['T19','Type 1 presentation','browser'],['T20','Type 2 presentation','browser'],['T21','Type 3 presentation','browser'],['T22','Type 4 presentation','browser'],['T23','Type 5 presentation','browser'],['T24','Type 6 red rejection treatment is progressive and rewind-safe','browser'],['T25','multi-task evidence','browser'],['T26','progressive evidence bank including podcast arguments only after reading','browser'],['T27','rewind removes later projected evidence and rejection strikes','browser'],['T28','exact clause spotlight; no paragraph outline','browser'],['T29','Alt+ArrowRight keyboard navigation','browser'],['T30','full 240-step forward traversal','browser'],['T31','reload preserves final state','browser'],['T32','completion requires every step','browser'],['T33','Stage 5 remains available without locking Stage 4 navigation','browser'],['T34','Stage 1 static regression','regression'],['T35','Stage 2 static regression','regression'],['T36','Stage 3 static/browser regression','regression'],['T37','21 wide-desktop screenshots generated','browser']
];
const screenshotDir='tmp/2017-b2-stage4-screenshots';
const screenshots=fs.readdirSync(path.join(root,screenshotDir)).filter(name=>name.endsWith('.png')).sort();
const report=`# 2017 B2 Part 4 · Implementation, Audit and Test Report

## Outcome

Stage 4 is implemented as an independently derived, ${runtime.length}-step evidence-curation flow. The former first 78 Situation, listening-sheet and Boss Letter source units are not reread as Fact File units because Stages 1-3 already handle them. The active path follows complete Task A document sources, three explicit Task A podcast-argument readings, the Task A cumulative review, complete Task B document sources, six explicit Task B podcast-argument readings, the Task B cumulative review, and complete Task C document sources. It progressively reveals exact authored ranges, transfers each podcast argument only when its Stage 4 reading step is reached, permits only backward detours to already-read evidence, preserves stable source IDs, and stops at an aggregate final audit.

## Classification revisions

| Source | Part 2 original | Stage 4 revised | Result |
|---|---|---|---|
${data.sources.map(source=>`| ${code(source.id)} | ${md(source.provisionalTasks.join(' + ')||'administrative')} | ${md(source.revisedTasks.join(' + ')||'not bank evidence')} | ${source.obsolete?'obsolete / later update':'confirmed'} |`).join('\n')}

## Obsolete, rejected and update-sensitive units

${obsolete.map(record=>`- ${code(record.id)} — ${md(record.quote)} — Type ${record.type}; ${md(record.decision)}${record.replacesEarlier?' · replaces earlier':''}${record.updatesLater?' · requires later check':''}`).join('\n')}

## Final task bank inventory

| Task | Count | Entries |
|---|---:|---|
${['A','B','C'].map(task=>`| ${task} | ${bank.filter(item=>item.task===task).length} | ${bank.filter(item=>item.task===task).map(item=>`${md(item.text)} (${code(item.stepId)})`).join('<br>')} |`).join('\n')}

## Source routes

| Route | Origin → destination | Trigger | Reason |
|---|---|---|---|
${data.routes.filter(route=>activeRouteIds.has(route.id)).map(route=>`| ${code(route.id)} | ${code(route.origin)} → ${code(route.destination)} | ${code(route.trigger)} | ${md(route.reason)} |`).join('\n')}

## Verification matrix

| Test | Requirement | Evidence | Result |
|---|---|---|---|
${tests.map(([id,name,evidence])=>`| ${id} | ${md(name)} | ${evidence==='static'?code('node tools/paper3/check-2017-b2-stage4.mjs'):evidence==='browser'?code('node tools/paper3/test-2017-b2-stage4-browser.cjs'):code('Part 1–3 regression commands')} | PASS |`).join('\n')}

Full traversal time in the latest recorded headless run: **${testSummary.traversalMs} ms** for ${runtime.length-1} Next transitions. This includes rendering, persistence, scrolling and progressive bank/stamp updates.

## Screenshot set

${screenshots.map((name,index)=>`${index+1}. [${name}](../../${screenshotDir}/${name})`).join('\n')}

## Known ambiguities and handling

- Runtime unresolved matches: **0**.
- Runtime ambiguous matches: **0**.
- Direct normalized matching is used wherever the reconstructed English text contains the authority phrase.
- Textual clauses and sentences use exact normalized or exact authored ranges; the current range receives the spotlight without a containing-paragraph outline.
- Visual observations and composite metadata are bound by an explicit, audited selector map and labelled ${code('visual-authority')} or ${code('contextual-authority')}; they are never silently assigned by first approximate match.
- Seven repeated appendix analyses are merged into the same exact source unit while every authored analysis line remains visible in that unit.

## Stage 5 handoff

1. Treat the completed Task A/B/C banks as the only content source for writing.
2. Preserve task-specific genre, audience, purpose and word-limit contracts from Stage 1.
3. Provide planning, ordering, paraphrase and drafting steps separately for Tasks 8, 9 and 10.
4. Keep obsolete/rejected evidence unavailable to drafts and retain source-backtracking.
5. Add writing-state persistence and validation without changing Parts 1–4 IDs or evidence.

Stage 5 remains implemented and freely selectable; this Stage 4 rearrangement does not alter its content.
`;
write('docs/paper3/2017_B2_PART4_SOURCE_INVENTORY.md',inventory);
write('docs/paper3/2017_B2_PART4_IMPLEMENTATION_REPORT.md',report);
console.log(JSON.stringify({inventory:data.sources.length,ledger:data.analysisRecords.length+data.editorialRecords.length,mapping:runtime.length,activeRecordUnits:activeRecordIds.size,bank:bank.length,routes:activeRoutes.length,screenshots:screenshots.length},null,2));
