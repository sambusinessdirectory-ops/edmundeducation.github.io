const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const runtime='/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const {chromium}=require(runtime);
const root=path.resolve(__dirname,'..');
const output=process.env.CURATION_SCREENSHOT_DIR||'/private/tmp/2024-b2-part2-screenshots';
fs.mkdirSync(output,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!file.startsWith(root+'/'))return res.writeHead(403).end();fs.readFile(file,(error,data)=>{if(error)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':data.length});res.end(data);});});

(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const browser=await chromium.launch({headless:true});try{
  const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});const errors=[];page.on('pageerror',error=>errors.push(error.message));await page.route('https://**/*',route=>route.abort());
  const url=`http://127.0.0.1:${server.address().port}/paper3/2024-b2/index.html?curation=1`;
  const waitDock=()=>page.locator('#curation-dock').waitFor({state:'visible'});
  const stepNumber=async expected=>assert.match(await page.locator('#curation-step-count').innerText(),new RegExp(`^${expected} \\/ 17$`));
  const assertNextFree=async()=>assert.equal(await page.locator('#curation-next').isDisabled(),false,'ordinary Stage 2 steps must never block Next');
  const next=async expected=>{await assertNextFree();await page.locator('#curation-next').click();if(expected)await stepNumber(expected);};

  await page.goto(url,{waitUntil:'domcontentloaded'});await waitDock();
  assert.equal(await page.locator('#df2 table thead th').count(),3,'contents table must contain only No., Item and Page');
  assert.ok((await page.locator('#df2 table tbody tr').evaluateAll(rows=>rows.every(row=>row.cells.length===3))),'every contents row must use the original three-column structure');
  assert.equal(await page.locator('#df11').count(),1,'restored DF11 must be mounted once');
  await page.locator('[data-stage-id="categorize"]').click();await stepNumber(1);await assertNextFree();
  assert.equal(await page.locator('.curation-category-stamp').count(),3,'only the reached overview receives its Stage 1-seeded A/B/C stamps');
  assert.equal(await page.locator('.curation-category-excluded').count(),0,'future rejected headings remain unmarked');
  assert.deepEqual(await page.locator('#p1-source-zoom .curation-category-stamp').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).fontSize)),['30px','30px','30px']);
  await page.screenshot({path:path.join(output,'01-stage2-step1-only-reached-stamps.png'),fullPage:false});

  // v5 saves may contain quiz answers. The authored v6 sequence must discard them.
  await page.evaluate(()=>{const key='edmund-paper3-2024-b2-curation';const saved=JSON.parse(localStorage.getItem(key));const docs=window.EDMUND_2024_B2_SUPER_CURATION_PART2.documents;saved.state.categorySequenceVersion='2024-b2-part2-v5';saved.state.categoryCurrentId=docs.at(-1).id;saved.state.categoryCompletedIds=docs.map(doc=>doc.id);saved.state.categorySelections=Object.fromEntries(docs.map(doc=>[doc.id,{currentTasks:['A','B','C'],currentExcluded:false,revisionSeen:true}]));saved.state.categoryStageComplete=true;saved.state.activeStage='categorize';localStorage.setItem(key,JSON.stringify(saved));});
  await page.reload({waitUntil:'domcontentloaded'});await waitDock();await stepNumber(1);await assertNextFree();
  assert.equal(await page.locator('.curation-category-stamp').count(),3,'old all-stamp state must not leak into revised Stage 2');
  assert.equal(await page.locator('.curation-mark.is-revealed').count(),await page.locator('.curation-mark').count(),'Stage 1 annotations stay visible');

  // Podcast headings follow the reference: authored local reveal, no A/B/C quiz and no gate.
  await next(2);
  assert.equal(await page.locator('.curation-category-choices').count(),0,'podcast heading must not show page-classification choices');
  assert.equal(await page.locator('.curation-revision-toggle').count(),0,'invented reveal/correction button must be absent');
  assert.equal(await page.getByText('不屬 A–C',{exact:true}).count(),0,'invented exclusion option must be absent');
  assert.match(await page.locator('#p2-podcast-guided').evaluate(node=>getComputedStyle(node).textDecorationLine),/line-through/,'the current rejected heading reveals automatically');
  assert.equal(await page.locator('#p2-podcast-bird').evaluate(node=>getComputedStyle(node).textDecorationLine),'none','future heading remains untouched');
  await assertNextFree();
  await page.locator('#curation-help').click();assert.match(await page.locator('#curation-help-text').innerText(),/讀後修正/,'optional explanation belongs under Need more help');
  await page.screenshot({path:path.join(output,'02-podcast-authored-reveal-no-options.png'),fullPage:false});

  await next(3);assert.match(await page.locator('#p2-podcast-bird').evaluate(node=>getComputedStyle(node).textDecorationLine),/line-through/);await next(4);
  assert.equal(await page.locator('#p2-podcast-catamaran .curation-category-stamp').count(),2);assert.ok(await page.locator('#p2-podcast-catamaran .task-A').isVisible());assert.ok(await page.locator('#p2-podcast-catamaran .task-B').isVisible());await next(5);
  assert.ok(await page.locator('#p2-podcast-findings .task-A').isVisible());assert.equal(await page.locator('#p2-podcast-compensation .curation-category-stamp').count(),0,'future child heading remains unmarked');
  await next(6);assert.ok(await page.locator('#p2-podcast-compensation .task-B').isVisible());
  await page.locator('#curation-prev').click();await stepNumber(5);assert.equal(await page.locator('#p2-podcast-compensation .curation-category-stamp').count(),0,'rewind hides future heading marks');
  await next(6);await next(7);assert.match(await page.locator('#p2-podcast-exhibition').evaluate(node=>getComputedStyle(node).textDecorationLine),/line-through/);await next(8);assert.ok(await page.locator('#p2-podcast-fishing .task-C').isVisible());await assertNextFree();
  await page.screenshot({path:path.join(output,'03-podcast-progressive-reference-flow.png'),fullPage:false});

  // Document pages are also authored walkthroughs: no choices anywhere and no gate.
  await next(9);assert.equal(await page.locator('.curation-category-choices').count(),0);assert.match(await page.locator('.curation-authored-result').innerText(),/Task A/);await assertNextFree();
  await next(10);assert.equal(await page.locator('.curation-category-choices').count(),0);assert.match(await page.locator('.curation-authored-result').innerText(),/Task C/);
  await next(11);await next(12);await next(13);await next(14);
  assert.equal(await page.locator('.curation-category-choices').count(),0);assert.match(await page.locator('.curation-authored-result').innerText(),/Task C/,'unhinted yacht brochure receives its authored C walkthrough on arrival');await assertNextFree();
  await next(15);await next(16);
  const handbookCorner=await page.locator('#p1-source-handbook').evaluate(node=>{const section=node.getBoundingClientRect(),stamps=node.querySelector('.curation-category-stamps').getBoundingClientRect();return {left:stamps.left-section.left,top:stamps.top-section.top};});assert.ok(handbookCorner.left<=18&&handbookCorner.top<=18,'handbook stamp must sit in the document upper-left corner');
  await next(17);
  assert.equal(await page.locator('.curation-category-choices').count(),0);assert.match(await page.locator('.curation-authored-result').innerText(),/Task B \+ Task C/);await assertNextFree();
  const biographyCorner=await page.locator('#p2-source-biography').evaluate(node=>{const section=node.getBoundingClientRect(),stamps=node.querySelector('.curation-category-stamps').getBoundingClientRect(),heading=node.querySelector('h3').getBoundingClientRect(),first=node.querySelector('p').getBoundingClientRect();return {left:stamps.left-section.left,top:stamps.top-section.top,bottom:stamps.bottom,headingTop:heading.top,firstTop:first.top};});assert.ok(biographyCorner.left<=18&&biographyCorner.top<=18,'biography stamps must sit in the document upper-left corner');assert.ok(biographyCorner.bottom<=biographyCorner.headingTop,'biography stamps must not overlap the heading');assert.ok(biographyCorner.bottom<=biographyCorner.firstTop,'biography stamps must not overlap the first paragraph');
  assert.match(await page.locator('#p1-source-handbook').innerText(),/Chapter 3: Contents of an incident report/);
  assert.match(await page.locator('#p2-source-biography').innerText(),/Aqua Vita/);
  assert.equal(await page.locator('#df11 .scan-ref img').getAttribute('src'),'assets/source-df11.webp');
  await page.screenshot({path:path.join(output,'04-document-authored-no-options.png'),fullPage:false});
  await page.locator('#curation-next').click();assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 153$/);assert.equal(await page.locator('.curation-stage-item[aria-current="step"]').getAttribute('data-stage-id'),'podcast');assert.equal(await page.locator('#curation-next').isDisabled(),false);
  assert.ok(!errors.length,errors.join('\n'));
  console.log(`2024 B2 Part 2 browser regression passed; screenshots: ${output}`);
}finally{await browser.close();server.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
