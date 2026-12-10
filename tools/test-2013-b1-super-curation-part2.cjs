const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const playwright=require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browserName=process.env.BROWSER==='firefox'?'firefox':'chromium';
const browserType=playwright[browserName];
const root=path.resolve(__dirname,'..');
const output=process.env.CURATION_SCREENSHOT_DIR||path.join(root,'tmp/2013-b1-part2-screenshots',browserName);
fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!file.startsWith(root+'/'))return res.writeHead(403).end();fs.readFile(file,(error,data)=>{if(error)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':data.length});res.end(data);});});

(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const browser=await browserType.launch({headless:true});try{
  const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.route('https://**/*',route=>route.abort());
  const url=`http://127.0.0.1:${server.address().port}/paper3/2013-b1/index.html?curation=1`;
  await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('.curation-dock').waitFor({state:'visible'});
  await page.evaluate(()=>window.EDMUND_2013_B1_CURATION_DEBUG.reset());

  const debug=await page.evaluate(()=>({
    stage1:window.EDMUND_2013_B1_CURATION_DEBUG.steps.length,
    stage2:window.EDMUND_2013_B1_CURATION_DEBUG.categories.length,
    ids:window.EDMUND_2013_B1_CURATION_DEBUG.categories.map(item=>item.id),
    metadata:window.EDMUND_2013_B1_CURATION_DEBUG.categories.map(item=>({
      id:item.id, page:item.page, selector:item.selector, documentType:item.documentType,
      writerOrSpeaker:item.writerOrSpeaker, intendedReader:item.intendedReader,
      hasDate:Object.hasOwn(item,'date'), sourceReference:item.sourceReference,
      possibleFinalTasks:item.possibleFinalTasks, verificationReminder:item.verificationReminder
    })),
    targetAudit:window.EDMUND_2013_B1_CURATION_DEBUG.targetAudit
  }));
  assert.equal(debug.stage1,81,'Stage 1 remains exactly 81 steps');
  assert.equal(debug.stage2,13,'Stage 2 has 13 real source-classification steps');
  assert.equal(new Set(debug.ids).size,13,'Stage 2 IDs are stable and unique');
  for(const item of debug.metadata){
    assert.ok(Number.isInteger(item.page),`${item.id} has a printed page`);
    assert.match(item.selector,/^#source-2013-b1-/,`${item.id} has a stable DOM target`);
    for(const field of ['documentType','writerOrSpeaker','intendedReader','sourceReference','verificationReminder'])assert.ok(item[field],`${item.id} has ${field}`);
    assert.equal(item.hasDate,true,`${item.id} records the date or an explicit null`);
    assert.ok(Array.isArray(item.possibleFinalTasks),`${item.id} stores possible later task routes`);
  }
  assert.deepEqual(debug.targetAudit,[],'all Stage 1 and Stage 2 targets resolve');
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 1 \/ 81/);
  assert.equal(await page.locator('[data-stage="categorization"]').isDisabled(),false);
  for(const id of ['podcast','data-file','writing'])assert.equal(await page.locator(`[data-stage="${id}"]`).isDisabled(),true,`${id} remains unimplemented`);

  await page.locator('[data-stage="categorization"]').click();
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 1 \/ 13 · 完成 0 \/ 13/);
  assert.equal(await page.locator('[data-stage="instruction"] .curation-stage-count').innerText(),'81/81','entering Stage 2 preserves Stage 1 as complete');
  assert.equal(await page.locator('#curation-category-controls input[value="A"]').isChecked(),true);
  assert.equal(await page.locator('#curation-quote').innerText(),'Travel statistics from the World Travel Organisation');
  await page.screenshot({path:path.join(output,'01-first-step-wto-task-a.png')});

  await page.locator('#curation-spotlight').uncheck();
  assert.equal(await page.locator('.curation-mask:visible').count(),0,'spotlight off hides all masks');
  await page.locator('#curation-spotlight').check();
  assert.ok(await page.locator('.curation-mask:visible').count()>0,'spotlight on restores masks');
  await page.locator('#curation-bookmark').click();
  assert.equal(await page.locator('#curation-bookmark').innerText(),'★','bookmark is saved');

  for(let expected=2;expected<=5;expected++){await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`步驟 ${expected} \\/ 13`));}
  assert.equal(await page.locator('#curation-category-controls input[value="A"]').isChecked(),true);
  assert.equal(await page.locator('#curation-category-controls input[value="C"]').isChecked(),true,'Travel Bloggers is shared A + C');
  await page.screenshot({path:path.join(output,'02-shared-travel-bloggers-a-c.png')});

  await page.locator('#curation-category-controls input[value="uncertain"]').check();
  assert.equal(await page.locator('#curation-category-controls input[value="A"]').isChecked(),false);
  assert.equal(await page.locator('#curation-category-controls input[value="C"]').isChecked(),false);
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('.curation-dock').waitFor({state:'visible'});
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 5 \/ 13/,'middle stable ID restores after reload');
  assert.equal(await page.locator('#curation-category-controls input[value="uncertain"]').isChecked(),true,'uncertain selection persists');
  await page.locator('#curation-category-controls input[value="A"]').check();
  await page.locator('#curation-category-controls input[value="C"]').check();
  await page.locator('#curation-revision').click();
  assert.match(await page.locator('#curation-revision-text').innerText(),/Task A \+ Task C/,'reference classification is available separately');
  await page.screenshot({path:path.join(output,'03-middle-reference-classification.png')});

  for(let expected=6;expected<=8;expected++)await page.locator('#curation-next').click();
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 8 \/ 13/);
  assert.equal(await page.locator('#curation-category-controls').isVisible(),false,'podcast overview is not stamped as one answer');
  assert.match(await page.locator('#curation-explanation').innerText(),/五個不同欄目/);
  await page.screenshot({path:path.join(output,'04-podcast-sheet-overview.png')});

  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-category-controls input[value="A"]').isChecked(),true,'Why people travel is Task A');
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-category-controls input[value="listening"]').isChecked(),true,'past tourism is listening-only');
  assert.equal(await page.locator('#source-2013-b1-note-past').evaluate(node=>node.classList.contains('curation-note-listening')),true);
  await page.screenshot({path:path.join(output,'05-listening-only-podcast-heading.png')});
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-category-controls input[value="A"]').isChecked(),true,'Adrian statistics is Task A');
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-category-controls input[value="C"]').isChecked(),true,'Unusual hotels is Task C');
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-category-controls input[value="listening"]').isChecked(),true,'effects heading is listening-only in B1');
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 13 \/ 13/);
  await page.locator('#curation-next').click();
  assert.equal(await page.locator('#curation-next').innerText(),'Stage 2 已完成 ✓');
  assert.equal(await page.locator('#curation-next').isDisabled(),true);
  assert.equal(await page.locator('[data-stage="categorization"] .curation-stage-count').innerText(),'13/13');
  await page.screenshot({path:path.join(output,'06-final-step-effects-listening-only.png')});
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('.curation-dock').waitFor({state:'visible'});
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 13 \/ 13/,'final re-entry restores the final stable ID');
  assert.equal(await page.locator('#curation-next').innerText(),'Stage 2 已完成 ✓');

  for(let expected=12;expected>=1;expected--){
    await page.locator('#curation-prev').click();
    assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`步驟 ${expected} \\/ 13`));
    const visibleFutureNotes=await page.locator('.curation-note-heading').evaluateAll((nodes,currentIndex)=>nodes.filter(node=>{const id=node.querySelector('[data-category-step]')?.dataset.categoryStep;const step=window.EDMUND_2013_B1_CURATION_DEBUG.categories.find(item=>item.id===id);return step&&step.index>currentIndex&&(node.classList.contains('has-note-stamp')||node.querySelector('label')?.classList.contains('curation-note-listening'));}).length,expected-1);
    assert.equal(visibleFutureNotes,0,'reverse navigation hides future podcast classifications');
  }
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('.curation-dock').waitFor({state:'visible'});
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 1 \/ 13/,'first-step reload restores after reverse navigation');
  await page.locator('[data-stage="instruction"]').click();
  assert.equal(await page.locator('[data-stage="instruction"] .curation-stage-count').innerText(),'81/81');
  assert.equal(await page.locator('.curation-note-heading.has-note-stamp').count(),0,'Stage 1 does not reveal Stage 2 podcast sub-classifications');
  await page.locator('[data-stage="categorization"]').click();
  assert.match(await page.locator('#curation-step-count').innerText(),/步驟 1 \/ 13/,'Stage 2 position survives stage switching');

  assert.ok(!errors.length,errors.join('\n'));
  console.log(`2013 B1 Part 2 ${browserName} regression passed; screenshots: ${output}`);
}finally{await browser.close();server.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
