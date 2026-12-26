import {e,icon,pad,marked} from './view.mjs?v=3';
import {normalize} from './course.mjs?v=1';
import {kinds,cite,sourceNotes} from './library.mjs?v=1';

const paragraphButton=(ctx,p,t='')=>`<button class="cite" type="button" data-passage="${p}" data-terms="${e(t)}">${icon('book')} ${e(cite(ctx.article,p))} ${icon('next')}</button>`;
const picture=f=>`<img class="facsimile" src="${e(f.src)}" alt="${e(f.alt)}">`;
const explain=(txt)=>txt?`<p class="zh" lang="zh-Hant">${e(txt)}</p>`:'';

// Keep the answer unmarked until the student requests the demonstration.
// The preview retains complete words and indicates every shortened edge.
function excerpt({match,focus},full,show){
  const text=normalize(match.map(row=>row.en).join(' '));
  const ranges=focus.map(term=>{
    const key=normalize(term),at=text.indexOf(key);
    if(at<0)throw Error('Missing pin '+term);
    return [at,at+key.length];
  }).sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
  let start=0,end=text.length;
  if(!full&&text.length>148){
    start=Math.max(0,ranges[0][0]-41);
    end=Math.min(text.length,Math.max(...ranges.map(r=>r[1]))+44);
    while(start>0&&text[start-1]!==' ')start--;
    while(end<text.length&&text[end]!==' ')end++;
  }
  let pos=start,html=start?'… ':'';
  if(show)for(const [a,b] of ranges){
    if(b<=pos)continue;
    html+=e(text.slice(pos,a))+'<mark class="ink">'+e(text.slice(Math.max(a,pos),b))+'</mark>';
    pos=b;
  }
  return html+e(text.slice(pos,end))+(end<text.length?' …':'');
}
function clipping(ctx,group,i,full,show){
  const {p,match,focus}=group,para=ctx.article.paragraphs[p-1];
  const original=match.length?excerpt(group,full,show):picture(para.image||para.images[0]);
  const translation=match.map(r=>r.zh).join('');
  return `<section class="clipping"><div class="locator"><span>${pad(i+1)}</span>${paragraphButton(ctx,p,show&&match.length?focus[0]:'')}</div>
    <div class="passage-copy" lang="en">${original}</div>
    ${full||show&&normalize(match.map(l=>l.en).join(' ')).length<=148?explain(translation):''}
  </section>`;
}
const brief=(s,ok)=>`<div class="instruction">${s.count>1?'<span class="counter">0 / '+s.count+'</span>':''}${e(ok||kinds[s.kind][1])}</div>`;
function idea(ctx,item,show){
  const media=ctx.q.figures||[];
  const pics=media.length?`<details class="illustration" ${media.length===1?"open":""}><summary>題圖 · Q${ctx.q.number} · ${media.length} 張</summary>${media.map(picture).join('')}</details>`:'';
  return `<div class="evidence-panel">${pics}${item.groups.map((g,j)=>clipping(ctx,g,j,false,show)).join('')}</div>`;
}
function selection(item,pick){
  const ordered=item.kind==='order',show=pick!==null&&pick!==undefined;
  const sequence=ordered&&show?item.keys:item.choices.map((v,i)=>i);
  return `<div class="choices-panel" role="group" aria-label="推理選項">${sequence.map((key,i)=>{
    const hit=show&&item.keys.includes(key);
    const chosen=pick?.includes(key),ranking=ordered&&chosen?pick.indexOf(key)+1:null;
    const style=hit?'hit':show&&chosen?'miss':show?'discard':'';
    const indicator=ordered?`<b class="order">${show?i+1:'?'}</b>`:
      `<b class="select-ring">${hit?icon('ok'):chosen?icon('close'):''}</b>`;
    return `<button type="button" class="target ${style} ${ordered?'event':''}" data-field="${key}" ${show?'disabled':'aria-pressed="false"'}>
       ${indicator}<span>${e(item.choices[key])}</span>${ranking&&ranking!==i+1?'<small>所選 '+ranking+'</small>':chosen&&hit&&!ordered?'<small>已選</small>':''}</button>`;
  }).join('')}</div>`;
}
function conclusion(item,pick){
  const isCorrect=pick[0]!==-1&&item.keys.every((k,i)=>item.kind==='order'?k===pick[i]:pick.includes(k));
  const status=pick[0]===-1?'看示範':isCorrect?'判斷正確':'再核對證據';
  return `<div class="reason"><div><small>${status}</small><strong>${e(item.answer)}</strong></div>
    <div class="why">${e(item.why)}</div>
    <button class="review-proof" type="button" data-action="show-proof">${icon('replay')} 重播推理</button></div>`;
}
export function activity(ctx,s,pick){
  const show=pick!=null;
  const source=idea(ctx,s,show),choices=selection(s,pick);
  const count=s.count>1&&s.kind!=='order'?'選出 '+s.count+' 項。'+kinds[s.kind][1]:null;
  const density=s.groups.length>2||s.pins.reduce((n,[,t])=>n+t.length,0)>105||s.choices.join('').length>126;
  return `<section class="field studio ${show?'solved':'open'} ${density?'dense':''} ${ctx.q.figures?.length?'illustrated':''}" data-kind="${s.kind}">
    <div class="canvas">${source}${choices}</div>
    ${show?conclusion(s,pick):brief(s,count)}
    </section>`;
}

const lead={
  trace:'代入原句',match:'意思相符',cloze:'填入空格',contrast:'比較結果',order:'正確次序',
  infer:'推論',scope:'題目範圍',eliminate:'保留選項',syntax:'句法判斷',claim:'判斷'
};
function bridge(ctx,item){
  const pins=item.pins.filter(([,term])=>term!=='@image');
  const pieces=item.kind==='order'?item.keys.map(i=>item.choices[i]):pins.map(([,term])=>term);
  return `<div class="deduction" data-kind="${item.kind}">
    <div class="fragments">${pieces.map((value,i)=>`<span class="piece" data-beat="travel"><small>${item.kind==='order'?pad(i+1):e(cite(ctx.article,pins[i][0]))}</small>${e(value)}</span>`).join('')}</div>
    <div class="conclude" data-beat="rise">${icon('down')} ${lead[item.kind]}</div>
    <div class="response" data-beat="fill">${e(item.answer)}</div>
    <p data-beat="rise">${e(item.why)}</p>
    </div>`;
}
function prompt(ctx){
  const command=/\b(?:not given|not|except|one word|two words|three words|no more than [a-z]+ words|which|how|explain|why|evidence|examples?|based on|using|own words|copy|according to|paragraphs? \d+(?:[-–]\d+)?|[0-9]+ marks?)\b/gi;
  const text=ctx.q.prompt;
  const warning=sourceNotes[ctx.article.id]?.[ctx.q.number];
  return `<div class="task-frame"><div class="rubric" lang="en" data-beat="lift">${marked(text,[...new Set(text.match(command)||[])])}</div>
    ${explain(ctx.tr.prompt)}<div class="task-tools" data-beat="rise"><button type="button" data-action="paper">${icon('book')} 查看原題與選項</button>
    <span>${ctx.field.length} 個推理練習</span></div>${warning?'<p class="source-caveat">'+e(warning)+'</p>':''}</div>`;
}
function summary(ctx){
  const warning=sourceNotes[ctx.article.id]?.[ctx.q.number];
  return `<div class="summary-sheet">${ctx.field.map((s,i)=>`<button type="button" data-example="${i}" data-beat="rise"><b>${pad(i+1)}</b>
    <span>${e(s.title)}</span><strong>${e(s.answer)}</strong>${icon('next')}</button>`).join('')}
    ${warning?'<p class="source-caveat">'+e(warning)+'</p>':''}
    ${ctx.answers==null?'':'<details><summary>你的作答</summary>'+e(ctx.answers)+'</details>'}
    <button type="button" data-action="read-all">${icon('book')} 逐步研讀本題全部解說 · ${ctx.pages.length} 頁</button></div>`;
}
export function stepContent(ctx,s){
  switch(s.mode){
    case 'task': return prompt(ctx);
    case 'spot':return `<div class="proof-window">${clipping(ctx,s,s.j,true,true)}
      <div class="tally">${ctx.field[s.stop].groups.map((g,j)=>`<button type="button" data-spot="${ctx.field[s.stop].detail+j}" ${s.j===j?'aria-current="step"':''}>${pad(j+1)} · ${e(cite(ctx.article,g.p))}</button>`).join('')}</div></div>`;
    case 'bridge':return bridge(ctx,ctx.field[s.stop]);
    case 'summary':return summary(ctx);
    case 'map':{
      const rows=ctx.guide.filter(g=>g.mode==='line'&&g.p===s.p);
      const p=ctx.article.paragraphs[s.p-1];
      return `<div class="passage-map">${paragraphButton(ctx,s.p)}${(p.images||[]).map(picture).join('')}
      <div class="sentences">${rows.map((row,i)=>`<button type="button" data-line="${i}" data-beat="travel"><b>${pad(i+1)}</b><span>${e(row.short)}</span>${icon('next')}</button>`).join('')}</div></div>`;
    }
    case 'line':return `<div class="line-study">${paragraphButton(ctx,s.p,s.focus[0])}
        <div class="passage-copy" data-beat="lift" lang="en">${marked(s.en,s.focus)}</div>${explain(s.zh)}
        <div class="tally">${ctx.lines[s.p-1].map((row,i)=>`<button type="button" data-line="${i}" ${i===s.i?'aria-current="step"':''}>${pad(i+1)}</button>`).join('')}</div>
      </div>`;
    default:throw Error('Unknown course step '+s.mode);
  }
}
