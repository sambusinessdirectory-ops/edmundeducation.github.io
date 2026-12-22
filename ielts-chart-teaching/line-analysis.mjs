// A coordinate is [series, observed date index]. Never infer an observation
// from a connector. Reconstruction numbers retain their original precision.
import {reconstructions} from './reconstructions.mjs?v=20261101-5';

export const fmt=x=>Number(x.toFixed(3)).toLocaleString('en-US').replace('-','−');
const signed=v=>(v>0?'+':'')+fmt(v);
const par=x=>x<0?'('+fmt(x)+')':fmt(x);
const indexes=a=>a.map((_,i)=>i);
const ticks=[[10],[10],[1],[1000],[20,20],[.5],[2],[5],[20]];

export function lineData(number,{labels,units}){
 const source=reconstructions['T1-'+String(number+8).padStart(3,'0')];
 const panels=(source.panels||[source]).map(({min,max},i)=>({min,max,tick:ticks[number-1][i],unit:units[i]}));
 const groups=source.panels||[source], dates=groups[0].categories;
 const series=groups.flatMap((p,panel)=>p.series.map(({name,values})=>({panel,name,values:[...values]})));
 if(series.length!==labels.length||series.some(r=>r.values.length!==dates.length||!r.values.every(Number.isFinite)))throw Error('Bad line material '+number);
 // Read directly from the source markers. Leave the shared worksheet unchanged.
 if(number===1)series[3].values[3]=35;
 if(number===2)series[3].values[0]=13;
 const forecast=number===2?2020:number===8?2008:null;
 const times=dates.map((s,i)=>number===3?i:Number(s));
 const captions=dates.map((v,i)=>number===3?(i+1)+'月':v);
 const x=year=>100*(year-times[0])/(times.at(-1)-times[0]);
 return {number,labels,panels,series,dates:captions,forecast,cut:forecast?x(forecast):null,
  positions:times.map(x),future:times.map(t=>!!forecast&&t>forecast)};
}

const titles={r:'同一期排位',t:'按期讀值',d:'終點減起點',v:'最高減最低',s:'逐段量度',g:'同期差距',a:'核對總數',x:'期末除以期初',p:'分項除以總數'};
function span(code,all){
 if(code==='*')return indexes(all);
 if(code.includes('-')){
  const [a,b]=code.split('-').map(x=>parseInt(x,12));
  return indexes(all).filter(i=>i>=a&&i<=b);
 }
 return Array.from(code,s=>parseInt(s,12));
}

// Each command expands to a sequence of visible operations. Letters a and b
// are date indices 10 and 11. Example: r*:05 d12:05 ranks every series at
// dates 0 and 5, then measures that interval separately for series 1 and 2.
export function operations(d,program){
 const {labels,dates,series,panels}=d;
 const value=([s,t])=>series[s].values[t];
 const when=t=>dates[t]+(d.future[t]?' 預測':'');
 const out=[];
 for(const cmd of program.split(' ')){
  const op=cmd[0],[ss,tt]=cmd.slice(1).split(':');
  const ids=span(ss,series),times=span(tt,dates);
  if(!titles[op]||!times.length||!ids.length||ids.some(i=>!series[i])||times.some(t=>!dates[t]))throw Error('Invalid operation '+cmd);
  if('rgap'.includes(op)&&new Set(ids.map(i=>series[i].panel)).size>1)throw Error('Mixed scales '+cmd);
  const put=(coords,tag,formula='',trail=[])=>{
   if(!coords.every(c=>Number.isFinite(value(c))))throw Error('Undefined point '+cmd);
   const duration=op==='r'?1540:op==='t'?1090:2180;
   out.push({op,coords,tag,title:titles[op],formula,trail,duration});
  };
  if(op==='t'||op==='r'){
   for(const [k,t] of times.entries()){
    const coords=ids.map(i=>[i,t]);
    if(op==='r')coords.sort((a,b)=>value(b)-value(a));
    put(coords,when(t),'',k?ids.map(i=>[i,times[k-1],t]):[]);
   }
  }else if('gap'.includes(op)){
   if(ids.length!==2)throw Error(cmd);
   for(const t of times){
    const coords=ids.map(i=>[i,t]),[a,b]=coords.map(value);
    const suffix=d.number===2||d.number===3?' 百分點':'';
    const calc=op==='g'?fmt(a)+' − '+par(b)+' = '+signed(a-b)+suffix:
     op==='p'?fmt(a)+' ÷ '+fmt(b)+' = '+fmt(a/b*100)+'%':
     fmt(a)+' + '+fmt(b)+' = '+fmt(a+b);
    if(op==='a'){
     const total=[2,t];
     if(d.number!==6||Math.abs(value(total)-a-b)>.001)throw Error('Total mismatch');
     coords.push(total);
    }
    put(coords,when(t),calc);
   }
  }else for(const s of ids){
   const row=series[s].values;
   const difference=(i,j)=>{
    const a=row[i],b=row[j],unit=panels[series[s].panel].unit;
    const suffix=unit.includes('%')?' 百分點':'';
    if(op==='x'&&!a)throw Error('Zero divisor');
    const formula=op==='x'?fmt(b)+' ÷ '+fmt(a)+' ≈ '+fmt(Math.round(100*b/a)/100)+' 倍':
      fmt(b)+' − '+par(a)+' = '+(op==='v'?fmt(b-a):signed(b-a))+suffix;
    put([[s,i],[s,j]],labels[s],formula,[[s,Math.min(i,j),Math.max(i,j)]]);
   };
   if(op==='s'){
    for(let k=1;k<times.length;k++)difference(times[k-1],times[k]);
   }else if(op==='v'){
    const vs=times.map(i=>row[i]);
    const low=Math.min(...vs),high=Math.max(...vs);
    difference(times[vs.indexOf(low)],times[vs.lastIndexOf(high)]);
   }else{
    if(times.length!==2)throw Error('Two dates needed '+cmd);
    difference(...times);
   }
  }
 }
 // Keep the rival calculations visible together after individual readings.
 // Only compare like units and matching intervals (or full ranges).
 const last=out.at(-1);
 if(['d','v'].includes(last.op)){
  const group=[];
  for(const item of out.slice().reverse()){
   if(item.op!==last.op||series[item.coords[0][0]].panel!==series[last.coords[0][0]].panel||
    group.some(b=>b.tag===item.tag)||item.op==='d'&&item.coords.some((c,i)=>c[1]!==last.coords[i][1]))break;
   group.unshift(item);
  }
  if(group.length>1){
   const title=last.op==='v'?'波幅':'淨變化';
   const unit=panels[series[last.coords[0][0]].panel].unit;
   const parts=group.map(({coords,tag,formula})=>({s:coords[0][0],tag,formula,
    result:(last.op==='d'?signed:fmt)(value(coords[1])-value(coords[0]))}));
   out.push({op:'recap',title,tag:unit.includes('%')?'百分點':unit,parts,
    coords:group.flatMap(b=>b.coords),duration:2300,trail:group.flatMap(b=>b.trail)});
  }
 }
 return out;
}
export function describe(d,m){
 const {coords,op}=m;
 const v=([s,t])=>d.series[s].values[t];
 return coords.map(([s,t],i)=>{
  const rank=op==='r'?1+coords.filter(c=>v(c)>v([s,t])).length:null;
  const same=rank&&coords.some((c,j)=>j!==i&&v(c)===v([s,t]));
  const key='sxvd'.includes(op)?d.dates[t]+(d.future[t]?' 預':''):d.labels[s];
  return {s,t,key,rank,same,value:fmt(v([s,t])),unit:d.panels[d.series[s].panel].unit};
 });
}
