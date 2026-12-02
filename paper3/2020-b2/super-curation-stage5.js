(() => {
  'use strict';
  const config=window.EDMUND_2020_B2_STAGE5;
  const stage4=window.EDMUND_2020_B2_STAGE4;
  const stage4Debug=window.EDMUND_2020_B2_STAGE4_DEBUG;
  const base=window.EDMUND_2020_B2_CURATION_DEBUG;
  if(!config||!stage4?.records?.length||!stage4Debug||!base)return;
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const el=(t,c='',x='')=>{const n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n;};
  const canonical=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();
  const tasks=['A','B','C'];
  const resolved=new Map();
  function transcriptSelectorsFor(needle){
    for(let length=1;length<=4;length++)for(let start=0;start+length<=base.transcriptTurns.length;start++){
      const rows=base.transcriptTurns.slice(start,start+length);if(canonical(rows.map(turn=>turn.text||'').join(' ')).includes(needle))return rows.map(turn=>`#${turn.id}`);
    }
    return [];
  }
  function resolve(ref){
    const key=`${ref.kind}:${ref.phrase}`;if(resolved.has(key))return resolved.get(key);
    let item=null;
    if(ref.kind==='data'){
      const needle=canonical(ref.phrase);
      const record=stage4.records.find(row=>canonical(`${row.excerpt} ${row.heading}`).includes(needle));
      if(record)item={...ref,id:record.id,task:record.task,page:record.page,title:record.sourceTitle,quote:record.excerpt,sourcePhrases:record.matchParts?.length?[...record.matchParts]:[record.exactPhrase||ref.phrase],rootSelector:record.rootSelector};
    }else{
      const needle=canonical(ref.phrase);
      const cue=base.podcastCues.find(row=>canonical(`${row.quote||''} ${row.note||''}`).includes(needle));
      if(cue){const rootSelectors=transcriptSelectorsFor(needle);const transcriptExcerpt=rootSelectors.map(selector=>base.transcriptTurns.find(turn=>turn.id===selector.slice(1))?.text||'').join(' ');const review=stage4Debug.podcastReviews?.find(step=>step.cueId===cue.id);item={...ref,id:`podcast:${cue.id}`,stage4ReviewId:review?.id||null,task:cue.task,page:3,title:'Star Pod Podcast',quote:cue.quote||cue.note,rootSelectors,transcriptExcerpt,rootSelector:rootSelectors[0]||(cue.transcriptTarget?`#${cue.transcriptTarget}`:'#page-3')};}
    }
    resolved.set(key,item);return item;
  }
  const steps=[];
  const unresolvedEvidence=[];
  for(const task of tasks)for(const [unitIndex,unit] of config.tasks[task].units.entries()){
    steps.push({id:`p5-${unit.id.toLowerCase()}`,task,type:'model',unitIndex,unit,title:`Task ${task} · ${unit.task}`});
    for(const [evidenceIndex,ref] of unit.evidence.entries()){
      const evidence=resolve(ref);if(!evidence){unresolvedEvidence.push({task,unitId:unit.id,evidenceIndex,ref});continue;}
      steps.push({id:`p5-${unit.id.toLowerCase()}-source-${evidenceIndex+1}`,task,type:'source',unitIndex,unit,evidence,title:`Task ${task} · 核對原頁證據`});
      steps.push({id:`p5-${unit.id.toLowerCase()}-return-${evidenceIndex+1}`,task,type:'return',unitIndex,unit,evidence,title:`Task ${task} · 返回完整範文`});
    }
  }
  steps.forEach((step,index)=>{step.index=index;});
  const byId=new Map(steps.map(step=>[step.id,step]));
  const firstByTask=Object.fromEntries(tasks.map(task=>[task,steps.find(step=>step.task===task).id]));
  const blank=()=>({schema:config.stateSchema,version:config.version,active:false,task:'A',stepIds:{...firstByTask},completed:[],visited:[],bookmarks:[],spotlight:false});
  function sanitize(raw){const s=blank();if(!raw||raw.version!==config.version)return s;s.task=tasks.includes(raw.task)?raw.task:'A';for(const task of tasks)if(byId.has(raw.stepIds?.[task])&&byId.get(raw.stepIds[task]).task===task)s.stepIds[task]=raw.stepIds[task];s.completed=[...new Set((raw.completed||[]).filter(id=>byId.has(id)))];s.visited=[...new Set((raw.visited||[]).filter(id=>byId.has(id)))];s.bookmarks=[...new Set((raw.bookmarks||[]).filter(id=>byId.has(id)))];s.spotlight=raw.spotlight===true;return s;}
  let state=blank();try{state=sanitize(JSON.parse(localStorage.getItem(config.storageKey)||'null'));}catch{}
  let active=false;
  const current=()=>byId.get(state.stepIds[state.task])||byId.get(firstByTask[state.task]);
  const persist=()=>{state.active=active;try{localStorage.setItem(config.storageKey,JSON.stringify(state));}catch{}};

  function inkPhrase(root,phrase,className){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
    while((node=walker.nextNode())){
      const at=node.data.toLocaleLowerCase('en').indexOf(String(phrase).toLocaleLowerCase('en'));
      if(at<0)continue;
      const range=document.createRange();range.setStart(node,at);range.setEnd(node,at+phrase.length);
      const mark=el('mark',className);mark.append(range.extractContents());range.insertNode(mark);return true;
    }
    return false;
  }
  function appendUnit(container,task,index){
    const unit=config.tasks[task].units[index],span=el('span',`curation-stage5-unit task-${task}`);span.dataset.stage5Unit=unit.id;
    const lines=unit.text.split('\n');
    lines.forEach((line,lineIndex)=>{if(lineIndex)span.append(document.createElement('br'));span.append(unit.id.startsWith('B-')&&lineIndex===0&&lines.length>1?el('strong','curation-stage5-model-subheading',line):document.createTextNode(line));});
    for(const phrase of unit.contentPhrases||[])inkPhrase(span,phrase,`curation-stage5-content task-${task}`);
    for(const phrase of unit.syntaxPhrases||[])inkPhrase(span,phrase,'curation-stage5-syntax');
    container.append(span);return span;
  }
  function mountModels(){
    for(const task of tasks){
      const spec=config.tasks[task],host=$(`#page-${spec.page} .answer-book`);if(!host||$(`#curation-stage5-model-${task}`))continue;
      const section=el('section',`curation-stage5-model task-${task}`);section.id=`curation-stage5-model-${task}`;section.setAttribute('aria-label',`Task ${task} 完整參考範文`);
      section.append(el('h3','',`Task ${task} · ${spec.label} · 完整參考範文`));
      const article=el('article','curation-stage5-model-paper');article.lang='en';
      for(const row of spec.layout){const p=el('p');row.forEach((index,pos)=>{if(pos)p.append(document.createTextNode(' '));appendUnit(p,task,index);});article.append(p);}
      section.append(article);const anchor=host.querySelector('.answer-field');host.insertBefore(section,anchor);
    }
  }
  mountModels();

  const dock=el('aside','curation-dock curation-stage5-dock');dock.hidden=true;dock.setAttribute('aria-label','2020 Super Curation Stage 5 範文導讀');
  dock.innerHTML=`<div class="curation-top"><span class="curation-kicker">2020 B2 · SUPER CURATION · STAGE 5</span><button type="button" id="stage5-close" aria-label="關閉 Stage 5">×</button></div>
    <div class="curation-actions curation-actions-top"><button type="button" id="stage5-prev">← 上一步</button><button type="button" id="stage5-help">需要更多協助</button><button type="button" id="stage5-next">下一步 →</button></div>
    <div class="curation-header"><span>完整範文保持可見；逐句理解功能、結構、語境及證據。</span><button type="button" id="stage5-bookmark" aria-label="將本步加入書籤">☆</button></div>
    <div class="curation-jump"><label>跳至步驟<select id="stage5-jump"></select></label><label>任務<select id="stage5-task"><option value="A">Task A</option><option value="B">Task B</option><option value="C">Task C</option></select></label></div>
    <div class="curation-step-meta"><span id="stage5-step-id"></span><span id="stage5-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="stage5-step-count"></span><progress id="stage5-progress" min="0" max="${steps.length}" value="0"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="stage5-spotlight"> 聚光燈</label><span>Stage 5 / 5</span></div>
    <div class="curation-content"><p id="stage5-source"></p><h2 id="stage5-title"></h2><blockquote id="stage5-quote" lang="en"></blockquote><div id="stage5-analysis"></div></div>
    <div class="curation-save"><small id="stage5-status" role="status">Stage 5 進度只儲存在此瀏覽器。</small></div>`;
  const bank=el('aside','curation-stage5-bank');bank.hidden=true;bank.innerHTML='<header><h2>寫作證據庫</h2><p>紅線＝已在目前範文使用；不是 Type 6 淘汰線。</p></header><ol></ol>';
  const preview=el('aside','curation-stage5-preview');preview.hidden=true;preview.setAttribute('role','dialog');preview.setAttribute('aria-label','原頁取證');preview.innerHTML='<header data-stage5-preview-handle><strong>原頁取證</strong><span>可拖曳 · 可調整大小</span><button type="button" aria-label="關閉原頁取證">×</button></header><div class="curation-stage5-preview-body"></div><footer><button type="button">← 返回完整範文</button></footer>';
  const help=el('dialog','curation-help-dialog curation-stage5-help');help.innerHTML='<form method="dialog"><button class="curation-help-close" value="cancel" aria-label="關閉">×</button><h2>Stage 5 句子協助</h2><p>指出你不明白的句式、語境或來源。此處不會改動答題欄或範文。</p><label>你的問題<textarea id="stage5-help-question" rows="4"></textarea></label><p><button value="done">儲存於此瀏覽器</button></p></form>';
  document.body.append(dock,bank,preview,help);
  for(const step of steps){const o=el('option','',`${step.index+1}. ${step.title}`);o.value=step.id;$('#stage5-jump',dock).append(o);}

  function markPhrase(root,phrase){
    const rawNeedle=String(phrase).replace(/^[“”"]|[“”"]$/g,'');if(!rawNeedle)return false;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const segments=[];let text='',node;
    while((node=walker.nextNode())){segments.push({node,start:text.length,end:text.length+node.data.length});text+=node.data;}
    const at=text.toLocaleLowerCase('en').indexOf(rawNeedle.toLocaleLowerCase('en'));if(at<0)return false;
    const finish=at+rawNeedle.length;const first=segments.find(part=>at>=part.start&&at<part.end);const last=segments.find(part=>finish>part.start&&finish<=part.end);if(!first||!last)return false;
    const range=document.createRange();range.setStart(first.node,at-first.start);range.setEnd(last.node,finish-last.start);
    const mark=el('mark','curation-stage5-source-ink');mark.append(range.extractContents());range.insertNode(mark);return true;
  }
  function showPreview(step){
    const body=$('.curation-stage5-preview-body',preview);body.replaceChildren();
    if(step.evidence.transcriptExcerpt){const source=el('blockquote','curation-stage5-transcript-source',step.evidence.transcriptExcerpt);markPhrase(source,step.evidence.phrase);body.append(el('p','curation-stage5-source-label','Star Pod Podcast · 原生逐句稿'),source);preview.hidden=false;return;}
    const selectors=step.evidence.rootSelectors?.length?step.evidence.rootSelectors:[step.evidence.rootSelector];const sources=selectors.map(selector=>/^#[\w-]+$/.test(selector)?document.getElementById(selector.slice(1)):$(selector)).filter(Boolean);
    if(sources.length){const frame=el('div','curation-stage5-source-frame');sources.forEach((source,index)=>{if(index)frame.append(document.createTextNode(' '));const clone=source.cloneNode(true);clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));clone.querySelectorAll('.translation').forEach(node=>node.remove());frame.append(clone);});let marked=false;for(const phrase of step.evidence.sourcePhrases||[step.evidence.phrase]){let hit=markPhrase(frame,phrase);if(!hit)for(const part of phrase.split(/\s*:\s*/).filter(Boolean))hit=markPhrase(frame,part)||hit;marked=marked||hit;}if(!marked){const callout=el('p','curation-stage5-visual-source-callout');callout.append(el('strong','',`圖像標註：`),el('mark','curation-stage5-source-ink',step.evidence.phrase));frame.prepend(callout);}body.append(frame);}else body.append(el('p','',step.evidence.quote));preview.hidden=false;
  }
  function evidenceForTask(task){const list=[];for(const record of stage4.records)if(record.task===task&&record.bankEligible)list.push({id:record.id,quote:record.excerpt,page:record.page});for(const cue of base.podcastCues)if(cue.task===task&&cue.note){const review=stage4Debug.podcastReviews?.find(step=>step.cueId===cue.id);list.push({id:`podcast:${cue.id}`,stage4ReviewId:review?.id||null,quote:cue.quote||cue.note,page:3});}return list;}
  function usedIds(task,position){const ids=new Set();for(const unit of config.tasks[task].units.slice(0,position+1))for(const ref of unit.evidence){const item=resolve(ref);if(item)ids.add(item.id);}return ids;}
  function renderBank(){const step=current(),used=usedIds(state.task,step.unitIndex);$('ol',bank).replaceChildren(...evidenceForTask(state.task).map(item=>{const li=el('li',used.has(item.id)?'is-used':'');li.append(el('q','',item.quote),el('small','',`Data File · 第 ${item.page} 頁`));return li;}));}
  function renderAnalysis(step){const box=$('#stage5-analysis',dock);box.replaceChildren();for(const [label,value] of [['本句任務',step.unit.task],['句式地圖',step.unit.structure],['形式與語意',step.unit.formMeaning],['語境與篇章',step.unit.contextEffect],['句子公式',step.unit.formula]]){const section=el('section');section.append(el('h3','',label),el('p','',value));box.append(section);}}
  function render(focus=true){
    const step=current();state.visited=[...new Set([...state.visited,step.id])];
    $$('.curation-stage5-unit').forEach(node=>node.classList.toggle('is-current',node.dataset.stage5Unit===step.unit.id));
    $('#stage5-task',dock).value=state.task;$('#stage5-jump',dock).value=step.id;$('#stage5-step-id',dock).textContent=`STEP ID · ${step.id}`;$('#stage5-step-count',dock).textContent=`步驟 ${step.index+1} / ${steps.length} · 完成 ${state.completed.length} / ${steps.length}`;$('#stage5-progress',dock).value=state.completed.length;
    $('#stage5-source',dock).textContent=step.type==='model'?`Task ${state.task} · 完整範文`:`${step.evidence.title} · 第 ${step.evidence.page} 頁`;$('#stage5-title',dock).textContent=step.title;$('#stage5-quote',dock).textContent=step.type==='model'?step.unit.text:step.evidence.quote;renderAnalysis(step);
    $('#stage5-prev',dock).disabled=step.index===0;$('#stage5-next',dock).textContent=step.index===steps.length-1?'完成 Stage 5 ✓':'下一步 →';$('#stage5-bookmark',dock).textContent=state.bookmarks.includes(step.id)?'★':'☆';$('#stage5-bookmark-count',dock).textContent=state.bookmarks.length?`${state.bookmarks.length} 個書籤`:'尚無書籤';$('#stage5-spotlight',dock).checked=state.spotlight;
    renderBank();if(step.type==='source')showPreview(step);else preview.hidden=true;
    if(focus){const target=$(`[data-stage5-unit="${step.unit.id}"]`);target?.scrollIntoView({block:'center',behavior:'smooth'});}persist();
  }
  function go(index){const next=steps[Math.max(0,Math.min(steps.length-1,index))];state.task=next.task;state.stepIds[next.task]=next.id;render();}
  function activate(){if(active)return;active=true;state.active=true;base.projectThroughStage(3);stage4Debug.projectAllForStage5();document.body.classList.add('curation-stage5-active');dock.hidden=false;bank.hidden=false;render(false);}
  function deactivate(){if(!active)return;active=false;state.active=false;document.body.classList.remove('curation-stage5-active');dock.hidden=true;bank.hidden=true;preview.hidden=true;stage4Debug.clearStage5Projection();persist();}
  const observer=new MutationObserver(()=>document.body.classList.contains('curation-writing-active')?activate():deactivate());observer.observe(document.body,{attributes:true,attributeFilter:['class']});if(document.body.classList.contains('curation-writing-active'))activate();
  $('#stage5-prev',dock).addEventListener('click',()=>go(current().index-1));$('#stage5-next',dock).addEventListener('click',()=>{const step=current();state.completed=[...new Set([...state.completed,step.id])];if(step.index<steps.length-1)go(step.index+1);else render(false);});
  $('#stage5-jump',dock).addEventListener('change',e=>go(byId.get(e.target.value).index));$('#stage5-task',dock).addEventListener('change',e=>{state.task=e.target.value;render();});$('#stage5-bookmark',dock).addEventListener('click',()=>{const id=current().id;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(x=>x!==id):[...state.bookmarks,id];render(false);});$('#stage5-spotlight',dock).addEventListener('change',e=>{state.spotlight=e.target.checked;document.body.classList.toggle('curation-stage5-spotlight',state.spotlight);persist();});
  $('#stage5-close',dock).addEventListener('click',()=>base.close());preview.addEventListener('click',e=>{if(e.target.closest('button')){preview.hidden=true;const target=$(`[data-stage5-unit="${current().unit.id}"]`);target?.scrollIntoView({block:'center'});}});
  $('#stage5-help',dock).addEventListener('click',()=>{try{$('#stage5-help-question',help).value=localStorage.getItem(`${config.storageKey}:help`)||'';}catch{}if(typeof help.showModal==='function')help.showModal();else help.open=true;});
  help.addEventListener('close',()=>{try{localStorage.setItem(`${config.storageKey}:help`,$('#stage5-help-question',help).value);}catch{}});
  let drag=null;const handle=$('[data-stage5-preview-handle]',preview);
  handle.addEventListener('pointerdown',event=>{if(event.target.closest('button'))return;const rect=preview.getBoundingClientRect();preview.style.inset='auto';preview.style.left=`${rect.left}px`;preview.style.top=`${rect.top}px`;preview.style.width=`${rect.width}px`;preview.style.height=`${rect.height}px`;drag={x:event.clientX-rect.left,y:event.clientY-rect.top};handle.setPointerCapture(event.pointerId);});
  handle.addEventListener('pointermove',event=>{if(!drag)return;const x=Math.max(4,Math.min(innerWidth-preview.offsetWidth-4,event.clientX-drag.x));const y=Math.max(4,Math.min(innerHeight-preview.offsetHeight-4,event.clientY-drag.y));preview.style.left=`${x}px`;preview.style.top=`${y}px`;});
  handle.addEventListener('pointerup',event=>{drag=null;handle.releasePointerCapture?.(event.pointerId);});
  window.EDMUND_2020_B2_STAGE5_DEBUG=Object.freeze({steps:steps.map(x=>({...x})),unresolvedEvidence:unresolvedEvidence.map(item=>({...item})),getState:()=>({...state,currentStepId:current().id}),activate,deactivate,goById:id=>{if(byId.has(id))go(byId.get(id).index);},reset:()=>{state=blank();active=false;activate();}});
})();
