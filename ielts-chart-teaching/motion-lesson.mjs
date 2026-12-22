import {compose} from './motion-art.mjs?v=20';

const icons={
 left:'M14 5l-7 7 7 7',right:'M10 5l7 7-7 7',close:'M6 6l12 12M6 18L18 6',
 replay:'M4 4v6h6M4 10a8 8 0 1 1 2 8',full:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 play:'M7 4l12 8-12 8Z',pause:'M8 5v14M16 5v14',
 book:'M12 6C8 3 5 4 2 5v14c3-1 6-2 10 1 4-3 7-2 10-1V5c-3-1-6-2-10 1v14',
 layers:'M2 8l10-5 10 5-10 5ZM3 12l9 5 9-5M3 16l9 5 9-5'
};
const icon=name=>`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
const pad=n=>String(n).padStart(2,'0');
const markup=({number,steps,chapters,kind="Pie"})=>`
 <header><div class="ml-brand"><i></i><div>${kind==='Mixed'?'MIXED CHARTS':kind==='Table'?'TABLE':kind==='Map'?'MAP':kind==='Process'?'PROCESS DIAGRAM':kind==='Line'?'LINE GRAPH':kind.toUpperCase()+' CHART'} ${pad(number)} <span>／ 動態導學</span></div></div>
 <button data-do="return" hidden>${icon('left')}返回範文<span></span></button>
 <button data-do="analysis" aria-label="查看 Edmund Sir 完整分析">${icon('book')}<span>完整分析</span></button>
 <button data-do="classic" aria-label="切換到版本一">${icon('layers')}<span>版本一</span></button>
 <button data-do="expand" aria-pressed="false" aria-label="全螢幕">${icon('full')}</button>
 <button data-do="close" aria-label="關閉">${icon('close')}</button></header>
 <nav aria-label="選擇章節">${chapters.map(([step,name,zh],i)=>`<button data-step="${step}" aria-label="${name} · ${zh}"><small>${pad(i+1)}</small>${name}</button>`).join('')}</nav>
 <div class="ml-scroll">
  <div class="ml-topic">
   <label><select aria-label="選擇教學步驟">${steps.map(([name],i)=>`<option value="${i}">${pad(i+1)} / ${steps.length}　${name}</option>`).join('')}</select></label>
   <h2 aria-live="polite"></h2>
  </div>
  <div class="ml-stage"></div>
  <p class="ml-note"></p>
 </div>
 <footer>
  <div class="ml-progress"><i></i></div>
  <div class="ml-transport">
   <button data-do="auto" aria-pressed="false" title="自動播放">連播</button>
   <button data-do="play"></button>
   <button data-do="replay" aria-label="重播動畫" title="重播動畫">${icon('replay')}</button>
   <select class="ml-speed" aria-label="動畫速度">${[.5,.75,1,1.25,1.5,2].map(n=>`<option value="${n}" ${n===1?'selected':''}>${n}×</option>`).join('')}</select>
  </div>
  <div class="ml-index"><div></div><span></span></div>
  <div class="ml-move"><button data-do="prev">${icon('left')}上一步</button><button data-do="next"></button></div>
 </footer>
 <dialog class="ml-notes" aria-label="Edmund Sir 完整分析">
  <header><strong>Edmund Sir　完整分析</strong><button data-do="dismiss" aria-label="關閉完整分析">${icon('close')}</button></header>
  <div></div>
 </dialog>`;

export function openMotion(panels,onClassic,lesson){
 const {chapters,scenes,startOf,analysis,number,artwork}=lesson;
 const dialog=document.createElement('dialog');
 dialog.id='motion-five';
 dialog.setAttribute('aria-label','Edmund Sir 動態導學 · '+(lesson.kind==='Mixed'?'Mixed Charts ':lesson.kind==='Table'?'Table ':lesson.kind==='Map'?'Map ':lesson.kind==='Process'?'Process Diagram ':lesson.kind==='Line'?'Line Graph ':(lesson.kind||'Pie')+' Chart ')+pad(number));
 dialog.innerHTML=markup(lesson);
 if(['Bar','Line','Process','Map','Table','Mixed'].includes(lesson.kind)){
  dialog.dataset[lesson.kind.toLowerCase()]=number;
  dialog.querySelector('.ml-move').prepend(dialog.querySelector('[data-do=return]'));
 }
 else dialog.dataset.pie=number;
 if(!onClassic)dialog.querySelector('[data-do="classic"]').remove();
 document.body.append(dialog);
 const $=selector=>dialog.querySelector(selector);
 const button=action=>$('[data-do="'+action+'"]');
 const select=$('.ml-topic select'),stage=$('.ml-stage'),notes=$('.ml-notes');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const speed=$('.ml-speed'), play=button('play'),auto=button('auto');
 const end=scenes.length-1,nextButton=button('next');
 // Use the scene clock for both pointer and keyboard navigation. The
 // reading hold after playback is optional, even in continuous mode.
 function syncNext(){
  nextButton.disabled=elapsed<timeline.duration;
  nextButton.title=nextButton.disabled?(playing?'動畫播放完畢後可前進':'請先繼續播放動畫'):'';
 }
 let resumeAfterNotes=false,stepBy;
 let position=0,origin=null,timeline,frame,elapsed=0,last=0,hold=0,playing=false,continuous=false;
 const cleanup=new AbortController();
 const listen=(el,type,fn)=>el.addEventListener(type,fn,{signal:cleanup.signal});
 function controls(){
  syncNext();
  const state=playing?'暫停':elapsed<timeline.duration?'繼續播放':continuous?'繼續連播':'播放動畫';
  play.setAttribute('aria-label',state);
  play.title=state;
  play.innerHTML=icon(playing?'pause':'play');
  play.disabled=reduce.matches&&!continuous;
  auto.setAttribute('aria-pressed',continuous);
 }
 function pause(){
  cancelAnimationFrame(frame);
  playing=false;
  controls();
 }
 function tick(now){
  if(!playing)return;
  const moving=elapsed<timeline.duration;
  elapsed+=Math.max(0,now-last)*Number(speed.value);
  last=now;
  if(moving)timeline.seek(Math.min(elapsed,timeline.duration));
  if(elapsed>=timeline.duration){
   if(moving)syncNext();
   if(!continuous||position===end){
    if(position===end)continuous=false;
    pause();return;
   }
   if(elapsed>=timeline.duration+hold){
    // Keep a prediction stop even during continuous playback and reduced motion.
    if(scenes[position].predict){continuous=false;pause();return;}
    go(position+1);return;
   }
  }
  frame=requestAnimationFrame(tick);
 }
 function run(){
  cancelAnimationFrame(frame);
  playing=true;
  last=performance.now();
  controls();
  frame=requestAnimationFrame(tick);
 }
 function show(next,replay=false,cross=false){
  const from=scenes[position].chapter;
  if(next<0||next>end)return;
  const backwards=next<position;
  position=next;
  cancelAnimationFrame(frame);
  timeline?.stop();
  const scene=scenes[next];
  elapsed=0;
  $('.ml-scroll').scrollTop=0;
  select.value=scene.step;
  for(const b of dialog.querySelectorAll('nav button')){
   b.setAttribute('aria-current',Number(b.dataset.step)===chapters[scene.chapter][0]?'step':'false');
  }
  const heading=$('h2');
  const [title,mode]=scene.title.split(/(?=（[靜動]態分析）$)/);
  heading.textContent=title;
  if(mode){
   const label=document.createElement('span');
   label.className=mode.includes('靜')?'ml-static':'ml-dynamic';
   label.textContent=mode;
   heading.append(label);
  }
  $('.ml-note').textContent=scene.note;
  button('return').hidden=origin===null;
  $('.ml-brand').hidden=origin!==null&&!dialog.dataset.bar&&!dialog.dataset.line&&!dialog.dataset.process&&!dialog.dataset.map&&!dialog.dataset.table&&!dialog.dataset.mixed;
  if(origin)button('return').querySelector('span').textContent=' · '+origin.section;
  button('prev').disabled=next===0;
  button('next').innerHTML=next===end?'完成 ✓':'下一步 '+icon('right');
  $('.ml-index div').innerHTML=Array.from({length:scene.count},(_,i)=>
    `<button data-scene="${startOf(scene.step)+i}" aria-current="${i===scene.part}" aria-label="第 ${i+1} 幕"></button>`).join('');
  $('.ml-index span').textContent=`${scene.part+1} / ${scene.count}　·　${pad(position+1)} / ${scenes.length}`;
  $('.ml-progress i').style.width=(100*(next+1)/scenes.length)+'%';
  timeline=(lesson.compose||compose)(stage,scene,panels,reduce.matches,replay,backwards,artwork);
  const readMark=timeline.stepBy;
  const translationLength=Array.from(stage.querySelectorAll('.ml-zh')).reduce((n,node)=>n+node.textContent.length,0);
  // The accessible table duplicates the whole chart. Exclude that transcript
  // and all earlier readings from the end-of-scene reading hold.
  const reading=['table','mixed'].includes(scene.graphic.type)?scene.graphic.beats.at(-1)?.title||'':['process','map'].includes(scene.graphic.type)?scene.graphic.beats.at(-1)?.en||'':scene.graphic.type==='trace'?scene.graphic.beats.at(-1)?.formula||'':stage.innerText;
  hold=Math.max(4000,scene.note.length*135+translationLength*130+reading.split(/\s+/).length*310);
  // Still prompts have no timeline to drive a fade. Show their full
  // instruction immediately. A short drawing must also finish its caption.
  const artworkDuration=timeline.duration;
  if(!reduce.matches&&artworkDuration>0){
   const guided=scene.graphic.scan||scene.graphic.beats;
   const waitForEvidence=['trace','proof','reveal'].includes(scene.graphic.phase)&&['process','map','table','mixed'].includes(scene.graphic.type);
   const duration=guided?250:480;
   const delay=guided&&!waitForEvidence?0:Math.max(0,artworkDuration-450);
   const hint=$('.ml-note').animate([{opacity:0},{opacity:1}],{duration,delay,fill:'both'});
   hint.pause();hint.currentTime=0;
   const base=timeline;
   timeline={duration:Math.max(artworkDuration,delay+duration),seek(t){base.seek(Math.min(t,artworkDuration));hint.currentTime=t;},stop(){hint.cancel();base.stop();}};
  }
  if(cross&&from!==scene.chapter&&lesson.chapterIntro&&!reduce.matches)
   timeline=lesson.chapterIntro(dialog,timeline,from,scene.chapter,chapters,lesson.goals);
  // Mark navigation stops 1 ms before the next reading. At the last
  // mark settle the entire scene, including any remaining caption fade.
  stepBy=readMark&&((delta)=>{
   const t=readMark(delta);
   return t>=artworkDuration-1?timeline.duration:(timeline.lead||0)+t;
  });
  if(timeline.duration||continuous)run();else pause();
 }
 // A detour can span several graphics. Keep the bookmark until the reader returns.
 function go(next){
  if(origin?.position===next)return returnToEssay();
  show(next,false,Math.abs(next-position)===1);
 }
 function returnToEssay(){
  const saved=origin;
  origin=null;
  continuous=false;
  show(saved.position);
  const passage=stage.querySelectorAll('[data-evidence]')[saved.index];
  passage.classList.add('ml-returned');
  passage.focus({preventScroll:true});
  stage.scrollTop=saved.scroll;
  $('.ml-scroll').scrollTop=saved.outer;
  const rect=passage.getBoundingClientRect(),viewport=stage.getBoundingClientRect();
  if(rect.bottom<=Math.max(viewport.top,dialog.querySelector('nav').getBoundingClientRect().bottom)||rect.top>=Math.min(viewport.bottom,dialog.querySelector('footer').getBoundingClientRect().top))passage.scrollIntoView({block:'center'});
 }
 function showNotes(source=false){
  resumeAfterNotes=playing;
  pause();
  const {pages,name}=scenes[position];
  const body=$('.ml-notes div');
  body.replaceChildren();
  notes.classList.toggle('lg-source',source);
  const process=source&&lesson.kind==='Process';
  notes.querySelector('strong').textContent=process?'原題圖 · 目前標記':source?'原題圖':'Edmund Sir　完整分析';
  notes.setAttribute('aria-label',source?'放大原題圖':'Edmund Sir 完整分析');
  button('dismiss').setAttribute('aria-label',source?'關閉原題圖':'關閉完整分析');
  if(process){
   const sheet=stage.querySelector('.pc-sheet');
   if(!sheet){body.textContent='原圖未能載入。請檢查連線後重試。';notes.showModal();return}
   const copy=sheet.cloneNode(true),zoom=document.createElement('button'),windowBox=document.createElement('div');
   windowBox.className='pc-pan';windowBox.tabIndex=0;
   windowBox.setAttribute('aria-label','可捲動檢視原圖');
   zoom.textContent='放大 2 倍';
   zoom.setAttribute('aria-pressed','false');
   zoom.onclick=()=>{
    const big=windowBox.classList.toggle('pc-zoom');
    zoom.textContent=big?'顯示全圖':'放大 2 倍';
    zoom.setAttribute('aria-pressed',String(big));
    const focus=copy.querySelector('svg:last-child .pc-step[opacity="1"] rect:last-of-type,svg:last-child>circle:last-child');
    if(big&&focus){
     const rect=focus.getBoundingClientRect(),box=copy.getBoundingClientRect();
     windowBox.scrollTo(rect.x-box.x+(rect.width-windowBox.clientWidth)/2,rect.y-box.y+(rect.height-windowBox.clientHeight)/2);
    }
   };
   windowBox.append(copy);body.append(zoom,windowBox);
   notes.showModal();notes.scrollTop=0;
   return;
  }
  if(source){
   const img=document.createElement('img');
   img.src=lesson.reference;
   img.alt=(lesson.kind==='Mixed'?'Mixed Charts ':lesson.kind==='Table'?'Table ':lesson.kind==='Map'?'Map ':lesson.kind==='Process'?'Process Diagram ':'Line Graph ')+number+' 原題圖';
   img.onerror=()=>{if(body.contains(img))body.replaceChildren('原圖未能載入。請檢查連線後重試。')};
   body.append(img);
   notes.showModal();notes.scrollTop=0;
   return;
  }
  const title=document.createElement('h3');
  title.textContent=name;
  body.append(title);
  for(const page of pages){
   const p=document.createElement('p');
   if(lesson.paired){
    if(lesson.sources)p.dataset.sourcePage=lesson.sources[page];
    else p.dataset.sourcePage=page+8;
    const lines=analysis[page].split('\n');
    lines.forEach((text,i)=>{
     const match=lesson.paired.find(([english])=>english===text);
     if(i)p.append('\n');
     if(!match){p.append(text);return;}
     const quote=document.createElement('span'),translation=document.createElement('span');
     quote.lang='en';
     quote.textContent=text;
     translation.lang='zh-Hant';
     translation.className='ml-zh';
     translation.textContent=match[1];
     p.append(quote,translation);
    });
   }else{
    p.textContent=analysis[page].replace(/ (所以我寫|我用|我先寫|然後我|這一句|因為|題目說|葉門：|意大利：|[123]\. )/g,'\n$1');
   }
   body.append(p);
  }
  notes.showModal();notes.scrollTop=0;
 }
 notes.onclose=()=>{
  if(!notes.open&&dialog.dataset.process)notes.querySelector("div").replaceChildren();
  if(resumeAfterNotes&&dialog.open&&!document.hidden)run();
 };
 select.onchange=()=>go(startOf(Number(select.value)));
 dialog.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.step!==undefined)return go(startOf(Number(d.step)));
  if(d.scene!==undefined)return go(Number(d.scene));
  if(d.evidence){
   const [step,part]=d.evidence.split(',').map(Number);
   continuous=false;
   const section=b.closest('section').querySelector('small').textContent;
   origin={position,section,index:[...stage.querySelectorAll('[data-evidence]')].indexOf(b),scroll:stage.scrollTop,outer:$('.ml-scroll').scrollTop};
   show(startOf(step)+part);button('return').focus({preventScroll:true});return;
  }
  switch(d.do){
   case 'skip':
    elapsed=timeline.lead;timeline.seek(elapsed);run();break;
   case 'return':returnToEssay();break;
   case 'prev':go(position-1);break;
   case 'next':if(nextButton.disabled)return;if(position===end)dialog.close();else go(position+1);break;
   case 'replay':show(position,true);break;
   case 'play':
    if(playing)pause();
    else if(elapsed>=timeline.duration&&!continuous)show(position,true);
    else run();
    break;
   case 'auto':
    continuous=!continuous;
    if(continuous&&position===end)go(0);
    else if(continuous){elapsed=Math.min(elapsed,timeline.duration);run();}
    else if(elapsed>=timeline.duration)pause();
    else controls();
    break;
   case 'source':showNotes(true);break;
   case 'earlier':case 'later':
    if(stepBy){
     continuous=false;pause();
     elapsed=stepBy(d.do==='later'?1:-1);
     if(!reduce.matches)timeline.seek(elapsed);
     controls();
    }
    break;
   case 'analysis':showNotes();break;
   case 'dismiss':notes.close();break;
   case 'classic':dialog.close('classic');break;
   case 'expand':b.setAttribute('aria-pressed',dialog.classList.toggle('ml-full'));break;
   case 'close':dialog.close();break;
  }
 };
 dialog.onkeydown=e=>{
  if(e.defaultPrevented||notes.open||e.target.matches('select,textarea,input')||e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   if(e.key==='ArrowRight'&&(nextButton.disabled||e.repeat))return;
   go(position+(e.key==='ArrowRight'?1:-1));
  }
 };
 listen(reduce,'change',()=>{show(position,true);if(notes.open)pause();});
 listen(document,'visibilitychange',()=>{if(document.hidden)pause();});
 dialog.onclose=()=>{
  cleanup.abort();cancelAnimationFrame(frame);timeline?.stop();dialog.remove();
  if(dialog.returnValue==='classic')onClassic?.();
  else document.querySelector('#motion-launch')?.focus({preventScroll:true});
 };
 dialog.showModal();
 show(0);
}
