import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const base=process.env.PAPER3_BASE_URL||'http://127.0.0.1:8771';
const output=path.join(root,'tmp/stage5-screens');
fs.mkdirSync(output,{recursive:true});
const manifest=[];
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1600,height:1100},deviceScaleFactor:1});
await page.goto(`${base}/paper3/2015-b2/?curation=1&stage=writing`,{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.EDMUND_2015_B2_STAGE5_DEBUG?.getState().active===true);
await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.reset());
await page.locator('#stage5-workspace').scrollIntoViewIfNeeded();

async function shot(number,name,description){
  const file=`${String(number).padStart(2,'0')}-${name}.png`;
  await page.screenshot({path:path.join(output,file),fullPage:false});
  manifest.push({number,file,description,state:await page.evaluate(()=>{const s=window.EDMUND_2015_B2_STAGE5_DEBUG.getState();return{task:s.task,stepId:s.stepId,activeTab:s.activeTab};})});
}
async function task(task){await page.evaluate(task=>window.EDMUND_2015_B2_STAGE5_DEBUG.switchTask(task),task);}
async function tab(name){await page.locator(`#stage5-workspace-tabs [data-tab="${name}"]`).click();if(name==='model')await page.waitForTimeout(700);}

await task('A');await shot(1,'task-a-workspace','Task A clean draft workspace with the unsolicited task brief removed');
await page.evaluate(()=>{const a=window.EDMUND_2015_B2_STAGE5_DEBUG;a.setSubject('A','Merchandise quotation for Bubblegum’s Asian tour');a.setPlan('A','Purpose and event\nProducts and design details\nQuantity and deadline\nQuotation request');a.setDraft('A','Dear Ms Wong,\n\nI am writing to enquire about merchandise for Bubblegum’s Asian tour.\n\n[Independent learner draft continues here.]\n\nYours sincerely,\nStarsky Chung');});
await tab('draft');await shot(2,'task-a-planning-draft','Independent Task A planning, subject and draft fields');
await page.locator('#stage5-evidence-filter').selectOption('listening');await shot(3,'task-a-listening-evidence','Task A listening-only evidence filter');
await tab('checklist');await shot(4,'task-a-checklist','Task A task-specific final checklist');
await tab('submission');await shot(5,'task-a-submission','Task A explicit answer-book bridge and data-safety notice');

await task('B');await shot(6,'task-b-workspace','Task B clean draft workspace and evidence bank');
await page.evaluate(()=>{const a=window.EDMUND_2015_B2_STAGE5_DEBUG;a.setSubject('B','Filming request for 19 May');a.setPlan('B','Why the Peak\nTourism benefit\nOperations and security\nHeavy equipment\nApproval');a.setDraft('B','Dear Ms Ma,\n\nI am writing to provide the requested information about filming at The Peak Sky Deck.\n\n[Independent learner draft continues here.]\n\nYours sincerely,\nStarsky Chung');});await tab('draft');await shot(7,'task-b-planning-draft','Independent Task B planning, subject and draft fields');
await page.locator('#stage5-evidence-filter').selectOption('data');await shot(8,'task-b-data-evidence','Task B Data File evidence filter');
await tab('checklist');await shot(9,'task-b-checklist','Task B task-specific final checklist');
await tab('submission');await shot(10,'task-b-submission','Task B explicit answer-book bridge');

await task('C');await shot(11,'task-c-workspace','Task C clean draft workspace and evidence bank');
await page.evaluate(()=>{const a=window.EDMUND_2015_B2_STAGE5_DEBUG;a.setPlan('C','Factual headline\nIncident and attributed claim\nMark’s account\nBernie Lee\nDonna Rae');a.setDraft('C','What Happened in Notting Hill?\n\nOn 13 March, photographer Ruari King approached Mark Nelson near his home.\n\n[Independent learner article continues here.]');});await tab('draft');await shot(12,'task-c-planning-draft','Independent Task C planning and article draft');
await page.locator('#stage5-evidence-filter').selectOption('data');await shot(13,'task-c-data-evidence','Task C factual evidence bank');
await tab('checklist');await shot(14,'task-c-checklist','Task C factuality and paraphrase checklist');
await tab('submission');await shot(15,'task-c-submission','Task C explicit answer-book bridge');

await task('B');await tab('model');await shot(16,'canonical-model-task-b','Continuous Full-Marks-Target Task B model with inline sentence highlighting and the guide in the left dock');
await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.openSource('2015-data-hket-article-peak-sky-deck-recognition-row'));await shot(17,'source-reference','Movable source-reference preview with exact phrase and handling');

await page.locator('#stage5-source-return').click();
await page.evaluate(()=>window.EDMUND_2015_B2_STAGE5_DEBUG.deactivate());
await page.locator('#paper3-writing-submission').scrollIntoViewIfNeeded();await shot(18,'writing-submission-bridge','Shared three-task Writing Submission bridge');

fs.writeFileSync(path.join(output,'manifest.json'),`${JSON.stringify({createdAt:new Date().toISOString(),viewport:'1600x1100',screenshots:manifest},null,2)}\n`);
await browser.close();
console.log(JSON.stringify({ok:true,count:manifest.length,output},null,2));
process.exit(0);
