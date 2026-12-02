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

await wd('POST','/window/rect',{width:1600,height:1100});
await wd('POST','/url',{url:page});
await execute('localStorage.clear();sessionStorage.clear();return true;');
await wd('POST','/url',{url:page+(page.includes('?')?'&':'?')+'fresh='+Date.now()});
await new Promise(resolve=>setTimeout(resolve,250));
const entry = await execute(`${root}s.querySelector('[data-chapter=data]').click();return {count:s.querySelector('#curation-step-count').innerText,stage5:s.querySelector('[data-chapter=writing]').disabled,prior:Array.from(s.querySelectorAll('.curation-stage-item')).slice(0,3).every(function(b){return b.classList.contains('done')})};`);
if (entry.count !== '1 / 428 · 0 已完成' || !entry.stage5 || !entry.prior) throw new Error(`direct entry failed ${JSON.stringify(entry)}`);

await execute(`${root}s.querySelector('#curation-next').focus();return s.activeElement===s.querySelector('#curation-next');`);
await wd('POST','/actions',{actions:[{type:'key',id:'keyboard',actions:[{type:'keyDown',value:'\uE007'},{type:'keyUp',value:'\uE007'}]}]});
const keyboard = await execute(`${root}var after=s.querySelector('#curation-step-count').innerText;s.querySelector('#curation-prev').click();return {after:after,back:s.querySelector('#curation-step-count').innerText};`);
if (!keyboard.after.startsWith('2 / 428') || !keyboard.back.startsWith('1 / 428')) throw new Error(`keyboard navigation failed ${JSON.stringify(keyboard)}`);
await new Promise(resolve=>setTimeout(resolve,650));
await wd('POST','/refresh',{}); await new Promise(resolve=>setTimeout(resolve,200));
const reloadFirst = await execute(`${root}return s.querySelector('#curation-step-count').innerText;`);
if (!reloadFirst.startsWith('1 / 428')) throw new Error(`first reload failed ${reloadFirst}`);
await execute(`${root}var indices=rows.map(function(r,j){return r.stage===3?j:-1}).filter(function(j){return j>=0});jump23(indices[213]);return s.querySelector('#curation-step-count').innerText;`);
await new Promise(resolve=>setTimeout(resolve,650));
await wd('POST','/refresh',{}); await new Promise(resolve=>setTimeout(resolve,200));
const reloadMiddle = await execute(`${root}return s.querySelector('#curation-step-count').innerText;`);
if (!reloadMiddle.startsWith('214 / 428')) throw new Error(`middle reload failed ${reloadMiddle}`);

const traversal = await executeAsync(`${root}var done=arguments[arguments.length-1];(async function(){var indices=rows.map(function(r,j){return r.stage===3?j:-1}).filter(function(j){return j>=0});var failures=[];var start=performance.now();for(var pass=0;pass<2;pass++){var order=pass===0?indices:indices.slice().reverse();for(var k=0;k<order.length;k++){var idx=order[k],row=rows[idx];jump23(idx);var expected=indices.indexOf(idx)+1;var source=native.querySelector('.source');var target=row.kind==='visual'?source.querySelector('.curation-visual-target'):source.querySelector('mark.target');var future=Array.from(source.querySelectorAll('[data-step-index].is-revealed')).some(function(el){return Number(el.dataset.stepIndex)>idx});if(!s.querySelector('#curation-step-count').innerText.startsWith(expected+' / 428')||s.querySelectorAll('.curation-authority-analysis dt').length!==4||!s.querySelector('.curation-answer-status')||!target||future)failures.push(row.sourceUnitId);if(k%25===0)await new Promise(function(r){setTimeout(r,0)});}}done({forward:indices.length,reverse:indices.length,failures:failures,ms:Math.round(performance.now()-start),errors:window.__browserErrors||[]});})().catch(function(e){done({fatal:String(e),stack:e.stack})});`);
if (traversal.fatal || traversal.failures.length || traversal.errors.length) throw new Error(`traversal failed ${JSON.stringify(traversal)}`);

await goto("rows.indexOf(r)===rows.findIndex(function(x){return x.stage===3})"); await screenshot('01-first-stage4-step');
await goto("r.t===1"); await screenshot('02-task-a-evidence');
await goto("r.t===2"); await screenshot('03-task-b-evidence');
await goto("r.t===3"); await screenshot('04-task-c-evidence');
await goto("r.t===4"); await screenshot('05-semantic-relationship');
await goto("r.t===5&&/update|confirm|change|最新|更新|確認|改/.test(r.typeLabel+' '+r.excerpt)"); await screenshot('06-update-or-confirmation');
await goto("r.t===6"); await screenshot('07-rejected-information');
await goto("r.kind==='visual'"); await screenshot('08-visual-unit');

await goto("r.sourceUnitId==='df-p6-check-which-delivery-company'");
await execute(`${root}setRoutePhase('');return {phase:routePhase(),page:native.querySelector('.paper-page')?.id};`); await screenshot('09-source-detour-origin');
const routeVisit = await executeAsync(`${root}var done=arguments[arguments.length-1];Promise.resolve(s.querySelector('#curation-next').onclick()).then(function(){setTimeout(function(){done({phase:routePhase(),source:s.querySelector('#curation-source').innerText,page:native.querySelector('.paper-page')?.id,title:s.querySelector('#curation-title').innerText})},950)});`);
if (routeVisit.phase !== 'visit' || routeVisit.page !== 'page-8') throw new Error(`route visit failed ${JSON.stringify(routeVisit)}`);
await screenshot('10-source-detour-destination');
const routeReturn = await executeAsync(`${root}var done=arguments[arguments.length-1];Promise.resolve(s.querySelector('#curation-next').onclick()).then(function(){setTimeout(function(){done({phase:routePhase(),page:native.querySelector('.paper-page')?.id,count:s.querySelector('#curation-step-count').innerText})},950)});`);
if (routeReturn.phase !== 'returned' || routeReturn.page !== 'page-6') throw new Error(`route return failed ${JSON.stringify(routeReturn)}`);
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
if (!restored.count.startsWith('428 / 428') || restored.next !== 'Stage 4 已完成 ✓' || !restored.disabled || !restored.stage5 || !restored.translation || !restored.spotlight || restored.errors.length) throw new Error(`reload failed ${JSON.stringify(restored)}`);

console.log(JSON.stringify({entry,keyboard,reloadFirst,reloadMiddle,traversal,preferences,finish,restored,screenshots:15},null,2));
