#!/usr/bin/env node
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const session = process.env.SAFARI_SESSION;
const base = process.env.WEBDRIVER_URL || 'http://127.0.0.1:4444';
// A configured SafariDriver session is the primary path. Playwright runs the
// exact same checks in a fresh isolated WebKit/Chromium/Firefox context when
// explicitly selected. The output records the actual engine for both paths.
const engine = process.env.PAPER3_ENGINE;
const page = process.argv[2];
const output = process.argv[3];
if ((!session&&!engine) || !page || !output)
  throw new Error('Set SAFARI_SESSION=<id> or PAPER3_ENGINE=webkit, then run test-2023-b2-stage4-safari.mjs <reader-url> <screenshot-dir>');
fs.mkdirSync(output, {recursive:true});
let browser, tab;
if (engine) {
  const launcher = createRequire(import.meta.url)('playwright')[engine];
  if (!['webkit','chromium','firefox'].includes(engine)) throw new Error('Unsupported browser');
  browser = await launcher.launch({headless:true});
  tab = await browser.newPage();
}

async function wd(method, endpoint, body) {
  if (tab) {
    switch (endpoint) {
      case '/url': await tab.goto(body.url); return;
      case '/window/rect': return tab.setViewportSize(body);
      case '/refresh': await tab.reload(); return;
      case '/execute/sync': return tab.evaluate(script=>new Function(script)(), body.script);
      case '/execute/async': return tab.evaluate(script=>new Promise(resolve=>new Function(script)(resolve)), body.script);
      case '/actions':
        if (body.actions[0]?.actions[0]?.value!=='\uE007') throw new Error('Unexpected keyboard action');
        return tab.keyboard.press('Enter');
      case '/screenshot': return (await tab.screenshot()).toString('base64');
      default: throw new Error('Unhandled Playwright command '+endpoint);
    }
  }

  const response = await fetch(`${base}/session/${session}${endpoint}`, {
    method,
    headers: body ? {'content-type':'application/json'} : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  const result = await response.json();
  if (result.value?.error) throw new Error(`${result.value.error}: ${result.value.message}`);
  return result.value;
}
const execute = script => wd('POST','/execute/sync',{script,args:[]});
const executeAsync = script => wd('POST','/execute/async',{script,args:[]});
async function screenshot(name) {
  const data = await wd('GET','/screenshot');
  fs.writeFileSync(path.join(output, `${name}.png`), Buffer.from(data,'base64'));
}
const root = `var host=Array.from(document.querySelectorAll('body>div')).find(function(d){return d.shadowRoot&&d.shadowRoot.querySelector('.ref-root')});var s=host.shadowRoot;`;
const wait = ms => new Promise(resolve=>setTimeout(resolve,ms));
const goto = async (predicate, spotlight=false) => {await execute(`${root}var at=rows.findIndex(function(r){return r.stage===3&&(${predicate})});if(at<0)throw Error('missing screenshot unit');jump23(at);var spot=s.querySelector('#curation-spotlight');spot.checked=${spotlight};spot.onchange({target:spot});return {id:rows[at].sourceUnitId,count:s.querySelector('#curation-step-count').innerText};`); await wait(950);};
const visiblePages = () => execute(`${root}var pages=Array.from(native.querySelectorAll('.source>.paper-page'));return {ids:pages.map(function(p){return p.id}),visible:pages.filter(function(p){var c=getComputedStyle(p);return !p.hidden&&c.display!=='none'&&c.visibility!=='hidden'}).map(function(p){return p.id}),active:native.querySelector('[data-curation-active-page]')?.id||null,target:native.querySelector('mark.target,.curation-visual-target.target,.curation-essay-unit.is-current')?.closest('.paper-page')?.id||null};`);

try {
await wd('POST','/window/rect',{width:1600,height:1100});
await wd('POST','/url',{url:page});
// This script expects a fresh driver profile. Never clear someone else's work.

const trackErrors = async () => execute(`
  window.__browserErrors ||= [];
  addEventListener('error', e=>window.__browserErrors.push(String(e.message)));
  addEventListener('unhandledrejection', e=>window.__browserErrors.push(String(e.reason)));
  return true;`);
const reload = async () => {
  await wait(650);
  const previous=await execute('return window.__browserErrors || []');
  if (previous.length) throw new Error(JSON.stringify(previous));
  await wd('POST','/refresh',{});
  await wait(400);
  await trackErrors();
};
await wait(350);
await trackErrors();
const evidence = await execute(`${root}['live-study-cook','filming-schedule','food-kinds','william-video','golden-sun','viewers-choice'].forEach(function(id){readerStore23.setItem('cur23-notes-evidence-open:'+id,'1')});s.querySelector('[data-chapter=podcast]').click();var sections=Array.from(native.querySelectorAll('.notes-evidence'));var annotated=Array.from(native.querySelectorAll('.notes-evidence-transcript .curation-transcript-sentence'));return {sections:sections.length,allClosed:sections.every(function(d){return !d.open}),labels:sections.map(function(d){return d.querySelector('summary').innerText}),a:annotated.filter(function(n){return n.classList.contains('curation-transcript-A')}).length,b:annotated.filter(function(n){return n.classList.contains('curation-transcript-B')}).length,c:annotated.filter(function(n){return n.classList.contains('curation-transcript-C')}).length,strike:annotated.filter(function(n){return n.classList.contains('curation-transcript-strike')&&n.querySelector('.curation-pen-line')}).length};`);
if (evidence.sections!==6 || !evidence.allClosed || evidence.labels.some(label=>label!=='顯示相關錄音內容') || !evidence.a || !evidence.b || !evidence.c || !evidence.strike) throw new Error(`related audio projection failed ${JSON.stringify(evidence)}`);
const cue17Disclosure = await execute(`${root}setPodcastStateV7(16,{time:podcastCueMetaV7[16].playbackStart,completed:false,completedThrough:15,persist:false});var d=native.querySelector('[data-notes-section="viewers-choice"]');return {cue:cueIndex+1,open:d.open,label:d.querySelector('summary').innerText};`);
if (cue17Disclosure.cue!==17 || cue17Disclosure.open || cue17Disclosure.label!=='顯示相關錄音內容') throw new Error(`Cue 17 auto-opened related audio ${JSON.stringify(cue17Disclosure)}`);
await execute(`${root}native.querySelector('[data-notes-section="viewers-choice"]>summary').click();return true;`);
await new Promise(resolve=>setTimeout(resolve,100));
const manualDisclosure = await execute(`${root}var d=native.querySelector('[data-notes-section="viewers-choice"]');d.scrollIntoView({block:'start'});return {open:d.open,label:d.querySelector('summary').innerText,stored:readerStore23.getItem('cur23-notes-evidence-open-v2:'+d.dataset.notesSection)};`);
if (!manualDisclosure.open || manualDisclosure.label!=='收起相關錄音內容' || manualDisclosure.stored!=='1') throw new Error(`manual related audio disclosure failed ${JSON.stringify(manualDisclosure)}`);
await new Promise(resolve=>setTimeout(resolve,250)); await screenshot('00-related-audio-annotations');
// Restore the beginning after the disclosure probe. Seeking alone cannot
// count as hearing the first sixteen cues.
await execute(`${root}setPodcastStateV7(0,{time:podcastCueMetaV7[0].playbackStart,completed:false,completedThrough:-1,persist:true});return true;`);
const stageContinuity = await execute(`${root}var results=[];for(var stageIndex=0;stageIndex<5;stageIndex++){var at=rows.findIndex(function(r){return r.stage===stageIndex});jump23(at);var pages=Array.from(native.querySelectorAll('.source>.paper-page'));results.push({stage:stageIndex,count:pages.length,visible:pages.filter(function(p){var c=getComputedStyle(p);return !p.hidden&&c.display!=='none'&&c.visibility!=='hidden'}).length,first:pages[0]?.id,last:pages[pages.length-1]?.id,active:native.querySelector('[data-curation-active-page]')?.id||null});}jump23(rows.findIndex(function(r){return r.stage===2}));return results;`);
const expectedActive=['page-2','page-5','page-3','page-5','page-11'];
if(stageContinuity.some((state,index)=>state.count!==18||state.visible!==18||state.first!=='page-1'||state.last!=='page-18'||state.active!==expectedActive[index]))throw new Error(`cross-stage continuous reader failed ${JSON.stringify(stageContinuity)}`);

// Visiting another stage projects the existing highlights. The jump itself must
// not award a completed step, add a note, or pretend a listening cue was heard.
const cumulative = await execute(`${root}
  const buttons=Array.from(s.querySelectorAll('.curation-stage-item'));
  function snapshot(stage) {
    buttons[stage].click();
    return {
      stage, priorDone:buttons.slice(0,stage).some(b=>b.classList.contains('done')),
      boss:native.querySelectorAll('#page-4 .curation-boss-sentence .curation-mark.is-revealed').length,
      classifications:native.querySelectorAll('#page-5 mark.is-revealed,#page-6 mark.is-revealed,#page-7 mark.is-revealed,#page-8 mark.is-revealed,#page-9 mark.is-revealed,#page-10 mark.is-revealed').length,
      notes:Array.from(native.querySelectorAll('#page-3 textarea')).filter(n=>n.value.trim()).length,
      pages:native.querySelectorAll('.source>.paper-page').length,
      heard:podcastController23.snapshot().heardIds,
      completed:completed.size
    };
  }
  return [snapshot(1),snapshot(2),snapshot(3)];`);
if (!cumulative.every(state=>!state.priorDone && state.boss>0 && state.pages===18 && !state.notes && !state.heard.length && !state.completed)
  || !cumulative[1].classifications || cumulative[2].classifications<cumulative[1].classifications)
  throw new Error(`cumulative prior-stage projection failed ${JSON.stringify(cumulative)}`);
const entry = await execute(`${root}
  s.querySelector('[data-chapter=data]').click();
  const route=rows.filter(r=>r.stage===3), readings=route.filter(r=>r.sourceUnitId);
  return {
    count:s.querySelector('#curation-step-count').innerText, stage5:s.querySelector('[data-chapter=writing]').disabled,
    prior:Array.from(s.querySelectorAll('.curation-stage-item')).slice(0,3).some(b=>b.classList.contains('done')),
    history:readings.slice(0,219).map(r=>r.sourceUnitId), readings:readings.length,
    end:readings.at(-1).sourceUnitId, steps:route.length,
    recall:route.filter(r=>r.mode==='recall').length, comparisons:route.filter(r=>r.mode==='compare').length,
    returns:route.filter(r=>r.mode==='back').length, audit:route.at(-1).mode,
    essays:rows.filter(r=>r.stage===4).length,
    middle:route[109].sourceUnitId, boundary:route.findIndex(r=>r.sourceUnitId==='p6-u1')+1
  };`);
const historic = [28,21,46,27,47,50].flatMap((total,j)=>Array.from({length:total},(_,k)=>'p'+(j+5)+'-u'+(k+1)));
if (historic.length!==219 || JSON.stringify(entry.history)!==JSON.stringify(historic) || entry.readings!==220 || entry.end!=='p10-u51'
  || entry.steps!==247 || entry.recall!==10 || entry.comparisons!==8 || entry.returns!==8 || entry.audit!=='audit'
  || entry.essays!==216 || entry.count !== '1 / 247 · 0 已完成' || entry.stage5 || entry.prior)
  throw new Error(`direct entry failed ${JSON.stringify(entry)}`);
delete entry.history; entry.legacyReadings=historic.length;
const pictures = await executeAsync(`${root}
  const done=arguments[arguments.length-1];
  const images=[...native.querySelectorAll('#page-5 .gossip-sheet figure img,#page-6 .story-art,#page-9 .course-symbols')];
  Promise.all(images.map(async img=>{
    await img.decode();
    return [img.naturalWidth,img.naturalHeight];
  })).then(done,e=>done({error:String(e)}));`);
const paperDimensions=[[585,552],[85,85],[235,215],[150,240],[160,75],[540,140]];
if (JSON.stringify(pictures)!==JSON.stringify(paperDimensions))
  throw new Error(`Missing or misplaced paper illustrations ${JSON.stringify(pictures)}`);
entry.pictures=pictures;

const entryPages = await visiblePages();
const expectedPages = Array.from({length:18},(_,index)=>`page-${index+1}`);
if (JSON.stringify(entryPages.ids)!==JSON.stringify(expectedPages) || JSON.stringify(entryPages.visible)!==JSON.stringify(expectedPages)
  || entryPages.active!=='page-5' || entryPages.target!=='page-5') throw new Error(`continuous entry pages failed ${JSON.stringify(entryPages)}`);

await execute(`${root}s.querySelector('#curation-next').focus();return s.activeElement===s.querySelector('#curation-next');`);
await wd('POST','/actions',{actions:[{type:'key',id:'keyboard',actions:[{type:'keyDown',value:'\uE007'},{type:'keyUp',value:'\uE007'}]}]});
const keyboard = await execute(`${root}var after=s.querySelector('#curation-step-count').innerText;s.querySelector('#curation-prev').click();return {after:after,back:s.querySelector('#curation-step-count').innerText};`);
if (!keyboard.after.startsWith('2 / 247') || !keyboard.back.startsWith('1 / 247')) throw new Error(`keyboard navigation failed ${JSON.stringify(keyboard)}`);
await reload();
const reloadFirst = await execute(`${root}return s.querySelector('#curation-step-count').innerText;`);
if (!reloadFirst.startsWith('1 / 247')) throw new Error(`first reload failed ${reloadFirst}`);
await execute(`${root}jump23(rows.indexOf(rows.filter(r=>r.stage===3)[109]));return true;`);
await reload();
const reloadMiddle = await execute(`${root}return s.querySelector('#curation-step-count').innerText;`);
if (!reloadMiddle.startsWith('110 / 247')) throw new Error(`middle reload failed ${reloadMiddle}`);
const middlePages = await visiblePages();
if (middlePages.visible.length!==18 || !middlePages.active || middlePages.active!==middlePages.target)
  throw new Error(`continuous middle pages failed ${JSON.stringify(middlePages)}`);

const boundaryScroll = await executeAsync(`${root}
  const done=arguments[arguments.length-1];
  (async function(){
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    jump23(rows.findIndex(row=>row.sourceUnitId==='p6-u1')-1);
    await wait(950);
    const before=scrollY;
    s.querySelector('#curation-next').click();
    await wait(90);
    const during=scrollY;
    await wait(950);
    const pages=Array.from(native.querySelectorAll('.source>.paper-page'));
    const target=native.querySelector('mark.target,.curation-visual-target.target');
    done({before,during,after:scrollY,count:s.querySelector('#curation-step-count').innerText,
      visible:pages.filter(p=>getComputedStyle(p).display!=='none'&&!p.hidden).length,
      active:native.querySelector('[data-curation-active-page]')?.id,
      target:target?.closest('.paper-page')?.id,targetTop:target?.getBoundingClientRect().top});
  })().catch(e=>done({fatal:String(e),stack:e.stack}));`);
if (boundaryScroll.fatal || !boundaryScroll.count.startsWith(entry.boundary+' / 247') || boundaryScroll.visible!==18
  || boundaryScroll.active!=='page-6' || boundaryScroll.target!=='page-6' || boundaryScroll.after===boundaryScroll.before
  || boundaryScroll.targetTop<120 || boundaryScroll.targetTop>900)
  throw new Error(`continuous boundary scroll failed ${JSON.stringify(boundaryScroll)}`);

// Traverse all original readings and every new transition. A forward comparison
// is the sole exception to the no-future-marks rule, with neutral ink only.
const traversal = {forward:0, reverse:0, failures:[], errors:[], ms:0};
for(const direction of ['forward','reverse']){
  for(let start=0;start<entry.steps;start+=12){
    const chunk = await execute(`${root}
      const all=rows.filter(r=>r.stage===3);
      const order=${direction==='forward'?'all':'all.slice().reverse()'};
      const failures=[], source=native.querySelector('.source'), began=performance.now();
      const batch=order.slice(${start},${start+12});
      for(const row of batch){
        const index=rows.indexOf(row), id=key23(row), pos=all.indexOf(row)+1;
        jump23(index);
        const check=(ok,reason)=>{if(!ok)failures.push({id,reason})};
        check(i===index && s.querySelector('#curation-step-count').innerText.startsWith(pos+' / 247'),'step count');
        const paper=native.querySelector('.source');
        check(paper.querySelectorAll(':scope>.paper-page').length===18,'continuous pages');
        const targets=[...paper.querySelectorAll('mark.target')];
        const quote=targets.map(n=>n.textContent).join('');
        const future=[...paper.querySelectorAll('mark[data-step-index].is-revealed')].filter(el=>Number(el.dataset.stepIndex)>index);
        check(future.every(el=>row.mode==='compare' && el.dataset.paperUnit===row.target && el.dataset.curationCurrent==='neutral'),'unearned ink');
        if(row.mode==='read'||row.mode==='back'){
          const reading=row.mode==='read'?row:lesson23.sources.get(row.from);
          check(s.querySelectorAll('.curation-authority-analysis dt').length===4,'four prompts');
          check(s.querySelector('.curation-answer-status')?.textContent==='作答決定：'+reading.status,'decision');
          check(s.querySelector('#curation-quote')?.textContent===reading.q && quote===reading.q,'exact print');
          check(targets.every(el=>el.dataset.paperUnit===reading.id),'focus owner');
          if(reading.t===6)check(targets.every(el=>el.querySelector('.curation-pen-line')),'whole-reading rejection');
          if(reading.id==='p8-u2'){
            const pens=[...paper.querySelectorAll('#page-8 .email-toolbar .curation-pen-line')];
            check(pens.length>0 && pens.every(el=>getComputedStyle(el).display==='inline'),'email toolbar');
          }
          for(const sel of reading.relatedVisualSelectors)check(paper.querySelector('#page-'+reading.p+' '+sel)?.dataset.paperVisual===reading.id,'visual '+sel);
        }else if(row.mode==='compare'){
          check(quote===lesson23.sources.get(row.target).q,'comparison');
          if(row.reject)check(targets.filter(n=>n.querySelector('.curation-pen-line')).map(n=>n.textContent).join('')===(row.quote||quote),'rejection');
        }else if(row.mode==='recall'){
          check(paper.querySelector('#page-3 .evidence-focus23') && !lesson23.heard(row.review.id),'pending meeting');
        }else if(row.mode==='audit'){
          check(paper.querySelector('#page-10 .evidence-focus23'),'evidence audit');
        }else check(false,'unknown mode');
      }
      return {total:batch.length,failures,ms:Math.round(performance.now()-began),errors:window.__browserErrors||[]};`);
    traversal[direction]+=chunk.total;
    traversal.failures.push(...chunk.failures);
    traversal.ms+=chunk.ms;
    traversal.errors.push(...chunk.errors);
  }
}
if (traversal.forward!==247 || traversal.reverse!==247 || traversal.failures.length || traversal.errors.length)
  throw new Error(`traversal failed ${JSON.stringify(traversal)}`);
await goto("rows.indexOf(r)===rows.findIndex(function(x){return x.stage===3})"); await screenshot('01-first-stage4-step');
await goto("r.t===1"); await screenshot('02-task-a-evidence');
await goto("r.t===2"); await screenshot('03-task-b-evidence');
await goto("r.t===3"); await screenshot('04-task-c-evidence');
await goto("r.t===4"); await screenshot('05-semantic-relationship');
await goto("r.t===5&&r.sourceUnitId==='p6-u21'&&r.excerpt.includes('exciting news')"); await screenshot('06-update-or-confirmation');
await goto("r.t===6"); await screenshot('07-rejected-information');
await goto("r.relatedVisualSelectors&&r.relatedVisualSelectors.includes('.gossip-sheet figure')"); await screenshot('08-visual-unit');


await goto("r.sourceUnitId==='p6-u21'");
await screenshot('09-source-detour-origin');
const advance = async () => {
  await execute(`${root}s.querySelector('#curation-next').click();return true;`);
  await wait(950);
  return execute(`${root}return {
    mode:rows[i].mode, id:key23(rows[i]),
    page:native.querySelector('[data-curation-active-page]')?.id,
    source:s.querySelector('#curation-source').innerText,
    selected:[...native.querySelectorAll('mark.target')].map(n=>n.textContent).join(''),
    visible:native.querySelectorAll('.source>.paper-page').length
  };`);
};
const routeVisit = await advance();
if (routeVisit.mode!=='compare' || routeVisit.id!=='p6-u21-compare' || routeVisit.page!=='page-8'
 || routeVisit.visible!==18 || !routeVisit.selected.includes('FlyingFood using a drone'))
  throw new Error(`route visit failed ${JSON.stringify(routeVisit)}`);
await screenshot('10-source-detour-destination');
const routeReturn = await advance();
if (routeReturn.mode!=='back' || routeReturn.id!=='p6-u21-return' || routeReturn.page!=='page-6'
 || routeReturn.visible!==18 || !routeReturn.selected.startsWith('Check which delivery company'))
  throw new Error(`route return failed ${JSON.stringify(routeReturn)}`);
await screenshot('11-source-detour-return');

await goto("r.t===2&&r.status==='獨立寫入'");
await advance();
await execute(`${root}var d=s.querySelector('.curation-bank-B');if(d)d.open=true;return true;`);
await screenshot('12-evidence-bank');
await goto("r.t===3",true); await screenshot('13-spotlight');
await goto("r.t===3",false); await screenshot('14-non-spotlight');

const preferences = await execute(`${root}var trans=s.querySelector('#show-translation');trans.checked=true;trans.onchange({target:trans});var spot=s.querySelector('#curation-spotlight');spot.checked=true;spot.onchange({target:spot});return {translation:readerStore23.getItem('cur23-translation'),spotlight:readerStore23.getItem('cur23-spotlight')};`);
if (preferences.translation !== '1' || preferences.spotlight !== '1') throw new Error('display preferences did not persist');

await goto("r.sourceUnitId==='p10-u51'",true);
const paperEnd = await visiblePages();
if (paperEnd.visible.length!==18 || paperEnd.active!=='page-10' || paperEnd.target!=='page-10')
  throw new Error(`continuous final pages failed ${JSON.stringify(paperEnd)}`);
await screenshot('15-paper-acknowledgement');
const audit = await advance();
if (audit.mode!=='audit' || audit.id!=='evidence-audit' || audit.page!=='page-10' || audit.visible!==18)
  throw new Error(`evidence audit failed ${JSON.stringify(audit)}`);
await screenshot('16-final-stage4-step');
const finish = await advance();
if (finish.mode!=='model' || finish.id!=='model-a1' || finish.page!=='page-11' || finish.visible!==18)
  throw new Error(`writing handoff failed ${JSON.stringify(finish)}`);
await reload();
const restored = await execute(`${root}return {
  count:s.querySelector('#curation-step-count').innerText, current:key23(rows[i]),
  next:s.querySelector('#curation-next').innerText, disabled:s.querySelector('#curation-next').disabled,
  stage5:s.querySelector('[data-chapter=writing]').disabled, translation:s.querySelector('#show-translation').checked,
  spotlight:s.querySelector('#curation-spotlight').checked, errors:window.__browserErrors||[],
  models:native.querySelectorAll('.curation-model-essay').length, currentEssay:native.querySelector('.curation-essay-unit.is-current')?.dataset.unit,
  stage4Done:s.querySelector('[data-chapter=data]').classList.contains('done'),
  heard:podcastController23.snapshot().heardIds
};`);
if (!restored.count.startsWith('1 / 216') || restored.current!=='model-a1' || restored.disabled || restored.stage5
  || !restored.translation || !restored.spotlight || restored.errors.length || restored.models!==3
  || restored.currentEssay!=='a1' || restored.stage4Done || restored.heard.length)
  throw new Error(`writing reload failed ${JSON.stringify(restored)}`);
const finalPages = await visiblePages();
if (finalPages.visible.length!==18 || finalPages.active!=='page-11' || finalPages.target!=='page-11')
  throw new Error(`continuous writing pages failed ${JSON.stringify(finalPages)}`);
await screenshot('17-stage5-restored');

console.log(JSON.stringify({engine:engine||'safari',evidence,cue17Disclosure,manualDisclosure,stageContinuity,cumulative,entry,entryPages,keyboard,reloadFirst,reloadMiddle,middlePages,boundaryScroll,traversal,routeVisit,routeReturn,preferences,paperEnd,audit,finish,restored,finalPages,screenshots:18},null,2));
} finally {
  if (browser) await browser.close();
}
