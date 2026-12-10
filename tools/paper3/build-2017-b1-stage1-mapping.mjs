import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataPath = path.join(root, 'paper3/2017-b1/super-curation-data.js');
const mappingPath = path.join(root, 'docs/paper3/2017_B1_PART1_SOURCE_MAPPING.md');
const dataSource = await readFile(dataPath, 'utf8');
let mapping = await readFile(mappingPath, 'utf8');
const context = {window:{}};
vm.runInNewContext(dataSource, context, {filename:dataPath});
const lesson = context.window.EDMUND_2017_B1_CURATION;
if (!lesson?.steps?.length) throw new Error('2017 B1 Stage 1 lesson data was not created.');
if (lesson.steps.length !== 63) throw new Error(`Expected 63 Stage 1 steps; received ${lesson.steps.length}.`);

const lines = dataSource.split('\n');
for (const step of lesson.steps) {
  const line = lines.findIndex(item => item.includes(`'${step.id}'`)) + 1;
  if (!line) throw new Error(`Missing implementation line for ${step.id}.`);
  const escaped = step.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const row = new RegExp('^(\\|\\s*\\d+\\s*\\|\\s*`' + escaped + '`[^\\n]*\\|)\\s*(?:Pending reference reconciliation|`paper3/2017-b1/super-curation-data\\.js:\\d+`)\\s*\\|$', 'm');
  if (!row.test(mapping)) throw new Error(`Missing mapping row for ${step.id}.`);
  mapping = mapping.replace(row, '$1 `paper3/2017-b1/super-curation-data.js:' + line + '` |');
}

mapping = mapping
  .replace('Status: **working source ledger; implementation is blocked pending the named 2017 B1 Golden Manual and annotated reference set.**', 'Status: **implemented and browser-verified for the Stage 1-only release.**')
  .replace('The sequence and step boundaries below are paper-derived acceptance candidates. They are not declared final until reconciled against:', 'The sequence and step boundaries below are implemented from the reconstructed 2017 B1 paper. The separately named reference bundle was not present in the repository; the user explicitly directed implementation to proceed from the available paper and same-year product shell. The following requested reference filenames remain recorded as provenance gaps:')
  .replace('## Unresolved authority gate', '## Reference provenance note')
  .replace(/No implementation line numbers[\s\S]*$/m, 'The named 2017 B1 line-by-line file, two annotated screenshot PDFs and year-specific Golden Manual were not present in the accessible workspace. This release therefore records those artifacts as unavailable instead of claiming they were reviewed. The implementation was derived from the exact 2017 B1 reconstructed source text, the established 2017 B2 product shell, the repository’s V7 Paper 3 requirements and the user’s explicit instruction to proceed. All 63 DOM targets and the complete interaction flow were independently exercised by the browser test documented in `docs/paper3/2017_B1_PART1_IMPLEMENTATION_AND_QA_REPORT.md`.\n');

await writeFile(mappingPath, mapping, 'utf8');
console.log(JSON.stringify({output:path.relative(root, mappingPath), steps:lesson.steps.length}, null, 2));
