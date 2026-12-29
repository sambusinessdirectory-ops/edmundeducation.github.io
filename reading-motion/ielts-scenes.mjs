import {e,icon,pad} from './view.mjs?v=3';
import {labPlan,labContent,labMotion} from './ielts-lab.mjs?v=1';
import {folioSteps,folioContent,folioMotion} from './ielts-folio.mjs?v=1';
import {isStub} from './ielts-context.mjs?v=1';

const translation=t=>t?`<div class="zh" lang="zh-Hant">${e(t)}</div>`:'';
const label=(a,n)=>a.paragraphs[n-1]?.label||a.paragraphs[n-1]?.number||n;
const chip=(action,text)=>`<button class="ir-tag" data-action="${action}">${text}${icon('next')}</button>`;
const para=(ctx,p,t='')=>`<button class="ir-tag" data-passage="${p}" data-terms="${e(t)}">${icon('book')} 第 ${e(label(ctx.article,p))} 段</button>`;
const displayNumber=c=>'Q'+c.numbers.join(' · ');
const badge=t=>`<div class="ir-kicker">${e(t)}</div>`;
const excerpts=Intl.Segmenter?new Intl.Segmenter('en',{granularity:'sentence'}):null;
const sentenceList=t=>!excerpts?[t]:Array.from(excerpts.segment(t),s=>s.segment);
const edge=t=>{const a=sentenceList(t);return a.length>1?[a[0],a.at(-1)]:a};
function ink(t,terms){
 const marks=terms.map(x=>[t.indexOf(x),x.length]).filter(([i,l])=>i>=0&&l).sort(([x,a],[y,b])=>x-y||b-a);
 let at=0,out='';
 for(const [i,l] of marks)if(i>=at){
   out+=e(t.slice(at,i))+'<mark class="ir-ink">'+e(t.slice(i,i+l))+'</mark>';
   at=i+l;
 }
 return out+e(t.slice(at));
}
function focusLine(text,terms){
 const part=terms[0]||'', i=text.indexOf(part);
 if(!part||i<0)return edge(text).map(e).join(' … ');
 let start=0,end=text.length,n=0;
 for(const sentence of sentenceList(text)){
   if(n<=i)start=n;
   n+=sentence.length;
   if(n>=i+part.length){end=n;break}
 }
 return ink(text.slice(start,end),terms);
}
const flow=`<svg class="ir-flow" viewBox="0 0 68 26" fill="none" aria-hidden="true"><path d="M2 13H63M53 3L63 13L53 23" pathLength="1"/></svg>`;
function lens(c,pin){
 const {article,lab,answer}=c;
 const words=pin.terms, t=article.paragraphs[pin.p-1].text;
 const topic=lab.stem||(!isStub(c.prompt)?c.prompt:'');
 const shared=[...new Set((topic.match(/[a-z]{4,}/ig)||[]).filter(w=>!(/^(?:more|with|from|that|than|would|have|which|this|were|about|their|what|they|paragraph|people)$/i.test(w))&&words.some(x=>x.toLowerCase().split(/\W+/).includes(w.toLowerCase()))))].slice(0,4);
 const anchors=topic?ink(topic,shared):chip('paper','對照原題');
 const context=pin.role==='context'||c.review||lab.kind==='review';
 const test=context?'核對原文涵蓋的範圍':lab.extract?'找出原文用詞':lab.judgments?'核對主語、動作和限制條件':lab.kind==='heading'?'檢查這句能否概括整段':'把題目和原文逐項對照';
 const line=focusLine(t,words);
 return `<div class="ir-lens">
  <div class="ir-clue" data-in>${badge('Question  ·  '+c.q.number)}<div class="ir-quote" lang="en">${anchors}</div>
    ${topic&&c.translation&&!isStub(c.translation)?translation(c.translation):''}</div>
  ${flow}
  <div class="ir-clue ir-proof" data-in><div class="ir-row">${badge(context?'Context':'Passage')}${para(c,pin.p,words[0])}</div><div class="ir-quote" lang="en">${line}</div></div>
  <div class="ir-readout" data-in>${e(test)} ${context?chip('ref','讀取判斷依據'):`<strong>${e(lab.kind==='bundle'?c.lab.right.map(i=>c.lab.choices[i].id).join(' · '):answer)}</strong>`}</div></div>`;
}
function survey(c){
 const {article,pins,lab}=c, active=pins.map(z=>z.p);
 const map=article.paragraphs.map((p,i)=>`<button class="ir-pod" data-passage="${i+1}" ${active.includes(i+1)?'data-found':''} aria-label="第 ${e(label(article,i+1))} 段"><b>${e(label(article,i+1))}</b>
 <span>${[0,1,2,3].map((_,j)=>`<i style="--w:${j===3?33+p.text.length%57:75+(p.text.length+j*7)%26}%"></i>`).join('')}</span></button>`).join('');
 const cues=pins.map(({p,terms})=>`<div class="ir-thread" data-in>${para(c,p,terms[0])}<span lang="en">${terms.length?terms.slice(0,2).map(t=>`<span class="ir-hit">${e(t)}</span>`).join(' '):e(edge(article.paragraphs[p-1].text)[0])}</span></div>`).join('');
 return `<div class="ir-survey"><div class="ir-query" data-in>${badge('Skim   /   Scan')}${e(lab.stem||(!isStub(c.prompt)?c.prompt:article.title))}</div>
 <div class="ir-strip">${map}</div><div class="ir-hits">${cues}</div></div>`;
}
function transcript(c){
 const {group:g,analysis,article}=c;
 return `<div class="ir-sheet"><div class="ir-row">${badge(displayNumber(c))}${chip('paper','原題對照')}</div>
 <h3>${e(g.type)}</h3><div class="ir-quote" data-in>${e(g.prompt)}</div>${translation(g.translation)}
 <div class="ir-line" data-in>${badge('原解析答案')}${e(g.answer)}</div>
 ${g.answerKey!==g.answer?`<div class="ir-line">${badge('原解析答案表')}${e(g.answerKey)}</div>`:''}
 <div class="ir-line" data-in>${badge('原答案表 · 按題號')}${c.numbers.map(n=>`<div>Q${n}　${e(analysis.answerKey[article.questions.findIndex(q=>q.number===n)])}</div>`).join('')}</div>
 ${c.review||c.numbers.some(n=>article.questions.find(q=>q.number===n)?.requiresReview)?'<p class="ir-alert">本組有需核對的題目，請參照下列分析及原題。</p>':''}
 ${c.numbers.length>1?'<p>這組題目共用一份解析。以下按原稿順序展示全部內容。</p>':''}</div>`;
}
function passage(c,p,locate){
 const a=c.article,item=a.paragraphs[p-1], terms=locate?[locate]:c.pins.find(x=>x.p===p)?.terms||[];
 const text=item.text, edges=edge(text);
 const lead=text.indexOf(edges[0]),tail=text.lastIndexOf(edges.at(-1));
 const prose=terms.length?ink(text,terms):edges.length===1?e(text):`<span data-edge>${e(edges[0])}</span>${e(text.slice(lead+edges[0].length,tail))}<span data-edge>${e(edges.at(-1))}</span>`;
 return `<div class="ir-sheet">${p===1?`<h3>${e(a.sourceHeading||a.title)}</h3>${translation(a.headingTranslation||a.titleTranslation)}`:''}
 <div class="ir-prose" lang="en" data-in>${prose}</div>${translation(item.translation)}
 ${a.translationLoadFailed?'<p class="ir-alert">譯文暫未載入，請重新開啟練習。</p>':''}</div>`;
}
function paper(c){
 const {article:a,q,instructions}=c;
 const options=q.options?.map(v=>typeof v==='string'?e(v):'<div><b>'+e(v.value)+'</b>　'+e(v.label)+translation(v.translation)+'</div>').join('　')||'';
 return `<div class="ir-sheet">
  ${a.instructions?.[q.group]&&!instructions.includes(a.instructions[q.group])?`<p>${e(a.instructions?.[q.group])}</p>`:''}
  <div class="ir-instructions" data-in lang="en">${e(instructions)}</div>
  ${a.questionPages?.length?`<details><summary>原題頁面 · 圖表及完整排版</summary>${a.questionPages.map((src,i)=>`<img loading="lazy" src="${e(src)}" alt="原題第 ${i+1} 頁">`).join('')}</details>`:''}

  <hr>
  ${badge('練習欄位 · Q'+q.number)}<div class="ir-quote" data-in>${e(q.prompt)}</div>${translation(q.translation)}
  ${options?`<div>${options}</div>`:''}
 </div>`;
}
function preface(c){
 const {article:a,analysis:m}=c,o=m.paragraphOverview;
 return `<div class="ir-sheet ir-front">${badge(m.eyebrow)}<h3 data-in>${e(m.title)}</h3>${translation(a.titleTranslation)}
  <div data-in>${e(m.description)}</div>
  ${a.sourceLabel?`<p>${e(a.sourceLabel)}</p>`:''}
  <div class="ir-process">${['Skim','Scan','Read'].map((word,i)=>`<div data-in><b>${pad(i+1)}</b><strong>${word}</strong><span>${['掌握段落大意','定位題目線索','核對原文證據'][i]}</span></div>`).join(flow)}</div>
  <div data-in>${o?.title?`<strong>${e(o.title)}</strong> `:''}${e(o?.intro)}</div>
  <div class="ir-row ir-links">${o?.paragraphs?.length?chip('outline','段落速覽'):''}${chip('start-passage','閱讀全文')}${chip('keys','原答案表')}${chip('field','直接進入第一題')}</div>
 </div>`;
}
export function course(contexts){
 const {article:a,analysis:m}=contexts[0];
 const steps=[],groups=new Map(),first=[];
 const push=(mode,c,title,info={})=>steps.push({mode,c,title,...info});
 push('preface',contexts[0],'全篇導讀');
 for(const row of m.paragraphOverview?.paragraphs||[])push('outline',contexts[0],'段落速覽',{row});
 for(const c of contexts){
   first.push(steps.length);
   c.lab=labPlan(c);
   push('field',c,c.lab.title);
   push('solved',c,c.lab.title);
   push('skim',c,'從題目追蹤原文線索');
   for(const pin of c.pins)push('lens',c,pin.role==='context'?'原文交代了多少？':'逐句核對題意',{pin});
   if(c.q.number!==c.numbers.at(-1))continue;
   const panels=folioSteps(c.group);
   groups.set(c.group,steps.length);
   push('record',c,'老師的原題解析');
   steps.push(...panels.map(s=>({...s,c})));
 }
 for(const c of contexts){
   c.first=first[c.index];
   c.record=groups.get(c.group);
   c.detail=c.offsets.length?steps.findIndex(s=>s.c.group===c.group&&s.sectionIndex===c.offsets[0]):c.record+1;
   if(c.detail<0)c.detail=c.record;
 }
 const keys=steps.length;
 push('keys',contexts.at(-1),'全篇原答案表');
 for(const note of m.sourceNotes||[])push('note',contexts.at(-1),'原稿補充說明',{note});
 return {steps,first,keys,contexts};
}
export function sceneContent(s,c,pick){
 const {article:a,analysis:m}=c;
 switch(s.mode){
  case 'preface':return preface(c);
  case 'outline':return `<div class="ir-sheet">${badge(m.paragraphOverview.title||'Skim')}<h3>${e(s.row.label||'段落')} · ${e(s.row.number)}</h3><div class="ir-summary" data-in>${e(s.row.summary)}</div></div>`;
  case 'field':case 'solved':return labContent(c,s.mode==='field'?null:pick||[-1]);
  case 'skim':return survey(c);
  case 'lens':return lens(c,s.pin);
  case 'record':return transcript(c);
  case 'folio':return folioContent(c,s);
  case 'paragraph':return passage(c,s.p,s.term);
  case 'original':return paper(c);
  case 'keys':return `<div class="ir-keymap">${a.questions.map((q,i)=>`<button data-open-record="${i}" data-in><b>Q${q.number}</b><span>${e(m.answerKey[i])}</span>${icon('next')}</button>`).join('')}</div>`;
  case 'note':return `<div class="ir-sheet">${badge('Source note')}<div class="ir-summary" data-in>${e(s.note)}</div></div>`;
 }
}
export function hint(s,c){
 const sources=()=>c.pins.map(pin=>para(c,pin.p,pin.terms[0])).join('');
 if((c.review||c.lab.kind==='review')&&['solved','lens','field'].includes(s.mode))return '原題或答案附有保留意見，請對照原稿。'+chip('record','查閱原稿');
 switch(s.mode){
  case 'preface':return '';
  case 'outline':return chip('start-passage','對照全文')+chip('field','第一題');
  case 'skim':return '先用題目關鍵詞縮窄範圍，再讀相關段落。點選段號可查看全文。';
  case 'lens':return (c.rawAnswer!==c.answer?'原答案表附有其他文字，這裏依照解析顯示。'+chip('record','對照原稿'):chip('ref','逐步看解析'))+chip('paper','核對原題');
  case 'record':return '按下一步，依次閱讀原稿中的每一節。';
  case 'folio':return sources()+chip('paper','原題');
  case 'paragraph':return chip('route','選擇段落')+chip('paper','對照原題');
  case 'original':return chip('field','互動推理')+chip('ref','逐步看解析');
  case 'keys':return '逐格保留原稿內容，包括備註。點選題號查看完整解釋。';
  case 'note':return chip('keys','原答案表');
  default:return '';
 }
}
export function animate(target,s,add){
 if(['field','solved'].includes(s.mode))return labMotion(target,add,0,s.mode==='solved');
 if(s.mode==='folio')return folioMotion(target,add);
 const each=(sel,f)=>[...target.querySelectorAll(sel)].forEach(f);
 const enter=[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}];
 const stripe=[{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}];
 each('[data-in]',(el,i)=>add(el,enter,i?Math.min(i,8)*130+(s.mode==='skim'?600:s.mode==='lens'?320:0):0,380));
 each('.ir-flow path',(el,i)=>add(el,[{strokeDasharray:1,strokeDashoffset:1},{strokeDasharray:1,strokeDashoffset:0}],210+i*210,370));
 each('.ir-ink,[data-edge],.ir-hit',(el,i)=>add(el,stripe,(s.mode==='lens'?790:s.mode==='skim'?950:300)+Math.min(7,i)*140,480));
 const all=target.querySelectorAll('.ir-pod').length;
 each('.ir-pod',(el,i)=>{
   const t=90+Math.round(i*620/all);
   add(el,[{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'none'}],t,250);
   if(el.hasAttribute('data-found'))add(el,[{backgroundColor:'#fff',color:'#466559'},{}],t+180,370);
 });
}
