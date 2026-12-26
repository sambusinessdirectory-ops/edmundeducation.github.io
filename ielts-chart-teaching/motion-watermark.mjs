// Only opaque codes are drawn. No login data enters the lesson or CDN.
const hk=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Hong_Kong',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
export async function issueMark(rpc,lesson,classic=false){
 const ticket=await rpc(lesson,classic);
 const start=Date.parse(ticket?.started);
 if(!/^[A-F0-9]{10}$/.test(ticket?.account)||!/^[A-F0-9]{12}$/.test(ticket?.playback)||!Number.isFinite(start))throw Error('Missing lesson watermark');
 return {lesson,classic,start,at:performance.now(),account:ticket.account,playback:ticket.playback,enhanced:ticket.enhanced===true};
}
export function protect(dialog,mark){
 const notes=dialog.querySelector('.ml-notes');
 const counter=dialog.querySelector(mark.classic?'footer span':'.ml-index span');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const layers=[dialog,notes].filter(Boolean).map(host=>{
  const layer=document.createElement('aside');
  layer.className='lesson-watermark'+(mark.enhanced?' enhanced':'');
  layer.setAttribute('aria-hidden','true');
  layer.inert=true;
  const copies=Array.from({length:mark.enhanced?9:4},()=>{
   const item=document.createElement('span');
   layer.append(item);return item;
  });
  const badge=document.createElement('span');
  badge.className='lesson-stamp';
  layer.append(badge);
  return {host,layer,copies,badge};
 });
 let slot=-1,x,y;
 function update(){
  if(!dialog.open)return;
  const elapsed=performance.now()-mark.at;
  const next=Math.floor(elapsed/23000);
  if(slot!==next){
   slot=next;
   x=.17+.66*Math.random();y=.18+.5*Math.random();
  }
  const step=counter.textContent.split('·').at(-1).split('/')[0].trim();
  // A continuous reading session can change question and playback ticket in place.
  const code='EDU-'+mark.account+' · '+mark.playback;
  const ref=code+' · '+mark.lesson+(mark.classic?'C':'')+' / '+step;
  const stamp=hk.format(mark.start+elapsed).replace(',','')+' HKT';
  for(const {host,layer,copies,badge} of layers){
   if(!host.open)continue;
   if(layer.parentNode!==host)host.append(layer);
   layer.style.top=host.scrollTop+'px';
   layer.style.height=host.clientHeight+'px';
   for(const item of copies)if(item.textContent!==ref)item.textContent=ref;
   badge.textContent=ref+' · '+stamp;
   const inset=badge.offsetWidth/2+5;
   badge.style.left=Math.max(inset,Math.min(layer.clientWidth-inset,x*layer.clientWidth))+'px';
   badge.style.top=y*100+'%';
   layer.classList.toggle('moving',!reduced.matches&&slot>0);
  }
 }
 const observer=new MutationObserver(update);
 observer.observe(counter,{childList:true,subtree:true,characterData:true});
 const resize=new ResizeObserver(update);
 for(const {host} of layers){
  observer.observe(host,{attributes:true,attributeFilter:['open','class'],childList:true});
  resize.observe(host);
  host.addEventListener('scroll',update,{passive:true});
 }
 const timer=setInterval(update,1000);
 dialog.addEventListener('close',()=>{
  clearInterval(timer);observer.disconnect();resize.disconnect();
  for(const {host,layer} of layers){host.removeEventListener('scroll',update);layer.remove()}
 },{once:true});
 update();
}
