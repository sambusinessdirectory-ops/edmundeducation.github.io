(() => {
  'use strict';

  const config=window.EDMUND_2017_B2_STAGE5;
  const stage4=window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
  const podcast=window.EDMUND_2017_B2_SUPER_CURATION_PART3;
  if(!config||!stage4||!podcast)return;

  const STORAGE='edmund-paper3-2017-b2-writing-v1';
  const MAIN_STORAGE='edmund-paper3-2017-b2-curation';
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
  const el=(tag,className='',text='')=>{const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;};
  const steps=config.steps;
  const stepById=new Map(steps.map(step=>[step.id,step]));
  const firstByTask=Object.fromEntries(['A','B','C'].map(task=>[task,steps.find(step=>step.task===task).id]));
  const modelUnits=new Map(Object.values(config.tasks).flatMap(task=>task.model.units.map(unit=>[unit.id,unit])));
  const modelStepByUnit=new Map(steps.filter(step=>step.type==='model').map(step=>[step.unitId,step]));
  const sourceById=new Map(stage4.authority.sources.map(source=>[source.id,source]));
  const recordById=new Map(stage4.authority.analysisRecords.map(record=>[record.id,record]));
  const cueById=new Map(podcast.podcastCues.map(cue=>[cue.id,cue]));
  const recordCueMap=new Map([
    ['2017-fact-341-will-include-a-40-metre-waterfall','2017-cue-mall-waterfall-forty-metres'],
    ['2017-fact-350-the-waterfall-caused-clouds-to-form-inside-the-shopping-ce','2017-cue-mall-uk-clouds-power-failure'],
    ['2017-fact-352-they-interfered-with-the-electricity-supply','2017-cue-mall-uk-clouds-power-failure'],
    ['2017-fact-353-caused-a-power-failure','2017-cue-mall-uk-clouds-power-failure'],
    ['2017-fact-389-we-are-going-to-protect-the-orchids-and-the-butterflies','2017-cue-island-protect-orchids-butterflies'],
    ['2017-fact-391-employed-a-firm-of-environmental-consultants','2017-cue-island-environmental-consultants'],
    ['2017-fact-399-let-s-commit-to-keeping-70-of-the-island-as-a-nature-park','2017-cue-island-nature-park-seventy-percent'],
    ['2017-fact-403-put-up-a-wall-of-vegetation','2017-cue-island-vegetation-wall'],
    ['2017-fact-408-keep-out-noise-and-light-pollution','2017-cue-island-vegetation-wall'],
    ['2017-fact-411-the-mall-will-produce-a-certain-amount-of-noise-and-light-','2017-cue-island-wall-position-butterflies'],
    ['2017-fact-412-between-the-shopping-mall-and-the-nature-park','2017-cue-island-wall-position-butterflies'],
    ['2017-fact-413-so-that-the-butterflies-are-not-disturbed','2017-cue-island-wall-position-butterflies'],
    ['2017-fact-419-no-buses-no-cars-no-trains','2017-cue-island-no-vehicles-walking-paths'],
    ['2017-fact-420-just-beautiful-paths-to-walk-on','2017-cue-island-no-vehicles-walking-paths']
  ]);

  function mainState(){
    try{return JSON.parse(localStorage.getItem(MAIN_STORAGE)||'{}')?.state||{};}catch{return {};}
  }
  function nativeDraft(task){
    return config.tasks[task].nativeFields.map(id=>document.getElementById(id)?.value||'').filter(Boolean).join('\n').trim();
  }
  function blankState(){
    const main=mainState();
    return {
      schema:config.stateSchema,version:config.version,active:false,currentStepId:steps[0].id,currentTask:'A',
      taskStepIds:{...firstByTask},completedIds:[],visitedIds:[],plans:{A:'',B:'',C:''},
      drafts:{A:nativeDraft('A'),B:nativeDraft('B'),C:nativeDraft('C')},
      checks:{A:{content:[],genre:[]},B:{content:[],genre:[]},C:{content:[],genre:[]}},
      modelReveal:{A:false,B:false,C:false},currentModelUnit:{A:null,B:null,C:null},
      sourceOrigin:null,previewGeometry:null,evidenceFilter:'A',bookmarks:[],spotlight:main.spotlight!==false,
      translationVisible:!document.body.classList.contains('hide-zh'),updated:Date.now()
    };
  }
  function sanitize(raw){
    const fresh=blankState();if(!raw||typeof raw!=='object')return fresh;
    const validTask=value=>'ABC'.includes(value)?value:'A';
    const migratedStepId=value=>{
      if(stepById.has(value))return value;
      const match=String(value||'').match(/^2017-writing-([abc])-(task-analysis|evidence-plan|draft|content-check|genre-tone-check|fact-tone-check|revise|transfer)$/);
      if(!match)return null;
      if(match[2]==='transfer')return `2017-writing-${match[1]}-submit`;
      if(['task-analysis','evidence-plan','content-check','genre-tone-check','fact-tone-check'].includes(match[2]))return `2017-writing-${match[1]}-draft`;
      if(match[2]==='content-check'||match[2]==='genre-tone-check')return `2017-writing-${match[1]}-fact-tone-check`;
      return `2017-writing-${match[1]}-${match[2]}`;
    };
    fresh.active=raw.active===true;
    fresh.currentStepId=migratedStepId(raw.currentStepId)||steps[0].id;
    fresh.currentTask=validTask(raw.currentTask);
    fresh.completedIds=[...new Set((Array.isArray(raw.completedIds)?raw.completedIds:[]).filter(id=>stepById.has(id)))];
    fresh.visitedIds=[...new Set((Array.isArray(raw.visitedIds)?raw.visitedIds:[]).filter(id=>stepById.has(id)))];
    fresh.bookmarks=[...new Set((Array.isArray(raw.bookmarks)?raw.bookmarks:[]).filter(id=>stepById.has(id)))];
    for(const task of ['A','B','C']){
      const taskStepId=migratedStepId(raw.taskStepIds?.[task]);
      if(taskStepId&&stepById.get(taskStepId)?.task===task)fresh.taskStepIds[task]=taskStepId;
      fresh.plans[task]=typeof raw.plans?.[task]==='string'?raw.plans[task]:'';
      fresh.drafts[task]=typeof raw.drafts?.[task]==='string'?raw.drafts[task]:fresh.drafts[task];
      fresh.modelReveal[task]=raw.modelReveal?.[task]===true;
      fresh.currentModelUnit[task]=modelUnits.has(raw.currentModelUnit?.[task])?raw.currentModelUnit[task]:null;
      for(const kind of ['content','genre']){
        const max=config.tasks[task].checks[kind].length;
        fresh.checks[task][kind]=[...new Set((Array.isArray(raw.checks?.[task]?.[kind])?raw.checks[task][kind]:[]).filter(value=>Number.isInteger(value)&&value>=0&&value<max))];
      }
    }
    fresh.evidenceFilter=['A','B','C'].includes(raw.evidenceFilter)?raw.evidenceFilter:fresh.currentTask;
    fresh.sourceOrigin=raw.sourceOrigin&&stepById.has(raw.sourceOrigin.stepId)?raw.sourceOrigin:null;
    if(raw.previewGeometry&&['left','top','width','height'].every(key=>Number.isFinite(Number(raw.previewGeometry[key]))))fresh.previewGeometry=Object.fromEntries(['left','top','width','height'].map(key=>[key,Number(raw.previewGeometry[key])]));
    fresh.spotlight=raw.spotlight!==false;fresh.translationVisible=raw.translationVisible!==false;
    return fresh;
  }
  let state=blankState();
  try{const saved=JSON.parse(localStorage.getItem(STORAGE)||'null');if(saved?.state)state=sanitize(saved.state);}catch{}
  let saveTimer;
  function persist(message='Stage 5 進度已儲存'){
    state.updated=Date.now();clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      try{localStorage.setItem(STORAGE,JSON.stringify({schema:config.stateSchema,state}));status.textContent=message;}
      catch{status.textContent='儲存空間不足；請先複製答案備份，並保持此頁開啟。';}
    },180);
  }
  function persistNow(message='Stage 5 進度已儲存'){
    clearTimeout(saveTimer);state.updated=Date.now();
    try{localStorage.setItem(STORAGE,JSON.stringify({schema:config.stateSchema,state}));status.textContent=message;return true;}
    catch{status.textContent='儲存空間不足；請先複製答案備份，並保持此頁開啟。';return false;}
  }
  const stageBar=$('#curation-stage');
  const writingStageButton=stageBar?.querySelector('[data-stage-id="writing"]');
  const mainDock=$('#curation-dock');
  const mainBank=$('.curation-contract-bank');
  if(!stageBar||!writingStageButton||!mainDock)return;

  const dock=el('aside','curation-dock curation-writing-dock');dock.id='curation-writing-dock';dock.hidden=true;
  dock.innerHTML=`<div class="curation-dock-top"><strong>SUPER CURATION · 2017 B2 · STAGE 5</strong><button type="button" id="curation-writing-close" aria-label="離開 Super Curation">×</button></div>
    <div class="curation-actions curation-writing-actions"><button type="button" id="curation-writing-prev">← 上一步</button><button type="button" id="curation-writing-help" aria-expanded="false">需要更多幫助</button><button type="button" id="curation-writing-next">下一步 →</button></div>
    <div class="curation-heading"><div><span id="curation-writing-chapter">5 · 三篇寫作</span><strong id="curation-writing-scope">Task A · Task 8</strong></div><button type="button" id="curation-writing-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jumps"><label>跳至步驟<select id="curation-writing-jump" aria-label="Stage 5 步驟"></select></label></div>
    <div class="curation-writing-task-jump" role="group" aria-label="選擇寫作任務"></div>
    <div class="curation-writing-legend" aria-label="範文標記說明"><span class="task-A">A</span><span class="task-B">B</span><span class="task-C">C</span><span class="syntax">句式</span><span class="used">已用證據</span></div>
    <div class="curation-local-progress"><span id="curation-writing-step-count"></span><span id="curation-writing-completion-count"></span></div>
    <div class="curation-content"><p id="curation-writing-source"></p><h2 id="curation-writing-title"></h2><blockquote id="curation-writing-quote" lang="en" hidden></blockquote><div id="curation-writing-explanation"></div></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-writing-spotlight"> 聚光燈</label><button type="button" id="curation-writing-export">複製答題簿內容</button></div>
    <div class="curation-save"><small id="curation-writing-status" role="status">Stage 5 使用獨立、穩定的本機儲存。</small></div>`;
  const status=$('#curation-writing-status',dock);

  const workspace=el('section','paper-page curation-writing-workspace');workspace.id='curation-writing-workspace';workspace.hidden=true;workspace.setAttribute('aria-label','Stage 5 三篇寫作');
  const taskNav=el('nav','curation-writing-task-nav');taskNav.setAttribute('aria-label','選擇寫作任務');
  for(const task of ['A','B','C']){const button=el('button','',`Task ${task} · ${config.tasks[task].taskNumber}`);button.type='button';button.dataset.writingTask=task;button.setAttribute('aria-pressed','false');taskNav.append(button);}
  const workspaceBody=el('div','curation-writing-workspace-body');
  const bridgeRoot=el('section','curation-writing-submission-root');bridgeRoot.hidden=true;
  workspace.append(taskNav,workspaceBody,bridgeRoot);
  $('#reader')?.append(workspace);

  const bank=el('aside','curation-contract-bank curation-writing-bank');bank.id='curation-writing-bank';bank.hidden=true;bank.setAttribute('aria-label','Stage 5 證據庫');
  bank.innerHTML='<div class="curation-bank-head"><h2>三項寫作證據庫</h2><p>紅線＝範文已使用的內容點，不代表淘汰。淡紫色＝本句重點結構；原頁藍線＝已取用。</p></div><div id="curation-writing-bank-groups"></div>';

  const taskJump=$('.curation-writing-task-jump',dock);
  for(const task of ['A','B','C']){const button=el('button','',`Task ${task} · ${config.tasks[task].taskNumber}`);button.type='button';button.dataset.writingTask=task;button.setAttribute('aria-pressed','false');taskJump.append(button);}

  const masks=['top','left','right','bottom'].map(side=>{const mask=el('div',`curation-writing-mask curation-writing-mask-${side}`);mask.hidden=true;document.body.append(mask);return mask;});
  const sourcePreview=el('aside','curation-writing-source-preview');sourcePreview.id='curation-writing-source-preview';sourcePreview.hidden=true;sourcePreview.setAttribute('role','dialog');sourcePreview.setAttribute('aria-modal','false');sourcePreview.setAttribute('aria-label','原頁取證視窗');
  sourcePreview.innerHTML='<div class="curation-writing-source-preview-head" tabindex="0"><strong>原頁取證</strong><span>拖曳移動 · 四角調整大小 · 藍線：已用於範文</span><button type="button" aria-label="關閉原頁取證視窗">×</button></div><div class="curation-writing-source-preview-body"></div>';
  const sourcePreviewBody=$('.curation-writing-source-preview-body',sourcePreview);
  for(const corner of ['nw','ne','sw','se']){const handle=el('span',`curation-writing-resize-handle resize-${corner}`);handle.dataset.resize=corner;handle.tabIndex=0;handle.setAttribute('role','button');handle.setAttribute('aria-label',`調整原頁取證視窗大小 · ${corner}`);sourcePreview.append(handle);}
  document.body.append(dock,bank,sourcePreview);
  const previewHead=$('.curation-writing-source-preview-head',sourcePreview);
  const previewClose=$('.curation-writing-source-preview-head button',sourcePreview);
  let previewPointer=null;
  function previewBounds(left,top,width,height){
    const minWidth=Math.min(320,innerWidth-8),minHeight=Math.min(200,innerHeight-8);
    width=Math.max(minWidth,Math.min(width,innerWidth-8));height=Math.max(minHeight,Math.min(height,innerHeight-8));
    left=Math.max(4,Math.min(left,innerWidth-width-4));top=Math.max(4,Math.min(top,innerHeight-height-4));
    return {left,top,width,height};
  }
  function applyPreviewGeometry(geometry,persistGeometry=false){
    const fitted=previewBounds(geometry.left,geometry.top,geometry.width,geometry.height);
    Object.assign(sourcePreview.style,{left:`${fitted.left}px`,top:`${fitted.top}px`,width:`${fitted.width}px`,height:`${fitted.height}px`,right:'auto'});
    if(persistGeometry){state.previewGeometry=fitted;persist();}
  }
  function currentPreviewGeometry(){const rect=sourcePreview.getBoundingClientRect();return {left:rect.left,top:rect.top,width:rect.width,height:rect.height};}
  function closeSourcePreview(){sourcePreview.hidden=true;sourcePreviewBody.replaceChildren();delete sourcePreview.dataset.evidenceId;}
  previewClose.addEventListener('click',closeSourcePreview);
  sourcePreview.addEventListener('pointerdown',event=>{
    const corner=event.target.dataset.resize,move=event.target.closest('.curation-writing-source-preview-head');
    if((!corner&&!move)||event.target.closest('button'))return;event.preventDefault();
    previewPointer={corner,move:!!move,x:event.clientX,y:event.clientY,...currentPreviewGeometry()};sourcePreview.setPointerCapture(event.pointerId);
  });
  sourcePreview.addEventListener('pointermove',event=>{
    if(!previewPointer)return;const p=previewPointer,dx=event.clientX-p.x,dy=event.clientY-p.y;let {left,top,width,height}=p;
    if(p.move){left+=dx;top+=dy;}else{if(p.corner.includes('w')){left+=dx;width-=dx;}else width+=dx;if(p.corner.includes('n')){top+=dy;height-=dy;}else height+=dy;}
    applyPreviewGeometry({left,top,width,height});
  });
  function finishPreviewPointer(){if(!previewPointer)return;previewPointer=null;applyPreviewGeometry(currentPreviewGeometry(),true);}
  sourcePreview.addEventListener('pointerup',finishPreviewPointer);sourcePreview.addEventListener('lostpointercapture',finishPreviewPointer);
  sourcePreview.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;const corner=event.target.dataset.resize;event.preventDefault();
    const amount=event.shiftKey?32:12,geometry=currentPreviewGeometry(),dx=event.key==='ArrowLeft'?-amount:event.key==='ArrowRight'?amount:0,dy=event.key==='ArrowUp'?-amount:event.key==='ArrowDown'?amount:0;
    if(corner){if(corner.includes('w')){geometry.left+=dx;geometry.width-=dx;}else geometry.width+=dx;if(corner.includes('n')){geometry.top+=dy;geometry.height-=dy;}else geometry.height+=dy;}
    else {geometry.left+=dx;geometry.top+=dy;}applyPreviewGeometry(geometry,true);
  });

  for(const step of steps){const option=document.createElement('option');option.value=step.id;option.textContent=`${step.index+1}. ${step.title}`;$('#curation-writing-jump',dock).append(option);}

  function evidenceFor(id){
    const cue=cueById.get(id)||cueById.get(recordCueMap.get(id));
    const record=recordById.get(id);
    if(cue){
      return {id,task:cue.task,sourceId:'recording-part-b',sourceTitle:'Business Matters Part B recording',page:3,phrase:record?.quote||cue.quote,type:record?.type||({A:1,B:2,C:3}[cue.task]||5),
        updated:!!(record?.replacesEarlier||record?.updatesLater||cue.rejectedAlternatives?.length),paraphrase:record?.requiresParaphrase===true,cueId:cue.id,stage4StepId:record?.originStage4StepId||null};
    }
    if(!record)return null;
    const stageStep=stage4.steps.find(step=>step.records?.some(item=>item.id===id));
    const sourceId=stageStep?.sourceId||record.sourceCandidates?.find(candidate=>sourceById.has(candidate))||record.sourceCandidates?.[0]||'';
    const source=sourceById.get(sourceId);
    return {id,task:record.tasks?.find(task=>'ABC'.includes(task))||null,sourceId,sourceTitle:source?.title||record.section,page:source?.page||record.readerPage||'—',phrase:record.quote,type:record.type,
      updated:record.replacesEarlier||record.updatesLater,paraphrase:record.requiresParaphrase,stage4StepId:stageStep?.id||record.originStage4StepId||null};
  }
  function acceptedEvidence(task){
    const ids=new Set();
    for(const step of stage4.steps)for(const record of step.records||[])if(record.addToBank&&record.tasks?.includes(task)&&record.type!==6)ids.add(record.id);
    for(const cue of podcast.podcastCues)if(cue.task===task&&cue.note)ids.add(cue.id);
    return [...ids].map(evidenceFor).filter(Boolean);
  }
  function unitIndex(task,unitId){return config.tasks[task].model.units.findIndex(unit=>unit.id===unitId);}
  function evidenceModelUse(task,id){return config.tasks[task].model.units.filter(unit=>unit.evidence.includes(id)||unit.evidence.some(evidenceId=>recordCueMap.get(evidenceId)===id||recordCueMap.get(id)===evidenceId)).map(unit=>unit.id);}

  const essayKeywords={
    A:{
      'A-S1':['waterfall, lake and sailing ship','retained'], 'A-S2':['castle','removed','jungle theme'],
      'A-S3':['engineering team','proposed features and staff suggestions','practical'], 'A-S4':['lake','aquarium','swimming pool'],
      'A-S5':['Glass walls','swimmers','sea creatures'], 'A-S6':['pool','beneath the waterfall','excitement'],
      'A-S7':['ziplines','central area','jungle-adventure theme'], 'A-S8':['sailing ship','restaurants','no shops'],
      'A-S9':['abseiling','along its sides','falling water'], 'A-S10':['40 metres','30 metres'],
      'A-S11':['45-metre waterfall','indoor clouds','electricity supply','power failure'],
      'A-S12':['30 metres','clouds no longer formed','no similar problems'], 'A-S13':['same height','prevent this risk','major attraction']
    },
    B:{
      'B-S1':['spending on green construction','since 2000'], 'B-S2':['By 2015','largest spender','three biggest developers shown'],
      'B-S3':['Forest of Dreams Estate','first prize','2016 Greenest Housing Development Awards'],
      'B-S4':['Golden Flower Island','only home','Splash of Gold Orchid'],
      'B-S5':['Golden Dragon Tail Butterfly','only species known to pollinate','South China'],
      'B-S6':['environmental consultants','70% of the island','nature park of special scientific interest'],
      'B-S7':['walking paths','no roads or vehicles'], 'B-S8':['natural wall of trees and other plants','between the mall and the park','noise and light pollution','butterflies']
    },
    C:{
      'C-H1':['Ms Tse'], 'C-S1':['guest of honour','Golden Flower Adventure Mall opening ceremony','24 December 2018'],
      'C-S2':['keen swimmer','first to swim','new pool','declare it open'],
      'C-S3':['snorkelling, diving and marine life','Great Barrier Reef','future generations'],
      'C-S4':['HK$100,000 guest fee','charity of your choice','Save Hong Kong Coral Communities'],
      'C-S5':['accept our invitation'], 'C-S6':['able to join us'], 'C-H2':['Gehry Zhang','Dragon Peak Properties']
    }
  };
  const essayStructures={
    A:{
      'A-S1':['should be retained'], 'A-S2':['however','should be removed because'], 'A-S3':['Based on','has confirmed that'],
      'A-S4':['should be converted into','with'], 'A-S5':['should separate','so that'], 'A-S6':['should also','to maximise'],
      'A-S7':['Installing','would','while reinforcing'], 'A-S8':['should contain','but no','as'],
      'A-S9':['could be offered','rather than'], 'A-S10':['Finally','should be reduced from','to'],
      'A-S11':['At a similar centre','which'], 'A-S12':['After','no longer','no similar'], 'A-S13':['should therefore','while preserving']
    },
    B:{
      'B-S1':['has substantially increased','since'], 'B-S2':['By','among'], 'B-S3':['also won'],
      'B-S4':['is now the only'], 'B-S5':['one of the few','the only species known to'],
      'B-S6':['Following advice from','have committed to'], 'B-S7':['There will be','but no'],
      'B-S8':['will also be built','blocking','so that']
    },
    C:{
      'C-H1':['Dear'], 'C-S1':['is delighted to invite you to'], 'C-S2':['As','would you also','thereby'],
      'C-S3':['closely matches','for future generations'], 'C-S4':['If you wish','would be pleased to','perhaps'],
      'C-S5':['We hope you will'], 'C-S6':['Please let us know whether'], 'C-H2':['Yours sincerely']
    }
  };
  function markModelPhrase(root,phrase,className){
    const canonical=value=>String(value).replace(/[’‘]/g,"'").toLocaleLowerCase();
    const full=canonical(root.textContent),needle=canonical(phrase),at=full.indexOf(needle);if(at<0)return false;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];let node,offset=0;
    while((node=walker.nextNode())){nodes.push({node,start:offset,end:offset+node.length});offset+=node.length;}
    const first=nodes.find(item=>item.end>at),last=nodes.find(item=>item.end>=at+phrase.length);if(!first||!last)return false;
    const range=document.createRange();range.setStart(first.node,at-first.start);range.setEnd(last.node,at+phrase.length-last.start);
    const mark=el('mark',className);mark.append(range.extractContents());range.insertNode(mark);return true;
  }

  function modelArticle(task,currentUnit=null){
    const spec=config.tasks[task];
    const wrap=el('section','curation-writing-model');
    const article=el('article','curation-writing-model-body');article.lang='en';
    let paragraph=null,paragraphNumber=null;
    for(const unit of spec.model.units){
      if(unit.kind==='heading'){
        const node=el(task!=='C'&&unit.id.endsWith('H1')?'h2':'p','curation-model-unit curation-model-heading',unit.text);node.dataset.modelUnit=unit.id;node.classList.toggle('is-current',unit.id===currentUnit);node.style.whiteSpace='pre-line';article.append(node);
        for(const phrase of essayKeywords[task]?.[unit.id]||[])markModelPhrase(node,phrase,`curation-model-keyword task-${task}`);
        for(const phrase of essayStructures[task]?.[unit.id]||[])markModelPhrase(node,phrase,'curation-model-structure');
        paragraph=null;paragraphNumber=null;continue;
      }
      if(paragraphNumber!==unit.paragraph){paragraph=el('p','curation-model-paragraph');paragraph.dataset.modelParagraph=String(unit.paragraph);article.append(paragraph);paragraphNumber=unit.paragraph;}
      const sentence=el('span','curation-model-unit',unit.text);sentence.dataset.modelUnit=unit.id;sentence.classList.toggle('is-current',unit.id===currentUnit);paragraph.append(sentence,document.createTextNode(' '));
      for(const phrase of essayKeywords[task]?.[unit.id]||[])markModelPhrase(sentence,phrase,`curation-model-keyword task-${task}`);
      for(const phrase of essayStructures[task]?.[unit.id]||[])markModelPhrase(sentence,phrase,'curation-model-structure');
    }
    wrap.append(article);
    return wrap;
  }

  function renderReveal(task){
    const section=el('section','curation-writing-reveal');section.append(el('h1','',`Task ${task} · 完整練習範文`));
    state.modelReveal[task]=true;
    section.append(modelArticle(task));return section;
  }
  function renderDraft(task,revision=false){
    const section=el('section',revision?'curation-writing-revise':'curation-writing-draft');
    section.append(el('h1','',`Task ${task} · ${revision?'對照範文後修訂':'獨立初稿'}`),el('p','',revision?'保留自己的內容與聲音，只修正事實、文類、語氣及表達問題。':'建議先完成自己的整篇答案，再與範文比較；你仍可自由前往任何步驟。'));
    const label=el('label','curation-writing-field',revision?'修訂稿':'你的獨立初稿');const area=el('textarea');area.rows=18;area.dataset.writingDraft=task;area.value=state.drafts[task]||nativeDraft(task);area.placeholder=`${config.tasks[task].length} · ${config.tasks[task].genre}`;label.append(area);section.append(label);return section;
  }
  function renderComplete(){
    const section=el('section','curation-writing-complete');section.append(el('h1','','2017 B2 Super Curation 完成'),el('p','','Stages 1–5 的任務、證據、錄音、逐句取證及三項寫作均已保留。'));return section;
  }

  let bridgeMounted=false;
  async function ensureBridge(task){
    bridgeRoot.hidden=false;
    if(bridgeMounted){for(const details of $$('details',bridgeRoot))details.open=details.id===`paper3-task-${config.tasks[task].taskNumber}`;return;}
    bridgeMounted=true;
    try{
      const {mountPaper3Writing}=await import('/paper3-writing-bridge.mjs?v=2017-stage5-v1');
      const sources=Object.fromEntries(['A','B','C'].map(key=>[config.tasks[key].taskNumber,config.tasks[key].nativeFields.map(id=>document.getElementById(id)).filter(Boolean)]));
      mountPaper3Writing(bridgeRoot,{year:2017,level:'b2',sources,activeTask:config.tasks[task].taskNumber});
    }catch(error){bridgeMounted=false;bridgeRoot.replaceChildren(el('p','curation-caution',`交文系統未能載入：${error.message}。答案仍保留在本機。`));}
  }

  function renderWorkspace(step){
    bridgeRoot.hidden=true;workspaceBody.hidden=false;workspaceBody.replaceChildren();
    const task=step.task||state.currentTask;
    if(step.type==='introduction'){
      const intro=el('section','curation-writing-introduction');intro.append(el('h1','','Stage 5 · 三篇寫作'),el('p','','閱讀 Task 8、9、10 的完整範文，逐句掌握寫作任務、結構與語意、篇章位置、讀者效果及實際寫法。'));
      const cards=el('div','curation-writing-intro-grid');for(const key of ['A','B','C']){const spec=config.tasks[key],button=el('button','',`Task ${key} · ${spec.taskNumber}\n${spec.genre}`);button.type='button';button.dataset.writingTask=key;cards.append(button);}intro.append(cards);workspaceBody.append(intro);
    }else if(step.type==='draft')workspaceBody.append(renderDraft(task));
    else if(step.type==='model-reveal')workspaceBody.append(renderReveal(task));
    else if(['model','model-source','model-return'].includes(step.type))workspaceBody.append(modelArticle(task,step.unitId));
    else if(step.type==='revise')workspaceBody.append(renderDraft(task,true));
    else if(step.type==='submit'){
      workspaceBody.hidden=true;ensureBridge(task);
    }else workspaceBody.append(renderComplete());
    $$('[data-writing-task]',taskNav).forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.writingTask===state.currentTask)));
  }

  function taskModelProgress(task){
    const step=stepById.get(state.taskStepIds[task]);
    if(!step||['draft','model-reveal'].includes(step.type))return -1;
    if(['revise','submit','complete'].includes(step.type))return config.tasks[task].model.units.length-1;
    return step.unitId?unitIndex(task,step.unitId):-1;
  }
  function evidenceAliases(id){
    const aliases=new Set([id]),mapped=recordCueMap.get(id);if(mapped)aliases.add(mapped);
    for(const [recordId,cueId] of recordCueMap)if(cueId===id)aliases.add(recordId);
    return aliases;
  }
  function usedEvidenceIds(task){
    const sourceSteps=steps.filter(step=>step.task===task&&step.type==='model-source'),completed=new Set(state.completedIds),current=stepById.get(state.currentStepId);
    if(sourceSteps.length&&sourceSteps.every(step=>completed.has(step.id)))return new Set(acceptedEvidence(task).map(item=>item.id));
    const used=new Set();
    for(const step of sourceSteps){
      if(!completed.has(step.id)&&step.id!==current?.id)continue;
      for(const id of evidenceAliases(step.evidenceId))used.add(id);
    }
    return used;
  }
  function modelEvidenceState(task,id){
    const uses=evidenceModelUse(task,id);if(!uses.length)return '補充證據';
    const current=stepById.get(state.currentStepId);
    if(current?.task===task&&current.type==='model-source'&&current.evidenceId===id)return '正在核對';
    if(usedEvidenceIds(task).has(id))return '範文已使用';
    return '稍後句子使用';
  }
  function renderBank(){
    const root=$('#curation-writing-bank-groups',bank);root.replaceChildren();const current=stepById.get(state.currentStepId);
    for(const task of ['A','B','C']){
      const items=acceptedEvidence(task),usedIds=usedEvidenceIds(task),details=el('details',`curation-writing-bank-group task-${task}`);details.open=task===state.currentTask;
      const summary=el('summary');summary.append(el('span','',`Task ${task} · ${config.tasks[task].taskNumber}`),el('strong','',`${items.length} 項`));details.append(summary);
      const list=el('ol');
      for(const item of items){
        const used=usedIds.has(item.id),isCurrent=current?.task===task&&current.type==='model-source'&&current.evidenceId===item.id;
        const row=el('li',`curation-writing-bank-entry${used?' is-used':''}${isCurrent?' is-current':''}`);row.dataset.evidenceId=item.id;
        const button=el('button');button.type='button';button.dataset.sourceEvidence=item.id;button.append(el('span','curation-writing-bank-ink',item.phrase));
        const meta=el('small','',`${item.sourceTitle} · 第 ${item.page} 頁 · ${modelEvidenceState(task,item.id)}${item.updated?' · 已更新':''}`);
        row.append(button,meta);list.append(row);
      }
      details.append(list);root.append(details);
    }
  }

  function stageTarget(step){
    if(['model','model-source','model-return'].includes(step.type))return $(`[data-model-unit="${step.unitId}"]`,workspace);
    return $('section',workspaceBody)||workspace;
  }
  function spotlight(target){
    $$('.curation-writing-spotlight-target').forEach(node=>node.classList.remove('curation-writing-spotlight-target'));
    masks.forEach(mask=>mask.hidden=true);if(!state.active||!state.spotlight||!target?.isConnected)return;
    target.classList.add('curation-writing-spotlight-target');
    const rect=target.getBoundingClientRect(),top=Math.max(0,rect.top-8),bottom=Math.min(innerHeight,rect.bottom+8),left=Math.max(0,rect.left-8),right=Math.min(innerWidth,rect.right+8);
    const values={top:{left:0,top:0,width:innerWidth,height:top},bottom:{left:0,top:bottom,width:innerWidth,height:Math.max(0,innerHeight-bottom)},left:{left:0,top,width:left,height:Math.max(0,bottom-top)},right:{left:right,top,width:Math.max(0,innerWidth-right),height:Math.max(0,bottom-top)}};
    masks.forEach(mask=>{const side=mask.className.match(/curation-writing-mask-(\w+)/)?.[1],value=values[side];Object.assign(mask.style,{left:`${value.left}px`,top:`${value.top}px`,width:`${value.width}px`,height:`${value.height}px`});mask.hidden=false;});
  }
  function focusTarget(step,focus=true){
    const target=stageTarget(step);if(focus&&target){const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';if(innerWidth<=1099){const rect=target.getBoundingClientRect(),bankRect=bank.getBoundingClientRect(),dockRect=dock.getBoundingClientRect(),gapTop=bankRect.bottom+8,gapBottom=dockRect.top-8,desiredTop=gapTop+Math.max(0,(gapBottom-gapTop-rect.height)/2);scrollTo({top:Math.max(0,scrollY+rect.top-desiredTop),behavior});}else target.scrollIntoView({block:'center',behavior});if(['TEXTAREA','INPUT','SELECT','BUTTON'].includes(target.tagName))target.focus({preventScroll:true});}
    requestAnimationFrame(()=>requestAnimationFrame(()=>spotlight(target)));
  }

  function updateStageBar(){
    const main=mainState();
    const done=[main.stageComplete,main.stage2Complete,main.stage3Complete,main.stage4Complete,state.completedIds.includes(steps.at(-1).id)];
    const mainStageIndex={instruction:0,categorize:1,podcast:2,data:3}[main.currentStage]??0;
    const activeIndex=state.active?4:mainStageIndex;
    for(const [index,item] of $$('.curation-stage-item',stageBar).entries()){
      item.classList.toggle('is-complete',!!done[index]);item.setAttribute('aria-current',index===activeIndex?'step':'false');
      $('.curation-stage-dot',item).textContent=done[index]?'✓':String(index+1);
      if(index<4&&done[index])$('.curation-stage-status',item).textContent='完成';
      if(index===4)$('.curation-stage-status',item).textContent=done[index]?'完成':`${state.completedIds.length}/${steps.length}`;
    }
  }
  function stepExplanation(step){
    if(step.type==='introduction')return '三項任務分開呈現完整範文及繁體中文逐句分析。';
    if(step.type==='draft')return '建議先獨立完成整篇初稿；所有步驟仍可自由前往。';
    if(step.type==='model-reveal')return '通篇閱讀完整範文，再逐句比較；系統不會強制鎖定前置步驟。';
    if(step.type==='model')return '完整範文保持可讀；本步以「任務—結構—語境—讀者」四層分析一個句子或格式單位。';
    if(step.type==='model-source')return '原文已自動在浮動視窗開啟；藍線標示本句取用的準確來源，主範文位置保持不變。';
    if(step.type==='model-return')return '已關閉原文視窗並回到同一句範文；核對來源與表達後再繼續。';
    if(step.type==='revise')return '對照範文後修訂自己的整篇答案，不抄寫範文。';
    if(step.type==='submit')return '交文必須由你明確按下提交；系統不會自動提交。';
    return '完成後，Stages 1–5 的狀態會保留在這個瀏覽器。';
  }
  function renderDockExplanation(step){
    const box=$('#curation-writing-explanation',dock),quote=$('#curation-writing-quote',dock);box.replaceChildren();quote.hidden=true;quote.textContent='';
    if(!['model','model-source','model-return'].includes(step.type)){box.append(el('p','curation-writing-process',stepExplanation(step)));if(step.type==='model-reveal')box.append(el('p','curation-writing-next-action','先通篇閱讀；按「下一步」後，每次只聚焦一個句子或格式單位。'));return;}
    const unit=modelUnits.get(step.unitId),guide=unit.guide;quote.textContent=unit.text;quote.hidden=false;
    if(step.type==='model-source'){
      const ev=evidenceFor(step.evidenceId);box.append(el('p','curation-writing-process',stepExplanation(step)));
      if(ev)box.append(el('p','curation-writing-guide-line guide-main',`${ev.sourceTitle} · 第 ${ev.page} 頁 · 原文 ${step.sourceIndex+1}/${step.totalSources}`));
      box.append(el('p','curation-writing-next-action','核對藍線原文；按「下一步」關閉視窗並返回範文。'));return;
    }
    if(step.type==='model-return'){
      box.append(el('p','curation-writing-process',stepExplanation(step)),el('p','curation-writing-guide-line guide-main',guide.pattern||guide.purpose),el('p','curation-writing-next-action',step.sourceIndex+1<step.totalSources?'按「下一步」自動開啟本句下一項原文。':'按「下一步」繼續下一個範文單位。'));return;
    }
    const lesson=el('section','curation-writing-lesson');
    const mission=el('div','curation-writing-lesson-mission');
    mission.append(el('span','curation-writing-lesson-kicker','本句任務'),el('p','',guide.purpose));
    const pattern=el('div','curation-writing-pattern');
    pattern.append(el('span','curation-writing-lesson-kicker','句式地圖'),el('code','',guide.pattern));
    const grid=el('div','curation-writing-lesson-grid');
    const cards=[
      ['01','形式與語意',guide.formMeaning,'form'],
      ['02','語境與篇章',guide.context,'context'],
      ['03','讀者效果',guide.effect,'effect']
    ];
    for(const [number,label,value,kind] of cards){
      const card=el('article',`curation-writing-lesson-card is-${kind}`),head=el('header');
      head.append(el('span','curation-writing-lesson-number',number),el('h3','',label));
      card.append(head,el('p','',value));grid.append(card);
    }
    lesson.append(mission,pattern,grid);box.append(lesson);
    if(unit.evidence.length){
      const sources=el('div','curation-writing-source-buttons');sources.append(el('strong','',`原文證據 · ${unit.evidence.length}`));
      for(const id of unit.evidence){const ev=evidenceFor(id),button=el('button','',ev?`${ev.sourceTitle} · 第 ${ev.page} 頁`:`${id}`);button.type='button';button.dataset.sourceEvidence=id;sources.append(button);}box.append(sources);
      box.append(el('p','curation-writing-next-action','按「下一步」後，系統會逐項自動開啟原文；證據按鈕亦可隨時自由重看。'));
    }else box.append(el('p','curation-writing-next-action','這個單位服務文類、組織或語氣，不新增事實證據。'));
  }
  function canAdvance(step){
    return true;
  }
  function render(focus=true){
    if(!state.active)return;const step=stepById.get(state.currentStepId)||steps[0];
    if(step.task){if(state.currentTask!==step.task)state.evidenceFilter=step.task;state.currentTask=step.task;state.taskStepIds[step.task]=step.id;}if(step.unitId)state.currentModelUnit[step.task]=step.unitId;
    if(step.task&&['model-reveal','model','model-source','model-return'].includes(step.type))state.modelReveal[step.task]=true;
    if(!state.visitedIds.includes(step.id))state.visitedIds.push(step.id);
    renderWorkspace(step);renderBank();updateStageBar();
    $('#curation-writing-scope',dock).textContent=step.task?`Task ${step.task} · Task ${config.tasks[step.task].taskNumber}`:'Tasks A–C · Tasks 8–10';
    $('#curation-writing-step-count',dock).textContent=`${step.index+1} / ${steps.length}`;$('#curation-writing-completion-count',dock).textContent=`${state.completedIds.length} 已完成`;
    $('#curation-writing-jump',dock).value=step.id;
    const isModelStep=['model','model-source','model-return'].includes(step.type);
    $('#curation-writing-source',dock).textContent=step.type==='model-source'?`原文取證 · ${evidenceFor(step.evidenceId)?.sourceTitle||step.evidenceId}`:isModelStep?`Task ${step.task} 參考範文 · ${step.unitId}`:step.task?`${config.tasks[step.task].genre} · ${config.tasks[step.task].length}`:'2017 B2 · verified Stage 4 evidence';
    $('#curation-writing-title',dock).textContent=step.type==='model-source'?`Task ${step.task} · 核對原文 ${step.sourceIndex+1}/${step.totalSources}`:step.type==='model-return'?`Task ${step.task} · 回到範文 ${step.unitId}`:step.type==='model'?`Task ${step.task} · ${modelUnits.get(step.unitId).kind==='heading'?'格式單位':'範文句子'} ${unitIndex(step.task,step.unitId)+1}`:step.title;renderDockExplanation(step);
    const bookmarked=state.bookmarks.includes(step.id);$('#curation-writing-bookmark',dock).textContent=bookmarked?'★':'☆';$('#curation-writing-bookmark',dock).setAttribute('aria-pressed',String(bookmarked));
    $('#curation-writing-prev',dock).disabled=step.index===0;$('#curation-writing-next',dock).disabled=!canAdvance(step)||(step.type==='complete'&&state.completedIds.includes(step.id));
    $('#curation-writing-next',dock).textContent=step.type==='complete'?(state.completedIds.includes(step.id)?'Stage 5 已完成 ✓':'完成 Stage 5 ✓'):'下一步 →';
    $('#curation-writing-spotlight',dock).checked=state.spotlight;
    $$('[data-writing-task]',dock).forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.writingTask===state.currentTask)));
    persist();focusTarget(step,focus);syncSourcePreview(step);
  }

  function syncSourcePreview(step){
    if(step?.type==='model-source')visitEvidence(step.evidenceId);
    else closeSourcePreview();
  }

  function guardedStepId(id){
    const target=stepById.get(id);if(!target)return null;
    return id;
  }
  function setStep(id,focus=true){
    const guarded=guardedStepId(id);if(!guarded)return;
    cleanupSource(state.sourceOrigin);state.sourceOrigin=null;closeSourcePreview();
    state.currentStepId=guarded;document.body.classList.remove('curation-writing-source-active');render(focus);
  }
  function go(index){const step=steps[Math.max(0,Math.min(index,steps.length-1))];setStep(step.id);}
  function activate(focus=true){
    const pendingSource=state.sourceOrigin;
    const restoredSource=pendingSource&&guardedStepId(pendingSource.stepId)===pendingSource.stepId?pendingSource:null;
    if(pendingSource){state.currentStepId=guardedStepId(pendingSource.stepId)||steps[0].id;state.currentTask=pendingSource.task;state.sourceOrigin=null;}
    document.dispatchEvent(new CustomEvent('edmund:2017-b2-stage5-open'));
    state.active=true;dock.hidden=false;workspace.hidden=false;bank.hidden=false;mainDock.hidden=true;if(mainBank)mainBank.hidden=true;
    document.body.classList.add('curation-writing-active');writingStageButton.disabled=false;render(focus);
    if(restoredSource)visitEvidence(restoredSource.evidenceId);
    else persistNow('Stage 5 已開啟；Stages 1–4 已標記完成。');
  }
  function cleanupSource(origin=state.sourceOrigin){
    $$('.curation-writing-source-focus').forEach(node=>node.classList.remove('curation-writing-source-focus'));
    $$('.curation-writing-source-page').forEach(node=>node.classList.remove('curation-writing-source-page'));
    if(origin?.pageId&&origin.pageWasHidden)document.getElementById(origin.pageId)?.setAttribute('hidden','');
    const transcript=$('#curation-transcript-window');if(transcript?.dataset.stage5Opened==='true'){transcript.hidden=origin?.transcriptWasHidden!==false;delete transcript.dataset.stage5Opened;}
  }
  function deactivate(){
    state.active=false;cleanupSource(state.sourceOrigin);state.sourceOrigin=null;closeSourcePreview();document.body.classList.remove('curation-writing-active','curation-writing-source-active');dock.hidden=true;workspace.hidden=true;bank.hidden=true;mainDock.hidden=false;if(mainBank)mainBank.hidden=false;masks.forEach(mask=>mask.hidden=true);persistNow('Stage 5 已儲存。');
  }

  function sourceTarget(item){
    if(item.cueId){const cue=cueById.get(item.cueId),row=document.getElementById(cue?.transcriptTarget);if(row)return {target:row,page:null,transcript:true};}
    const step=item.stage4StepId?stage4.stepById.get(item.stage4StepId):stage4.steps.find(candidate=>candidate.records?.some(record=>record.id===item.id));
    const target=step?.inlineTargets?.[0]||step?.visualTargets?.[0]||step?.target;return {target,page:target?.closest('.paper-page')||null,transcript:false};
  }
  function nodePath(root,target){const path=[];let node=target;while(node&&node!==root){const parent=node.parentElement;if(!parent)return null;path.unshift([...parent.children].indexOf(node));node=parent;}return node===root?path:null;}
  function nodeAtPath(root,path){let node=root;for(const index of path||[]){node=node?.children?.[index];if(!node)return null;}return node;}
  function preparePreviewInk(target){
    const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);const nodes=[];let node;
    while((node=walker.nextNode()))if(node.textContent.trim()&&!node.parentElement.closest('.curation-writing-navy-ink'))nodes.push(node);
    for(const textNode of nodes){const ink=el('span','curation-writing-navy-ink',textNode.textContent);textNode.replaceWith(ink);}
  }
  function visitEvidence(id){
    const item=evidenceFor(id);if(!item)return;const resolved=sourceTarget(item);
    if(!resolved.target){status.textContent='這項證據有穩定 ID，但目前頁面沒有可聚焦的原文目標。';return;}
    const sourceRoot=resolved.page||resolved.target.closest('#curation-transcript-window')||resolved.target.closest('.curation-transcript-window')||resolved.target.parentElement;
    const path=nodePath(sourceRoot,resolved.target),copy=sourceRoot.cloneNode(true),copyTarget=nodeAtPath(copy,path);
    copy.hidden=false;copy.removeAttribute('id');copy.classList.add('curation-writing-preview-page');$$('[id]',copy).forEach(node=>node.removeAttribute('id'));copy.setAttribute('inert','');
    if(copyTarget){copyTarget.classList.add('curation-writing-source-used','curation-writing-source-new');preparePreviewInk(copyTarget);}
    sourcePreviewBody.replaceChildren(copy);sourcePreview.dataset.evidenceId=id;
    $('.curation-writing-source-preview-head strong',sourcePreview).textContent=`${item.sourceTitle} · 第 ${item.page} 頁`;
    sourcePreview.hidden=false;
    if(state.previewGeometry)applyPreviewGeometry(state.previewGeometry);else requestAnimationFrame(()=>applyPreviewGeometry(currentPreviewGeometry()));
    requestAnimationFrame(()=>{if(!copyTarget)return;const targetRect=copyTarget.getBoundingClientRect(),bodyRect=sourcePreviewBody.getBoundingClientRect();sourcePreviewBody.scrollTop+=targetRect.top-bodyRect.top-80;});
    status.textContent='原頁已在浮動視窗開啟；範文位置保持不變。';
  }

  taskNav.addEventListener('click',event=>{const task=event.target.closest('[data-writing-task]')?.dataset.writingTask;if(task)setStep(state.taskStepIds[task]||firstByTask[task]);});
  taskJump.addEventListener('click',event=>{const task=event.target.closest('[data-writing-task]')?.dataset.writingTask;if(task)setStep(state.taskStepIds[task]||firstByTask[task]);});
  $('#curation-writing-explanation',dock).addEventListener('click',event=>{const evidence=event.target.closest('[data-source-evidence]')?.dataset.sourceEvidence;if(evidence)visitEvidence(evidence);});
  workspace.addEventListener('click',event=>{
    const task=event.target.closest('[data-writing-task]')?.dataset.writingTask;if(task){setStep(state.taskStepIds[task]||firstByTask[task]);return;}
    const evidence=event.target.closest('[data-source-evidence]')?.dataset.sourceEvidence;if(evidence){visitEvidence(evidence);return;}
  });
  workspace.addEventListener('input',event=>{
    const draftTask=event.target.dataset.writingDraft;if(draftTask){state.drafts[draftTask]=event.target.value;const fields=config.tasks[draftTask].nativeFields.map(id=>document.getElementById(id)).filter(Boolean);if(fields[0])fields[0].value=event.target.value;if(fields[1])fields[1].value='';$('#curation-writing-next',dock).disabled=!canAdvance(stepById.get(state.currentStepId));persist();}
  });
  bank.addEventListener('click',event=>{const evidence=event.target.closest('[data-source-evidence]')?.dataset.sourceEvidence;if(evidence)visitEvidence(evidence);});
  $('#curation-writing-prev',dock).addEventListener('click',()=>go(stepById.get(state.currentStepId).index-1));
  $('#curation-writing-next',dock).addEventListener('click',()=>{
    const step=stepById.get(state.currentStepId);if(!canAdvance(step))return;closeSourcePreview();if(!state.completedIds.includes(step.id))state.completedIds.push(step.id);
    if(step.type==='complete'){persistNow('Stage 5 已完成；2017 B2 Super Curation 全部完成。');render(false);return;}go(step.index+1);
  });
  $('#curation-writing-jump',dock).addEventListener('change',event=>setStep(event.target.value));
  $('#curation-writing-bookmark',dock).addEventListener('click',()=>{const id=state.currentStepId;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(item=>item!==id):[...state.bookmarks,id];render(false);});
  $('#curation-writing-spotlight',dock).addEventListener('change',event=>{state.spotlight=event.target.checked;focusTarget(stepById.get(state.currentStepId),true);persistNow();});
  $('#curation-writing-export',dock).addEventListener('click',async()=>{const text=['A','B','C'].map(task=>`Task ${task} / Task ${config.tasks[task].taskNumber}\n${nativeDraft(task)}`).join('\n\n');try{await navigator.clipboard.writeText(text);status.textContent='三項答題簿內容已複製。';}catch{status.textContent='瀏覽器未允許複製；答題簿內容沒有改動。';}});
  $('#curation-writing-help',dock).addEventListener('click',event=>{const open=event.currentTarget.getAttribute('aria-expanded')!=='true';event.currentTarget.setAttribute('aria-expanded',String(open));status.textContent=open?'通篇閱讀範文，再逐句查看繁體中文分析；右側可核對原文證據。':'Stage 5 進度已儲存。';});
  $('#curation-writing-close',dock).addEventListener('click',()=>{deactivate();$('#curation-close')?.click();});

  stageBar.addEventListener('click',event=>{
    const button=event.target.closest('[data-stage-id]');if(!button)return;
    if(button.dataset.stageId==='writing'){
      event.preventDefault();event.stopImmediatePropagation();
      activate();
    }else if(state.active)deactivate();
  },true);
  document.addEventListener('keydown',event=>{
    if(!state.active||['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName))return;
    if(event.altKey&&event.key==='ArrowLeft'){event.preventDefault();go(stepById.get(state.currentStepId).index-1);}
    if(event.altKey&&event.key==='ArrowRight'){event.preventDefault();$('#curation-writing-next',dock).click();}
  });
  let resizeFocusTimer;
  window.addEventListener('resize',()=>{const step=stepById.get(state.currentStepId);spotlight(stageTarget(step));if(!sourcePreview.hidden)applyPreviewGeometry(currentPreviewGeometry());clearTimeout(resizeFocusTimer);resizeFocusTimer=setTimeout(()=>focusTarget(step,true),50);});
  window.addEventListener('pagehide',()=>persistNow());

  function initialise(){
    writingStageButton.disabled=false;
    const params=new URLSearchParams(location.search),task=params.get('task')?.toUpperCase();
    if(params.get('stage')==='writing'&&'ABC'.includes(task||'')){state.currentTask=task;state.currentStepId=state.taskStepIds[task]||firstByTask[task];state.active=true;}
    updateStageBar();if(state.active)activate(false);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialise,{once:true});else initialise();
})();
