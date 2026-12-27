// Standalone Firefox WebDriver BiDi option for machines without Playwright Nightly.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve(process.env.SCREENSHOT_DIR || 'docs/paper3/screenshots/2014-b1-part2','firefox');
await mkdir(dir,{recursive:true});
const ws = new WebSocket(process.env.BIDI_URL || 'ws://127.0.0.1:9238/session');
await new Promise((resolve,reject)=>{ ws.onopen=resolve; ws.onerror=reject; });
let seq=0;
const requests=new Map();
ws.onmessage = event => {
  const {id,type,result,message}=JSON.parse(event.data);
  const request=requests.get(id);
  if (!request) return;
  requests.delete(id);
  if (type==='error') request.reject(Error(message)); else request.resolve(result);
};
function send(method,params={}) {
  return new Promise((resolve,reject)=>{
    requests.set(++seq,{resolve,reject});
    ws.send(JSON.stringify({id:seq,method,params}));
  });
}
await send('session.new',{capabilities:{alwaysMatch:{}}});
const {userContext}=await send('browser.createUserContext');
try {
  const {context}=await send('browsingContext.create',{type:'tab',userContext});
  const size=(width,height)=>send('browsingContext.setViewport',{context,viewport:{width,height},devicePixelRatio:1});
  await size(1920,1200);
  const url=process.env.PAGE_URL || 'http://127.0.0.1:8914/paper3/2014-b1/?curation=1';
  const navigate=()=>send('browsingContext.navigate',{context,url,wait:'complete'});
  const reload=()=>send('browsingContext.reload',{context,wait:'complete'});
  async function evaluate(expression) {
    const res=await send('script.evaluate',{target:{context},awaitPromise:true,expression});
    if (res.type==='exception') throw Error(res.exceptionDetails.text);
    return res.result.value;
  }
  const click=s=>evaluate('document.querySelector('+JSON.stringify(s)+').click()');
  const snap=async name=>{
    await evaluate('new Promise(r=>setTimeout(r,520))');
    const shot=await send('browsingContext.captureScreenshot',{context,origin:'viewport'});
    await writeFile(path.join(dir,name+'.png'),Buffer.from(shot.data,'base64'));
  };
  await navigate();
  await evaluate(`EDMUND_2014_B1_CURATION_DEBUG.reset();for(let i=0;i<74;i++) EDMUND_2014_B1_CURATION_DEBUG.next()`);
  await click('#curation-next');
  const expected=['B','B','AB','AB','C','C','C','','A','A','A','pending','pending','notes'];
  const screenshots={0:'01-first',1:'02-task-b',2:'03-multi-task',4:'04-task-c',7:'05-sheet',8:'06-task-a',11:'07-uncertain',13:'08-final'};
  async function inspect(i) {
    const data=JSON.parse(await evaluate(`JSON.stringify((()=>{
      const q=s=>document.querySelector(s),rect=s=>q(s).getBoundingClientRect();
      const el=q('.s2-focused'),r=el.getBoundingClientRect(),step=EDMUND_2014_B1_CATEGORIES.steps[${i}];
      const visible=el===q(step.selector)&&r.top>rect('.curation-stage').bottom&&r.bottom<innerHeight&&
        r.left>rect('.curation-dock').right&&r.right<rect('.curation-task-map').left;
      return [q('#curation-step-jump').value===step.id,visible,
        el.classList.contains('s2-notes-only')?'notes':Array.from(el.querySelectorAll('.curation-file-stamp'),x=>x.dataset.task).join(''),
        document.querySelectorAll('.curation-stage-item:disabled').length,
        document.querySelectorAll('audio,video,.curation-player,.model-essay').length,
        document.querySelectorAll('#page-3 textarea').length,
        EDMUND_2014_B1_CATEGORIES.steps.slice(${i+1}).filter(s=>s.field && (q(s.selector).matches('.s2-notes-only')||q(s.selector).querySelector('.curation-file-stamp'))).length];
    })())`));
    assert.deepEqual(data,[true,true,expected[i],0,0,6,0],'step '+(i+1)+': '+JSON.stringify(data));
  }
  for(let i=0;i<14;i++) {
    await inspect(i);
    if ([0,7,13].includes(i)) {await reload();await inspect(i);}
    if(i===2) await click('#curation-bookmark');
    if(i===8) {
      await click('#curation-spotlight');
      assert.equal(await evaluate("document.querySelectorAll('.curation-mask:not([hidden])').length"),4);
      await snap('spotlight');await click('#curation-spotlight');
    }
    if(screenshots[i] && i!==13) await snap(screenshots[i]);
    await click('#curation-next');
  }
  await reload();await inspect(13);
  assert.equal(await evaluate("document.querySelector('#curation-next').disabled"),false);
  await snap('08-final');
  for(let i=12;i>=0;i--){await click('#curation-prev');await inspect(i);}
  await evaluate("const m=document.querySelector('#curation-bookmark-jump');m.selectedIndex=1;m.dispatchEvent(new Event('change'))");
  await inspect(2);
  for(const t of ['A','B','C']) await click('fieldset input[value="'+t+'"]');
  expected[2]='C';
  await reload();await inspect(2);
  await click('[data-stage="instruction"]');
  assert.equal(await evaluate('EDMUND_2014_B1_CURATION_DEBUG.getState().completedIds.length'),74);
  await click('[data-stage="categorize"]');await inspect(2);
  await click('#s2-default');expected[2]='AB';
  await size(1405,865);
  await evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
  await inspect(2);await snap('reference-size');
  console.log('Firefox BiDi: PASS · 14 forward, 13 reverse, source targets, stamps, rewind, reload, bookmark, choices, both spotlight modes, return and completion.');
  await click('[data-stage="podcast"]');
  assert.equal(await evaluate("document.querySelectorAll('.s3-turn').length"),77);
  await snap('stage3-start');
  const pos=JSON.parse(await evaluate("JSON.stringify(document.querySelector('#s3-play').getBoundingClientRect())"));
  await send('input.performActions',{context,actions:[{type:'pointer',id:'mouse',actions:[
    {type:'pointerMove',x:Math.round(pos.x+pos.width/2),y:Math.round(pos.y+pos.height/2)},
    {type:'pointerDown',button:0},{type:'pointerUp',button:0}
  ]}]});
  await evaluate(`(async()=>{
    const a=document.querySelector('#b1-pet-club');
    await new Promise((ok,fail)=>{
      const limit=setTimeout(()=>fail(Error('No audio '+[a.networkState,a.error?.message,a.paused])),20000);
      a.addEventListener('playing',()=>{clearTimeout(limit);ok();},{once:true});
      if(!a.paused && a.readyState>=3){clearTimeout(limit);ok();}
    });
    a.playbackRate=8;
    for(let n=0;n<350;n++){
      if(a.paused && !document.querySelector('#curation-next').disabled) return;
      await new Promise(r=>setTimeout(r,100));
    }
    throw Error('No stop at definition');
  })()`);
  assert.equal(await evaluate("document.querySelector('[data-note=\"3-1\"]').value"),'wild animal kept as a pet (e.g. snake; not dog/cat)');
  assert.equal(await evaluate("document.querySelectorAll('.s3-turn.heard').length"),12);
  await snap('stage3-definition');
  await reload();
  assert.equal(await evaluate("document.querySelectorAll('.s3-turn.heard').length"),12);
  console.log('Firefox BiDi PASS · real B1 playback to 476.98s and reload.');
  await send('browsingContext.close',{context});
} finally {
  await send('browser.removeUserContext',{userContext});
  await send('session.end');ws.close();
}
