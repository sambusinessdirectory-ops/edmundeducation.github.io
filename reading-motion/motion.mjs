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
// Measure the final typeset positions first. Only transform within the canvas.
// A connector represents the entire evidence set when several lines are needed.
function studioMotion(field,add,reveal,positions){
  const kind=field.dataset.kind;
  const all=selector=>Array.from(field.querySelectorAll(selector));
  const rows=all('.clipping'), choices=all('.target');
  if(!reveal){
    add(field.closest('.stage').querySelector('h2'),frames.rise,0,360);
    add(field.querySelector('.illustration'),frames.lift,50,360);
    rows.forEach((el,i)=>{
      const edge=(kind==='contrast'&&i%2?1:-1)*17;
      add(el,[{opacity:0,transform:'translateX('+edge+'px)'},base],70+110*i,430);
    });
    choices.forEach((el,i)=>add(el,kind==='order'?frames.travel:frames.rise,270+i*65,390));
    add(field.querySelector('.instruction'),frames.rise,300,400);
    return;
  }
  const inks=all('.ink');
  let t=80;
  for(const [i,el] of inks.entries()){
    if(kind==='contrast')el.style.setProperty('--inkwash',i%2?'#bce0fd':'#ffe398');
    add(el,[{backgroundSize:'0% 45%',color:'#103e34'},{}],t,445);
    t+=kind==='contrast'||kind==='trace'?325:225;
  }
  for(const [i,clip] of rows.entries()){
    if(!clip.querySelector('mark'))add(clip,frames.ring,120,430);
    add(clip.querySelector('.zh'),frames.rise,t+i*90,380);
  }
  t+=180;
  if(kind==='order'){
    for(const [i,el] of choices.entries()){
      const before=positions.get(el.dataset.field),box=el.getBoundingClientRect();
      if(before){
        const dx=before.left-box.left,dy=before.top-box.top;
        add(el,[{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate('+(dy>0?-13:13)+'px,'+dy/2+'px)'},base],t,730);
      }
      add(el.querySelector('.order'),frames.zoom,t+475+i*110,340);
    }
    t+=570;
  }else if(kind==='eliminate'){
    for(const el of choices.filter(c=>!c.classList.contains('hit'))){
      add(el.querySelector('span'),[{backgroundSize:'0% 1.5px'},{}],t,345);t+=225;
    }
  }
  const canvas=field.querySelector('.canvas'), evidence=canvas.querySelector('.evidence-panel');
  const a=evidence.getBoundingClientRect(),b=canvas.getBoundingClientRect();
  for(const [i,el] of choices.entries()){
    const hit=el.classList.contains('hit'),choice=el.querySelector('span');
    const at=t+(kind==='order'?i*95:hit?150:i*45);
    if(hit&&kind!=='order'){
      const c=el.getBoundingClientRect();
      const across=c.left-a.right>12;
      if(across||c.top-a.bottom>12){
        const x=across?a.right-b.left:a.left+a.width/2-b.left;
        const y=across?a.top+a.height/2-b.top:a.bottom-b.top;
        const ex=across?c.left-b.left-4:c.left+c.width/2-b.left;
        const ey=across?c.top+c.height/2-b.top:c.top-b.top-4;
        const mx=(x+ex)/2,my=(y+ey)/2;
        const curve=across?[mx,y,mx,ey]:[x,my,ex,my];
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('aria-hidden','true');
        svg.setAttribute('class','pathway');
        svg.setAttribute('viewBox','0 0 '+b.width+' '+b.height);
        svg.innerHTML='<path pathLength="1" d="M '+x+' '+y+' C '+curve.join(' ')+' '+ex+' '+ey+'"/><circle cx="'+ex+'" cy="'+ey+'" r="3"/>';
        canvas.append(svg);
        // The transient path clears before further scrolling, zoom or reflow.
        add(svg.firstChild,[{strokeDashoffset:1},{strokeDashoffset:0,offset:.7},{strokeDashoffset:0}],t-110,600);
        add(svg,[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.84},{opacity:0}],t-110,830);
      }
      const text=choice.textContent.trim().toLowerCase();
      const match=inks.find(v=>v.textContent.trim().toLowerCase()===text);
      if(match&&text.length>1){
        const from=match.getBoundingClientRect(),to=choice.getBoundingClientRect();
        if(Math.abs(from.y-to.y)<field.closest('main').clientHeight*.65){
          add(choice,[{transform:'translate('+(from.x-to.x)+'px,'+(from.y-to.y)+'px)',backgroundColor:'#ffe398'},base],t,610);
        }
      }
    }
    add(el,[{color:'#14483d',backgroundColor:'#fffef9',borderColor:'#b6d5c7'},{}],at,380);
    add(el.querySelector('.icon'),frames.zoom,at+115,330);
    add(el.querySelector('small'),frames.rise,at+110,370);
  }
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
    if(!reduced&&field.classList.contains('studio'))studioMotion(field,add,reveal,positions);
    else if(!reduced)fieldMotion(field.closest('.stage'),add,reveal,positions);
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
  const proof=target.querySelector('.proof-window');
  if(proof){
    add(proof.querySelector('.clipping'),frames.rise,wait,310);
    wait+=285;
    for(const el of proof.querySelectorAll('.ink')){
      add(el,[{backgroundSize:'0% 45%'},{}],wait,480);
      wait+=280;
    }
    add(proof.querySelector('.zh'),frames.rise,wait+110,420);
    add(proof.querySelector('.tally'),frames.travel,wait+130,380);
  }
  const page=target.querySelector('.folio');
  if(page){
    add(page.querySelector('.folio-head'),frames.rise,wait,300);
    add(page.querySelector('img'),frames.lift,wait+220,430);
    wait+=220;
    for(const el of page.querySelectorAll('.original>div')){
      add(el,frames.rise,wait,440);
      wait+=240;
      for(const pin of el.querySelectorAll('.yellow,.green,.lavender,.orange,.pink,.cyan')){
        add(pin,[{backgroundColor:'transparent'},{}],wait,410);
      }
    }
    add(page.querySelector('.folio-foot'),frames.rise,wait,320);
    return;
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
