import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataPath = path.join(root, 'paper3/2015-b2/super-curation-data.js');
const outputPath = path.join(root, 'docs/paper3/2015_B2_PART1_SOURCE_MAPPING.md');
const source = fs.readFileSync(dataPath, 'utf8');
const context = {window: {}};
vm.runInNewContext(source, context, {filename: dataPath});
const steps = context.window.EDMUND_2015_B2_CURATION.steps;
const lines = source.split('\n');

function cell(value) {
  return String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
}

const rows = steps.map(step => {
  const line = lines.findIndex(value => value.includes(`id: '${step.id}'`)) + 1;
  const sourceText = step.phrase || step.quote;
  return `| \`${cell(step.id)}\` | ${cell(step.sourcePage)} | ${cell(sourceText)} | ${cell(step.task || '全局')} | ${step.type} | \`paper3/2015-b2/super-curation-data.js:${line}\` |`;
});

const document = `# 2015 DSE Paper 3 B2 — Part 1 source mapping

This map covers only Stage 1 (task-instruction analysis). Every teaching step is anchored to an exact phrase in the reconstructed 2015 Data File or Question-Answer Book. Route steps identify source documents without exposing their later-stage facts.

| Stable step ID | 2015 source page | Exact source phrase | Scope | Type | Implementation location |
|---|---|---|---|---:|---|
${rows.join('\n')}

## Scope controls

- Stage 1 is the only enabled stage; stages 2–5 are present only as disabled orientation labels.
- Type 1/2/3 rows map Task A/B/C requirements; Type 5 rows map source hints, constraints, contracts, and navigation routes; Type 6 rows mark instruction-language that must not be mistaken for answer content.
- Source-route steps stop at document titles or note-sheet headings. They do not reveal products, answers, claims, examples, or recording content.
- The exact selectors and phrases are audited at runtime before teaching begins; an unresolved target prevents a clean QA pass.
`;

fs.mkdirSync(path.dirname(outputPath), {recursive: true});
fs.writeFileSync(outputPath, document);
console.log(`Wrote ${steps.length} mapped steps to ${outputPath}`);
