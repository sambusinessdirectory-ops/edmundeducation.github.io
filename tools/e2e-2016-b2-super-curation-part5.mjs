import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

/* Browser acceptance for the local-review Stage 5 build.
 * Baseline d434c49d800bb289b031609f696e857373128648; this harness never deploys. */
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=process.env.CURATION_OUTPUT_DIR||path.join(root,'test-results/2016-b2-part5');
fs.mkdirSync(output,{recursive:true});
const requireRuntime=createRequire('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/package.json');
const {chromium}=requireRuntime('playwright');
const mime=new Map([['.html','text/html; charset=utf-8'],['.js','text/javascript; charset=utf-8'],['.css','text/css; charset=utf-8'],['.gz','application/gzip'],['.webp','image/webp'],['.png','image/png'],['.svg','image/svg+xml'],['.mp3','audio/mpeg']]);
const server=http.createServer((request,response)=>{const pathname=decodeURIComponent(new URL(request.url,'http://127.0.0.1').pathname);let file=path.join(root,pathname);if(pathname.endsWith('/'))file=path.join(file,'index.html');if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory())return response.writeHead(404).end('Not found');response.setHeader('Content-Type',mime.get(path.extname(file))||'application/octet-stream');fs.createReadStream(file).pipe(response);});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const port=server.address().port;
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[],networkIssues=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error'&&!message.text().startsWith('Failed to load resource:'))errors.push(message.text());});
page.on('response',response=>{if(response.status()>=400)networkIssues.push(`${response.status()} ${response.url()}`);});
try{
  await page.goto(`http://127.0.0.1:${port}/paper3/2016-b2/`,{waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG?.version==='2016-b2-super-curation-stage5-v3-unified-journey');
  await page.evaluate(()=>localStorage.clear());
  await page.reload({waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG);

  const button=page.locator('.curation-stage-item[data-stage="writing"]');
  assert.equal(await button.isDisabled(),false,'Stage 5 is freely accessible without completing earlier stages');
  if(await page.evaluate(()=>document.querySelector('.curation-stage').hidden))await page.locator('#curation-toggle').click();
  await button.click();
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().active===true);

  const cumulative=await page.evaluate(()=>({
    stage1:[document.querySelectorAll('.curation-mark.is-revealed').length,document.querySelectorAll('.curation-mark').length],
    stage2:[document.querySelectorAll('.curation-category-icons:not([hidden])').length,window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG.categories.filter(item=>item.id!=='p2-category-note-sheet').length],
    stage3:[document.querySelectorAll('.curation-transcript-sentence.is-reviewed').length,window.EDMUND_2016_B2_CURATION_STAGE3_DEBUG.transcriptSentences.length],
    stage3Notes:[...document.querySelectorAll('.curation-native-note-field')].flatMap(field=>field.value.split('\n').filter(Boolean)).length,
    stage4:window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getPersistentHighlightAudit(),
    stage5:window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState(),
    model:window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getModelAudit(),
    bank:window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getBankAudit()
  }));
  assert.equal(cumulative.stage1[0],cumulative.stage1[1],'direct Stage 5 displays every Stage 1 annotation');
  assert.equal(cumulative.stage2[0],cumulative.stage2[1],'direct Stage 5 displays every Stage 2 classification');
  assert.equal(cumulative.stage3[0],cumulative.stage3[1],'direct Stage 5 displays every Stage 3 transcript decision');
  assert.equal(cumulative.stage3Notes,12,'direct Stage 5 projects all 12 generated listening notes');
  for(const key of ['aMissing','bMissing','cMissing','contextMissing','hintMissing','rejectedMissing'])assert.deepEqual(cumulative.stage4[key],[],`Stage 4 ${key} is fully projected in Stage 5`);
  assert.equal(cumulative.stage5.task,'A');
  assert.equal(cumulative.stage5.position,0);assert.equal(cumulative.stage5.total,133);assert.equal(cumulative.stage5.stepId,'a-greeting');
  assert.deepEqual(Object.fromEntries(Object.entries(cumulative.model).map(([task,audit])=>[task,[audit.unitCount,audit.renderedUnits]])),{A:[9,9],B:[10,10],C:[16,16]});
  assert.equal(cumulative.model.A.visible,true);assert.equal(cumulative.model.B.visible,false);assert.equal(cumulative.model.C.visible,false);
  assert.match(cumulative.model.A.fullText,/Dear Ms Ip/);assert.match(cumulative.model.A.fullText,/Yours sincerely/);
  assert.equal(cumulative.bank.usedCount,0,'structural greeting consumes no evidence');
  assert.deepEqual(await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getSequenceAudit()),{total:133,unit:35,visit:49,return:49,tasks:{A:{start:0,total:37},B:{start:37,total:40},C:{start:77,total:56}}},'one route exposes all 133 A-to-C steps');
  assert.equal(await page.locator('#curation-step-jump option').count(),133,'one selector contains the complete A-to-C journey');assert.match(await page.locator('#curation-step-count').innerText(),/1\/133/);
  assert.equal(await page.locator('.curation-stage5-task-nav, .curation-stage5-bank>nav').count(),0,'no task tab bar presents three separate flows');
  assert.deepEqual(await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.targetAudit),[],'all keyword and structure spans resolve');
  assert.equal(await page.locator('.curation-stage5-model-A textarea').count(),0,'no duplicate Stage 5 draft box exists');
  assert.equal(await page.locator('.curation-stage5-model-A .curation-stage5-unit').count(),9,'the full Task A model remains in one article');
  await page.screenshot({path:path.join(output,'2016-b2-stage5-task-a-full-essay.png'),fullPage:false});

  const routeAudit=await page.evaluate(()=>{
    const debug=window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG,failures=[];
    for(const task of ['A','B','C']){
      const sequence=debug.sequences[task];
      for(let index=0;index<sequence.length;index+=1){
        const step=sequence[index];debug.goById(step.id);
        const state=debug.getState(),preview=debug.getPreviewAudit();
        const expected=[...new Set(sequence.slice(0,index+1).filter(item=>item.kind==='visit').map(item=>`${item.reference.stage}:${item.reference.id}`))].sort();
        const actual=[...state.usedSourceKeys].sort();
        if(JSON.stringify(actual)!==JSON.stringify(expected))failures.push({step:step.id,reason:'used-source-ledger',expected,actual});
        if(step.kind==='visit'){
          const expectedKey=`${step.reference.stage}:${step.reference.id}`;
          if(preview.hidden||!preview.automatic||preview.sourceKey!==expectedKey||preview.stepId!==step.id||preview.markCount<1||preview.exactMarks+preview.noteMirrors<1||!preview.targetVisible)failures.push({step:step.id,reason:'automatic-preview',preview});
        }else if(!preview.hidden)failures.push({step:step.id,reason:'preview-not-dismissed',preview});
        if(state.unitId!==step.unitId||state.stepId!==step.id||state.stepKind!==step.kind)failures.push({step:step.id,reason:'stable-step-state',state});
      }
    }
    return {failures,sourceMarkAudit:[...debug.sourceMarkAudit],transactions:[...debug.transactionLog],final:debug.getState()};
  });
  assert.deepEqual(routeAudit.failures,[],'all 133 steps preserve exact evidence-use state and automatic preview lifecycle');
  assert.deepEqual(routeAudit.sourceMarkAudit,[],'all 49 source visits mark exact original text or the exact Stage 3 note');
  assert.equal(routeAudit.transactions.filter(item=>item.type==='source-preview-auto').length>=49,true,'all 49 automatic visits are recorded');

  const reportedVisit=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.sequences.C.find(step=>step.kind==='visit'&&step.reference?.id==='p4-oconnor-email-one-group-of-our-teachers-and-students-found-themselves-lost-518dc02').id);
  await page.evaluate(id=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.goById(id),reportedVisit);
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getPreviewAudit().targetVisible===true);
  const reportedStrike=await page.locator('.curation-stage5-preview .curation-stage5-source-use-mark').innerText();
  assert.match(reportedStrike,/one group of our teachers and students found themselves lost in the basement/i,'the user-reported source opens directly on its struck original phrase');
  await page.screenshot({path:path.join(output,'2016-b2-stage5-source-strike-visible.png'),fullPage:false});

  await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.goById('a-safety'));
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().unitId==='a-safety');
  const aProgress=await page.evaluate(()=>({state:window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState(),bank:window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getBankAudit(),visibleUnits:[...document.querySelectorAll('.curation-stage5-model-A .curation-stage5-unit')].filter(node=>node.getClientRects().length).length,analysis:[...document.querySelectorAll('.curation-stage5-analysis>section')].map(node=>node.innerText)}));
  assert.equal(aProgress.visibleUnits,9,'advancing focuses within the still-complete essay');
  assert.equal(aProgress.analysis.length,5,'the five pedagogical angles are shown mostly in Traditional Chinese');
  assert.equal(aProgress.bank.usedCount>0,true);
  const aVisit=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.sequences.A.find(step=>step.kind==='visit'&&step.unitId==='a-safety').id);
  await page.setViewportSize({width:2168,height:1300});
  await page.evaluate(id=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG;debug.setPreviewRect({left:740,top:665,width:1240,height:900});debug.goById(id);},aVisit);
  assert.equal(await page.locator('.curation-stage5-preview').isVisible(),true,'mapped source visit opens automatically');
  const placement=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG,audit=debug.getPreviewAudit(),dock=document.querySelector('.curation-dock').getBoundingClientRect(),bank=document.querySelector('.curation-stage5-bank').getBoundingClientRect();return {audit,dockRight:dock.right,bankLeft:bank.left};});
  assert.equal(placement.audit.automatic,true);assert.equal(placement.audit.rect.width<=761,true,'wide saved preview is capped');assert.equal(placement.audit.rect.height<=701,true,'tall saved preview is capped');assert.equal(placement.audit.rect.left>=placement.dockRight+10,true,'preview remains clear of teaching dock');assert.equal(placement.audit.rect.right<=placement.bankLeft-10,true,'preview remains clear of evidence bank');assert.equal(placement.audit.overlapsCurrent,false,'wide desktop preview moves beside the current complete-model sentence');
  assert.match(await page.locator('.curation-stage5-preview-quote').innerText(),/glass cover|plough/i);
  assert.equal(await page.locator('.curation-stage5-preview .curation-stage5-source-use-mark').count()>0,true,'exact text inside the reconstructed original page receives the navy use mark');
  await page.screenshot({path:path.join(output,'2016-b2-stage5-task-a-source-preview.png'),fullPage:false});
  const sourceUnit=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().unitId);
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('.curation-stage5-preview').isHidden(),true,'Next closes the source window');
  assert.deepEqual(await page.evaluate(()=>{const state=window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState();return [state.stepKind,state.unitId];}),['return',sourceUnit],'Next returns to the same complete-product sentence');

  await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.switchTask('B',true));
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().task==='B');
  const bModel=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getModelAudit().B);
  assert.match(bModel.fullText,/historic fall in the water level/);assert.match(bModel.fullText,/Pineapple Festival/);assert.match(bModel.fullText,/left door/);assert.doesNotMatch(bModel.fullText,/Fanling|14 grandchildren/);
  await page.screenshot({path:path.join(output,'2016-b2-stage5-task-b-full-essay.png'),fullPage:false});

  const bVisit=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.sequences.B.find(step=>step.kind==='visit'&&step.unitId==='b-prayer').id);
  await page.evaluate(id=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.goById(id),bVisit);
  const bUsed=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().usedSourceKeys.length);
  await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.prev());
  const bRewound=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().usedSourceKeys.length);
  assert.equal(bRewound<bUsed,true,'Back from a first source visit removes only that evidence-use event');

  await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.switchTask('C',true));
  const cModel=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getModelAudit().C);
  assert.match(cModel.fullText,/thirteen visitors/);assert.match(cModel.fullText,/no-smoking announcement/);assert.match(cModel.fullText,/number of signs is generally satisfactory/);
  assert.equal((cModel.fullText.match(/Smoking in the Toilets/g)||[]).length,1);
  await page.screenshot({path:path.join(output,'2016-b2-stage5-task-c-full-essay.png'),fullPage:false});

  const nativeAnswer=page.locator('[id="2016-b2-15-response"]');await nativeAnswer.fill('Learner-authored report text must survive stage switches.');
  await page.locator('.curation-stage-item[data-stage="data"]').click();
  await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG.getState().active===true);
  assert.equal(await page.locator('.curation-stage-item[data-stage="writing"]').isDisabled(),false,'Stage 5 remains freely accessible after visiting Stage 4');
  await page.locator('.curation-stage-item[data-stage="writing"]').click();
  assert.equal(await nativeAnswer.inputValue(),'Learner-authored report text must survive stage switches.');
  const beforeStageSwitch=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState().stepId);assert.equal((await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState())).task,'C');

  await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG);if(await page.evaluate(()=>document.querySelector('.curation-stage').hidden))await page.locator('#curation-toggle').click();await page.locator('.curation-stage-item[data-stage="writing"]').click();
  assert.equal(await page.locator('[id="2016-b2-15-response"]').inputValue(),'Learner-authored report text must survive stage switches.','native answer persists through reload');
  const reloadedState=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState());assert.equal(reloadedState.task,'C');assert.equal(reloadedState.stepId,beforeStageSwitch,'the one Stage 5 cursor persists through reload');

  const migration=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG,key=debug.storageKey,original=Storage.prototype.setItem;original.call(localStorage,key,JSON.stringify({schema:1,version:'2016-b2-super-curation-stage5-v1',state:{task:'B',positions:{A:3,B:4,C:5},bookmarks:['a-safety'],spotlight:false,completeTasks:['A']}}));Storage.prototype.setItem=function(storageKey,value){if(storageKey===key)return;return original.call(this,storageKey,value);};return {expectedUnit:debug.tasks.B.units[4].id};});
  await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG);if(await page.evaluate(()=>document.querySelector('.curation-stage').hidden))await page.locator('#curation-toggle').click();await page.locator('.curation-stage-item[data-stage="writing"]').click();
  const migrated=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState());
  assert.equal(migrated.task,'B');assert.equal(migrated.unitId,migration.expectedUnit);assert.equal(migrated.stepKind,'unit');assert.deepEqual(migrated.bookmarks,['a-safety']);assert.equal(migrated.complete,false);assert.equal(migrated.spotlight,false,'legacy v1 state migrates into one A-to-C cursor');

  const migrationV2=await page.evaluate(()=>{const debug=window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG,key=debug.storageKey,original=Storage.prototype.setItem,stepId=debug.sequences.C[7].id;original.call(localStorage,key,JSON.stringify({schema:2,version:'2016-b2-super-curation-stage5-v2-auto-source-visits',state:{task:'C',stepIds:{A:debug.sequences.A[9].id,B:debug.sequences.B[12].id,C:stepId},bookmarks:['b-prayer'],spotlight:true,completeTasks:['A','B']}}));Storage.prototype.setItem=function(storageKey,value){if(storageKey===key)return;return original.call(this,storageKey,value);};return {stepId,position:debug.journey.findIndex(step=>step.id===stepId)};});
  await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG);if(await page.evaluate(()=>document.querySelector('.curation-stage').hidden))await page.locator('#curation-toggle').click();await page.locator('.curation-stage-item[data-stage="writing"]').click();
  const migratedV2=await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.getState());assert.equal(migratedV2.stepId,migrationV2.stepId);assert.equal(migratedV2.position,migrationV2.position);assert.equal(migratedV2.task,'C');assert.deepEqual(migratedV2.bookmarks,['b-prayer']);assert.equal(migratedV2.complete,false,'legacy three-flow v2 state becomes one unified cursor at the active task position');

  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG.goById('c-signs-recommendation'));
  const mobile=await page.evaluate(()=>({dock:document.querySelector('.curation-dock').getBoundingClientRect(),current:document.querySelector('.curation-stage5-unit.is-current').getBoundingClientRect(),horizontal:document.documentElement.scrollWidth-document.documentElement.clientWidth}));
  assert.equal(mobile.dock.right<=390&&mobile.dock.left>=0,true,'mobile dock stays reachable');
  assert.equal(mobile.horizontal<=2,true,'390px Stage 5 has no essential horizontal overflow');
  await page.screenshot({path:path.join(output,'2016-b2-stage5-mobile-390.png'),fullPage:false});

  assert.deepEqual(errors,[],'browser console/page errors');assert.deepEqual(networkIssues,[],'network responses');
  fs.writeFileSync(path.join(output,'manifest.json'),JSON.stringify({version:'2016-b2-super-curation-stage5-v3-unified-journey',stableSteps:133,unifiedJourney:true,automaticSourceVisits:49,sourceReturns:49,viewportDesktop:'1600x1000',viewportWide:'2168x1300',viewportMobile:'390x844',reducedMotion:true,screenshots:fs.readdirSync(output).filter(file=>file.endsWith('.png')).sort()},null,2));
  console.log('2016 B2 Super Curation Part 5 browser acceptance: PASS');
}finally{await browser.close();server.close();}
