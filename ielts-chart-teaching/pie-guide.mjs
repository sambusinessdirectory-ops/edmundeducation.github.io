// One screen for the question's scope. Comparisons read the very same panels as the pies.
export const brief=(...rows)=>({type:'brief',rows});
export const scan=(ids,headings,mode='values',rule)=>({type:'scan',ids,headings,mode,rule});
export const survey=(ids,reveal)=>({type:'wheels',ids,focus:null,reveal});
export const ranked=(ids,focus='max',leader)=>({type:'wheels',ids,focus,leader,stagger:Math.min(420,1600/ids.length)});
const number=n=>String(Math.round(n*10)/10);
const signed=n=>n>0?'+'+number(n):n<0?'−'+number(-n):'0';
const operation={
 values:{},
 gap:{label:'差距',compute:([a,b])=>Math.abs(b-a),format:number},
 delta:{label:'相差',compute:([a,b])=>b-a,format:signed},
 change:{label:'變化',compute:([a,b])=>b-a,format:signed},
 path:{label:'走勢',compute:([a,b,c])=>[b-a,c-b].map(d=>d>0?'↗':d<0?'↘':'→').join(' '),format:v=>v}
};
function selected(rule,row,rows){
 switch(rule){
  case 'largest':return Math.abs(row.result)===Math.max(...rows.map(r=>Math.abs(r.result)));
  case 'highest':return row.result===Math.max(...rows.map(r=>r.result));
  case 'rise':return row.result>0;
  case 'fall':return row.result<0;
  case 'flat':return row.result===0;
  case 'twice':return row.values[1]===2*row.values[0]&&row.values[0]>0;
  case 'steadyFall':return row.result==='↘ ↘';
  case 'sameStart':return rows.some(other=>other!==row&&other.values[0]===row.values[0]);
  case 'lastTie':return rows.some(other=>other!==row&&other.values.at(-1)===row.values.at(-1));
  default:return false;
 }
}
export function guideArt(g,panels,keys,percent=number){
 if(g.type==='brief')return `<div class="ml-brief">${g.rows.map(([heading,copy])=>
  `<div class="ml-term"><div class="ml-caption">${heading}</div><div lang="en">${copy}</div></div>`).join('')}</div>`;
 const op=operation[g.mode];
 const rows=keys.map((name,i)=>{
  const values=g.ids.map(id=>panels[id].values[i]);
  return {name,values,result:op.compute?.(values)};
 });
 const unit=op.compute&&g.mode!=='path'?'（百分點）':'';
 return `<table class="ml-scan" aria-label="逐項比較">
  <thead><tr>${g.headings.map(h=>`<th scope="col">${h}</th>`).join('')}${op.label?`<th scope="col">${op.label}<small>${unit}</small></th>`:''}</tr></thead>
  <tbody>${rows.map((row,i)=>`<tr class="age${i}${selected(g.rule,row,rows)?' is-match':''}">
   <th scope="row"><span class="ml-age">${row.name}</span></th>
   ${row.values.map(value=>`<td>${percent(value)}%<i aria-hidden="true" style="width:${value}%"></i></td>`).join('')}
   ${op.compute?`<td class="ml-result">${op.format(row.result)}</td>`:''}</tr>`).join('')}</tbody></table>`;
}
