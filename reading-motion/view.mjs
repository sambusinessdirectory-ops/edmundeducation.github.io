import {label,loc,normalize} from './course.mjs?v=1';
export const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const drawings={
 book:'M3 4c3-1 6-1 9 2 3-3 6-3 9-2v15c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14',
 close:'M5 5l14 14M5 19L19 5', expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 shrink:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 replay:'M4 11a8 8 0 1 1 2 6M4 4v7h7',play:'M7 4v16l13-8Z',pause:'M8 5v14m8-14v14',
 next:'M5 12h14m-6-6 6 6-6 6',prev:'M19 12H5m6-6-6 6 6 6',
 menu:'M4 6h16M4 12h16M4 18h16',down:'M6 9l6 6 6-6',
 ok:'M4 12l5 5L20 6',pin:'M5 20l3-8 10-10 4 4-10 10-7 4ZM4 22h16',
 back:'M9 5l-6 6 6 6M3 11h11q7 0 7 9',
};
export const icon=k=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${drawings[k]}"/></svg>`;
export const pad=n=>String(n).padStart(2,'0');
export const brand=`<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><path fill="#ffe49a" d="M3 12Q15 10 20 18v19Q15 31 3 32Z"/><path fill="#68d6ac" d="M37 12Q25 10 20 18v19Q25 31 37 32Z"/><path fill="#f8fcf8" d="M20 16Q11 4 27 1Q28 11 20 16Z"/></svg>`;
const cn=s=>s?`<div class="zh" lang="zh-Hant">${e(s)}</div>`:'';
const eyebrow=s=>`<div class="eyebrow">${e(s)}</div>`;
export function marked(text,terms=[],motion=true,pin=null){
  const str=normalize(text);
  const spans=[];
  for(const term of terms){
    let start=0;
    while((start=str.indexOf(term,start))!==-1){
      const end=start+term.length;
      if(!spans.some(([a,b])=>a<end&&b>start)&&
         !(/[A-Za-z]/.test(str[start-1]||'')&&/^[A-Za-z]/.test(term)) &&
         !(/[A-Za-z]/.test(str[end]||'')&&/[A-Za-z]$/.test(term))){
        spans.push([start,end,terms.indexOf(term)]);break;
      }
      start=end;
    }
  }
  let pos=0,out='';
  for(const [a,b,i] of spans.sort((x,y)=>x[0]-y[0])){
    const word=e(str.slice(a,b));
    out+=e(str.slice(pos,a));
    if(pin){
      const picked=pin.value!=null;
      const state=picked&&i===0?'right':pin.value===i?'wrong':'';
      out+=`<button type="button" data-option="${i}" class="word ${state}" ${picked?'disabled':''}>${word}${state?icon(state==='right'?'ok':'close'):''}</button>`;
    }else out+=`<mark ${motion?'data-beat="ink"':''}>${word}</mark>`;
    pos=b;
  }
  return out+e(str.slice(pos));
}
export const tag={seek:'找出證據',task:'讀懂題目',part:'拆解分題',look:'原文取證',line:'逐句細讀',map:'段落功能',row:'對照線索',seq:'逐步推理',test:'辨別陷阱',quiz:'試一試',fill:'填入試讀',morph:'換詞試讀',swap:'核對方向',pic:'圖文配對',speech:'拆解評論',match:'人物配對',result:'核對答案',skill:'答題技巧',source:'原書精讀'};
function link(path,rev=false){
  return `<svg aria-hidden="true" class="arrow${rev?' reverse':''}" width="58" height="28" viewBox="0 0 58 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14H54 M45 5L54 14 45 23" data-beat="draw" pathLength="1"/></svg>`;
}
function pairs(s){
  return `<div class="pairs ${s.mode}">${s.arg.split(';').map((r,i)=>{
    const [a,b]=r.split('>');
    return `<div class="pair"><span class="ordinal">${pad(i+1)}</span><div data-beat="lift" class="from">${e(a)}</div>${link()}<div class="to" data-beat="travel">${e(b)}</div></div>`;
  }).join('')}</div>`;
}
function trail(s){
  const items=s.arg.split(';');
  return `<div class="trail ${s.mode}">${items.map((r,i)=>{
    const [a,b]=r.split('~');
    return (i?link():'')+`<div class="stop" data-beat="travel"><span>${pad(i+1)}</span><strong>${e(a)}</strong><small>${e(b)}</small></div>`;
  }).join('')}</div>`;
}
const clueLink=s=>`<button type="button" class="cite" data-action="evidence">${icon('book')} ${label(s.p)} · 原文定位</button>`;
function quote(s,q,pick){
  const seek=s.mode==='seek';
  const head=s.p?clueLink(s):eyebrow(s.mode==='speech'?'Comment '+s.arg[0]:'Question '+q.number+(s.mode==='part'?'  /  '+s.section:''));
  return `<div class="quote${seek?' seek':''}">${head}
    <div lang="en" class="en ${s.en.length>175?'long':s.en.length>95?'medium':''}" data-beat="lift">${marked(s.en,s.focus,true,seek?{value:pick}:null)}</div>
    <div data-beat="rise">${seek&&pick==null?'<div class="quiz-help">點選有下劃線的詞語，找出原文證據。</div>':cn(s.zh)}</div></div>`;
}
function figure(arg,q){
  const [id,action,message]=arg.split('~');
  const all=id==='all';
  const checked=id==='CD';
  const img=q.figures[0];
  const base=`<div class="strip"><img src="${e(img.src)}" alt="${e(img.alt)}">${all?'':Array.from('ABCDE',(l,i)=>`<div style="left:${20*i}%" data-beat="${id.includes(l)?'ring':'dim'}" class="cell ${id.includes(l)?'ring':'dim'}"></div>`).join('')}</div>`;
  if(all)return base;
  const zoom=checked?'':`<div data-beat="zoom" class="zoom"><img style="left:-${100*('ABCDE'.indexOf(id))}%" src="${e(img.src)}" alt="Picture ${id}"></div>`;
  return base+`<div class="diagram">${zoom}<div class="phrase" data-beat="travel">${e(action)}</div>${link()}<div class="conclusion" data-beat="lift">${e(message)}</div></div>`;
}
function swap(){
  const arrow=isBack=>`<div class="relation"><strong class="person" data-beat="lift">Huang</strong><div class="arrowbox"><small>taught</small>${link(null,isBack)}</div><strong class="person dad" data-beat="lift">Father</strong></div>`;
  return `<div class="roles">${eyebrow('題目 · Statement')}${arrow(false)}<div data-beat="rise">${eyebrow('原文 · Text 3 ¶2')}${arrow(true)}</div></div>`;
}
function originalImage(f,alt){return `<figure><img src="${e(f.src)}" alt="${e(f.alt)}">${cn(alt)}</figure>`}
export function paper({q,tr,answers,article}){
  const cell=(v,k)=>`<div lang="en">${e(v)}</div>${cn(tr[k])}`;
  const options=(q.options||[]).map((x,i)=>cell(x.label??x,'options/'+i+(typeof x==='string'?'':'/label'))).join('');
  const bank=Array.isArray(q.optionBank)?q.optionBank.map((t,i)=>cell(t,'optionBank/'+i)).join(''):q.optionBank?cell(q.optionBank,'optionBank'):'';
  const parts=(q.parts||[]).map((x,i)=>{
    const opts=(x.options||[]).map((v,j)=>`<span class="opt">${e(v.label??v)} ${cn(tr['parts/'+i+'/options/'+j])}</span>`).join('');
    if(x.inTable&&!opts&&/^\(?[ivx]+\)?$/i.test(x.label||''))return '';
    return `<li>${cell(x.label,'parts/'+i+'/label')}${opts}</li>`;
  }).join('');
  const tables=(q.tables||[]).map((t,i)=>`<div class="paper-grid"><table>${t.caption?'<caption>'+cell(t.caption,'tables/'+i+'/caption')+'</caption>':''}${t.rows.map((row,j)=>`<tr>${row.map((c,k)=>{
    const name=c.header?'th':'td';
    const part=c.part?q.parts?.findIndex(p=>p.key===c.part):-1;
    const guide=q.parts?.[part]?.placeholder;
    const tip=guide?cell(guide,'parts/'+part+'/placeholder'):'';
    return `<${name} colspan="${Number(c.colSpan)||1}" rowspan="${Number(c.rowSpan)||1}">${cell(c.text||'______',`tables/${i}/rows/${j}/${k}/text`)}${tip}</${name}>`;
  }).join('')}</tr>`).join('')}</table></div>`).join('');
  const images=(q.figures||[]).map((f,i)=>originalImage(f,tr['figures/'+i+'/alt'])).join('');
  const intro=['sourceLabel','title','sourceHeading',...Object.keys(article.instructions||{}).map(n=>'instructions/'+n)].map(k=>{
    const value=k.startsWith('instructions/')?article.instructions[k.split('/')[1]]:article[k];
    if(!value||k==='sourceHeading'&&value===article.title)return '';
    return `<div lang="en">${e(value)}</div>${cn(article.dseTranslation?.[k])}`;
  }).join('');
  const response=answers==null?'':`<aside><strong>你的作答</strong><div>${e(answers)}</div></aside>`;
  return `<article class="paper">${eyebrow(article.year+' '+article.section+'  /  Question '+q.number)}${cell(q.prompt,'prompt')}${q.context?cell(q.context,'context'):''}${options}${bank}<div class="photos">${images}</div>${tables}<ol>${parts}</ol>${response}<details><summary>試卷標題與指示</summary>${intro}</details></article>`;
}
export function paragraph(ctx,index,focus=[]){
  const {article,lines}=ctx,p=article.paragraphs[index-1];
  return `<article class="paper paragraph">${eyebrow(p.label)}${cn(article.dseTranslation?.[`paragraphs/${index-1}/label`])}
    ${p.image?originalImage(p.image,article.dseTranslation?.[`paragraphs/${index-1}/image/alt`]):''}
    ${(p.images||[]).map((im,k)=>originalImage(im,article.dseTranslation?.[`paragraphs/${index-1}/images/${k}/alt`])).join('')}
    ${lines[index-1].map((l,i)=>`<button type="button" data-line="${i}"><div lang="en">${marked(l.en,focus,false)}</div>${cn(l.zh)}<small>第 ${i+1} 句 · 逐句細讀 ↗</small></button>`).join('')}
    ${lines[index-1][0].zh?'':cn(p.translation)}</article>`;
}
function quiz(s,pos,pick){
  const options=s.arg.split(';').map((str,i)=>({str,i}));
  const order=(pos+2)%options.length;
  const shuffled=options.slice(order).concat(options.slice(0,order));
  return `<div class="quiz">${shuffled.map(({str,i},j)=>`<button type="button" data-option="${i}" data-beat="lift" ${pick!=null?'disabled':''} class="${pick!=null&&i===0?'right':pick===i?'wrong':''}"><b>${String.fromCharCode(65+j)}</b>${e(str)}${pick!=null&&i===0?icon('ok'):pick===i?icon('close'):''}</button>`).join('')}</div>
   <div class="quiz-help" role="status">${pick==null?'選一項核對推理，不會更改試卷答案。':pick===0?'判斷正確 · 再看看線索。':pick===-1?'看證據，核對你的想法。':'再比較一次，留意打勾的選項。'}</div>`;
}
function flow(s){
  const [a,b,c,d]=s.arg.split('~');
  if(s.mode==='fill'){
    const [before,after]=a.split('__');
    return `<div class="en medium blank" lang="en">${e(before)}<span data-beat="fill">${e(b)}</span>${e(after)}</div>`;
  }
  if(s.mode==='match')return `<div class="matching"><strong data-beat="lift">${e(a)}</strong>${link()}<em data-beat="lift">${e(b)}</em>${link()}<b data-beat="zoom">${e(c)}</b></div>`;
  return `<div class="transform"><p data-beat="lift">${marked(a,[c])}</p>${link()}<div data-beat="travel">${marked(b,[d])}</div></div>`;
}
function map(ctx,s){
  const sent=ctx.guide.filter(g=>g.mode==='line'&&g.p===s.p);
  return `<div class="map">${clueLink(s)}<div class="outline">${sent.map(row=>`<button type="button" data-beat="travel" data-line="${row.i}"><b>${pad(row.i+1)}</b>${e(row.title)}${icon('next')}</button>`).join('')}</div></div>`;
}
function result(ctx,s){
  const rows=s.arg.split(';');
  return `<div class="answer ${rows.length>1?'many':''}">${eyebrow('Reference  /  參考答案')}
    <div class="key">${rows.map(t=>`<div data-beat="rise">${e(t)}</div>`).join('')}</div>
    ${ctx.answers==null?'':`<details><summary>對照你的作答</summary><div>${e(ctx.answers)}</div></details>`}</div>`;
}
export function sourceGroup(group){
  const paragraphs=[];
  for(const row of group){
    const prev=paragraphs.at(-1);
    const before=prev?.map(r=>r.text).join('')||'',now=row.runs.map(r=>r.text).join('');
    if(row.gap<=10 && before.length>28 && !/[。！？：:;!?]$/.test(before) && !/^(?:[●•【]|\(?[ivx]+\)|[A-E]\.)/.test(now)){
      if(/[a-zA-Z,]$/.test(before)&&/^[a-zA-Z]/.test(now))prev.push({text:' '});
      prev.push(...row.runs);
    }else paragraphs.push([...row.runs]);
  }
  return `<div class="original">${paragraphs.map(runs=>`<div data-beat="rise">${runs.map(run=>{
    const style=run.style||{};
    return `<span class="${style.bold?'bold':''} ${style.italic?'italic':''} ${e(style.highlight)}">${e(run.text)}</span>`;
  }).join('')}</div>`).join('')}</div>`;
}
export function contents(ctx,s,pos,pick){
  switch(s.mode){
    case 'task':case 'part':case 'look':case 'line':case 'speech':case 'seek':return quote(s,ctx.q,pick);
    case 'seq':case 'skill':return trail(s);
    case 'row':case 'test':return pairs(s);
    case 'fill':case 'match':case 'morph':return flow(s);
    case 'pic':return figure(s.arg,ctx.q);
    case 'swap':return swap();
    case 'quiz':return quiz(s,pos,pick);
    case 'result':return result(ctx,s);
    case 'map':return map(ctx,s);
    case 'source':return sourceGroup(s.group);
    default:throw Error('Unknown scene');
  }
}
