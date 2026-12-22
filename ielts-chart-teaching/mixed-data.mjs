// Panel letters follow the source order. A number selects a row within a
// panel/series. Only derived results are calculated, never the printed rates.
const fmt=n=>Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2});
const sign=n=>(n<0?'−':n>0?'+':'')+fmt(n);
const clean=n=>Math.round(n*1e6)/1e6;
const profiles=[
 null,
 [['會員年齡','2016 · 會員 %','兒童|13–17 歲|18–64 歲|65 歲以上','a','會員'],
  ['借閱類別','2016 · 借閱 %','兒童小說|兒童非小說|兒童 DVD|青少年類|成人小說|成人非小說|成人有聲書','b','借閱'],
  ['全年借閱','約數 · 次','', 'c','借閱次數']],
 [['上課地點','課程 %','私人舞蹈室|學校禮堂|學院舞蹈室|社區及其他','a','課程'],
  ['舞種與年齡','約數 · 人','芭蕾舞|踢踏舞|現代舞','bc','未滿 11 歲|11–16 歲']],
 [['經費來源','百萬英鎊','中央政府|地方稅|其他|總額','ab','2017|2018'],
  ['開支 · 2017','當年預算 %','薪酬|科技|樓宇及交通','c','2017'],
  ['開支 · 2018','當年預算 %','薪酬|科技|樓宇及交通','d','2018']],
 [['出口收入','約數 · 十億美元','石油產品|工程產品|寶石珠寶|農產品|紡織品','ab','2015|2016'],
  ['按年變化','2016 對 2015','石油產品|工程產品|寶石珠寶|農產品|紡織品','c','升跌幅']],
 [['入場人數','全年 · 人','翻新前|翻新後','a','訪客'],
  ['翻新前','問卷 %','非常滿意|滿意|不滿意|非常不滿|無回應','b','翻新前'],
  ['翻新後','問卷 %','非常滿意|滿意|不滿意|非常不滿|無回應','c','翻新後']]
];
// These are bar readings in the model essays. The unrounded original
// reconstructions and the source image remain available for comparison.
const estimates={1:{c10:21500},4:{a2:58,a5:26,b4:31}};
export function matrix(number,source){
 const profile=number>5?5:number>3?4:number,cells={},groups={};
 const panels=source.panels.map((p,k)=>{
  const [title,unit,names,letters,keys]=profiles[profile][k];
  const labels=names?names.split('|'):p.categories,series=keys.split('|');
  const weight=profile===4&&k===1?'rate':profile===3&&!k?'cost':p.kind==='bar'?'estimate':profile===5&&!k?'people':'share';
  const scale={rate:'%',share:'%',cost:'百萬英鎊',people:'人',estimate:['','次','人','','十億美元'][profile]}[weight];
  const rows=labels.map((label,r)=>({label,ids:[...letters].map((column,j)=>{
   const id=column+(r+1);
   const raw=p.kind==='pie'?p.values[r]:p.kind==='bar'?p.series[j].values[r]:p.rows[r][j+1];
   const value=estimates[profile]?.[id]??Number(String(raw).replace('%','').replace('−','-').replaceAll(',',''));
   if(!Number.isFinite(value))throw Error('Missing source value '+id);
   const text=weight==='rate'?sign(value)+'%':weight==='share'?value+'%':weight==='cost'?value.toFixed(1):fmt(value);
   (groups[column]??=[]).push(id);
   cells[id]={id,text,value,label,column,key:series[j],index:r,series:j,panel:k,scale,weight,
    color:p.kind==='pie'?r:p.kind==='bar'||weight==='cost'?j:0};
   return id;
  })}));
  if(p.kind==='pie'&&groups[letters].reduce((n,id)=>n+cells[id].value,0)!==100)throw Error('Check denominator');
  return {title,unit,series,kind:p.kind,rows,max:p.max,letters};
 });
 return {number,profile,panels,cells,groups,title:source.title};
}

const titles={read:'循序讀數',rank:'由高至低',low:'由低至高',sum:'同組相加',diff:'計算差額',fold:'比較倍數',above:'對照界線',rate:'相對增幅',cost:'同年預算 × 佔比',count:'逐項核對方向',join:'按同一類別配對',balance:'正面減負面',check:'核對總額'};
export function compile(d,program){
 return program.split(';').map(command=>{
  const [op,...args]=command.trim().split(/\s+/);
  const threshold=op==='above'?Number(args.pop()):null;
  const ids=args.flatMap(id=>id.endsWith('*')?d.groups[id[0]]:[id]);
  const entries=ids.map(id=>d.cells[id]);
  const [a,b]=entries;
  const same=entries.every(x=>x&&x.column===a.column);
  const approx=entries.some(x=>x.weight==='estimate');
  const percent=a.scale==='%';
  const unit=percent?'個百分點':a.scale;
  const bad=()=>{throw Error('Check mixed '+d.number+' · '+command)};
  if(!titles[op]||!a||!entries.every(Boolean)||new Set(ids).size!==ids.length)bad();
  if(!['cost','join'].includes(op)&&!entries.every(x=>x.scale===a.scale&&x.weight===a.weight))bad();
  let title=titles[op],formula='',result='',number=null,marks={},focus=[],caption=same?a.key:entries.every(x=>x.label===a.label)?a.label:d.panels[a.panel].title;
  const values=entries.map(x=>x.value),texts=entries.map(x=>x.text);
  const total=values.reduce((n,v)=>clean(n+v),0);
  const numeric=(v,display)=>{number=clean(v);result=display(number)};
  const base=approx?'約 ':'';
   switch(op){
  case 'read':
   formula=texts.join(' → ');result=base+a.scale;
   if(same&&ids.length===1)caption+=' · '+a.label;
   break;
  case 'rank':case 'low':{
   const sorted=[...values].sort((x,y)=>op==='rank'?y-x:x-y);
   entries.forEach(x=>{marks[x.id]=sorted.indexOf(x.value)+1;if(marks[x.id]===1)focus.push(x.id)});
   formula=focus.map(id=>labelFor(d.cells[id])).join('、');
   function labelFor(x){return !same&&entries.every(c=>c.label===a.label)?x.key:x.label}
   numeric(sorted[0],()=>base+d.cells[focus[0]].text+(percent?'':' '+a.scale));
   if(focus.length>1)title+=' · 並列';
   break;
  }
  case 'check':case 'sum':
   if(!same||entries.length<2||a.weight==='rate')bad();
   if(op==='check'){
    if(a.weight!=='cost'||clean(total-entries.at(-1).value)!==entries.at(-1).value)bad();
    formula=texts.slice(0,-1).join(' + ');number=entries.at(-1).value;focus=[ids.at(-1)];
   }else{formula=texts.join(' + ');number=total}
   if(percent&&entries.length>3)formula=values.join(' + ');
   result=base+fmt(number)+a.scale;
   break;
  case 'diff':case 'rate':case 'fold':
   if(ids.length!==2)bad();
   if(op==='diff'){
    formula=a.text+' − '+b.text;
    numeric(a.value-b.value,v=>base+sign(v)+' '+unit);
   }else{
    if(!b.value)bad();
    if(op==='rate'){
     formula='('+a.text+' − '+b.text+') ÷ '+b.text;
     numeric((a.value-b.value)/b.value*100,v=>'約 '+sign(v)+'%');
    }else{
     formula=a.text+' ÷ '+b.text;
     numeric(a.value/b.value,v=>(approx||!Number.isInteger(v)?'約 ':'')+fmt(v)+' 倍');
    }
   }
   if(same)caption=a.label+' / '+b.label;
   break;
  case 'above':
   if(!Number.isFinite(threshold)||ids.length!==1)bad();
   caption=a.key+' · '+a.label;
   formula=a.text+(a.value>threshold?' > ':a.value<threshold?' < ':' = ')+fmt(threshold)+(percent?'%':'');
   numeric(a.value-threshold,v=>base+sign(v)+' '+unit);
   break;
  case 'cost':
   if(ids.length!==2||a.weight!=='cost'||a.index!==3||a.key!==b.key||b.weight!=='share')bad();
   caption=a.key+' · '+b.label;formula=a.text+' × '+b.text;
   numeric(a.value*b.value/100,v=>'約 '+v.toFixed(1)+' 百萬英鎊');
   break;
  case 'count':
   if(!same||a.weight!=='rate')bad();
   formula=values.map(v=>v>0?'↑':v<0?'↓':'＝').join('　');
   number=values.filter(x=>x>0).length;
   result=number+' 升　'+values.filter(x=>x<0).length+' 跌';
   break;
  case 'join':
   if(!entries.every(x=>x.label===a.label)||ids.length!==3||entries.filter(x=>x.weight==='rate').length!==1)bad();
   caption=a.label;formula=texts.slice(0,-1).join(' → ');
   result=entries.at(-1).text+(entries.at(-1).weight==='rate'?'':' 十億美元');
   break;
  case 'balance':
   if(!same||ids.length!==4||d.profile!==5)bad();
   formula='('+values.slice(0,2).join('+')+') − ('+values.slice(2).join('+')+')';
   numeric(values[0]+values[1]-values[2]-values[3],v=>sign(v)+' 個百分點');
   break;
  }
  return {op,title,ids,marks,focus,threshold,caption,formula,result,number};
 });
}
