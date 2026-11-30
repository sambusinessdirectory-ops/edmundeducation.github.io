const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const runtime='/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright';
const {chromium}=require(runtime);
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.m4a':'audio/mp4'};
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!file.startsWith(root+'/'))return res.writeHead(403).end();fs.readFile(file,(error,data)=>{if(error)return res.writeHead(404).end();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':data.length,'Accept-Ranges':'bytes'});res.end(data);});});

(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const browser=await chromium.launch({headless:true});try{
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});const errors=[];page.on('pageerror',error=>errors.push(error.message));await page.route('https://**/*',route=>route.abort());
  const url=`http://127.0.0.1:${server.address().port}/paper3/2024-b2/index.html?curation=1`;
  const speeds=['0.75','1','1.25','1.5','2'];let checks=0;
  await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('#curation-dock').waitFor({state:'visible'});
  for(const speed of speeds){
    page.once('dialog',dialog=>dialog.accept());await page.locator('#curation-reset').click();
    await page.locator('#curation-step-count').waitFor({state:'visible'});assert.match(await page.locator('#curation-step-count').innerText(),/^1 \/ 40$/);
    await page.locator('[data-stage-id="podcast"]').click();await page.locator('#curation-next').click();await page.locator('#curation-next').click();
    await page.waitForFunction(()=>document.querySelector('#curation-player audio')?.readyState>=1,null,{timeout:10000});
    const cues=await page.evaluate(()=>window.EDMUND_2024_B2_SUPER_CURATION_PART3.cues.map(cue=>({id:cue.id,title:cue.title,endpoint:cue.endpoint})));
    await page.locator('[data-audio-speed]').selectOption(speed);
    for(let index=0;index<cues.length;index++){
      const cue=cues[index];
      await page.locator('#curation-player audio').evaluate((audio,time)=>{audio.currentTime=Math.max(0,time-.35);},cue.endpoint);
      await page.locator('[data-audio-play]').click();
      try{await page.waitForFunction(id=>{const saved=JSON.parse(localStorage.getItem('edmund-paper3-2024-b2-curation')||'{}');return saved.state?.podcastHeard?.includes(id);},cue.id,{timeout:8000});}
      catch(error){const status=await page.locator('[data-audio-status]').innerText();throw new Error(`${cue.id} did not stop at ${speed}x; status: ${status}; ${error.message}`);}
      const media=await page.locator('#curation-player audio').evaluate(audio=>({paused:audio.paused,time:audio.currentTime,rate:audio.playbackRate}));
      assert.equal(media.paused,true,`${cue.id} must pause at ${speed}x`);
      assert.ok(Math.abs(media.time-cue.endpoint)<.12,`${cue.id} endpoint drift at ${speed}x: ${media.time}`);
      assert.equal(media.rate,Number(speed));checks+=1;
      assert.equal(await page.locator('#curation-title').innerText(),cue.title,`${speed}x timeline monitor must move the dock to ${cue.id}`);
    }
  }
  assert.equal(checks,85);assert.equal(errors.length,0,errors.join('\n'));
  console.log(`2024 B2 Part 3 cue matrix passed: ${checks}/85 endpoint stops across 0.75x, 1x, 1.25x, 1.5x and 2x.`);
}finally{await browser.close();server.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
