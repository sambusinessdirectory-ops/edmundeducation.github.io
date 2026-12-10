import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataPath = path.join(root, 'paper3/2013-b1/super-curation-data.js');
const outputPath = path.join(root, 'docs/paper3/2013_B1_STAGE1_SOURCE_MAPPING.md');
const source = await readFile(dataPath, 'utf8');
const context = {window:{}};
vm.runInNewContext(source, context, {filename:dataPath});
const lesson = context.window.EDMUND_2013_B1_CURATION;
if (!lesson?.steps?.length) throw new Error('2013 B1 Stage 1 lesson data was not created.');

const lines = source.split('\n');
const clean = value => String(value || '—').replaceAll('|', '\\|').replaceAll('\n', ' ');
const rows = lesson.steps.map(step => {
  const line = lines.findIndex(item => item.includes(`'${step.id}'`)) + 1;
  return `| \`${clean(step.id)}\` | ${clean(step.sourcePage)} | ${clean(step.phrase || step.quote)} | \`paper3/2013-b1/super-curation-data.js:${line}\` |`;
});

const document = `# 2013 B1 Super Curation · Stage 1 source mapping

- Lesson version: \`${lesson.version}\`
- Exact Stage 1 step count: **${lesson.steps.length}**
- Scope: instruction/situation analysis only. No Stage 2–5 evidence or answers are included.
- Primary reconstructed source: \`paper3/2013-b1/index.html\` (Data File pp.2–9 and Question-Answer Book pp.1–3).

| Stable step ID | 2013 source page | Exact source phrase / final review label | Implementation location |
|---|---|---|---|
${rows.join('\n')}
`;

await writeFile(outputPath, document, 'utf8');
console.log(JSON.stringify({output:path.relative(root, outputPath), steps:lesson.steps.length}, null, 2));
