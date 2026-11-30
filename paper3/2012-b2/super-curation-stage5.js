(() => {
  'use strict';

  const lesson = window.EDMUND_2012_B2_STAGE5;
  const partOne = window.EDMUND_2012_B2_CURATION_DEBUG;
  const partTwo = window.EDMUND_2012_B2_CATEGORY_DEBUG;
  const partThree = window.EDMUND_2012_B2_PODCAST_DEBUG;
  const partFour = window.EDMUND_2012_B2_STAGE4_DEBUG;
  const podcastLesson = window.EDMUND_2012_B2_PODCAST;
  const dataLesson = window.EDMUND_2012_B2_STAGE4;
  if (!lesson || !partOne || !partTwo || !partThree || !partFour || !podcastLesson || !dataLesson) return;

  const STORAGE_SCHEMA = 1;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const addUnique = (list, value) => { if (!list.includes(value)) list.push(value); };
  const taskLabel = task => ({A:'問卷引言',B:'身體語言建議頁',C:'學校 newsletter'})[task] || '';
  const safeId = value => String(value).replace(/^2012-writing-[abc]-model-/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  const wordCount = value => (String(value).trim().match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
  const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

  const dataUnitByEvidence = new Map(dataLesson.units.filter(unit => unit.evidenceId).map(unit => [unit.evidenceId, unit]));
  const dataUnitById = new Map(dataLesson.units.map(unit => [unit.id, unit]));
  const cueById = new Map(podcastLesson.cues.map(cue => [cue.id, cue]));
  const sourceAudit = [];

  function resolveSource(ref) {
    if (ref.kind === 'data') {
      const unit = dataUnitByEvidence.get(ref.evidenceId);
      if (!unit) sourceAudit.push({refId:ref.id,reason:'missing-stage4-evidence'});
      return unit ? {...ref,stepId:unit.id,page:unit.page,readerPage:unit.readerPage,exactPhrase:unit.exactPhrase,task:unit.task,bankEligible:true} : {...ref,bankEligible:false};
    }
    if (ref.kind === 'data-step') {
      const unit = dataUnitById.get(ref.stepId);
      if (!unit) sourceAudit.push({refId:ref.id,reason:'missing-stage4-step'});
      return unit ? {...ref,page:unit.page,readerPage:unit.readerPage,exactPhrase:unit.exactPhrase,task:unit.task,bankEligible:false} : {...ref,bankEligible:false};
    }
    const cue = cueById.get(ref.cueId);
    if (!cue) sourceAudit.push({refId:ref.id,reason:'missing-stage3-cue'});
    return cue ? {...ref,page:3,readerPage:3,exactPhrase:cue.exactQuote,note:cue.note,fieldId:cue.fieldId,task:cue.task,bankEligible:'ABC'.includes(cue.task)} : {...ref,bankEligible:false};
  }

  const steps = [];
  const modelStepByUnitId = new Map();
  for (const task of 'ABC') {
    for (const prep of lesson.preparation[task]) steps.push({...prep});
    for (const unit of lesson.units.filter(item => item.task === task)) {
      const modelStep = {...unit,kind:'model',title:`Task ${task} · ${unit.kind==='heading'?'範文標題':'逐句分析'}：${unit.text}`,quote:unit.text};
      steps.push(modelStep);
      modelStepByUnitId.set(unit.id, modelStep);
      unit.sources.forEach((rawSource, sourceIndex) => {
        const source = resolveSource(rawSource);
        const sourceSuffix = safeId(source.id);
        steps.push({
          id:`${unit.id}-source-${sourceIndex + 1}-${sourceSuffix}`,kind:'source',task,unitId:unit.id,
          sourceIndex,source,title:`Task ${task} · 核對來源 ${sourceIndex + 1}`,quote:source.label,
          why:unit.why,structure:unit.structure,text:unit.text
        });
        steps.push({
          id:`${unit.id}-return-${sourceIndex + 1}-${sourceSuffix}`,kind:'return',task,unitId:unit.id,
          sourceIndex,source,title:`Task ${task} · 返回範文`,quote:unit.text,
          why:unit.why,structure:unit.structure,text:unit.text
        });
      });
    }
  }
  steps.push({...lesson.finalStep});
  steps.forEach((step,index) => { step.index=index; step.total=steps.length; });
  if (steps.length !== 147) throw new Error(`2012 Stage 5 expected 147 steps, received ${steps.length}.`);
  if (sourceAudit.length) console.error('2012 Stage 5 source audit failed.', sourceAudit);
  document.documentElement.dataset.stage5SourceAudit = String(sourceAudit.length);
  document.documentElement.dataset.stage5SourceAuditDetails = JSON.stringify(sourceAudit);
  const stepById = new Map(steps.map(step => [step.id, step]));
  const knownIds = values => [...new Set((Array.isArray(values) ? values : []).filter(id => stepById.has(id)))];

  function readWrapper() {
    try {
      const stored = JSON.parse(localStorage.getItem(lesson.storageKey) || 'null');
      return stored?.schema === STORAGE_SCHEMA && stored.state && typeof stored.state === 'object' ? stored : null;
    } catch (error) {
      console.warn('2012 Stage 5 state could not be read.', error);
      return null;
    }
  }

  function blankState() {
    return {
      activeStage:5,writingSequenceVersion:lesson.sequenceVersion,writingCurrentStepId:steps[0].id,
      writingCompletedIds:[],writingVisitedIds:[],writingBookmarks:[],writingHelpOpenIds:[],writingHelpDrafts:{},
      writingSpotlight:true,writingChinese:$('#toggle-zh')?.checked !== false,writingStageComplete:false,
      writingPlanning:{A:'',B:'',C:''},writingDraftFields:{A:{},B:{},C:{}},writingChecklist:{A:[],B:[],C:[]},
      writingEarlyRevealAccepted:{A:false,B:false,C:false},writingSourcePreviewGeometry:null,
      writingSubmissionPending:{A:null,B:null,C:null}
    };
  }

  function restore(raw) {
    const next=blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;
    next.writingCurrentStepId=stepById.has(raw.writingCurrentStepId)?raw.writingCurrentStepId:steps[0].id;
    next.writingCompletedIds=knownIds(raw.writingCompletedIds);
    next.writingVisitedIds=knownIds(raw.writingVisitedIds);
    next.writingBookmarks=knownIds(raw.writingBookmarks);
    next.writingHelpOpenIds=knownIds(raw.writingHelpOpenIds);
    if (raw.writingHelpDrafts && typeof raw.writingHelpDrafts==='object' && !Array.isArray(raw.writingHelpDrafts)) {
      next.writingHelpDrafts=Object.fromEntries(Object.entries(raw.writingHelpDrafts)
        .filter(([id,value])=>stepById.has(id)&&typeof value==='string').map(([id,value])=>[id,value.slice(0,4000)]));
    }
    next.writingSpotlight=typeof raw.spotlight==='boolean'
      ? raw.spotlight
      : raw.writingSpotlight!==false;
    next.writingChinese=raw.writingChinese!==false;
    for (const task of 'ABC') {
      next.writingPlanning[task]=typeof raw.writingPlanning?.[task]==='string'?raw.writingPlanning[task].slice(0,30000):'';
      next.writingDraftFields[task]=raw.writingDraftFields?.[task]&&typeof raw.writingDraftFields[task]==='object'?{...raw.writingDraftFields[task]}:{};
      next.writingChecklist[task]=(Array.isArray(raw.writingChecklist?.[task])?raw.writingChecklist[task]:[])
        .filter(index=>Number.isInteger(index)&&lesson.taskBriefs[task].checklist[index]);
      next.writingEarlyRevealAccepted[task]=raw.writingEarlyRevealAccepted?.[task]===true;
      const pending=raw.writingSubmissionPending?.[task];
      next.writingSubmissionPending[task]=pending&&typeof pending.id==='string'&&typeof pending.text==='string'?{id:pending.id,text:pending.text}:null;
    }
    if (raw.writingSourcePreviewGeometry && typeof raw.writingSourcePreviewGeometry==='object') {
      const {left,top,width,height}=raw.writingSourcePreviewGeometry;
      if ([left,top,width,height].every(Number.isFinite)) next.writingSourcePreviewGeometry={left,top,width,height};
    }
    next.writingStageComplete=raw.writingStageComplete===true&&steps.every(step=>next.writingCompletedIds.includes(step.id));
    return next;
  }

  let state=restore(readWrapper()?.state);
  let open=false;
  let rendering=false;
  let persistTimer=0;

  function stateSlice() {
    return {
      activeStage:5,writingSequenceVersion:lesson.sequenceVersion,writingCurrentStepId:state.writingCurrentStepId,
      writingCompletedIds:[...state.writingCompletedIds],writingVisitedIds:[...state.writingVisitedIds],
      writingBookmarks:[...state.writingBookmarks],writingHelpOpenIds:[...state.writingHelpOpenIds],
      writingHelpDrafts:{...state.writingHelpDrafts},writingSpotlight:state.writingSpotlight,
      writingChinese:state.writingChinese,writingStageComplete:state.writingStageComplete,
      writingPlanning:{...state.writingPlanning},writingDraftFields:structuredClone(state.writingDraftFields),
      writingChecklist:structuredClone(state.writingChecklist),writingEarlyRevealAccepted:{...state.writingEarlyRevealAccepted},
      writingSourcePreviewGeometry:state.writingSourcePreviewGeometry?{...state.writingSourcePreviewGeometry}:null,
      writingSubmissionPending:structuredClone(state.writingSubmissionPending)
    };
  }

  function persist(message='Stage 5 進度已自動儲存在此瀏覽器') {
    clearTimeout(persistTimer);
    try {
      const previous=readWrapper();
      localStorage.setItem(lesson.storageKey,JSON.stringify({
        schema:STORAGE_SCHEMA,version:lesson.version,state:{...(previous?.state||{}),...stateSlice()}
      }));
      $('#p5-save-status') && ($('#p5-save-status').textContent=message);
      return true;
    } catch (error) {
      $('#p5-save-status') && ($('#p5-save-status').textContent='未能儲存；請勿關閉頁面。');
      return false;
    }
  }
  const schedulePersist = () => { clearTimeout(persistTimer); persistTimer=setTimeout(()=>persist(),250); };

  const workspaces=new Map();
  const modelUnits=new Map();
  for (const task of 'ABC') {
    const brief=lesson.taskBriefs[task];
    const firstField=document.getElementById(brief.draftFieldIds[0]);
    const section=firstField?.closest('.recreated-page');
    if (!section) continue;
    const workspace=el('section',`p5-writing-workspace p5-workspace-${task}`);
    workspace.dataset.task=task;
    workspace.innerHTML=`<header><span>STAGE 5 · TASK ${task}</span><h3>${escapeHTML(brief.genre)}</h3><p>${escapeHTML(brief.writer)} → ${escapeHTML(brief.audience)} · ${escapeHTML(brief.wordGuide)}</p></header>
      <details class="p5-plan-panel" open><summary>Planning notes / 構思與證據</summary><p>${escapeHTML(brief.planningPrompt)}</p><textarea rows="7" maxlength="30000" aria-label="Task ${task} planning notes"></textarea></details>
      <details class="p5-check-panel"><summary>Task ${task} 校對清單</summary><div></div></details>
      <div class="p5-draft-status"><strong>自己的答題欄</strong><span data-word-count>0 words</span><button type="button" data-submit-task="${task}">明確提交自己的 Task ${brief.taskNumber} 草稿</button><small role="status"></small></div>`;
    const draftAnchor=firstField.closest('.answer-field')||firstField;
    draftAnchor.parentNode.insertBefore(workspace,draftAnchor);
    const plan=$('textarea',workspace); plan.value=state.writingPlanning[task];
    plan.addEventListener('input',()=>{state.writingPlanning[task]=plan.value;schedulePersist();});
    const checklist=$('.p5-check-panel div',workspace);
    brief.checklist.forEach((copy,index)=>{
      const label=el('label');const input=document.createElement('input');input.type='checkbox';input.checked=state.writingChecklist[task].includes(index);
      input.addEventListener('change',()=>{state.writingChecklist[task]=brief.checklist.map((_,i)=>i).filter(i=>$$('input',checklist)[i].checked);persist();});
      label.append(input,document.createTextNode(copy));checklist.append(label);
    });
    workspaces.set(task,workspace);

    for (const fieldId of brief.draftFieldIds) {
      const field=document.getElementById(fieldId); if (!field) continue;
      const saved=state.writingDraftFields[task][fieldId];
      if (!field.value && typeof saved==='string') field.value=saved;
      else state.writingDraftFields[task][fieldId]=field.value;
      field.addEventListener('input',()=>{state.writingDraftFields[task][fieldId]=field.value;updateTaskWordCount(task);schedulePersist();});
    }
    $('[data-submit-task]',workspace).addEventListener('click',()=>submitOwnDraft(task));

    const model=el('section',`p5-model p5-model-${task}`);
    model.hidden=true;model.dataset.task=task;model.setAttribute('aria-label',`Task ${task} canonical model`);
    const modelHeader=el('header');
    modelHeader.innerHTML=`<span>CANONICAL FULL-MARKS-TARGET MODEL · ${lesson.models[task].verifiedWordCount} WORDS</span><h3>${escapeHTML(lesson.models[task].title)}</h3><p>${escapeHTML(lesson.models[task].authority)}<br>${escapeHTML(lesson.modelSource.qualification)}</p>`;
    model.append(modelHeader);
    const taskUnits=lesson.units.filter(unit=>unit.task===task);
    if (task==='A') {
      lesson.models.A.paragraphs.forEach((_,paragraph)=>model.append(buildModelParagraph(task,taskUnits,paragraph)));
    } else if (task==='B') {
      lesson.models.B.headings.forEach((heading,paragraph)=>{
        const headingUnit=taskUnits.find(unit=>unit.kind==='heading'&&unit.paragraph===paragraph);
        const h=el('h4');if(headingUnit) h.append(buildModelUnit(headingUnit)); else h.textContent=heading;model.append(h,buildModelParagraph(task,taskUnits,paragraph));
      });
    } else {
      const titleUnit=taskUnits.find(unit=>unit.kind==='heading');
      const h=el('h4');h.append(buildModelUnit(titleUnit));model.append(h);
      lesson.models.C.paragraphs.forEach((_,paragraph)=>model.append(buildModelParagraph(task,taskUnits,paragraph)));
    }
    section.append(model);workspaces.get(task).model=model;
    updateTaskWordCount(task);
  }

  function buildModelParagraph(task, taskUnits, paragraph) {
    const p=el('p');
    const sentenceUnits=taskUnits.filter(unit=>unit.kind==='sentence'&&unit.paragraph===paragraph);
    sentenceUnits.forEach((unit,index)=>{if(index)p.append(document.createTextNode(' '));p.append(buildModelUnit(unit));});
    return p;
  }

  function markPhrases(root, phrases, className) {
    for (const phrase of phrases) {
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
      while ((node=walker.nextNode())) {
        if (node.parentElement?.closest(`.${className}`)) continue;
        const index=node.data.toLocaleLowerCase().indexOf(phrase.toLocaleLowerCase());
        if (index<0) continue;
        const range=document.createRange();range.setStart(node,index);range.setEnd(node,index+phrase.length);
        const mark=el('mark',className);mark.append(range.extractContents());range.insertNode(mark);break;
      }
    }
  }

  function buildModelUnit(unit) {
    const span=el('span',`p5-model-unit p5-model-unit-${unit.task}`,unit.text);
    span.dataset.unitId=unit.id;span.hidden=true;modelUnits.set(unit.id,span);
    markPhrases(span,unit.keywords,`p5-model-keyword p5-model-keyword-${unit.task}`);
    markPhrases(span,unit.structurePhrases,'p5-model-structure');
    return span;
  }

  function taskDraftText(task) {
    return lesson.taskBriefs[task].draftFieldIds.map(id=>document.getElementById(id)?.value||'').join('\n').trim();
  }
  function updateTaskWordCount(task) {
    const output=$('[data-word-count]',workspaces.get(task));if(output) output.textContent=`${wordCount(taskDraftText(task))} words`;
  }

  const stage=el('nav','curation-stage p5-curation-stage');stage.hidden=true;stage.setAttribute('aria-label','Super Curation 五階段進度');
  stage.innerHTML=`<div class="curation-stage-line"></div><div class="curation-stage-fill"></div><div class="curation-stage-items">
    <button type="button" class="curation-stage-item" data-stage="instruction"><span class="curation-stage-dot">1</span><span class="curation-stage-label">任務指示</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item" data-stage="categorize"><span class="curation-stage-dot">2</span><span class="curation-stage-label">資料分類</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item" data-stage="podcast"><span class="curation-stage-dot">3</span><span class="curation-stage-label">聽錄音</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item" data-stage="data"><span class="curation-stage-dot">4</span><span class="curation-stage-label">逐句取證</span><span class="curation-stage-count"></span></button>
    <button type="button" class="curation-stage-item active" data-stage="writing" aria-current="step"><span class="curation-stage-dot">5</span><span class="curation-stage-label">三篇寫作</span><span class="curation-stage-count">0/${steps.length}</span></button>
  </div>`;

  const dock=el('aside','curation-dock p5-curation-dock');dock.hidden=true;dock.setAttribute('aria-label','2012 Super Curation 三篇寫作面板');
  dock.innerHTML=`<div class="curation-top"><span class="curation-kicker">2012 B2 · SUPER CURATION · STAGE 5</span><button type="button" id="p5-close" aria-label="離開 Stage 5">×</button></div>
    <div class="curation-actions p5-actions-top"><button type="button" id="p5-prev">← 上一步</button><button type="button" id="p5-help" aria-expanded="false">需要更多協助</button><button type="button" id="p5-next">下一步 →</button></div>
    <div class="curation-header"><span>先寫自己的草稿，再逐句核對基準範文與來源。</span><button type="button" id="p5-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="p5-step-jump" aria-label="跳至任何 Stage 5 步驟"></select></label><label>書籤<select id="p5-bookmark-jump" aria-label="跳至 Stage 5 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-step-meta"><span id="p5-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="p5-step-count"></span><progress id="p5-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 5 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="p5-spotlight"> 聚光燈</label><label><input type="checkbox" id="p5-chinese"> 中文對照</label><span>Stage 5 / 5</span></div>
    <div class="curation-legend"><span class="color-A">A · 問卷引言</span><span class="color-B">B · 身體語言建議頁</span><span class="color-C">C · 學校 newsletter</span><span class="p5-legend-structure">句式</span><span class="p5-legend-used">已用</span></div>
    <div class="p5-task-jump"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div>
    <div class="curation-content p5-content"><p id="p5-source"></p><h2 id="p5-title"></h2><blockquote id="p5-quote" lang="en"></blockquote><p id="p5-type" class="curation-type"></p><div id="p5-explanation"></div>
      <div id="p5-support" class="p5-support" hidden><strong>需要更多協助</strong><p id="p5-help-guidance"></p><label for="p5-help-question">私人問題草稿</label><textarea id="p5-help-question" rows="3" maxlength="4000"></textarea><button type="button" id="p5-save-help">儲存草稿</button><small id="p5-help-status" role="status"></small></div>
    </div><div class="curation-save"><small id="p5-save-status" role="status">尚未儲存</small></div>`;

  const bank=el('aside','p5-writing-bank');bank.hidden=true;bank.setAttribute('aria-label','Stage 5 三項寫作證據庫');
  bank.innerHTML='<header><h2>三項寫作證據庫</h2><p>只顯示 Stage 3／4 已發現的證據。紅線表示本範文已使用；不是淘汰。</p></header><div id="p5-bank-groups"></div>';
  for(const task of 'ABC'){
    const details=document.createElement('details');details.className=`p5-bank-group p5-bank-${task}`;details.dataset.task=task;
    details.innerHTML=`<summary>Task ${task} · ${taskLabel(task)} <span data-count>0</span></summary><ol></ol>`;$('#p5-bank-groups',bank).append(details);
  }

  const preview=el('aside','p5-source-preview');preview.hidden=true;preview.setAttribute('role','dialog');preview.setAttribute('aria-modal','false');preview.setAttribute('aria-label','原頁取證視窗');
  preview.innerHTML='<header><div><strong>原頁取證</strong><small>拖曳移動 · 四角調整大小 · 藍線：已用於範文</small></div><button type="button" aria-label="關閉原頁取證視窗">×</button></header><div class="p5-source-preview-body"></div>';
  for(const corner of ['nw','ne','sw','se']){const handle=el('span',`p5-resize-handle p5-resize-${corner}`);handle.dataset.resize=corner;preview.append(handle);}
  const masks=Array.from({length:4},()=>{const node=el('div','curation-mask p5-curation-mask');node.hidden=true;document.body.append(node);return node;});
  const early=document.createElement('dialog');early.id='p5-early-warning';early.innerHTML='<form method="dialog"><h2>草稿仍是空白</h2><p>現在查看基準範文可能令你跳過獨立構思。範文不是唯一答案，也不會自動寫入或提交。</p><div><button value="draft" type="submit">返回先寫草稿</button><button value="reveal" type="submit">我明白，仍要查看</button></div></form>';
  document.body.append(stage,dock,bank,preview,early);

  for(const step of steps){const option=el('option','',`${step.index+1}. ${step.title}`);option.value=step.id;$('#p5-step-jump').append(option);}
  const current=()=>stepById.get(state.writingCurrentStepId)||steps[0];
  const completedCount=()=>new Set(state.writingCompletedIds).size;

  function reachedSourceIds() {
    const boundary=current().index;
    return new Set(steps.filter(step=>step.kind==='source'&&step.index<=boundary).map(step=>step.source.id));
  }
  function sourceReached(ref) {
    const p3=partThree.getState(),p4=partFour.getState();
    if(ref.kind==='podcast')return p3.podcastHeardCueIds.includes(ref.cueId);
    if(ref.kind==='data')return p4.dataEvidenceBankIds.includes(ref.evidenceId);
    return p4.dataCompletedIds.includes(ref.stepId);
  }

  function bankInventory(task) {
    const p3=partThree.getState(),p4=partFour.getState();
    const result=[];
    for(const unit of dataLesson.units){
      if(!unit.addToBank||!unit.evidenceId||!p4.dataEvidenceBankIds.includes(unit.evidenceId))continue;
      const tasks=Array.isArray(unit.task)?unit.task:[unit.task];if(!tasks.includes(task))continue;
      result.push({id:`data:${unit.evidenceId}`,kind:'data',evidenceId:unit.evidenceId,stepId:unit.id,task,label:unit.evidence,page:unit.page,source:`Data File p.${unit.page}`});
    }
    for(const cue of podcastLesson.cues){
      if(cue.task!==task||!p3.podcastHeardCueIds.includes(cue.id)||!cue.note)continue;
      if(result.some(item=>item.id===`podcast:${cue.id}`))continue;
      result.push({id:`podcast:${cue.id}`,kind:'podcast',cueId:cue.id,task,label:cue.note,page:3,source:`Podcast · ${cue.fieldLabel}`});
    }
    return result;
  }

  function renderBank() {
    const used=reachedSourceIds();const activeTask=current().task;
    for(const task of 'ABC'){
      const group=$(`.p5-bank-${task}`,bank),list=$('ol',group),items=bankInventory(task);list.replaceChildren();
      for(const item of items){
        const li=el('li');li.dataset.sourceId=item.id;const button=el('button','p5-bank-revisit');button.type='button';button.setAttribute('aria-label',`返回來源：${item.label}`);
        button.innerHTML=`<span class="p5-bank-copy">${escapeHTML(item.label)}</span><small>${escapeHTML(item.source)}</small>`;
        button.addEventListener('click',()=>showPreview(item,true));li.append(button);li.classList.toggle('is-used',used.has(item.id));list.append(li);
      }
      $('[data-count]',group).textContent=`${items.length} 項`;group.open=task===activeTask;
    }
  }

  function syncEarlierProgress() {
    const states=[partOne.getState(),partTwo.getState(),partThree.getState(),partFour.getState()];
    const rows=[
      {done:states[0].stageComplete,count:`${states[0].completedIds.length}/${partOne.steps.length}`},
      {done:states[1].categoryStageComplete,count:`${states[1].categoryCompletedIds.length}/${partTwo.steps.length}`},
      {done:states[2].podcastStageComplete,count:`${states[2].podcastCompletedIds.length}/${partThree.steps.length}`},
      {done:states[3].dataStageComplete,count:`${states[3].dataCompletedIds.length}/${partFour.steps.length}`}
    ];
    $$('.curation-stage-item',stage).slice(0,4).forEach((button,index)=>{
      button.classList.toggle('done',rows[index].done);$('.curation-stage-dot',button).textContent=rows[index].done?'✓':String(index+1);$('.curation-stage-count',button).textContent=rows[index].count;
    });
    const currentButton=$('.curation-stage-item[data-stage="writing"]',stage);$('.curation-stage-count',currentButton).textContent=`${completedCount()}/${steps.length}`;
  }

  function syncModels() {
    const step=current();const boundary=step.index;const activeTask=step.kind==='complete'?'C':step.task;
    for(const task of 'ABC'){
      const model=workspaces.get(task)?.model;if(!model)continue;
      const first=modelStepByUnitId.get(lesson.units.find(unit=>unit.task===task)?.id);
      const modelVisible=Boolean(activeTask===task&&first&&boundary>=first.index);
      model.hidden=!modelVisible;
      for(const unit of lesson.units.filter(item=>item.task===task)){
        const node=modelUnits.get(unit.id),unitStep=modelStepByUnitId.get(unit.id);if(!node||!unitStep)continue;
        // Show the complete article from model-curation step 1. Only the
        // teaching marks progress, so rewind removes later annotations without
        // hiding any sentence of the model.
        node.hidden=!modelVisible;
        node.classList.toggle('is-curated',modelVisible&&unitStep.index<=boundary);
        node.classList.toggle('is-current',step.unitId===unit.id||step.id===unit.id);
      }
      workspaces.get(task).hidden=activeTask!==task;
    }
  }

  function syncSourceUse() {
    const used=reachedSourceIds();
    $$('[data-p4-unit-id]').forEach(node=>node.classList.remove('p5-original-used'));
    $$('.p3-generated-note').forEach(node=>node.classList.remove('p5-original-used'));
    for(const id of used){
      if(id.startsWith('data:')){
        const unit=dataUnitByEvidence.get(id.slice(5));if(unit)$(`[data-p4-unit-id="${CSS.escape(unit.id)}"]`)?.classList.add('p5-original-used');
      }else if(id.startsWith('data-step:')){
        $(`[data-p4-unit-id="${CSS.escape(id.slice(10))}"]`)?.classList.add('p5-original-used');
      }else if(id.startsWith('podcast:')){
        $(`.p3-generated-note[data-cue-id="${CSS.escape(id.slice(8))}"]`)?.classList.add('p5-original-used');
      }
    }
  }

  function previewContent(ref) {
    const body=$('.p5-source-preview-body',preview);body.replaceChildren();
    if(ref.kind==='podcast'){
      const cue=cueById.get(ref.cueId);const article=el('article','p5-podcast-source');
      article.innerHTML=`<span>BOOKMARK · ${escapeHTML(cue?.fieldLabel||'Podcast note')}</span><h3>${escapeHTML(ref.label)}</h3><blockquote lang="en">${escapeHTML(cue?.exactQuote||ref.exactPhrase||'')}</blockquote><p><strong>錄音停點筆記：</strong> ${escapeHTML(cue?.note||'')}</p>`;body.append(article);
      $('strong',preview).textContent=`錄音停點 · ${cue?.fieldLabel||''}`;return;
    }
    const stepId=ref.stepId||dataUnitByEvidence.get(ref.evidenceId)?.id;const target=$(`[data-p4-unit-id="${CSS.escape(stepId||'')}"]`);const page=target?.closest('.paper-page');
    if(!page){body.append(el('p','',`未能建立來源預覽：${ref.label}`));return;}
    const clone=page.cloneNode(true);clone.removeAttribute('id');clone.classList.add('p5-preview-page');clone.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));clone.querySelectorAll('textarea,input,button').forEach(node=>node.setAttribute('disabled',''));
    const copied=clone.querySelector(`[data-p4-unit-id="${CSS.escape(stepId)}"]`);copied?.classList.add('p5-preview-current','p5-original-used');body.append(clone);
    $('strong',preview).textContent=`Data File p.${ref.page||dataUnitById.get(stepId)?.page} · 原文`;
    requestAnimationFrame(()=>copied?.scrollIntoView({block:'center'}));
  }

  function showPreview(rawRef, bankRevisit=false) {
    const ref=rawRef.exactPhrase?rawRef:resolveSource(rawRef);preview.dataset.sourceId=ref.id;preview.dataset.bankRevisit=String(bankRevisit);previewContent(ref);preview.hidden=false;clampPreview();
  }
  function hidePreview(){preview.hidden=true;preview.dataset.sourceId='';$('.p5-source-preview-body',preview).replaceChildren();}

  function clampPreview() {
    if(preview.hidden)return;const rect=preview.getBoundingClientRect();const width=Math.min(rect.width,innerWidth-16),height=Math.min(rect.height,innerHeight-16);
    Object.assign(preview.style,{left:`${Math.max(8,Math.min(rect.left,innerWidth-width-8))}px`,top:`${Math.max(8,Math.min(rect.top,innerHeight-height-8))}px`,width:`${width}px`,height:`${height}px`,right:'auto'});
  }
  let previewPointer=null;
  preview.addEventListener('pointerdown',event=>{
    const handle=event.target.closest('[data-resize]'),head=event.target.closest('header');if(!handle&&!head||event.target.closest('button'))return;
    event.preventDefault();const rect=preview.getBoundingClientRect();previewPointer={id:event.pointerId,mode:handle?handle.dataset.resize:'move',x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height};preview.setPointerCapture(event.pointerId);
  });
  preview.addEventListener('pointermove',event=>{
    if(!previewPointer||previewPointer.id!==event.pointerId)return;const dx=event.clientX-previewPointer.x,dy=event.clientY-previewPointer.y;let {left,top,width,height}=previewPointer;
    if(previewPointer.mode==='move'){left+=dx;top+=dy;}else{if(previewPointer.mode.includes('e'))width+=dx;if(previewPointer.mode.includes('s'))height+=dy;if(previewPointer.mode.includes('w')){left+=dx;width-=dx;}if(previewPointer.mode.includes('n')){top+=dy;height-=dy;}}
    width=Math.max(360,Math.min(width,innerWidth-16));height=Math.max(260,Math.min(height,innerHeight-16));left=Math.max(8,Math.min(left,innerWidth-width-8));top=Math.max(8,Math.min(top,innerHeight-height-8));Object.assign(preview.style,{left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`,right:'auto'});
  });
  preview.addEventListener('pointerup',event=>{if(previewPointer?.id===event.pointerId){const r=preview.getBoundingClientRect();state.writingSourcePreviewGeometry={left:r.left,top:r.top,width:r.width,height:r.height};previewPointer=null;persist();}});
  $('header button',preview).addEventListener('click',hidePreview);
  if(state.writingSourcePreviewGeometry)Object.assign(preview.style,Object.fromEntries(Object.entries(state.writingSourcePreviewGeometry).map(([key,value])=>[key,`${value}px`])));

  function hideSpotlight(){masks.forEach(mask=>{mask.hidden=true;});}
  function activeTarget(step=current()) {
    if(step.kind==='model'||step.kind==='return')return modelUnits.get(step.unitId||step.id);
    if(step.kind==='planning'||step.kind==='inventory'||step.kind==='checklist'||step.kind==='model-gate')return workspaces.get(step.task);
    if(step.kind==='drafting')return document.getElementById(lesson.taskBriefs[step.task].draftFieldIds[0]);
    if(step.kind==='preparation')return workspaces.get(step.task);
    if(step.kind==='complete')return workspaces.get('C')?.model||workspaces.get('C');
    return null;
  }
  function spotlight(){
    const target=activeTarget();if(!open||!state.writingSpotlight||!target?.isConnected||current().kind==='source')return hideSpotlight();
    const rect=target.getBoundingClientRect(),pad=10,left=Math.max(0,rect.left-pad),top=Math.max(0,rect.top-pad),right=Math.min(innerWidth,rect.right+pad),bottom=Math.min(innerHeight,rect.bottom+pad);
    const geometry=[[0,0,innerWidth,top],[0,top,left,bottom-top],[right,top,innerWidth-right,bottom-top],[0,bottom,innerWidth,innerHeight-bottom]];
    masks.forEach((mask,index)=>{const [x,y,width,height]=geometry[index];Object.assign(mask.style,{left:`${x}px`,top:`${y}px`,width:`${Math.max(0,width)}px`,height:`${Math.max(0,height)}px`});mask.hidden=width<=0||height<=0;});
  }

  function focusCurrent(step=current()) {
    if(step.kind==='source'){showPreview(step.source);return;}
    if(step.kind==='return')hidePreview();
    const target=activeTarget(step);if(!target?.isConnected)return;
    const page=target.closest('.paper-page');if(page?.hidden)$('[data-filter="all"]')?.click();
    const rect=target.getBoundingClientRect(),top=stage.getBoundingClientRect().bottom+12,available=innerHeight-top-24;
    if(rect.top<top||rect.bottom>innerHeight-24){
      const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
      if(rect.height>available)window.scrollTo({top:Math.max(0,window.scrollY+rect.top-top),behavior});
      else target.scrollIntoView({block:'center',behavior});
    }
    requestAnimationFrame(()=>requestAnimationFrame(spotlight));
  }

  function render(focus=true) {
    if(!open||rendering)return;rendering=true;const step=current();addUnique(state.writingVisitedIds,step.id);
    syncEarlierProgress();syncModels();syncSourceUse();renderBank();
    if(step.kind!=='source'&&step.kind!=='return')hidePreview();
    $('#p5-step-jump').value=step.id;
    const bookmarkSelect=$('#p5-bookmark-jump');bookmarkSelect.replaceChildren(new Option('選擇書籤',''));
    for(const id of state.writingBookmarks){const item=stepById.get(id);if(item)bookmarkSelect.append(new Option(`${item.index+1}. ${item.title}`,id));}
    $('#p5-bookmark-count').textContent=state.writingBookmarks.length?`${state.writingBookmarks.length} 個書籤`:'尚無書籤';
    $('#p5-step-count').textContent=`步驟 ${step.index+1} / ${steps.length} · 完成 ${completedCount()} / ${steps.length}`;$('#p5-progress').value=completedCount();
    $('#p5-source').textContent=step.kind==='source'?(step.source.kind==='podcast'?'Podcast 錄音停點':`Data File p.${step.source.page}`):step.kind==='model'||step.kind==='return'?`Task ${step.task} canonical model · ${lesson.models[step.task].verifiedWordCount} words`:step.kind==='complete'?'Stage 5 · 最終審核':`Task ${step.task} · Question-Answer Book`;
    $('#p5-title').textContent=step.title;$('#p5-quote').textContent=step.quote||step.text||'';
    $('#p5-type').textContent=step.kind==='source'?'來源核對 · 原文已用藍線 · 證據庫已用紅線':step.kind==='model'||step.kind==='return'?`Task ${step.task} · ${lesson.taskBriefs[step.task].genre}`:step.kind==='complete'?'Stage 5 completion audit':'獨立寫作準備';
    const explanation=$('#p5-explanation');explanation.replaceChildren();
    if(step.kind==='model'){explanation.append(el('p','',step.why),el('p','p5-structure-note',`可重用句式：${step.structure}`));}
    else if(step.kind==='source'){explanation.append(el('p','',`這個內容點來自：${step.source.label}`),el('p','',step.why),el('p','p5-process-note','先核對原文；下一步返回範文。'));}
    else if(step.kind==='return'){explanation.append(el('p','p5-process-note','已返回範文。剛才的 evidence use 狀態會保留；倒退至來源步驟之前才會移除。'),el('p','p5-structure-note',`可重用句式：${step.structure}`));}
    else explanation.append(el('p','',step.explanation||''));
    const helpOpen=state.writingHelpOpenIds.includes(step.id);$('#p5-support').hidden=!helpOpen;$('#p5-help').setAttribute('aria-expanded',String(helpOpen));
    $('#p5-help-guidance').textContent=`請指出你對「${step.title}」的任務要求、證據取捨、段落功能或句式疑問。`;$('#p5-help-question').value=state.writingHelpDrafts[step.id]||'';
    const bookmarked=state.writingBookmarks.includes(step.id);$('#p5-bookmark').textContent=bookmarked?'★':'☆';$('#p5-bookmark').setAttribute('aria-pressed',String(bookmarked));
    $('#p5-prev').disabled=false;$('#p5-next').disabled=false;$('#p5-next').textContent=step.index===steps.length-1?(state.writingStageComplete?'Stage 5 已完成 ✓':'完成 Stage 5 ✓'):'下一步 →';
    $('#p5-spotlight').checked=state.writingSpotlight;$('#p5-chinese').checked=state.writingChinese;
    rendering=false;persist();if(focus)focusCurrent(step);else spotlight();
    dispatchEvent(new CustomEvent('super-curation:render',{detail:{stage:5,stepId:step.id,index:step.index,completed:completedCount(),complete:state.writingStageComplete}}));
  }

  function setCurrent(index,focus=true){const step=steps[Math.max(0,Math.min(steps.length-1,index))];state.writingCurrentStepId=step.id;render(focus);}
  function draftStep(task){return steps.find(step=>step.task===task&&step.kind==='drafting');}
  let pendingGate=null;
  function advance(step=current()){
    addUnique(state.writingCompletedIds,step.id);
    if(step.index<steps.length-1)setCurrent(step.index+1);
    else{state.writingStageComplete=steps.every(item=>state.writingCompletedIds.includes(item.id));render(false);persist(state.writingStageComplete?'Stage 5 已完成；自己的草稿仍只會在明確操作後提交。':'Stage 5 尚有未完成步驟；可自由跳回補做。');}
  }
  function next(){
    const step=current();
    if(step.kind==='model-gate'&&!wordCount(taskDraftText(step.task))&&!state.writingEarlyRevealAccepted[step.task]){pendingGate=step;early.showModal();return;}
    advance(step);
  }

  early.addEventListener('close',()=>{
    if(!pendingGate)return;const gate=pendingGate;pendingGate=null;
    if(early.returnValue==='reveal'){state.writingEarlyRevealAccepted[gate.task]=true;advance(gate);}
    else{const draft=draftStep(gate.task);if(draft)setCurrent(draft.index);}
  });

  function setOpen(value){
    open=value;stage.hidden=!value;dock.hidden=!value;bank.hidden=!value;document.body.classList.toggle('curation-active',value);document.body.classList.toggle('curation-stage5-active',value);
    if(value)render(true);else{hideSpotlight();hidePreview();}
  }
  function enter(){
    partOne.close();partOne.projectProgress?.();
    partTwo.hideForStageThree?.();partTwo.syncAllStamps?.();
    partThree.hideForStageFour?.();partThree.projectProgress?.();
    partFour.hide();partFour.projectProgress?.();
    // Stage 5 is the continuation of the same reader, not a separate QAB-only
    // subpage. Keep Data File p.1–9 above the native writing fields/models.
    const allPages=$('[data-filter="all"]');
    if(allPages?.getAttribute('aria-pressed')!=='true')allPages?.click();
    state.activeStage=5;
    const url=new URL(location.href);url.searchParams.set('curation','5');history.replaceState(history.state,'',url);setOpen(true);persist('已進入 Stage 5 · 三篇寫作');return true;
  }
  function returnToPartFour(){setOpen(false);state.activeStage=4;persist('已返回 Stage 4；Stage 5 草稿與進度保留。');partFour.enter();}

  async function submitOwnDraft(task){
    const workspace=workspaces.get(task),status=$('.p5-draft-status small',workspace),text=taskDraftText(task);
    if(!text){status.textContent='答題欄仍是空白，沒有提交任何內容。';return;}
    const actor=window.EdmundSystemNav?.getStudentSession?.();
    if(!actor?.token){status.textContent='請先登入 Integrated Skills 或 Writing Submission；草稿仍保留在此瀏覽器。';return;}
    const brief=lesson.taskBriefs[task];let pending=state.writingSubmissionPending[task];
    if(!pending||pending.text!==text)pending=state.writingSubmissionPending[task]={id:crypto.randomUUID(),text};persist();
    const button=$('[data-submit-task]',workspace);button.disabled=true;status.textContent='正在提交自己的草稿…';
    try{
      const response=await fetch(`https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/writing-submission-proxy?submissionId=${encodeURIComponent(pending.id)}`,{method:'PUT',headers:{Authorization:`Bearer ${actor.token}`,'Content-Type':'application/json'},body:JSON.stringify({topic:`2012 Paper 3 B2 Task ${brief.taskNumber} · ${brief.genre}`,answer:text,durationSeconds:0,topicResource:{id:`fill:paper3-2012-b2-task-${brief.taskNumber}`,type:'fill-blanks',label:`2012 Paper 3 B2 Task ${brief.taskNumber}`,detail:brief.genre,sectionKey:'dse-paper3'}}),cache:'no-store'});
      const payload=await response.json();if(!response.ok)throw new Error(payload.message||payload.error||'未能連接交文系統');
      state.writingSubmissionPending[task]=null;persist();status.textContent='已提交自己的答題欄內容。範文和 planning notes 沒有提交。';
    }catch(error){status.textContent=`未能提交：${error.message}。草稿仍保留，可重試。`;}
    finally{button.disabled=false;}
  }

  $('#p5-close').addEventListener('click',()=>setOpen(false));
  $('#p5-prev').addEventListener('click',()=>current().index===0?returnToPartFour():setCurrent(current().index-1));
  $('#p5-next').addEventListener('click',next);
  $('#p5-step-jump').addEventListener('change',event=>{const step=stepById.get(event.target.value);if(step)setCurrent(step.index);});
  $('#p5-bookmark-jump').addEventListener('change',event=>{const step=stepById.get(event.target.value);if(step)setCurrent(step.index);event.target.value='';});
  $('#p5-bookmark').addEventListener('click',()=>{const id=current().id;state.writingBookmarks=state.writingBookmarks.includes(id)?state.writingBookmarks.filter(value=>value!==id):[...state.writingBookmarks,id];render(false);});
  $('#p5-help').addEventListener('click',()=>{const id=current().id;state.writingHelpOpenIds=state.writingHelpOpenIds.includes(id)?state.writingHelpOpenIds.filter(value=>value!==id):[...state.writingHelpOpenIds,id];render(false);});
  $('#p5-save-help').addEventListener('click',()=>{state.writingHelpDrafts[current().id]=$('#p5-help-question').value.slice(0,4000);persist('問題草稿已儲存。');$('#p5-help-status').textContent='已儲存於此瀏覽器。';});
  $('#p5-spotlight').addEventListener('change',event=>{partOne.setSpotlight(event.target.checked);persist();});
  $('#p5-chinese').addEventListener('change',event=>{state.writingChinese=event.target.checked;const native=$('#toggle-zh');if(native){native.checked=state.writingChinese;native.dispatchEvent(new Event('change',{bubbles:true}));}persist();});
  $$('.p5-task-jump button',dock).forEach(button=>button.addEventListener('click',()=>{const step=lesson.preparation[button.dataset.task][0];setCurrent(stepById.get(step.id).index);}));
  $('.curation-stage-item[data-stage="instruction"]',stage).addEventListener('click',()=>{
    setOpen(false);
    if(typeof partTwo.returnToPartOne==='function')partTwo.returnToPartOne();
    else partOne.open();
  });
  $('.curation-stage-item[data-stage="categorize"]',stage).addEventListener('click',()=>{setOpen(false);partTwo.enter();});
  $('.curation-stage-item[data-stage="podcast"]',stage).addEventListener('click',()=>{setOpen(false);partThree.enter();});
  $('.curation-stage-item[data-stage="data"]',stage).addEventListener('click',returnToPartFour);
  document.addEventListener('keydown',event=>{
    if(!open||early.open||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;
    if(event.key==='ArrowLeft'){event.preventDefault();current().index===0?returnToPartFour():setCurrent(current().index-1);}
    else if(event.key==='ArrowRight'){event.preventDefault();next();}
    else if(event.key==='Escape'){event.preventDefault();preview.hidden?setOpen(false):hidePreview();}
  });
  window.addEventListener('scroll',spotlight,{passive:true});window.addEventListener('resize',()=>{spotlight();clampPreview();});
  window.addEventListener('super-curation:spotlight-change',event=>{
    state.writingSpotlight=event.detail?.enabled!==false;
    const control=$('#p5-spotlight');if(control)control.checked=state.writingSpotlight;
    spotlight();
  });
  window.addEventListener('pagehide',()=>persist());

  window.EDMUND_2012_B2_STAGE5_DEBUG=Object.freeze({
    version:lesson.version,architecture:'2012-stage5-draft-first-stable-id-source-tracing',
    taskBriefs:structuredClone(lesson.taskBriefs),modelUnits:lesson.units.map(unit=>({...unit,sources:unit.sources.map(source=>({...source}))})),
    steps:steps.map(step=>({...step,source:step.source?{...step.source}:undefined})),sourceAudit,
    getState:()=>({...stateSlice(),position:current().index,stepId:current().id,total:steps.length}),
    enter,hide:()=>setOpen(false),next,prev:()=>current().index===0?returnToPartFour():setCurrent(current().index-1),
    goById:id=>{const step=stepById.get(id);if(step)setCurrent(step.index);},setSpotlight:value=>{partOne.setSpotlight(value!==false);persist();},
    acceptEarlyReveal:task=>{if('ABC'.includes(task)){state.writingEarlyRevealAccepted[task]=true;persist();}},
    reset:()=>{const spotlightPreference=state.writingSpotlight;state=blankState();state.writingSpotlight=spotlightPreference;state.activeStage=5;render(true);}
  });

  for(const otherStage of $$('.curation-stage:not(.p5-curation-stage)')){
    const button=$('.curation-stage-item[data-stage="writing"]',otherStage);if(!button)continue;button.disabled=false;$('.curation-stage-count',button).textContent=state.writingStageComplete?'已完成':'可選擇';button.addEventListener('click',enter);
  }
  const requested=new URLSearchParams(location.search).get('curation');if(requested==='5'||(!requested&&readWrapper()?.state?.activeStage===5))enter();
})();
