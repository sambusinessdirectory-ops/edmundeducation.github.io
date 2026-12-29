import {e,icon,brand} from './view.mjs?v=3';
import {revisions} from './ielts-revisions.mjs?v=1';
import {digest,sourceText,unpack} from './ielts-data.mjs?v=1';
import {course,sceneContent,hint,animate} from './ielts-scenes.mjs?v=1';
import {issueMark,protect} from '../ielts-chart-teaching/motion-watermark.mjs?v=3';
function style(root,url){
  return new Promise((resolve,reject)=>{
    const link=document.createElement('link');
    link.onload=resolve;link.onerror=()=>reject(Error('Missing lesson styles'));
    link.rel='stylesheet';link.href=new URL(url,import.meta.url).href;root.append(link);
  });
}
const actions={field:'互動推理',learn:'逐題圖解',guide:'逐段細讀',paper:'原題對照',source:'完整解析'};
const control=(key,description,content)=>`<button type="button" data-action="${key}" aria-label="${description}" title="${description}">${content}</button>`;
const toolbar=(number,whole,name)=>`<header><div class="brand">${brand}<span>IELTS<span class="wide"> READING</span></span><b>${e(name)}</b>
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


const styles=['./player.css?v=2','./ielts-folio.css?v=1','./ielts-lab.css?v=1','./ielts.css?v=1','../ielts-chart-teaching/motion-watermark.css?v=2'];
const cache=new Map();
async function readPlan(article,analysis,revision){
 if(!revision)throw Error('Unpublished reading lesson');
 if(!cache.has(revision)){
  const response=await fetch('https://edmund-dse-reading-motion.edmundeducation.workers.dev/ielts/'+revision+'.json',
     {credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Reading lesson unavailable');
  const body=await response.arrayBuffer();
  if(await digest(body)!==revision)throw Error('Reading lesson revision changed');
  cache.set(revision,JSON.parse(new TextDecoder().decode(body)));
 }
 const data=cache.get(revision);
 if(await digest(sourceText(article,analysis))!==data.source)throw Error('Reading manuscript changed');
 return course(unpack(article,analysis,data));
}

export async function openIelts({article,analysis,userId,number,active,ticket,onClose}){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 host.dataset.readingMotion='ielts';
 document.body.append(host);
 try {
  const revision=revisions[article.id];
  const [plan]=await Promise.all([readPlan(article,analysis,revision),...styles.map(f=>style(root,f))]);
  if(!active()){host.remove();return}
  const code=article.id.slice(0,6).toUpperCase(),marks=new Map();
  const getMark=async n=>{
    if(!marks.has(n))marks.set(n,await issueMark(()=>ticket(n),code+'-Q'+n));
    return marks.get(n);
  };
  const start=number==null?plan.contexts[0]:plan.contexts.find(c=>c.q.number===number);
  const mark={...await getMark(start.q.number)};
  if(!active()){host.remove();return}
  const d=document.createElement('dialog');
  d.className='reader ielts';
  d.setAttribute('aria-label','IELTS Reading · '+article.title);
  d.innerHTML=toolbar(start.q.number,true,code);
  root.append(d);
  return mount(d,plan,{start,mark,getMark,active,onClose,saveKey:'edmund-ielts-motion:'+userId+':'+revision,resumable:number==null});
 }catch(error){host.remove();throw error}
}

const routes={preface:'guide',outline:'guide',paragraph:'guide',original:'paper',field:'field',solved:'field',skim:'learn',lens:'learn',record:'source',folio:'source',keys:'source',note:'source'};
function mount(d,{steps,contexts,keys},{start,mark,getMark,active,onClose,saveKey,resumable}){
 const $=sel=>d.querySelector(sel), btn=name=>$('button[data-action="'+name+'"]');
 const main=$('main'),prev=btn('prev'),next=btn('next'),back=btn('back'),pause=btn('pause');
 const article=start.article, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const history=[],picks=new Map(),attempts=new Map();
 let loc={pos:resumable?0:start.first},lastPage,menu,returnFocus,busy=false,closed=false,tipTimer,scrollTimer;
 let token=0,playing=[],ready=false,auto=false,paused=false,rate=1,timer;
 const scene=()=>loc.side?{mode:loc.side,c:contexts[loc.i],title:loc.side==='paragraph'?'逐段細讀 · '+(article.paragraphs[loc.p-1].label||loc.p):'原題 · Q'+contexts[loc.i].q.number,...loc}:steps[loc.pos];
 const ctx=()=>contexts[loc.i]||scene().c;
 const snapshot=()=>({...loc,y:main.scrollTop});
 try {
  const value=Number(localStorage.getItem(saveKey));
  if(resumable&&steps[value]&&value>0)lastPage=value;
 }catch{}
 function notify(t){
   const status=$('.course-status');
   status.textContent=t;status.hidden=false;clearTimeout(tipTimer);
   tipTimer=setTimeout(()=>status.hidden=true,3400);
 }
 function setAuto(value){
  auto=value;btn('auto').setAttribute('aria-pressed',String(value));
  clearTimeout(timer);
  if(auto){if(paused)freeze(false);schedule()}
 }
 function stop(){
  clearTimeout(timer);token++;
  playing.forEach(a=>a.cancel());playing=[];paused=false;ready=false;
 }
 function controls(){
   const page=loc.side==='paragraph';
   prev.disabled=busy||(page?loc.p===1:loc.side==='original'?loc.i===0:loc.pos===0);
   next.disabled=busy||!ready||(page?loc.p===article.paragraphs.length:loc.side==='original'?loc.i===contexts.length-1:loc.pos===steps.length-1);
   next.dataset.running=String(!ready&&!paused);
   const old=history.at(-1);
   back.hidden=!old;
   if(old)back.innerHTML=icon('back')+'返回'+({field:'推理',learn:'圖解',guide:'導讀',source:'解析',paper:'原題'}[routes[old.side||steps[old.pos].mode]]);
   pause.innerHTML=icon(paused||ready&&!auto?'play':'pause');
   pause.title=paused?'繼續':ready&&!auto?'播放本步':'暫停';
   pause.setAttribute('aria-label',pause.title);
   btn('more').hidden=main.scrollHeight-main.clientHeight-main.scrollTop<3;
 }
 function schedule(){
  clearTimeout(timer);
  if(!ready||!auto||busy||menu||paused||closed)return;
  if(document.hidden||next.disabled){setAuto(false);controls();return}
  const dwell=Math.min(26000,Math.max(3200,main.innerText.length*97));
  timer=setTimeout(()=>{
   if(!auto||!ready||menu||busy||closed)return;
   if(main.scrollHeight-main.clientHeight-main.scrollTop>4){
    main.scrollBy({top:main.clientHeight*.8,behavior:reduce.matches?'instant':'smooth'});
    timer=setTimeout(schedule,500);
   }else move(1);
  },dwell/rate);
 }
 function finish(id){
   if(id!==token||closed)return;
   for(const a of playing)a.cancel();
   playing=[];ready=true;paused=false;
   controls();schedule();
 }
 function run(s){
   const id=token;
   if(reduce.matches||!main.animate){finish(id);return}
   let max=0;
   const add=(el,frames,delay=0,duration=340)=>{
     if(!el)return;
     const anim=el.animate(frames,{fill:'both',duration,delay,easing:'cubic-bezier(.2,.78,.19,1)'});
     anim.playbackRate=rate;
     max=Math.max(max,delay+duration);playing.push(anim);
   };
   try {
    add($('.heading h2'),[{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}]);
    animate($('.center'),s,add);
    add($('.remaining'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],0,max);
    Promise.all(playing.map(x=>x.finished.catch(()=>{}))).then(()=>finish(id));
   }catch(error){console.warn('Reading motion fallback',error);finish(id)}
 }
 function freeze(value){
   if(ready)return;
   paused=value;
   for(const a of playing)value?a.pause():a.play();
   controls();
 }
 function render(){
   stop();
   const s=scene(),c=ctx(),route=routes[s.mode];
   d.dataset.route=route;main.dataset.scene=s.mode;$('.qid').textContent='Q'+c.q.number;
   for(const a of Object.keys(actions))btn(a).setAttribute('aria-pressed',String(a===route));
   const [at,total]=loc.side==='paragraph'?[loc.p,article.paragraphs.length]:loc.side?[c.index+1,contexts.length]:[loc.pos+1,steps.length];
   $('.ml-index span').textContent=at+' / '+total;
   $('.rail div').style.width=(at*100/total)+'%';
   const tag=['preface','outline'].includes(s.mode)?'Skim':s.mode==='folio'?s.unit+' / '+s.count:s.mode==='paragraph'?'段落 '+loc.p:'Q'+c.q.number;
   const heading=`<button data-action="route" class="chapter">${tag}　${actions[route]} ${icon('down')}</button>`;
   const resume=lastPage!=null?control('resume','繼續上次進度','繼續上次 · Q'+steps[lastPage].c.q.number):'';
   const intro=s.mode==='field'&&c.index===0?control('intro','全篇導讀','全篇導讀'):'';
   const info=hint(s,c);
   main.innerHTML=`<article class="stage"><div class="heading"><div class="meta">${heading}${intro}${resume}</div><h2>${e(s.title)}</h2></div><div class="center">${sceneContent(s,c,picks.get(c.index))}</div>${info?`<div class="hint">${info}</div>`:''}</article>`;
   if(s.mode==='field')paintSelections();
   if(!loc.side&&lastPage==null&&resumable){
     try{localStorage.setItem(saveKey,String(loc.pos))}catch{}
   }
   main.scrollTop=loc.y||0;
   controls();run(s);
 }
 async function go(target,how='jump'){
   if(!active()||busy||closed)return;
   const nextCtx=contexts[target.i]||steps[target.pos]?.c;
   if(!nextCtx)return;
   busy=true;clearTimeout(timer);controls();
   try{
    const receipt=await getMark(nextCtx.q.number);
    if(!active()||closed)return;
    Object.assign(mark,receipt);
    if(how==='jump'){
      setAuto(false);
      if(history.length>=20)history.shift();
      history.push(snapshot());
    }
    if(how==='back'){history.pop();setAuto(false)}
    if(how==='reset'){history.length=0;setAuto(false)}
    if(!target.side&&how!=='jump'&&how!=='back')lastPage=null;
    loc=target;
   }catch{
     setAuto(false);notify('未能核對播放記錄。請稍後再試。');return;
   }finally{busy=false;controls()}
   render();
   main.focus({preventScroll:true});
 }
 function move(delta){
   if(busy||menu||(delta===1?next.disabled:prev.disabled))return;
   if(loc.side==='paragraph')return go({side:'paragraph',p:loc.p+delta,i:loc.i},'linear');
   if(loc.side==='original')return go({side:'original',i:loc.i+delta},'linear');
   const pos=loc.pos+delta;
   if(delta>0&&scene().mode==='field'&&!picks.has(ctx().index))picks.set(ctx().index,[-1]);
   const same=steps[pos].c.group===ctx().group&&steps[pos].mode==='folio';
   go({pos,...same&&loc.i!=null?{i:loc.i}:{}},'linear');
 }
 function paintSelections(){
  const selected=attempts.get(ctx().index)||[];
  for(const button of main.querySelectorAll('[data-field]')){
    const i=selected.indexOf(Number(button.dataset.field));
    button.setAttribute('aria-pressed',String(i!==-1));
    const order=button.querySelector('.order');if(order)order.textContent=i<0?'':String(i+1);
  }
  const counter=$('.counter');if(counter)counter.textContent=selected.length+' / '+ctx().lab.count;
 }
 function choose(trigger,heading,buttons){
   if(menu)return;
   returnFocus=trigger;setAuto(false);
   if(!ready)freeze(true);
   menu=document.createElement('div');menu.className='chooser';menu.setAttribute('role','dialog');menu.setAttribute('aria-label',heading);
   menu.innerHTML=`<div><div class="chooser-head">${heading}${control('dismiss','返回',icon('close'))}</div><div class="choices">${buttons.join('')}</div></div>`;
   d.append(menu);
   for(const el of d.querySelectorAll(':scope > header,:scope > nav,:scope > main,:scope > footer'))el.inert=true;
   const row=menu.querySelector('[aria-current]')||menu.querySelector('button');row.focus();row.scrollIntoView({block:'nearest'});
 }
 function dismiss(){
  menu?.remove();menu=null;
  for(const el of d.querySelectorAll(':scope > header,:scope > nav,:scope > main,:scope > footer'))el.inert=false;
  returnFocus?.focus({preventScroll:true});freeze(false);
 }
 const item=(attr,i,current,id,title)=>`<button data-${attr}="${i}" ${current?'aria-current="step"':''}><b>${e(id)}</b><span>${e(title)}</span></button>`;
 function listSteps(b){
   if(loc.side==='paragraph')return choose(b,'選擇段落',article.paragraphs.map((p,i)=>item('para',i+1,i+1===loc.p,p.label||p.number,p.text.slice(0,95))));
   if(loc.side==='original')return questions(b);
   choose(b,'全篇步驟 · '+article.title,steps.map((s,i)=>item('pos',i,i===loc.pos,
    (i+1)+'', (s.mode==='outline'?s.row.number+' · ':s.mode==='preface'?'':'Q'+s.c.q.number+' · ')+(s.mode==='folio'?s.section+' '+s.unit+' / '+s.count:s.title+(s.mode==='solved'?' · 示範':'')))));
 }
 function questions(b){
   choose(b,'選擇題目',contexts.map(c=>item('chapter',c.index,ctx()===c,'Q'+c.q.number,c.lab.stem||c.group.type||c.lab.title)));
 }
 function click(event){
   const b=event.target.closest('button');
   if(!b||b.disabled||closed)return;
   const a=b.dataset.action,o=b.dataset,c=ctx();
   if(a==='close'){d.close();return}
   if(busy||!active())return;
   if(menu){
     dismiss();
     if(o.chapter!=null)go({pos:contexts[+o.chapter].first},'reset');
     else if(o.pos!=null)go({pos:+o.pos},'reset');
     else if(o.para!=null)go({side:'paragraph',p:+o.para,i:c.index},'linear');
     return;
   }
   if(o.field!=null){
     if(scene().mode!=='field'||!c.lab.count)return;
     setAuto(false);
     const i=+o.field,arr=attempts.get(c.index)||[];
     if(arr.includes(i))arr.splice(arr.indexOf(i),1);else arr.push(i);
     attempts.set(c.index,arr);paintSelections();
     if(arr.length===c.lab.count){picks.set(c.index,arr.slice());attempts.delete(c.index);go({pos:c.first+1},'linear')}
     return;
   }
   if(o.passage)return go({side:'paragraph',p:+o.passage,i:c.index,term:o.terms});
   if(o.openRecord!=null)return go({pos:contexts[+o.openRecord].record,i:+o.openRecord});
   if(b.closest('nav')&&routes[scene().mode]===a&&
     ['field','learn','paper','guide','source'].includes(a)&&
     !['preface','outline','folio'].includes(scene().mode))return listSteps(b);
   switch(a){
    case 'expand':d.classList.toggle('expanded');btn(a).innerHTML=icon(d.classList.contains('expanded')?'shrink':'expand');break;
    case 'zh':btn(a).setAttribute('aria-pressed',String(!d.classList.toggle('no-zh')));break;
    case 'route':listSteps(b);break;
    case 'questions':questions(b);break;
    case 'auto':setAuto(!auto);controls();break;
    case 'pause':if(ready){if(auto){setAuto(false);controls()}else render()}else freeze(!paused);break;
    case 'replay':render();break;
    case 'prev':case 'next':setAuto(false);move(a==='next'?1:-1);break;
    case 'back':if(history.length)go(history.at(-1),'back');break;
    case 'show-proof':picks.set(c.index,[-1]);attempts.delete(c.index);go({pos:c.first+1},'linear');break;
    case 'resume':go({pos:lastPage},'reset');break;
    case 'intro':go({pos:0},'reset');break;
    case 'field':go({pos:c.first},'reset');break;
    case 'guide':case 'start-passage':case 'evidence':
      go({side:'paragraph',p:a==='start-passage'?1:c.pins[0]?.p||1,i:c.index});break;
    case 'paper':go({side:'original',i:c.index});break;
    case 'keys':go({pos:keys});break;
    case 'outline':go({pos:1});break;
    case 'ref':go({pos:c.detail,i:c.index});break;
    case 'source':case 'record':go({pos:c.record,i:c.index});break;
    case 'detail':case 'learn':go({pos:c.first+2});break;
    case 'more':main.scrollBy({top:main.clientHeight*.75,behavior:reduce.matches?'instant':'smooth'});break;
   }
 }
 d.addEventListener('click',click);
 d.addEventListener('keydown',ev=>{
   ev.stopPropagation();
   if(busy||menu||ev.target.matches('select,summary'))return;
   if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){
    ev.preventDefault();if(!ev.repeat){setAuto(false);move(ev.key==='ArrowRight'?1:-1)}
   }
   if(ev.key===' '&&!ev.target.closest('button')){ev.preventDefault();if(!ev.repeat)pause.click()}
 });
 d.addEventListener('cancel',ev=>{if(menu){ev.preventDefault();dismiss()}});
 $('select').onchange=ev=>{rate=Number(ev.target.value);for(const a of playing)a.playbackRate=rate;schedule()};
 const visibility=()=>{if(document.hidden){setAuto(false);freeze(true);controls()}};
 const simplify=()=>{if(reduce.matches)finish(token)};
 document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',simplify);
 const observer=new ResizeObserver(controls);
 observer.observe(main);
 main.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(controls,60)});
 main.addEventListener('toggle',()=>{setAuto(false);controls()},true);
 d.addEventListener('close',()=>{
   closed=true;stop();observer.disconnect();clearTimeout(tipTimer);clearTimeout(scrollTimer);
   document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',simplify);
   d.getRootNode().host.remove();onClose();
 },{once:true});
 btn('zh').setAttribute('aria-pressed','true');
 d.showModal();setAuto(false);render();protect(d,mark);main.focus({preventScroll:true});
 return {close:()=>d.close()};
}
