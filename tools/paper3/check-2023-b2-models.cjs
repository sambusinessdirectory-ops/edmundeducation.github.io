// Stage 5 production journey. Supply a public, local HTTP or file:// URL.
// Usage: node tools/paper3/check-2023-b2-models.cjs <url> [chromium,webkit]
// Options: PAPER3_EVIDENCE_DIR, PAPER3_MODEL_WIDTH, PAPER3_MODEL_HEIGHT,
// PAPER3_MODEL_TIMEOUT (ms per action), PAPER3_MODEL_FIXTURE (authored JSON).
// Every route change is a genuine click. Evaluations only observe the page.
'use strict';
const {chromium,webkit,firefox}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {pathToFileURL}=require('node:url');
const target=process.argv[2] || pathToFileURL(path.resolve(__dirname,'../../paper3/2023-b2/curation/index.html')).href+'?curation=1';
const engines=(process.argv[3]||'chromium,webkit').split(',');
const width=Number(process.env.PAPER3_MODEL_WIDTH||1480),height=Number(process.env.PAPER3_MODEL_HEIGHT||960);
const out=process.env.PAPER3_EVIDENCE_DIR || '';
const timeout=Number(process.env.PAPER3_MODEL_TIMEOUT||12000);
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const canon=o=>JSON.stringify(o,(_,v)=>v && typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
// Pinned to the reviewed, separately composed models.json. Canonical ordering
// tolerates formatting and object-key order only. Never trust DOM counts alone.
const modelSHA='0aa429d1ca0bc9fdfd6f6d7c23b3694f48d7898a1407c0063f8e3d402f045083';
const usesSHA='673ec3b23be4ce7753efb1d132288a2784e9f3d0a07d1d37094768f5f7ed4a3f';
const normal=s=>String(s??'').replace(/\s+/g,' ').trim();
const equalSet=(a,b)=>JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
const visibleColour=c=>!['','transparent','rgba(0, 0, 0, 0)'].includes(c);
function expectedRoute(models){
  assert.equal(sha(canon(models)),modelSHA,'The model record has diverged from the authored edition');
  const route=[];
  for(const essay of models)for(const unit of essay.units){
    const base={task:essay.task,u:unit,id:'model-'+unit.id};
    route.push({...base,mode:'model'});
    for(const ref of unit.refs)for(const mode of ['visit','resume']){
      route.push({...base,ref,mode,id:base.id+'-'+mode+'-'+ref});
    }
  }
  assert.equal(route.length,216);
  assert.equal(new Set(route.map(r=>r.id)).size,216);
  return route;
}
async function settle(page){
  await page.evaluate(async()=>{
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
    const activeUnit=native.querySelector('.curation-essay-unit.is-current');
    // Sample final ink after a transition, never a transparent start frame.
    const pending=(activeUnit?.getAnimations?.({subtree:true})||[]).filter(a=>a.effect?.getTiming().iterations!==Infinity);
    if(pending.length)await Promise.race([Promise.allSettled(pending.map(a=>a.finished)),new Promise(resolve=>setTimeout(resolve,900))]);
  });
}
async function state(page){
  return page.evaluate(()=>{
    const qs=s=>shell.querySelector(s), all=(root,s)=>Array.from(root?.querySelectorAll(s)||[]);
    function rect(e){
      if(!e)return null;
      const b=e.getBoundingClientRect();
      return [b.left,b.top,b.width,b.height].map(n=>Math.round(n*10)/10);
    }
    function shown(e){
      if(!e)return false;
      const cs=getComputedStyle(e),b=e.getBoundingClientRect();
      return !!(b.width&&b.height&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0);
    }
    function inWindow(e){
      if(!shown(e))return false;
      const b=e.getBoundingClientRect();
      return b.top<innerHeight&&b.bottom>0&&b.left<innerWidth&&b.right>0;
    }
    function lineHits(e){
      // A rectangle can be on screen and still be completely behind the bank.
      // Check actual line fragments (the union of a wrapped sentence has gaps).
      return Array.from(e?.getClientRects()||[]).filter(b=>b.width>2&&b.height>2).map(b=>{
        const x=b.left+b.width/2,y=b.top+b.height/2;
        let target=document.elementFromPoint(x,y);
        while(target?.shadowRoot?.elementFromPoint){
          const child=target.shadowRoot.elementFromPoint(x,y);
          if(!child||child===target)break;
          target=child;
        }
        return !!target&&(e.contains(target)||target===e.getRootNode().host);
      });
    }
    function inkColour(e,blue){
      const style=getComputedStyle(e);
      const c=style.backgroundImage.match(/rgb[a]?\((\d+),\s*(\d+),\s*(\d+)/i);
      if(!c||!style.backgroundImage.includes('linear-gradient'))return false;
      const [,r,g,b]=c.map(Number);
      return blue?b>g&&g>r&&b>=120:r>g&&r>b&&r>=150;
    }
    const modelUnits=all(native,'.curation-model-essay .curation-essay-unit');
    const current=modelUnits.filter(e=>e.classList.contains('is-current')),el=current[0];
    const markInfo=e=>({text:e.textContent,bg:getComputedStyle(e).backgroundColor,visible:shown(e)});
    const pop=document.querySelector('#pop[open]');
    const roots=pop?[pop,...all(pop,'*').map(e=>e.shadowRoot).filter(Boolean)]:[];
    const marks=roots.flatMap(s=>all(s,'.curation-essay-source-new'));
    const popMarks=marks.map(m=>({text:m.textContent,box:rect(m),shown:shown(m),readable:lineHits(m).some(Boolean),ref:m.dataset.paperUnit}));
    const model=rows[i];
    const ink=roots.flatMap(s=>all(s,'.curation-essay-source-new .curation-navy-ink'));
    const modal=rect(pop),audioState=podcastController23.snapshot();
    const pending=pop?.querySelector('.evidence-pending');
    const transcriptText=roots.map(s=>s.innerText||s.textContent||'').join(' ');
    const score=qs('#curation-step-count')?.innerText||'';
    return {
      id:model.lessonId,mode:model.mode,ref:model.ref||'',task:model.t+7,count:score,
      earlierCompletions:[...completed].filter(k=>!String(k).startsWith('model-')).length,
      subjectPresent:shown(native.querySelector('#page-14 #subject23')),
      active:current.length,code:el?.dataset.unit,text:el?.textContent,
      layout:rect(el),onScreen:inWindow(el),hits:lineHits(el),scroll:[scrollX,scrollY],
      color:el?getComputedStyle(el).backgroundColor:'',
      facts:all(el,'.curation-essay-keyword').map(markInfo),
      pattern:all(el,'.curation-essay-structure').map(markInfo),
      modelsShown:all(native,'.curation-model-essay').filter(shown).length,
      modelUnitsShown:modelUnits.filter(shown).length,
      guide:qs('#curation-explanation')?.innerText||'',
      practice:qs('#curation-explanation .ev-details')?.textContent||'',
      modal,pending:shown(pending),pendingText:pending?.innerText||'',
      closeAvailable:inWindow(pop?.querySelector('.return-model')),
      preview:popMarks,
      ink:ink.filter(e=>inkColour(e,true)).length,exposesClaim:!!(pop&&model.ref&&transcriptText.includes(model.unit.spans[model.ref].quote)),
      grading:/評分指引|評分準則|marking (?:guide|scheme)/i.test((qs('.curation-content')?.innerText||'')+' '+(pop?.innerText||'')),
      audio:{cue:audioState.cueId,time:audioState.time,through:audioState.completedThrough,done:audioState.done,
        heardIds:audioState.heardIds,paused:audio.paused,heard:[...completed].filter(k=>String(k).startsWith('heard:')).length,
        fields:all(native,'#page-3 textarea').map(f=>f.value)},
      listed:all(qs('#curation-bank-groups'),'li[data-claim]').map(e=>e.dataset.claim),
      spent:all(qs('#curation-bank-groups'),'li.curation-bank-used').map(e=>e.dataset.claim),
      newest:all(qs('#curation-bank-groups'),'li.curation-bank-used-new').map(e=>e.dataset.claim),
      red:all(qs('#curation-bank-groups'),'li.curation-bank-used').filter(e=>[e,...all(e,'*')].some(f=>inkColour(f,false))).map(e=>e.dataset.claim),
      bank:all(qs('#curation-bank-groups'),'details').map(e=>({rows:e.querySelectorAll('li').length,open:e.open}))
    };
  });
}
async function run(name){
  const engine={chromium,webkit,firefox}[name];assert(engine,'Invalid engine '+name);
  const browser=await engine.launch({timeout:80000});
  const slug='writing-'+name+'-'+width, report={engine:name,version:browser.version(),width,height,target,records:[],errors:[],diagnostics:[]};
  if(out)fs.mkdirSync(out,{recursive:true});
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
  const shot=async tag=>{if(out)await p.screenshot({path:path.join(out,slug+'-'+tag+'.jpg'),quality:83,timeout:20000})};
  const save=()=>{if(out)fs.writeFileSync(path.join(out,slug+'.json'),JSON.stringify(report,null,2)+'\n')};
  p.setDefaultTimeout(timeout);
  p.on('pageerror',ex=>report.errors.push(ex.message));
  const step=(message)=>{if(report.diagnostics.length<500)report.diagnostics.push(message)};
  try{
    const response=await p.goto(target,{waitUntil:'domcontentloaded',timeout:90000});
    assert(response&&response.ok(),'Lesson did not load');
    report.htmlSHA=sha(await response.body());
    const rail=p.locator('.curation-stage-item[data-chapter="writing"]');
    await rail.waitFor({state:'visible'});
    await p.evaluate(()=>document.fonts.ready);
    assert(await rail.isEnabled(),'Stage 5 rail remains locked');
    const baseline=await p.evaluate(()=>({done:[...completed],audio:podcastController23.snapshot()}));
    assert.equal(baseline.done.length,0);
    assert.equal(baseline.audio.completedThrough,-1);
    const data=await p.evaluate(()=>guideData23.models);
    const models=process.env.PAPER3_MODEL_FIXTURE?JSON.parse(fs.readFileSync(process.env.PAPER3_MODEL_FIXTURE,'utf8')):data;
    const route=expectedRoute(models);
    assert.equal(sha(canon(data)),modelSHA);
    report.modelsSHA=modelSHA;
    const bankUses=await p.evaluate(()=>guideData23.uses);
    assert.equal(sha(canon(bankUses)),usesSHA,'The claim-to-source ledger has changed');
    report.usesSHA=usesSHA;
    const usedPrint=new Set();
    await rail.click();
    const next=p.locator('#curation-next').first();
    await next.waitFor({state:'visible'});
    await p.waitForFunction(()=>native.querySelectorAll('.curation-model-essay').length===3);
    await settle(p);
    const onEntry=await p.evaluate(()=>Array.from(native.querySelectorAll('.curation-essay-unit'),el=>[el.dataset.unit,el.textContent]));
    const expectedUnits=models.flatMap(m=>m.units.map(u=>[u.id,u.text]));
    assert.deepEqual(onEntry,expectedUnits,'All 46 authored units must be in their own task sections in the original order');
    report.entryUnits=onEntry.length;
    let atModel=null,returned=0,visits=0,print=0,pending=0,totalKeywords=0,units=0;
    const cueIDs=new Set(),colours=new Map();
    for(let j=0;j<route.length;j++){
      const expected=route[j],u=expected.u;
      const snap=await state(p);report.records.push(snap);
      const prefix=name+' '+(j+1)+' '+expected.id;
      const check=(a,msg)=>{if(!a)step(prefix+' · '+msg)};
      check(snap.earlierCompletions===0,'opening writing credited another stage');
      check(snap.subjectPresent,'Task 9 needs a visible Subject field');
      const newlyUsed=expected.mode==='visit'&&!expected.ref.startsWith('cue-')?bankUses[u.id][expected.ref]:[];
      for(const entry of newlyUsed)usedPrint.add(entry);
      check(equalSet(snap.listed,usedPrint)&&equalSet(snap.spent,usedPrint),'incorrect active bank projection');
      check(equalSet(snap.red,usedPrint),'used bank claim lacks red ink');
      check(equalSet(snap.newest,newlyUsed),'incorrect current evidence marker');
      check(!newlyUsed.length||snap.bank[expected.task-8]?.open,'current task bank did not expand');
      check(snap.audio.heardIds?.length===0,'an unheard cue was granted');
      assert.equal(snap.id,expected.id,prefix+' wrong position');
      assert.equal(snap.mode,expected.mode,prefix+' wrong mode');
      assert.equal(snap.task,expected.task,prefix+' wrong task');
      assert.equal(snap.ref,expected.ref||'',prefix+' wrong evidence');
      check(new RegExp('(?:^|\\D)'+(j+1)+'\\s*/\\s*216(?:\\D|$)').test(snap.count),'wrong visible counter '+snap.count);
      check(snap.active===1&&snap.code===u.id&&snap.text===u.text,'active text or unit changed');
      check(snap.modelsShown===3&&snap.modelUnitsShown===46,'hidden model layout');
      check(snap.onScreen,'current unit outside viewport');
      check(!snap.grading,'marking material exposed');
      check(snap.audio.cue===baseline.audio.cueId&&Math.abs(snap.audio.time-baseline.audio.time)<.02&&snap.audio.through===-1&&!snap.audio.done&&snap.audio.paused&&snap.audio.heard===0&&snap.audio.fields.length===6&&snap.audio.fields.every(v=>!v),'listening state mutated');
      const actualKeywords=snap.facts.map(f=>f.text).sort();
      const correctKeys=JSON.stringify(actualKeywords)===JSON.stringify([...u.keywords].sort());
      check(correctKeys&&snap.facts.every(f=>f.visible&&visibleColour(f.bg)),'incorrect model keywords');
      check(snap.pattern.length===1&&snap.pattern[0].visible&&snap.pattern[0].text===u.pattern,'incorrect nested structure');
      check(visibleColour(snap.color)&&visibleColour(snap.pattern[0]?.bg||'')&&snap.color!==snap.pattern[0].bg,'structure and task colours not distinguished');
      if(u.id==='a4'){
        const channels=s=>String(s).match(/\d+/g)?.map(Number)||[];
        const [r,g,b]=channels(snap.color),[vr,vg,vb]=channels(snap.pattern[0]?.bg);
        check(r<g&&r<b&&g>=180&&b>=180&&vr>vg&&vb>vg&&vg>=160,'expected cyan around pale violet did flood');
      }
      if(!colours.has(expected.task))colours.set(expected.task,snap.color);
      check(colours.get(expected.task)===snap.color,'task colour changed');
      if(expected.mode==='model'){
        atModel=snap;
        units++;
        totalKeywords+=u.keywords.length;
      }else{
        check(Math.abs(snap.scroll[1]-atModel.scroll[1])<=2&&Math.abs(snap.scroll[0]-atModel.scroll[0])<=2,'window scrolled between model and source');
        check(snap.layout&&atModel.layout&&Math.abs(snap.layout[1]-atModel.layout[1])<=2,'model moved between source and return');
      }
      if(expected.mode!=='visit'){
        check(!snap.modal,'source window still open');
        check(snap.hits.length&&snap.hits.every(Boolean),'model covered by overlay');
        check([u.explain,u.function,u.pattern].every(s=>normal(snap.guide).includes(normal(s))),'teaching text missing');
        check(normal(snap.practice).includes(normal(u.transfer)),'transfer example missing');
        if(expected.mode==='resume'){
          returned++;
          check(normal(atModel.guide)===normal(snap.guide),'teaching content changed on return');
        }
      }else{
        visits++;
        assert(snap.modal,prefix+' missing source window');
        check(snap.closeAvailable,'return control not visible');
        const ref=expected.ref;
        if(ref.startsWith('cue-')){
          pending++;cueIDs.add(ref);
          check(snap.pending&&snap.pendingText&&!snap.exposesClaim&&snap.preview.length===0,'unheard evidence shown or pending status missing');
        }else{
          print++;
          const q=snap.preview.map(m=>m.text).join('');
          check(!snap.pending&&q===u.spans[ref].quote&&snap.preview.every(m=>m.ref===ref),'wrong printed source '+JSON.stringify(q));
          check(snap.ink===snap.preview.length&&snap.ink>0,'navy highlight missing on current evidence');
          const [left,top,w,h]=snap.modal;
          check(snap.preview.some(m=>m.shown&&m.readable&&m.box[1]+m.box[3]>top&&m.box[1]<top+h&&m.box[0]<left+w&&m.box[0]+m.box[2]>left),'printed source not visible inside preview');
        }
      }
      if([1,76,151,216].includes(j+1)||['model-a4','model-a8-visit-p7-u17','model-a13-visit-cue-07','model-b11','model-c6','model-c14-visit-p8-u21'].includes(snap.id))await shot(String(j+1)+'-'+snap.id);
      if((j+1)%30===0){console.log(name,j+1,'of',route.length,'issues',report.diagnostics.length);save()}
      if(j===route.length-1)break;
      if(width<1100&&snap.modal)await p.locator('#pop[open] .return-model').click();
      else await next.click();
      await p.waitForFunction(prior=>rows[i]?.lessonId!==prior,snap.id);
      await settle(p);
    }
    report.printedClaimCount=usedPrint.size;
    assert.equal(usedPrint.size,35,'fresh model walkthrough only has print evidence');
    report.counts={units,totalKeywords,visits,returned,print,pending,cues:cueIDs.size,position:report.records.length};
    assert.deepEqual(report.counts,{units:46,totalKeywords:90,visits:85,returned:85,print:59,pending:26,cues:10,position:216});
    assert.equal(new Set(colours.values()).size,3,'Task colours must be distinct');
    assert.deepEqual(report.errors,[],'Uncaught page exceptions');
    assert.equal(report.diagnostics.length,0,report.diagnostics.slice(0,9).join('\n'));
    report.status='passed';
    console.log(name,'Stage 5 passed',report.counts);
  }catch(e){
    report.status='failed';report.failure=e.message;
    await shot('failure').catch(()=>{});throw e;
  }finally{save();await browser.close()}
}
(async()=>{for(const engine of engines)await run(engine)})().catch(e=>{console.error(e);process.exitCode=1});
