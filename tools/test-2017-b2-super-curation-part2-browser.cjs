const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const runtime='/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const {chromium}=require(runtime);
const root=path.resolve(__dirname,'..');
const output=process.env.CURATION_SCREENSHOT_DIR||path.join(root,'tmp/2017-b2-part2-screenshots');
fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!file.startsWith(root+'/'))return res.writeHead(403).end();fs.readFile(file,(error,data)=>{if(error)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':data.length});res.end(data);});});

(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const browser=await chromium.launch({headless:true});try{
  const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});const errors=[];page.on('pageerror',error=>errors.push(error.message));await page.route('https://**/*',route=>route.abort());
  const url=`http://127.0.0.1:${server.address().port}/paper3/2017-b2/index.html?curation=1`;
  await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});

  await page.evaluate(()=>{
    const lesson=window.EDMUND_2017_B2_SUPER_CURATION_PART1;
    const ids=lesson.steps.map(step=>step.id);
    localStorage.setItem('edmund-paper3-2017-b2-curation',JSON.stringify({schema:1,state:{sequenceVersion:lesson.version,currentStepId:ids.at(-1),completedIds:ids,bookmarks:[],spotlight:true,stageComplete:true,open:true,updated:Date.now()}}));
  });
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
  assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 16$/,'schema-1 completion migrates to Part 2 step 1');
  assert.equal(await page.locator('[data-stage-id="instruction"] .curation-stage-status').innerText(),'完成');
  assert.equal(await page.locator('[data-stage-id="categorize"]').getAttribute('aria-current'),'step');
  assert.equal(await page.locator('.curation-stage-item:disabled').count(),0,'all stages remain freely accessible');
  await page.locator('[data-stage-id="writing"]').click();
  assert.equal(await page.locator('#curation-writing-workspace').isVisible(),true,'Stage 5 opens and completes Stages 1–4');
  assert.equal(await page.locator('[data-stage-id="writing"] .curation-stage-status').innerText(),'0/45');
  for(const stageId of ['instruction','categorize','podcast','data'])assert.equal(await page.locator(`[data-stage-id="${stageId}"] .curation-stage-status`).innerText(),'完成');
  await page.locator('[data-stage-id="categorize"]').click();
  assert.match(await page.locator('#curation-step-count').innerText(),/^16 \/ 16$/,'opening Stage 5 completes Stage 2');
  page.once('dialog',dialog=>dialog.accept());await page.locator('#curation-reset').click();
  assert.equal(await page.locator('[data-stage-id="categorize"]').getAttribute('aria-current'),'step');
  assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 16$/);
  assert.equal(await page.locator('#curation-task-controls input[value="B"]').isChecked(),true);
  assert.equal(await page.locator('#curation-task-controls input[value="uncertain"]').isChecked(),false);
  assert.equal(await page.locator('.curation-category-stamps').count(),1);
  await page.screenshot({path:path.join(output,'2017-b2-part2-first-step-task-b.png'),fullPage:false});

  await page.locator('#curation-spotlight').uncheck();assert.equal(await page.locator('.curation-mask-top').isVisible(),false,'non-spotlight mode removes masks');
  await page.locator('#curation-spotlight').check();assert.equal(await page.locator('.curation-mask-top').isVisible(),true,'spotlight mode restores masks');
  await page.locator('#curation-task-controls input[value="A"]').check();
  await page.locator('#curation-task-controls input[value="B"]').uncheck();
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
  assert.equal(await page.locator('#curation-task-controls input[value="A"]').isChecked(),true,'changed classification persists after first-step reload');
  assert.equal(await page.locator('#curation-task-controls input[value="B"]').isChecked(),false);
  const originalTasks=await page.evaluate(()=>JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-curation')).state.categorySelections['2017-category-flora-fauna-extract'].originalTasks);
  assert.deepEqual(originalTasks,['B'],'future revisions preserve the original authored classification');
  await page.locator('#curation-task-controls input[value="B"]').check();await page.locator('#curation-task-controls input[value="A"]').uncheck();

  await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^2 \/ 16$/);assert.equal(await page.locator('#curation-task-controls input[value="A"]').isChecked(),true);await page.screenshot({path:path.join(output,'2017-b2-part2-representative-task-a.png'),fullPage:false});
  await page.locator('#curation-next').click();await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^4 \/ 16$/);assert.equal(await page.locator('#curation-task-controls input[value="C"]').isChecked(),true);await page.screenshot({path:path.join(output,'2017-b2-part2-representative-task-c.png'),fullPage:false});

  for(let expected=5;expected<=8;expected++){await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 16$`));}
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^8 \/ 16$/,'middle reload restores stable Part 2 ID');
  await page.locator('[data-stage-id="instruction"]').click();assert.match(await page.locator('#curation-step-count').innerText(),/^44 \/ 44$/,'Part 1 retains its completed position');
  await page.locator('[data-stage-id="categorize"]').click();assert.match(await page.locator('#curation-step-count').innerText(),/^8 \/ 16$/,'returning to Part 2 restores its stable position');

  for(let expected=9;expected<=11;expected++){await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 16$`));}
  assert.equal(await page.locator('#curation-task-controls input[value="A"]').isChecked(),true);assert.equal(await page.locator('#curation-task-controls input[value="B"]').isChecked(),true);assert.match(await page.locator('.curation-category-stamps[data-category-id="2017-category-business-matters-note-sheet"]').getAttribute('aria-label'),/Task A plus Task B/);await page.screenshot({path:path.join(output,'2017-b2-part2-multi-task-note-sheet.png'),fullPage:false});
  await page.locator('#curation-revision-toggle').click();assert.equal(await page.locator('#curation-revision').isVisible(),true);assert.match(await page.locator('#curation-revision').innerText(),/可能的後續分類/);

  await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^12 \/ 16$/);assert.equal(await page.locator('#curation-task-controls input[value="uncertain"]').isChecked(),true);assert.equal(await page.locator('#curation-task-controls input[value="A"]').isChecked(),false);assert.match(await page.locator('.curation-category-stamps[data-category-id="2017-category-note-jade-islands-facts"]').getAttribute('aria-label'),/暫定分類：待分類/);await page.screenshot({path:path.join(output,'2017-b2-part2-uncertain-document.png'),fullPage:false});

  for(let expected=13;expected<=14;expected++){await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 16$`));}
  assert.equal(await page.locator('#curation-task-controls input[value="A"]').isChecked(),true);assert.equal(await page.locator('#curation-task-controls input[value="C"]').isChecked(),true);await page.screenshot({path:path.join(output,'2017-b2-part2-multi-task-document.png'),fullPage:false});
  await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^15 \/ 16$/);assert.equal(await page.locator('#curation-task-controls input[value="B"]').isChecked(),true);
  await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^16 \/ 16$/);assert.equal(await page.locator('#curation-task-controls').isVisible(),false);assert.match(await page.locator('#curation-next').innerText(),/完成 Stage 2/);await page.screenshot({path:path.join(output,'2017-b2-part2-final-step.png'),fullPage:false});
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^16 \/ 16$/,'last-step reload restores stable ID');
  await page.locator('#curation-next').click();assert.equal(await page.locator('#curation-next').innerText(),'Stage 2 已完成 ✓');assert.equal(await page.locator('#curation-next').isDisabled(),true);assert.equal(await page.locator('[data-stage-id="categorize"]').getAttribute('aria-current'),'step');assert.equal(await page.locator('[data-stage-id="podcast"]').isDisabled(),false,'Stage 3 remains directly available after Stage 2 completion');assert.equal(await page.locator('[data-stage-id="categorize"] .curation-stage-status').innerText(),'完成');await page.screenshot({path:path.join(output,'2017-b2-part2-completed.png'),fullPage:false});
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^16 \/ 16$/,'completed re-entry restores the final stable ID');assert.equal(await page.locator('#curation-next').innerText(),'Stage 2 已完成 ✓');assert.equal(await page.locator('#curation-next').isDisabled(),true);assert.equal(await page.locator('[data-stage-id="podcast"]').isDisabled(),false);

  for(let expected=15;expected>=1;expected--){await page.locator('#curation-prev').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 16$`));assert.equal(await page.locator('.curation-category-stamps').count(),expected,'Back removes future classifications');}
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 16$/,'first-step reload restores after reverse journey');
  await page.locator('#curation-prev').click();assert.match(await page.locator('#curation-step-count').innerText(),/^44 \/ 44$/,'Previous from Part 2 returns to completed Part 1');assert.equal(await page.locator('.curation-category-stamps').count(),0,'Part 1 view exposes no future Part 2 stamps');

  assert.ok(!errors.length,errors.join('\n'));
  console.log(`2017 B2 Part 2 browser regression passed; screenshots: ${output}`);
}finally{await browser.close();server.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
