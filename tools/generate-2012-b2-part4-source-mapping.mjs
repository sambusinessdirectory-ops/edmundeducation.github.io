import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataRelative = 'paper3/2012-b2/super-curation-stage4-data.js';
const analysisRelative = 'paper3/2012-b2/super-curation-stage4-analysis.js';
const controllerRelative = 'paper3/2012-b2/super-curation-stage4.js';
const dataPath = path.join(root, dataRelative);
const analysisPath = path.join(root, analysisRelative);
const source = fs.readFileSync(dataPath, 'utf8');
const sandbox = {window:{}};
vm.createContext(sandbox);
vm.runInContext(source, sandbox, {filename:dataPath});
vm.runInContext(fs.readFileSync(analysisPath, 'utf8'), sandbox, {filename:analysisPath});
const lesson = sandbox.window.EDMUND_2012_B2_STAGE4;
const authoredAnalysis = sandbox.window.EDMUND_2012_B2_STAGE4_ANALYSIS;
if (!lesson?.units?.length) throw new Error('2012 Stage 4 manifest was not created.');
if (authoredAnalysis?.recordCount !== 107) throw new Error('Expected 107 verbatim Stage 4 analysis records.');

const lines = source.split('\n');
const escape = value => String(value ?? '—').replaceAll('|','\\|').replaceAll('\n',' ');
const dataLocation = id => {
  const line = lines.findIndex(value => value.includes(`'${id}'`));
  if (line < 0) throw new Error(`No source line found for ${id}`);
  return `${dataRelative}:${line + 1}`;
};
const tasks = value => {
  const values = Array.isArray(value) ? value : value ? [value] : [];
  return values.length ? values.map(item => `Task ${item}`).join(' + ') : '—';
};
const bank = step => step.addToBank ? `加入 ${step.bankTask ? `Task ${step.bankTask}` : tasks(step.task)}；\`${step.evidenceId}\`` : '不加入';
const analysis = step => {
  const record = authoredAnalysis.records?.[step.analysisRef];
  if (record) return `\`${record.ref}\` → \`${analysisRelative}\``;
  return step.analysisRef?.startsWith('editorial-') ? '補充逐句拆分（非原分析）' : '—';
};

const routeAfter = new Map();
for (const route of lesson.routes) routeAfter.set(route.afterId, route);
const podcastAfter = new Map();
for (const review of lesson.podcastReviews || []) podcastAfter.set(review.afterId, review);
const unitById = new Map(lesson.units.map(unit => [unit.id, unit]));
const steps = [];
for (const group of lesson.taskSequenceGroups) {
  for (const unitId of group.unitIds) {
    const unit = unitById.get(unitId);
    if (!unit) throw new Error(`Unknown Stage 4 teaching unit: ${unitId}`);
    steps.push({...unit,kind:'source',teachingTask:group.sourceTeachingTasks?.[unit.sourceId] || group.task});
    const route = routeAfter.get(unit.id);
    if (route) {
      const destination = unitById.get(route.destinationId);
      steps.push({id:route.id,kind:'route',sourceId:destination.sourceId,page:destination.page,readerPage:destination.readerPage,selector:destination.selector,exactPhrase:destination.exactPhrase,task:destination.task,teachingTask:group.task,type:5,title:route.title,routeAction:`前往 \`${route.destinationId}\``,addToBank:false});
      steps.push({id:route.returnId,kind:'return',sourceId:unit.sourceId,page:unit.page,readerPage:unit.readerPage,selector:unit.selector,exactPhrase:unit.exactPhrase,task:unit.task,teachingTask:group.task,type:5,title:`返回：${unit.title}`,routeAction:`返回 \`${route.originId}\``,addToBank:false});
    }
    const review = podcastAfter.get(unit.id);
    if (review) steps.push({...review,kind:'podcast-review',sourceId:null,type:5,routeAction:`回看 Stage 3 欄目 \`${review.fieldId}\``,addToBank:false});
  }
}
steps.push({...lesson.finalStep,routeAction:'完成 Stage 4；Stage 5 為獨立階段'});
if (steps.length !== 169) throw new Error(`Expected 169 Stage 4 steps, got ${steps.length}.`);

const rows = steps.map(step => {
  const sourceRecord = lesson.sources[step.sourceId];
  const location = dataLocation(step.id);
  const action = step.routeAction || '—';
  return `| \`${escape(step.id)}\` | ${escape(step.kind)} | ${step.teachingTask ? `Task ${step.teachingTask}` : '—'} | \`${escape(step.sourceId)}\` | ${escape(sourceRecord?.pdfLeaf ?? '—')} | ${escape(step.page)} | ${escape(step.exactPhrase)} | \`${escape(step.selector)}\` | ${tasks(step.task)} | Type ${escape(step.type)} | ${analysis(step)} | ${bank(step)} | ${escape(action)} | \`${location}\` |`;
}).join('\n');

const mapping = `# 2012 DSE Paper 3 B2 — Part 4 source mapping

This is the executable Stage 4 source map. It covers **${lesson.units.length} atomic source units**, **${lesson.podcastReviews.length} cumulative Podcast-review steps**, **${lesson.routes.length} detours plus ${lesson.routes.length} returns**, and **one final audit step**: **${steps.length} stable-ID steps** in total. It also maps all **${authoredAnalysis.recordCount} verbatim authored analysis blocks** from the supplied fact-line analysis: p.5 ${authoredAnalysis.pageCounts[5]}, p.6 ${authoredAnalysis.pageCounts[6]}, p.7 ${authoredAnalysis.pageCounts[7]}, p.8 ${authoredAnalysis.pageCounts[8]}, p.9 ${authoredAnalysis.pageCounts[9]}. The teaching route follows the Boss Letter literally: the complete p.7 *Living in Hong Kong* newsletter begins Task A, followed by the completed Stage 3 **Communication barriers** notes; the complete p.6 Isobel Tait extract begins Task B, followed by the completed Stage 3 **Body language** notes; the p.8 Lionel Chan statistics begin Task C, followed by the completed Stage 3 **Practical difficulties** notes. Only then are the remaining Stage 2 provisional-Task-C sources read completely: the p.5 Nepalese teenager blog, the p.8 *Kowloon Herald* article and the p.9 Cultural Commons webpage. Once a source starts, every one of its units is taught before the next source; every source unit appears exactly once. The source ledger itself retains printed-page order. “Printed page” is the Data File page printed in the paper; “PDF leaf” is the 1-based leaf in the complete source PDF used during the audit.

| Stable step ID | Kind | Teaching pass | Source ID | PDF leaf | Printed / reader page | Exact phrase or visual target | DOM target | Sentence task | Semantic type | Authored analysis | Evidence-bank action | Detour / return | Paper-specific implementation |
|---|---|---|---|---:|---:|---|---|---|---|---|---|---|---|
${rows}

## Runtime causality and shared infrastructure

- **Paper-specific evidence data:** every row above is caused by the record at its cited line in \`${dataRelative}\`. This file owns source identity, exact phrase, semantic type, task relationship, evidence-bank decision, revision and route metadata.
- **Verbatim authored analysis:** every \`p5-01\`…\`p9-20\` reference resolves to the complete, unshortened Markdown block in \`${analysisRelative}\`. Its source SHA-256 is \`${authoredAnalysis.sourceSha256}\`; no controller summary replaces it. Interface-only atomic splits absent from the source Markdown are explicitly labelled as supplementary editorial analysis.
- **Stage-level runtime controller:** \`${controllerRelative}:80\` resolves every record to exactly one scoped DOM target; \`${controllerRelative}:337\` rebuilds progressive highlights; \`${controllerRelative}:346\` projects classification revisions; \`${controllerRelative}:370\` derives the reached evidence bank; \`${controllerRelative}:420\` draws route/return guidance; \`${controllerRelative}:443\` renders the current stable-ID step and persists it. These shared Stage 4 lines execute for many rows and are not unique screenshot causality.
- **Shared reader/UI:** \`paper3/native-facsimile.js\`, \`paper3/native-facsimile.css\`, and the reconstructed HTML provide page filtering, translation visibility, source layout and reader behaviour. Stage 4 consumes but does not claim unique ownership of those shared paths.
- **Earlier-stage shared state:** Stage 4 reads the public Stage 1–3 state/debug interfaces and renders their truthful counters. It does not rewrite their paper-specific manifests.
- **Screenshot causality:** each screenshot records one runtime state produced jointly by the cited paper-specific row, the Stage 4 controller and shared reader/CSS. No shared controller line is claimed to execute uniquely for one screenshot.

## Evidence-type meanings

1. Task A usable content.
2. Task B usable content.
3. Task C usable content.
4. Semantic relevance, tone, purpose or relationship.
5. Instruction, update, chronology, route or decision-changing clue.
6. Noise, distraction, rejected suggestion or unusable material.

No 2012 sentence was found that itself supplies usable content to more than one task. Multi-task relationships therefore remain explicit at **document level** (the p.5 blog revises C → A+C → A+B+C; the p.7 newsletter revises A → A+C) and are not fabricated as duplicated sentence evidence.
`;

const ledger = {
  schemaVersion:1,
  revision:lesson.version,
  sequenceVersion:lesson.sequenceVersion,
  counts:{sources:Object.keys(lesson.sources).length,sourceUnits:lesson.units.length,authoredAnalysisRecords:authoredAnalysis.recordCount,podcastReviews:lesson.podcastReviews.length,routes:lesson.routes.length,returns:lesson.routes.length,totalSteps:steps.length},
  authoredAnalysis:{version:authoredAnalysis.version,sourceFile:authoredAnalysis.sourceFile,sourceSha256:authoredAnalysis.sourceSha256,pageCounts:authoredAnalysis.pageCounts,records:authoredAnalysis.records},
  sources:Object.values(lesson.sources),
  taskSequenceGroups:lesson.taskSequenceGroups,
  podcastReviews:lesson.podcastReviews,
  evidenceUnits:lesson.units,
  routes:lesson.routes,
  finalStep:lesson.finalStep
};

const mappingPath = path.join(root,'docs/paper3/2012_B2_PART4_SOURCE_MAPPING.md');
const ledgerPath = path.join(root,'docs/paper3/2012_B2_PART4_EVIDENCE_LEDGER.json');
fs.writeFileSync(mappingPath,mapping);
fs.writeFileSync(ledgerPath,`${JSON.stringify(ledger,null,2)}\n`);
console.log(`Wrote ${steps.length} mapped steps and ${lesson.units.length} evidence units.`);
