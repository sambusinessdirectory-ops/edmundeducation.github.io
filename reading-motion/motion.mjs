// All animation belongs to one step. Finish, pause and speed changes use the same clock.
const base={opacity:1,transform:'none'};
const frames={
 lift:[{opacity:0,transform:'translateY(12px)'},base],
 travel:[{opacity:0,transform:'translateX(-16px)'},base],
 zoom:[{opacity:0,transform:'scale(.74)'},{opacity:1,transform:'scale(1.025)',offset:.8},base],
 ink:[{backgroundSize:'0% 42%',color:'#103e34'},{backgroundSize:'100% 42%',color:'#007857'}],
 draw:[{opacity:0,strokeDashoffset:'1'},{opacity:1,strokeDashoffset:'0'}],
 fill:[{opacity:0,transform:'translateY(-12px)',color:'#84600b'},base],
 rise:[{opacity:0,transform:'translateY(6px)'},base],
 dim:[{background:'rgba(255,255,255,0)'},{background:'rgba(255,255,255,.82)'}],
 ring:[{opacity:0,transform:'scale(1.15)'},base],
};
export function playScene(root,{speed,reduced,section,prior,done}){
  const animations=[];
  let end=0,dead=false;
  function add(el,keys,start,duration){
    if(!el||!el.animate||reduced)return;
    const a=el.animate(keys,{duration,delay:start,fill:'backwards',easing:'cubic-bezier(.2,.76,.22,1)'});
    a.playbackRate=speed;animations.push(a);
    end=Math.max(end,start+duration);
  }
  const target=root.querySelector('.center');
  let wait=section?510:70;
  const badge=root.querySelector('.chapter');
  if(section)add(badge,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'scale(1.05)',offset:.45},base],0,650);
  add(root.querySelector('h2'),frames.rise,section?290:0,370);
  // Carry a repeated sentence/scope directly to its new position.
  const next=target.querySelector('.en');
  const same=next&&prior&&prior.text===next.textContent;
  if(same){
    const box=next.getBoundingClientRect(),x=prior.x-box.x,y=prior.y-box.y;
    add(next,[{transform:`translate(${x}px,${y}px)`},base],0,460);
    wait=350;
  }
  let previousPair;
  for(const el of target.querySelectorAll('[data-beat]')){
    if(el===next&&same)continue;
    const effect=el.dataset.beat;
    if(effect==='rise'&&!el.textContent.trim()&&!el.children.length)continue;
    if(el.closest('.pair')!==previousPair){
      previousPair=el.closest('.pair');
      if(previousPair)add(previousPair,[{backgroundColor:'transparent'},{backgroundColor:'#e0f3e8',offset:.62},{backgroundColor:'transparent'}],wait,850);
    }
    const duration=effect==='ink'?520:effect==='draw'?410:effect==='dim'?500:460;
    add(el,frames[effect],wait,duration);
    wait+=effect==='draw'?250:effect==='ink'?340:effect==='dim'?100:effect==='rise'?210:310;
  }
  const note=root.querySelector('.hint');
  if(note&&!note.hidden)add(note,frames.rise,end+60,410);
  const pulse=root.querySelector('.remaining');
  if(pulse&&end)add(pulse,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],0,end);
  Promise.all(animations.map(a=>a.finished)).then(()=>{if(!dead)done()},()=>{});
  return {
    pause(){animations.forEach(a=>{if(a.playState==='running')a.pause()})},
    resume(){animations.forEach(a=>{if(a.playState==='paused')a.play()})},
    setRate(r){animations.forEach(a=>a.updatePlaybackRate?a.updatePlaybackRate(r):a.playbackRate=r)},
    stop(){dead=true;animations.forEach(a=>a.cancel())}
  };
}
