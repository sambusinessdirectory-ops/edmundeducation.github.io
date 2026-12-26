// The course files contain coordinates and teaching decisions. The original
// question, book, passage and translations stay in the reading system.
import {blocks,normalize} from './course.mjs?v=1';
import {e,icon,pad,sourceGroup,marked} from './view.mjs?v=3';
export const kinds={
  trace:['追蹤指代','沿代詞讀回前文，把選項代入原句。'],
  contrast:['對照差異','對照兩邊的用字，找出改變意思的一處。'],
  claim:['核對陳述','把陳述和原文逐詞核對。留意相反證據和缺少資料的分別。'],
  syntax:['句法拆解','先找句子主幹，再檢查詞性和句意。'],
  scope:['界定範圍','圈出題目的限制，再核對原文的範圍。'],
  eliminate:['排除干擾','把每項放回原文，逐項檢查。'],
  infer:['從線索推斷','用文中的細節支持你的推論。'],
  order:['重組次序','按照題目要求，依次點選各項。'],
  match:['配對線索','比較題目和原文用字，選出意思相符的項目。'],
  cloze:['填入試讀','把選項放回空格，再讀完整句子。']
};
const categories={task:'讀懂題目',evidence:'原文證據',answer:'參考答案',reasoning:'逐步推理',traps:'拆解陷阱',technique:'答題技巧'};
export function cite(article,p){
  const line=article.paragraphs[p-1];
  const text=line.label.match(/Text\s*\d+/i)?.[0]||'';
  const num=line.label.match(/Paragraph\s*(\d+)/i)?.[1]||line.number||p;
  return (text?text+' · ':'')+'¶'+num;
}
export function paragraphLines(article,pairs){
  return article.paragraphs.map(({text,translation},j)=>{
    const en=text.split(/(?<=[?!.]"?) +|\n/);
    const zh=translation?.split(/(?<=[。！？]』?)(?!』|$)|\n/)||[];
    let i=0,k=0;
    const lines=(pairs[j+1]||en.map(()=>[1,1])).map(([a,b],index)=>{
      const row={en:en.slice(i,i+a).join(' '),zh:zh.slice(k,k+b).join(''),index};
      i+=a;k+=b;return row;
    });
    if(i!==en.length||zh.length&&k!==zh.length)throw Error('Passage alignment '+article.id+' ¶'+(j+1));
    return lines;
  });
}
function phrase(text){
  const trimmed=text.trim();
  return trimmed.length<63?trimmed:trimmed.slice(0,60).replace(/\s+\S*$/,'')+'…';
}
function related(lines,term){
  if(term==='@image')return [];
  const joined=normalize(lines.map(l=>l.en).join(' ')),start=joined.indexOf(normalize(term));
  if(start<0)throw Error('Unmatched evidence '+term);
  let pos=0;
  return lines.filter(l=>{
    const left=pos;
    pos+=normalize(l.en).length+1;
    return left<start+normalize(term).length&&pos-1>start;
  });
}
function makeGuide(article,course,lines){
  const out=[];
  course.paragraphs.forEach(([title,focus,note],j)=>{
    const p=j+1;
    const links=Object.values(course.lessons).flat().flatMap(a=>a[2]).filter(pin=>pin[0]===p&&pin[1]!=='@image').map(pin=>pin[1]);
    const page=String(course.passagePages[j]);
    out.push({p,page,title,note,focus:[focus],mode:'map',section:cite(article,p)});
    for(const {en,zh,index:i} of lines[j]){
      const keys=[...new Set([focus,...links].filter(t=>t&&normalize(en).includes(normalize(t))))];
      out.push({p,i,page,en,zh,mode:'line',title,short:phrase(en),section:cite(article,p),focus:keys});
    }
  });
  return out;
}
export function sectionLessons({article,analysis,course}){
  if(course.id!==article.id||analysis.articleId!==article.id||course.source!==analysis.sourceSha256||
      course.questionsVersion!==article.questionRevision)throw Error('Reading source mismatch');
  const lines=paragraphLines(article,course.pairs),guide=makeGuide(article,course,lines);
  return number=>{
    const idx=article.questions.findIndex(q=>q.number===number);
    const q=article.questions[idx],prefix='questions/'+idx+'/';
    const tr=Object.fromEntries(Object.entries(article.dseTranslation||{}).filter(([k])=>k.startsWith(prefix)).map(([k,v])=>[k.slice(prefix.length),v]));
    const source=analysis.questions.find(x=>x.number===number),pages=source.pages;
    const scenes=[{title:'讀題時要留意哪些限制？',mode:'task',page:String(pages[0]),section:'讀題',stop:0}];
    const field=course.lessons[number].map(([kind,title,pins,choices,correct,why,answer],i)=>{
      const keys=Array.isArray(correct)?correct:[correct];
      const page=String(course.pages[number][i]);
      const p=pins[0][0],focus=pins.filter(([ref])=>ref===p).map(([,s])=>s);
      const item={mode:'field',page,p,kind,section:kinds[kind][0],title,pins,choices,keys,why,answer,i,detail:scenes.length,count:keys.length,focus};
      const groups=new Map();
      for(const [ref,term] of pins){
        const match=related(lines[ref-1],term),key=ref+'-'+match.map(l=>l.index).join('.');
        if(!groups.has(key))groups.set(key,{p:ref,focus:[],match});
        groups.get(key).focus.push(term);
      }
      item.groups=Array.from(groups.values());
      for(const [j,group] of item.groups.entries()){
        scenes.push({...group,mode:'spot',section:item.section,title,page,stop:i,j});
      }
      scenes.push({mode:'bridge',section:item.section,title,page,stop:i,p,focus});
      return item;
    });
    scenes.push({mode:'summary',title:'把答案放回題目核對',page:String(pages.at(-1)),section:'核對答案',stop:field.length-1});
    return {article,analysis,series:true,q,tr,guide,lines,field,pages,source,scenes};
  };
}
export const sourceNotes={
 'dse-2023-a':{21:'原書總表列出 good example。第 280–301 頁亦示範如何用證據支持相反立場。'},
 'dse-2023-b1':{32:'第 28 頁註明文字稿缺圖。第 77–82 頁有逐項解釋，請同時核對原卷圖片。',45:'請把第 28 頁的配對與第 210–226 頁的例子和未選項一併核對。'},
 'dse-2024-b2':{48:'第 32 頁與第 99–100 頁有不同寫法。請按空格前後的詞語核對。',50:'第 33 頁與第 110、119 頁列出不同答案。請對照題目的指代關係。',62:'第 34 頁及第 233–235 頁對語氣的形容有別。請對照原文。'},
 'dse-2025-a':{15:'原書沒有獨立逐題解說。原文見第 27、190 頁。圖解中的推理為補充說明。'},
 'dse-2025-b2':{52:'原卷與解說引用的動詞形式有別，請按原題作答。'}
};
export function bookPages(analysis,lessons,whole){
  const numbers=whole?analysis.pages.slice(1).map(p=>p.number):[...new Set([...analysis.supplementaryPages.filter(p=>p>1),...lessons[0].pages])].sort((a,b)=>a-b);
  const owner=new Map(analysis.questions.flatMap(q=>(q.ownedPages||q.pages).map(p=>[p,q.number])));
  return numbers.flatMap(n=>{
    const page=analysis.pages[n-1],groups=blocks(page);
    const figures=(page.figures||[]).map(f=>({...f,src:analysis.assetBase+f.file}));
    if(analysis.articleId==='dse-2023-a'&&[102,107].includes(n)){
      figures.push({before:page.richBody[n===102?4:1],src:'reading-motion/table-23a-'+n+'.webp',alt:'Question 7 · Longer Story Forms / Flash Fiction'});
    }
    for(const image of figures){
      const index=groups.findIndex(rows=>rows.some(row=>image.before?row===image.before:row.top>image.top));
      const unit=[{figure:image,runs:[]}];
      if(index===-1)groups.push(unit);
      else{
        const rows=groups[index],cut=rows.findIndex(row=>image.before?row===image.before:row.top>image.top);
        groups.splice(index,1,...[rows.slice(0,cut),unit,rows.slice(cut)].filter(rows=>rows.length));
      }
    }
    const number=owner.get(n);
    const section=number?'Q'+number:'補充資料';
    const title=page.title?.length<=52?page.title:categories[page.category];
    const note=analysis.articleId==='dse-2025-b1'&&(n===59||n===60)?
      '原圖 E 畫的是用放大鏡觀察植物，對應 identifying。下方保留原書對 E 的不同描述，應圈的仍是 C 和 D。':'';
    return groups.map((group,i)=>({mode:'source',page:String(n),section,number,title:title||'原書第 '+n+' 頁',group,
      category:page.category,unit:i+1,count:groups.length,note}));
  });
}
export function sourceContent(ctx,s){
  const pic=s.group[0].figure;
  const groupText=s.group.map(row=>row.runs.map(r=>r.text).join('')).join(' ');
  const matches=[];
  for(const m of groupText.matchAll(/[a-zA-Z][a-zA-Z’',\- ]{14,}/g)){
    const terms=normalize(m[0]);
    if(terms.split(' ').length<3)continue;
    const p=ctx.article.paragraphs.findIndex(x=>normalize(x.text).includes(terms));
    if(p>=0&&!matches.some(x=>x.p===p+1))matches.push({p:p+1,terms});
  }
  const page=ctx.analysis.pages[+s.page-1];
  const links=matches.slice(0,3).map(({p,terms})=>`<button type="button" data-passage="${p}" data-terms="${e(terms)}">${icon('book')} ${e(cite(ctx.article,p))}</button>`).join('');
  return `<section class="folio ${s.category}"><div class="folio-head"><b>${s.section}</b>${categories[s.category]}<span>${links}</span></div>
    ${pic?`<img src="${e(pic.src)}" alt="${e(pic.alt)}">`:sourceGroup(s.group)}
    <details class="transcript"><summary>核對原書全文 · p. ${s.page}</summary><div>${e(page.text)}</div></details>
    <div class="folio-foot">${s.unit===s.count?'本頁完':'本頁續讀'} <span>${s.unit} / ${s.count}</span></div></section>`;
}
