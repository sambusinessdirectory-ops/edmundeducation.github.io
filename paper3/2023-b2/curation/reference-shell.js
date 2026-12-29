const shellHost=document.createElement('div');document.body.append(shellHost);const shell=shellHost.attachShadow({mode:'open'});
shell.innerHTML='<link rel="stylesheet" href="reference/base.css"><link rel="stylesheet" href="reference/curation.css"><link rel="stylesheet" href="reference/shell.css"><div class="ref-root curation-active">'+referenceShell23+'<dialog class="curation-picker"><div class="curation-picker-head">跳至步驟 <button>×</button></div><input id="curation-picker-search" placeholder="搜尋步驟"><div class="choices"></div></dialog></div>';
const $s=q=>shell.querySelector(q), allS=q=>[...shell.querySelectorAll(q)], chapters23=['boss','categorize','podcast','data','writing'];
const section23=document.querySelector('main>section'),nativeHost=document.createElement('div');nativeHost.className='native-reader-host';section23.prepend(nativeHost);const native=nativeHost.attachShadow({mode:'open'});native.innerHTML='<link rel="stylesheet" href="reference/native.css"><link rel="stylesheet" href="reference/curation.css"><style>:host{display:block}.paper-page{margin:0;width:100%;border:0}.source.curation-continuous{display:grid;gap:32px}.source.curation-continuous .paper-page{scroll-margin-top:128px}.translation{display:none}.translated .translation{display:block}mark{border-radius:3px}article header{position:static}.native-document{overflow:visible}@media(max-width:800px){.source.curation-continuous{gap:20px}}@media(prefers-reduced-motion:reduce){.source.curation-continuous .paper-page{scroll-behavior:auto}}</style><div class="source curation-active"></div>';
function read23List(key){try{const value=JSON.parse(readerStore23.getItem(key)||'[]');return Array.isArray(value)?value.filter(item=>typeof item==='string'):[]}catch{return []}}
const migrateGuideKey23=key=>{key=lesson23.canonical(key);const index=entry23(key);return index>=0?key23(rows[index]):key};
const migrateGuideDoneKeys23=keys=>{
 const saved=new Set(keys),migrated=[];
 for(const original of keys){const key=lesson23.canonical(original);const index=entry23(key);if(index<0||rows[index].stage!==3||!rows[index].componentIds?.length)migrated.push(index>=0?key23(rows[index]):key);}
 for(const row of rows.filter(entry=>entry.stage===3)){
  const current=key23(row);
  if(!row.componentIds)continue;
  if(saved.has(current)||row.componentIds.every(id=>saved.has(id)))migrated.push(current);
 }
 return [...new Set(migrated)];
};
let help=false,lang=readerStore23.getItem('cur23-translation')==='1',opened=true,firstView=true,tab='all',lastNative='',lastSync='',books=read23List('cur23-stars').map(migrateGuideKey23),completed=new Set(migrateGuideDoneKeys23(read23List('cur23-done')));const chaptersDone=()=>readerStore23.setItem('cur23-done',JSON.stringify([...completed]));
const instructions=['先找寫作身分、文類、讀者、內容要求和指定來源。','按文件標題暫標任務，讀到新線索再核對。','聽到答案後暫停，逐項寫入筆記。','按資料頁連續閱讀，核對原句和任務。','逐句讀範文，核對原文，再回到同一句。'];
const names23=['Boss letter · 讀任務與來源','Data File · 資料分類','會議錄音 · 邊聽邊記筆記','Data File · 逐句判讀','三篇寫作 · 逐句核對'];
const types=['','1 Task A 直接可用','2 Task B 直接可用','3 Task C 直接可用','4 語義相關／可轉述','5 提示／指路','6 無關噪音／行政語'];
const provenance23={manual:'原版導讀 · 逐字',evidence:'補充取證',editorial:'編輯補充',authority:'逐句分析 · 編訂版'};
function curationSearchText23(r){return [r.q,r.excerpt,r.translation,r.status,r.typeLabel,r.a,r.manualQuote,r.manualType,...(r.prompts||[]).flatMap(prompt=>[prompt.label,prompt.text]),...(r.manualAnalysis||[]),provenance23[r.origin]||''].filter(Boolean).join(' ')}
function jump23(j){E('jump23').value=j;E('jump23').dispatchEvent(new Event('change'));firstView=false;tab='all';update23(true)}
function renderBossLetter23(root){
 const bossRows=rows.map((row,index)=>({row,index})).filter(({row})=>row.stage===0&&row.leaf===4);
 for(const paragraph of root.querySelectorAll('.email-content p:not(.translation)')){
   const source=paragraph.textContent;
   const matches=bossRows.map(item=>({...item,start:source.indexOf(item.row.q)})).filter(item=>item.start>=0).sort((a,b)=>a.start-b.start);
   if(!matches.length)continue;
   const fragment=document.createDocumentFragment();let offset=0;
   for(const {row,index,start} of matches){
     fragment.append(source.slice(offset,start));
     const sentence=document.createElement('span');sentence.className='curation-boss-sentence';sentence.dataset.stepIndex=String(index);
     const marks=(row.marks||[]).map(([text,kind,point])=>({text,kind,point,start:row.q.indexOf(text)})).filter(mark=>mark.start>=0).sort((a,b)=>a.start-b.start);
     let cursor=0;
     for(const markSpec of marks){
       sentence.append(row.q.slice(cursor,markSpec.start));
       const mark=document.createElement('mark');mark.className='curation-mark curation-mark-'+markSpec.kind;mark.dataset.stepIndex=String(index);mark.dataset.phrase=markSpec.text;
       if(markSpec.point)mark.dataset.point=markSpec.point;
       mark.textContent=markSpec.text;if(index<i)mark.classList.add('is-revealed');sentence.append(mark);cursor=markSpec.start+markSpec.text.length;
     }
     sentence.append(row.q.slice(cursor));
     if(index===i){sentence.classList.add('target','curation-target');sentence.dataset.curationCurrent=row.task||(row.t===4?'type-4':'neutral');}
     fragment.append(sentence);offset=start+row.q.length;
   }
   fragment.append(source.slice(offset));paragraph.replaceChildren(fragment);
 }
 const current=root.querySelector(`.curation-boss-sentence[data-step-index="${i}"]`);if(current){void root.offsetWidth;current.querySelectorAll('.curation-mark').forEach(mark=>mark.classList.add('is-revealed'));}
}
// Annotate one in-paper copy in place. Use exact UTF-16 offsets relative to the
// printed text, never a compatibility-folded string. Supplying options affects
// this copy only. It cannot advance the guide, listen to audio or collect facts.
function annotateNativePage23(root,page,r,options={}){
 const result={targets:[],uses:[],unresolved:[]};
 if(!root)return result;
 const through=options.through??i;
 const ref=entry=>typeof entry==='string'?{id:entry}:(entry||{});
 const focus=ref(options.focus===undefined?(r.stage===3?r.sourceUnitId:null):options.focus);
 const activeUse=ref(options.currentUse), interactive=options.interactive!==false;
 const spans=[],nodes=[];
 // A fresh page is usual. The same helper also supports jumping back inside
 // an already annotated preview, with future marks fully removed.
 const old=root.querySelectorAll('mark[data-paper-unit]');
 if(old.length){
  for(const mark of old)mark.replaceWith(document.createTextNode(mark.textContent));
  for(const group of root.querySelectorAll('[data-paper-outline]'))group.replaceWith(...group.childNodes);
  for(const el of root.querySelectorAll('[data-paper-visual]'))el.removeAttribute('data-paper-visual');
  root.normalize();
 }
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let printed='';
 while(walker.nextNode()){
   const node=walker.currentNode;
   if(node.parentElement.closest('.translation,details,header,textarea,.cur23-stamp,[data-curation-decoration]'))continue;
   const start=printed.length;
   printed+=node.data;
   if(node.length)nodes.push({node,start,end:printed.length});
 }
 function simpleRange(phrase){
   // Stage 2 has metadata phrases rather than Stage 4 unit IDs.
   if(!phrase)return;
   const start=printed.indexOf(phrase);
   if(start!==-1)return {start,end:start+phrase.length};
   const offsets=[];let norm='';
   for(let at=0;at<printed.length;at++){
     const ch=atomicNormalize23(printed[at]);
     if(ch){offsets.push(at);norm+=ch;}
   }
   const key=atomicNormalize23(phrase),pos=key?norm.indexOf(key):-1;
   if(pos>=0)return {start:offsets[pos],end:offsets[pos+key.length-1]+1};
 }
 function addOverlay(row,request,role){
   if(!request||request.id!==row.sourceUnitId)return;
   const text=request.quote||row.q;
   const pos=row.q.indexOf(text);
   if(pos<0){result.unresolved.push({id:row.id,quote:text,role});return;}
   spans.push({role,start:row.textStart+pos,end:row.textStart+pos+text.length});
 }
 for(let index=0;index<rows.length;index++){
   const row=rows[index];
   if(row.leaf!==page||row.stage>r.stage)continue;
   if(row.stage===1){
     if(r.stage===1&&index>through)continue;
     const range=simpleRange(row.q);if(!range)continue;
     spans.push({...range,row,index,decision:row});
     if(r.stage===1&&index===through&&options.focus===undefined)spans.push({...range,role:'focus'});
     continue;
   }
   // Podcast reviews, visits, returns and the final audit are not readings.
   if(row.stage!==3||!row.sourceUnitId||!row.componentMarks?.length)continue;
   const preview=index>through;
   if(preview&&focus.id!==row.sourceUnitId)continue;
   if(printed.slice(row.textStart,row.textEnd)!==row.q){
     result.unresolved.push({id:row.id,quote:row.q,role:'source'});continue;
   }
   const whole={row,index,start:row.textStart,end:row.textEnd};
   // An explicit forward clue may display the destination only. It cannot
   // apply decisions from later readings or paint intervening paragraphs.
   if(preview){
     spans.push({...whole,decision:{t:5},preview:true});
     addOverlay(row,focus,'focus');continue;
   }
   // The whole sentence supplies punctuation and connectors between clauses.
   // Components above it keep their own task colours and precise Type 6 ink.
   spans.push({...whole,decision:row});
   for(const m of row.componentMarks){
     const start=m.textStart,end=m.textEnd;
     if(printed.slice(start,end)!==(m.paperText||m.q)){
       result.unresolved.push({id:m.id,quote:m.q,role:'component'});continue;
     }
     spans.push({start,end,row,index,decision:m});
   }
   addOverlay(row,focus,'focus');
   if(row.sourceUnitId===focus.id){
     for(const selector of row.relatedVisualSelectors||[]){
       const visual=root.querySelector(selector);
       if(visual)visual.dataset.paperVisual=row.sourceUnitId;
       else result.unresolved.push({id:row.id,role:'visual',selector});
     }
   }
   for(const item of options.reject||[])addOverlay(row,ref(item),'reject');
   for(const item of options.used||[])addOverlay(row,ref(item),'used');
   addOverlay(row,activeUse,'new');
 }
 const focusVisible=new Set();
 for(const {node,start,end} of nodes){
   const here=spans.filter(span=>span.start<end&&span.end>start);
   if(!here.length)continue;
   const cuts=[...new Set([start,end,...here.flatMap(s=>[Math.max(start,s.start),Math.min(end,s.end)])])].sort((a,b)=>a-b);
   const fragment=document.createDocumentFragment();
   // A sentence can contain different task colours. Draw its outline once
   // per printed node so adjacent outline boxes never obscure the words.
   let outline=null;
   for(let j=1;j<cuts.length;j++){
     const from=cuts[j-1],to=cuts[j],text=node.data.slice(from-start,to-start);
     const matches=here.filter(s=>s.start<=from&&s.end>=to);
     const span=matches.findLast(s=>s.decision);
     if(!span){outline=null;fragment.append(text);continue;}
     const {row,index,decision}=span,mark=document.createElement('mark');
     const selected=matches.some(s=>s.role==='focus');
     const newlyUsed=matches.some(s=>s.role==='new'),used=newlyUsed||matches.some(s=>s.role==='used');
     // Some entire readings are rejected even though the source analysis
     // labels a clause as context. Keep its type and mark the final decision.
     const rejected=(!span.preview&&row.t===6)||decision.t===6||decision.state==='REJECT'||matches.some(s=>s.role==='reject');
     const task=decision.t===5&&decision.state==='REJECT'?decision.topic:decision.t;
     mark.dataset.paperUnit=row.sourceUnitId||String(index);
     mark.dataset.curationType=String(decision.t);
     if(decision!==row&&decision.id)mark.dataset.componentId=decision.id;
     if(decision.metadata)mark.dataset.paperMetadata='true';
     if(interactive){
       mark.dataset.stepIndex=String(index);
       // One keyboard stop per source unit. Every fragment stays clickable.
       const first=!focusVisible.has(index)&&text.trim()&&!decision.metadata;
       if(first)focusVisible.add(index);
       mark.tabIndex=first?0:-1;
       mark.setAttribute('role','button');
       mark.setAttribute('aria-label','回到導覽步驟：'+row.q);
     }
     mark.classList.add('curation-mark');
     if(!selected||!interactive)mark.classList.add('is-revealed');
     if(task>=1&&task<=3)mark.classList.add('curation-mark-'+'ABC'[task-1]);
     else if(task===4||task===5)mark.classList.add('curation-mark-hint');
     if(selected){
       mark.classList.add('target');
       mark.dataset.type=String(decision.t);
       mark.dataset.curationCurrent=span.preview?'neutral':row.t>=1&&row.t<=3?'ABC'[row.t-1]:row.t===4?'type-4':'neutral';
       result.targets.push(mark);
     }
     let copy=mark;
     if(rejected){
       mark.classList.add('curation-strike');
       const pen=document.createElement('span');
       pen.className='curation-pen-line';copy.append(pen);copy=pen;
     }
     if(used){
       mark.classList.add('curation-essay-source-used');
       if(newlyUsed){mark.classList.add('curation-essay-source-new');result.uses.push(mark);}
       const ink=document.createElement('span');ink.className='curation-navy-ink';
       copy.append(ink);copy=ink;
     }
     copy.textContent=text;
     if(selected){
       if(!outline){
         outline=document.createElement('span');
         outline.className='curation-target';
         outline.dataset.paperOutline=mark.dataset.paperUnit;
         outline.dataset.curationCurrent=mark.dataset.curationCurrent;
         fragment.append(outline);
       }
       outline.append(mark);
     }else{outline=null;fragment.append(mark);}
   }
   node.replaceWith(fragment);
 }
 if(result.targets.length&&interactive){
   void root.offsetWidth;
   for(const mark of result.targets)mark.classList.add('is-revealed');
 }
 if(r.kind==='visual'&&r.p===page&&r.visualSelector){
   const target=root.querySelector(r.visualSelector);
   if(!target)throw Error('Visual source target not found: '+r.sourceUnitId+' '+r.visualSelector);
   target.classList.add('curation-visual-target','target','curation-target','is-revealed');
   if(interactive)target.dataset.stepIndex=String(through);
   target.dataset.curationType=String(r.t);
   target.dataset.curationCurrent=r.t>=1&&r.t<=3?'ABC'[r.t-1]:r.t===4?'type-4':'neutral';
   target.setAttribute('aria-label',(target.getAttribute('aria-label')||r.q)+' · current visual unit');
   result.targets.push(target);
 }
 return result;
}

function nativePage(page,r){
 const root=native.querySelector('.source');
 root.classList.toggle('translated',lang);root.classList.add('curation-continuous');
 const stamp=r.stage===4?'writing:continuous': ['all-1-18',r.stage,page,i,routePhase()].join(':');if(stamp===lastNative)return;lastNative=stamp;
 // The five stages are guidance states over one reader, not five different
 // documents. Keep every original page in one vertical source stream and
 // change only the annotations/focus belonging to the current stage.
 root.innerHTML=nativePages23.join('');
 // Stage 1 is the foundation of every later stage, so its task instructions
 // stay annotated on page 4. Stages 2 and 4 share pages 5-10; annotate them in
 // one pass so a later decision can supersede an overlapping provisional mark
 // without erasing the earlier-stage work from the rest of the source.
 renderBossLetter23(root.querySelector('#page-4')||root);
 if(r.stage>=1)for(let sourcePage=5;sourcePage<=10;sourcePage++)annotateNativePage23(root.querySelector('#page-'+sourcePage),sourcePage,r,
   r.stage<3?{}:{focus:r.mode==='back'?r.from:r.mode==='compare'?r.target:r.sourceUnitId,reject:lesson23.rejected(i)});
 const active=root.querySelector('#page-'+page);
 if(active){active.dataset.curationActivePage='true';active.querySelector(':scope > header')?.setAttribute('data-curation-route-target','true');}
}
function syncBank(){
 if(window.evidenceReader23){evidenceReader23.bank();return}
 const bank=$s('#curation-bank-groups');bank.replaceChildren();
 for(const t of 'ABC'){const group=document.createElement('details');group.dataset.t=t;group.className='curation-bank-'+t;const label=document.createElement('summary');label.textContent='Task '+t;group.append(label);bank.append(group)}
}
function update23(force=false){let r=rows[i],ss=rows.filter(x=>x.stage===r.stage),num=r.stage===2?cueIndex+1:ss.indexOf(r)+1,total=r.stage===2?cues.length:ss.length;let key=[i,num,done,visitIndex,E('next').disabled,help,lang,opened,tab,firstView,diag.open,completed.size].join(':');if(!force&&lastSync===key)return;lastSync=key;document.body.classList.toggle('cur23-open',opened);document.body.classList.toggle('curation-active',opened);$s('.ref-root').classList.toggle('curation-podcast-active',r.stage===2&&opened);$s('.ref-root').classList.toggle('curation-active',opened);for(let s of ['.curation-dock','.curation-bank','.curation-stage'])$s(s).hidden=!opened;$s('#curation-toggle').textContent=opened?'✦ 離開 Curation':'✦ 進入 Curation';$s('#show-translation').checked=lang;allS('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===tab));allS('.curation-stage-item').forEach((b,j)=>{const stageRows=rows.filter(x=>x.stage===j),finished=stageRows.every(x=>completed.has(key23(x)));b.classList.toggle('active',j===r.stage);b.setAttribute('aria-current',j===r.stage?'step':'false');b.classList.toggle('done',finished);b.querySelector('.curation-stage-dot').textContent=finished?'✓':j+1;b.querySelector('small').textContent=j===r.stage?num+'/'+total:finished?'完成':''});$s('.curation-stage-fill').style.width=r.stage*20+'%';
 $s('#curation-chapter').textContent=instructions[r.stage];$s('#curation-step-jump').textContent=num+' / '+total+' · '+(r.stage===2?cues[cueIndex][2]:r.q).slice(0,25);$s('#curation-step-count').textContent=num+' / '+total+' · '+ss.filter(x=>completed.has(key23(x))).length+' 已完成';$s('#curation-bookmark').textContent=books.includes(key23(r))?'★':'☆';$s('#curation-source').textContent=r.stage===2?'聆聽筆記表 · 會議錄音':E('meta').textContent;$s('#curation-title').textContent=names23[r.stage];$s('#curation-quote').replaceChildren(...[...E('q').childNodes].map(n=>n.cloneNode(true)));let ex=$s('#curation-explanation');ex.replaceChildren();let p=document.createElement('p');p.textContent=E('a').textContent;let banner=document.createElement('p');banner.className='curation-type curation-type-'+r.t;banner.textContent='類型：'+types[r.t];if(r.stage!==2&&r.stage!==4)ex.append(banner);ex.append(p);if(help){let extra=document.createElement('p');extra.className='curation-extra-help';extra.textContent=(r.pattern?'留意句式「'+r.pattern+'」。':instructions[r.stage])+' '+(r.used?.length?facts[r.used[0]][4]:r.leaf?'核對 Data File 第 '+r.leaf+' 頁的說話者及前後文。':r.a);ex.append(extra)}$s('#curation-prev').disabled=E('prev').disabled;$s('#curation-next').disabled=E('next').disabled;$s('#curation-next').textContent=E('next').textContent;$s('#curation-step-actions').replaceChildren(...[...E('refs').children].map(b=>{let clone=b.cloneNode(true);clone.onclick=()=>b.click();return clone}));let tj=$s('#curation-task-jump');tj.hidden=r.stage<3;tj.replaceChildren(...[...choose.children].map((b,t)=>{let c=b.cloneNode(true);c.onclick=()=>{b.click();firstView=false;update23(true)};return c}));syncBank();
 const sourcePage=r.stage===2?3:r.stage===4?(r.t===1?11:r.t===2?14:16):routePhase()==='visit'?Number(E('refs').querySelector('[data-destination]').dataset.destination):r.leaf||4;
 nativeHost.hidden=false;section23.classList.add('native-active');nativePage(sourcePage,r);if(r.draft){section23.append(E('draft'));E('draft').hidden=false}else E('draft').hidden=true;
}
const originalUpdate23=update23;
update23=function(force=false){let old=lastSync;originalUpdate23(force);if(!force&&old===lastSync)return;const r=rows[i],actions=$s('#curation-step-actions'),ex=$s('#curation-explanation');if(r.stage===4&&r.pattern&&r.used.length)$s('#curation-step-count').textContent+=' · '+(diag.open?'查看原文':'證據核對')+' '+Math.min(visitIndex,r.used.length)+' / '+r.used.length;if(r.stage===4&&r.pattern){let reason=ex.querySelector('p');if(reason)reason.prepend('取用理由 · ');let structure=document.createElement('p');structure.className='curation-structure';structure.textContent='可借用的句式／版面 · '+r.pattern;ex.append(structure)}
if(r.stage===0&&!E('refs').querySelector('[data-destination]')){
  const route=[...routes].find(([cue])=>r.q.includes(cue));
  if(route){
    const button=document.createElement('button');button.className='route23';button.dataset.destination=String(route[1]);
    button.textContent='➜ 第 '+route[1]+' 頁\n'+pageRouteTitles[route[1]];button.onclick=()=>setRoutePhase('visit');E('refs').append(button);
    const clone=button.cloneNode(true);clone.onclick=()=>button.click();actions.append(clone);
  }
}
$s('#curation-quote').hidden=false;
if(r.stage>=3&&opened){
  const row=lesson23.rowOf(r);
  if(row && row.referenceNotes?.length) ex.dataset.historicCount=String(row.referenceNotes.filter(note=>note.manualAnalysis?.length).length);
  if(window.evidenceReader23)evidenceReader23.draw(r);
}
if(r.stage===0){let guide=document.createElement('p');guide.className='curation-process';guide.textContent='讀任務電郵時，先辨認讀者、文類及指定來源。';ex.prepend(guide)}
if(r.stage===1){let box=document.createElement('fieldset');box.className='curation-category-choices';box.innerHTML='<legend>你會先標哪個任務？</legend>';for(let task of ['A','B','C']){let label=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.checked=readerStore23.getItem('class23-'+i+task)==='1';cb.onchange=()=>readerStore23.setItem('class23-'+i+task,cb.checked?'1':'0');label.append(cb,' Task '+task);box.append(label)}let b=document.createElement('button');b.className='curation-small';b.textContent='顯示讀後修正';let rev=document.createElement('p');rev.className='curation-revision';rev.hidden=true;const revisions={5:'對照 William 的聊天，分開已承認的水浸與其他指控。',6:'最新電郵確認 Mary Steward 及首集餡料，免費 app 已取代熱線。',7:'水浸與茶巾支援 Task A；嘉賓和投票更新支援 Task C。',8:'培訓與獎勵支援 Task B；節目及運送安排支援 Task C。',9:'根據 HAB 要求及工作需要選三門課程。',10:'參加者意見只可歸於該參加者。',3:'分開舊節目、William 影片、Golden Sun 投訴及新節目資料。'};rev.textContent='讀後修正：'+revisions[r.leaf];b.onclick=()=>{rev.hidden=!rev.hidden;b.textContent=rev.hidden?'顯示讀後修正':'收起讀後修正'};ex.append(rev);actions.append(b,box)}
if(r.stage===2){let b=document.createElement('button');b.className='curation-small';b.textContent='↻ 重聽至 '+tstr(transcript[cues[cueIndex][0]].end-meetingStart23);b.onclick=()=>listen(cueIndex,true);actions.append(b)}

if(!opened){nativeHost.hidden=false;section23.classList.add('native-active');lastNative=''}
};
function pick(book){let picker=$s('.curation-picker'),box=$s('.choices'),search=$s('#curation-picker-search');search.value='';function list(){box.replaceChildren();rows.forEach((r,j)=>{if(book?!books.includes(key23(r)):r.stage!==rows[i].stage)return;if(!curationSearchText23(r).toLowerCase().includes(search.value.toLowerCase()))return;let b=document.createElement('button');b.className='curation-picker-option';b.textContent=r.q||r.a;b.onclick=()=>{picker.close();jump23(j)};box.append(b)})}search.oninput=list;list();picker.showModal();search.focus()}
$s('.curation-picker-head button').onclick=()=>$s('.curation-picker').close();$s('#curation-step-jump').onclick=()=>pick(false);$s('#curation-bookmark-jump').onclick=()=>pick(true);$s('#curation-bookmark').onclick=()=>{let k=key23(rows[i]);books=books.includes(k)?books.filter(v=>v!==k):[...books,k];readerStore23.setItem('cur23-stars',JSON.stringify(books));update23(true)};
for(let id of ['prev','next'])$s('#curation-'+id).onclick=()=>{if(id==='next'){completed.add(key23(rows[i]));chaptersDone()}E(id).click();firstView=false;help=false;update23(true)};
$s('#curation-help').onclick=()=>{help=!help;update23(true)};$s('#curation-spotlight').onchange=()=>E('spot23').click();$s('#curation-dialogue').onchange=e=>{$s('.curation-dock').classList.toggle('dialogue',e.target.checked);$s('.curation-character').hidden=!e.target.checked};for(let id of ['curation-toggle','curation-close'])$s('#'+id).onclick=()=>{opened=!opened;update23(true)};
allS('.curation-stage-item').forEach((b,j)=>b.onclick=()=>jump23(rows.findIndex(r=>r.stage===j)));allS('[data-filter]').forEach(b=>b.onclick=()=>{let filter=b.dataset.filter;jump23(rows.findIndex(r=>r.stage===({all:0,data:3,transcript:2,practice:4}[filter])));tab=filter;update23(true)});$s('#show-translation').onchange=e=>{lang=e.target.checked;readerStore23.setItem('cur23-translation',lang?'1':'0');if(active&&typeof window.setPodcastTranslationV7==='function')window.setPodcastTranslationV7(lang);else if(active&&language.getAttribute('aria-pressed')!==String(lang))language.click();update23(true)};$s('#print-reader').onclick=()=>print();let mob=$s('#page-jump');mob.replaceChildren(new Option('跳至頁面',''));for(let j=1;j<=10;j++)mob.add(new Option(j+' · '+leaves[j].split('\n')[0],j));mob.onchange=()=>{let j=rows.findIndex(r=>r.leaf===+mob.value);if(j>=0)jump23(j);else nativePage(+mob.value,rows[i])};
for(let j=1;j<=5;j++)$s('#curation-slot').add(new Option('位置 '+j,j));$s('#curation-slot').onchange=e=>slot.value=e.target.value;$s('#curation-save-now').onclick=()=>{sb[0].click();$s('#curation-save-status').textContent='已儲存'};$s('#curation-export').onclick=()=>sb[2].click();$s('#curation-import').onchange=async e=>{restore(JSON.parse(await e.target.files[0].text()));update23(true)};let load=document.createElement('button');load.textContent='載入';load.onclick=()=>{sb[1].click();update23(true)};update23(true);let lastAudioState='';
setInterval(()=>{
  if(!opened || !active)return;
  const state=[cueIndex,done,E('next').disabled].join('|');
  if(state!==lastAudioState){lastAudioState=state;update23(true);}
},160);
function previewNativePage(page,quote='',task=0,rejected=false){
  excerpt.replaceChildren();
  const host=document.createElement('div');
  excerpt.append(host);
  const root=host.attachShadow({mode:'open'});
  const style=document.createElement('style');
  style.textContent=`:host{display:block}.translation,details,header,.native-label{display:none}.paper-page{margin:0;width:100%}.native-document{padding:8px}mark{background:${inks[task]};color:inherit}.curation-navy-ink,.curation-pen-line{background-repeat:no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone}.curation-navy-ink{background-image:linear-gradient(#246fbd,#246fbd);background-position:left 46%;background-size:100% 5px}.curation-essay-source-new .curation-navy-ink{animation:sourceInk 1s cubic-bezier(.2,.8,.2,1) .26s both}.curation-pen-line{background-image:linear-gradient(#c7222c,#c7222c);background-position:left 56%;background-size:100% 3px;animation:penInk .85s cubic-bezier(.2,.8,.2,1) both}@keyframes sourceInk{from{background-size:0 5px}to{background-size:100% 5px}}@keyframes penInk{from{background-size:0 3px}to{background-size:100% 3px}}@media(prefers-reduced-motion:reduce){.curation-navy-ink,.curation-pen-line{animation:none!important}}`;
  const css=document.createElement('link');css.rel='stylesheet';css.href='reference/native.css';
  root.innerHTML=nativePages23[page-1];root.prepend(css,style);
  excerpt.scrollTop=0;
  if(!quote)return;
  const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const reader=document.createTreeWalker(root.querySelector('.native-document'),NodeFilter.SHOW_TEXT);
  const nodes=[];let text='';
  while(reader.nextNode()){
    const node=reader.currentNode;
    if(node.parentElement.closest('.translation,details'))continue;
    nodes.push([node,text.length]);text+=node.textContent+' ';
  }
  let normalized='';const offsets=[];
  for(let k=0;k<text.length;k++){const ch=normalize(text[k]);if(ch){normalized+=ch;offsets.push(k);}}
  const term=normalize(quote),found=normalized.indexOf(term);if(found<0 || !term)return;
  const low=offsets[found],high=offsets[found+term.length-1]+1;
  for(const [node,start] of nodes){
    const from=Math.max(0,low-start),to=Math.min(node.length,high-start);
    if(to<=from)continue;
    const range=document.createRange();range.setStart(node,from);range.setEnd(node,to);range.surroundContents(document.createElement('mark'));
  }
  for(const mark of root.querySelectorAll('mark')){
    mark.classList.add(rejected?'curation-strike':'curation-essay-source-used',rejected?'is-revealed':'curation-essay-source-new');
    const ink=document.createElement('span');ink.className=rejected?'curation-pen-line':'curation-navy-ink';while(mark.firstChild)ink.append(mark.firstChild);mark.append(ink);
  }
  const focus=()=>{const mark=root.querySelector('mark');if(mark&&diag.open)excerpt.scrollTop+=mark.getBoundingClientRect().top-excerpt.getBoundingClientRect().top-excerpt.clientHeight*.35;};
  css.onload=focus;requestAnimationFrame(focus);
}
const shellVisit23=sourceVisit;
sourceVisit=function(id){
  const y=scrollY;shellVisit23(id);
  const [task,page,quote]=facts[id];
  if(page<=10)previewNativePage(page,quote,task);
  window.scrollTo(0,y);update23(true);
};
// Multiple clauses in a model sentence may need different witnesses.
for(const [unit,t,page,span,keyword,why] of [
[1,1,19,"we think it's all been a misunderstanding","missing context","會議承認水浸，同時指出其他食安指控有誤會。"],
[4,1,7,"This was my mistake.","accepts responsibility","William 明言這是自己的過失；公司的致歉屬公告語氣。"],
[5,1,5,"Puddle chops up some raw chicken.","raw chicken","小報描述處理生雞肉。沒有洗手是小報對畫面的推斷。"],
[7,1,5,"He starts wiping his face with a tea towel","wipe his face","小報將抹面和抹雞兩個動作連到同一條茶巾。"],
[10,1,19,"People are also saying he was very upset in the video, right?","upset","這句交代被指情緒不安，下一句才澄清原因。"],
[14,2,4,"Three courses will be enough","three courses","Archie 指定推薦三門，不能根據課程清單數量推算。"],
[14,2,19,"our chefs will need to do some fire safety training","safety","錄音交代防火需要，Dante 後來擴至全體員工。"],
[14,2,19,"all staff should be asked to go on a social media training course","communication","錄音交代推薦溝通課程的工作背景。"],
[20,2,9,"After this course, you’ll be a social media angel","social media","課程簡介確認社交媒體是主題，宣傳語不用照抄。"]
])essayUnits[unit].used.push(fact(t,page,span,keyword,why));
