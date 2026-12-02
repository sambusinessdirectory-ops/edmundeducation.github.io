import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

/* Static Stage 5 contract. Baseline d434c49d800bb289b031609f696e857373128648;
   source hashes and local-review status are embedded in the governed data file. */
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const evaluate=file=>{const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox);return sandbox.window;};
const stage1=evaluate('paper3/2016-b2/super-curation-data.js').EDMUND_2016_B2_CURATION;
const stage3=evaluate('tools/paper3/2016-b2/source/super-curation-stage3-data.js').EDMUND_2016_B2_STAGE3;
const stage4=evaluate('tools/paper3/2016-b2/source/super-curation-stage4-data.js').EDMUND_2016_B2_CURATION_STAGE4;
const stage5=evaluate('tools/paper3/2016-b2/source/super-curation-stage5-data.js').EDMUND_2016_B2_CURATION_STAGE5;
const controller=fs.readFileSync(path.join(root,'tools/paper3/2016-b2/source/super-curation-stage5.js'),'utf8');
const css=fs.readFileSync(path.join(root,'paper3/2016-b2/super-curation.css'),'utf8');
const html=fs.readFileSync(path.join(root,'paper3/2016-b2/index.html'),'utf8');
const loader=fs.readFileSync(path.join(root,'paper3/2016-b2/super-curation-stage5-loader.js'),'utf8');
const runtime=zlib.gunzipSync(fs.readFileSync(path.join(root,'paper3/2016-b2/stage5-runtime.js.gz'))).toString('utf8');

assert.equal(stage5.version,'2016-b2-super-curation-stage5-v3-unified-journey');
assert.equal(stage5.schema,3);
assert.equal(stage5.architectureVersion,'golden-manual-2025-b2-v8.2-stage5-unified-a-to-c-journey');
assert.equal(stage5.sourceStatus,'local-review');
assert.deepEqual(Array.from(Object.keys(stage5.tasks)),['A','B','C']);
assert.deepEqual(Object.fromEntries(Object.entries(stage5.tasks).map(([task,value])=>[task,value.units.length])),{A:9,B:10,C:16});
assert.deepEqual(Object.fromEntries(Object.entries(stage5.tasks).map(([task,value])=>[task,value.taskNumber])),{A:8,B:9,C:10});
assert.deepEqual(Object.fromEntries(Object.entries(stage5.tasks).map(([task,value])=>[task,value.page])),{A:11,B:13,C:15});
assert.equal(Object.values(stage5.tasks).flatMap(task=>task.units).every(unit=>['function','form','effect','transfer','caution'].every(key=>unit[key])),true,'every model unit has the five mostly-Chinese pedagogical fields');
assert.equal(new Set(Object.values(stage5.tasks).flatMap(task=>task.units.map(unit=>unit.id))).size,35,'all unit IDs are stable and unique');

const stage1Ids=new Set(stage1.steps.map(item=>item.id));
const stage3Ids=new Set(stage3.cues.map(item=>`p3-cue-${item.id}`));
const stage4Ids=new Set(stage4.records.map(item=>item.id));
const unresolved=[];
for(const [task,spec] of Object.entries(stage5.tasks))for(const unit of spec.units)for(const source of unit.sources||[]){const known=source.stage==='stage1'?stage1Ids:source.stage==='stage3'?stage3Ids:source.stage==='stage4'?stage4Ids:new Set();if(!known.has(source.id))unresolved.push({task,unit:unit.id,source});}
assert.deepEqual(unresolved,[],'every source reference resolves to a stable earlier-stage ID');
assert.equal(Object.values(stage5.tasks).flatMap(task=>task.units).filter(unit=>unit.sources?.length).length,25);
assert.equal(Object.values(stage5.tasks).flatMap(task=>task.units).flatMap(unit=>unit.sources||[]).length,49,'49 mapped source uses each receive a visit and return');
const sequenceCounts=Object.fromEntries(Object.entries(stage5.tasks).map(([task,spec])=>{const references=spec.units.flatMap(unit=>unit.sources||[]).length;return [task,spec.units.length+references*2];}));
assert.deepEqual(sequenceCounts,{A:37,B:40,C:56});
assert.equal(Object.values(sequenceCounts).reduce((sum,count)=>sum+count,0),133,'stable Stage 5 route has 35 units, 49 visits and 49 returns');
assert.equal(Object.values(stage5.tasks).flatMap(task=>task.units).filter(unit=>!unit.sources?.length).every(unit=>['heading','salutation','signoff','sentence'].includes(unit.role)),true);

const fullText=task=>stage5.tasks[task].units.map(unit=>unit.text).join('\n');
const exactModels={
  A:`Dear Ms Ip,\nWe wish to borrow the Chang Yee Tak Plough for our exhibition, Farming in the New Territories.\nIt is the only undamaged eighteenth-century wood-and-iron plough and is in almost perfect condition.\nIf you approve the loan, a glass cover will protect it, and all staff will be trained to handle valuable objects.\nThe museum will insure it during transport and display.\nWe will also pay all delivery and return costs and use experienced movers trained to handle borrowed objects.\nMay we also have permission to photograph the plough for use on our new museum posters?\nWe hope these arrangements reassure you and look forward to your reply.\nYours sincerely,\nIndy Wong`,
  B:`The Wang Chung farmhouse lay at the bottom of Wang Chung Reservoir until a historic fall in the water level revealed it.\nIn 2015, it was carefully moved and rebuilt brick by brick inside the museum.\nIts village had disappeared beneath the reservoir when it was constructed in 1990.\nThe farmhouse recalls a distinctive farming community.\nWang Chung's S-shaped fields produced luxury pearl rice that was sold across China.\nDuring the Pineapple Festival, villagers offered pineapples to the god of farming.\nInside the farmhouse stands a cupboard with a remarkable story.\nWhen Typhoon Ellen caused a flash flood in 1983, two young sisters climbed onto it and floated for two days before being rescued.\nWhile waiting for rescue, the sisters carved a prayer on its left door, asking Guanyin to save them.\nVisit this reconstructed home to discover the village, its traditions and an extraordinary story of survival.`,
  C:`Smoking in the Toilets\nVisitors have been smoking in the toilets.\nOn 4 April, thirteen visitors were found smoking there.\nThe smoke activated the fire alarm and the museum had to be evacuated.\nWe recommend installing a recorded no-smoking announcement that plays whenever the toilet door opens.\nSchool Groups\nSome schoolchildren become bored, behave unsafely and receive too little supervision because there are not enough staff to help visiting groups.\nIn one incident, a girl fell from the plastic ox and broke her arm.\nFull-time staff should therefore accompany school groups throughout their visits and help teachers supervise pupils.\nPart-time staff should also prepare worksheets so that pupils have a structured and engaging activity during their visit.\nMuseum Signs\nVisitors sometimes become lost because the signs are difficult to notice and read.\nIn one incident, a school group became lost and was found in the basement when the museum was closing.\nThe visitor survey shows that the number of signs is generally satisfactory, so additional signs are unnecessary.\nInstead, the lettering should be enlarged and the signs should use brighter, more eye-catching colours.\nThese changes would make directions easier to notice and read.`
};
for(const task of ['A','B','C'])assert.equal(fullText(task),exactModels[task],`Task ${task} model remains verbatim`);
assert.doesNotMatch(fullText('B'),/Fanling|14 grandchildren|great granddaughter/,'rejected Fanling personal-life branch stays out of Task B');
assert.match(fullText('C'),/thirteen visitors were found smoking/);
assert.match(fullText('C'),/no-smoking announcement/);
assert.match(fullText('C'),/number of signs is generally satisfactory/);
assert.doesNotMatch(fullText('C'),/more signs should|additional signs are needed/);

assert.match(controller,/完整成品一直顯示/);
assert.match(controller,/curation-stage5-model/);
assert.match(controller,/stage3\.showAllAnnotations/);
assert.match(controller,/stage4\.showAllAnnotations/);
assert.match(controller,/usedKeys/);
assert.match(controller,/curation-stage5-preview/);
assert.match(controller,/kind:'visit'/);
assert.match(controller,/kind:'return'/);
assert.match(controller,/openPreview\(step\.reference,\{automatic:true\}\)/);
assert.match(controller,/curation-stage5-source-use-mark/);
assert.match(controller,/curation-stage5-note-mirror/);
assert.match(controller,/revealSourceMark/);
assert.match(controller,/const journey=taskKeys\.flatMap/,'Task A, B and C form one unified journey');
assert.match(controller,/stored\?\.schema===2/,'legacy three-flow v2 state migrates to the unified cursor');
assert.match(controller,/stored\?\.schema===1/,'legacy v1 positions migrate to the unified stable step ID');
assert.doesNotMatch(controller,/state\.stepIds|state\.task|completeTasks\.length/,'no task-local cursor or three-task completion model remains');
assert.doesNotMatch(controller,/選擇寫作任務|curation-stage5-task-nav/,'no A/B/C tab bar presents three separate flows');
assert.match(controller,/prefers-reduced-motion/);
assert.doesNotMatch(controller,/Your independent draft|你的獨立草稿|你會先標哪個任務|Draft first|範文句/);
assert.doesNotMatch(controller,/createElement\(['"]textarea|make\(['"]textarea/,'Stage 5 reuses native answer fields and creates no duplicate draft box');
assert.match(css,/\.curation-stage5-model article/);
assert.match(css,/\.curation-stage5-unit\.is-current/);
assert.match(css,/\.curation-stage5-keyword\.keyword-A/);
assert.match(css,/\.curation-stage5-structure/);
assert.match(css,/\.curation-stage5-bank li\.is-used::after/);
assert.match(css,/\.curation-stage5-source-use-mark/);
assert.match(css,/\.curation-stage5-note-mirror/);
assert.match(css,/\.curation-stage5-source-use-mark\.is-source-focus/);
assert.match(css,/background:#246fbd/);
assert.match(css,/prefers-reduced-motion:reduce/);
assert.match(html,/super-curation\.css\?v=20261201-stage5-v3-unified/);
assert.match(html,/super-curation-stage5-loader\.js\?v=20261201-stage5-v3-unified/);
assert.match(loader,/DecompressionStream/);
assert.match(loader,/stage5-runtime\.js\.gz\?v=20261201-stage5-v3-unified/);
assert.match(runtime,/EDMUND_2016_B2_CURATION_STAGE5_DEBUG/);
assert.match(runtime,/b7cf09c9ab726b2e74337a13e8d3906a4757c05fe99989a83f23067d0f8218f7/);

console.log('2016 B2 Super Curation Part 5 static contract: PASS (133 stable steps; 49 automatic source visits and returns; all source IDs resolved)');
