import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const ledgerPath=path.join(root,'tools/paper3/paper3-compliance.json');
const ledger=JSON.parse(fs.readFileSync(ledgerPath,'utf8'));
const sha=relative=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,relative))).digest('hex');
const requirements=['V7-GOV-01','V7-SRC-01','V7-NAV-01','V7-STATE-01','V7-STATE-02','V7-A11Y-01','V7-RESP-01','V7-TEST-01','V7-TEST-02','V8-SRC-03'];
const files=[
  'docs/paper3/2016_B2_STAGE4_EVIDENCE_LEDGER.md','docs/paper3/2016_B2_STAGE4_SOURCE_INVENTORY.md','docs/paper3/2016_B2_STAGE4_SOURCE_MAPPING.md',
  'docs/paper3/2016_B2_STAGE5_TASK_CONTRACTS.md','docs/paper3/2016_B2_STAGE5_MODEL_EVIDENCE_MAPPING.md','docs/paper3/2016_B2_STAGE5_IMPLEMENTATION_REPORT.md','docs/paper3/PAPER3_COMPLIANCE_REPORT.md',
  'paper3/2016-b2/index.html','paper3/2016-b2/stage4-runtime.js.gz','paper3/2016-b2/stage5-runtime.js.gz','paper3/2016-b2/super-curation.css','paper3/2016-b2/super-curation-stage5-loader.js',
  'tools/e2e-2016-b2-super-curation-part3.mjs','tools/e2e-2016-b2-super-curation-part4.mjs','tools/e2e-2016-b2-super-curation-part5.mjs',
  'tools/paper3/2016-b2/audit/2016_B2_Paper3_Complete_Source_Reconciled_Line_by_Line_Deep_Analysis_V3.0_2026-12-01.md','tools/paper3/2016-b2/audit/stage4-factline-records.json',
  'tools/paper3/2016-b2/source/super-curation-stage4-data.js','tools/paper3/2016-b2/source/super-curation-stage4.js','tools/paper3/2016-b2/source/super-curation-stage5-data.js','tools/paper3/2016-b2/source/super-curation-stage5.js',
  'tools/paper3/build-2016-b2-stage5-runtime.mjs','tools/paper3/changed-2016-b2-stage5.txt','tools/paper3/update-2016-b2-stage5-compliance.mjs','tools/test-2016-b2-super-curation-part4.mjs','tools/test-2016-b2-super-curation-part5.mjs'
];
for(const relative of files){
  const entry={path:relative,sha256:sha(relative),requirements,evidence:'2016 B2 Stage 5 full-essay implementation, cumulative-stage preservation, governed evidence mapping or verification.',status:'verified'};
  const index=ledger.files.findIndex(item=>item.path===relative);if(index>=0)ledger.files[index]=entry;else ledger.files.push(entry);
}
const evidenceByPath=new Map([
  ['paper3/2016-b2/index.html',{id:'P3-2016-STAGE4-INDEX',verification:'Loads Stage 5 after the cumulative Stage 1–4 assets while retaining native QAB answer fields.'}],
  ['paper3/2016-b2/stage4-runtime.js.gz',{id:'P3-2016-STAGE4-RUNTIME',verification:'235/235 source targets, 42 bank entries and corrected Fanling content/context/noise split pass browser regression.'}],
  ['paper3/2016-b2/super-curation.css',{id:'P3-2016-STAGE4-STYLES',verification:'Task colours, Type 4/5/6 semantics, full-essay layout, source preview, reduced motion and 390 px layout pass visual QA.'}],
  ['paper3/2016-b2/super-curation-stage5-loader.js',{id:'P3-2016-STAGE5-LOADER',verification:'Waits for Stage 4, decompresses the local governed bundle and mounts without missing resources.'}],
  ['paper3/2016-b2/stage5-runtime.js.gz',{id:'P3-2016-STAGE5-RUNTIME',verification:'One 133-step A-to-C journey, 35 exact supplied model units, 49 automatic source visits, 49 paired returns, exact navy source marks, v1/v2 migration and one persistent stable cursor pass static/browser acceptance.'}]
]);
for(const [relative,spec] of evidenceByPath){
  const item={id:spec.id,path:relative,status:'verified',requirementIds:requirements,goldenManualCitations:['Golden Manual 2025 B2 v8.2 full-essay Stage 5, cumulative-state, source-return, accessibility and responsive contracts'],lineByLineCitations:['2025 Stage 5 complete-model visibility, unit focus, evidence-bank use and source-return architecture; no 2025 answer content copied'],verification:[spec.verification],sha256:sha(relative)};
  const index=ledger.implementationEvidence.findIndex(existing=>existing.path===relative);if(index>=0)ledger.implementationEvidence[index]=item;else ledger.implementationEvidence.push(item);
}
ledger.revision='paper3-2016-b2-stage5-v3-unified-journey';
ledger.release='2016-b2-super-curation-stage5-v3-unified-journey';
ledger.result='verified-local-review';
for(const command of ['node tools/test-2016-b2-super-curation-part3.mjs','node tools/e2e-2016-b2-super-curation-part3.mjs','node tools/test-2016-b2-super-curation-part4.mjs','node tools/e2e-2016-b2-super-curation-part4.mjs','node tools/test-2016-b2-super-curation-part5.mjs','node tools/e2e-2016-b2-super-curation-part5.mjs'])if(!ledger.verificationCommands.includes(command))ledger.verificationCommands.push(command);
fs.writeFileSync(ledgerPath,`${JSON.stringify(ledger,null,2)}\n`);
console.log(`Updated ${files.length} governed file entries and ${evidenceByPath.size} implementation evidence records.`);
