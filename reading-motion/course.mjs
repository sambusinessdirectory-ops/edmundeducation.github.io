// Coordinates always refer to the original 2025 B1 datasets. No student text is sent to the CDN.
export const articleId='dse-2025-b1';
export const loc=n=>n<=8?[2,n]:n<=14?[3,n-8]:[4,n-14];
export const label=n=>{const [t,p]=loc(n);return `Text ${t} · ¶${p}`};
export const expand=range=>{
  const [a,b=a]=range.split('-').map(Number);
  return Array.from({length:b-a+1},(_,i)=>a+i);
};
const compact=s=>s.replace(/\s+/g,' ').trim();
export function sentences(article){
  return article.paragraphs.map(({text,translation},i)=>{
    const lines=text.split(/(?<=[?!.]"?) +|\n/);
    const zh=translation?.split(/(?<=[。！？]』?)(?!』|$)|\n/)||[];
    // The supplied translation sometimes joins adjacent statements, or expands a memory.
    if(i===9 && zh.length===6) zh.splice(0,2,zh.slice(0,2).join(''));
    if(i===13) lines.splice(1,3,lines.slice(1,4).join(' '));
    if(i===21) lines.splice(0,2,lines.join(' '));
    return lines.map((en,index)=>({en,zh:zh.length===lines.length?zh[index]:'',index}));
  });
}
export function partText(q,i,tr){
  const part=q.parts[i],row=q.tables?.[0].rows;
  let text=part.label,path=`parts/${i}/label`;
  if(q.number===34){text=q.prompt;path='prompt'}else if(q.number===23||q.number===42){
    const r=i+(q.number===23?2:1);
    text=row[r][0].text;path=`tables/0/rows/${r}/0/text`;
  }else if(q.number===26){text=q.context;path='context'}
  else if(q.number===35){
    const c=Math.max(0,i-1);
    text=row[1][c].text;path=`tables/0/rows/1/${c}/text`;
  }
  return {en:text,zh:tr[path]||'',index:i};
}
export function align(lines,terms){
  for(let i=0;i<lines.length-1;i++){
    const pair=lines.slice(i,i+2);
    if(!lines.some(row=>terms.every(term=>row.en.includes(term))) && terms.every(term=>pair.some(row=>row.en.includes(term))))
      return {en:pair.map(row=>row.en).join(' '),zh:pair.map(row=>row.zh).join(''),index:i};
  }
  const target=lines.find(line=>terms.every(term=>line.en.includes(term)));
  if(!target) throw Error('Source alignment failed: '+terms.join(', '));
  return target;
}
export function prepare({article,analysis,course,number}){
  if(article.id!==articleId||analysis.articleId!==articleId||analysis.sourceSha256!==course.source ||
     article.questionRevision!==course.questionsVersion)throw Error('Source revision mismatch');
  const idx=article.questions.findIndex(q=>q.number===number);
  const q=article.questions[idx],prefix='questions/'+idx+'/';
  const tr=Object.fromEntries(Object.entries(article.dseTranslation||{}).filter(([k])=>k.startsWith(prefix)).map(([k,v])=>[k.slice(prefix.length),v]));
  const pages=analysis.questions.find(x=>x.number===number).pages;
  const lines=sentences(article);
  const guide=course.guide.map((step,i)=>{
    if(step.mode==='map')return step;
    const row=lines[step.p-1][step.i];
    return {...step,...row,focus:step.arg.split(';')};
  });
  let section='讀題';
  const scenes=course.lessons[number].map(s=>{
    let detail={};
    const [key,...focus]=s.arg.split('~');
    switch(s.mode){
      case 'task':detail={en:q.prompt,zh:tr.prompt,focus:s.arg.split(';')};break;
      case 'part':section='('+['i','ii','iii','iv','v','vi'][+key-1]+')';detail={...partText(q,+key-1,tr),focus};break;
      case 'speech':{
        const i=q.figures.findIndex(f=>f.alt.startsWith(key+'.'));
        detail={en:q.figures[i].alt,zh:tr['figures/'+i+'/alt'],focus,figure:i};break;
      }
      case 'seek':case 'look':detail={...align(lines[+key-1],focus),p:+key,focus};break;
      case 'result':section='核對答案';break;
      case 'skill':section='技巧';break;
    }
    return {...s,section,...detail};
  });
  return {q,tr,scenes,guide,pages,lines,article,analysis};
}
export function blocks(page){
  const rows=page.richBody||[];
  const groups=[];
  let length=0;
  for(const row of rows){
    const line=row.runs.map(r=>r.text).join('');
    const prev=groups.at(-1);
    if(!prev||prev.length>=5||length+line.length>197||(row.gap>15&&length>36)){
      groups.push([]);length=0;
    }
    groups.at(-1).push(row);length+=line.length;
  }
  if(!rows.length&&page.body.length) return page.body.map(text=>[{runs:[{text}]}]);
  return groups;
}
export const normalize=compact;
