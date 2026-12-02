import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const authorityPath = process.argv[2] || '/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2019_B2_Paper3_Fact_Line_Line_by_Line_Deep_Analysis_V2.1_2026-11-12.md';
const sourceUnitsPath = path.join(root, 'paper3/2019-b2/source-units.js');

const authority = fs.readFileSync(authorityPath, 'utf8');
const source = fs.readFileSync(sourceUnitsPath, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { filename: sourceUnitsPath });
const allUnits = sandbox.window.EDMUND_2019_B2_SOURCE_UNITS.units;
const lines = authority.split(/\r?\n/);
const overrides = new Map([
  ['2019-B2-U0152', 6],
  ['2019-B2-U0275', 10],
  ['2019-B2-U0278', 10],
  ['2019-B2-U0290', 10],
  ['2019-B2-U0291', 10],
  ['2019-B2-U0292', 10],
]);
const sourcePage = unit => overrides.get(unit.id) || unit.page;
const units = allUnits
  .filter(unit => sourcePage(unit) >= 5 && sourcePage(unit) <= 11)
  .sort((a, b) => sourcePage(a) - sourcePage(b) || a.ordinal - b.ordinal);
const analysisKeys = ['says', 'use', 'reason', 'treatment'];

assert.equal(lines.length, 6556, 'authority must remain the complete 6,555-line document plus the final split line');
assert.equal(allUnits.length, 420, 'complete source-unit inventory changed');
assert.equal(units.length, 208, 'Stage 4 must contain every post-Boss-Letter Fact File unit and nothing else');
assert.equal(units[0].id, '2019-B2-U0091');
assert.equal(units.at(-1).id, '2019-B2-U0303');

const mismatches = [];
const rows = [];
for (const unit of units) {
  const start = unit.analysisLine - 1;
  assert.match(lines[start] || '', /^### /, `${unit.id} analysisLine does not point to an atomic fact-line heading`);
  let end = start + 1;
  while (end < lines.length && lines[end] !== '---' && !/^### /.test(lines[end])) end += 1;
  const block = lines.slice(start, end);
  const bullets = block.filter(value => /^- \*\*[^*]+：\*\* /.test(value));
  assert.equal(bullets.length, 4, `${unit.id} must retain exactly four authority analysis bullets`);
  const parsed = {};
  for (const [index, key] of analysisKeys.entries()) {
    parsed[key] = bullets[index].replace(/^- \*\*[^*]+：\*\* /, '').replace(/\s+$/, '');
    if (parsed[key] !== unit.prompts?.[key]) {
      mismatches.push({ id: unit.id, key, authority: parsed[key], runtime: unit.prompts?.[key] ?? null });
    }
  }
  rows.push({
    id: unit.id,
    physicalPage: sourcePage(unit),
    authorityLine: unit.analysisLine,
    heading: lines[start].slice(4),
    prompts: parsed,
  });
}

assert.deepEqual(mismatches, [], `runtime analysis differs from authority:\n${JSON.stringify(mismatches.slice(0, 20), null, 2)}`);
const authoritySha256 = crypto.createHash('sha256').update(authority).digest('hex');
const stage4PayloadSha256 = crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex');
const pageCounts = Object.fromEntries([...new Set(units.map(sourcePage))].map(page => [page, units.filter(unit => sourcePage(unit) === page).length]));

console.log(JSON.stringify({
  status: 'PASS',
  authority: path.basename(authorityPath),
  authoritySha256,
  sourceLineCount: lines.length - 1,
  completeInventoryCount: allUnits.length,
  stage4UnitCount: units.length,
  analysisFieldCount: units.length * analysisKeys.length,
  exactAnalysisMatches: units.length * analysisKeys.length,
  omittedAnalysisFields: 0,
  firstId: units[0].id,
  lastId: units.at(-1).id,
  pageCounts,
  stage4PayloadSha256,
}, null, 2));
