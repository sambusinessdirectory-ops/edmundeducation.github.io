import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(process.argv[2] || process.cwd());
const specPath = path.join(projectRoot, 'paper3/2015-b2/stage4-route-spec-v1.2.json');
const ledgerPath = path.join(projectRoot, 'paper3/2015-b2/stage4-evidence-ledger.json');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
const checks = [];

function check(name, condition, detail = '') {
  const ok = Boolean(condition);
  checks.push({ name, ok, detail });
  if (!ok) throw new Error(`${name}${detail ? `: ${detail}` : ''}`);
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function sameArray(left, right) {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}

const requiredTopLevel = [
  'sourceInventory',
  'knowledgeStateSnapshot',
  'finalDiscoveredTaskAudit',
  'routeDecisions',
  'podcastBoundaryRegister',
  'progressiveRevisionRegister',
  'detourLegalityRegister',
  'evidenceBankEligibilityRegister',
  'migrationRegister',
  'candidateRoute',
  'invariants',
  'ownerApproval'
];

check('approved status is explicit', spec.status === 'approved-for-implementation');
check('implementation is authorized', spec.implementationAuthorized === true);
check('route owner approval is recorded', spec.ownerApproval?.routeOwner === 'APPROVED');
check('Podcast-boundary owner approval is recorded', spec.ownerApproval?.podcastBoundaryOwner === 'APPROVED');
check('approval date is recorded', spec.ownerApproval?.approvedAt === '2026-12-01');
check('all mandatory machine sections exist', requiredTopLevel.every(key => Object.hasOwn(spec, key)));
check('no authority conflict remains unresolved', spec.unresolvedAuthorityConflicts?.length === 0);
check('all four approved decisions are recorded', spec.approvedAuthorityDecisions?.length === 4);

check('manual hash matches authority', sha256(spec.manual.path) === spec.manual.sha256);
for (const [authorityId, authority] of Object.entries(spec.authorityHashes)) {
  const resolved = path.isAbsolute(authority.path) ? authority.path : path.join(projectRoot, authority.path);
  check(`authority hash matches: ${authorityId}`, sha256(resolved) === authority.sha256);
}

const steps = spec.candidateRoute.steps;
const unitSteps = steps.filter(step => step.kind === 'unit');
const visits = steps.filter(step => step.kind === 'route-visit');
const returns = steps.filter(step => step.kind === 'route-return');
const reviews = steps.filter(step => step.kind === 'podcast-review');
const finalAudits = steps.filter(step => step.kind === 'final-audit');

check('route has 219 displayed steps', steps.length === 219);
check('route indexes are contiguous and one-based', steps.every((step, index) => step.index === index + 1));
check('all displayed step IDs are unique', new Set(steps.map(step => step.id)).size === steps.length);
check('route has 206 evidence units', unitSteps.length === 206);
check('route has five visits', visits.length === 5);
check('route has five returns', returns.length === 5);
check('route has two Podcast reviews', reviews.length === 2);
check('route has one final audit', finalAudits.length === 1);
check('final audit is terminal', finalAudits[0]?.index === steps.length);

const ledgerIds = ledger.units.map(unit => unit.id).sort();
const routeUnitIds = unitSteps.map(unit => unit.id).sort();
check('every ledger unit appears exactly once', sameArray(routeUnitIds, ledgerIds));
const ledgerById = new Map(ledger.units.map(unit => [unit.id, unit]));
for (const step of unitSteps) {
  const unit = ledgerById.get(step.id);
  check(`unit source matches ledger: ${step.id}`, step.sourceId === unit.sourceId);
  check(`unit order matches ledger: ${step.id}`, step.unitOrder === unit.sourceUnitOrder);
  check(`unit type matches ledger: ${step.id}`, step.type === unit.type);
}

const expectedSourceOrder = [
  'ultimatum-information',
  'bubblegum-myface',
  'anca-email',
  'hket-article',
  'equipment-email',
  'skype-chat',
  'gossip-week',
  'uk-news-transcript',
  'data-file-footer'
];
check('declared source-run order is A then B then C then footer', sameArray(spec.candidateRoute.sourceRunOrder, expectedSourceOrder));
const observedSourceOrder = unitSteps.map(step => step.sourceId).filter((source, index, values) => index === 0 || source !== values[index - 1]);
check('each source is one uninterrupted run', sameArray(observedSourceOrder, expectedSourceOrder));
for (const sourceId of expectedSourceOrder) {
  const sourceUnits = unitSteps.filter(step => step.sourceId === sourceId);
  const expectedUnits = ledger.units.filter(unit => unit.sourceId === sourceId).sort((a, b) => a.sourceUnitOrder - b.sourceUnitOrder);
  check(`source order is original order: ${sourceId}`, sameArray(sourceUnits.map(unit => unit.id), expectedUnits.map(unit => unit.id)));
  const range = spec.candidateRoute.sourceRanges[sourceId];
  check(`source range count matches: ${sourceId}`, range.unitCount === sourceUnits.length);
  check(`source range starts on first unit: ${sourceId}`, range.first === sourceUnits[0].index);
  check(`source range ends on last unit: ${sourceId}`, range.last === sourceUnits.at(-1).index);
}

const routeById = new Map(steps.map(step => [step.id, step]));
const unitIndex = new Map(unitSteps.map(step => [step.id, step.index]));
const firstReadIndex = sourceId => unitSteps.find(step => step.sourceId === sourceId)?.index;
for (const detour of spec.detourLegalityRegister) {
  const origin = routeById.get(detour.originEvidence);
  const visit = steps[origin.index];
  const returned = steps[origin.index + 1];
  const destinationIndex = visit.destinationEvidence ? unitIndex.get(visit.destinationEvidence) : firstReadIndex(visit.destinationSource);
  check(`detour origin exists: ${detour.originEvidence}`, origin?.kind === 'unit');
  check(`detour visit immediately follows origin: ${detour.originEvidence}`, visit?.kind === 'route-visit' && visit.routeFrom === origin.id);
  check(`detour return immediately follows visit: ${detour.originEvidence}`, returned?.kind === 'route-return' && returned.returnTo === origin.id);
  check(`detour points to already-read evidence: ${detour.originEvidence}`, destinationIndex < origin.index, `${destinationIndex} !< ${origin.index}`);
  check(`detour register direction is backward: ${detour.originEvidence}`, detour.direction === 'backward' && detour.legal === true);
  check(`detour register origin index matches route: ${detour.originEvidence}`, detour.originIndex === origin.index);
  check(`detour register destination index matches route: ${detour.originEvidence}`, detour.destinationFirstReadIndex === destinationIndex);
}
check('all visits are represented in legality register', spec.detourLegalityRegister.length === visits.length);

for (const boundary of spec.podcastBoundaryRegister) {
  const review = routeById.get(boundary.id);
  const precedingLast = Math.max(...unitSteps.filter(step => boundary.precedingSourceSet.includes(step.sourceId)).map(step => step.index));
  const followingFirst = Math.min(...unitSteps.filter(step => boundary.followingSourceSet.includes(step.sourceId)).map(step => step.index));
  check(`Podcast review exists: ${boundary.id}`, review?.kind === 'podcast-review');
  check(`Podcast review uses the declared field: ${boundary.id}`, review.fieldId === boundary.fieldId);
  check(`Podcast review follows all preceding sources: ${boundary.id}`, review.index > precedingLast);
  check(`Podcast review precedes all following sources: ${boundary.id}`, review.index < followingFirst);
  check(`Podcast review approval is recorded: ${boundary.id}`, boundary.ownerApproval.startsWith('APPROVED'));
}
check('Podcast A review is field 3-4', reviews.find(step => step.phase === 'A')?.fieldId === '3-4');
check('Podcast B review is field 3-2', reviews.find(step => step.phase === 'B')?.fieldId === '3-2');

const revision = spec.progressiveRevisionRegister[0];
check('exactly one progressive revision exists', spec.progressiveRevisionRegister.length === 1);
check('revision source is Skype', revision.source === 'skype-chat');
check('revision trigger exists in route', unitIndex.has(revision.triggerEvidenceId));
check('revision is B to B+C', sameArray(revision.originalTasks, ['B']) && sameArray(revision.newCumulativeTasks, ['B', 'C']));
check('revision has an explicit rewind result', revision.rewindResult.includes('restore Task B only'));

check('bank register covers every evidence unit', spec.evidenceBankEligibilityRegister.length === ledger.units.length);
check('bank register IDs are exact', sameArray(spec.evidenceBankEligibilityRegister.map(record => record.evidenceId).sort(), ledgerIds));
const bankCounts = { A: 0, B: 0, C: 0 };
for (const record of spec.evidenceBankEligibilityRegister) {
  const match = /^Add to Task ([ABC]) bank$/.exec(record.bankAction);
  if (match) bankCounts[match[1]] += 1;
}
check('Task A bank has 10 units', bankCounts.A === 10);
check('Task B bank has 14 units', bankCounts.B === 14);
check('Task C bank has 28 units', bankCounts.C === 28);
check('total bank has 52 units', Object.values(bankCounts).reduce((sum, count) => sum + count, 0) === 52);

check('migration register has 223 rows', spec.migrationRegister.length === 223);
const exactUnitMigrations = spec.migrationRegister.filter(row => row.semanticEquivalence === 'Exact same authored evidence unit');
check('all 206 stable evidence IDs have a 1:1 migration', exactUnitMigrations.length === 206 && exactUnitMigrations.every(row => row.newStableIds.length === 1 && row.newStableIds[0] === row.oldStableId));
check('both new Podcast boundaries have migration rules', spec.migrationRegister.filter(row => row.semanticEquivalence === 'New cumulative review boundary.').length === 2);
check('both illegal old forward comparisons are explicitly retired', spec.migrationRegister.filter(row => row.semanticEquivalence.startsWith('None; the old step was a forward visit')).length === 4);
check('four steps encode the two new legal backward comparisons', spec.migrationRegister.filter(row => row.semanticEquivalence.startsWith('New legal backward comparison')).length === 4);

const recomputed = {
  evidenceUnitCount: unitSteps.length,
  sourceCount: spec.sourceInventory.length,
  substantiveSourceCount: spec.sourceInventory.filter(source => source.sourceId !== 'data-file-footer').length,
  detourCount: visits.length,
  reviewCount: reviews.length,
  revisionCount: spec.progressiveRevisionRegister.length,
  finalAuditCount: finalAudits.length,
  displayedStepCount: steps.length,
  bankEligibleCount: Object.values(bankCounts).reduce((sum, count) => sum + count, 0),
  bankByTask: bankCounts,
  allDetoursBackward: spec.detourLegalityRegister.every(detour => detour.legal && detour.direction === 'backward'),
  allEvidenceIdsUnique: new Set(unitSteps.map(step => step.id)).size === unitSteps.length,
  everyEvidenceUnitExactlyOnce: sameArray(routeUnitIds, ledgerIds),
  reviewsAfterCompleteLines: true
};
for (const [key, value] of Object.entries(recomputed)) {
  check(`published invariant matches recomputation: ${key}`, JSON.stringify(spec.invariants[key]) === JSON.stringify(value));
}

console.log(JSON.stringify({
  ok: true,
  documentId: spec.documentId,
  status: spec.status,
  implementationAuthorized: spec.implementationAuthorized,
  checks: checks.length,
  route: {
    displayedSteps: steps.length,
    evidenceUnits: unitSteps.length,
    podcastReviews: reviews.length,
    backwardDetours: visits.length,
    finalAudits: finalAudits.length
  },
  bankCounts,
  ownerApproval: spec.ownerApproval
}, null, 2));
