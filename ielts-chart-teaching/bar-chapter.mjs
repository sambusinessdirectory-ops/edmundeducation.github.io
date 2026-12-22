// This prelude is part of the destination timeline. Pausing, speed, seeking
// and cancelling use the lesson clock, without another stop in the index.
export function chapterIntro(dialog,base,from,to,chapters,goals){
 const el=document.createElement('div'),nav=dialog.querySelectorAll('nav button');
 const [,name,zh]=chapters[to],length=1780;
 el.className='bc-chapter';
 el.innerHTML=`<div role="status"><small>${String(to+1).padStart(2,'0')}　／　${zh}</small>
 <strong>${name}</strong><i></i><p>${goals[to]}</p></div>
 <button data-do="skip">略過動畫　→</button>`;
 dialog.querySelector('.ml-scroll').append(el);
 const animations=[];
 function add(node,frames,delay,duration){
  const a=node.animate(frames,{duration,delay,fill:'both',easing:node===el?'linear':'cubic-bezier(.25,.75,.25,1)'});
  a.pause();a.currentTime=0;animations.push(a);
 }
 const x=(from<to?1:-1)*24;
 const rect=i=>nav[i].getBoundingClientRect();
 const rail=document.createElement('i');
 rail.className='bc-nav-rail';nav[to].append(rail);
 const dx=rect(from).left-rect(to).left+(rect(from).width-rect(to).width)/2;
 add(rail,[{transform:'translateX('+dx+'px)'},{transform:'none',offset:.62},{opacity:0}],0,1440);
 add(el,[{opacity:1,offset:0},{opacity:1,offset:.78},{opacity:0}],0,length);
 for(const [i,node] of [...el.firstChild.children].entries()){
  add(node,[{opacity:0,transform:node.tagName==='I'?'scaleX(0)':'translateX('+x+'px)'},{opacity:1,transform:'none'}],i*100,490);
 }
 function remove(){
  if(!el.isConnected)return;
  if(el.contains(document.activeElement))nav[to].focus({preventScroll:true});
  el.remove();rail.remove();
  for(const a of animations)a.cancel();
 }
 return {lead:length,duration:length+base.duration,seek(t){
  if(t<length){for(const a of animations)a.currentTime=t;return;}
  remove();base.seek(t-length);
 },stop(){remove();base.stop()}};
}
