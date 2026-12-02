import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const base = path.join(root, 'paper3/2015-b2');
const stage4 = JSON.parse(fs.readFileSync(path.join(base, 'stage4-evidence-ledger.json'), 'utf8'));
const stage3 = JSON.parse(fs.readFileSync(path.join(base, 'stage3-cue-ledger.json'), 'utf8'));
const sandbox = {window:{}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(base, 'super-curation-stage5-data.js'), 'utf8'), sandbox);
const stage5 = sandbox.window.EDMUND_2015_B2_STAGE5;

const modelUsage = new Map();
for (const task of 'ABC') {
  stage5.models[task].units.forEach((unit, index) => {
    for (const evidenceId of unit[3]) {
      const list = modelUsage.get(evidenceId) || [];
      list.push({task, unit:index + 1, modelUnitId:`stage5-model-${task.toLowerCase()}-${String(index + 1).padStart(2, '0')}`});
      modelUsage.set(evidenceId, list);
    }
  });
}

const units = [];
for (const unit of stage4.units) {
  const tasks = Array.isArray(unit.tasks) ? unit.tasks.filter(task => 'ABC'.includes(task)) : [];
  const usages = modelUsage.get(unit.id) || [];
  units.push({
    id:`stage5-ledger:${unit.id}`,
    evidenceId:unit.id,
    sourceKind:'data-file',
    sourceId:unit.sourceId,
    printedPage:unit.printedPage,
    exactPhrase:unit.exactPhrase,
    tasks,
    evidenceType:unit.type,
    confirmed:unit.addToBank === true,
    replacedOrRejected:unit.type === 6 || unit.decision === '淘汰' || unit.replacesEarlierInformation === true,
    updateStatus:unit.laterUpdate ? 'later-update' : unit.provisional ? 'provisional' : unit.confirmed ? 'confirmed' : 'context',
    paraphraseRequired:unit.paraphraseRequired === true || tasks.includes('C'),
    mandatory:usages.length > 0,
    plannedLocation:usages.length ? usages.map(item => `Task ${item.task} model unit ${item.unit}`) : 'Evidence bank / learner selection',
    modelUsage:usages,
    answerHandling:unit.answerHandling,
    risk:unit.rationale,
    copyWarning:unit.addToBank ? 'Use the fact, not the source wording. Combine related points and paraphrase.' : 'Do not copy this unit into the final answer unless a later confirmed ledger item explicitly restores it.'
  });
}

for (const cue of stage3.cues) {
  const cueId = `cue:${cue.id}`;
  const usages = modelUsage.get(cueId) || [];
  units.push({
    id:`stage5-ledger:${cueId}`,
    evidenceId:cueId,
    sourceKind:'listening',
    sourceId:'2015-part-b-conference',
    printedPage:3,
    exactPhrase:cue.quote,
    listeningCueId:cue.id,
    endpointSeconds:cue.sourceEnd,
    tasks:cue.task && 'ABC'.includes(cue.task) ? [cue.task] : [],
    evidenceType:cue.task === 'A' ? 1 : cue.task === 'B' ? 2 : 5,
    confirmed:cue.task === 'A' || cue.task === 'B',
    replacedOrRejected:false,
    updateStatus:'confirmed-listening-cue',
    paraphraseRequired:true,
    mandatory:usages.length > 0,
    plannedLocation:usages.length ? usages.map(item => `Task ${item.task} model unit ${item.unit}`) : 'Listening note / learner selection',
    modelUsage:usages,
    answerHandling:cue.note,
    rejectedAlternatives:cue.rejectedAlternatives,
    risk:cue.rejectedAlternatives.length ? `Reject: ${cue.rejectedAlternatives.join('; ')}` : 'Preserve the cue meaning and its task ownership.',
    copyWarning:'Convert the listening note into complete prose; do not paste the note as a sentence.'
  });
}

const output = {
  schemaVersion:1,
  version:stage5.version,
  authority:stage5.modelAuthority,
  generatedFrom:[
    'paper3/2015-b2/stage3-cue-ledger.json',
    'paper3/2015-b2/stage4-evidence-ledger.json',
    'paper3/2015-b2/super-curation-stage5-data.js'
  ],
  counts:{
    total:units.length,
    confirmed:units.filter(unit => unit.confirmed).length,
    rejectedOrReplaced:units.filter(unit => unit.replacedOrRejected).length,
    byTask:Object.fromEntries([... 'ABC'].map(task => [task, units.filter(unit => unit.tasks.includes(task)).length]))
  },
  units
};

const briefs = {
  schemaVersion:1,
  version:stage5.version,
  authority:'Original 2015 Question-Answer Book, boss letter, Data File and listening cue ledger.',
  tasks:Object.fromEntries([... 'ABC'].map(task => [task, stage5.tasks[task]]))
};

fs.writeFileSync(path.join(base, 'stage5-content-ledger.json'), `${JSON.stringify(output, null, 2)}\n`);
fs.writeFileSync(path.join(base, 'stage5-task-briefs.json'), `${JSON.stringify(briefs, null, 2)}\n`);
console.log(JSON.stringify({ledger:output.counts, taskBriefs:Object.keys(briefs.tasks)}, null, 2));
