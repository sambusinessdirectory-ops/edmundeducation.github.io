import {revision} from './revision.mjs?v=1';
import {prepare,blocks,expand,label} from './course.mjs?v=1';
import {e,pad,icon,brand,tag,contents,paragraph,paper} from './view.mjs?v=3';
import {playScene} from './motion.mjs?v=4';
import {fieldScenes,fieldContent} from './field.mjs?v=3';
import {studyAt,studyContent} from './study.mjs?v=1';
import {issueMark,protect} from '../ielts-chart-teaching/motion-watermark.mjs?v=3';

import {sectionLessons,cite,bookPages,sourceContent} from './library.mjs?v=1';
import {activity,stepContent} from './studio.mjs?v=1';
import {revisions} from './sections.mjs?v=1';

const cache=new Map();
async function loadCourse(revision){
  if(!revision)throw Error('Unknown course');
  if(cache.has(revision))return cache.get(revision);
  const response=await fetch('https://edmund-dse-reading-motion.edmundeducation.workers.dev/v1/'+revision+'.json',
    {credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Lesson data unavailable');
  const body=await response.arrayBuffer();
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',body));
  if([...digest].map(v=>v.toString(16).padStart(2,'0')).join('')!==revision)throw Error('Lesson data changed');
  const course=JSON.parse(new TextDecoder().decode(body));
  cache.set(revision,course);return course;
}
function style(root,url){
  return new Promise((resolve,reject)=>{
    const link=document.createElement('link');
    link.onload=resolve;link.onerror=()=>reject(Error('Missing lesson styles'));
    link.rel='stylesheet';link.href=new URL(url,import.meta.url).href;root.append(link);
  });
}
const actions={field:'互動推理',learn:'逐題圖解',guide:'逐句細讀',paper:'原題對照',source:'原書精讀'};
const control=(key,description,content)=>`<button type="button" data-action="${key}" aria-label="${description}" title="${description}">${content}</button>`;
const toolbar=(number,whole,name)=>`<header><div class="brand">${brand}<span>DSE<span class="wide"> READING</span></span><b>${e(name)}</b>
  ${whole?control('questions','選擇題目','<span class="qid"></span><span class="pick-label">選題</span>'+icon('down')):`<span class="qid">Q${number}</span>`}</div>
  <div class="actions">${control('zh','顯示或隱藏中文翻譯','譯')}${control('expand','切換全屏',icon('expand'))}${control('close','返回閱讀',icon('close'))}</div></header>
  <nav aria-label="研讀模式">${Object.entries(actions).map(([k,v],i)=>control(k,v,`<small>0${i+1}</small>${v}`)).join('')}</nav>
  <main tabindex="-1"></main>
  <footer><div class="rail"><div></div></div>
    <div class="transport">${control('auto','連續播放','連播')}${control('pause','暫停',icon('pause'))}${control('replay','重播本步',icon('replay'))}
      <label><select aria-label="播放速度">${[.5,.75,1,1.25,1.5,2].map(n=>`<option value="${n}" ${n===1?'selected':''}>${n}×</option>`).join('')}</select></label></div>
    <div class="ml-index">${control('route','選擇步驟',icon('menu')+'<span></span>')}${control('more','向下閱讀',icon('down'))}</div>
    <div class="advance">${control('back','返回上一檢視',icon('back')+'返回圖解')}${control('prev','上一步',icon('prev')+'<b>上一步</b>')}${control('next','下一步','<div class="remaining"></div><b>下一步</b>'+icon('next'))}</div>
  </footer><div class="course-status" role="status" hidden></div>`;

export async function openReading({article,analysis,number,userId,answers,ticket,active,onClose,whole=false}){
  const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
  host.dataset.readingMotion='';
  document.body.append(host);
  try{
    const pilot=article.id==='dse-2025-b1';
    const name=article.year+' '+article.section;
    const issue=pilot?revision:revisions[article.id];
    const [course]=await Promise.all([loadCourse(issue),style(root,'./player.css?v=2'),style(root,'./field.css?v=2'),style(root,'./studio.css?v=1'),style(root,'../ielts-chart-teaching/motion-watermark.css?v=2')]);
    if(!active()){host.remove();return null}
    const numbers=whole?article.questions.map(q=>q.number):[number];
    let offset=0,fieldTotal=0;
    const prepareNumber=pilot?n=>prepare({article,analysis,course,number:n}):sectionLessons({article,analysis,course});
    const lessons=numbers.map(n=>{
      const lesson={...prepareNumber(n),answers,offset};
      offset+=lesson.scenes.length;
      if(pilot)lesson.field=fieldScenes(lesson);
      lesson.fieldOffset=fieldTotal;
      fieldTotal+=lesson.field.length;
      return lesson;
    });
    // Keep a separate, verified playback code for each visited question in this opening.
    const marks=new Map();
    async function getMark(n){
      if(!marks.has(n))marks.set(n,await issueMark(()=>ticket(n),String(article.year).slice(-2)+article.section+'-Q'+n));
      return marks.get(n);
    }
    const mark={...await getMark(numbers[0])};
    if(!active()){host.remove();return null}
    const dialog=document.createElement('dialog');
    dialog.className='reader';
    dialog.setAttribute('aria-label',name+(whole?' · 完整動態精讀':' · 第 '+number+' 題動態精讀'));
    dialog.innerHTML=toolbar(number,whole,name);root.append(dialog);
    return mount(dialog,lessons,userId,mark,onClose,{whole,getMark,active,total:offset,fieldTotal,issue,knownMark:n=>marks.get(n)});
  }catch(error){host.remove();throw error}
}
function mount(d,lessons,userId,mark,onClose,{whole,getMark,active,total,fieldTotal,issue,knownMark}){
  const root=d.getRootNode(),$=sel=>d.querySelector(sel),btn=a=>$(`[data-action="${a}"]`);
  let chapter=0,ctx=lessons[0],switching=false,statusTimer;
  const {guide,analysis,article}=ctx;
  const key='edmund-reading-motion:'+userId+':'+(whole?'all':ctx.q.number)+':'+issue;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const main=$('main'),index=$('.ml-index span'),next=btn('next'),prev=btn('prev');
  let current={route:'field',pos:0},history=[],selected=null,walk='field';
  let speed=1,animation=null,ready=false,auto=false,paused=false,timer,closed=false,resume=0;
  const original=bookPages(analysis,lessons,whole);
  const location=p=>ctx.series?cite(article,p):label(p);
  const lists={guide,source:original};
  const isWalk=route=>route==='learn'||route==='field';
  const steps=(lesson,route=walk)=>route==='field'?lesson.field:lesson.scenes;
  const list=()=>isWalk(current.route)?steps(ctx,current.route):lists[current.route]||[];
  const scene=()=>list()[current.pos];
  const boundary=step=>isWalk(current.route)&&!list()[current.pos+step]&&!!lessons[chapter+step];
  const atEnd=()=>current.pos===list().length-1&&!boundary(1);
  const chapterAt=pos=>lessons.findLastIndex(l=>l.offset<=pos);
  try{resume=Number(localStorage.getItem(key))||0}catch{}
  if(!Number.isInteger(resume)||resume<0||resume>=total)resume=0;
  let fieldResume=0;
  try{fieldResume=Number(localStorage.getItem(key+':field1'))}catch{}
  if(!Number.isInteger(fieldResume)||fieldResume<0||fieldResume>=fieldTotal)fieldResume=0;
  function stop(){
    clearTimeout(timer);animation?.stop();animation=null;
    paused=false;ready=false;
  }
  function setAuto(value){
    auto=value;
    btn('auto').setAttribute('aria-pressed',String(auto));
    if(!auto)clearTimeout(timer);
    else if(ready)schedule();
    if(scene())reflect();
  }
  const needsPick=()=>['field','quiz','seek'].includes(scene()?.mode)&&current.pick==null;
  const hasMore=()=>main.scrollTop+main.clientHeight+3<main.scrollHeight;
  const indicateScroll=()=>{btn('more').hidden=!hasMore()};
  const resize=new ResizeObserver(indicateScroll);
  resize.observe(main);
  main.addEventListener('scroll',indicateScroll,{passive:true});
  main.addEventListener('load',indicateScroll,true);
  function readMore(){
    main.scrollBy({top:Math.max(50,main.clientHeight-44),behavior:reduced.matches?'instant':'smooth'});
    schedule();
  }
  function schedule(){
    clearTimeout(timer);
    if(!auto||paused||!ready||selected||switching||!scene())return;
    const ms=Math.max(needsPick()?5400:3100,Math.min(14000,(main.innerText.length*76)+1200));
    timer=setTimeout(()=>{
      if(!ready||paused||!auto||selected)return;
      if(hasMore()){readMore();return}
      if(needsPick()){choose(-1);return}
      if(atEnd()){setAuto(false);return}
      move(1,true);
    },ms/speed);
  }
  function reflect(){
    next.disabled=!ready||(!needsPick()&&atEnd());
    const txt=needsPick()?(current.route==='field'?'看示範':'看解答'):atEnd()?'已完成':boundary(1)?'下一題':'下一步';
    next.querySelector('b').textContent=txt;
    next.setAttribute('aria-label',txt);
    btn('pause').innerHTML=icon(paused||ready&&!auto?'play':'pause');
    btn('pause').setAttribute('aria-label',paused?'繼續':ready&&!auto?'重播本步':'暫停');
    btn('pause').title=btn('pause').getAttribute('aria-label');
    d.dataset.running=String(!ready);
    d.dataset.paused=String(paused);
  }
  function choose(value){
    if(!needsPick()||!ready)return;
    if(current.route==='field'){
      // Optional predictions. Nothing here touches the practice form or its answers.
      const selected=current.prediction??=[];
      if(value>=0){
        const found=selected.indexOf(value);
        if(found<0){
          // The two perspective phrases belong to separate sentences.
          if(!ctx.series&&ctx.q.number===41){
            const previous=selected.findIndex(v=>Math.floor(v/2)===Math.floor(value/2));
            if(previous>=0)selected.splice(previous,1);
          }
          selected.push(value);
        }else selected.splice(found,1);
        if(selected.length<scene().count){
          showPrediction();schedule();return;
        }
      }
      current.pick=value<0?[-1]:selected.slice();
      render(false,false,true);return;
    }
    current.pick=value;
    render(false,true);
  }
  function showPrediction(){
    const selected=current.prediction||[],counter=main.querySelector('.counter');
    if(!counter)return;
    counter.textContent=selected.length+' / '+scene().count;
    for(const b of main.querySelectorAll('[data-field]')){
      const rank=selected.indexOf(+b.dataset.field);
      b.setAttribute('aria-pressed',String(rank>=0));
      const order=b.querySelector('.order');
      if(order)order.textContent=rank>=0?rank+1:'?';
    }
  }
  function setPosition(){
    const {route,pos}=current;
    const n=list().length;
    if(isWalk(route))walk=route;
    const nav=route==='paragraph'?'guide':route;
    d.dataset.route=route;
    if(whole){
      $('.qid').textContent='Q'+ctx.q.number;
      btn('questions').setAttribute('aria-label','第 '+ctx.q.number+' 題，選擇題目');
    }
    d.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action===nav)));
    const back=history.at(-1);
    btn('back').hidden=!back;
    if(back){
      const name=back.route==='field'?'返回推理':back.route==='learn'?'返回圖解':back.route==='guide'?'返回逐句':'返回';
      btn('back').innerHTML=icon('back')+name;btn('back').setAttribute('aria-label',name);
    }
    const posText=isWalk(route)?pad(pos+1):route==='guide'?'L'+pad(pos+1):route==='source'?'P'+scene().page+'.'+scene().unit:route==='paper'?'Q'+ctx.q.number:'¶'+current.p;
    const progress=route==='field'?ctx.fieldOffset+pos:route==='learn'?ctx.offset+pos:pos;
    index.textContent=whole&&route==='field'?pad(progress+1)+' / '+pad(fieldTotal):posText+(route==='source'?'':n?' / '+pad(n):'');
    $('.rail div').style.width=(n?100*(progress+1)/(route==='field'?fieldTotal:route==='learn'?total:n):100)+'%';
    $('.transport').hidden=!n;
    next.hidden=prev.hidden=!n;
    btn('route').disabled=!n;
    prev.disabled=pos===0&&!boundary(-1);
    const previous=boundary(-1)?'上一題':'上一步';
    prev.querySelector('b').textContent=previous;
    prev.setAttribute('aria-label',previous);
    if(route==='learn'&&progress>0){
      resume=progress;
      try{localStorage.setItem(key,String(progress))}catch{}
    }
    if(route==='field'&&progress>0){
      fieldResume=progress;
      try{localStorage.setItem(key+':field1',String(progress))}catch{}
    }
  }
  function render(replay=false,instant=false,reveal=false){
    const startY=reveal?main.scrollTop:0;
    const positions=new Map();
    if(reveal)for(const node of main.querySelectorAll('.event')){
      positions.set(node.dataset.field,node.getBoundingClientRect());
    }
    const old=main.querySelector('.en');
    const rect=old?.getBoundingClientRect();
    const last=!replay&&old?{text:old.textContent,x:rect.x,y:rect.y}:null;
    const oldChapter=main.dataset.section;
    stop();
    btn('more').hidden=true;
    setPosition();
    main.scrollTop=0;
    const s=scene();
    if(!s){
      d.dataset.running='false';main.dataset.scene=current.route;
      main.innerHTML=current.route==='paper'?paper(ctx):paragraph(ctx,current.p,current.terms);
      if(current.route==='paragraph'){
        const focus=main.querySelector('mark');
        if(focus)focus.scrollIntoView({block:'center',behavior:'instant'});
      }
      main.focus({preventScroll:true});indicateScroll();return;
    }
    const {mode,title}=s;
    const note=mode==='seek'?s.note.split('~')[Math.max(0,current.pick||0)]:s.note;
    const name=mode==='source'?`第 ${s.unit} / ${s.count} 節`:s.section||location(s.p);
    main.dataset.section=name;
    main.dataset.scene=mode;
    const page=mode==='source'?control('route','選擇原書頁面','選頁 '+icon('down')):
      control('ref','讀本步原書解說',icon('book')+' p. '+e(s.page));
    const field=mode==='field';
    const saved=field?lessons.findLast(l=>l.fieldOffset<=fieldResume):lessons[chapterAt(resume)];
    const savedLabel=(whole?'Q'+saved.q.number+' · ':'')+pad((field?fieldResume-saved.fieldOffset:resume-saved.offset)+1);
    const remind=(field?fieldResume:resume)&&chapter===0&&current.pos===0&&isWalk(current.route)?control('resume','上次進度 '+savedLabel,'上次 · '+savedLabel+' ↗'):'';
    const type=note&&note.length>60?'long-note':'';
    const section=field?e(name)+(list().length>1?' · '+(current.pos+1)+' / '+list().length:''): (['result','skill'].includes(mode)?'':e(name)+' <i></i> ')+(tag[mode]||({spot:'原文取證',bridge:'由證據到答案',summary:'核對答案'})[mode]||'圖解');
    const study=current.route==='learn';
    const refs=field?control('detail','查看相關分析','詳解 '+icon('next'))+control('evidence','閱讀相關原文',location(s.p)):
      study?control('practice','試做相關的互動推理',icon('play')+'試一試'):'';
    const body=mode==='source'?sourceContent(ctx,s):
      ctx.series?(field?activity(ctx,s,current.pick):stepContent(ctx,s)):
      field?fieldContent(ctx,s,current.pick):(study?studyContent:contents)(ctx,s,current.pos,current.pick);
    main.innerHTML=`<article class="stage ${type}"><div class="heading"><div class="meta">
      <button type="button" class="chapter" data-action="route">${section} ${icon('down')}</button>${refs}${page}${remind}</div>
      <h2 aria-live="polite">${e(title)}</h2></div>
      <div class="center">${body}</div>
      <div class="hint" role="status" ${needsPick()||!note?'hidden':''}>${icon('pin')}<div>${e(note)}</div></div></article>`;
    if(!article.dseTranslation&&s.en&&main.querySelector('.quote')){
      main.querySelector('.quote').insertAdjacentHTML('beforeend','<small>翻譯暫未載入，請重新開啟試卷再試。</small>');
    }
    main.scrollTop=startY;
    // A prediction near the bottom of a small screen can put the source out
    // of view. Start the demonstration on the evidence, then reveal the note.
    if(field&&reveal&&!reduced.matches&&main.scrollHeight>main.clientHeight+3){
      const paper=main.querySelector('.canvas').getBoundingClientRect();
      main.scrollTop=Math.max(0,Math.min(startY,main.scrollTop+paper.top-main.getBoundingClientRect().top-8));
    }
    if(root.activeElement===next||root.activeElement===prev&&prev.disabled||!root.activeElement)main.focus({preventScroll:true});
    reflect();
    const choices=needsPick()?main.querySelectorAll('[data-option],[data-field]:enabled'):main.querySelectorAll('.review-proof');
    choices.forEach(b=>b.disabled=true);
    if(field&&!needsPick()){
      main.querySelectorAll('.ending').forEach(b=>b.setAttribute('aria-hidden','true'));
    }
    if(field&&needsPick())showPrediction();
    animation=playScene(d,{speed,reduced:reduced.matches||instant,prior:last,section:oldChapter!==name,positions,reveal,done(){
      if(closed)return;
      ready=true;paused=false;
      choices.forEach(b=>b.disabled=false);
      if(reveal&&hasMore()){
        main.scrollTo({top:main.scrollHeight,behavior:reduced.matches?'instant':'smooth'});
      }
      reflect();indicateScroll();schedule();
    }});
  }
  // A question change keeps the same dialog, playback settings and automation.
  // Leave the current frame in place until the next question has its own mark.
  async function enterQuestion(i,pos=0,route=walk,readingBook=false){
    if(switching||!lessons[i]||!(readingBook?original:steps(lessons[i],route))[pos])return;
    const notice=$('.course-status');
    clearTimeout(timer);clearTimeout(statusTimer);
    switching=true;
    d.setAttribute('aria-busy','true');
    const frozen=[btn('questions'),$('nav'),main,$('footer')].filter(Boolean);
    frozen.forEach(node=>node.inert=true);
    notice.textContent='正在載入第 '+lessons[i].q.number+' 題…';
    notice.hidden=false;
    let nextMark;
    try{
      nextMark=await getMark(lessons[i].q.number);
    }catch{
      if(!closed&&active()){
        setAuto(false);
        notice.textContent='暫未能載入第 '+lessons[i].q.number+' 題。請檢查連線，再試一次。';
        statusTimer=setTimeout(()=>notice.hidden=true,5200);
      }
      return;
    }finally{
      switching=false;
      d.removeAttribute('aria-busy');
      frozen.forEach(node=>node.inert=false);
    }
    if(closed||!d.open||!active())return;
    notice.hidden=true;
    Object.assign(mark,nextMark);
    chapter=i;ctx=lessons[i];
    current={route,pos};
    if(!readingBook)history=[];
    main.dataset.section='';
    render();main.focus({preventScroll:true});
  }
  function move(step,continuous=false){
    if(!scene()||selected||switching)return;
    if(step>0&&(!ready||paused))return;
    if(step>0&&needsPick()){choose(-1);return}
    if(!continuous&&paused)setAuto(false);
    if(boundary(step)){
      const i=chapter+step;
      return enterQuestion(i,step>0?0:steps(lessons[i]).length-1);
    }
    if(!list()[current.pos+step])return;
    if(current.route==='source'&&whole){
      const destination=original[current.pos+step];
      if(destination.number&&destination.number!==ctx.q.number)return crossBook(destination.number,current.pos+step);
    }
    current={route:current.route,pos:current.pos+step};render();
  }
  async function crossBook(n,pos){
    const i=lessons.findIndex(l=>l.q.number===n);
    if(i>=0)await enterQuestion(i,pos,'source',true);
  }
  function go(route,pos=0,opts={}){
    setAuto(false);
    if(current.route!==route){
      const found=history.findLastIndex(item=>item.route===route);
      if(found>=0)history=history.slice(0,found);
      else history.push({...current,y:main.scrollTop,chapter});
    }
    current={route,pos,...opts};render();
  }
  function back(){
    if(!history.length)return;
    setAuto(false);
    current=history.pop();
    if(current.chapter!==chapter){
      chapter=current.chapter;ctx=lessons[chapter];
      Object.assign(mark,knownMark(ctx.q.number));
    }
    render(false,true);
    main.scrollTop=current.y||0;
  }
  function listSteps(questions=false){
    if((!scene()&&!questions)||selected||switching)return;
    const wasRunning=animation&&!ready&&!paused;
    if(wasRunning)animation.pause();
    clearTimeout(timer);
    selected=document.createElement('div');selected.className='chooser';
    const allFields=!questions&&whole&&current.route==='field';
    const rows=allFields?lessons.flatMap((lesson,k)=>lesson.field.map(({title},j)=>
      `<button type="button" data-board="${k}" data-jump="${lesson.fieldOffset+j}" ${k===chapter&&j===current.pos?'aria-current="step"':''}><b>${pad(lesson.fieldOffset+j+1)} · Q${lesson.q.number}</b><span>${e(title)}</span></button>`)).join(''):questions?lessons.map((lesson,i)=>{
      const {q}=lesson,scenes=steps(lesson);
      const group=ctx.series?'':({22:'Text 2',29:'Text 3',37:'Text 4',42:'Texts 2–4'})[q.number];
      return (group?'<h3>'+group+'</h3>':'')+
        `<button type="button" data-chapter="${i}" ${i===chapter?'aria-current="step"':''}><b>Q${q.number}</b><span>${e(scenes[0].title)}</span><small>${scenes.length} 步</small></button>`;
    }).join(''):list().map((item,i)=>{
      if(item.mode==='source'&&item.unit>1)return '';
      const ref=item.mode==='source'?'p. '+item.page:item.mode==='map'||item.mode==='line'?location(item.p):pad(i+1);
      const line=item.mode==='source'?item.section+' · '+(item.group[0]?.runs.map(r=>r.text).join('')||item.title).slice(0,64):item.short||item.title;
      const active=item.mode==='source'?item.page===scene().page:i===current.pos;
      return `<button type="button" data-jump="${i}" class="${item.mode==='map'?'book-title':''}" ${active?'aria-current="step"':''}><b>${e(ref)}</b><span>${e(line)}</span></button>`;
    }).join('');
    const title=questions?'選擇題目 · 全卷 '+lessons.length+' 題':actions[current.route]+' · 選擇步驟';
    selected.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${title}"><div class="chooser-head">${title} ${control('cancel','返回',icon('close'))}</div><div class="choices">${rows}</div></div>`;
    d.append(selected);
    for(const c of d.children)if(c!==selected)c.inert=true;
    const focus=selected.querySelector('[aria-current]');focus?.focus();focus?.scrollIntoView({block:'center',behavior:'instant'});
    selected.wasRunning=wasRunning;
  }
  function dismiss(){
    if(!selected)return;
    const running=selected.wasRunning;
    selected.remove();selected=null;
    for(const el of d.children)if(!el.classList.contains('lesson-watermark'))el.inert=false;
    if(running)animation.resume();
    main.focus({preventScroll:true});schedule();
  }
  function pause(){
    if(!scene())return;
    if(ready){if(auto)setAuto(false);else render(true);return}
    paused=!paused;
    if(paused)animation.pause();else animation.resume();
    reflect();
  }
  function click(ev){
    const b=ev.target.closest('button');
    if(ev.target===selected){dismiss();return}
    if(!b||b.disabled)return;
    const action=b.dataset.action;
    if(switching&&action!=='close')return;
    if(b.hasAttribute('data-chapter')){
      const i=+b.dataset.chapter;dismiss();setAuto(false);return enterQuestion(i);
    }
    if(b.hasAttribute('data-option'))return choose(+b.dataset.option);
    if(b.hasAttribute('data-field'))return choose(+b.dataset.field);
    if(b.hasAttribute('data-example'))return go('field',+b.dataset.example);
    if(b.hasAttribute('data-spot'))return go('learn',+b.dataset.spot);
    if(b.hasAttribute('data-passage'))return go('paragraph',0,{p:+b.dataset.passage,terms:b.dataset.terms?[b.dataset.terms]:[]});
    if(b.hasAttribute('data-jump')){
      const board=b.hasAttribute('data-board')?+b.dataset.board:null;
      const pos=+b.dataset.jump-(board==null?0:lessons[board].fieldOffset);
      dismiss();setAuto(false);
      if(board!=null&&board!==chapter)return enterQuestion(board,pos,'field');
      if(current.route==='source'&&whole&&original[pos]?.number&&original[pos].number!==ctx.q.number)return crossBook(original[pos].number,pos);
      current={route:current.route,pos};render();return;
    }
    if(b.hasAttribute('data-line')){
      const p=current.p||scene().p;
      go('guide',guide.findIndex(g=>g.p===p&&g.i===+b.dataset.line));return;
    }
    switch(action){
      case 'prev':move(-1);break;
      case 'next':move(1);break;
      case 'back':back();break;
      case 'more':readMore();break;
      case 'resume':{
        if(current.route==='field'){
          const i=lessons.findLastIndex(l=>l.fieldOffset<=fieldResume);
          const pos=fieldResume-lessons[i].fieldOffset;
          if(i===chapter)go('field',pos);
          else{setAuto(false);enterQuestion(i,pos,'field')}
          break;
        }
        const i=chapterAt(resume);
        if(i===chapter)go('learn',resume-ctx.offset);
        else{setAuto(false);enterQuestion(i,resume-lessons[i].offset)}
        break;
      }
      case 'questions':listSteps(true);break;
      case 'route':listSteps();break;
      case 'cancel':dismiss();break;
      case 'expand':{
        const expanded=d.classList.toggle('expanded');
        b.innerHTML=icon(expanded?'shrink':'expand');
        b.setAttribute('aria-pressed',String(expanded));break;
      }
      case 'zh':b.setAttribute('aria-pressed',String(!d.classList.toggle('no-zh')));indicateScroll();break;
      case 'close':d.close();break;
      case 'show-proof':{
        setAuto(false);
        if(!ctx.series&&ctx.q.number===38||scene()?.kind==='order'){
          // Recreate the shuffled card positions before measuring their paths.
          const picks=current.pick;
          delete current.pick;render(true,true);current.pick=picks;
        }
        main.scrollTop=0;render(true,false,true);break;
      }
      case 'replay':delete current.pick;delete current.prediction;render(true);break;
      case 'pause':pause();break;
      case 'auto':setAuto(!auto);if(auto&&paused)pause();reflect();break;
      case 'evidence':{
        const s=scene();
        const focus=s.mode==='seek'&&!needsPick()?s.focus.slice(0,1):s.mode==='field'&&needsPick()?[]:s.focus;
        go('paragraph',0,{p:s.p,terms:focus});break;
      }
      case 'read-all':return go('source',Math.max(0,original.findIndex(v=>v.page===String(ctx.pages[0]))));
      case 'ref':case 'source':{
        if(current.route==='source'){listSteps();break}
        if(history.at(-1)?.route==='source' && action==='source'&&history.at(-1)?.chapter===chapter){back();break}
        const page=scene()?.page||String(ctx.pages[0]);
        go('source',Math.max(0,original.findIndex(v=>v.page===String(expand(page)[0]))));break;
      }
      case 'practice':{
        const pos=ctx.series?scene().stop:studyAt(ctx,current.pos).stop;
        if(history.at(-1)?.route==='field'&&history.at(-1).pos===pos){back();break}
        setAuto(false);
        history.push({...current,y:main.scrollTop,chapter});
        current={route:'field',pos};render();break;
      }
      case 'detail':
        if(history.at(-1)?.route==='learn'&&history.at(-1).pos===scene().detail)back();
        else go('learn',scene().detail);
        break;
      case 'paper':case 'field':case 'learn':case 'guide':{
        if(action===current.route){if(scene())listSteps();break}
        if(history.at(-1)?.route===action&&history.at(-1)?.chapter===chapter){back();break}
        const paragraph=current.p||scene()?.p||ctx.field[0]?.p||(ctx.q.number<29?1:ctx.q.number<37?9:15);
        const priorPos=history.findLast(v=>v.chapter===chapter&&v.route===action)?.pos;
        go(action,priorPos??(action==='guide'?guide.findIndex(x=>x.p===paragraph):0));break;
      }
    }
  }
  d.addEventListener('click',click);
  d.addEventListener('keydown',ev=>{
    ev.stopPropagation();
    if(selected||switching||ev.target.matches('select,summary'))return;
    if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){
      ev.preventDefault();if(!ev.repeat)move(ev.key==='ArrowRight'?1:-1);
    }
    if(ev.key===' '&&!ev.target.closest('button')){ev.preventDefault();if(!ev.repeat)pause()}
  });
  d.addEventListener('cancel',ev=>{if(selected){ev.preventDefault();dismiss()}});
  $('select').onchange=event=>{speed=Number(event.target.value);animation?.setRate(speed);schedule()};
  d.addEventListener('toggle',ev=>{if(ev.target.matches('details')&&ev.target.open)setAuto(false)},true);
  const visibility=()=>{if(document.hidden){setAuto(false);if(scene()&&!paused&&!ready&&!selected)pause()}};
  document.addEventListener('visibilitychange',visibility);
  d.addEventListener('close',()=>{
    closed=true;stop();clearTimeout(statusTimer);resize.disconnect();document.removeEventListener('visibilitychange',visibility);
    root.host.remove();onClose();
  },{once:true});
  btn('zh').setAttribute('aria-pressed','true');
  setAuto(false);d.showModal();render();protect(d,mark);
  main.focus({preventScroll:true});
  return {close:()=>d.close()};
}
