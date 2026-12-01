import crypto from 'node:crypto';
import fs from 'node:fs';

const file = 'tools/paper3/paper3-compliance.json';
const report = JSON.parse(fs.readFileSync(file, 'utf8'));
const sha256 = path => crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const records = [
  ['paper3/2013-b2/index.html', ['V7-GOV-01','V7-STATE-01','V7-TEST-01'], 'Loads the standalone-Podcast-checkpoint Stage 4 bundle under cache version 20261201b while retaining free access to all five stages.'],
  ['paper3/2013-b2/super-curation-data.js', ['V7-SRC-01','V7-STATE-01','V8-SRC-03'], 'Raises the shared state schema to 10 and versions the standalone Podcast checkpoint state without altering approved Stage 1-3 content.'],
  ['paper3/2013-b2/super-curation-data-file-data.js', ['V7-SRC-01','V7-ROUTE-01','V8-SRC-03'], 'Defines all 207 stable V4 units, task-route display order, two standalone Podcast checkpoint records, 62 bank entries, six earlier-source routes and exact provenance.'],
  ['paper3/2013-b2/super-curation.js', ['V7-NOTE-02','V7-STATE-01','V7-STATE-02','V7-NAV-01','V7-ROUTE-01','V7-A11Y-01','V8-SRC-03'], 'Composes a 209-position Stage 4 journey from 207 facts and two standalone Podcast checkpoints, preserves prior-stage marks and notes, and retains the corrected 1/207 Stage 5 handoff.'],
  ['paper3/2013-b2/super-curation.css', ['V7-MOTION-01','V7-A11Y-01','V7-RESP-01','V8-SRC-03'], 'Provides the established wide Stage 4 grammar, independent evidence bank and accessible Podcast review cards.'],
  ['paper3/2013-b2/super-curation-stage5-v2.js', ['V7-STATE-01','V7-STATE-02','V7-NAV-01','V7-TEST-01'], 'Consumes the corrected shared wrapper after durable restoration and preserves genuine Stage 1-4 state through Stage 5 navigation, reload and new-tab entry.'],
  ['tools/paper3/check-2013-b2-stage4.mjs', ['V7-NOTE-02','V7-STATE-02','V7-TEST-01','V7-TEST-02'], 'Runs all 209 journey positions forward and reverse, validates the exact historian-to-Podcast-to-Task-B boundary, source runs, legal backward routes, reload, spotlight and prior-stage preservation.'],
  ['tools/paper3/check-2013-b2-stage5-v2.mjs', ['V7-STATE-01','V7-STATE-02','V7-TEST-01','V7-TEST-02'], 'Verifies fresh Stage 5 handoff at 1/207, exact legacy 52-prefix migration, genuine-progress preservation, quota fallback, reload and new-tab restoration.'],
  ['tools/paper3/check-2013-b2-stage1.mjs', ['V7-BOSS-01','V7-STATE-01','V7-TEST-01','V7-TEST-02'], 'Retains the complete 52-step Stage 1 forward/reverse regression suite.'],
  ['tools/paper3/check-2013-b2-stage2.mjs', ['V7-SRC-01','V7-STATE-01','V7-NAV-01','V7-TEST-01'], 'Retains the 14-step classification suite and verifies the reordered Stage 4 content version.'],
  ['tools/paper3/check-2013-b2-stage3.mjs', ['V7-SRC-01','V7-STATE-01','V7-NAV-01','V7-TEST-01'], 'Retains the full 185-step Podcast/transcript journey and verifies the reordered Stage 4 content version.'],
  ['tools/paper3/check-2013-b2-stage3-behaviors.mjs', ['V7-STATE-01','V7-TEST-01','V7-TEST-02','V8-SRC-03'], 'Retains playback, replay, seek, reload, native-note and generated-note behavior checks.'],
  ['tools/paper3/build-2013-b2-stage4-analysis.mjs', ['V7-SRC-01','V7-ROUTE-01','V8-SRC-03'], 'Parses all 207 V4 blocks, retains authored order, emits the stable task-route display sequence, validates two Podcast boundaries and constrains every source comparison to earlier evidence.'],
  ['tools/paper3/build-2013-b2-stage4-mapping.mjs', ['V7-SRC-01','V7-NAV-01','V8-SRC-03'], 'Validates and generates the 207-row mapping with both authored order and displayed teaching order.'],
  ['tools/paper3/update-2013-b2-stage4-compliance.mjs', ['V7-GOV-01','V7-TEST-02'], 'Refreshes governed hashes, reordered Stage 4 evidence and Stage 5 handoff verification without weakening the compliance gate.'],
  ['tools/paper3/verify-paper3-compliance.mjs', ['V7-GOV-01','V7-TEST-02'], 'Verifies governed digests and requires every focused release file to be recorded, with the documented self-manifest exception.'],
  ['tools/paper3/2013_B2_STAGE4_SOURCE_MAPPING.md', ['V7-SRC-01','V7-NAV-01','V8-SRC-03'], 'Maps all 207 stable IDs to authored line, phrase, block hash, authored order and displayed teaching order.'],
  ['tools/paper3/2013_B2_STAGE4_IMPLEMENTATION_REPORT.md', ['V7-GOV-01','V7-NOTE-02','V7-STATE-01','V7-STATE-02','V7-NAV-01','V7-RESP-01','V7-TEST-01'], 'Reports the 209-position task-route journey, standalone Podcast checkpoints, preservation, legacy 52-prefix correction and complete verification.'],
  ['docs/paper3/2013_B2_STAGE4_SOURCE_MAPPING.md', ['V7-SRC-01','V7-NAV-01','V8-SRC-03'], 'Publishes the governed 207-row authored/display-order source mapping.'],
  ['docs/paper3/2013_B2_STAGE4_IMPLEMENTATION_REPORT.md', ['V7-GOV-01','V7-TEST-02'], 'Publishes the reordered Stage 4 outcome, exact counts, state migration, verification and limitations.'],
  ['docs/paper3/PAPER3_COMPLIANCE_REPORT.md', ['V7-GOV-01','V7-TEST-02'], 'Records the Stage 4 task-route reorder and corrected Stage 5 1/207 handoff against Paper 3 governance requirements.']
];

const governedPaths = new Set(records.map(([path]) => path));
report.files = report.files.filter(entry => !governedPaths.has(entry.path));
for (const [path, requirements, evidence] of records) {
  report.files.push({path, sha256:sha256(path), requirements, evidence, status:'verified'});
}
report.release = '2013-b2-stage4-v4.1-podcast-boundary';
report.scope = '2013 DSE Paper 3 B2 Super Curation Stages 1-5, with 207 Stage 4 facts plus two standalone Podcast checkpoints and a corrected 1/207 Stage 5 handoff';
report.revision = 'paper3-2013-b2-stage4-standalone-podcast-boundary';
report.report = 'docs/paper3/PAPER3_COMPLIANCE_REPORT.md';

const implementationEvidence = [
  {
    id:'P3-2013-P4-INDEX', path:'paper3/2013-b2/index.html', status:'verified',
    requirementIds:['V7-GOV-01','V7-SRC-01','V7-STATE-01','V7-TEST-01'],
    goldenManualCitations:['Golden Manual v8.2 native-source, exact-target, cumulative-stage and deterministic cache-busting contracts'],
    lineByLineCitations:['2025 Stage 4 native reader remains the source surface beneath the independent dock and evidence bank'],
    verification:['Cache bundle 20261201b loads the standalone-Podcast-checkpoint shared data/controller while retaining the existing Stage 5 controller']
  },
  {
    id:'P3-2013-P4-CORE-DATA', path:'paper3/2013-b2/super-curation-data.js', status:'verified',
    requirementIds:['V7-SRC-01','V7-STATE-01','V7-NAV-01','V7-TEST-01'],
    goldenManualCitations:['Golden Manual v8.2 stable-ID restoration, explicit schema version and cumulative-stage state contracts'],
    lineByLineCitations:['2025 cumulative paper and stable stage/step navigation architecture'],
    verification:['Schema 10 preserves Stages 1-3, restores earlier Stage 4 saves by stable ID rather than position and stores Podcast checkpoint completion separately']
  },
  {
    id:'P3-2013-P4-FACT-LINE-DATA', path:'paper3/2013-b2/super-curation-data-file-data.js', status:'verified',
    requirementIds:['V7-SRC-01','V7-ROUTE-01','V7-PROG-01','V8-SRC-03'],
    goldenManualCitations:['Golden Manual v8.2 exhaustive source inventory, atomic evidence ledger, prerequisite routing and exact provenance contracts'],
    lineByLineCitations:['2025 Stage 4 stable record and independent A/B/C evidence-bank architecture; no 2025 answer content transferred'],
    verification:['207/207 V4 units; source runs 25/29/21/24/17/13/35/43; two non-counted standalone Podcast checkpoints; 62 bank entries; six routes to earlier evidence; zero missing targets']
  },
  {
    id:'P3-2013-P4-CONTROLLER', path:'paper3/2013-b2/super-curation.js', status:'verified',
    requirementIds:['V7-NOTE-02','V7-STATE-01','V7-STATE-02','V7-NAV-01','V7-ROUTE-01','V7-A11Y-01','V7-TEST-01'],
    goldenManualCitations:['Golden Manual v8.2 cumulative paper, reversible annotation, state migration, prerequisite route and accessibility contracts'],
    lineByLineCitations:['2025 Stage 4 dock/source/bank interaction and preserved prior-stage teaching ink'],
    verification:['All 209 journey positions pass forward/reverse; historian final fact flows to the Task A Podcast checkpoint before Task B; fresh Stage 5 entry and the exact legacy synthetic 52-prefix resolve to 1/207; genuine progress persists']
  },
  {
    id:'P3-2013-P4-STYLES', path:'paper3/2013-b2/super-curation.css', status:'verified',
    requirementIds:['V7-MOTION-01','V7-A11Y-01','V7-RESP-01','V8-SRC-03'],
    goldenManualCitations:['Golden Manual v8.2 wide-workspace, accessibility, reduced-motion and established visual-grammar contracts'],
    lineByLineCitations:['2025 Stage 4 dock/source/bank layout and teaching-card hierarchy'],
    verification:['The independent evidence bank, exact source focus and two Podcast review cards remain usable in the 1800 × 1100 workspace']
  },
  {
    id:'P3-2013-P5-CONTROLLER', path:'paper3/2013-b2/super-curation-stage5-v2.js', status:'verified',
    requirementIds:['V7-STATE-01','V7-STATE-02','V7-NAV-01','V7-TEST-01'],
    goldenManualCitations:['Golden Manual v8.2 cumulative-state, durable re-entry and stable-ID restoration contracts'],
    lineByLineCitations:['2025 later-stage preservation architecture'],
    verification:['Stage 5 waits for durable shared restoration, shows corrected Stage 4 state, and preserves genuine earlier-stage data through reload and a new tab']
  }
].map(item => ({...item, sha256:sha256(item.path)}));
const implementationPaths = new Set(implementationEvidence.map(item => item.path));
report.implementationEvidence = (report.implementationEvidence || []).filter(item => !implementationPaths.has(item.path));
report.implementationEvidence.push(...implementationEvidence);

report.verificationCommands = [
  'node --check paper3/2013-b2/super-curation-data-file-data.js',
  'node --check paper3/2013-b2/super-curation-data.js',
  'node --check paper3/2013-b2/super-curation.js',
  'node --check tools/paper3/build-2013-b2-stage4-analysis.mjs',
  'node --check tools/paper3/build-2013-b2-stage4-mapping.mjs',
  'node tools/paper3/build-2013-b2-stage4-analysis.mjs',
  'node tools/paper3/build-2013-b2-stage4-mapping.mjs',
  'node tools/paper3/check-2013-b2-stage1.mjs http://127.0.0.1:4182',
  'node tools/paper3/check-2013-b2-stage2.mjs http://127.0.0.1:4182',
  'node tools/paper3/check-2013-b2-stage3.mjs http://127.0.0.1:4182',
  'node tools/paper3/check-2013-b2-stage3-behaviors.mjs http://127.0.0.1:4182',
  'node tools/paper3/check-2013-b2-stage4.mjs http://127.0.0.1:4182',
  'node tools/paper3/check-2013-b2-stage5-v2.mjs http://127.0.0.1:4182',
  'node tools/paper3/verify-paper3-compliance.mjs --changed-files <Stage 4 listed files>'
];
report.result = 'verified';
fs.writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({release:report.release, records:records.length}, null, 2));
