// Numeric cells always point back to a printed row and measure. A1 is the
// first numeric column, first row. Only the New York view transposes years.
// In Fairtrade C/D keep the source banana order, even when paired by country.
const formats={
 1:['紐約市人口','人 · 佔全市人口比例','項目','1800|1900|2000'],
 2:['公平貿易銷售額','百萬歐元','市場','1999|2004|1999|2004','英國|瑞士|丹麥|比利時|瑞典|瑞士|英國|比利時|瑞典|丹麥'],
 3:['城市地鐵','公里 · 每年載客容量（百萬人）','城市','完工年份|長度 km|年載客容量','倫敦|巴黎|東京|華盛頓|京都|洛杉磯'],
 4:['德國住宿晚數','百萬晚','年份','本地旅客|海外旅客'],
 5:['全球手機銷售','市場份額（%）','製造商','2005|2006','Nokia|Motorola|Samsung|Sony Ericsson|LG|BenQ Mobile|其他合計|總計'],
 6:['評為「非常好」','一年級學生佔比','課程','課前資訊|教學質素|導師支援|印刷資源|其他資源','經濟學|法律|商科'],
 7:['國際旅客到訪','百萬人次 · 表列變幅','目的地','2009|2010|變幅','法國|美國|西班牙|英國|意大利|土耳其|中國|德國|香港'],
 8:['女性管理人員 · 2006','佔該職級比例','職級','金融|製造|資訊科技|酒店款待','經理|行政人員|行政總裁'],
 9:['三種主食','卡路里／人／日','國家','米|小麥|玉米','柬埔寨|波蘭|埃及|墨西哥'],
 10:['中學類別','學生佔比','學校','2000|2005|2009','專科|文法|志願控制|社區'],
 11:['每日最低用水量','每人費用 · 佔平均日薪比例','國家','美仙|日薪佔比','坦桑尼亞|烏干達|巴基斯坦|英國|美國']
};
const alpha='ABCDE';
export const fmt=n=>Number(n.toFixed(6)).toLocaleString('en-US',{maximumFractionDigits:6}).replace('-','−');
export function matrix(n,source){
 const [title,unit,stub,labels,short]=formats[n];
 const cols=labels.split('|'),cells={};
 const panels=source.panels||[source];
 const names=short?.split('|');
 const tables=[];
 function add(name,rows,offset=0){
  const keys=rows.map(([label,...values],r)=>{
   const row=names?.[r+(offset?5:0)]||String(label);
   const ids=values.map((v,j)=>{
    const c=j+offset,key=alpha[c]+(r+1);
    const num=Number.parseFloat(String(v).replace('−','-'));
    if(!Number.isFinite(num))throw Error('Missing table cell '+key);
    const kind=n===1?[0,1,3].includes(r)?'人':'%':n===2?'百萬歐元':n===3?['年','公里','百萬人／年'][j]:
     n===4?'百萬晚':n===7&&j!==2?'百萬人次':n===9?'卡路里':n===11&&!j?'美仙':'%';
    const raw=String(v).replace(' cents','');
    const text=kind==='年'?raw:kind==='%'?raw.replace('%','')+'%':fmt(num);
    cells[key]={key,num,text,unit:kind,row,col:cols[c],label:String(label),name,r,c};
    return key;
   });
   return {row,label,ids};
  });
  tables.push({name,rows:keys});
 }
 if(n===1){
  const years=panels[0].rows.map(([year])=>year);
  if(years.join('|')!==labels)throw Error('Unmatched years');
  const byYear=(p,column)=>years.map(y=>panels[p].rows.find(row=>row[0]===y)[column]);
  add('',[['全市人口',...byYear(0,1)],['曼哈頓人數',...byYear(1,1)],['曼哈頓佔比',...byYear(1,2)],
   ['其餘四區人數',...byYear(2,1)],['其餘四區佔比',...byYear(2,2)]]);
 }else panels.forEach((p,i)=>add(n===2?['咖啡','香蕉'][i]:'',p.rows,i*2));
 return {n,title,unit,stub,cols,tables,cells};
}

const actions={rank:'由高至低',low:'由小至大',read:'逐項讀數',diff:'後項 − 前項',path:'後項 − 前項',gain:'按增減排序',ratio:'前項 ÷ 後項',rate:'差額 ÷ 原值',share:'部分 ÷ 全體',sum:'兩項相加',total:'合計',range:'最大 − 最小',match:'按國家配對',above:'原值 − 界線'};
function select(d,selector){
 const [,columns,rows]=/^([A-E]+)(\*|[1-9]+)$/.exec(selector)||[];
 if(!rows)throw Error('Bad selector '+selector);
 return [...columns].flatMap(col=>{
  const indices=rows==='*'?Object.keys(d.cells).filter(k=>k[0]===col).map(k=>k[1]):[...rows];
  return indices.map(i=>{
   const cell=d.cells[col+i];
   if(!cell)throw Error('Missing '+d.n+' '+col+i);
   return cell;
  });
 });
}
function signed(n){return (n>0?'+':'')+fmt(n)}
function quotient(n,unit='倍'){
 const v=+n.toFixed(2);
 return (Math.abs(n-v)>1e-7?'≈ ':'')+fmt(v)+unit;
}
// An operation is a full sweep or a single calculation. Semicolons separate
// passes, e.g. rank A*;diff A* B*. The ledger is computed, never a text image.
function pass(d,expr){
 const [op,x,y]=expr.trim().split(/ +/);
 if(!actions[op])throw Error('Unknown operation '+op);
 const threshold=op==='above'?Number(y):null;
 const a=select(d,x),b=y&&threshold===null?select(d,y):[];
 const combined=['total','range'].includes(op),sorted=['rank','low','gain'].includes(op);
 const across=a.every(c=>c.r===a[0].r)&&a.length>1;
 const groups=combined?[a]:op==='path'?a.slice(1).map((v,i)=>[a[i],v]):
  a.map((v,i)=>b.length?[v,op==='match'?b.find(other=>other.label===v.label):b[i]]:[v]);
 if(!groups.length||b.length&&a.length!==b.length)throw Error('Incomplete '+expr);
 const labelOf=c=>c.name?c.name+' '+c.col:c.col;
 const axis=across?a[0].row:labelOf(a[0]);
 const sameRow=a[0].row===b[0]?.row;
 const title=op==='match'?'咖啡 · 香蕉':op==='path'||!b.length?axis:
   a.length===1&&!sameRow&&a[0].col===b[0].col?axis:
   (across||a.length===1&&!sameRow&&a[0].col!==b[0].col)?'逐項比較':labelOf(a[0])+' → '+labelOf(b[0]);
 const entries=groups.map(group=>{
  const [v,w]=group;
  if(group.some(c=>!c||c.unit!==v.unit))throw Error('Incompatible measures '+expr);
  const nums=group.map(c=>c.num),[m,n]=nums;
  const diff=n-m;
  const unit=v.unit==='%'?'個百分點':v.unit;
  let number=m,result=v.text,calc='',measure=v.unit;
  let label=across?v.col:v.row;
  if(op==='path'||(w&&!combined&&v.row!==w.row&&op!=='match'))label=across||v.row===w.row?v.col+' → '+w.col:v.row+' → '+w.row;
  if(w&&!combined&&v.row===w.row&&a.length===1)label=v.row;
  if(w&&across&&op!=='path'&&!combined)label=v.col;
  if(op==='above'){
   number=m-threshold;calc=fmt(m)+' − '+fmt(threshold);result=signed(number);measure=unit;
  }
  if(op==='match'){result=v.text+' / '+w.text}
  if(['diff','gain','path'].includes(op)){
   number=+diff.toFixed(6);result=signed(number);measure=unit;calc=fmt(n)+' − '+fmt(m);
  }
  if(op==='sum'){number=m+n;result=fmt(number);calc=fmt(m)+' + '+fmt(n)}
  if(op==='ratio'||op==='share'||op==='rate'){
   if(op==='rate'?!m:!n)throw Error('Zero base '+expr);
   number=op==='rate'?diff*100/m:op==='share'?m*100/n:m/n;
   measure=op==='ratio'?'倍':'%';
   result=quotient(number,measure);
   calc=op==='rate'?'('+fmt(n)+' − '+fmt(m)+') ÷ '+fmt(m):fmt(m)+' ÷ '+fmt(n);
   if(op!=='ratio')calc+=' × 100';
  }
  if(combined){
   label=axis;
   if(op==='range'){
    number=Math.max(...nums)-Math.min(...nums);measure=unit;
    calc=fmt(Math.max(...nums))+' − '+fmt(Math.min(...nums));
   }else{number=nums.reduce((s,v)=>s+v,0);calc=nums.map(fmt).join(' + ')}
   result=fmt(number);
  }
  if(!Number.isFinite(number))throw Error('Invalid operation '+expr);
  return {keys:group.map(c=>c.key),label,calc,result,number,measure};
 });
 const scale=entries[0].measure;
 if(entries.some(e=>e.measure!==scale))throw Error('Mixed columns '+expr);
 const ordered=sorted?[...entries].sort((u,v)=>(op==='low'?1:-1)*(u.number-v.number)):entries;
 if(sorted)entries.forEach(e=>{
  e.place=ordered.indexOf(e);
  e.rank=ordered.findIndex(v=>v.number===e.number)+1;
 });
 const winners=entries.filter(e=>e.rank===1).flatMap(e=>e.keys);
 const growth=d.n===7&&a[0].c===2;
 const heading=across&&b.length?a[0].row+' → '+b[0].row:title;
 if(!actions[op]||!entries.every(e=>e.keys.length>0))throw Error('Incomplete comparison '+expr);
 return {expr,op,title:heading,action:actions[op],scale,entries,winners,sorted,growth};
}
export function compile(d,program){
 return program.split(';').map(expr=>pass(d,expr));
}
