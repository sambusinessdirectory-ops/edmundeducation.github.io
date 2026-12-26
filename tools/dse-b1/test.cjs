// Local browser exercise, with simulated student access. No real credentials or saved submissions.
// Optionally point B1_PUBLIC at a local snapshot of the changed public files.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const options=new Set(process.argv.slice(2));
const X=process.env.X||'';
const local='http://127.0.0.1:8124';
const courseURL='https://edmund-dse-reading-motion.edmundeducation.workers.dev';
const json=f=>JSON.parse(fs.readFileSync(f));
const source=path.resolve(process.env.B1_PUBLIC||'.');
function localFile(relative){
  if(!relative||relative.includes('..')||relative.startsWith('/'))return;
  const selected=path.join(source,relative);
  if(fs.existsSync(selected))return selected;
  return relative;
}
function init(translation){
  window.__b1={calls:[],enhanced:false,deny:false,writes:[]};
  window.supabase={createClient:()=>({
    auth:{getSession:async()=>({data:{session:{user:{id:'local-qa'}}}})},
    rpc:async(name,args)=>{
      let data=[];
      if(name==='flashcard_student_login')data=[{session_token:'test-only'}];
      if(name==='flashcard_student_session_profile')data=[{id:'local-qa',name:'Local',session_token:'test-only'}];
      if(name==='dse_reading_article_translation')data=translation;
      if(name==='dse_reading_timed_attempt'&&args.p_action!=='get')window.__b1.writes.push(args.p_action);
      if(name==='reading_full_exam'&&args.p_action==='active')data={
        id:'exam-qa',status:'active',examType:'dse',endsAt:new Date(Date.now()+3600000).toISOString(),
        articles:[{id:'dse-2025-b1',section:'B1',year:2025,title:'2025 B1'}],answers:{}
      };
      if(name==='dse_b1_motion_open'){
        window.__b1.calls.push(args.p_question);
        data=window.__b1.deny?null:{account:'A123456789',playback:'B123456789'+args.p_question,enhanced:window.__b1.enhanced,started:new Date().toISOString()};
      }
      return {data,error:null};
    }
  })};
}
async function run(engine,content,revision){
  const browser=await engine.launch({headless:true}),errors=[],missing=new Set();
  const name=engine.name();
  try{
    const ctx=await browser.newContext({viewport:{width:1440,height:960},reducedMotion:'reduce',serviceWorkers:'block'});
    await ctx.addInitScript(init,content);
    await ctx.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      const empty=()=>route.fulfill({contentType:'application/javascript',body:' '});
      if(url.hostname==='cdn.jsdelivr.net')return empty();
      if(url.origin===courseURL){
        assert.equal(url.pathname,`/v1/${revision}.json`);
        assert(!req.headers().referer && !req.headers().authorization && !url.search);
        if(options.has('--cdn'))return route.continue();
        return route.fulfill({path:path.join(X,'release',url.pathname),contentType:'application/json',headers:{'access-control-allow-origin':'*'}});
      }
      let rel=decodeURIComponent(url.pathname).slice(1);
      if(url.hostname==='edmund-site-assets.edmundeducation.workers.dev')rel=rel.replace(/^site-assets\/v1\//,'');
      else if(url.origin!==local||req.method()!=='GET')return route.abort();
      if(/^(pwa-register|shared-system-nav|eddy-.*|study-support|learning-word-bookmarks)\.(m?js)$/.test(rel))return empty();
      const file=localFile(rel);
      if(!file||!fs.existsSync(file)){
        if(req.resourceType()==='script'||rel.includes('dse-2025-b1'))missing.add(rel);
        return route.fulfill({status:404,body:''});
      }
      if(rel==='reading-comprehension.html')return route.fulfill({contentType:'text/html',body:fs.readFileSync(file,'utf8').replace(/ integrity="[^"]+"/g,'')});
      return route.fulfill({path:file,.../\.m?js$/.test(rel)?{contentType:'application/javascript'}:{}});
    });
    const p=await ctx.newPage();p.setDefaultTimeout(6500);
    p.setDefaultNavigationTimeout(30000);
    p.on('pageerror',e=>{errors.push(e.message);console.log('script error',e.message.slice(0,190))});
    p.on('console',msg=>{if(['warning','error'].includes(msg.type())&&!/Failed to load resource|status of 404/.test(msg.text()))console.log('console',msg.text().slice(0,190))});
    const shot=async file=>{if(options.has('--pictures'))await p.screenshot({path:path.join(X,name+'-'+file+'.png')})};
    const dialog=p.locator('dialog.reader[open]'),q=n=>p.locator(`[data-b1-lesson="${n}"]`),btn=k=>dialog.locator(`[data-action=${k}]`).first();
    const open=async n=>{
      const field=p.locator(`[data-question="${n}"] [data-answer-part]`);
      await field.evaluateAll(inputs=>{
        const done={};
        for(const input of inputs){
          if(input.type==='radio'||input.type==='checkbox'){
            done[input.name]=(done[input.name]||0)+1;
            if(done[input.name]>(input.type==='checkbox'?2:1))continue;
            input.checked=true;
          }else if(input.tagName==='SELECT')input.value=input.options[1].value;
          else input.value='Local test <value>';
          for(const evt of ['input','change'])input.dispatchEvent(new Event(evt,{bubbles:true}));
        }
      });
      await q(n).evaluate(b=>b.click());
      await dialog.waitFor().catch(async e=>{console.log(n,await p.locator('[data-motion-status],.deep-loading').allTextContents(),[...missing]);throw e});
      assert.equal(await dialog.locator('.qid').textContent(),'Q'+n);
      assert.equal(await dialog.getAttribute('data-route'),'field');
      await btn('learn').click();
    };
    const close=async()=>{await btn('close').click();await p.locator('[data-reading-motion]').waitFor({state:'detached'});await p.locator('.deep-reader[open]').waitFor({state:'detached'})};
    const jump=async i=>{await btn('route').click();await dialog.locator(`[data-jump="${i}"]`).click()};
    const position=()=>dialog.locator('.ml-index span').innerText();
    const resize=(width,height)=>p.setViewportSize({width,height});
    await p.goto(local+'/reading-comprehension.html?view=dse&year=2025&section=B1&article=dse-2025-b1');
    await p.locator('input[name=username]').fill('Local');await p.locator('input[name=password]').fill('test-only');await p.locator('[data-login-button]').click();
    await q(22).waitFor().catch(async e=>{console.log([...missing],(await p.locator('body').innerText()).slice(-380));throw e});
    assert.equal(await p.locator('[data-b1-lesson]').count(),21);
    const all=p.locator('[data-b1-all]');
    const launchField=async()=>{await all.click();await dialog.waitFor({timeout:24000})};
    const launch=async()=>{await launchField();await btn('learn').click()};
    const at=async n=>{await dialog.locator('.qid').filter({hasText:'Q'+n}).waitFor({timeout:16000})};
    const toQuestion=async n=>{
      await btn('questions').click();
      assert.equal(await dialog.locator('[data-chapter]').count(),21);
      await dialog.locator('[data-chapter="'+(n-22)+'"]').click();await at(n);
    };
    const progress=()=>p.locator('[data-answer-progress-text]').textContent();
    const initial=await progress();
    await launchField();await at(22);
    assert.equal(await position(),'01 / 32');
    await shot('field-opening');
    await dialog.locator('.waypoint').first().click();
    assert(await dialog.locator('.paragraph mark').count());
    await btn('back').click();
    await fieldSweep(dialog,resize);
    await btn('route').click();assert.equal(await dialog.locator('[data-board]').count(),32);
    await dialog.locator('[data-jump="4"]').click();await at(24);
    const pick=async value=>dialog.locator(`[data-field="${value}"]`).click();
    await pick(2);
    await btn('paper').click();await btn('back').click();
    assert.equal(await dialog.locator('.counter').textContent(),'1 / 2');
    await pick(2);assert.equal(await dialog.locator('.counter').textContent(),'0 / 2');
    await pick(2);await pick(3);assert.equal(await dialog.locator('.hit').count(),2);
    await btn('next').click();await at(25);await btn('prev').click();await at(24);
    await jump(27);await at(41);
    await pick(1);await pick(0);
    assert.equal(await dialog.locator('.counter').textContent(),'1 / 2');
    await pick(2);assert.equal(await dialog.locator('.hit').count(),2);
    await jump(31);await at(42);await close();
    await launchField();await btn('resume').click();await at(42);assert.equal(await position(),'32 / 32');
    await btn('next').click();assert.equal(await btn('next').innerText(),'已完成');
    await close();
    await p.emulateMedia({reducedMotion:'no-preference'});
    await launchField();await btn('pause').click();
    assert.equal(await dialog.getAttribute('data-paused'),'true');
    await p.keyboard.press('ArrowRight');assert.equal(await dialog.locator('.field.solved').count(),0);
    await dialog.locator('select').selectOption('2');
    await btn('pause').click();await pick(3);
    assert(await btn('next').isDisabled());assert.equal(await dialog.locator('.miss').count(),1);
    assert.match(await dialog.locator('.reason').textContent(),/expert/);
    await btn('auto').click();await at(23);await btn('auto').click();
    await jump(24);await at(38);
    for(const j of [0,1,2,3])await pick(j);
    assert.deepEqual(await dialog.locator('.event').evaluateAll(els=>els.map(b=>+b.dataset.field)),[0,1,2,3]);
    assert.equal(await dialog.locator('.event.hit').count(),4);
    await close();
    if(!options.has('--smoke')){
      await launchField();
      await animatedWalk(dialog);
      await close();
      console.log(name,'32 activities with animation, demonstration and motion lock OK');
    }
    await p.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await progress(),initial);
    assert.deepEqual(await p.evaluate(()=>window.__b1.writes),[]);
    console.log(name,'interactive reading, predictions, reveal, links, resume, boundaries, playback OK');
    await all.waitFor();await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await shot('course');
    await resize(390,844);await shot('course-mobile');await launch();await at(22);
    assert.equal(await position(),'01 / 14');await shot('course-mobile-open');
    await btn('questions').click();await shot('course-mobile-questions');await p.keyboard.press('Escape');
    await btn('paper').click();assert.equal(await dialog.locator('.paper aside').count(),0);
    await toQuestion(23);await btn('prev').click();await at(22);
    assert.equal(await position(),'14 / 14');
    assert.equal(await btn('next').innerText(),'下一題');
    await btn('next').click();await at(23);assert.equal(await position(),'01 / 26');
    await btn('next').click();await btn('paper').click();
    assert.match(await dialog.locator('.paper').innerText(),/Select one of the menu/);
    await btn('back').click();assert.equal(await position(),'02 / 26');
    await btn('ref').click();await btn('back').click();assert.equal(await position(),'02 / 26');
    await close();await resize(320,568);await launch();
    assert(await dialog.evaluate(d=>['header','nav','main','footer'].every(s=>{
      const node=d.querySelector(s);return node.scrollWidth<=node.clientWidth+1;
    })));
    await btn('resume').click();await at(23);assert.equal(await position(),'02 / 26');
    await resize(1440,960);await btn('questions').click();await shot('course-questions');await p.keyboard.press('Escape');
    await p.evaluate(()=>window.__b1.deny=true);
    await btn('questions').click();await dialog.locator('[data-chapter="7"]').click();
    await dialog.locator('.course-status').filter({hasText:'暫未能載入'}).waitFor();await at(23);
    await p.evaluate(()=>window.__b1.deny=false);
    await toQuestion(29);await jump(14);await shot('course-29');
    await btn('source').click();await btn('route').click();
    assert.equal(await dialog.locator('[data-jump]').count(),209);
    await p.keyboard.press('Escape');await btn('back').click();assert.equal(await position(),'15 / 31');
    await btn('guide').click();await btn('route').click();assert.equal(await dialog.locator('[data-jump]').count(),85);
    await p.keyboard.press('Escape');await btn('back').click();await close();
    await launch();await at(22);
    const total=await dialog.evaluate(async d=>{
      const el=s=>d.querySelector(s),action=a=>el('[data-action='+a+']'),next=action('next');
      const assert=(v,why)=>{if(!v)throw Error(why+' '+el('.qid').textContent+' '+el('.ml-index span').textContent)};
      let count=0,results=0,questions=0;
      for(let safe=0;safe<500;safe++){
        await new Promise(resolve=>setTimeout(resolve,0));
        while(d.hasAttribute('aria-busy'))await new Promise(resolve=>setTimeout(resolve,5));
        if(el('main').dataset.scene==='task')questions++;
        const n=questions+21;
        assert(el('.qid').textContent==='Q'+n,'wrong sequence');
        assert(el('.lesson-stamp').textContent.includes('B123456789'+n+' · 25B1-Q'+n+' / '),'wrong playback code');
        if(el('.answer')){results++;assert(!el('.answer details'),'empty comparison')}
        if(el('.quiz:not(:has(.right)),.seek:not(:has(.right))')){
          assert(next.innerText==='看解答','no skip');next.click();await Promise.resolve();await Promise.resolve();
          assert(el('.right'),'answer reveal');
        }
        count++;
        if(next.disabled){assert(next.innerText==='已完成','disabled early');break}
        next.click();
      }
      return {count,results,questions};
    });
    assert.deepEqual(total,{count:367,results:21,questions:21});await close();
    assert.equal(await progress(),initial);
    assert.deepEqual(await p.evaluate(()=>window.__b1.writes),[]);
    assert.equal(await p.locator('[data-answer-part]').evaluateAll(ls=>ls.some(l=>['radio','checkbox'].includes(l.type)?l.checked:!!l.value)),false);
    await p.evaluate(()=>{window.__b1.calls=[]});
    console.log(name,'unanswered course, all boundaries, marks, menu, references, resume, retry and zero writes OK',total);
    await q(22).click();assert.equal(await p.locator('dialog[open]').count(),0);
    await p.locator('[data-question="23"] [data-answer-part]').first().fill('test');
    await launch();await btn('resume').click();await at(42);await close();
    assert.equal(await p.locator('[data-question="23"] [data-answer-part]').first().inputValue(),'test');
    await p.evaluate(()=>{window.__b1.calls=[]});
    await q(23).evaluate(b=>b.click());assert.equal(await p.locator('dialog[open]').count(),0);
    assert.deepEqual(await p.evaluate(()=>window.__b1.calls),[]);
    await open(22);
    assert.equal(await dialog.locator('.lesson-watermark span').count(),5);
    assert.match(await dialog.locator('.lesson-stamp').innerText(),/25B1-Q22 \/ 01 .*HKT/);
    assert((await dialog.locator('.quote .zh').innerText()).length>1);
    await shot('entry');await btn('next').click();await shot('pairs');await btn('next').click();await shot('quote');
    const start=await position();
    await btn('evidence').click();assert(await dialog.locator('.paragraph mark').count()>0);
    await dialog.locator('[data-line="1"]').click();assert.match(await position(),/^L/);
    await btn('back').click();await btn('back').click();assert.equal(await position(),start);
    await btn('ref').click();assert.match(await position(),/^P29\.1/);await shot('source');await btn('next').click();await btn('back').click();
    assert.equal(await position(),start);await btn('paper').click();assert.match(await dialog.locator('.paper').innerText(),/dislike foraging/);
    await btn('back').click();await btn('zh').click();assert(!await dialog.locator('.zh').first().isVisible());await btn('zh').click();
    await btn('expand').click();assert(await dialog.evaluate(d=>d.offsetWidth===innerWidth));await btn('expand').click();
    await jump(11);await dialog.locator('[data-option="1"]').click();assert.equal(await dialog.locator('.quiz .right').count(),1);
    await btn('replay').click();assert.equal(await dialog.locator('.quiz .right').count(),0);
    await btn('next').click();await btn('next').click();assert.equal(await dialog.locator('.answer').count(),1);
    await btn('next').click();assert(await btn('next').isDisabled());await shot('skill');await close();
    await p.locator('[data-deep-analysis="22"]').evaluate(b=>b.click());await p.locator('[data-deep-step="1"]').click();
    const state=await p.locator('[data-deep-main]').innerText();
    await p.locator('[data-motion-go]').click();await dialog.waitFor();await btn('learn').click();await btn('resume').click();assert.match(await position(),/^14 /);
    await btn('close').click();await dialog.waitFor({state:'detached'});assert.equal(await p.locator('[data-deep-main]').innerText(),state);
    await p.locator('[data-deep-close]').click();
    await p.evaluate(()=>window.__b1.enhanced=true);await open(24);
    assert.equal(await dialog.locator('.lesson-watermark span').count(),10);
    await jump(8);await shot('pic');await resize(390,844);await shot('pic-phone');
    await btn('paper').click();await shot('paper-phone');await btn('back').click();await close();
    await p.evaluate(()=>window.__b1.enhanced=false);
    console.log(name,'entry, gates, reader return, marks, quiz, evidence and resume OK');
    await open(29);await shot('phone');await jump(3);await shot('phone-29');
    await resize(1280,800);await shot('29');
    await dialog.locator('.word[data-option="1"]').click();
    assert.match(await dialog.locator('.hint').innerText(),/地域/);
    await btn('replay').click();await dialog.locator('.word[data-option="0"]').click();
    assert.match(await dialog.locator('.hint').innerText(),/experienced/);
    await jump(14);await shot('reverse');await close();
    await open(42);await btn('paper').click();await shot('paper-42');await close();
    await p.emulateMedia({reducedMotion:'no-preference'});
    await launch();await dialog.locator('select').selectOption('2');await jump(13);
    await btn('auto').click();await at(23);
    assert.equal(await btn('auto').getAttribute('aria-pressed'),'true');
    assert.equal(await dialog.locator('select').inputValue(),'2');
    assert.equal(await position(),'01 / 26');
    assert(await btn('next').isDisabled());
    await p.keyboard.press('ArrowRight');assert.equal(await position(),'01 / 26');
    await btn('auto').click();await close();console.log(name,'continuous Q22 to Q23 with motion and next lock OK');
    await open(22);await btn('pause').click();
    assert.equal(await dialog.getAttribute('data-paused'),'true');
    assert(await dialog.evaluate(d=>d.getAnimations({subtree:true}).every(a=>a.playState==='paused'||a.playState==='finished')));
    await p.keyboard.press('ArrowRight');assert.match(await position(),/^01 /);assert(await btn('next').isDisabled());
    await dialog.locator('select').selectOption('2');await btn('pause').click();
    await dialog.locator('[data-action=next]:enabled').waitFor();await btn('next').click();
    await p.keyboard.press('ArrowRight');assert.match(await position(),/^02 /);
    await btn('replay').click();await btn('route').click();await p.keyboard.press('Escape');
    await dialog.locator('[data-action=next]:enabled').waitFor();
    await btn('auto').click();await dialog.locator('main[data-scene=look]').waitFor({timeout:12000});await btn('auto').click();
    await close();await p.emulateMedia({reducedMotion:'reduce'});
    console.log(name,'motion locks, keyboard, pause, replay, continuous OK');
    await p.evaluate(()=>window.__b1.deny=true);
    await q(22).evaluate(b=>b.click());
    await p.locator('[data-motion-status]').filter({hasText:'暫未能載入'}).waitFor();
    assert.equal(await dialog.count(),0);await p.locator('[data-deep-close]').click();
    await p.evaluate(()=>window.__b1.deny=false);
    if(!options.has('--smoke'))await sweep(p,dialog,open,close,resize,shot);
    await p.evaluate(()=>{
      history.pushState({},'','?view=full-exam&article=dse-2025-b1');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    await p.locator('[data-view="exercise"].full-exam-active').waitFor();
    assert(!await all.isVisible());await all.evaluate(b=>b.click());
    assert.equal(await p.locator('dialog[open]').count(),0);
    assert.deepEqual(errors,[]);assert.deepEqual([...missing],[]);
    console.log(name,'PASS');
  }finally{await browser.close()}
}
async function main(){
  const {prepareTranslation}=await import('../dse-reading-translations.mjs');
  const {revision}=await import('../../reading-motion/revision.mjs');
  const {content}=prepareTranslation(json('dse-reading-data/dse-2025-b1.json'),json('tools/dse-reading-translations/dse-2025-b1.json'));
  for(const engine of options.has('--webkit')?[webkit]:options.has('--both')?[chromium,webkit]:[chromium])await run(engine,content,revision);
}
main().catch(error=>{console.error(error);process.exitCode=1});

// Exercise WAAPI as well as the reduced-motion sweep. Move the clock into
// every reveal and finish it, so these assertions do not need long sleeps.
async function animatedWalk(dialog){
  await dialog.evaluate(async d=>{
    const el=s=>d.querySelector(s),next=el('[data-action=next]');
    const tick=()=>new Promise(resolve=>setTimeout(resolve,12));
    async function visit(index,solved){
      for(let attempt=0;attempt<180;attempt++){
        await tick();
        if(d.hasAttribute('aria-busy'))continue;
        if(d.dataset.running==='false'){
          if(!el(solved?'.field.solved':'.field.open'))throw Error('lost activity '+index);
          if(solved&&el('.review-proof').disabled)throw Error('proof replay disabled '+index);
          return;
        }
        if(!next.disabled)throw Error('premature advance '+index);
        const active=d.getAnimations({subtree:true}).filter(a=>a.playState==='running');
        for(const a of active){
          a.pause();a.currentTime=a.effect.getComputedTiming().endTime*.5;
        }
        el('main').getBoundingClientRect();
        for(const a of active)a.finish();
      }
      throw Error('stalled at '+index);
    }
    for(let i=0;i<32;i++){
      await visit(i,false);next.click();await visit(i,true);
      if(i<31)next.click();
      else if(!next.disabled)throw Error('no final stop');
    }
  });
}

// The expected choices are independent of the renderer. Include optional
// demonstrations, multi-select, chronological ordering and all speaker matches.
async function fieldSweep(d,resize){
  const cases=[
    [22,1],[23,2],[23,1],[23,3],[24,2,3],[25,2],[26,2],[26,0],[27,1],[28,1],
    [29,0],[29,1],[29,0],[29,2],[30,1],[31,1],[32,0],[32,1],[32,2],[33,0],
    [34,1,2],[35,0,1,2,3],[36,1],[37,0],[38,0,1,2,3],[39,0],[40,2],[41,0,2],
    [42,3],[42,4],[42,2],[42,0],
  ];
  const sizes=options.has('--smoke')?[[1440,960],[390,844]]:[[1440,960],[390,844],[1280,720],[820,1180],[320,568],[844,390]];
  for(const [w,h] of sizes){
    await resize(w,h);
    await d.evaluate(async(d,{cases,w,h})=>{
      const $=s=>d.querySelector(s),act=a=>$('button[data-action='+a+']');
      const ready=async()=>{
        for(let limit=0;limit<250;limit++){
          await new Promise(r=>setTimeout(r,0));
          if(!d.hasAttribute('aria-busy')&&d.dataset.running==='false')return;
        }
        throw Error('step stuck');
      };
      const check=(value,msg)=>{if(!value)throw Error([w,h,$('.qid').textContent,$('.ml-index span').textContent,msg].join(' '))};
      const bounds=()=>{
        for(const s of ['header','nav','main','.stage','.field','.canvas','footer']){
          const el=$(s);
          check(el.scrollWidth<=el.clientWidth+2,'overflow '+s+' '+el.scrollWidth+'/'+el.clientWidth);
        }
        if(w>=1280&&$('main').scrollHeight>$('main').clientHeight+3){
          console.log('Tall activity',w,$('.ml-index span').textContent,$('main').scrollHeight-$('main').clientHeight);
        }
        check(!/undefined|NaN|\)\s*welcomed\s*\)/.test($('main').innerText),'invalid copy');
      };
      act('route').click();$('[data-board="0"]').click();await ready();
      for(const [j,[n,...right]] of cases.entries()){
        check($('.field.open')&&$('.qid').textContent==='Q'+n,'opening');
        check(!!$('.field [data-source]')&&!$('.reason,.target.hit,.field [data-land]'),'missing passage or early answer');
        check($('.lesson-stamp').textContent.includes('25B1-Q'+n+' / '),'watermark');
        check($('.ml-index span').textContent===String(j+1).padStart(2,'0')+' / 32','wrong progress');
        for(const img of d.querySelectorAll('main img'))await img.decode();
        bounds();
        if(w===1440){
          const page=act('ref').textContent.match(/\d+/)[0];
          for(const [action,route] of [['detail','learn'],['ref','source'],['evidence','paragraph']]){
            act(action).click();await ready();
            check(d.dataset.route===route,'wrong link '+action);
            if(action==='ref')check($('.ml-index span').textContent==='P'+page+'.1','wrong source');
            act('back').click();await ready();check($('.field.open'),'return from '+action);
          }
        }
        if(w===390)act('next').click();
        else for(const v of right){
          const b=$('[data-field="'+v+'"]');
          check(b&&!b.disabled,'choice '+v);b.click();
        }
        await ready();
        check($('.field.solved')&&$('.reason').innerText.trim()&&!$('.miss'),'wrong prediction');
        for(const el of d.querySelectorAll('[data-land]')){
          check(!!$('[data-origin="'+el.dataset.land+'"]'),'unanchored transfer '+el.dataset.land);
        }
        if(w===1440){
          const initial=$('.reason').textContent;
          act('show-proof').click();await ready();
          check($('.reason').textContent===initial,'replay lost proof');
          act('detail').click();await ready();
          act('practice').click();await ready();
          check($('.field.solved')&&$('.reason').textContent===initial,'roundtrip lost proof');
        }
        check(d.querySelectorAll('.hit').length===(right[0]<0?0:right.length),'wrong matches');
        if(n===32)check(!/^\)/.test($('.change .slot').innerText),'part marker in answer');
        if(n===31){
          const slot=$('.comparison .slot');
          check(slot.textContent==='bigger, sweeter, and faster-growing'&&Array.from(slot.children).every(el=>el.getBoundingClientRect().width>0),'comparative transfer '+slot.innerText);
          check($('.original-line').innerText.includes('their roots have shortened')&&$('.reason').innerText.includes('謂語'),'missing grammar contrast');
        }
        if(n===40)check($('.pivot').innerText.includes('freedom and release')&&$('.pivot').innerText.includes('A connection to nature'),'missing second inference');
        if(n===35)check([...d.querySelectorAll('.people .slot')].map(b=>b.innerText).join('|')==='long hours|foraging|local knowledge|connection','summary gaps');
        if(n===36)check([...d.querySelectorAll('.heading-card b')].map(b=>b.innerText).join('')==='4X6235','heading alignment');
        bounds();
        if(j<cases.length-1){check(!act('next').disabled,'ended early');act('next').click();await ready()}
        else check(act('next').disabled,'last step');
      }
    },{w,h,cases},{timeout:30000});
  }
  await resize(1440,960);
}

// Drive the same buttons used by students, including the animations-off path.
async function sweep(p,d,open,close,resize,shot){
  const viewports=[[1440,960],[1280,720],[820,1180],[390,844],[320,568],[844,390]];
  const summary={};
  for(let n=22;n<=42;n++){
    await open(n);
    for(const [w,h] of viewports){
      await resize(w,h);
      const dimension=w+'x'+h;
      const stats=summary[dimension]??={learn:0,guide:0,source:0,seek:0,quiz:0,vertical:0,bookScroll:0,more:[]};
      const a=await d.evaluate(async(d,{n,audit,links})=>{
        const main=d.querySelector('main'),$=s=>d.querySelector(s),act=s=>$('[data-action='+s+']');
        const reads={learn:0,guide:0,source:0,seek:0,quiz:0,vertical:0,bookScroll:0,more:[],err:[]};
        const check=(v,s)=>{if(!v&&reads.err.length<5)reads.err.push([n,$('.ml-index span').textContent,s])};
        const ready=async()=>{
          await Promise.resolve();await Promise.resolve();
          for (const img of main.querySelectorAll('img'))if(!img.complete)await img.decode().catch(()=>{});
          for (const img of main.querySelectorAll('img'))check(img.naturalWidth>0,img.src);
        };
        const bounds=()=>{
          for(const el of [d,main,$('header'),$('footer'),$('nav'),...main.querySelectorAll('.center,.meta,.stage,.hint,.paper')]){
            check(el.scrollWidth<=el.clientWidth+2,el.className+' '+el.tagName+' '+el.scrollWidth+'/'+el.clientWidth);
          }
          const rect=d.getBoundingClientRect();
          for(const child of d.querySelectorAll('button:not([hidden]),footer select,main h2, main .en,main .zh,main .hint,.center .arrow,main .original')){
            const r=child.getBoundingClientRect();
            if(r.width)check(r.left>=rect.left-2&&r.right<=rect.right+2,'bounds '+child.outerHTML.slice(0,65));
          }
        };
        const jump=i=>{act('route').click();const button=$('[data-jump="'+i+'"]');if(!button)throw Error('No step '+i);button.click()};
        const start=()=>{act('learn').click();if($('.chooser'))act('cancel').click();jump(0)};
        const through=async route=>{
          for(let guard=0;guard<1000;guard++){
            await ready();
            if(route==='source'&&Number($('.ml-index span').textContent.split('.')[0].slice(1))<28&&n!==22)throw Error('Unexpected supplementary section');
            check(d.dataset.running==='false','stuck');
            check(d.dataset.route===route,'route');
            check($('.center').innerText.trim()||$('.center img'),'empty');
            check($('.lesson-stamp').textContent.includes('25B1-Q'+n),'no mark');
            if($('.seek')){
              bounds();
              check($('.hint').hidden && d.querySelectorAll('.word').length===3&&!$('.right'),'evidence leaked');
              $('.word[data-option="2"]').click();await ready();reads.seek++;
              check(!!$('.word.right')&&!!$('.word.wrong')&&!$('.hint').hidden&&!$('.hint').innerText.includes('~'),'evidence feedback');
            }
            if($('.quote'))check($('.quote .zh')?.innerText.trim(),'translation');
            if(route==='source')check(!!$('.original'),'original');
            if($('.quiz')){
              check(!!$('.hint[hidden]'),'revealed early');$('[data-option="0"]').click();await ready();reads.quiz++;
              check(!!$('.right')&&!$('.hint').hidden,'quiz reveal');
            }
            reads[route]++;bounds();
            if(links&&route==='learn'){
              const id=$('.ml-index span').textContent;
              for(const ref of Array.from(d.querySelectorAll('.reference-line'),b=>b.dataset.terms)){
                Array.from(d.querySelectorAll('.reference-line')).find(b=>b.dataset.terms===ref).click();await ready();
                check(Array.from(d.querySelectorAll('.paragraph mark'),b=>b.textContent).includes(ref),'missing quotation '+ref);
                act('back').click();await ready();check($('.ml-index span').textContent===id,'lost source return');
              }
            }
            if(links&&route!=='source'){
              const id=$('.ml-index span').textContent;
              const page=act('ref').textContent.match(/\d+/)[0];
              act('ref').click();await ready();
              check($('.ml-index span').textContent==='P'+page+'.1','page link');
              act('back').click();await ready();
              check($('.ml-index span').textContent===id && d.dataset.route===route,'source return');
              if(act('evidence')){
                act('evidence').click();await ready();
                check(!!$('.paragraph')&&(!!$('.paragraph mark')||main.querySelectorAll('[data-line]').length>0),'paragraph link');
                act('back').click();await ready();
                check($('.ml-index span').textContent===id && d.dataset.route===route,'paragraph return');
              }
            }
            if(main.scrollHeight>main.clientHeight+3){
              if(route==='source')reads.bookScroll++;
              else{reads.vertical++;if(reads.more.length<2)reads.more.push([n,$('.ml-index span').textContent,main.scrollHeight-main.clientHeight])}
            }
            if(act('next').disabled){check(act('next').innerText.includes('已完成'),'disabled early');break}
            act('next').click();
          }
        };
        start();await through('learn');act('paper').click();await ready();bounds();
        check(main.innerText.includes('Local test')||main.innerText.includes('你的作答'),'answer');
        act('back').click();await ready();
        if(n===22){
          act('guide').click();jump(0);await through('guide');act('back').click();await ready();
        }
        if(audit){
          act('source').click();if(n===22)jump(0);else{
            act('route').click();
            const first=Array.from(d.querySelectorAll('[data-jump]')).find(b=>Number(b.querySelector('b').textContent.slice(3))>=28);
            first.click();
          }
          await through('source');act('back').click();await ready();
        }
        return reads;
      },{n,audit:!options.has('--skip-book')&&(w===1440||w===390),links:w===1440},{timeout:30000});
      assert.deepEqual(a.err,[],dimension+' '+JSON.stringify(a.err));
      for(const k in stats)if(k!=='more')stats[k]+=a[k];
      if(stats.more.length<7)stats.more.push(...a.more);
    }
    await close();
  }
  for(const [size,counts] of Object.entries(summary)){
    console.log(size,JSON.stringify(counts));
    assert.equal(counts.learn,367);assert.equal(counts.guide,85);assert.equal(counts.quiz,24);assert.equal(counts.seek,38);
    if(!options.has('--skip-book')&&/^(1440|390)x/.test(size))assert.equal(counts.source,938);
  }
}
