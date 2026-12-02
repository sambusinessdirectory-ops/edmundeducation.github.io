(() => {
  'use strict';

  /*
   * Stage 5 controller. Baseline: d434c49d800bb289b031609f696e857373128648.
   * Governing evidence is recorded in super-curation-stage5-data.js. Status: local review only.
   */
  const data = window.EDMUND_2016_B2_CURATION_STAGE5;
  const part1 = window.EDMUND_2016_B2_CURATION_DEBUG;
  const stage3 = window.EDMUND_2016_B2_CURATION_STAGE3_DEBUG;
  const stage4 = window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG;
  if (!data?.tasks || !part1 || !stage3 || !stage4) return;

  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const make = (tag, className='', text='') => { const node=document.createElement(tag); if(className)node.className=className; if(text)node.textContent=text; return node; };
  const canonical = value => String(value||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();
  const taskKeys = ['A','B','C'];
  const allUnits = new Map(taskKeys.flatMap(task => data.tasks[task].units.map((unit,index) => [unit.id,{...unit,task,index}])));
  const sequences=Object.fromEntries(taskKeys.map(task=>[task,data.tasks[task].units.flatMap((unit,unitIndex)=>{
    const unitStep={id:unit.id,kind:'unit',task,unitId:unit.id,unitIndex};
    const routes=(unit.sources||[]).flatMap((reference,sourceIndex)=>{
      const stem=`${unit.id}--${reference.id}`;
      return [
        {id:`${stem}--visit`,kind:'visit',task,unitId:unit.id,unitIndex,sourceIndex,reference},
        {id:`${stem}--return`,kind:'return',task,unitId:unit.id,unitIndex,sourceIndex,reference}
      ];
    });
    return [unitStep,...routes];
  })]));
  const journey=taskKeys.flatMap(task=>sequences[task]);
  const allSteps=new Map(journey.map((step,index)=>[step.id,{...step,index,taskIndex:sequences[step.task].findIndex(item=>item.id===step.id)}]));
  const sourceCache = new Map();
  const targetAudit = [];
  const sourceMarkAudit=[];
  const transactionLog = [];
  let active=false;
  let previewPointer=null;

  function blankState(){return {stepId:journey[0].id,bookmarks:[],spotlight:true,complete:false,previewRect:null,updated:Date.now()};}
  function restore(raw,{legacySchema=data.schema}={}){
    const clean=blankState(); if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
    const legacyTask=taskKeys.includes(raw.task)?raw.task:'A';
    const requested=legacySchema===1?data.tasks[legacyTask].units[Math.max(0,Math.min(data.tasks[legacyTask].units.length-1,Number(raw.positions?.[legacyTask])||0))]?.id:legacySchema===2?raw.stepIds?.[legacyTask]:raw.stepId;
    clean.stepId=allSteps.has(requested)?requested:journey[0].id;
    clean.bookmarks=[...new Set((Array.isArray(raw.bookmarks)?raw.bookmarks:[]).filter(id=>allUnits.has(id)))];
    clean.spotlight=raw.spotlight!==false;
    clean.complete=raw.complete===true||(legacySchema===2&&taskKeys.every(task=>raw.completeTasks?.includes(task)));
    if(raw.previewRect&&['left','top','width','height'].every(key=>Number.isFinite(Number(raw.previewRect[key]))))clean.previewRect=Object.fromEntries(['left','top','width','height'].map(key=>[key,Number(raw.previewRect[key])]));
    return clean;
  }
  let state=blankState();
  try{const stored=JSON.parse(localStorage.getItem(data.storageKey)||'null');if(stored?.schema===data.schema&&stored.version===data.version)state=restore(stored.state);else if(stored?.schema===2&&stored.version==='2016-b2-super-curation-stage5-v2-auto-source-visits')state=restore(stored.state,{legacySchema:2});else if(stored?.schema===1&&stored.version==='2016-b2-super-curation-stage5-v1')state=restore(stored.state,{legacySchema:1});}catch(error){console.warn('2016 Stage 5 progress could not be restored.',error);}
  const currentStep=()=>allSteps.get(state.stepId)||allSteps.get(journey[0].id);
  const currentTaskKey=()=>currentStep().task;
  const currentTask=()=>data.tasks[currentTaskKey()];
  const currentPosition=()=>currentStep().index;
  const currentUnit=()=>currentTask().units[currentStep().unitIndex];
  function persist(message='Stage 5 進度已自動儲存在此瀏覽器'){
    state.updated=Date.now();
    try{localStorage.setItem(data.storageKey,JSON.stringify({schema:data.schema,version:data.version,state}));$('#curation-save-status').textContent=message;}catch{$('#curation-save-status').textContent='未能儲存；本次操作仍可繼續。';}
  }

  function wrapPhrase(root,phrase,className){
    const ownClass=className.includes('curation-stage5-structure')?'.curation-stage5-structure':'.curation-stage5-keyword';
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement?.closest(ownClass)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    const nodes=[];let node,offset=0;while((node=walker.nextNode())){nodes.push({node,start:offset,end:offset+node.length});offset+=node.length;}
    const text=nodes.map(item=>item.node.data).join('');const at=text.toLocaleLowerCase().indexOf(phrase.toLocaleLowerCase());if(at<0)return false;
    const first=nodes.find(item=>item.end>at),last=nodes.find(item=>item.end>=at+phrase.length);if(!first||!last)return false;
    const range=document.createRange();range.setStart(first.node,at-first.start);range.setEnd(last.node,at+phrase.length-last.start);
    const mark=make('span',className);mark.append(range.extractContents());range.insertNode(mark);return true;
  }

  const modelNodes=new Map();
  function buildModels(){
    for(const task of taskKeys){
      const spec=data.tasks[task],first=$(spec.answerSelectors[0]);if(!first)continue;
      const host=make('section',`curation-stage5-model curation-stage5-model-${task}`);host.dataset.task=task;host.setAttribute('aria-label',`Task ${task} 完整參考成品`);
      const head=make('header');head.append(make('span',`curation-stage5-task-badge task-${task}`,task),make('div','curation-stage5-model-title'));
      $('div',head).append(make('small','',`Task ${task} · ${spec.genre}`),make('h3','',spec.modelTitle));host.append(head);
      const article=make('article');article.lang='en';
      for(const block of spec.blocks){
        if(block.kind==='meta'){
          const row=make('p','curation-stage5-meta');row.append(make('strong','',`${block.label}: `),document.createTextNode(block.text));article.append(row);continue;
        }
        const tag=block.kind==='heading'?'h4':'p';const container=make(tag,`curation-stage5-block curation-stage5-${block.kind}`);
        for(const [index,unit] of block.units.entries()){
          const span=make('span','curation-stage5-unit',unit.text);span.dataset.unitId=unit.id;span.dataset.task=task;span.tabIndex=0;span.setAttribute('role','button');span.setAttribute('aria-label',`${unit.text}；按此查看句式分析`);
          container.append(span);if(index<block.units.length-1)container.append(document.createTextNode(' '));
          modelNodes.set(unit.id,span);
        }
        article.append(container);
      }
      host.append(article);
      const answerActions=make('div','curation-stage5-answer-actions');
      const write=make('button','',`回到 Task ${task} 作答欄`);write.type='button';write.addEventListener('click',()=>focusAnswer(task));
      answerActions.append(write,make('span','',`直接使用原問答冊欄位 · ${spec.target}`));host.append(answerActions);
      first.closest('.museum-answer').append(host);
    }
    for(const [id,node] of modelNodes){const unit=allUnits.get(id);for(const phrase of unit.structures||[])if(!wrapPhrase(node,phrase,'curation-stage5-structure'))targetAudit.push({unitId:id,kind:'structure',phrase});for(const phrase of unit.keywords||[])if(!wrapPhrase(node,phrase,`curation-stage5-keyword keyword-${unit.task}`))targetAudit.push({unitId:id,kind:'keyword',phrase});}
  }
  buildModels();

  const bank=make('aside','curation-stage5-bank');bank.hidden=true;bank.setAttribute('aria-label','Stage 5 範文證據庫');
  const preview=make('aside','curation-stage5-preview');preview.hidden=true;preview.setAttribute('role','dialog');preview.setAttribute('aria-modal','false');preview.setAttribute('aria-label','原文取證視窗');
  preview.innerHTML='<header><strong>原文取證</strong><span>藍線＝這個原文點已用於完整成品</span><button type="button" aria-label="關閉原文取證視窗">×</button></header><div class="curation-stage5-preview-quote"></div><div class="curation-stage5-preview-body"></div>';
  $('header button',preview).addEventListener('click',()=>{preview.hidden=true;});
  for(const corner of ['nw','ne','sw','se']){const handle=make('span',`curation-resize-handle curation-resize-${corner}`);handle.dataset.resize=corner;handle.setAttribute('aria-label',`調整原文取證視窗大小 · ${corner}`);preview.append(handle);}
  document.body.append(bank,preview);

  function sourceInfo(reference){
    const key=`${reference.stage}:${reference.id}`;if(sourceCache.has(key))return sourceCache.get(key);
    let info=null;
    if(reference.stage==='stage1'){
      const step=window.EDMUND_2016_B2_CURATION.steps.find(item=>item.id===reference.id);
      if(step){const quote=step.phrase||step.quote||step.title;info={...reference,kind:'text',label:step.sourcePage||'Data File / Question-Answer Book',quote,phrases:[quote],page:step.page||Number(step.selector?.match(/#page-(\d+)/)?.[1]),selector:step.selector};}
    }else if(reference.stage==='stage3'){
      const cue=window.EDMUND_2016_B2_STAGE3.cues.find(item=>`p3-cue-${item.id}`===reference.id);
      if(cue)info={...reference,kind:'note',label:'Part B 錄音 · 已核對筆記',quote:cue.note,phrases:[cue.note],page:3,selector:window.EDMUND_2016_B2_STAGE3.fields.find(field=>field.id===cue.field)?.selector};
    }else if(reference.stage==='stage4'){
      const record=window.EDMUND_2016_B2_CURATION_STAGE4.records.find(item=>item.id===reference.id);
      if(record)info={...reference,kind:'text',label:`${record.sourcePage} · ${record.sourceTitle}`,quote:record.excerpt,phrases:record.matchParts?.length?record.matchParts:[record.excerpt],page:window.EDMUND_2016_B2_CURATION_STAGE4.sources.find(source=>source.key===record.sourceKey)?.page,selector:record.rootSelector,record};
    }
    if(!info)targetAudit.push({source:key,reason:'source-record-missing'});sourceCache.set(key,info);return info;
  }
  const uniqueRefs=task=>{
    const map=new Map();for(const unit of data.tasks[task].units)for(const reference of unit.sources||[]){const key=`${reference.stage}:${reference.id}`;if(!map.has(key))map.set(key,{...reference,units:[]});map.get(key).units.push(unit.id);}return [...map.values()];
  };
  const usedKeys=task=>{
    const used=new Set(),position=currentPosition();
    for(const step of journey.slice(0,position+1))if(step.task===task&&step.kind==='visit')used.add(`${step.reference.stage}:${step.reference.id}`);
    return used;
  };

  function buildBank(){
    bank.innerHTML='<header><h2>完整成品取證</h2><p>紅線＝已在單一 A→B→C 流程的目前位置或較早位置使用；不是淘汰。</p></header><ol></ol>';
  }
  buildBank();

  function renderBank(){
    const task=currentTaskKey(),used=usedKeys(task),list=$('ol',bank);list.replaceChildren();
    for(const reference of uniqueRefs(task)){
      const info=sourceInfo(reference);if(!info)continue;const key=`${reference.stage}:${reference.id}`;
      const li=make('li',used.has(key)?'is-used':'');li.dataset.sourceKey=key;
      const button=make('button','',info.quote);button.type='button';button.addEventListener('click',()=>openPreview(reference));
      li.append(button,make('small','',info.label),make('span','curation-stage5-use-label',used.has(key)?'已用於成品':'稍後使用'));list.append(li);
    }
  }

  function pageForSource(info){
    const page=info.page?$( `#page-${info.page}`):$(info.selector)?.closest('.paper-page');if(!page)return null;
    let sourceFieldIndex=-1;
    if(info.kind==='note'&&info.selector){try{const sourceField=$(info.selector);sourceFieldIndex=$$('textarea,input',page).indexOf(sourceField);}catch{sourceFieldIndex=-1;}}
    const copy=page.cloneNode(true);copy.hidden=false;copy.removeAttribute('id');$$('[id]',copy).forEach(node=>node.removeAttribute('id'));$$('.curation-stage5-model',copy).forEach(node=>node.remove());$$('textarea,input',copy).forEach((field,index)=>{const original=$$('textarea,input',page)[index];if(original)field.value=original.value;field.disabled=true;});copy.setAttribute('inert','');return {copy,page,sourceFieldIndex};
  }
  function markPhrase(root,phrase){
    const target=String(phrase||'').replace(/^[“”"]|[“”"]$/g,'').trim();if(!target)return 0;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement?.closest('.translation,.curation-stage5-source-use-mark,.curation-stage5-note-mirror,script,style')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    const nodes=[];let node,offset=0;while((node=walker.nextNode())){nodes.push({node,start:offset,end:offset+node.length});offset+=node.length;}
    const text=nodes.map(item=>item.node.data).join('');let start=text.toLocaleLowerCase().indexOf(target.toLocaleLowerCase()),end=start+target.length;
    if(start<0){
      const normalizeWithMap=value=>{let normalized='',map=[],rawOffset=0,space=false;for(const character of value){const folded=character.normalize('NFKC').toLocaleLowerCase().replace(/[’‘“”]/g,"'").replace(/[^\p{L}\p{N}]+/gu,' ');for(const part of folded){if(part===' '){if(!normalized||space)continue;normalized+=' ';map.push(rawOffset);space=true;}else{normalized+=part;map.push(rawOffset);space=false;}}rawOffset+=character.length;}if(normalized.endsWith(' ')){normalized=normalized.slice(0,-1);map=map.slice(0,-1);}return {normalized,map};};
      const haystack=normalizeWithMap(text),needle=canonical(target),normalizedAt=haystack.normalized.indexOf(needle);if(normalizedAt<0)return 0;
      start=haystack.map[normalizedAt];const finalOffset=haystack.map[normalizedAt+needle.length-1],finalCharacter=text.slice(finalOffset).match(/^./u)?.[0]||'';end=finalOffset+finalCharacter.length;
    }
    const first=nodes.find(item=>item.end>start),last=nodes.find(item=>item.end>=end);if(!first||!last)return 0;
    const range=document.createRange();range.setStart(first.node,start-first.start);range.setEnd(last.node,end-last.start);const mark=make('mark','curation-stage5-source-use-mark');mark.append(range.extractContents());range.insertNode(mark);return 1;
  }
  function applySourceMark(payload,info){
    if(!payload)return 0;
    if(info.kind==='note'){
      const field=$$('textarea,input',payload.copy)[payload.sourceFieldIndex]||$$('textarea',payload.copy).find(item=>item.value.includes(info.quote));if(!field)return 0;
      const mirror=make('div','curation-stage5-note-mirror',info.quote);mirror.setAttribute('aria-label','成品已使用的錄音筆記原文');field.insertAdjacentElement('afterend',mirror);return 1;
    }
    let count=0;for(const phrase of info.phrases||[info.quote])count+=markPhrase(payload.copy,phrase);return count;
  }
  const clamp=(value,min,max)=>Math.max(min,Math.min(value,max));
  function previewBounds(){
    const visibleRect=node=>node&&!node.hidden&&getComputedStyle(node).display!=='none'&&node.getClientRects().length?node.getBoundingClientRect():null;
    const stageRect=visibleRect($('.curation-stage')),dockRect=visibleRect($('.curation-dock')),bankRect=visibleRect(bank),mobile=innerWidth<=700,gap=12;
    let left=gap,right=innerWidth-gap,top=Math.max(gap,(stageRect?.bottom||88)+gap),bottom=innerHeight-gap;
    if(mobile){if(dockRect&&dockRect.top>top+220)bottom=Math.min(bottom,dockRect.top-gap);}else{if(dockRect)left=Math.max(left,dockRect.right+gap);if(bankRect)right=Math.min(right,bankRect.left-gap);}
    if(right-left<300){left=gap;right=innerWidth-gap;}if(bottom-top<190){top=gap;bottom=innerHeight-gap;}
    return {left,right,top,bottom,width:right-left,height:bottom-top};
  }
  function placePreview(){
    const bounds=previewBounds(),maxWidth=Math.min(760,bounds.width),maxHeight=Math.min(700,bounds.height),minWidth=Math.min(360,maxWidth),minHeight=Math.min(260,maxHeight);
    const fallback={width:Math.min(700,maxWidth),height:Math.min(620,maxHeight)},saved=state.previewRect||{};
    let width=clamp(Number(saved.width)||fallback.width,minWidth,maxWidth),height=clamp(Number(saved.height)||fallback.height,minHeight,maxHeight);
    let left=clamp(Number(saved.left)||bounds.left+(bounds.width-width)/2,bounds.left,bounds.right-width),top=clamp(Number(saved.top)||bounds.top+18,bounds.top,bounds.bottom-height),placement='bounded';
    const unitRect=modelNodes.get(currentUnit().id)?.getBoundingClientRect(),gap=14;
    const overlaps=unitRect&&!(left+width<unitRect.left||left>unitRect.right||top+height<unitRect.top||top>unitRect.bottom);
    if(overlaps){
      const rightSpace=bounds.right-unitRect.right-gap,leftSpace=unitRect.left-gap-bounds.left,sideMinimum=Math.min(460,maxWidth);
      if(rightSpace>=sideMinimum){width=Math.min(width,rightSpace);left=unitRect.right+gap;top=clamp(top,bounds.top,bounds.bottom-height);placement='right';}
      else if(leftSpace>=sideMinimum){width=Math.min(width,leftSpace);left=unitRect.left-gap-width;top=clamp(top,bounds.top,bounds.bottom-height);placement='left';}
      else{
        const below=bounds.bottom-unitRect.bottom-gap,above=unitRect.top-gap-bounds.top,verticalMinimum=Math.min(280,maxHeight);
        if(below>=verticalMinimum){height=Math.min(height,below);top=unitRect.bottom+gap;left=clamp(left,bounds.left,bounds.right-width);placement='below';}
        else if(above>=verticalMinimum){height=Math.min(height,above);top=unitRect.top-gap-height;left=clamp(left,bounds.left,bounds.right-width);placement='above';}
      }
    }
    Object.assign(preview.style,{left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`});preview.dataset.placement=placement;
    const finalRect=preview.getBoundingClientRect();state.previewRect={left:finalRect.left,top:finalRect.top,width:finalRect.width,height:finalRect.height};
  }
  function rememberPreviewRect(){if(preview.hidden)return;const r=preview.getBoundingClientRect();state.previewRect={left:r.left,top:r.top,width:r.width,height:r.height};persist('原文取證視窗位置已儲存');}
  function revealSourceMark(body){
    const target=$('.curation-stage5-source-use-mark,.curation-stage5-note-mirror',body);if(!target)return false;
    const align=()=>{if(preview.hidden||!target.isConnected)return;const bodyRect=body.getBoundingClientRect(),targetRect=target.getBoundingClientRect(),offset=targetRect.top-bodyRect.top-Math.max(18,(body.clientHeight-targetRect.height)/2);body.scrollTop=Math.max(0,body.scrollTop+offset);target.classList.add('is-source-focus');};
    align();requestAnimationFrame(align);return true;
  }
  function openPreview(reference,{automatic=false}={}){
    const info=sourceInfo(reference);if(!info)return;
    $('header strong',preview).textContent=info.label;
    const quote=$('.curation-stage5-preview-quote',preview);quote.textContent=info.quote;quote.className='curation-stage5-preview-quote is-used-source';
    const payload=pageForSource(info),body=$('.curation-stage5-preview-body',preview),markCount=applySourceMark(payload,info);body.replaceChildren(payload?.copy||make('p','curation-stage5-preview-error','未能載入原頁；右側仍保留已核對的精確引文。'));
    preview.dataset.sourceKey=`${reference.stage}:${reference.id}`;preview.dataset.stepId=currentStep().id;preview.dataset.automatic=String(automatic);preview.dataset.markCount=String(markCount);preview.hidden=false;placePreview();revealSourceMark(body);
    if(!markCount&&!sourceMarkAudit.some(item=>item.sourceKey===preview.dataset.sourceKey))sourceMarkAudit.push({sourceKey:preview.dataset.sourceKey,stepId:currentStep().id,reason:'exact-source-mark-missing'});
    if(transactionLog.at(-1)?.stepId!==currentStep().id||transactionLog.at(-1)?.sourceKey!==preview.dataset.sourceKey)transactionLog.push({type:automatic?'source-preview-auto':'source-preview-revisit',sourceKey:preview.dataset.sourceKey,stepId:currentStep().id,unitId:currentUnit().id,markCount,at:Date.now()});
  }
  preview.addEventListener('pointerdown',event=>{
    const handle=event.target.closest('[data-resize]'),head=event.target.closest('header');if(!handle&&!head||event.target.closest('button'))return;
    event.preventDefault();const rect=preview.getBoundingClientRect();previewPointer={id:event.pointerId,mode:handle?handle.dataset.resize:'move',x:event.clientX,y:event.clientY,rect};preview.setPointerCapture(event.pointerId);
  });
  preview.addEventListener('pointermove',event=>{
    if(!previewPointer||event.pointerId!==previewPointer.id)return;const dx=event.clientX-previewPointer.x,dy=event.clientY-previewPointer.y,r=previewPointer.rect,mode=previewPointer.mode;let left=r.left,top=r.top,width=r.width,height=r.height;
    if(mode==='move'){left+=dx;top+=dy;}else{if(mode.includes('w')){left+=dx;width-=dx;}if(mode.includes('e'))width+=dx;if(mode.includes('n')){top+=dy;height-=dy;}if(mode.includes('s'))height+=dy;}
    const bounds=previewBounds(),maxWidth=Math.min(760,bounds.width),maxHeight=Math.min(700,bounds.height);width=clamp(width,Math.min(300,maxWidth),maxWidth);height=clamp(height,Math.min(190,maxHeight),maxHeight);left=clamp(left,bounds.left,bounds.right-width);top=clamp(top,bounds.top,bounds.bottom-height);Object.assign(preview.style,{left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`});
  });
  preview.addEventListener('pointerup',()=>{previewPointer=null;rememberPreviewRect();});preview.addEventListener('lostpointercapture',()=>{previewPointer=null;});
  function fitPreview(){if(preview.hidden)return;placePreview();}

  const analysis=make('section','curation-stage5-analysis');
  function renderDock(){
    const spec=currentTask(),unit=currentUnit(),step=currentStep(),task=step.task,index=currentPosition(),info=step.reference?sourceInfo(step.reference):null;
    $('.curation-dock > header span').textContent='2016 B2 · SUPER CURATION · STAGE 5';
    $('#curation-source').textContent=`Task ${task} / Task ${spec.taskNumber} · ${spec.genre} · ${spec.target}`;
    const phase=step.kind==='visit'?'原文取證':step.kind==='return'?'返回完整成品':unit.role==='heading'?'段落標題':unit.role==='salutation'?'稱呼':unit.role==='signoff'?'結語':'目前焦點';
    $('#curation-title').textContent=`${spec.modelTitle} · ${phase}`;
    $('#curation-quote').textContent=step.kind==='visit'?'原文視窗已自動開啟；藍線標示這個成品句實際使用的原文。':step.kind==='return'?'原文視窗已關閉；焦點返回同一個完整成品句。':'完整成品一直顯示在中央；綠框標示目前分析位置。';
    $('#curation-translation').textContent=`讀者：${spec.audience}`;
    $('#curation-type').textContent='內容以 Task 顏色標示；淡紫色標示可遷移句式。';
    analysis.replaceChildren();
    if(step.kind!=='unit')analysis.append(make('p',`curation-stage5-step-banner is-${step.kind}`,step.kind==='visit'?`原文取證 · 第 ${step.sourceIndex+1}/${unit.sources.length} 個來源`:`返回完整成品 · 已核對第 ${step.sourceIndex+1}/${unit.sources.length} 個來源`));
    const sections=step.kind==='visit'?
      [['這個來源支持甚麼',unit.function],['原文證據',info?.quote||'—'],['成品如何使用',unit.text],['證據狀態','這個來源已在本步標為成品已用；右側證據列同步顯示紅線。'],['下一步','按「返回完整成品」會關閉原文視窗，並回到同一個成品句。']]:
      step.kind==='return'?
      [['剛核對的來源',info?.quote||'—'],['返回的成品句',unit.text],['這一步保留甚麼','原文來源、已用狀態和成品位置均已保留。'],['接下來',step.sourceIndex+1<unit.sources.length?'下一步會檢查這個成品句的另一個來源。':'下一步會繼續完整成品導讀。'],['如需重看','可用下方按鈕重新打開剛才的原文；返回上一步亦會重新進入自動取證。']]:
      [['這部分做甚麼',unit.function],['形式與語意',unit.form],['語境與讀者效果',unit.effect],['可遷移句型',unit.transfer],['精準度與限制',unit.caution]];
    for(const [label,value] of sections){const section=make('section');section.append(make('h3','',label),make('p','',value||'—'));analysis.append(section);}
    const actions=make('div','curation-stage5-unit-actions');
    const actionSources=step.kind==='unit'?(unit.sources||[]):step.reference?[step.reference]:[];
    for(const source of actionSources){const sourceRecord=sourceInfo(source);if(!sourceRecord)continue;const button=make('button','',`${step.kind==='unit'?'查看原文':'重新查看這個原文'} · ${sourceRecord.label}`);button.type='button';button.addEventListener('click',()=>openPreview(source,{automatic:false}));actions.append(button);}
    const write=make('button','curation-stage5-write-button','回到原問答冊作答欄');write.type='button';write.addEventListener('click',()=>focusAnswer(task));actions.append(write);analysis.append(actions);
    $('#curation-explanation').replaceChildren(analysis);$('#curation-points').hidden=true;
    $('#curation-step-id').textContent=`STEP ID · ${step.id}`;$('#curation-step-count').textContent=`Stage 5 · ${index+1}/${journey.length}`;$('#curation-progress').max=journey.length;$('#curation-progress').value=index+1;
    $('#curation-prev').disabled=index===0;$('#curation-next').disabled=false;$('#curation-next').textContent=index===journey.length-1?'完成 Stage 5 ✓':step.kind==='visit'?'返回完整成品 →':step.kind==='return'?'下一個教學步驟 →':'下一步 →';
    $('#curation-bookmark').textContent=state.bookmarks.includes(unit.id)?'★':'☆';$('#curation-bookmark').setAttribute('aria-pressed',String(state.bookmarks.includes(unit.id)));$('#curation-bookmark-count').textContent=state.bookmarks.length?`${state.bookmarks.length} 個書籤`:'尚無書籤';$('#curation-spotlight').checked=state.spotlight;
    $('#curation-step-jump').replaceChildren(...journey.map((item,i)=>{const sequenceUnit=data.tasks[item.task].units[item.unitIndex],sourceRecord=item.reference?sourceInfo(item.reference):null,label=item.kind==='visit'?`Task ${item.task} · 查看原文 · ${sourceRecord?.label||item.reference.id}`:item.kind==='return'?`Task ${item.task} · 返回成品 · ${sequenceUnit.text.slice(0,42)}`:`Task ${item.task} · 句子 · ${sequenceUnit.text.slice(0,50)}`;const option=make('option','',`${i+1}. ${label}${label.length>74?'…':''}`);option.value=item.id;option.selected=i===index;return option;}));
    const placeholder=make('option','','選擇書籤');placeholder.value='';$('#curation-bookmark-jump').replaceChildren(placeholder,...state.bookmarks.map(id=>{const item=allUnits.get(id),option=make('option','',`Task ${item.task} · ${item.text.slice(0,52)}`);option.value=id;return option;}));
  }

  function renderModels(focus=false){
    const activeTask=currentTaskKey(),position=currentPosition();for(const task of taskKeys){const model=$(`.curation-stage5-model-${task}`);model.hidden=task!==activeTask;for(const unit of data.tasks[task].units){const node=modelNodes.get(unit.id),reached=allSteps.get(unit.id).index<=position;node.classList.toggle('is-reached',reached);node.classList.toggle('is-current',task===activeTask&&unit.id===currentUnit().id);}}
    if(focus){const node=modelNodes.get(currentUnit().id);node?.scrollIntoView({block:'center',behavior:currentStep().kind==='visit'||matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});node?.focus({preventScroll:true});}
  }
  function renderRail(){
    for(const item of $$('.curation-stage-item')){item.classList.remove('active');item.setAttribute('aria-current','false');}
    taskKeys.forEach((_,i)=>{});for(const stage of ['instruction','categorize','podcast','data']){const item=$(`.curation-stage-item[data-stage="${stage}"]`);item?.classList.add('complete');const dot=$('.curation-stage-dot',item);if(dot)dot.textContent='✓';}
    const item=$('.curation-stage-item[data-stage="writing"]');item.disabled=false;item.classList.add('active');item.classList.toggle('complete',state.complete);item.setAttribute('aria-current','step');$('.curation-stage-dot',item).textContent=state.complete?'✓':'5';$('.curation-stage-count',item).textContent=`${currentPosition()+1}/${journey.length}`;
  }
  function render(focus=false){if(!active)return;renderDock();renderModels(focus);renderBank();renderRail();persist();const step=currentStep();if(step.kind==='visit')openPreview(step.reference,{automatic:true});else preview.hidden=true;}
  function focusAnswer(task){const field=$(data.tasks[task].answerSelectors[0]);field?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});field?.focus({preventScroll:true});}
  function switchTask(task,focus=false){if(!taskKeys.includes(task))return;go(allSteps.get(sequences[task][0].id).index,focus);}
  function go(index,focus=true){const position=Math.max(0,Math.min(journey.length-1,index));state.stepId=journey[position].id;preview.hidden=true;render(focus);}
  function next(){const index=currentPosition();if(index<journey.length-1){go(index+1,true);return;}state.complete=true;render(false);persist('Stage 5 三項完整成品導讀已完成。');}

  function preserveEarlierAnnotations(){
    stage3.getState().active?stage3.leave({preserveAnnotations:true,switchStage:false}):stage3.showAllAnnotations();
    if(stage4.getState().active)stage4.leave({switchStage:false,preserveAnnotations:true});
    stage4.showAllAnnotations?.();part1.showAllAnnotations?.();window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.showAllAnnotations?.();
  }
  function enter(){
    preserveEarlierAnnotations();active=true;document.body.classList.add('curation-active','curation-stage5-active');document.body.classList.remove('curation-stage2-active','curation-stage3-active','curation-stage4-active');
    $('.curation-stage').hidden=false;$('.curation-dock').hidden=false;$('.curation-task-map').hidden=true;bank.hidden=false;$('#curation-toggle').setAttribute('aria-pressed','true');render(true);
  }
  function leave(options={}){active=false;preview.hidden=true;bank.hidden=true;document.body.classList.remove('curation-stage5-active');persist();if(options.switchStage!==false)part1.open();}
  function activeEvent(event){if(!active)return false;event.preventDefault();event.stopImmediatePropagation();return true;}

  const stageButton=$('.curation-stage-item[data-stage="writing"]');stageButton.disabled=false;$('.curation-stage-count',stageButton).textContent=`${currentPosition()+1}/${journey.length}`;stageButton.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();enter();},true);
  $('.curation-stage-item[data-stage="instruction"]').addEventListener('click',event=>{if(!activeEvent(event))return;leave({switchStage:true});part1.goById(part1.getState().stepId);},true);
  $('.curation-stage-item[data-stage="categorize"]').addEventListener('click',event=>{if(!activeEvent(event))return;leave({switchStage:false});window.EDMUND_2016_B2_CURATION_STAGE2_DEBUG?.enter();},true);
  $('.curation-stage-item[data-stage="podcast"]').addEventListener('click',event=>{if(!activeEvent(event))return;leave({switchStage:false});stage3.enter();},true);
  $('.curation-stage-item[data-stage="data"]').addEventListener('click',event=>{if(!activeEvent(event))return;leave({switchStage:false});stage4.enter();},true);
  $('#curation-prev').addEventListener('click',event=>{if(!activeEvent(event))return;go(currentPosition()-1,true);},true);
  $('#curation-next').addEventListener('click',event=>{if(!activeEvent(event))return;next();},true);
  $('#curation-step-jump').addEventListener('change',event=>{if(!activeEvent(event))return;const item=allSteps.get(event.target.value);if(item)go(item.index,true);},true);
  $('#curation-bookmark-jump').addEventListener('change',event=>{if(!activeEvent(event))return;const item=allSteps.get(event.target.value);if(item)go(item.index,true);},true);
  $('#curation-bookmark').addEventListener('click',event=>{if(!activeEvent(event))return;const id=currentUnit().id;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(item=>item!==id):[...state.bookmarks,id];render(false);},true);
  $('#curation-spotlight').addEventListener('change',event=>{if(!activeEvent(event))return;state.spotlight=event.target.checked;document.body.classList.toggle('curation-stage5-soft-focus',state.spotlight);persist();},true);
  $('#curation-close').addEventListener('click',()=>{if(active)queueMicrotask(()=>leave({switchStage:false}));},true);
  document.addEventListener('click',event=>{const node=event.target.closest?.('.curation-stage5-unit');if(!active||!node)return;const item=allSteps.get(node.dataset.unitId);if(item)go(item.index,false);},true);
  document.addEventListener('keydown',event=>{if(!active)return;if((event.key==='Enter'||event.key===' ')&&event.target.matches?.('.curation-stage5-unit')){event.preventDefault();const item=allSteps.get(event.target.dataset.unitId);if(item)go(item.index,false);return;}if(/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)||$('.curation-help-dialog').open)return;if(event.key==='ArrowLeft'){event.preventDefault();go(currentPosition()-1,true);}if(event.key==='ArrowRight'){event.preventDefault();next();}if(event.key==='Escape'&&!preview.hidden){event.preventDefault();preview.hidden=true;}},true);
  window.addEventListener('resize',fitPreview);window.visualViewport?.addEventListener('resize',fitPreview);window.addEventListener('pagehide',persist);

  window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG=Object.freeze({
    version:data.version,architectureVersion:data.architectureVersion,storageKey:data.storageKey,tasks:data.tasks,sequences,journey,targetAudit,sourceMarkAudit,transactionLog,
    getState:()=>({...state,active,task:currentTaskKey(),position:currentPosition(),total:journey.length,stepId:currentStep().id,stepKind:currentStep().kind,unitId:currentUnit().id,usedSourceKeys:[...usedKeys(currentTaskKey())],usedSourceKeysByTask:Object.fromEntries(taskKeys.map(task=>[task,[...usedKeys(task)]]))}),
    getModelAudit:()=>Object.fromEntries(taskKeys.map(task=>[task,{unitCount:data.tasks[task].units.length,renderedUnits:$$(`.curation-stage5-model-${task} .curation-stage5-unit`).length,fullText:$(`.curation-stage5-model-${task} article`)?.innerText||'',visible:!$(`.curation-stage5-model-${task}`).hidden}])),
    getBankAudit:()=>({task:currentTaskKey(),rowCount:$$('ol>li',bank).length,usedCount:$$('ol>li.is-used',bank).length}),
    getSequenceAudit:()=>({total:journey.length,unit:journey.filter(step=>step.kind==='unit').length,visit:journey.filter(step=>step.kind==='visit').length,return:journey.filter(step=>step.kind==='return').length,tasks:Object.fromEntries(taskKeys.map(task=>[task,{start:allSteps.get(sequences[task][0].id).index,total:sequences[task].length}]))}),
    getPreviewAudit:()=>{const unitRect=modelNodes.get(currentUnit().id)?.getBoundingClientRect(),rect=preview.hidden?null:preview.getBoundingClientRect(),body=$('.curation-stage5-preview-body',preview),bodyRect=preview.hidden?null:body.getBoundingClientRect(),target=preview.hidden?null:$('.curation-stage5-source-use-mark,.curation-stage5-note-mirror',body),targetRect=target?.getBoundingClientRect(),targetVisible=Boolean(targetRect&&bodyRect&&targetRect.bottom>bodyRect.top+6&&targetRect.top<bodyRect.bottom-6),overlapsCurrent=Boolean(rect&&unitRect&&!(rect.right<unitRect.left||rect.left>unitRect.right||rect.bottom<unitRect.top||rect.top>unitRect.bottom));return {hidden:preview.hidden,sourceKey:preview.dataset.sourceKey||null,stepId:preview.dataset.stepId||null,automatic:preview.dataset.automatic==='true',markCount:Number(preview.dataset.markCount||0),exactMarks:$$('.curation-stage5-source-use-mark',preview).length,noteMirrors:$$('.curation-stage5-note-mirror',preview).length,targetVisible,bodyScrollTop:body?.scrollTop||0,placement:preview.dataset.placement||null,rect:rect?{left:rect.left,top:rect.top,right:rect.right,bottom:rect.bottom,width:rect.width,height:rect.height}:null,overlapsCurrent};},
    enter,leave:options=>leave({switchStage:true,...(options||{})}),switchTask,next,prev:()=>go(currentPosition()-1,true),goById:id=>{const item=allSteps.get(id);if(item)go(item.index,true);},openPreview,setPreviewRect:rect=>{state.previewRect=rect;},
    reset:()=>{state=blankState();active=true;render(true);}
  });
})();
