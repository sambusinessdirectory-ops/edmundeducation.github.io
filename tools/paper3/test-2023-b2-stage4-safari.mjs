#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const session = process.env.SAFARI_SESSION;
const base = process.env.WEBDRIVER_URL || 'http://127.0.0.1:4444';
const page = process.argv[2];
const output = process.argv[3];
if (!session || !page || !output) throw new Error('Usage: SAFARI_SESSION=<id> test-2023-b2-stage4-safari.mjs <reader-url> <screenshot-dir>');
fs.mkdirSync(output, {recursive:true});

async function wd(method, endpoint, body) {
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
const goto = (predicate, spotlight=false) => execute(`${root}var at=rows.findIndex(function(r){return r.stage===3&&(${predicate})});if(at<0)throw Error('missing screenshot unit');jump23(at);var spot=s.querySelector('#curation-spotlight');spot.checked=${spotlight};spot.onchange({target:spot});return {id:rows[at].sourceUnitId,count:s.querySelector('#curation-step-count').innerText};`);
const visiblePages = () => execute(`${root}var pages=Array.from(native.querySelectorAll('.source>.paper-page'));return {ids:pages.map(function(p){return p.id}),visible:pages.filter(function(p){var c=getComputedStyle(p);return !p.hidden&&c.display!=='none'&&c.visibility!=='hidden'}).map(function(p){return p.id}),active:native.querySelector('[data-curation-active-page]')?.id||null,target:native.querySelector('mark.target,.curation-visual-target.target')?.closest('.paper-page')?.id||null};`);

await wd('POST','/window/rect',{width:1600,height:1100});
await wd('POST','/url',{url:page});
await execute('localStorage.clear();sessionStorage.clear();return true;');
await wd('POST','/url',{url:page+(page.includes('?')?'&':'?')+'fresh='+Date.now()});
await new Promise(resolve=>setTimeout(resolve,250));
const evidence = await execute(`${root}['live-study-cook','filming-schedule','food-kinds','william-video','golden-sun','viewers-choice'].forEach(function(id){readerStore23.setItem('cur23-notes-evidence-open:'+id,'1')});s.querySelector('[data-chapter=podcast]').click();var sections=Array.from(native.querySelectorAll('.notes-evidence'));var annotated=Array.from(native.querySelectorAll('.notes-evidence-transcript .curation-transcript-sentence'));return {sections:sections.length,allClosed:sections.every(function(d){return !d.open}),labels:sections.map(function(d){return d.querySelector('summary').innerText}),a:annotated.filter(function(n){return n.classList.contains('curation-transcript-A')}).length,b:annotated.filter(function(n){return n.classList.contains('curation-transcript-B')}).length,c:annotated.filter(function(n){return n.classList.contains('curation-transcript-C')}).length,strike:annotated.filter(function(n){return n.classList.contains('curation-transcript-strike')&&n.querySelector('.curation-pen-line')}).length};`);
if (evidence.sections!==6 || !evidence.allClosed || evidence.labels.some(label=>label!=='顯示相關錄音內容') || !evidence.a || !evidence.b || !evidence.c || !evidence.strike) throw new Error(`related audio projection failed ${JSON.stringify(evidence)}`);
const cue17Disclosure = await execute(`${root}setPodcastStateV7(16,{time:podcastCueMetaV7[16].playbackStart,completed:false,completedThrough:15,persist:false});var d=native.querySelector('[data-notes-section="viewers-choice"]');return {cue:cueIndex+1,open:d.open,label:d.querySelector('summary').innerText};`);
if (cue17Disclosure.cue!==17 || cue17Disclosure.open || cue17Disclosure.label!=='顯示相關錄音內容') throw new Error(`Cue 17 auto-opened related audio ${JSON.stringify(cue17Disclosure)}`);
await execute(`${root}native.querySelector('[data-notes-section="viewers-choice"]>summary').click();return true;`);
await new Promise(resolve=>setTimeout(resolve,100));
const manualDisclosure = await execute(`${root}var d=native.querySelector('[data-notes-section="viewers-choice"]');d.scrollIntoView({block:'start'});return {open:d.open,label:d.querySelector('summary').innerText,stored:readerStore23.getItem('cur23-notes-evidence-open-v2:'+d.dataset.notesSection)};`);
if (!manualDisclosure.open || manualDisclosure.label!=='收起相關錄音內容' || manualDisclosure.stored!=='1') throw new Error(`manual related audio disclosure failed ${JSON.stringify(manualDisclosure)}`);
await new Promise(resolve=>setTimeout(resolve,250)); await screenshot('00-related-audio-annotations');
const stageContinuity = await execute(`${root}var results=[];for(var stageIndex=0;stageIndex<5;stageIndex++){var at=rows.findIndex(function(r){return r.stage===stageIndex});jump23(at);var pages=Array.from(native.querySelectorAll('.source>.paper-page'));results.push({stage:stageIndex,count:pages.length,visible:pages.filter(function(p){var c=getComputedStyle(p);return !p.hidden&&c.display!=='none'&&c.visibility!=='hidden'}).length,first:pages[0]?.id,last:pages[pages.length-1]?.id,active:native.querySelector('[data-curation-active-page]')?.id||null});}jump23(rows.findIndex(function(r){return r.stage===2}));return results;`);
const expectedActive=['page-2','page-5','page-3','page-5','page-11'];
if(stageContinuity.some((state,index)=>state.count!==18||state.visible!==18||state.first!=='page-1'||state.last!=='page-18'||state.active!==expectedActive[index]))throw new Error(`cross-stage continuous reader failed ${JSON.stringify(stageContinuity)}`);
const cumulative = await execute(`${root}var buttons=Array.from(s.querySelectorAll('.curation-stage-item'));function snapshot(stage){buttons[stage].click();var prior=buttons.slice(0,stage);return {stage:stage,priorDone:prior.every(function(b){return b.classList.contains('done')}),boss:native.querySelectorAll('#page-4 .curation-boss-sentence .curation-mark.is-revealed').length,classifications:native.querySelectorAll('#page-5 mark.is-revealed,#page-6 mark.is-revealed,#page-7 mark.is-revealed,#page-8 mark.is-revealed,#page-9 mark.is-revealed,#page-10 mark.is-revealed').length,notes:Array.from(native.querySelectorAll('#page-3 textarea')).filter(function(n){return n.value.trim()}).length,pages:native.querySelectorAll('.source>.paper-page').length};}return [snapshot(1),snapshot(2),snapshot(3)];`);
if(!cumulative.every(state=>state.priorDone&&state.boss>0&&state.pages===18)||cumulative[1].classifications===0||cumulative[2].classifications<cumulative[1].classifications||cumulative[2].notes===0)throw new Error(`cumulative prior-stage projection failed ${JSON.stringify(cumulative)}`);
const entry = await execute(`${root}s.querySelector('[data-chapter=data]').click();return {count:s.querySelector('#curation-step-count').innerText,stage5:s.querySelector('[data-chapter=writing]').disabled,prior:Array.from(s.querySelectorAll('.curation-stage-item')).slice(0,3).every(function(b){return b.classList.contains('done')})};`);
if (entry.count !== '1 / 219 · 0 已完成' || !entry.stage5 || !entry.prior) throw new Error(`direct entry failed ${JSON.stringify(entry)}`);
const entryPages = await visiblePages();
const expectedPages = Array.from({length:18},(_,index)=>`page-${index+1}`);
if (JSON.stringify(entryPages.ids)!==JSON.stringify(expectedPages) || JSON.stringify(entryPages.visible)!==JSON.stringify(expectedPages) || entryPages.active!=='page-5' || entryPages.target!=='page-5') throw new Error(`continuous entry pages failed ${JSON.stringify(entryPages)}`);

await execute(`${root}s.querySelector('#curation-next').focus();return s.activeElement===s.querySelector('#curation-next');`);
await wd('POST','/actions',{actions:[{type:'key',id:'keyboard',actions:[{type:'keyDown',value:'\uE007'},{type:'keyUp',value:'\uE007'}]}]});
const keyboard = await execute(`${root}var after=s.querySelector('#curation-step-count').innerText;s.querySelector('#curation-prev').click();return {after:after,back:s.querySelector('#curation-step-count').innerText};`);
if (!keyboard.after.startsWith('2 / 219') || !keyboard.back.startsWith('1 / 219')) throw new Error(`keyboard navigation failed ${JSON.stringify(keyboard)}`);
await new Promise(resolve=>setTimeout(resolve,650));
await wd('POST','/refresh',{}); await new Promise(resolve=>setTimeout(resolve,200));
const reloadFirst = await execute(`${root}return s.querySelector('#curation-step-count').innerText;`);
if (!reloadFirst.startsWith('1 / 219')) throw new Error(`first reload failed ${reloadFirst}`);
await execute(`${root}var indices=rows.map(function(r,j){return r.stage===3?j:-1}).filter(function(j){return j>=0});jump23(indices[109]);return s.querySelector('#curation-step-count').innerText;`);
await new Promise(resolve=>setTimeout(resolve,650));
await wd('POST','/refresh',{}); await new Promise(resolve=>setTimeout(resolve,200));
const reloadMiddle = await execute(`${root}return s.querySelector('#curation-step-count').innerText;`);
if (!reloadMiddle.startsWith('110 / 219')) throw new Error(`middle reload failed ${reloadMiddle}`);
const middlePages = await visiblePages();
if (middlePages.visible.length!==18 || middlePages.active!==middlePages.target) throw new Error(`continuous middle pages failed ${JSON.stringify(middlePages)}`);

const boundaryScroll = await executeAsync(`${root}var done=arguments[arguments.length-1];(async function(){var indices=rows.map(function(r,j){return r.stage===3?j:-1}).filter(function(j){return j>=0});var firstPage6=indices.findIndex(function(idx){return rows[idx].p===6});jump23(indices[firstPage6-1]);await new Promise(function(r){setTimeout(r,950)});var before=scrollY;s.querySelector('#curation-next').click();await new Promise(function(r){setTimeout(r,90)});var during=scrollY;await new Promise(function(r){setTimeout(r,950)});var after=scrollY;var pages=Array.from(native.querySelectorAll('.source>.paper-page'));var target=native.querySelector('mark.target,.curation-visual-target.target');done({before:before,during:during,after:after,count:s.querySelector('#curation-step-count').innerText,visible:pages.filter(function(p){return getComputedStyle(p).display!=='none'&&!p.hidden}).length,active:native.querySelector('[data-curation-active-page]')?.id,target:target?.closest('.paper-page')?.id,targetTop:target?.getBoundingClientRect().top});})().catch(function(e){done({fatal:String(e),stack:e.stack})});`);
if (boundaryScroll.fatal || !boundaryScroll.count.startsWith('29 / 219') || boundaryScroll.visible!==18 || boundaryScroll.active!=='page-6' || boundaryScroll.target!=='page-6' || boundaryScroll.after===boundaryScroll.before || boundaryScroll.targetTop<120 || boundaryScroll.targetTop>900) throw new Error(`continuous boundary scroll failed ${JSON.stringify(boundaryScroll)}`);

const traversal = await executeAsync(`${root}var done=arguments[arguments.length-1];(async function(){var indices=rows.map(function(r,j){return r.stage===3?j:-1}).filter(function(j){return j>=0});var failures=[];var start=performance.now();for(var pass=0;pass<2;pass++){var order=pass===0?indices:indices.slice().reverse();for(var k=0;k<order.length;k++){var idx=order[k],row=rows[idx];jump23(idx);var expected=indices.indexOf(idx)+1;var source=native.querySelector('.source');var target=row.kind==='visual'?source.querySelector('.curation-visual-target'):source.querySelector('mark.target');var future=Array.from(source.querySelectorAll('[data-step-index].is-revealed')).some(function(el){return Number(el.dataset.stepIndex)>idx});if(!s.querySelector('#curation-step-count').innerText.startsWith(expected+' / 219')||s.querySelectorAll('.curation-authority-analysis dt').length!==4||!s.querySelector('.curation-answer-status')||!target||future)failures.push(row.sourceUnitId);if(k%25===0)await new Promise(function(r){setTimeout(r,0)});}}done({forward:indices.length,reverse:indices.length,failures:failures,ms:Math.round(performance.now()-start),errors:window.__browserErrors||[]});})().catch(function(e){done({fatal:String(e),stack:e.stack})});`);
if (traversal.fatal || traversal.failures.length || traversal.errors.length) throw new Error(`traversal failed ${JSON.stringify(traversal)}`);

await goto("rows.indexOf(r)===rows.findIndex(function(x){return x.stage===3})"); await screenshot('01-first-stage4-step');
await goto("r.t===1"); await screenshot('02-task-a-evidence');
await goto("r.t===2"); await screenshot('03-task-b-evidence');
await goto("r.t===3"); await screenshot('04-task-c-evidence');
await goto("r.t===4"); await screenshot('05-semantic-relationship');
await goto("r.t===5&&/update|confirm|change|最新|更新|確認|改/.test(r.typeLabel+' '+r.excerpt)"); await screenshot('06-update-or-confirmation');
await goto("r.t===6"); await screenshot('07-rejected-information');
await goto("r.relatedVisualSelectors&&r.relatedVisualSelectors.length"); await screenshot('08-visual-unit');

await goto("r.sourceUnitId==='p6-u21'");
await execute(`${root}setRoutePhase('');return {phase:routePhase(),page:native.querySelector('.paper-page')?.id};`); await screenshot('09-source-detour-origin');
const routeVisit = await executeAsync(`${root}var done=arguments[arguments.length-1];Promise.resolve(s.querySelector('#curation-next').onclick()).then(function(){setTimeout(function(){done({phase:routePhase(),source:s.querySelector('#curation-source').innerText,page:native.querySelector('[data-curation-active-page]')?.id,title:s.querySelector('#curation-title').innerText,visible:native.querySelectorAll('.source>.paper-page').length})},950)});`);
if (routeVisit.phase !== 'visit' || routeVisit.page !== 'page-8' || routeVisit.visible!==18) throw new Error(`route visit failed ${JSON.stringify(routeVisit)}`);
await screenshot('10-source-detour-destination');
const routeReturn = await executeAsync(`${root}var done=arguments[arguments.length-1];Promise.resolve(s.querySelector('#curation-next').onclick()).then(function(){setTimeout(function(){done({phase:routePhase(),page:native.querySelector('[data-curation-active-page]')?.id,count:s.querySelector('#curation-step-count').innerText,visible:native.querySelectorAll('.source>.paper-page').length})},950)});`);
if (routeReturn.phase !== 'returned' || routeReturn.page !== 'page-6' || routeReturn.visible!==18) throw new Error(`route return failed ${JSON.stringify(routeReturn)}`);
await screenshot('11-source-detour-return');

await goto("r.t===2&&r.status==='獨立寫入'");
await execute(`${root}var d=s.querySelector('.curation-bank-B');if(d)d.open=true;return true;`); await screenshot('12-evidence-bank');
await goto("r.t===3",true); await screenshot('13-spotlight');
await goto("r.t===3",false); await screenshot('14-non-spotlight');

const preferences = await execute(`${root}var trans=s.querySelector('#show-translation');trans.checked=true;trans.onchange({target:trans});var spot=s.querySelector('#curation-spotlight');spot.checked=true;spot.onchange({target:spot});return {translation:readerStore23.getItem('cur23-translation'),spotlight:readerStore23.getItem('cur23-spotlight')};`);
if (preferences.translation !== '1' || preferences.spotlight !== '1') throw new Error('display preferences did not persist');

const finish = await executeAsync(`${root}var done=arguments[arguments.length-1];(async function(){var indices=rows.map(function(r,j){return r.stage===3?j:-1}).filter(function(j){return j>=0});jump23(indices[indices.length-1]);await s.querySelector('#curation-next').onclick();await new Promise(function(r){setTimeout(r,700)});done({disabled:s.querySelector('#curation-next').disabled,text:s.querySelector('#curation-next').innerText,stage5:s.querySelector('[data-chapter=writing]').disabled,stable:localStorage.getItem('cur23-stable')});})().catch(function(e){done({fatal:String(e)})});`);
if (finish.fatal || !finish.disabled || !finish.stage5 || finish.text !== 'Stage 4 已完成 ✓') throw new Error(`final gate failed ${JSON.stringify(finish)}`);
await screenshot('15-final-stage4-step');
await wd('POST','/refresh',{});
await new Promise(resolve=>setTimeout(resolve,250));
const restored = await execute(`${root}return {count:s.querySelector('#curation-step-count').innerText,next:s.querySelector('#curation-next').innerText,disabled:s.querySelector('#curation-next').disabled,stage5:s.querySelector('[data-chapter=writing]').disabled,translation:s.querySelector('#show-translation').checked,spotlight:s.querySelector('#curation-spotlight').checked,errors:window.__browserErrors||[]};`);
if (!restored.count.startsWith('219 / 219') || restored.next !== 'Stage 4 已完成 ✓' || !restored.disabled || !restored.stage5 || !restored.translation || !restored.spotlight || restored.errors.length) throw new Error(`reload failed ${JSON.stringify(restored)}`);
const finalPages = await visiblePages();
if(finalPages.visible.length!==18 || finalPages.active!=='page-10' || finalPages.target!=='page-10') throw new Error(`continuous final pages failed ${JSON.stringify(finalPages)}`);

console.log(JSON.stringify({evidence,cue17Disclosure,manualDisclosure,stageContinuity,cumulative,entry,entryPages,keyboard,reloadFirst,reloadMiddle,middlePages,boundaryScroll,traversal,preferences,finish,restored,finalPages,screenshots:16},null,2));
