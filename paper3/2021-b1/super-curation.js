(function(){
  'use strict';
  const data=window.B1_PART1_DATA;if(!data)return;
  const $=(selector,root=document)=>root.querySelector(selector);const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
  const storageKey='edmund-paper3-2021-b1-super-curation-part1-v1';
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const targets={};const stepTargets=new Map();
  $$('#page-2 .situation-box .bilingual p[lang="en"]').forEach((node,index)=>targets[`situation.${index}`]=node);
  $$('#page-4 .email-headers > div').forEach((node,index)=>targets[`header.${index}`]=node);
  $$('#page-4 .email-content .bilingual p[lang="en"]').forEach((node,index)=>targets[`boss.${index}`]=node);
  $$('#page-4 .email-content h3').forEach((node,index)=>targets[`heading.${index}`]=node);
  $$('#page-4 .email-content > ul > li').forEach((node,index)=>targets[`bullet.${index}`]=node);
  targets.signature=$$('#page-4 .email-content > p').at(-1);
  function markPhrase(root,phrase,step){
    if(!root)throw new Error(`Missing target ${step.targetKey} for ${step.id}`);
    const normalize=value=>value.replace(/[’‘]/g,"'");const at=normalize(root.textContent).indexOf(normalize(phrase));if(at<0)throw new Error(`Exact phrase not found for ${step.id}: ${phrase}`);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];let node,offset=0;while((node=walker.nextNode())){nodes.push({node,start:offset,end:offset+node.length});offset+=node.length;}
    const first=nodes.find(item=>item.end>at),last=nodes.find(item=>item.end>=at+phrase.length);if(!first||!last)throw new Error(`Cannot range ${step.id}`);
    const range=document.createRange();range.setStart(first.node,at-first.start);range.setEnd(last.node,at+phrase.length-last.start);
    const mark=document.createElement('mark');mark.className=`b1-curation-mark b1-mark-${step.kind}`;mark.dataset.stepId=step.id;if(step.task)mark.dataset.task=step.task;if(step.point)mark.dataset.point=step.point;
    mark.append(range.extractContents());range.insertNode(mark);stepTargets.set(step.id,mark);
  }
  for(const step of data.steps)if(step.mode==='source')markPhrase(targets[step.targetKey],step.phrase,step);
  const blank=()=>({version:data.version,positionId:data.steps[0].id,bookmarks:[],spotlight:true,open:false,updated:Date.now()});
  function load(){try{const raw=JSON.parse(localStorage.getItem(storageKey)||'null');if(!raw||raw.version!==data.version)return blank();return {...blank(),...raw,bookmarks:(raw.bookmarks||[]).filter(id=>data.steps.some(step=>step.id===id))};}catch{return blank();}}
  let state=load();let index=data.steps.findIndex(step=>step.id===state.positionId);if(index<0)index=0;
  function save(){state.positionId=data.steps[index].id;state.updated=Date.now();localStorage.setItem(storageKey,JSON.stringify(state));}
  const launch=document.createElement('button');launch.type='button';launch.id='b1-curation-launch';launch.className='action-btn';launch.textContent='✦ Super Curation';$('.toolbar').append(launch);
  const stage=document.createElement('nav');stage.id='b1-curation-stage';stage.hidden=true;stage.setAttribute('aria-label','Super Curation 五個階段');stage.innerHTML='<div class="b1-stage-line"></div><div class="b1-stage-items"></div>';
  const stageItems=$('.b1-stage-items',stage);['任務指示','資料分類','聆聽錄音','逐句取證','三篇寫作'].forEach((label,i)=>{const button=document.createElement('button');button.type='button';button.dataset.stage=String(i+1);button.disabled=i>0;button.innerHTML=`<span>${i+1}</span><strong>${label}</strong><small>${i===0?'Part 1':'尚未開放'}</small>`;stageItems.append(button);});
  const dock=document.createElement('aside');dock.id='b1-curation-dock';dock.hidden=true;dock.setAttribute('aria-label','2021 B1 Super Curation Part 1');dock.innerHTML=`<div class="b1-dock-top"><span>SUPER CURATION · 2021 B1 · PART 1</span><button type="button" id="b1-close" aria-label="關閉">×</button></div><div class="b1-actions"><button type="button" id="b1-prev">← 上一步</button><button type="button" id="b1-help">需要更多協助</button><button type="button" id="b1-next">下一步 →</button></div><div class="b1-controls"><label>跳至步驟<select id="b1-step-picker"></select></label><label>書籤<select id="b1-bookmark-picker"><option value="">選擇書籤</option></select></label></div><div class="b1-progress"><strong id="b1-count"></strong><span><i id="b1-progress-fill"></i></span></div><div class="b1-utilities"><label><input type="checkbox" id="b1-spotlight"> 聚光燈</label><button type="button" id="b1-bookmark" aria-label="將本步加入書籤">☆</button><small id="b1-save-status">進度會自動儲存在此瀏覽器。</small></div><div class="b1-card"><p id="b1-source"></p><div id="b1-badges"></div><h2 id="b1-title"></h2><blockquote id="b1-quote"></blockquote><p id="b1-explanation"></p><div id="b1-result"></div></div>`;
  document.body.append(stage,dock);
  const masks=['top','right','bottom','left'].map(side=>{const item=document.createElement('div');item.className=`b1-mask b1-mask-${side}`;item.hidden=true;document.body.append(item);return item;});
  const route=document.createElement('div');route.id='b1-route-callout';route.hidden=true;document.body.append(route);
  const help=document.createElement('dialog');help.id='b1-help-dialog';help.innerHTML='<form method="dialog"><header><h2>需要更多協助</h2><button value="close" aria-label="關閉">×</button></header><p id="b1-help-context"></p><label for="b1-help-question">輸入你對這一步的問題</label><textarea id="b1-help-question" rows="4"></textarea><div class="b1-help-actions"><button type="button" id="b1-help-submit">取得本步提示</button></div><p id="b1-help-answer" role="status"></p></form>';document.body.append(help);
  const picker=$('#b1-step-picker');data.steps.forEach((step,i)=>{const option=document.createElement('option');option.value=step.id;option.textContent=`${i+1}. ${step.title}`;picker.append(option);});
  function sourceLabel(step){if(step.mode==='route')return `SOURCE ROUTE · 原卷第 ${step.page} 頁`;return step.targetKey.startsWith('situation')?'SITUATION · DATA FILE 原卷第 9 頁':'BOSS LETTER · DATA FILE 原卷第 11 頁';}
  function syncMarks(){const visible=new Set(data.steps.slice(0,index+1).filter(step=>step.mode==='source').map(step=>step.id));$$('.b1-curation-mark').forEach(mark=>mark.classList.toggle('is-revealed',visible.has(mark.dataset.stepId)));}
  function syncBookmarks(){const select=$('#b1-bookmark-picker');select.innerHTML='<option value="">選擇書籤</option>';for(const id of state.bookmarks){const i=data.steps.findIndex(step=>step.id===id);if(i<0)continue;const option=document.createElement('option');option.value=id;option.textContent=`${i+1}. ${data.steps[i].title}`;select.append(option);}}
  function clearSpotlight(){masks.forEach(mask=>mask.hidden=true);}
  function spotlight(target){clearSpotlight();if(!state.spotlight||!target)return;const r=target.getBoundingClientRect(),pad=8,left=Math.max(0,r.left-pad),top=Math.max(0,r.top-pad),right=Math.min(innerWidth,r.right+pad),bottom=Math.min(innerHeight,r.bottom+pad),rects=[[0,0,innerWidth,top],[right,top,innerWidth-right,bottom-top],[0,bottom,innerWidth,innerHeight-bottom],[0,top,left,bottom-top]];masks.forEach((mask,i)=>{const [x,y,w,h]=rects[i];Object.assign(mask.style,{left:`${x}px`,top:`${y}px`,width:`${w}px`,height:`${h}px`});mask.hidden=w<=0||h<=0;});}
  function scrollToTarget(target){if(!target)return;target.scrollIntoView({behavior:'auto',block:'center'});requestAnimationFrame(()=>spotlight(target));}
  function render(){
    clearSpotlight();const step=data.steps[index];syncMarks();picker.value=step.id;$('#b1-count').textContent=`${index+1} / ${data.steps.length}`;$('#b1-progress-fill').style.width=`${(index+1)/data.steps.length*100}%`;$('#b1-prev').disabled=index===0;$('#b1-next').disabled=index===data.steps.length-1;$('#b1-next').textContent=index===data.steps.length-1?'第一階段完成 ✓':'下一步 →';
    $('#b1-source').textContent=sourceLabel(step);$('#b1-title').textContent=step.title;$('#b1-quote').textContent=step.quote;$('#b1-explanation').textContent=step.explanation;$('#b1-result').innerHTML=`<strong>任務地圖結果</strong><p>${escapeHtml(step.result)}</p>`;
    const badges=[];if(step.task)badges.push(`<span class="task-${step.task}">Task ${step.task}</span>`);badges.push(`<span>${step.kind==='reject'?'不採用':step.kind==='route'?'來源路線':step.kind==='role'?'身份／情境':'指令判讀'}</span>`);$('#b1-badges').innerHTML=badges.join('');
    const bookmarked=state.bookmarks.includes(step.id);$('#b1-bookmark').textContent=bookmarked?'★':'☆';$('#b1-bookmark').setAttribute('aria-pressed',String(bookmarked));$('#b1-spotlight').checked=state.spotlight;
    route.hidden=true;let target=stepTargets.get(step.id);if(step.mode==='route'){target=$(step.targetSelector);const next=data.steps[index+1],instruction=next?.mode==='route'&&next.from===step.from?'Next 會定位本句指定的下一份來源。':'Next 會返回 Boss Letter，並繼續下一個原文單位。';route.innerHTML=`<strong>Task ${step.task}</strong><span>${escapeHtml(step.name)}</span><small>${instruction}</small>`;route.className=`task-${step.task}`;route.hidden=false;}
    save();syncBookmarks();requestAnimationFrame(()=>scrollToTarget(target));
  }
  function move(next){index=Math.max(0,Math.min(data.steps.length-1,next));render();}
  launch.addEventListener('click',()=>{state.open=true;stage.hidden=false;dock.hidden=false;launch.setAttribute('aria-pressed','true');document.body.classList.add('b1-curation-open');render();});
  $('#b1-close').addEventListener('click',()=>{state.open=false;save();stage.hidden=true;dock.hidden=true;route.hidden=true;clearSpotlight();launch.setAttribute('aria-pressed','false');document.body.classList.remove('b1-curation-open');});
  $('#b1-prev').addEventListener('click',()=>move(index-1));$('#b1-next').addEventListener('click',()=>move(index+1));picker.addEventListener('change',()=>move(data.steps.findIndex(step=>step.id===picker.value)));
  $('#b1-bookmark-picker').addEventListener('change',event=>{const found=data.steps.findIndex(step=>step.id===event.target.value);if(found>=0)move(found);event.target.value='';});
  $('#b1-bookmark').addEventListener('click',()=>{const id=data.steps[index].id;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(value=>value!==id):[...state.bookmarks,id];save();render();});
  $('#b1-spotlight').addEventListener('change',event=>{state.spotlight=event.target.checked;save();render();});
  $('#b1-help').addEventListener('click',()=>{const step=data.steps[index];$('#b1-help-context').textContent=`第 ${index+1} 步：${step.title}`;$('#b1-help-question').value='';$('#b1-help-answer').textContent='';help.showModal();});
  $('#b1-help-submit').addEventListener('click',()=>{const step=data.steps[index],question=$('#b1-help-question').value.trim();$('#b1-help-answer').textContent=question?`先只根據目前原文判斷：${step.explanation} ${step.result}`:'請先輸入你對這一步的問題。';});
  addEventListener('resize',()=>{const step=data.steps[index];spotlight(step.mode==='route'?$(step.targetSelector):stepTargets.get(step.id));});
  if(state.open)launch.click();
})();
