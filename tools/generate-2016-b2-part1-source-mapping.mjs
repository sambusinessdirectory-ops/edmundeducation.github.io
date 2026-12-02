import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataRel = 'paper3/2016-b2/super-curation-data.js';
const controllerRel = 'paper3/2016-b2/super-curation.js';
const dataPath = path.join(root, dataRel);
const controllerPath = path.join(root, controllerRel);
const outputPath = path.join(root, 'docs/paper3/2016_B2_PART1_SOURCE_MAPPING.md');
const dataSource = fs.readFileSync(dataPath, 'utf8');
const controllerSource = fs.readFileSync(controllerPath, 'utf8');
const sandbox = {window: {}};
vm.runInNewContext(dataSource, sandbox, {filename: dataPath});
const lesson = sandbox.window.EDMUND_2016_B2_CURATION;

const lineOf = (source, needle) => source.slice(0, source.indexOf(needle)).split('\n').length;
const escape = value => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
const rows = lesson.steps.map((step, index) => {
  const needle = `id: '${step.id}'`;
  const line = lineOf(dataSource, needle);
  const role = step.final ? 'Stage 1 完成檢查' : step.sourceJump ? '來源到訪' : step.routeReturn ? '返回主指示' : step.kind === 'noise' ? '排除不可取材文字' : step.task ? `Task ${step.task} 合約` : '情境／來源／格式';
  return `| ${index + 1} | \`${step.id}\` | ${escape(step.sourcePage)} | ${escape(role)} | ${escape(step.phrase)} | \`${dataRel}:${line}\` |`;
});

const controllerAnchors = [
  ['精準文字範圍及逐一標示', 'function locateRange'],
  ['啟動時目標審核', 'const targetAudit'],
  ['只按目前步驟漸進顯示', 'function reveal'],
  ['stable-ID 進度及重入', 'function restore'],
  ['來源跳轉箭頭／callout', 'function route'],
  ['聚光燈遮罩', 'function spotlight'],
  ['書籤、協助草稿及前後導覽', "$('#curation-bookmark').addEventListener"],
  ['測試／診斷 API', 'window.EDMUND_2016_B2_CURATION_DEBUG']
].map(([label, needle]) => `| ${label} | \`${controllerRel}:${lineOf(controllerSource, needle)}\` |`);

const document = `# 2016 DSE Paper 3 B2 Super Curation — Part 1 Source Mapping

Generated from \`${dataRel}\`. This mapping covers Stage 1 only. Stages 2–5 are deliberately disabled and contain no teaching sequence.

## Source basis

- 2016 B2 native source text: Data File pp.2–10 and Question-Answer Book Tasks 8–10.
- Instruction analysis: \`2016_B2_Paper3_Fact_Line_Line_by_Line_Deep_Analysis_V2.1_2026-11-12.md\`, especially Analysis Block 10 and the Task 8–10 contracts.
- Interaction contract: 2025 Golden Manual v8.2 and the 2025 Stage 1 annotated reference; one source unit per Next action, exact phrase targeting, stable IDs, reversible progressive reveal, source routes, spotlight, help, bookmarks and saved re-entry.

## Teaching-unit mapping

| # | Stable ID | Source | Teaching role | Exact source phrase | Implementation |
|---:|---|---|---|---|---|
${rows.join('\n')}

## Shared interaction implementation

| Behaviour | Code location |
|---|---|
${controllerAnchors.join('\n')}

## Presentation implementation

- Wide desktop five-stage rail, left dock and right task map: \`paper3/2016-b2/super-curation.css:1\`.
- Task A/B/C colours, source/hint colour and non-content strike-through: \`paper3/2016-b2/super-curation.css:68\`.
- Native reader integration and cache-busted assets: \`paper3/2016-b2/index.html:7\` and the final script tags.
`;

fs.mkdirSync(path.dirname(outputPath), {recursive: true});
fs.writeFileSync(outputPath, document);
console.log(path.relative(root, outputPath));

