// B1 reading. Excerpts are slices of the version-checked exam. A cue is
// [verbatim words, start in ms, colour role, optional destination key].
// The DOM for an unattempted stop contains no solution marks or key annotations.
import {label} from './course.mjs?v=1';
import {e,icon} from './view.mjs?v=2';

export function quotation(ctx,p,i,start,end){
  const row=ctx.lines[p-1]?.[i];
  if(!row)throw Error('Missing reading sentence '+p+'.'+i);
  const a=start?row.en.indexOf(start):0;
  const b=end?row.en.indexOf(end,a)+end.length:row.en.length;
  if(a<0||b<=a||(end&&b<end.length))throw Error('Invalid excerpt '+p+'.'+i);
  return {p,i,en:row.en.slice(a,b),zh:row.zh,head:a>0,tail:b<row.en.length};
}
// Match words once and preserve punctuation, including dashes and possessives.
export function annotate(text,marks,draw){
  const ranges=marks.map((m,j)=>{
    const word=Array.isArray(m)?m[0]:m;
    let a=-1,after=-1;
    do{
      a=text.indexOf(word,after+1);
      if(a<0||!word)throw Error('Missing evidence “'+word+'” in '+text);
      after=a;
    }while(/[a-z]$/i.test(word)&&/[a-z]/i.test(text[a+word.length]||'')||
           /^[a-z]/i.test(word)&&/[a-z]/i.test(text[a-1]||''));
    return {a,b:a+word.length,m,j};
  }).sort((a,b)=>a.a-b.a);
  let last=0,html='';
  for(const {a,b,m,j} of ranges){
    if(a<last)throw Error('Overlapping evidence in '+text);
    html+=e(text.slice(last,a))+draw(e(text.slice(a,b)),m,j);last=b;
  }
  return html+e(text.slice(last));
}
export function inked(html,[,at=120,role='gold',id='']){
  return `<mark class="pen ${role}" data-cue="pen" data-at="${at}"${id?' data-origin="'+e(id)+'"':''}>${html}</mark>`;
}
export const land=(id,html,at,cls='')=>`<span class="landing ${cls}" data-land="${e(id)}" data-at="${at}">${html}</span>`;
export const stamped=(text,at,css='')=>`<span data-cue="write" data-at="${at}" class="annotation ${css}">${e(text)}</span>`;
export function sourceLink(p,term,caption=label(p)){
  return `<button type="button" class="waypoint" aria-label="閱讀原文 ${e(label(p))}" data-passage="${p}" data-terms="${e(term)}">${icon('book')}${e(caption)}${icon('next')}</button>`;
}
// A short excerpt links to its whole paragraph and sentence-aligned translation.
// Do not attach a full-sentence translation to a shortened English extract.
export function extract(ctx,show,p,i,marks=[],opts={}){
  const {en,zh,head,tail}=quotation(ctx,p,i,opts.start,opts.end);
  const annotated=annotate(en,marks,(html,m,j)=>opts.token?opts.token(html,m,j):show?inked(html,m):html);
  const first=marks[0]?.[0]||en.split(' ').slice(0,3).join(' ');
  const t=opts.term||first;
  return `<div class="extract ${opts.cls||''}" data-source="${p}.${i}" data-start="${opts.at||0}">
    ${opts.bare?'':sourceLink(p,show?t:en.split(' ').slice(0,3).join(' '),opts.label)}
    <div class="original-line" lang="en">${head?'… ':''}${annotated}${tail?' …':''}</div>
    ${zh&&!head&&!tail&&!opts.compact?`<div class="zh" lang="zh-Hant">${e(zh)}</div>`:''}
    ${opts.note&&show?stamped(opts.note,opts.noteAt||760):''}</div>`;
}
