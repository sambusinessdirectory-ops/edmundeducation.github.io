const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const runtime='/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const {chromium}=require(runtime);
const root=path.resolve(__dirname,'..');
const output=process.env.CURATION_SCREENSHOT_DIR||'/private/tmp/2017-b2-part1-screenshots';
fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!file.startsWith(root+'/'))return res.writeHead(403).end();fs.readFile(file,(error,data)=>{if(error)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':data.length});res.end(data);});});

(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const browser=await chromium.launch({headless:true});try{
  const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});const errors=[];page.on('pageerror',error=>errors.push(error.message));await page.route('https://**/*',route=>route.abort());
  const url=`http://127.0.0.1:${server.address().port}/paper3/2017-b2/index.html?curation=1`;
  await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
  assert.equal(await page.locator('.curation-stage-item').count(),5);assert.equal(await page.locator('.curation-stage-item:disabled').count(),0,'all five stages remain freely accessible');assert.equal(await page.locator('.curation-stage-item[aria-current="step"]').count(),1);assert.equal(await page.locator('[data-stage-id="categorize"] .curation-stage-status').innerText(),'未開始');
  await page.locator('[data-stage-id="writing"]').click();assert.equal(await page.locator('#curation-writing-workspace').isVisible(),true);assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),'0/45');assert.equal(await page.locator('[data-stage-id="writing"]').getAttribute('aria-current'),'step');
  for(const stageId of ['instruction','categorize','podcast','data'])assert.equal(await page.locator(`[data-stage-id="${stageId}"] .curation-stage-status`).innerText(),'完成',`opening Stage 5 completes ${stageId}`);
  const promoted=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state);
  assert.equal(promoted.stageComplete&&promoted.stage2Complete&&promoted.stage3Complete&&promoted.stage4Complete,true);
  assert.deepEqual([promoted.completedIds.length,promoted.categoryCompletedIds.length,promoted.podcastCompletedIds.length,promoted.dataCompletedIds.length],[44,16,20,231]);
  await page.locator('[data-stage-id="instruction"]').click();assert.match(await page.locator('#curation-step-count').innerText(),/^44 \/ 44$/);
  page.once('dialog',dialog=>dialog.accept());await page.locator('#curation-reset').click();
  assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 44$/);assert.equal(await page.locator('.curation-mark.is-revealed').count(),1,'fresh entry reveals only the current phrase');assert.equal(await page.locator('.curation-mark.is-revealed[data-point]').count(),0,'future requirement numbers remain hidden');assert.equal(await page.locator('.curation-mask-top').isVisible(),true);
  await page.locator('[data-stage-id="categorize"]').click();assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 16$/,'Stage 2 opens without requiring Part 1 completion');assert.equal(await page.locator('[data-stage-id="instruction"] .curation-stage-status').innerText(),'1/44','early Stage 2 access preserves unfinished Part 1 position');assert.equal(await page.locator('.curation-mark.is-revealed').count(),0,'Stage 2 view hides Part 1 marks instead of exposing future Part 1 content');await page.screenshot({path:path.join(output,'2017-b2-stage2-direct-access.png'),fullPage:false});await page.locator('[data-stage-id="instruction"]').click();assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 44$/,'returning from early Stage 2 restores Part 1 step 1');
  await page.screenshot({path:path.join(output,'2017-b2-part1-first-step.png'),fullPage:false});

  await page.locator('#curation-spotlight').uncheck();assert.equal(await page.locator('.curation-mask-top').isVisible(),false);await page.locator('#curation-spotlight').check();assert.equal(await page.locator('.curation-mask-top').isVisible(),true);
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 44$/,'beginning reload restores step 1');

  for(let index=1;index<24;index++){await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${index+1} \\/ 44$`));}
  assert.match(await page.locator('#curation-title').innerText(),/Task B|環保成果/);assert.ok(await page.locator('[data-contract-list="A"] li:not(.curation-contract-empty)').count()>=6);assert.ok(await page.locator('.curation-mark-B.is-revealed').count()>0);
  await page.screenshot({path:path.join(output,'2017-b2-part1-middle-step.png'),fullPage:false});
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^24 \/ 44$/,'middle reload restores stable step ID');

  await page.locator('#curation-step-jump').click();await page.locator('#curation-picker-search').fill('來源路線 · 開幕禮會議紀錄');await page.locator('.curation-picker-option:visible').first().click();assert.match(await page.locator('#curation-title').innerText(),/來源路線 · 開幕禮會議紀錄/);const sourceStamp=page.locator('#p1-source-team-meeting .curation-source-stamp.task-C');assert.ok(await sourceStamp.isVisible(),'route visit must stamp the target source');assert.equal(await sourceStamp.innerText(),'C');const sourceStampBox=await sourceStamp.boundingBox();assert.ok(Math.abs(sourceStampBox.width-sourceStampBox.height)<=6,'source task stamp must be square');await page.locator('.curation-route-callout').waitFor({state:'visible'});assert.ok(await page.locator('.curation-route-callout').isVisible(),'route visit must display its source callout');
  await page.screenshot({path:path.join(output,'2017-b2-part1-source-route.png'),fullPage:false});
  await page.locator('#curation-prev').click();assert.equal(await page.locator('#p1-source-team-meeting .curation-source-stamp').count(),0,'Back removes the future source stamp');
  let currentIndex=Number((await page.locator('#curation-step-count').innerText()).split(' ')[0])-1;
  let futureMarks=await page.locator('.curation-mark.is-revealed').evaluateAll((nodes,limit)=>nodes.filter(node=>Number(node.dataset.stepIndex)>limit).length,currentIndex);
  assert.equal(futureMarks,0,'Back hides every later annotation');

  page.once('dialog',dialog=>dialog.accept());await page.locator('#curation-reset').click();assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 44$/,'reset returns to the first stable step');
  for(let index=1;index<44;index++){await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${index+1} \\/ 44$`),`forward journey reaches step ${index+1}`);}
  assert.match(await page.locator('#curation-step-count').innerText(),/^44 \/ 44$/);assert.deepEqual(await page.locator('.curation-mark.is-revealed[data-point]').evaluateAll(nodes=>nodes.map(node=>`${node.dataset.task}${node.dataset.point}`)),['A1','A2','A3','B1','B2','C1','C2','C3','C4']);assert.equal(await page.locator('#curation-next').innerText(),'完成 Stage 1 並前往 Stage 2 →');
  await page.screenshot({path:path.join(output,'2017-b2-part1-final-step.png'),fullPage:false});
  await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 16$/,'Part 1 completion enters Part 2');assert.match(await page.locator('[data-stage-id="instruction"] .curation-stage-status').innerText(),/完成/);assert.equal(await page.locator('[data-stage-id="categorize"]').getAttribute('aria-current'),'step');
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 16$/,'reload re-enters Part 2 without losing Part 1');await page.locator('[data-stage-id="instruction"]').click();assert.match(await page.locator('#curation-step-count').innerText(),/^44 \/ 44$/,'return to Part 1 restores final stable step');assert.equal(await page.locator('#curation-next').isDisabled(),false);

  for(let expected=43;expected>=1;expected--){await page.locator('#curation-prev').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 44$`));currentIndex=expected-1;futureMarks=await page.locator('.curation-mark.is-revealed').evaluateAll((nodes,limit)=>nodes.filter(node=>Number(node.dataset.stepIndex)>limit).length,currentIndex);assert.equal(futureMarks,0,'reverse navigation projects no future phrase marks');}
  assert.equal(await page.locator('.curation-mark.is-revealed').count(),1,'reverse journey ends with only step 1 visible');
  assert.ok(!errors.length,errors.join('\n'));
  console.log(`2017 B2 Part 1 browser regression passed; screenshots: ${output}`);
}finally{await browser.close();server.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
