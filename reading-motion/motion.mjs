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
// Run related actions in parallel. A reveal animates only changed evidence.
const cues={
  enter:[frames.travel,410],slide:[[{opacity:0,transform:'translateX(-28px)'},base],500],
  drop:[frames.fill,440],pin:[frames.zoom,390],stamp:[frames.ring,380],ink:[frames.ink,520,150],
  pen:[[{backgroundSize:'0% 55%'},{backgroundSize:'100% 55%'}],430],
  write:[[{opacity:0,transform:'translateY(9px)'},base],395],
  turn:[[{transform:'scaleX(-1)'},base],640],trace:[[{transform:'scaleX(0)'},base],740,200],
};
function fieldMotion(root,animate,reveal,positions){
  // Measure before applying any transform. A partially animated source would
  // otherwise move the next word's starting point, particularly on narrow screens.
  const queue=[];
  const add=(...args)=>queue.push(args);
  const find=selector=>root.querySelector(selector);
  const all=selector=>Array.from(root.querySelectorAll(selector));
  function transfer(source,target,at){
    if(!source||!target)return;
    const a=source.getBoundingClientRect(),b=target.getBoundingClientRect();
    const x=a.left-b.left+(a.width-b.width)/2,y=a.top-b.top+(a.height-b.height)/2;
    if(Math.abs(y)>root.closest('main').clientHeight*.75 || target.getClientRects().length>1){
      add(target,frames.fill,at,390);return;
    }
    add(source,[{backgroundColor:'#ffdf89'},{backgroundColor:'#ffdf89',offset:.48},{}],at,600);
    add(target,[
      {opacity:0,transform:`translate(${x}px,${y}px) scale(.76)`},
      {opacity:1,transform:`translate(${x*.78}px,${y*.78-12}px) scale(.96)`,backgroundColor:'#ffe194',offset:.2},
      {opacity:1,transform:'translateY(0) scale(1)',backgroundColor:'#ffecb6',offset:.83},base
    ],at,680);
  }
  if(!reveal){
    add(root.querySelector('h2'),frames.rise,0,400);
    add(root.querySelector('.canvas'),frames.rise,40,400);
    for(const [i,el] of all('.menu .target,.photo-btn,.index-entry,.event,.people .fc,.edit .piece').entries()){
      add(el,el.matches('.event,.photo-btn')?frames.zoom:frames.travel,90+i*70,380);
    }
    for(const el of all('.extract'))add(el,frames.lift,110+Number(el.dataset.start),410);
  }
  const stampAt=find('.f36')?2510:find('.f24')?1730:find('.f42')?1580:find('.f29')?1520:
    find('.f22,.f28,.f33')?1330:find('.f38')?1270:find('.f27,.f40')?740:440;
  for(const el of all('[data-cue]')){
    const cue=el.dataset.cue;
    if(cue==='proof'||(reveal&&el.matches('.forager,.spine>div,.webcopy .copy mark')))continue;
    const [keys,duration,delay=0]=cues[cue];
    if(cue==='stamp'){
      // Keep the evidence readable as attention travels to the answer. Only
      // the tick is stamped. The button's text stays in place during the reveal.
      if(el.matches('.asideword,.piece,.mapped'))continue;
      add(el.querySelector('svg.icon'),frames.zoom,stampAt,340);
      add(el,[{backgroundColor:'#fffefa',borderColor:'#c6dccf',color:'#14483d',boxShadow:'none'},{}],stampAt,360);
    }else add(el,keys,Number(el.dataset.at??delay),duration);
  }
  if(reveal){
    for(const to of all('[data-land]')){
      const from=find('[data-origin="'+to.dataset.land+'"]');
      transfer(from,to,Number(to.dataset.at));
    }
    const answer=find('.target.hit');
    if(find('.f23,.f29,.f42'))transfer(answer,find('.round.here b'),stampAt+170);
    if(find('.f26')){
      const gap=all('.slot').find(el=>el.textContent.trim()===answer?.firstChild?.textContent.trim());
      transfer(answer,gap,450);
    }
    if(find('.f24')){
      const targets=all('.photo-btn');
      all('.original-line mark').forEach((source,i)=>{
        const card=targets[[4,0,1][i]];
        transfer(source,card.querySelector('b span'),i*430+240);
        add(card.querySelector('img'),[{opacity:1},{opacity:.38}],i*430+680,410);
      });
      for(const el of all('.hit b'))add(el,frames.zoom,1750,430);
    }
    if(find('.directory')){
      const numbers=all('.index-entry b');
      all('.heading-card b').forEach(el=>{
        if(el.textContent==='X')add(el,frames.zoom,2600,360);
        else transfer(numbers[Number(el.textContent)-1],el,(Number(el.textContent)-1)*380+160);
      });
    }
    if(find('.f38')){
      all('.event .order').forEach((el,j)=>transfer(find('[data-origin="when'+j+'"]'),el,380+j*440));
    }
    for(const el of all('.event')){
      const before=positions.get(el.dataset.field);
      if(!before)continue;
      const box=el.getBoundingClientRect(),dx=before.x-box.x,dy=before.y-box.y;
      if(Math.abs(dx)+Math.abs(dy)<2)continue;
      add(el,[{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.48}px,${dy*.48+(dx<0?-18:18)}px)`},base],0,800);
    }
    add(find('.ending'),[{opacity:1,transform:'none'},{opacity:0,transform:'translate(12px,32px) rotate(32deg)'}],310,580);
    add(find('.asideword'),[{transform:'none',textDecorationColor:'transparent'},
      {transform:'translateY(-8px)',textDecorationColor:'#b6532b',offset:.66},base],120,610);
  }
  queue.forEach(args=>animate(...args));
}
export function playScene(root,{speed,reduced,section,prior,positions,reveal,done}){
  const animations=[];
  let end=0,dead=false;
  function add(el,keys,start,duration){
    if(!el||!el.animate||reduced)return;
    const a=el.animate(keys,{duration,delay:start,fill:'backwards',easing:'cubic-bezier(.2,.76,.22,1)'});
    a.playbackRate=speed;animations.push(a);
    end=Math.max(end,start+duration);
  }
  const target=root.querySelector('.center'),field=target.querySelector('.field');
  if(field){
    if(!reduced)fieldMotion(field.closest('.stage'),add,reveal,positions);
    add(field.querySelector('.reason'),frames.rise,Math.max(end-140,260),420);
  }else if(!reduced){
    detailedMotion(root,target,add,section,prior);
    const note=root.querySelector('.hint');
    if(note&&!note.hidden)add(note,frames.rise,end+60,410);
  }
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
function detailedMotion(root,target,add,section,prior){
  let wait=section?510:70;
  const badge=root.querySelector('.chapter');
  if(section)add(badge,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'scale(1.05)',offset:.45},base],0,650);
  add(root.querySelector('h2'),frames.rise,section?290:0,370);
  // Carry a repeated sentence/scope directly to its new position.
  const next=target.querySelector('.en');
  const citations=target.querySelectorAll('.reference-line');
  if(citations.length){
    citations.forEach((line,i)=>add(line,frames.travel,wait+i*185,460));
    wait+=380+(citations.length-1)*185;
  }
  const same=next&&prior&&prior.text===next.textContent;
  if(same){
    const box=next.getBoundingClientRect(),x=prior.x-box.x,y=prior.y-box.y;
    add(next,[{transform:`translate(${x}px,${y}px)`},base],0,460);
    wait=350;
  }
  // In a contrast, place the competing readings together before annotating them.
  // A student can inspect both candidates while the reasons are being drawn.
  const cases=target.querySelectorAll('.pairs.test .pair');
  if(cases.length){
    cases.forEach((row,i)=>{
      const displacement=i%2?22:-22;
      add(row.querySelector('.from'),[{transform:`translateX(${displacement}px)`,opacity:0},base],wait+i*100,440);
      const at=wait+360+i*390;
      add(row.querySelector('.arrow path'),frames.draw,at,360);
      add(row.querySelector('.to'),frames.rise,at+190,420);
    });
    return;
  }
  if(target.querySelector('.seek')){
    // Present all possible words equally. The lesson never singles out the key on entry.
    for(const word of target.querySelectorAll('.word')){
      add(word,[{background:'transparent',borderColor:'transparent'},{background:'#e4f1f7',borderColor:'#317d94'}],wait+220,480);
    }
  }
  if(target.querySelector('.matching')){
    const key=target.querySelector('.matching b');
    const match=target.querySelector('.matching em');
    add(match,[{backgroundSize:'0% 48%'},{backgroundSize:'100% 48%'}],wait+780,460);
    add(key,[{backgroundColor:'#edf4ea'},{backgroundColor:'#ffe394'}],wait+1160,410);
  }
  const fill=target.querySelector('.blank span');
  if(fill&&citations.length){
    const source=[...citations].find(el=>el.querySelector('span').textContent.includes(fill.textContent));
    if(source){
      // Animate a copied phrase only when the same words occur in the source.
      const word=source.querySelector('span').firstChild;
      const start=word.textContent.indexOf(fill.textContent);
      const range=document.createRange();
      range.setStart(word,start);range.setEnd(word,start+fill.textContent.length);
      const a=range.getBoundingClientRect(),b=fill.getBoundingClientRect();
      const dx=a.left-b.left+(a.width-b.width)/2,dy=a.top-b.top+(a.height-b.height)/2;
      add(source.querySelector('span'),[{background:'#fff0b1'},{}],wait,830);
      add(fill,[{opacity:0,transform:`translate(${dx}px,${dy}px) scale(.6)`},
        {opacity:1,backgroundColor:'#ffedb3',offset:.4},base],wait+120,710);
      return;
    }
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
}
