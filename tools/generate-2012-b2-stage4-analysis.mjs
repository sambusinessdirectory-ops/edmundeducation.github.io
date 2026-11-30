#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourcePath = process.argv[2]
  || '/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2012_B2_Fact_Line_Deep_Analysis.md';
const outputPath = process.argv[3]
  || path.join(root, 'paper3/2012-b2/super-curation-stage4-analysis.js');
const source = fs.readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n');
const sourceHash = crypto.createHash('sha256').update(source).digest('hex');
const coverageIndex = source.indexOf('\n# Coverage appendix');
const analysis = coverageIndex >= 0 ? source.slice(0, coverageIndex) : source;
const lines = analysis.split('\n');
const sectionPattern = /^# Data File page ([5-9]) — (.+)$/;
const expectedCounts = Object.freeze({5:26, 6:16, 7:21, 8:24, 9:20});
const records = {};
let page = null;
let sectionTitle = '';
let start = -1;
let title = '';
const pageIndexes = {5:0, 6:0, 7:0, 8:0, 9:0};

function emit(end) {
  if (page === null || start < 0) return;
  pageIndexes[page] += 1;
  const ref = `p${page}-${String(pageIndexes[page]).padStart(2, '0')}`;
  records[ref] = {
    ref,
    page,
    sectionTitle,
    title,
    rawBlock:lines.slice(start, end).join('\n').trimEnd()
  };
}

for (let index = 0; index < lines.length; index += 1) {
  const line = lines[index];
  const section = line.match(sectionPattern);
  if (section) {
    emit(index);
    page = Number(section[1]);
    sectionTitle = line.slice(2).trim();
    start = -1;
    title = '';
    continue;
  }
  if (/^# (?!#)/.test(line)) {
    emit(index);
    page = null;
    start = -1;
    title = '';
    continue;
  }
  if (page !== null && line.startsWith('### ')) {
    emit(index);
    start = index;
    title = line.slice(4).trim();
  }
}
emit(lines.length);

for (const [pageNumber, expected] of Object.entries(expectedCounts)) {
  if (pageIndexes[pageNumber] !== expected) {
    throw new Error(`Expected ${expected} analysis blocks for Data File page ${pageNumber}, found ${pageIndexes[pageNumber]}.`);
  }
}
if (Object.keys(records).length !== 107) {
  throw new Error(`Expected 107 Stage 4 fact-line analysis blocks, found ${Object.keys(records).length}.`);
}
for (const record of Object.values(records)) {
  if (!source.includes(record.rawBlock)) throw new Error(`Analysis block ${record.ref} is not verbatim source text.`);
}

const payload = {
  version:'2012-b2-stage4-analysis-v1',
  sourceFile:path.basename(sourcePath),
  sourceSha256:sourceHash,
  recordCount:Object.keys(records).length,
  pageCounts:pageIndexes,
  records
};
const output = `/* Generated from ${path.basename(sourcePath)}. Do not shorten or edit by hand. */\nwindow.EDMUND_2012_B2_STAGE4_ANALYSIS = Object.freeze(${JSON.stringify(payload, null, 2)});\n`;
fs.writeFileSync(outputPath, output);
console.log(JSON.stringify({outputPath, sourceHash, recordCount:payload.recordCount, pageCounts:payload.pageCounts}, null, 2));
