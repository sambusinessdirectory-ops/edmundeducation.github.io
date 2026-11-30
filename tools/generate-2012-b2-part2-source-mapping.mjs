import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataPath = path.join(root, 'paper3/2012-b2/super-curation-stage2-data.js');
const outputPath = path.join(root, 'docs/paper3/2012_B2_PART2_SOURCE_MAPPING.md');
const source = fs.readFileSync(dataPath, 'utf8');
const sandbox = {window: {}};
vm.createContext(sandbox);
vm.runInContext(source, sandbox, {filename: dataPath});
const lesson = sandbox.window.EDMUND_2012_B2_CATEGORY;
if (!lesson?.steps?.length) throw new Error('2012 Stage 2 lesson manifest was not created.');

const lines = source.split('\n');
const escape = value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const location = id => {
  const line = lines.findIndex(value => value.includes(`'${id}'`));
  if (line < 0) throw new Error(`No source line found for ${id}`);
  return `paper3/2012-b2/super-curation-stage2-data.js:${line + 1}`;
};
const tasks = values => {
  if (!values?.length) return '—';
  if (values.includes('I')) return '只屬指示';
  if (values.includes('U')) return '未確定';
  return values.map(value => `Task ${value}`).join(' + ');
};

const rows = lesson.steps.map(step =>
  `| \`${escape(step.id)}\` | Data File p.${escape(step.page)} | ${escape(step.exactPhrase)} | \`${escape(step.selector)}\` | ${escape(step.documentType)} | ${tasks(step.initialTasks)} | ${escape(step.initialExplanation)} | ${tasks(step.possibleFinalTasks)} | \`${location(step.id)}\` |`
).join('\n');

const document = `# 2012 DSE Paper 3 B2 — Part 2 source mapping

This ledger covers Stage 2 / Data Categorization only. Each real step focuses an exact heading while the complete 2012 source document remains readable. “Possible after verification” is a learner-triggered revision route, not sentence-level evidence and not a Stage 3–5 answer.

| Stable step ID | 2012 source page | Document title / exact phrase | DOM target | Document / heading type | Initial classification | Reason for initial classification | Possible after verification | Implementation location |
|---|---|---|---|---|---|---|---|---|
${rows}

## Scope controls

- Exact Part 2 step count: **${lesson.steps.length}**.
- Category steps: **${lesson.steps.filter(step => step.kind === 'category').length}** (eight official source documents and six authentic note-sheet headings).
- Control steps: **0**. Entry opens the first real source; the last real classification completes Stage 2.
- Stage 2 focuses the current heading without hiding source words, Chinese translations, note fields, surrounding pages or the original-scan disclosure.
- \`categoryInitialSelections\` retains the learner's first confirmed choice; \`categorySelections\` may later change without rewriting that history.
- Previous navigation reprojects only stamps at or before the visible step.
- Podcast answers, sentence-level evidence, evidence banking and writing are not implemented or revealed.
`;

fs.mkdirSync(path.dirname(outputPath), {recursive: true});
fs.writeFileSync(outputPath, document);
console.log(`Wrote ${lesson.steps.length} mapped steps to ${path.relative(root, outputPath)}.`);
