import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root=path.resolve(import.meta.dirname,'../..');
globalThis.window={};
await import(`${pathToFileURL(path.join(root,'paper3/2020-b2/super-curation-stage5-data.js')).href}?ledger=${Date.now()}`);
const config=window.EDMUND_2020_B2_STAGE5;
assert.ok(config);

const tasks=Object.fromEntries(Object.entries(config.tasks).map(([task,spec])=>[task,{
  question:spec.number,
  label:spec.label,
  nativePage:spec.page,
  answerFields:spec.answerFields,
  unitCount:spec.units.length,
  evidenceReferenceCount:spec.units.reduce((sum,unit)=>sum+unit.evidence.length,0),
  units:spec.units.map((unit,index)=>({
    sequence:index+1,
    id:unit.id,
    text:unit.text,
    pedagogicalFields:{task:unit.task,structure:unit.structure,formMeaning:unit.formMeaning,contextEffect:unit.contextEffect,formula:unit.formula},
    presentationInk:{contentPhrases:unit.contentPhrases,syntaxPhrases:unit.syntaxPhrases},
    evidence:unit.evidence
  }))
}]));
const ledger={
  schemaVersion:1,
  release:config.version,
  generatedFrom:'paper3/2020-b2/super-curation-stage5-data.js',
  canonicalModelAuthority:config.authority,
  counts:{tasks:3,units:Object.values(tasks).reduce((sum,task)=>sum+task.unitCount,0),evidenceReferences:Object.values(tasks).reduce((sum,task)=>sum+task.evidenceReferenceCount,0)},
  tasks
};
assert.deepEqual(Object.fromEntries(Object.entries(tasks).map(([task,spec])=>[task,spec.unitCount])),{A:10,B:9,C:10});
assert.equal(ledger.counts.units,29);
fs.writeFileSync(path.join(root,'paper3/2020-b2/stage5-content-ledger.json'),`${JSON.stringify(ledger,null,2)}\n`);
console.log(`Wrote Stage 5 ledger: ${ledger.counts.units} units, ${ledger.counts.evidenceReferences} evidence references.`);
