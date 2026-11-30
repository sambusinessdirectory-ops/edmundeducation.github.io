import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataPath = path.join(root, 'paper3/2012-b2/super-curation-data.js');
const outputPath = path.join(root, 'docs/paper3/2012_B2_PART1_SOURCE_MAPPING.md');
const source = fs.readFileSync(dataPath, 'utf8');
const sandbox = {window: {}};
vm.createContext(sandbox);
vm.runInContext(source, sandbox, {filename: dataPath});
const lesson = sandbox.window.EDMUND_2012_B2_CURATION;
if (!lesson?.steps?.length) throw new Error('2012 Stage 1 lesson manifest was not created.');

const lines = source.split('\n');
const escape = value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const location = id => {
  const line = lines.findIndex(value => value.includes(`'${id}'`));
  if (line < 0) throw new Error(`No source line found for ${id}`);
  return `paper3/2012-b2/super-curation-data.js:${line + 1}`;
};
const scope = step => step.task ? `Task ${step.task}` : step.final ? '全局完成' : '全局';

const rows = lesson.steps.map(step =>
  `| \`${escape(step.id)}\` | ${escape(step.sourcePage)} | ${escape(step.phrase || step.quote)} | ${scope(step)} | ${step.type ?? 5} | \`${location(step.id)}\` |`
).join('\n');
const routeIds = lesson.steps.filter(step => step.sourceJump).map(step => `\`${step.id}\``).join(', ');

const document = `# 2012 DSE Paper 3 B2 - Part 1 source mapping

This ledger covers Stage 1 task-instruction analysis only. Every step is anchored to exact reconstructed 2012 source wording. Route steps stop at a document heading or blank answer template and reveal no later-stage evidence.

| Stable step ID | 2012 source page | Exact source phrase | Scope | Type | Implementation location |
|---|---|---|---|---:|---|
${rows}

## Scope controls

- Stage 1 is the only enabled stage until its 67/67 completion. Stage 2 then unlocks; Stages 3-5 remain visible and disabled.
- Type 1/2/3 marks Task A/B/C requirements; Type 5 marks instructions, formats, qualifications and routes; Type 6 marks contextual or administrative language that must not be used as answer content.
- The six non-revealing route steps are ${routeIds}.
- Source routes identify only the Bookmark note sheet, Living in Hong Kong newsletter, Task B website template, Isobel Tait article, Lionel Chan statistics appendix, and the shared Bookmark note sheet return. They do not expose facts, figures, recording answers, classifications or model writing.
`;

fs.mkdirSync(path.dirname(outputPath), {recursive: true});
fs.writeFileSync(outputPath, document);
console.log(`Wrote ${lesson.steps.length} mapped steps to ${path.relative(root, outputPath)}.`);
