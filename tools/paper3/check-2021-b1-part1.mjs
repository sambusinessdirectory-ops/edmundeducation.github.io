import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'../..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const dataSource=read('paper3/2021-b1/super-curation-data.js');
const context={window:{},Object};
vm.runInNewContext(dataSource,context,{filename:'super-curation-data.js'});
const {steps,version}=context.window.B1_PART1_DATA;

assert.equal(version,1);
assert.equal(steps.length,49,'Part 1 count must be derived as 38 source units + 11 routes');
assert.equal(steps.filter(step=>step.mode==='source').length,38);
assert.equal(steps.filter(step=>step.mode==='route').length,11);
assert.equal(new Set(steps.map(step=>step.id)).size,steps.length,'stable IDs must be unique');
assert.deepEqual([...new Set(steps.filter(step=>step.task).map(step=>step.task))].sort(),['A','B','C']);

const sourceIds=new Set(steps.filter(step=>step.mode==='source').map(step=>step.id));
for(const step of steps){
  assert.match(step.id,/^b1-p1-/);
  assert.ok(step.title?.trim());assert.ok(step.quote?.trim());assert.ok(step.explanation?.trim());assert.ok(step.result?.trim());
  if(step.mode==='source'){
    assert.ok(step.targetKey?.trim());assert.equal(step.phrase,step.quote);
  }else{
    assert.ok(sourceIds.has(step.from),`${step.id} must point back to an earlier source unit`);
    assert.ok(steps.findIndex(item=>item.id===step.from)<steps.indexOf(step),`${step.id} route must follow its cue`);
    assert.match(step.targetSelector,/^#page-(3|5|6|7|8|9|10)\b/);
  }
}

const expectedNoise=['b1-p1-boss-01-to','b1-p1-boss-02-from','b1-p1-boss-03-subject','b1-p1-boss-05-greeting','b1-p1-boss-27-thanks','b1-p1-boss-28-signature'];
for(const id of expectedNoise)assert.equal(steps.find(step=>step.id===id)?.kind,'reject',`${id} must be an actual red-strike unit`);

const html=read('paper3/2021-b1/index.html');
for(const asset of ['./super-curation.css?v=20261203','./super-curation-data.js?v=20261203','./super-curation.js?v=20261203'])assert.ok(html.includes(asset),`index is missing ${asset}`);
for(const required of ['You are Nico Lin.','Special Arrangements Form','Tennis Activity Day','Response to the Hong Kong Press &amp; Journal article'])assert.ok(html.includes(required),`native source is missing ${required}`);

const controller=read('paper3/2021-b1/super-curation.js');
assert.ok(controller.includes("disabled=i>0"),'Stages 2–5 must remain locked');
assert.ok(controller.includes("localStorage.setItem"),'saved progress must remain local and reloadable');
assert.ok(controller.includes("behavior:'auto'"),'source routing must not animate the background across pages');
assert.ok(controller.includes("syncMarks"),'visible marks must be rebuilt from the current cursor');

console.log('2021 B1 Part 1 static contract valid: 49 steps, 38 source units, 11 routes.');
