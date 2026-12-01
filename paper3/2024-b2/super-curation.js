(() => {
  'use strict';

  const lesson = window.EDMUND_2024_B2_SUPER_CURATION_PART1;
  const categoryLesson = window.EDMUND_2024_B2_SUPER_CURATION_PART2;
  const podcastLesson = window.EDMUND_2024_B2_SUPER_CURATION_PART3;
  const dataLesson = window.EDMUND_2024_B2_STAGE4;
  const writingLesson = window.EDMUND_2024_B2_STAGE5;
  const toolbar = document.querySelector('.toolbar');
  if (!lesson || !categoryLesson || !podcastLesson || !dataLesson || !writingLesson || !toolbar || !document.querySelector('#p1-letter-task-a')) return;

  const STORAGE = 'edmund-paper3-2024-b2-curation';
  const STORAGE_SCHEMA = 6;
  const steps = lesson.steps.map((step,index) => ({...step,index,total:lesson.steps.length}));
  const stepById = new Map(steps.map(step => [step.id,step]));
  const categorySteps = categoryLesson.documents.map((entry,index) => ({...entry,index,total:categoryLesson.documents.length,chapter:'categorize'}));
  const categoryById = new Map(categorySteps.map(step => [step.id,step]));
  const splitSentences = text => (text.match(/[^.!?]+(?:[.!?]+[”’"]?|$)/g) || [text]).map(value => value.trim()).filter(Boolean);
  const normalizeTranscript = text => String(text).toLocaleLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9%$]+/g,' ').trim();
  const cueQuoteFragments = cue => cue.quote.split(/\s*\.{3}\s*/).map(normalizeTranscript).filter(fragment => fragment.length > 3);
  const transcriptSentences = podcastLesson.transcript.flatMap(turn => {
    const parts = splitSentences(turn.text);
    const weight = parts.reduce((sum,part) => sum + part.length,0) || 1;
    let offset = 0;
    return parts.map((text,index) => {
      const start = turn.start + (turn.end - turn.start) * (offset / weight);
      offset += text.length;
      const end = index === parts.length - 1 ? turn.end : turn.start + (turn.end - turn.start) * (offset / weight);
      return {id:`${turn.id}-s${String(index + 1).padStart(2,'0')}`,turnId:turn.id,speaker:turn.speaker,text,start,end};
    });
  });
  for (const sentence of transcriptSentences) {
    const text = normalizeTranscript(sentence.text);
    sentence.cues = podcastLesson.cues.filter(cue => cue.turn === sentence.turnId && cueQuoteFragments(cue).some(fragment => text.includes(fragment)));
    sentence.tasks = [...new Set(sentence.cues.map(cue => cue.task).filter(Boolean))];
    sentence.kind = sentence.cues.length ? (sentence.tasks[0] || 'listening') : 'strike';
  }
  const podcastSteps = [
    {id:'podcast-orientation',kind:'orientation',title:'先讀真實筆記欄目',quote:'錄音涵蓋 B1 與 B2；先看六個欄目，再按錄音順序判斷。',help:'Guided Nature Walk、Bird Watching Tour、Exhibition 是 B1 聆聽筆記；Review Board、Compensation、Adventure Fishing Tour 才分別支援 B2 Tasks A、B、C。'},
    {id:'podcast-controls',kind:'controls',title:'認識播放、重播與錄音稿',quote:'普通播放從目前位置繼續；「重播本段」才回到本步起點。',help:'每段播放到答案來源末端會自動暫停並產生一行獨立筆記。你的 textarea 內容不會被覆蓋。'},
    ...podcastLesson.cues.map(cue => ({id:`cue-${cue.id}`,kind:'cue',cue,title:cue.title,quote:cue.quote,help:cue.help,task:cue.task})),
    ...transcriptSentences.map(sentence => ({id:`transcript-${sentence.id}`,kind:'transcript',sentence,title:`逐句錄音稿 · ${sentence.speaker}`,quote:sentence.text,help:'核對說話者、語境和前後更新。只有已播放到的答案句才顯示任務色或更正線；完整逐句稿本身不會自動變成作文內容。'})),
    {id:'podcast-verification',kind:'verification',title:'最後核對六個欄目',quote:'確認 16 個答案、3 個更正／排除和 Tasks A–C 對應。',help:'核對 main entrance、7:30am、outlying islands 均沒有被當成最後答案；Task A 是 Review Board，Task B 是 Compensation，Task C 是 Fishing Tour。'},
    {id:'podcast-complete',kind:'complete',title:'Stage 3 完成',quote:'錄音、筆記與逐句稿已逐項核對。',help:'Part 3 到此結束。Stage 4 與 Stage 5 均可隨時進入；Stage 5 只使用已核實及已到達的證據。'}
  ].map((step,index,array) => ({...step,index,total:array.length,chapter:'podcast'}));
  const podcastById = new Map(podcastSteps.map(step => [step.id,step]));
  const dataSteps = dataLesson.steps.map((step,index,array) => ({...step,index,total:array.length,chapter:'data'}));
  const dataById = new Map(dataSteps.map(step => [step.id,step]));
  const dataEvidenceById = new Map(dataLesson.evidence.map(item => [item.id,item]));
  const dataAnalysisById = new Map(dataLesson.authority.records.map(item => [item.id,item]));
  const dataSourceById = new Map(dataLesson.sources.map(item => [item.id,item]));
  const migrateDataId = id => dataLesson.migrationIds?.[id] || id;
  const writingSteps = writingLesson.steps.map((step,index,array) => ({...step,index,total:array.length,chapter:'writing'}));
  const writingById = new Map(writingSteps.map(step => [step.id,step]));
  const writingFirstStepIdByTask = Object.fromEntries(['A','B','C'].map(task => [task,writingSteps.find(step => step.task === task)?.id]));
  const writingModelStepByUnitId = new Map(writingSteps.filter(step => step.type === 'model').map(step => [step.unitId,step]));
  const writingUnitById = new Map(Object.values(writingLesson.tasks).flatMap(task => task.units).map(unit => [unit.id,unit]));
  const $ = (selector,root=document) => root.querySelector(selector);
  const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];
  const el = (tag,className='',text='') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const blankState = () => ({
    sequenceVersion:lesson.version,
    currentStepId:steps[0].id,
    completedIds:[],
    bookmarks:[],
    spotlight:true,
    spotlightByStage:{instruction:true,categorize:false,podcast:false,data:false,writing:false},
    stageComplete:false,
    activeStage:'instruction',
    categorySequenceVersion:categoryLesson.version,
    categoryCurrentId:categorySteps[0].id,
    categoryCompletedIds:[],
    categoryBookmarks:[],
    categorySelections:{},
    categoryStageComplete:false,
    podcastSequenceVersion:podcastLesson.version,
    podcastCurrentId:podcastSteps[0].id,
    podcastCompletedIds:[],
    podcastBookmarks:[],
    podcastHeard:[],
    podcastGenerated:[],
    podcastVisited:[],
    podcastReviewComplete:false,
    podcastStageComplete:false,
    podcastPlaybackTime:0,
    podcastSpeed:1,
    podcastPinsVisible:false,
    podcastTranscriptFollow:true,
    podcastTranscriptTranslation:false,
    dataSequenceVersion:dataLesson.version,
    dataCurrentId:dataSteps[0].id,
    dataCompletedIds:[],
    dataVisitedIds:[dataSteps[0].id],
    dataReachedEvidenceIds:[],
    dataEvidenceBankIds:[],
    dataBookmarks:[],
    dataSourceStamps:{},
    dataClassificationRevisions:{},
    dataDetourState:null,
    dataReturnStepId:null,
    dataBankRevisitEvidenceId:null,
    dataEvidenceFilter:'all',
    dataStageComplete:false,
    writingSequenceVersion:writingLesson.version,
    writingCurrentId:writingSteps[0].id,
    writingTask:'A',
    writingTaskStepIds:{...writingFirstStepIdByTask},
    writingCompletedIds:[],
    writingVisitedIds:[writingSteps[0].id],
    writingBookmarks:[],
    writingPlans:{A:'',B:'',C:''},
    writingDrafts:{A:'',B:'',C:''},
    writingCompareNotes:{A:'',B:'',C:''},
    writingChecklist:{A:[],B:[],C:[]},
    writingModelReveal:{A:false,B:false,C:false},
    writingReachedModelUnits:{A:[],B:[],C:[]},
    writingSourceOrigin:null,
    writingEvidenceFilter:'A',
    writingModelPosition:{A:null,B:null,C:null},
    writingTransferredAt:{A:null,B:null,C:null},
    writingStageComplete:false,
    open:false,
    updated:Date.now()
  });

  const defaultCategorySelection = step => ({
    originalTasks:null,
    originalExcluded:null,
    currentTasks:[...(step.requiresDecision ? step.possibleRevisedTasks : step.initialTasks)],
    currentExcluded:step.requiresDecision ? step.possibleRevisedExcluded === true : step.initiallyExcluded === true,
    revisionSeen:false
  });

  function sanitizeCategorySelection(raw,step) {
    const selection = defaultCategorySelection(step);
    if (!raw || typeof raw !== 'object') return selection;
    const valid = value => [...new Set((Array.isArray(value) ? value : []).filter(task => ['A','B','C'].includes(task)))];
    const savedTasks = valid(raw.currentTasks);
    const legacyUncertain = raw.currentUncertain === true;
    selection.currentTasks = legacyUncertain ? [...step.initialTasks] : savedTasks;
    selection.currentExcluded = legacyUncertain ? step.initiallyExcluded === true : raw.currentExcluded === true;
    if (Array.isArray(raw.originalTasks)) selection.originalTasks = valid(raw.originalTasks);
    if (typeof raw.originalExcluded === 'boolean') selection.originalExcluded = raw.originalExcluded;
    selection.revisionSeen = raw.revisionSeen === true;
    if (selection.currentTasks.length) selection.currentExcluded = false;
    if (selection.currentExcluded) selection.currentTasks = [];
    return selection;
  }

  function sanitize(raw) {
    const state = blankState();
    if (!raw || typeof raw !== 'object') return state;
    const categorySequenceMatches = raw.categorySequenceVersion === categoryLesson.version;
    state.completedIds = [...new Set((Array.isArray(raw.completedIds) ? raw.completedIds : []).filter(id => stepById.has(id)))];
    state.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => stepById.has(id)))];
    if (stepById.has(raw.currentStepId)) state.currentStepId = raw.currentStepId;
    else if (state.completedIds.length) {
      const last = Math.max(...state.completedIds.map(id => stepById.get(id).index));
      state.currentStepId = steps[Math.min(last + 1,steps.length - 1)].id;
    }
    state.spotlightByStage = {
      instruction:raw.spotlightByStage?.instruction ?? raw.spotlight !== false,
      categorize:raw.spotlightByStage?.categorize === true,
      podcast:raw.spotlightByStage?.podcast === true,
      data:raw.spotlightByStage?.data === true,
      writing:raw.spotlightByStage?.writing === true
    };
    state.stageComplete = raw.stageComplete === true && state.completedIds.includes(steps.at(-1).id);
    if (categorySequenceMatches) {
      state.categoryCompletedIds = [...new Set((Array.isArray(raw.categoryCompletedIds) ? raw.categoryCompletedIds : []).filter(id => categoryById.has(id)))];
      state.categoryBookmarks = [...new Set((Array.isArray(raw.categoryBookmarks) ? raw.categoryBookmarks : []).filter(id => categoryById.has(id)))];
      if (categoryById.has(raw.categoryCurrentId)) state.categoryCurrentId = raw.categoryCurrentId;
      else if (state.categoryCompletedIds.length) {
        const last = Math.max(...state.categoryCompletedIds.map(id => categoryById.get(id).index));
        state.categoryCurrentId = categorySteps[Math.min(last + 1,categorySteps.length - 1)].id;
      }
      for (const step of categorySteps) {
        if (raw.categorySelections?.[step.id]) state.categorySelections[step.id] = sanitizeCategorySelection(raw.categorySelections[step.id],step);
      }
      state.categoryStageComplete = raw.categoryStageComplete === true && state.categoryCompletedIds.includes(categorySteps.at(-1).id);
    }
    if (raw.podcastSequenceVersion === podcastLesson.version) {
      state.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => podcastById.has(id)))];
      state.podcastBookmarks = [...new Set((Array.isArray(raw.podcastBookmarks) ? raw.podcastBookmarks : []).filter(id => podcastById.has(id)))];
      state.podcastHeard = [...new Set((Array.isArray(raw.podcastHeard) ? raw.podcastHeard : []).filter(id => podcastLesson.cues.some(cue => cue.id === id)))];
      state.podcastGenerated = [...new Set((Array.isArray(raw.podcastGenerated) ? raw.podcastGenerated : []).filter(id => podcastLesson.cues.some(cue => cue.id === id)))];
      state.podcastVisited = [...new Set((Array.isArray(raw.podcastVisited) ? raw.podcastVisited : []).filter(id => podcastById.has(id)))];
      if (podcastById.has(raw.podcastCurrentId)) state.podcastCurrentId = raw.podcastCurrentId;
      state.podcastReviewComplete = raw.podcastReviewComplete === true;
      state.podcastStageComplete = raw.podcastStageComplete === true && state.podcastCompletedIds.includes('podcast-complete');
      state.podcastPlaybackTime = Math.max(0,Math.min(podcastLesson.audio.duration,Number(raw.podcastPlaybackTime) || 0));
      state.podcastSpeed = [0.75,1,1.25,1.5,2].includes(Number(raw.podcastSpeed)) ? Number(raw.podcastSpeed) : 1;
      state.podcastPinsVisible = raw.podcastPinsVisible === true;
      state.podcastTranscriptFollow = raw.podcastTranscriptFollow !== false;
      state.podcastTranscriptTranslation = raw.podcastTranscriptTranslation === true;
      const reached = podcastLesson.cues.filter(cue => cue.endpoint <= state.podcastPlaybackTime + .06);
      const reachedIds = new Set(reached.map(cue => cue.id));
      state.podcastHeard = reached.map(cue => cue.id);
      state.podcastGenerated = reached.filter(cue => cue.answer).map(cue => cue.id);
      state.podcastCompletedIds = [...new Set([
        ...state.podcastCompletedIds.filter(id => !id.startsWith('cue-')),
        ...reached.filter(cue => reachedIds.has(cue.id)).map(cue => `cue-${cue.id}`)
      ])];
    }
    const dataSequenceMatches = raw.dataSequenceVersion === dataLesson.version || dataLesson.migratesFrom?.includes(raw.dataSequenceVersion);
    if (dataSequenceMatches) {
      const migratedCurrentId=migrateDataId(raw.dataCurrentId);
      if (dataById.has(migratedCurrentId)) state.dataCurrentId = migratedCurrentId;
      state.dataCompletedIds = [...new Set((Array.isArray(raw.dataCompletedIds) ? raw.dataCompletedIds : []).map(migrateDataId).filter(id => dataById.has(id)))];
      state.dataVisitedIds = [...new Set((Array.isArray(raw.dataVisitedIds) ? raw.dataVisitedIds : state.dataCompletedIds).map(migrateDataId).filter(id => dataById.has(id)))];
      if (!state.dataVisitedIds.includes(state.dataCurrentId)) state.dataVisitedIds.push(state.dataCurrentId);
      state.dataReachedEvidenceIds = [...new Set((Array.isArray(raw.dataReachedEvidenceIds) ? raw.dataReachedEvidenceIds : []).filter(id => dataEvidenceById.has(id)))];
      state.dataEvidenceBankIds = [...new Set((Array.isArray(raw.dataEvidenceBankIds) ? raw.dataEvidenceBankIds : []).filter(id => dataEvidenceById.get(id)?.addToBank))];
      state.dataBookmarks = [...new Set((Array.isArray(raw.dataBookmarks) ? raw.dataBookmarks : []).map(migrateDataId).filter(id => dataById.has(id)))];
      state.dataSourceStamps = raw.dataSourceStamps && typeof raw.dataSourceStamps === 'object' ? structuredClone(raw.dataSourceStamps) : {};
      state.dataClassificationRevisions = raw.dataClassificationRevisions && typeof raw.dataClassificationRevisions === 'object' ? structuredClone(raw.dataClassificationRevisions) : {};
      if(raw.dataDetourState){
        const migratedVisitId=migrateDataId(raw.dataDetourState.visitStepId),migratedReturnId=migrateDataId(raw.dataDetourState.returnStepId);
        if(dataById.has(migratedVisitId))state.dataDetourState={...raw.dataDetourState,visitStepId:migratedVisitId,returnStepId:dataById.has(migratedReturnId)?migratedReturnId:null};
      }
      const migratedReturnStepId=migrateDataId(raw.dataReturnStepId);
      state.dataReturnStepId = dataById.has(migratedReturnStepId) ? migratedReturnStepId : null;
      state.dataBankRevisitEvidenceId = dataEvidenceById.has(raw.dataBankRevisitEvidenceId) ? raw.dataBankRevisitEvidenceId : null;
      state.dataEvidenceFilter = ['all','A','B','C'].includes(raw.dataEvidenceFilter) ? raw.dataEvidenceFilter : 'all';
      for(const [later,earlier] of [
        ['2024-reclassify-sydney-times-c-to-abc','2024-reclassify-sydney-times-c-to-ac'],
        ['2024-reclassify-staff-minutes-a-to-abc','2024-reclassify-staff-minutes-a-to-ab']
      ]){
        if(state.dataCompletedIds.includes(later)&&!state.dataCompletedIds.includes(earlier))state.dataCompletedIds.push(earlier);
        if(state.dataVisitedIds.includes(later)&&!state.dataVisitedIds.includes(earlier))state.dataVisitedIds.push(earlier);
      }
      if(raw.dataStageComplete===true&&dataLesson.migratesFrom?.includes(raw.dataSequenceVersion))state.dataCompletedIds=dataSteps.map(step=>step.id);
      state.dataStageComplete = raw.dataStageComplete === true && dataSteps.every(step => state.dataCompletedIds.includes(step.id));
    }
    if (writingById.has(raw.writingCurrentId)) state.writingCurrentId = raw.writingCurrentId;
    state.writingTask = ['A','B','C'].includes(raw.writingTask) ? raw.writingTask : (writingById.get(state.writingCurrentId)?.task || 'A');
    state.writingCompletedIds = [...new Set((Array.isArray(raw.writingCompletedIds) ? raw.writingCompletedIds : []).filter(id => writingById.has(id)))];
    state.writingVisitedIds = [...new Set((Array.isArray(raw.writingVisitedIds) ? raw.writingVisitedIds : state.writingCompletedIds).filter(id => writingById.has(id)))];
    if (!state.writingVisitedIds.includes(state.writingCurrentId)) state.writingVisitedIds.push(state.writingCurrentId);
    state.writingBookmarks = [...new Set((Array.isArray(raw.writingBookmarks) ? raw.writingBookmarks : []).filter(id => writingById.has(id)))];
    for (const task of ['A','B','C']) {
      const taskStep=writingById.get(raw.writingTaskStepIds?.[task]);
      state.writingTaskStepIds[task]=taskStep?.task===task?taskStep.id:writingFirstStepIdByTask[task];
      state.writingPlans[task]=typeof raw.writingPlans?.[task]==='string'?raw.writingPlans[task].slice(0,100000):'';
      state.writingDrafts[task]=typeof raw.writingDrafts?.[task]==='string'?raw.writingDrafts[task].slice(0,100000):'';
      state.writingCompareNotes[task]=typeof raw.writingCompareNotes?.[task]==='string'?raw.writingCompareNotes[task].slice(0,100000):'';
      const validChecks=new Set(Object.entries(writingLesson.tasks[task].checklist).flatMap(([category,items])=>items.map((_,index)=>`${category}:${index}`)));
      state.writingChecklist[task]=[...new Set((Array.isArray(raw.writingChecklist?.[task])?raw.writingChecklist[task]:[]).filter(id=>validChecks.has(id)))];
      state.writingModelReveal[task]=raw.writingModelReveal?.[task]===true;
      const modelIds=new Set(writingLesson.tasks[task].units.map(unit=>unit.id));
      state.writingReachedModelUnits[task]=[...new Set((Array.isArray(raw.writingReachedModelUnits?.[task])?raw.writingReachedModelUnits[task]:[]).filter(id=>modelIds.has(id)))];
      state.writingModelPosition[task]=modelIds.has(raw.writingModelPosition?.[task])?raw.writingModelPosition[task]:null;
      state.writingTransferredAt[task]=Number.isFinite(raw.writingTransferredAt?.[task])?raw.writingTransferredAt[task]:null;
    }
    state.writingSourceOrigin=raw.writingSourceOrigin&&writingById.has(raw.writingSourceOrigin.returnStepId)?{...raw.writingSourceOrigin}:null;
    state.writingEvidenceFilter=['all','A','B','C'].includes(raw.writingEvidenceFilter)?raw.writingEvidenceFilter:'A';
    state.writingStageComplete=raw.writingStageComplete===true&&state.writingCompletedIds.includes('2024-writing-stage-complete');
    state.activeStage = ['instruction','categorize','podcast','data','writing'].includes(raw.activeStage) ? raw.activeStage : 'instruction';
    state.spotlight = state.spotlightByStage[state.activeStage];
    state.open = raw.open === true;
    state.sequenceVersion = lesson.version;
    state.categorySequenceVersion = categoryLesson.version;
    state.podcastSequenceVersion = podcastLesson.version;
    state.dataSequenceVersion = dataLesson.version;
    state.writingSequenceVersion = writingLesson.version;
    return state;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE) || '{}');
    if ([1,2,3,4,5,STORAGE_SCHEMA].includes(stored.schema)) state = sanitize(stored.state);
  } catch {}

  function persist(status='進度已自動儲存在此瀏覽器') {
    state.updated = Date.now();
    try {
      localStorage.setItem(STORAGE,JSON.stringify({schema:STORAGE_SCHEMA,state}));
      if ($('#curation-save-status')) $('#curation-save-status').textContent = status;
    } catch {
      if ($('#curation-save-status')) $('#curation-save-status').textContent = '未能儲存；本次仍可繼續使用。';
    }
  }

  function markPhrase(step) {
    const root = $(step.selector);
    if (!root) throw new Error(`Missing Part 1 target for ${step.id}: ${step.selector}`);
    step.target = root;
    if (step.sourceJump || step.final || !step.phrase) return;
    const canonical = value => value.replace(/[’‘]/g,"'").replace(/[–—−]/g,'-');
    const text = root.textContent;
    const start = canonical(text).indexOf(canonical(step.phrase));
    if (start < 0) throw new Error(`Missing Part 1 phrase for ${step.id}: ${step.phrase}`);

    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node,offset=0;
    while ((node=walker.nextNode())) {
      nodes.push({node,start:offset,end:offset + node.length});
      offset += node.length;
    }
    const first = nodes.find(item => item.end > start);
    const last = nodes.find(item => item.end >= start + step.phrase.length);
    if (!first || !last) throw new Error(`Invalid Part 1 range for ${step.id}`);
    const range = document.createRange();
    range.setStart(first.node,start - first.start);
    range.setEnd(last.node,start + step.phrase.length - last.start);
    const mark = el('mark',`curation-mark curation-mark-${step.kind}`);
    mark.dataset.stepId = step.id;
    mark.dataset.stepIndex = String(step.index);
    if (step.task) mark.dataset.task = step.task;
    if (step.point) mark.dataset.point = step.point;
    mark.tabIndex = 0;
    mark.setAttribute('role','button');
    mark.setAttribute('aria-label',`${step.index + 1}. ${step.title}`);
    if (step.kind === 'noise') {
      const ink = el('span','curation-pen-line');
      ink.append(range.extractContents());
      mark.append(ink);
    } else mark.append(range.extractContents());
    range.insertNode(mark);
    step.target = mark;
    const paragraph = mark.closest('p');
    if (paragraph && step.task) {
      const tasks = new Set((paragraph.dataset.curationTasks || '').split('').filter(Boolean));
      tasks.add(step.task);
      paragraph.dataset.curationTasks = [...tasks].join('');
    }
  }

  for (const step of steps) markPhrase(step);
  for (const step of categorySteps) {
    step.target = $(step.targetSelector);
    if (!step.target) throw new Error(`Missing Part 2 target for ${step.id}: ${step.targetSelector}`);
  }

  const dataTargetCache = new Map();
  const foldDataCharacter = character => {
    if (/[’‘“”"']/.test(character)) return '';
    if (/[–—−]/.test(character)) return '-';
    if (/[.,!?;:()[\]{}]/.test(character)) return '';
    if (/\s|\u00a0/.test(character)) return ' ';
    return character.toLocaleLowerCase();
  };
  const normalizedDataText = value => [...String(value)].map(foldDataCharacter).join('').replace(/\s+/g,' ').trim();
  function indexedDataText(root) {
    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node) {
      const parent = node.parentElement;
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (parent?.closest('.translation,.curation-data-mark,.curation-category-stamp,.curation-source-stamp')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    const map=[];let text='',node,previousSpace=false;
    while ((node=walker.nextNode())) for (let offset=0;offset<node.nodeValue.length;offset+=1) {
      const folded=foldDataCharacter(node.nodeValue[offset]);if(!folded)continue;
      if(folded===' '){if(previousSpace||!text.length)continue;previousSpace=true;}else previousSpace=false;
      text+=folded;map.push({node,offset});
    }
    if(text.endsWith(' ')){text=text.slice(0,-1);map.pop();}
    return {text,map};
  }
  function resolveDataTarget(step) {
    const root=$(step.selector);
    if(!root)throw new Error(`Missing Stage 4 target for ${step.id}: ${step.selector}`);
    if(!step.phrase){step.target=root;step.targetResolution='context';return;}
    const needle=normalizedDataText(step.phrase),cacheKey=`${step.selector}\u0000${needle}`;
    if(dataTargetCache.has(cacheKey)){step.target=dataTargetCache.get(cacheKey);step.targetResolution='shared-exact';return;}
    const indexed=indexedDataText(root),starts=[];let offset=indexed.text.indexOf(needle);
    while(offset>=0){starts.push(offset);offset=indexed.text.indexOf(needle,offset+1);}
    if(starts.length!==1){step.target=root;step.targetResolution=starts.length?'ambiguous':'context-fallback';return;}
    const start=starts[0],first=indexed.map[start],last=indexed.map[start+needle.length-1];
    if(!first||!last){step.target=root;step.targetResolution='context-fallback';return;}
    const range=document.createRange();range.setStart(first.node,first.offset);range.setEnd(last.node,last.offset+1);
    const mark=el('mark',`curation-data-mark curation-data-type-${step.type||5}`);
    mark.dataset.dataStepId=step.id;mark.dataset.dataStepIndex=String(step.index);if(step.evidenceId)mark.dataset.evidenceId=step.evidenceId;if(step.task)mark.dataset.task=step.task;
    mark.tabIndex=-1;mark.setAttribute('aria-label',`${step.title} · ${dataLesson.labels[step.type]||'來源提示'}`);
    const ink=step.type===6?el('span','curation-pen-line'):mark;ink.append(range.extractContents());if(step.type===6)mark.append(ink);range.insertNode(mark);
    step.target=mark;step.targetResolution='exact';dataTargetCache.set(cacheKey,mark);
  }
  const dataTargetResolutionOrder=[...dataSteps].sort((a,b)=>{
    const aOrder=Number.isFinite(a.semantic)?a.semantic*10+(a.kind==='routeReturn'?1:0):Number.MAX_SAFE_INTEGER+a.index;
    const bOrder=Number.isFinite(b.semantic)?b.semantic*10+(b.kind==='routeReturn'?1:0):Number.MAX_SAFE_INTEGER+b.index;
    return aOrder-bOrder;
  });
  for(const step of dataTargetResolutionOrder)resolveDataTarget(step);

  const launch = el('button','plain-button curation-launch','✦ Super Curation');
  launch.type = 'button';
  launch.id = 'curation-toggle';
  launch.setAttribute('aria-pressed','false');
  toolbar.append(launch);

  const stage = el('nav','curation-stage');
  stage.id = 'curation-stage';
  stage.setAttribute('aria-label','Super Curation 五階段進度');
  const stageTrack = el('div','curation-stage-track');
  for (const [index,item] of lesson.stages.entries()) {
    const button = el('button','curation-stage-item');
    button.type = 'button';
    button.dataset.stageId = item.id;
    button.disabled = false;
    button.setAttribute('aria-current',state.activeStage === item.id ? 'step' : 'false');
    button.setAttribute('aria-label',`${index + 1}. ${item.label}，可隨時進入`);
    const initialStatus = index === 0 ? `1/${steps.length}` : index === 1 ? `1/${categorySteps.length}` : index === 2 ? `1/${podcastSteps.length}` : index === 3 ? `1/${dataSteps.length}` : `1/${writingSteps.length}`;
    button.append(el('span','curation-stage-dot',String(index + 1)),el('span','curation-stage-label',item.label),el('small','curation-stage-status',initialStatus));
    stageTrack.append(button);
  }
  stage.append(stageTrack);

  const dock = el('aside','curation-dock');
  dock.id = 'curation-dock';
  dock.hidden = true;
  dock.setAttribute('aria-label','2024 B2 Super Curation 指導卡');
  dock.innerHTML = `
    <div class="curation-top"><span id="curation-kicker">SUPER CURATION · 2024 B2</span><button type="button" id="curation-close" aria-label="離開 Super Curation">×</button></div>
    <div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help" aria-expanded="false">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div>
    <div class="curation-heading"><div><span id="curation-stage-name">1 · 任務指示</span><strong id="curation-stage-focus">Boss letter</strong></div><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jumps"><label>跳至步驟<button type="button" id="curation-step-jump" aria-haspopup="dialog" aria-controls="curation-picker"></button></label><label>書籤<button type="button" id="curation-bookmark-jump" aria-haspopup="dialog" aria-controls="curation-picker"></button></label></div>
    <div class="curation-legend" aria-label="標記圖例"><span class="task-A">Task A</span><span class="task-B">Task B</span><span class="task-C">Task C</span><span class="task-hint">來源／提示</span><span class="task-noise">不可直接使用</span></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><span id="curation-completion-count"></span></div>
    <label class="curation-spotlight-option"><input type="checkbox" id="curation-spotlight"> 聚光燈</label>
    <div class="curation-content"><p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote" lang="en"></blockquote><p id="curation-type"></p><div id="curation-explanation"></div><div id="curation-help-text" hidden></div><div id="curation-step-actions"></div></div>
    <div class="curation-save"><span id="curation-save-status" role="status">準備儲存</span><button type="button" id="curation-reset">重設 Part 1–5</button></div>`;

  const bank = el('aside','curation-contract-bank');
  bank.id = 'curation-contract-bank';
  bank.hidden = true;
  bank.setAttribute('aria-label','Tasks A、B、C 任務合約');
  bank.innerHTML = '<h2>三項任務合約</h2><p>只顯示已在指示文件中確認的要求；不揭示 Data File 或錄音答案。</p>' + ['A','B','C'].map(task => `<section class="curation-contract task-${task}"><h3><span>Task ${task}</span><b data-contract-count="${task}">0 項</b></h3><ol data-contract-list="${task}"></ol></section>`).join('');

  const picker = el('dialog','curation-picker');
  picker.id = 'curation-picker';
  picker.innerHTML = '<div class="curation-picker-head"><h2 id="curation-picker-title">跳至步驟</h2><button type="button" id="curation-picker-close" aria-label="關閉">×</button></div><label>搜尋<input id="curation-picker-search" type="search" autocomplete="off"></label><div id="curation-picker-list"></div>';

  const audioBar = el('section','curation-player');
  audioBar.id = 'curation-player';
  audioBar.hidden = true;
  audioBar.setAttribute('aria-label','2024 Part B 會議錄音控制');
  audioBar.innerHTML = `<strong>會議錄音 · Stage 3</strong><button type="button" data-audio-play aria-label="播放錄音">▶</button><button type="button" data-audio-pins aria-pressed="false">顯示停頓點</button><span class="curation-player-timeline"><input type="range" data-audio-seek min="0" max="${podcastLesson.audio.duration}" step="0.05" value="0" aria-label="錄音進度"><span class="curation-player-pins" hidden></span></span><output data-audio-time>0:00 / 8:16</output><label>速度 <select data-audio-speed aria-label="播放速度"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><span data-audio-status role="status"></span>`;
  const audio = new Audio(podcastLesson.audio.src);
  audio.preload = 'metadata';
  audio.hidden = true;
  audio.setAttribute('aria-label',podcastLesson.audio.label);
  audioBar.append(audio);
  const pins = $('.curation-player-pins',audioBar);
  for (const [index,cue] of podcastLesson.cues.entries()) {
    const pin = el('button','curation-player-pin',String(index + 1));
    pin.type = 'button';
    pin.dataset.cueId = cue.id;
    pin.style.left = `${cue.endpoint / podcastLesson.audio.duration * 100}%`;
    pin.setAttribute('aria-label',`${index + 1}. ${cue.title} · ${Math.floor(cue.endpoint / 60)}:${String(Math.floor(cue.endpoint % 60)).padStart(2,'0')}`);
    pins.append(pin);
  }

  const transcriptWindow = el('aside','curation-transcript-window');
  transcriptWindow.id = 'curation-transcript-window';
  transcriptWindow.hidden = true;
  transcriptWindow.setAttribute('aria-label','2024 Part B 浮動雙語錄音稿');
  transcriptWindow.innerHTML = '<div class="curation-transcript-head"><strong>錄音稿 · 自由捲動</strong><button type="button" data-transcript-translation aria-pressed="false">中文對照</button><button type="button" data-transcript-follow aria-pressed="true">跟隨：開</button></div><div class="curation-transcript-body" tabindex="0"></div><span class="curation-transcript-resize" aria-hidden="true"></span>';
  const transcriptBody = $('.curation-transcript-body',transcriptWindow);
  const transcriptNodeById = new Map();
  for (const turn of podcastLesson.transcript) {
    const row = el('div','curation-transcript-turn');
    row.dataset.turnId = turn.id;
    row.append(el('strong','curation-transcript-speaker',`${turn.speaker}:`));
    const copy = el('div','curation-transcript-copy');
    const english = el('p','curation-transcript-english');
    english.lang = 'en';
    for (const sentence of transcriptSentences.filter(item => item.turnId === turn.id)) {
      const span = el('span',`curation-transcript-sentence curation-transcript-${sentence.kind}`);
      span.dataset.sentenceId = sentence.id;
      span.dataset.start = String(sentence.start);
      span.dataset.end = String(sentence.end);
      if (sentence.kind === 'strike') span.append(el('span','curation-pen-line',sentence.text + ' '));
      else span.textContent = sentence.text + ' ';
      transcriptNodeById.set(sentence.id,span);
      english.append(span);
    }
    const translation = el('p','curation-transcript-translation',turn.zh || '');
    translation.lang = 'zh-Hant';
    copy.append(english,translation);
    row.append(copy);
    transcriptBody.append(row);
  }
  for (const cue of podcastLesson.cues) {
    for (const phrase of cue.rejected || []) {
      const sentence = transcriptSentences.find(item => item.text.toLocaleLowerCase().includes(phrase.toLocaleLowerCase()));
      const node = sentence && transcriptNodeById.get(sentence.id);
      if (!node) continue;
      if (sentence.kind === 'strike') continue;
      const walker = document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
      let textNode;
      while ((textNode = walker.nextNode()) && !textNode.textContent.toLocaleLowerCase().includes(phrase.toLocaleLowerCase())) {}
      if (!textNode) continue;
      const at = textNode.textContent.toLocaleLowerCase().indexOf(phrase.toLocaleLowerCase());
      const range = document.createRange();
      range.setStart(textNode,at);
      range.setEnd(textNode,at + phrase.length);
      const strike = el('span','curation-transcript-rejected');
      strike.dataset.cueId = cue.id;
      strike.append(range.extractContents());
      range.insertNode(strike);
    }
  }
  for (const step of podcastSteps) {
    if (step.kind === 'orientation') step.target = $('#df3 .page-head') || $('#df3');
    else if (step.kind === 'controls') step.target = audioBar;
    else if (step.kind === 'cue') step.target = $(podcastLesson.fields.find(field => field.id === step.cue.field)?.selector || '#df3');
    else if (step.kind === 'transcript') step.target = transcriptNodeById.get(step.sentence.id);
    else step.target = $('#df3 .notes-grid') || $('#df3');
  }
  for (const field of podcastLesson.fields) {
    const textarea = $(field.selector);
    if (!textarea) throw new Error(`Missing Part 3 note field: ${field.selector}`);
    const generated = el('div','curation-generated-notes');
    generated.dataset.generatedField = field.id;
    generated.setAttribute('aria-label',`${field.title} 自動產生筆記`);
    generated.append(el('strong','',field.task ? `錄音取證 · Task ${field.task}` : '錄音筆記 · B1 only'));
    textarea.after(generated);
  }

  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg','svg');
  routeArrow.setAttribute('class','curation-route-arrow');
  routeArrow.setAttribute('aria-hidden','true');
  routeArrow.innerHTML = '<defs><marker id="curation-route-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z"></path></marker></defs><path class="curation-route-path" marker-end="url(#curation-route-head)"></path>';
  routeArrow.setAttribute('hidden','');
  const routeCallout = el('div','curation-route-callout');
  routeCallout.hidden = true;

  const masks = ['top','left','right','bottom'].map(name => {
    const mask = el('div',`curation-mask curation-mask-${name}`);
    mask.hidden = true;
    return mask;
  });

  document.body.append(stage,dock,bank,picker,audioBar,transcriptWindow,routeArrow,routeCallout,...masks);

  function appendWritingMarkup(node,unit,task) {
    const ranges=[];
    for(const [kind,phrases] of [['keyword',unit.keywords||[]],['structure',unit.structurePhrases||[]]])for(const phrase of [...new Set(phrases.filter(Boolean))]){
      const start=unit.text.indexOf(phrase);if(start>=0)ranges.push({kind,phrase,start,end:start+phrase.length});
    }
    const boundaries=[...new Set([0,unit.text.length,...ranges.flatMap(range=>[range.start,range.end])])].sort((a,b)=>a-b);
    for(let index=0;index<boundaries.length-1;index+=1){
      const start=boundaries[index],end=boundaries[index+1];if(start===end)continue;
      const keyword=ranges.find(range=>range.kind==='keyword'&&range.start<=start&&range.end>=end);
      const structure=ranges.find(range=>range.kind==='structure'&&range.start<=start&&range.end>=end);
      let content=document.createTextNode(unit.text.slice(start,end));
      if(structure){const span=el('span','curation-writing-structure');span.dataset.structurePhrase=structure.phrase;span.append(content);content=span;}
      if(keyword){const mark=el('mark',`curation-writing-keyword task-${task}`);mark.setAttribute('aria-label',`Task ${task} verified content: ${keyword.phrase}`);mark.append(content);content=mark;}
      node.append(content);
    }
  }

  const writingWorkspace=el('section','paper-page curation-writing-workspace');
  const writingOverviewTc={
    A:{writer:'Nico Lin（World City Travel 經理 Avery Goh 的秘書）',reader:'World City Travel 內部讀者',genre:'內部事故報告',purpose:'準確記錄雙體船事故及 Review Board 的最終調查結果。',tone:'客觀、精簡、以事實為本，保持專業中立。'},
    B:{writer:'Nico Lin（代表 World City Travel）',reader:'已取消 Sydney Whale Watching Cruise 的參加者',genre:'顧客服務跟進電郵',purpose:'清楚交代退款以外的補償及替代航程選擇。',tone:'真誠、尊重顧客、清晰而具行動指引。'},
    C:{writer:'Nico Lin（代表 World City Travel）',reader:'觀看 YouTube 廣告的潛在顧客',genre:'YouTube 廣告稿',purpose:'把已核實特色轉化為準確而吸引的顧客體驗。',tone:'有活力、令人期待，但不作無證據的誇張。'}
  };
  writingWorkspace.id='curation-writing-workspace';writingWorkspace.hidden=true;writingWorkspace.setAttribute('aria-label','Stage 5 三篇完整參考範文導讀');
  const writingTaskNav=el('nav','curation-writing-task-nav');writingTaskNav.setAttribute('aria-label','切換寫作任務');
  for(const task of ['A','B','C']){const button=el('button','',`Task ${task} · ${writingLesson.tasks[task].shortTitle}`);button.type='button';button.dataset.writingTask=task;button.setAttribute('aria-pressed','false');writingTaskNav.append(button);}
  writingWorkspace.append(writingTaskNav);
  for(const task of ['A','B','C']){
    const spec=writingLesson.tasks[task],article=el('article','curation-writing-task');article.dataset.task=task;
    article.append(el('span','curation-writing-eyebrow',`TASK ${task} · 第 ${spec.taskNumber} 題 · 參考範文`),el('h2','',spec.title),el('p','curation-writing-source',`${spec.shortTitle} · ${spec.sourcePages}`));
    const model=el('section','curation-writing-model');model.dataset.modelTask=task;model.append(el('h3','curation-writing-model-label',`Task ${task} · 完整參考範文`));const modelBody=el('div','curation-writing-model-body');
    for(const modelUnit of spec.units){const tag=modelUnit.kind==='title'?'h2':modelUnit.kind==='heading'||modelUnit.kind==='subject'?'h3':'p';const node=el(tag,`curation-model-unit curation-model-${modelUnit.kind}`);node.dataset.modelUnit=modelUnit.id;node.tabIndex=-1;appendWritingMarkup(node,modelUnit,task);modelBody.append(node);}model.append(modelBody);article.append(model);
    writingWorkspace.append(article);
  }
  const writingCompletion=el('section','curation-writing-completion');writingCompletion.dataset.writingComplete='';writingCompletion.append(el('h2','','Stage 5 完成'),el('p','','三篇完整參考範文已按句型、功能和語境完成導讀。'));writingWorkspace.append(writingCompletion);
  document.querySelector('#reader-main')?.append(writingWorkspace);

  const writingSourceCard=el('aside','curation-writing-source-card');writingSourceCard.hidden=true;writingSourceCard.setAttribute('aria-live','polite');writingSourceCard.innerHTML='<header><strong id="curation-writing-source-title">原文取證與改寫</strong><span id="curation-writing-source-meta"></span><button type="button" id="curation-writing-source-return">返回完整範文</button></header><div class="curation-writing-source-preview" id="curation-writing-source-preview"></div><footer><p id="curation-writing-source-phrase" lang="en"></p><p id="curation-writing-source-transform"></p></footer>';
  document.body.append(writingSourceCard);

  const currentSteps = () => state.activeStage === 'writing' ? writingSteps : state.activeStage === 'data' ? dataSteps : state.activeStage === 'categorize' ? categorySteps : state.activeStage === 'podcast' ? podcastSteps : steps;
  const current = () => state.activeStage === 'writing' ? (writingById.get(state.writingCurrentId) || writingSteps[0]) : state.activeStage === 'data' ? (dataById.get(state.dataCurrentId) || dataSteps[0]) : state.activeStage === 'categorize' ? (categoryById.get(state.categoryCurrentId) || categorySteps[0]) : state.activeStage === 'podcast' ? (podcastById.get(state.podcastCurrentId) || podcastSteps[0]) : (stepById.get(state.currentStepId) || steps[0]);
  const currentBookmarks = () => state.activeStage === 'writing' ? state.writingBookmarks : state.activeStage === 'data' ? state.dataBookmarks : state.activeStage === 'categorize' ? state.categoryBookmarks : state.activeStage === 'podcast' ? state.podcastBookmarks : state.bookmarks;
  const currentCompleted = () => state.activeStage === 'writing' ? state.writingCompletedIds : state.activeStage === 'data' ? state.dataCompletedIds : state.activeStage === 'categorize' ? state.categoryCompletedIds : state.activeStage === 'podcast' ? state.podcastCompletedIds : state.completedIds;
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stageOrder = ['instruction','categorize','podcast','data','writing'];
  const projectionStage = () => state.writingSourceOrigin && state.dataBankRevisitEvidenceId ? 'writing' : state.activeStage;
  const stageProjectionCutoff = (stageId,list,currentIndex) => {
    const activeIndex=stageOrder.indexOf(projectionStage()),targetIndex=stageOrder.indexOf(stageId);
    if(activeIndex<targetIndex)return -1;
    if(activeIndex>targetIndex)return list.length-1;
    return currentIndex;
  };
  const instructionCutoff = () => stageProjectionCutoff('instruction',steps,stepById.get(state.currentStepId)?.index??0);
  const categoryCutoff = () => stageProjectionCutoff('categorize',categorySteps,categoryById.get(state.categoryCurrentId)?.index??0);
  const podcastIsProjected = () => stageOrder.indexOf(projectionStage())>stageOrder.indexOf('podcast');
  const projectedPodcastHeard = () => podcastIsProjected() ? podcastLesson.cues.map(cue=>cue.id) : projectionStage()==='podcast' ? state.podcastHeard : [];
  const projectedPodcastGenerated = () => podcastIsProjected() ? podcastLesson.cues.filter(cue=>cue.answer).map(cue=>cue.id) : projectionStage()==='podcast' ? state.podcastGenerated : [];
  const projectedPodcastTime = () => podcastIsProjected() ? podcastLesson.audio.duration : projectionStage()==='podcast' ? (Number.isFinite(audio.currentTime)&&(audio.readyState>=1||audio.currentTime>0)?audio.currentTime:state.podcastPlaybackTime) : -1;

  function categorySelection(step) {
    return state.categorySelections[step.id] || defaultCategorySelection(step);
  }

  function ensureCategorySelection(step) {
    if (!state.categorySelections[step.id]) state.categorySelections[step.id] = defaultCategorySelection(step);
    return state.categorySelections[step.id];
  }

  function syncMarks() {
    const showInstructionMarks = state.activeStage === 'instruction';
    const projectedLimit = instructionCutoff();
    for (const mark of $$('.curation-mark')) {
      const revealed = Number(mark.dataset.stepIndex) <= projectedLimit;
      mark.classList.toggle('is-revealed',revealed);
      mark.setAttribute('aria-hidden',String(!revealed));
      const paragraph = mark.closest('p');
      if (paragraph) paragraph.classList.toggle('curation-task-revealed',!!$('.curation-mark.is-revealed[data-task]',paragraph));
    }
    $$('.curation-current').forEach(node => node.classList.remove('curation-current'));
    if (showInstructionMarks) current().target?.classList.add('curation-current');
  }

  function syncContracts() {
    const limit = instructionCutoff();
    for (const task of ['A','B','C']) {
      const entries = [];
      for (const step of steps.slice(0,limit + 1)) {
        if (step.task !== task || !Array.isArray(step.contract)) continue;
        for (const item of step.contract) if (!entries.includes(item)) entries.push(item);
      }
      const list = $(`[data-contract-list="${task}"]`,bank);
      list.replaceChildren(...entries.map(item => el('li','',item)));
      if (!entries.length) list.append(el('li','curation-contract-empty','尚未讀到要求'));
      $(`[data-contract-count="${task}"]`,bank).textContent = `${entries.length} 項`;
    }
  }

  const contractBankMarkup = bank.innerHTML;
  const dataStepForEvidence = new Map(dataSteps.filter(step=>step.evidenceId).map(step=>[step.evidenceId,step]));
  const dataCutoff = () => stageProjectionCutoff('data',dataSteps,dataById.get(state.dataCurrentId)?.index??0);
  function ensureContractBank() {
    if (!$('[data-contract-list="A"]',bank)) bank.innerHTML = contractBankMarkup;
  }
  function ensureDataBank() {
    if ($('.curation-evidence-bank-title',bank)) return;
    bank.innerHTML = `<h2 class="curation-evidence-bank-title">逐句證據庫</h2><p>只收入已讀到、可追溯並可直接支援任務的內容；點擊一項可返回原句。</p><div class="curation-evidence-filters"><button type="button" data-evidence-filter="all">全部</button><button type="button" data-evidence-filter="A">A</button><button type="button" data-evidence-filter="B">B</button><button type="button" data-evidence-filter="C">C</button></div>${['A','B','C'].map(task=>`<details class="curation-evidence-group task-${task}" open><summary>Task ${task}<span data-evidence-count="${task}">0</span></summary><ol data-evidence-list="${task}"></ol></details>`).join('')}<button type="button" id="curation-data-return" hidden>↩ 返回原閱讀位置</button>`;
  }
  function syncDataMarks() {
    const cutoff=dataCutoff(),active=state.activeStage==='data'?current():null;
    for(const mark of $$('.curation-data-mark')){
      const visible=cutoff>=0&&Number(mark.dataset.dataStepIndex)<=cutoff;
      mark.classList.toggle('is-revealed',visible);mark.classList.toggle('is-current',active?.target===mark);mark.setAttribute('aria-hidden',String(!visible));
    }
  }
  function projectedDataSourceTasks(source,cutoff) {
    const revision=dataSteps.filter(step=>step.classificationRevision&&step.sourceId===source.id&&step.index<=cutoff).at(-1);
    if(revision)return {tasks:[...revision.classificationRevision.to],status:'revised'};
    const provisional=source.provisional||source.tasks;
    const pending=provisional.length!==source.tasks.length||provisional.some(task=>!source.tasks.includes(task));
    return {tasks:[...provisional],status:pending?'provisional':'confirmed'};
  }
  function syncDataSourceStamps() {
    $$('.curation-data-source-stamps').forEach(node=>node.remove());
    $$('.curation-has-data-stamps').forEach(node=>node.classList.remove('curation-has-data-stamps'));
    const cutoff=dataCutoff();if(cutoff<0)return;
    for(const source of dataLesson.sources){
      const intro=dataSteps.find(step=>step.kind==='sourceIntroduction'&&step.sourceId===source.id);if(!intro||intro.index>cutoff)continue;
      const projected=projectedDataSourceTasks(source,cutoff),root=$(source.selector);if(!root||!projected.tasks.length)continue;
      const stamps=el('span','curation-data-source-stamps');stamps.dataset.sourceId=source.id;stamps.setAttribute('role','img');stamps.setAttribute('aria-label',`${source.title}：${projected.status==='revised'?'已修訂':'已確認'} ${projected.tasks.map(task=>`Task ${task}`).join('、')}`);
      for(const task of projected.tasks)stamps.append(el('span',`curation-source-stamp task-${task}`,task));
      root.classList.add('curation-has-data-stamps');root.prepend(stamps);
    }
  }
  const writingReferenceKey=reference=>reference?.kind==='cue'?reference.evidenceId:reference?.evidenceId||null;
  function writingTaskCutoff(task){
    const step=writingById.get(state.activeStage==='writing'&&state.writingTask===task?state.writingCurrentId:state.writingTaskStepIds[task]);
    return step?.task===task?step.index:-1;
  }
  function writingUsedReferenceIds(){
    const used=new Set();
    for(const step of writingSteps){
      if(step.type!=='source'||step.index>writingTaskCutoff(step.task))continue;
      const key=writingReferenceKey(writingSourceReference(step));if(key)used.add(key);
    }
    return used;
  }
  function writingEvidenceRecord(id){
    if(id.startsWith('cue-')){
      const cue=podcastLesson.cues.find(item=>`cue-${item.id}`===id);if(!cue||!cue.task)return null;
      return {id,task:cue.task,bankText:cue.answer||cue.quote,quote:cue.quote,page:3,sourceTitle:'World City Travel Zoom meeting recording',isCue:true};
    }
    const item=dataEvidenceById.get(id),source=item?dataSourceById.get(item.sourceId):null;
    return item?{...item,sourceTitle:source?.title||item.sourceId,isCue:false}:null;
  }
  function visibleWritingEvidenceIds(){
    const ids=new Set(dataSteps.map(step=>step.evidenceId).filter(id=>dataEvidenceById.get(id)?.addToBank));
    for(const cueId of projectedPodcastGenerated()){const cue=podcastLesson.cues.find(item=>item.id===cueId);if(cue?.task)ids.add(`cue-${cue.id}`);}
    for(const step of writingSteps){
      if(step.type!=='source'||step.index>writingTaskCutoff(step.task))continue;
      const key=writingReferenceKey(writingSourceReference(step));if(key)ids.add(key);
    }
    return [...ids];
  }
  function visibleDataEvidenceIds() {
    if(state.activeStage==='writing'||state.writingSourceOrigin)return visibleWritingEvidenceIds();
    const cutoff=dataCutoff();
    return state.dataEvidenceBankIds.filter(id=>{const origin=dataStepForEvidence.get(id);return origin&&origin.index<=cutoff;});
  }
  function renderDataEvidenceBank() {
    ensureDataBank();const ids=visibleDataEvidenceIds();
    const writingContext=state.activeStage==='writing'||Boolean(state.writingSourceOrigin);
    const activeFilter=writingContext?(state.writingSourceOrigin?.task||state.writingEvidenceFilter):state.dataEvidenceFilter;
    const writingStep=writingById.get(state.writingCurrentId),currentReference=writingStep?.type==='source'?writingSourceReference(writingStep):null,currentReferenceId=writingReferenceKey(currentReference),used=writingUsedReferenceIds();
    for(const task of ['A','B','C']){
      const list=$(`[data-evidence-list="${task}"]`,bank);list.replaceChildren();
      const taskIds=ids.filter(id=>writingEvidenceRecord(id)?.task===task);
      for(const id of taskIds){
        const item=writingEvidenceRecord(id),row=el('li',`curation-bank-entry task-${task}`),button=el('button');button.type='button';button.dataset.revisitEvidence=id;button.append(el('span','curation-bank-ink',item.bankText||item.quote));
        const metadata=el('small','',`${item.isCue?'錄音／DF 3':`DF ${item.page}`} · ${item.sourceTitle}`);
        if(writingContext){
          const writingTask=state.writingSourceOrigin?.task||state.writingTask;
          const allModel=new Set(writingLesson.tasks[writingTask].units.flatMap(unit=>[...unit.evidenceIds,...unit.cueIds.map(cueId=>`cue-${cueId}`)]));
          let status='已到達證據（本範文未使用）';
          if(used.has(id)){status=id===currentReferenceId?'本步取用：核對右側紅線與原文藍線':'已在範文取用';row.classList.add('curation-bank-used','is-writing-used');if(id===currentReferenceId)row.classList.add('curation-bank-used-new','is-writing-current');}
          else if(allModel.has(id))status='已到達證據（尚未取用）';
          metadata.append(document.createElement('br'),el('span','curation-evidence-model-status',status));
        }
        row.append(button,metadata);list.append(row);
      }
      $(`[data-evidence-count="${task}"]`,bank).textContent=String(taskIds.length);
      list.closest('details').hidden=activeFilter!=='all'&&activeFilter!==task;
    }
    for(const button of $$('[data-evidence-filter]',bank)){const active=button.dataset.evidenceFilter===activeFilter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));}
    const returnButton=$('#curation-data-return',bank);returnButton.hidden=!state.dataReturnStepId&&!state.writingSourceOrigin;
    if(state.writingSourceOrigin)returnButton.textContent=`↩ 返回 Stage 5：${writingById.get(state.writingSourceOrigin.returnStepId)?.title||'原寫作步驟'}`;
    else if(state.dataReturnStepId)returnButton.textContent=`↩ 返回：${dataById.get(state.dataReturnStepId)?.title||'原閱讀位置'}`;
  }

  function syncSourceStamps() {
    $$('.curation-source-stamps').forEach(node => node.remove());
    $$('.curation-has-source-stamps').forEach(node => node.classList.remove('curation-has-source-stamps'));
    for (const step of steps.slice(0,instructionCutoff() + 1)) {
      if (!step.sourceJump || !step.target) continue;
      const corner = step.target.matches?.('.handbook-extract,.biography-card') ?? false;
      const placement = step.sourceStatus === 'missing' ? ' is-missing' : corner ? ' is-corner' : !step.target.matches('.page-head') ? ' is-inline' : '';
      const stamps = el('span',`curation-source-stamps${placement}`);
      stamps.dataset.routeStepId = step.id;
      stamps.setAttribute('role','img');
      stamps.setAttribute('aria-label',`${step.sourceLabel}${step.sourceStatus === 'missing' ? '，來源缺失' : '，來源路線已確認'}`);
      // Cross-task sources receive three separate square stamps instead of an
      // ambiguous A+B+C pill; single-task routes retain one authored task stamp.
      for (const task of step.task ? [step.task] : ['A','B','C']) {
        stamps.append(el('span',`curation-source-stamp task-${task}`,task));
      }
      const holder = step.target.matches?.('tr') ? step.target.lastElementChild : step.target;
      holder.classList.add('curation-has-source-stamps');
      holder.style.setProperty('--curation-stamp-space',`${42 + (step.task ? 1 : 3) * 44}px`);
      if (corner || step.target.matches('.page-head')) holder.prepend(stamps); else holder.append(stamps);
    }
  }

  function syncCategoryStamps() {
    $$('.curation-category-stamps').forEach(node => node.remove());
    $$('.curation-has-category-stamps').forEach(node => node.classList.remove('curation-has-category-stamps'));
    $$('.curation-category-excluded').forEach(node => node.classList.remove('curation-category-excluded'));
    const cutoff=categoryCutoff();
    if(cutoff<0)return;
    for (const step of categorySteps) {
      if (step.index > cutoff) continue;
      const selection = categorySelection(step);
      if (selection.currentExcluded) {
        step.target.classList.add('curation-category-excluded');
        continue;
      }
      if (!selection.currentTasks.length) continue;
      const holder = step.target.matches('tr') ? step.target.lastElementChild : step.target;
      const corner = step.target.matches('.handbook-extract,.biography-card');
      const placement = corner ? ' is-corner' : step.sourceStatus === 'missing' || !step.target.matches('.page-head') ? ' is-inline' : '';
      const stamps = el('span',`curation-category-stamps${placement}`);
      stamps.dataset.docId = step.id;
      const label = selection.currentTasks.map(task => `Task ${task}`).join('、');
      stamps.setAttribute('role','img');
      stamps.setAttribute('aria-label',`${step.shortTitle}：${label}`);
      for (const task of selection.currentTasks) stamps.append(el('span',`curation-category-stamp task-${task}`,task));
      holder.classList.add('curation-has-category-stamps');
      holder.style.setProperty('--curation-stamp-space',`${42 + selection.currentTasks.length * 44}px`);
      if (corner || step.target.matches('.page-head')) holder.prepend(stamps); else holder.append(stamps);
    }
  }

  function setMaskRect(mask,top,left,width,height) {
    Object.assign(mask.style,{top:`${Math.max(0,top)}px`,left:`${Math.max(0,left)}px`,width:`${Math.max(0,width)}px`,height:`${Math.max(0,height)}px`});
  }

  function syncRoute() {
    const step = current();
    if (!state.open || !step.sourceJump || !step.target?.isConnected) {
      routeArrow.setAttribute('hidden','');
      routeCallout.hidden = true;
      return;
    }
    const target = step.target.getBoundingClientRect();
    if (!target.width || target.bottom < 130 || target.top > innerHeight - 70) {
      routeArrow.setAttribute('hidden','');
      routeCallout.hidden = true;
      return;
    }
    routeCallout.replaceChildren(el('strong','',step.sourceLabel),el('span','',step.sourceStatus === 'missing' ? '來源包未提供 · 不作臆測' : '只定位來源 · 尚未取證'));
    routeCallout.classList.toggle('is-missing',step.sourceStatus === 'missing');
    routeCallout.hidden = false;
    const width = Math.min(260,Math.max(190,routeCallout.scrollWidth));
    const left = Math.min(innerWidth - width - 20,Math.max(dock.getBoundingClientRect().right + 20,target.left + 18));
    const top = Math.min(innerHeight - 100,Math.max(150,target.bottom + 22));
    Object.assign(routeCallout.style,{left:`${left}px`,top:`${top}px`});
    routeArrow.removeAttribute('hidden');
    routeArrow.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);
    const startX = Math.max(dock.getBoundingClientRect().right + 8,Math.min(target.left + target.width * .35,innerWidth - 80));
    const startY = Math.max(135,Math.min(target.bottom,innerHeight - 90));
    const endX = left + width * .45;
    const endY = top - 7;
    $('.curation-route-path',routeArrow).setAttribute('d',`M ${startX} ${startY} C ${startX} ${startY + 28}, ${endX} ${endY - 26}, ${endX} ${endY}`);
    if (!reducedMotion()) {
      routeArrow.classList.remove('is-drawing');
      void routeArrow.getBoundingClientRect();
      routeArrow.classList.add('is-drawing');
    }
  }

  function spotlight() {
    syncRoute();
    const target = current().target;
    if (!state.open || !state.spotlight || !target?.isConnected) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const pad=10,w=innerWidth,h=innerHeight,left=Math.max(0,rect.left-pad),top=Math.max(0,rect.top-pad),right=Math.min(w,rect.right+pad),bottom=Math.min(h,rect.bottom+pad);
    masks.forEach(mask => { mask.hidden = false; });
    setMaskRect(masks[0],0,0,w,top);
    setMaskRect(masks[1],top,0,left,bottom-top);
    setMaskRect(masks[2],top,right,w-right,bottom-top);
    setMaskRect(masks[3],bottom,0,w,h-bottom);
  }

  function focusSource(step) {
    // Clear any overlay from the previous source-route step before the next
    // animation frame, so picker jumps and screenshots never show stale UI.
    syncRoute();
    if(state.activeStage==='writing'&&step.type==='source'){spotlight();return;}
    const page = step.target?.closest('[data-kind]');
    if (page?.classList.contains('is-hidden')) $('[data-filter="all"]')?.click();
    if (!step.target) return;
    const rect = step.target.getBoundingClientRect();
    const offset = step.sourceJump ? 175 : Math.min(380,innerHeight * .38);
    window.scrollTo({top:Math.max(0,scrollY + rect.top - offset),behavior:reducedMotion() || step.sourceJump ? 'instant' : 'smooth'});
    let until = performance.now() + 700;
    const track = () => { spotlight(); if (performance.now() < until) requestAnimationFrame(track); };
    requestAnimationFrame(track);
  }

  function categoryCanAdvance(step) {
    return !!step;
  }

  function categoryChoiceLabel(tasks,excluded=false) {
    if (excluded) return '不屬 Tasks A–C';
    return tasks.length ? tasks.map(task => `Task ${task}`).join(' + ') : '未分類';
  }

  function renderCategoryActions(step) {
    const actions = $('#curation-step-actions');
    actions.replaceChildren();
    const selection = categorySelection(step);
    const metadata = el('dl','curation-category-meta');
    for (const [term,value] of [['文類',step.documentType],['作者／說話者',step.writerSpeaker],['讀者',step.reader],['日期',step.date]]) {
      const row = el('div');
      row.append(el('dt','',term),el('dd','',value));
      metadata.append(row);
    }
    actions.append(metadata);

    if (step.stage1Known) actions.append(el('p','curation-decision-known',step.stage1Known));
    if (step.decisionPrompt) actions.append(el('p','curation-decision-prompt',step.decisionPrompt));

    const isPodcastHeading = step.id.startsWith('p2-podcast-');
    const result = categoryChoiceLabel(selection.currentTasks,selection.currentExcluded);
    actions.append(el('p','curation-authored-result',`${isPodcastHeading ? '這一步才標記' : '本步暫定標記'}：${result}`));
  }

  const formatTime = value => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2,'0')}`;
  const cueStepFor = cueId => podcastById.get(`cue-${cueId}`);
  const cueAt = time => podcastLesson.cues.find(cue => time < cue.endpoint - .04) || podcastLesson.cues.at(-1);
  let audioBoundaryFrame = 0;
  let programmaticTranscriptScroll = false;

  function syncGeneratedNotes() {
    const generatedIds=projectedPodcastGenerated();
    for (const field of podcastLesson.fields) {
      const holder = $(`[data-generated-field="${field.id}"]`);
      if (!holder) continue;
      holder.querySelectorAll('p').forEach(node => node.remove());
      for (const cue of podcastLesson.cues.filter(item => item.field === field.id && generatedIds.includes(item.id))) {
        const row = el('p',`curation-generated-row${cue.task ? ` task-${cue.task}` : ''}`);
        row.dataset.cueId = cue.id;
        row.append(el('span','curation-generated-check','✓'),el('span','',cue.answer));
        holder.append(row);
      }
      holder.classList.toggle('has-notes',!!holder.querySelector('p'));
    }
  }

  function syncPodcastFieldStamps() {
    $$('.curation-podcast-field-stamp').forEach(node => node.remove());
    const heardIds=projectedPodcastHeard();
    if(!heardIds.length)return;
    for (const field of podcastLesson.fields) {
      const textarea = $(field.selector);
      const heading = textarea?.previousElementSibling || textarea?.closest('.note-topic')?.querySelector('h3');
      if (!heading || !field.task || !podcastLesson.cues.some(cue => cue.field === field.id && heardIds.includes(cue.id))) continue;
      heading.append(el('span',`curation-podcast-field-stamp task-${field.task}`,field.task));
    }
  }

  function syncTranscriptMarks() {
    const cutoff = projectedPodcastTime();
    for (const sentence of transcriptSentences) {
      const node = transcriptNodeById.get(sentence.id);
      if (!node) continue;
      const revealed = sentence.end <= cutoff + .12;
      node.classList.toggle('is-revealed',revealed);
    }
    $$('.curation-transcript-sentence.is-current',transcriptWindow).forEach(node => node.classList.remove('is-current'));
    const step = current();
    if (state.activeStage === 'podcast' && step.kind === 'transcript') step.target?.classList.add('is-current');
  }

  function syncAudioBar() {
    const seek = $('[data-audio-seek]',audioBar);
    seek.value = String(Math.min(podcastLesson.audio.duration,audio.currentTime || 0));
    $('[data-audio-time]',audioBar).textContent = `${formatTime(audio.currentTime || 0)} / ${formatTime(podcastLesson.audio.duration)}`;
    $('[data-audio-play]',audioBar).textContent = audio.paused ? '▶' : '❚❚';
    $('[data-audio-play]',audioBar).setAttribute('aria-label',audio.paused ? '播放錄音' : '暫停錄音');
    $('[data-audio-speed]',audioBar).value = String(state.podcastSpeed);
    pins.hidden = !state.podcastPinsVisible;
    $('[data-audio-pins]',audioBar).textContent = state.podcastPinsVisible ? '隱藏停頓點' : '顯示停頓點';
    $('[data-audio-pins]',audioBar).setAttribute('aria-pressed',String(state.podcastPinsVisible));
    for (const pin of $$('.curation-player-pin',pins)) pin.classList.toggle('is-heard',state.podcastHeard.includes(pin.dataset.cueId));
    const follow = $('[data-transcript-follow]',transcriptWindow);
    follow.textContent = state.podcastTranscriptFollow ? '跟隨：開' : '跟隨：關';
    follow.setAttribute('aria-pressed',String(state.podcastTranscriptFollow));
    const translation = $('[data-transcript-translation]',transcriptWindow);
    transcriptWindow.classList.toggle('show-translation',state.podcastTranscriptTranslation);
    translation.textContent = state.podcastTranscriptTranslation ? '隱藏中文' : '中文對照';
    translation.setAttribute('aria-pressed',String(state.podcastTranscriptTranslation));
  }

  function focusTranscriptAt(time) {
    const sentence = transcriptSentences.find(item => time >= item.start && time <= item.end + .2) || transcriptSentences.find(item => item.start > time);
    $$('.curation-transcript-sentence.is-playing',transcriptWindow).forEach(node => node.classList.remove('is-playing'));
    const node = sentence && transcriptNodeById.get(sentence.id);
    node?.classList.add('is-playing');
    if (!node || !state.podcastTranscriptFollow || transcriptWindow.hidden) return;
    const rect = node.getBoundingClientRect();
    const box = transcriptBody.getBoundingClientRect();
    if (rect.top >= box.top + 50 && rect.bottom <= box.bottom - 30) return;
    programmaticTranscriptScroll = true;
    transcriptBody.scrollTo({top:transcriptBody.scrollTop + rect.top - box.top - 70,behavior:reducedMotion() ? 'auto' : 'smooth'});
    requestAnimationFrame(() => { programmaticTranscriptScroll = false; });
  }

  function commitCue(cue) {
    audio.pause();
    audio.currentTime = Math.min(cue.endpoint,podcastLesson.audio.duration);
    state.podcastPlaybackTime = audio.currentTime;
    if (!state.podcastHeard.includes(cue.id)) state.podcastHeard.push(cue.id);
    if (cue.answer && !state.podcastGenerated.includes(cue.id)) state.podcastGenerated.push(cue.id);
    const stepId = `cue-${cue.id}`;
    if (!state.podcastCompletedIds.includes(stepId)) state.podcastCompletedIds.push(stepId);
    state.podcastCurrentId = stepId;
    $('[data-audio-status]',audioBar).textContent = `已在 ${formatTime(cue.endpoint)} 暫停：${cue.title}`;
    syncGeneratedNotes();
    syncPodcastFieldStamps();
    syncTranscriptMarks();
    syncAudioBar();
    cue.field && $(podcastLesson.fields.find(field => field.id === cue.field)?.selector || '')?.focus({preventScroll:true});
    persist('錄音停頓、筆記與逐句稿已同步儲存');
    if (state.open && state.activeStage === 'podcast') render(false,true);
  }

  function monitorAudioBoundary() {
    cancelAnimationFrame(audioBoundaryFrame);
    const tick = () => {
      const crossed = podcastLesson.cues.find(cue => !state.podcastHeard.includes(cue.id) && audio.currentTime >= cue.endpoint - .055);
      if (!audio.paused && state.activeStage === 'podcast' && crossed) {
        commitCue(crossed);
        return;
      }
      state.podcastPlaybackTime = audio.currentTime;
      syncAudioBar();
      focusTranscriptAt(audio.currentTime);
      if (!audio.paused) audioBoundaryFrame = requestAnimationFrame(tick);
    };
    audioBoundaryFrame = requestAnimationFrame(tick);
  }

  function projectPodcastAt(time) {
    const reached = podcastLesson.cues.filter(cue => cue.endpoint <= time + .06);
    state.podcastHeard = reached.map(cue => cue.id);
    state.podcastGenerated = reached.filter(cue => cue.answer).map(cue => cue.id);
    state.podcastCompletedIds = [...new Set([
      ...state.podcastCompletedIds.filter(id => !id.startsWith('cue-')),
      ...reached.map(cue => `cue-${cue.id}`)
    ])];
    state.podcastPlaybackTime = time;
  }

  function playCue(cue,replay=false) {
    if (replay || audio.currentTime < cue.playbackStart - .1 || audio.currentTime >= cue.endpoint - .04) {
      audio.currentTime = cue.playbackStart;
      projectPodcastAt(cue.playbackStart);
      syncGeneratedNotes();
      syncPodcastFieldStamps();
      syncTranscriptMarks();
    }
    $('[data-audio-status]',audioBar).textContent = `${replay ? '重播' : '播放'}：${cue.title}`;
    audio.play().then(monitorAudioBoundary).catch(() => { $('[data-audio-status]',audioBar).textContent = '錄音未能播放，請重新整理後再試。'; });
  }

  function renderPodcastActions(step) {
    const actions = $('#curation-step-actions');
    actions.replaceChildren();
    if (step.kind === 'orientation') {
      const grid = el('div','curation-podcast-map');
      for (const field of podcastLesson.fields) grid.append(el('span',field.task ? `task-${field.task}` : 'task-listening',`${field.title} · ${field.task ? `Task ${field.task}` : 'B1 only'}`));
      actions.append(grid);
    } else if (step.kind === 'controls') {
      actions.append(el('p','curation-process','播放器與錄音稿會固定在畫面；拖曳錄音稿標題列可移動，拖右下角可調整大小。'));
    } else if (step.kind === 'cue') {
      const heard = state.podcastHeard.includes(step.cue.id);
      const replay = el('button','curation-replay',heard ? '↻ 重播本段' : '▶ 播放到答案停頓');
      replay.type = 'button';
      replay.addEventListener('click',() => playCue(step.cue,true));
      actions.append(replay,el('p','curation-cue-time',`${formatTime(step.cue.playbackStart)} → ${formatTime(step.cue.endpoint)} · ${heard ? '已聽並寫入筆記' : '尚未聽到停頓點'}`));
      if (step.cue.rejected?.length) actions.append(el('p','curation-correction',`更正／不採用：${step.cue.rejected.join('、')}`));
      if (step.cue.task) actions.append(el('span',`curation-task-chip task-${step.cue.task}`,`Task ${step.cue.task}`));
    } else if (step.kind === 'transcript') {
      actions.append(el('p','curation-process',`${formatTime(step.sentence.start)}–${formatTime(step.sentence.end)} · ${step.sentence.speaker}`));
      const listen = el('button','curation-replay','▶ 從此句播放');
      listen.type = 'button';
      listen.addEventListener('click',() => {
        const time = Math.max(0,step.sentence.start - .25);
        audio.currentTime = time;
        projectPodcastAt(time);
        syncGeneratedNotes();
        syncPodcastFieldStamps();
        syncTranscriptMarks();
        audio.play().then(monitorAudioBoundary);
      });
      actions.append(listen);
    } else if (step.kind === 'verification') {
      const list = el('ul','curation-verification-list');
      for (const text of [`答案停頓：${state.podcastHeard.length}/${podcastLesson.cues.length}`,`產生筆記：${state.podcastGenerated.length}/16`,`更正：main entrance、7:30am、outlying islands`,`Task 對應：A Review Board · B Compensation · C Fishing Tour`]) list.append(el('li','',text));
      actions.append(list);
    } else if (step.kind === 'complete') actions.append(el('p','curation-stage-complete','Part 3 完成 · Stage 4 及 Stage 5 均可自由進入'));
  }

  function renderDataActions(step) {
    const actions=$('#curation-step-actions');actions.replaceChildren();
    const source=dataSourceById.get(step.sourceId);
    if(step.kind==='sourceIntroduction'&&source){
      const metadata=el('dl','curation-category-meta');
      for(const [term,value] of [['文類',source.documentType],['作者／說話者',source.writer],['讀者',source.audience],['日期',source.date]]){const row=el('div');row.append(el('dt','',term),el('dd','',value));metadata.append(row);}actions.append(metadata,el('p','curation-process',step.explanation));
    } else if(step.kind==='evidence'){
      const record=dataAnalysisById.get(step.analysisId);if(!record)return;
      const fields=[['中文理解',record.chineseTranslation||record.chineseDescription,'curation-translation'],['這句在說甚麼',record.whatItSays,''],['這句有甚麼用',record.whyUseful,''],['為甚麼採用這個決定',record.whyDecision,''],['答案可以怎樣處理',record.answerHandling,'curation-result']];
      for(const [label,value,className] of fields){const section=el('section',`curation-analysis-block ${className}`);section.append(el('h3','',label),el('p','',value));actions.append(section);}
      const decision=el('p','curation-authored-result',`作答決定：${record.answerDecision}`);actions.prepend(decision);
      if(step.targetResolution!=='exact'&&step.targetResolution!=='shared-exact')actions.append(el('p','curation-caution',`此單位以完整來源脈絡定位（${step.targetResolution}）；左卡仍逐字保留原分析，沒有猜配另一句。`));
    } else if(step.kind==='classificationRevision'){
      actions.append(el('p','curation-decision-known',`Part 2 原始分類：${step.classificationRevision.from.map(task=>`Task ${task}`).join(' + ')}`),el('p','curation-authored-result',`讀後修訂：${step.classificationRevision.to.map(task=>`Task ${task}`).join(' + ')}`),el('p','',step.explanation));
    } else if(step.kind==='podcastReview'){
      const field=podcastLesson.fields.find(item=>item.id===step.podcastField),textarea=$(field?.selector||step.selector),generatedIds=projectedPodcastGenerated(),generated=podcastLesson.cues.filter(cue=>cue.field===step.podcastField&&generatedIds.includes(cue.id));
      const review=el('section','curation-podcast-boundary-review');
      review.append(el('h3','',`${field?.title||step.quote} · 目前已保存內容`));
      const personal=String(textarea?.value||'').trim();
      if(personal)review.append(el('p','curation-podcast-personal-note',personal));
      const list=el('ul','curation-verification-list');
      for(const cue of generated)list.append(el('li','',cue.answer));
      if(generated.length)review.append(list);
      if(!personal&&!generated.length)review.append(el('p','curation-caution','Stage 3 尚未在此欄保存筆記或播放到答案停頓；本步不會代你揭示尚未聽到的答案。'));
      review.append(el('p','curation-route-note',`已保存個人筆記：${personal?'有':'沒有'} · 已播放到的核實項目：${generated.length} · 錄音位置保持不變`));
      actions.append(review);
    } else if(step.kind==='routeVisit') actions.append(el('p','curation-process',step.explanation),el('p','curation-route-note','下一步會返回觸發線索；不會把整份目的地文件一次變成答案。'));
    else if(step.kind==='routeReturn') actions.append(el('p','curation-process',step.explanation));
    else if(step.kind==='audit'){
      const list=el('ul','curation-verification-list');for(const task of ['A','B','C'])list.append(el('li','',`Task ${task} evidence bank：${visibleDataEvidenceIds().filter(id=>dataEvidenceById.get(id)?.task===task).length} 項`));actions.append(list,el('p','curation-process',step.explanation));
    } else if(step.kind==='complete') actions.append(el('p','curation-stage-complete',step.explanation));
    else actions.append(el('p','curation-process',step.explanation||step.quote));
  }

  function writingSourceReference(step){return step.reference?writingLesson.sourceReference(step.reference):null;}
  function writingSourceTarget(reference){
    if(!reference)return null;
    if(reference.kind==='evidence')return dataStepForEvidence.get(reference.evidenceId)?.target||$(reference.selector);
    const cue=podcastLesson.cues.find(item=>`cue-${item.id}`===reference.evidenceId),fragments=cue?cueQuoteFragments(cue):[];
    const sentence=transcriptSentences.find(item=>item.turnId===cue?.turn&&fragments.some(fragment=>normalizeTranscript(item.text).includes(fragment)));
    return sentence?transcriptNodeById.get(sentence.id):$(reference.selector);
  }
  function syncWritingSourceUseMarks(step){
    $$('.curation-writing-source-used').forEach(node=>node.classList.remove('curation-writing-source-used','curation-writing-source-new','curation-navy-ink'));
    const used=writingUsedReferenceIds(),currentId=step?.type==='source'?writingReferenceKey(writingSourceReference(step)):null,seen=new Set();
    for(const sourceStep of writingSteps){
      if(sourceStep.type!=='source')continue;
      const reference=writingSourceReference(sourceStep),id=writingReferenceKey(reference);if(!id||!used.has(id)||seen.has(id))continue;
      seen.add(id);const target=writingSourceTarget(reference);if(!target)continue;
      target.classList.add('curation-writing-source-used','curation-navy-ink');
      if(id===currentId)target.classList.add('curation-writing-source-new');
    }
  }
  function populateWritingSourcePreview(reference,target){
    const preview=$('#curation-writing-source-preview');preview.replaceChildren();let copy,previewTarget;
    if(reference.kind==='evidence'){
      const page=target?.closest('.paper-page');
      if(page){
        copy=page.cloneNode(true);copy.hidden=false;copy.classList.add('curation-writing-preview-page');copy.removeAttribute('id');$$('[id]',copy).forEach(node=>node.removeAttribute('id'));
        previewTarget=$(`[data-evidence-id="${CSS.escape(reference.evidenceId)}"]`,copy);
        if(!previewTarget&&target?.matches('.curation-data-mark')){const originals=$$('.curation-data-mark',page),clones=$$('.curation-data-mark',copy),index=originals.indexOf(target);previewTarget=clones[index]||null;}
      }
    }else{
      const turn=target?.closest('.curation-transcript-turn');copy=el('section','curation-writing-transcript-preview');
      copy.append(el('h3','',reference.sourceTitle));
      if(turn){const clonedTurn=turn.cloneNode(true),originals=$$('.curation-transcript-sentence',turn),clones=$$('.curation-transcript-sentence',clonedTurn),index=originals.indexOf(target);previewTarget=clones[index]||null;copy.append(clonedTurn);}
      else{previewTarget=el('p','curation-transcript-sentence',reference.phrase);copy.append(previewTarget);}
    }
    if(!copy){copy=el('blockquote','',reference.phrase);previewTarget=copy;}
    copy.setAttribute('inert','');if(previewTarget)previewTarget.classList.add('curation-writing-source-used','curation-writing-source-new','curation-navy-ink');preview.append(copy);
    requestAnimationFrame(()=>{if(!previewTarget?.isConnected)return;const targetRect=previewTarget.getBoundingClientRect(),previewRect=preview.getBoundingClientRect();preview.scrollTop+=targetRect.top-previewRect.top-Math.min(110,previewRect.height*.2);});
    return previewTarget||preview;
  }
  function writingStepTarget(step){
    if(step.type==='complete')return $('[data-writing-complete]',writingWorkspace);
    const article=$(`.curation-writing-task[data-task="${step.task}"]`,writingWorkspace);if(!article)return writingWorkspace;
    if(step.type==='overview')return article;
    if(step.unitId)return $(`[data-model-unit="${step.unitId}"]`,article)||article;
    return article;
  }
  function appendWritingGuide(container,unit,mode='full'){
    const card=el('section','curation-writing-guide');card.setAttribute('aria-label',`${unit.id} 句型教學導讀`);
    const guide=unit.guideTc;
    const fields=mode==='source'?[['寫作功能',guide.function]]:mode==='return'?[['形式與語意',guide.form],['可遷移句型',guide.transfer]]:[['寫作功能',guide.function],['形式與語意',guide.form],['可遷移句型',guide.transfer]];
    const list=el('dl');for(const [label,copy] of fields){if(!copy)continue;const row=el('div');row.append(el('dt','',label),el('dd','',copy));list.append(row);}card.append(list);container.append(card);
  }
  function renderWritingWorkspace(step){
    const active=state.activeStage==='writing';writingWorkspace.hidden=!active;document.body.classList.toggle('curation-writing-active',active);writingSourceCard.hidden=true;if(!active)return;
    const activeTask=step.task||state.writingTask||'C';state.writingTask=activeTask;
    $$('[data-writing-task]',writingTaskNav).forEach(button=>{const on=button.dataset.writingTask===activeTask;button.classList.toggle('active',on);button.setAttribute('aria-pressed',String(on));});
    $$('.curation-writing-task',writingWorkspace).forEach(article=>article.hidden=article.dataset.task!==activeTask||step.type==='complete');
    $('[data-writing-complete]',writingWorkspace).hidden=step.type!=='complete';
    for(const task of ['A','B','C']){
      const article=$(`.curation-writing-task[data-task="${task}"]`,writingWorkspace),model=$(`[data-model-task="${task}"]`,article);model.hidden=false;
      $$('.curation-model-unit',article).forEach(node=>{node.classList.add('is-revealed');node.setAttribute('aria-hidden','false');});
    }
    $$('.curation-model-unit',writingWorkspace).forEach(node=>node.classList.toggle('is-current',node.dataset.modelUnit===step.unitId));
    step.target=writingStepTarget(step);
    if(step.unitId&&['model','source','return'].includes(step.type)){
      state.writingModelPosition[step.task]=step.unitId;if(!state.writingReachedModelUnits[step.task].includes(step.unitId))state.writingReachedModelUnits[step.task].push(step.unitId);
    }
    syncWritingSourceUseMarks(step);
    if(step.type==='source'){
      const reference=writingSourceReference(step),target=writingSourceTarget(reference),unit=writingUnitById.get(step.unitId);if(state.writingSourceOrigin?.originStepId!==step.id)state.writingSourceOrigin={returnStepId:writingSteps[step.index+1]?.id||step.id,originStepId:step.id,task:step.task,unitId:step.unitId,scrollY:scrollY};
      if(reference){$('#curation-writing-source-title').textContent=`Task ${step.task} · ${unit.id} · 原文取證與改寫`;$('#curation-writing-source-meta').textContent=`${reference.page===3?'錄音／DF 3':`DF ${reference.page}`} · ${reference.sourceTitle}`;$('#curation-writing-source-phrase').textContent=`取用原句：${reference.phrase}`;$('#curation-writing-source-transform').textContent=reference.transformation?`證據用法：${reference.transformation}`:'';writingSourceCard.hidden=false;step.target=populateWritingSourcePreview(reference,target);}
      else step.target=writingSourceCard;
    }
    if(step.type==='return'){state.writingSourceOrigin=null;writingSourceCard.hidden=true;step.target=writingStepTarget(step);}
  }
  function renderWritingActions(step){
    const actions=$('#curation-step-actions');actions.replaceChildren();const spec=step.task?writingLesson.tasks[step.task]:null,unit=step.unitId?writingUnitById.get(step.unitId):null;
    if(unit){
      appendWritingGuide(actions,unit,step.type==='source'?'source':step.type==='return'?'return':'full');
      return;
    }
    if(step.type==='overview'){const overview=writingOverviewTc[step.task],list=el('ul','curation-verification-list');for(const text of [`寫作者：${overview.writer}`,`讀者：${overview.reader}`,`文類：${overview.genre}`,`目的：${overview.purpose}`,`語氣：${overview.tone}`])list.append(el('li','',text));actions.append(list,el('p','curation-process','先閱讀右側完整範文；導讀會標示目前位置，但不會隱藏其他段落。'));}
    else if(step.type==='complete')actions.append(el('p','curation-stage-complete','三篇完整參考範文已完成導讀。'));
  }

  function syncStages() {
    const stageOne = $('[data-stage-id="instruction"]',stage);
    const stageTwo = $('[data-stage-id="categorize"]',stage);
    const stageThree = $('[data-stage-id="podcast"]',stage);
    const stageFour = $('[data-stage-id="data"]',stage);
    const stageFive = $('[data-stage-id="writing"]',stage);
    stageOne.disabled = false;
    stageTwo.disabled = false;
    stageThree.disabled = false;
    for (const button of $$('.curation-stage-item',stage)) button.setAttribute('aria-current',button.dataset.stageId === state.activeStage ? 'step' : 'false');
    stageOne.classList.toggle('is-complete',state.stageComplete);
    $('.curation-stage-dot',stageOne).textContent = state.stageComplete ? '✓' : '1';
    $('.curation-stage-status',stageOne).textContent = state.stageComplete ? '完成' : `${stepById.get(state.currentStepId)?.index + 1 || 1}/${steps.length}`;
    stageTwo.classList.toggle('is-complete',state.categoryStageComplete);
    $('.curation-stage-dot',stageTwo).textContent = state.categoryStageComplete ? '✓' : '2';
    $('.curation-stage-status',stageTwo).textContent = state.categoryStageComplete ? '完成' : `${categoryById.get(state.categoryCurrentId)?.index + 1 || 1}/${categorySteps.length}`;
    stageTwo.setAttribute('aria-label',`2. 資料分類${state.categoryStageComplete ? '，已完成' : '，可隨時進入'}`);
    stageThree.classList.toggle('is-complete',state.podcastStageComplete);
    $('.curation-stage-dot',stageThree).textContent = state.podcastStageComplete ? '✓' : '3';
    $('.curation-stage-status',stageThree).textContent = state.podcastStageComplete ? '完成' : `${podcastById.get(state.podcastCurrentId)?.index + 1 || 1}/${podcastSteps.length}`;
    stageThree.setAttribute('aria-label',`3. 聆聽錄音${state.podcastStageComplete ? '，已完成' : '，可隨時進入'}`);
    stageFour.disabled = false;
    stageFour.classList.toggle('is-complete',state.dataStageComplete);
    $('.curation-stage-dot',stageFour).textContent = state.dataStageComplete ? '✓' : '4';
    $('.curation-stage-status',stageFour).textContent = state.dataStageComplete ? '完成' : `${dataById.get(state.dataCurrentId)?.index + 1 || 1}/${dataSteps.length}`;
    stageFour.setAttribute('aria-label',`4. 逐句取證${state.dataStageComplete ? '，已完成' : '，可隨時進入'}`);
    stageFive.disabled=false;
    stageFive.classList.toggle('is-complete',state.writingStageComplete);
    $('.curation-stage-dot',stageFive).textContent=state.writingStageComplete?'✓':'5';
    $('.curation-stage-status',stageFive).textContent=state.writingStageComplete?'完成':`${writingById.get(state.writingCurrentId)?.index+1||1}/${writingSteps.length}`;
    stageFive.setAttribute('aria-label',`5. 三篇寫作${state.writingStageComplete?'，已完成':'，可隨時進入'}`);
  }

  let lastRenderedPodcastId = '';
  function render(focus=true,preserveAudio=false) {
    if (!state.open) return;
    const step = current();
    const isCategory = state.activeStage === 'categorize';
    const isPodcast = state.activeStage === 'podcast';
    const isData = state.activeStage === 'data';
    const isWriting = state.activeStage === 'writing';
    const stageSteps = currentSteps();
    const completedIds = currentCompleted();
    const bookmarks = currentBookmarks();
    if (isPodcast) {
      if (!state.podcastVisited.includes(step.id)) state.podcastVisited.push(step.id);
      if (!preserveAudio && lastRenderedPodcastId && lastRenderedPodcastId !== step.id) audio.pause();
      if (!preserveAudio && step.kind === 'cue' && (audio.currentTime < step.cue.playbackStart - .1 || audio.currentTime >= step.cue.endpoint - .04)) audio.currentTime = step.cue.playbackStart;
      lastRenderedPodcastId = step.id;
    }
    if(isData&&!state.dataVisitedIds.includes(step.id))state.dataVisitedIds.push(step.id);
    if(isWriting){if(!state.writingVisitedIds.includes(step.id))state.writingVisitedIds.push(step.id);if(step.task){state.writingTask=step.task;state.writingTaskStepIds[step.task]=step.id;}renderWritingWorkspace(step);}else renderWritingWorkspace(step);
    syncMarks();
    if(isData||isWriting||state.writingSourceOrigin){if(isWriting&&step.task)state.writingEvidenceFilter=step.task;renderDataEvidenceBank();}else{ensureContractBank();syncContracts();}
    syncSourceStamps();
    syncCategoryStamps();
    syncDataMarks();
    syncDataSourceStamps();
    syncGeneratedNotes();
    syncPodcastFieldStamps();
    syncTranscriptMarks();
    syncAudioBar();
    syncStages();
    audioBar.hidden = !isPodcast;
    transcriptWindow.hidden = !isPodcast;
    document.body.classList.toggle('curation-podcast-active',isPodcast);
    $('#curation-kicker').textContent = `SUPER CURATION · 2024 B2 · ${isWriting?'PART 5':isData ? 'PART 4' : isPodcast ? 'PART 3' : isCategory ? 'PART 2' : 'PART 1'}`;
    $('#curation-stage-name').textContent = isWriting?'5 · 三篇寫作':isData ? '4 · 逐句取證' : isPodcast ? '3 · 聆聽錄音' : isCategory ? '2 · 資料分類' : '1 · 任務指示';
    $('#curation-stage-focus').textContent = isWriting?(step.task?`Task ${step.task} · ${writingLesson.tasks[step.task].shortTitle}`:'Stage 5 完成'):isData ? (step.kind==='podcastReview'?`Task ${step.task} · Podcast 邊界複習`:`${step.routePhase&&step.routePhase!=='final'?`Task ${step.routePhase} 閱讀線 · `:''}${step.task?`本句 Task ${step.task} · `:'本句無直接任務分類 · '}Data File / Fact File`) : isPodcast ? 'Podcast / Listening recording' : isCategory ? 'Data categorization' : 'Boss letter';
    $('#curation-step-count').textContent = `${step.index + 1} / ${stageSteps.length}`;
    $('#curation-completion-count').textContent = `${completedIds.length} 已完成`;
    const jumpText = isCategory ? step.shortTitle : (step.quote || step.phrase || step.title);
    $('#curation-step-jump').textContent = `${step.index + 1}/${stageSteps.length} · ${jumpText.slice(0,25)}${jumpText.length > 25 ? '…' : ''}　⌄`;
    $('#curation-bookmark-jump').textContent = bookmarks.length ? `${bookmarks.length} 個書籤　⌄` : '選擇書籤　⌄';
    const writingRef=isWriting&&step.type==='source'?writingSourceReference(step):null;
    $('#curation-source').textContent = isWriting?(step.type==='complete'?'STAGE 5 · 完成':writingRef?`${writingRef.page===3?'錄音／DF 3':`DATA FILE 第 ${writingRef.page} 頁`} · ${writingRef.sourceTitle}`:`完整參考範文 · TASK ${step.task} · ${step.type==='overview'?'先完整閱讀':step.type==='model'?'目前導讀位置':step.type==='return'?'返回完整範文':'原文取證'}`):isData ? (step.kind==='podcastReview'?`TASK ${step.task} · 錄音／DATA FILE 第 3 頁 · ${step.quote}`:`${step.routePhase&&step.routePhase!=='final'?`READING LINE ${step.routePhase} · `:''}${step.task?`SENTENCE TASK ${step.task} · `:'CONTEXT / UPDATE · '}DATA FILE 第 ${step.page} 頁 · ${dataSourceById.get(step.sourceId)?.title || '逐句取證'}`) : isPodcast ? (step.kind === 'transcript' ? `MONTHLY ZOOM MEETING · ${formatTime(step.sentence.start)}` : step.kind === 'cue' ? `錄音停頓 ${podcastLesson.cues.indexOf(step.cue) + 1} / ${podcastLesson.cues.length} · ${formatTime(step.cue.endpoint)}` : 'DATA FILE 第 3 頁 · 聆聽筆記') : isCategory ? `DATA FILE 第 ${step.printedPage} 頁 · ${step.sourceStatus === 'missing' ? '原頁未提供' : '來源文件'}` : step.sourceJump ? `來源路線 · Data File 第 ${step.page} 頁` : `DATA FILE 第 ${step.sourcePage} 頁 · ${step.id}`;
    $('#curation-title').textContent = isCategory ? step.shortTitle : step.title;
    const writingUnit=isWriting&&step.unitId?writingUnitById.get(step.unitId):null;
    $('#curation-quote').textContent = isWriting?(writingUnit?.text||writingRef?.phrase||''):isCategory ? step.title : (step.quote || step.phrase || '');
    $('#curation-quote').hidden = isWriting?!writingUnit&&!writingRef:isCategory;
    $('#curation-type').textContent = isWriting?'':isData ? (step.kind==='evidence' ? dataAnalysisById.get(step.analysisId)?.originalType : dataLesson.labels[step.type] || 'Stage 4 流程') : isPodcast ? (step.kind === 'cue' ? `${step.cue.task ? `Task ${step.cue.task}` : 'B1 only'} · cue transaction` : step.kind === 'transcript' ? '完整逐句錄音稿複習' : 'Stage 3 流程') : isCategory ? `資料分類 · ${step.documentType}` : (step.typeLabel || (step.sourceJump ? '來源路線' : '教學提示'));
    $('#curation-type').className = `curation-type curation-type-${isWriting?'writing':isData ? `data-${step.type||5}` : isPodcast ? step.kind : isCategory ? 'categorize' : step.kind}`;
    $('#curation-type').hidden=isWriting;
    const explanation = $('#curation-explanation');
    if(isWriting){
      explanation.replaceChildren();
      if(writingUnit)appendWritingGuide(explanation,writingUnit,step.type==='source'?'source':step.type==='return'?'return':'full');
      else if(step.type==='overview'){const overview=writingOverviewTc[step.task];explanation.append(el('p','curation-process',`${overview.writer} → ${overview.reader}`),el('p','',`${overview.genre} · ${overview.purpose}`));}
      else explanation.append(el('p','curation-process','三篇參考範文已按句型功能和證據界線完成導讀。'));
    } else if (isData) {
      explanation.replaceChildren(el('p','curation-process',step.kind==='evidence'?'先看完整來源脈絡，再只判斷目前這一個分析單位。按下一步後才把合資格內容收入 evidence bank；即使任務顏色改變，也會留在這份來源直到完成。':step.explanation||step.quote));
    } else if (isPodcast) {
      const process = step.kind === 'cue' ? '按「播放到答案停頓」聽完整段落；到來源句末才會暫停、記錄答案和開啟下一步。' : step.kind === 'transcript' ? '這是錄音後的逐句核對，不是另一個音訊停頓。先判斷它是答案、更新、確認、提示還是干擾。' : step.quote;
      explanation.replaceChildren(el('p','curation-process',process));
      if (step.kind === 'cue') explanation.append(el('p','',step.help));
    } else if (isCategory) {
      const localReveal = step.id.startsWith('p2-podcast-');
      explanation.replaceChildren(el('p','curation-process',step.initial),el('p','',localReveal ? (step.possibleRevisedExcluded === true ? '紅筆表示這一欄不供 B2 三篇作文取證；下一步按欄目順序繼續。' : `這一步才在筆記表加 ${categoryChoiceLabel(step.possibleRevisedTasks)}；下一步按欄目順序繼續。`) : 'Stage 1 提示只提供暫定入口；讀到較新的決定後可以修正。'));
      if (step.sourceStatus === 'missing') explanation.append(el('p','curation-caution','來源限制：目前重建頁面沒有 Data File 第 11 頁原頁；只按 Boss letter、目錄和已核對的 2024 分析保留路線。'));
    } else {
      explanation.replaceChildren(...step.explanation.map(text => el('p','',text)));
      if (step.sourceStatus === 'missing') explanation.append(el('p','curation-caution','已確認缺失：Data File 第 11 頁及其原頁影像不在目前來源包內。'));
    }
    const helpText = $('#curation-help-text');
    helpText.replaceChildren(el('strong','',isWriting?'先閱讀完整範文，再看目前標示位置的功能、形式和可遷移句型。':isData ? (step.explanation || '按完整來源與 task contract 作決定。') : isCategory ? step.reason : step.help));
    if (isCategory && step.revision) helpText.append(el('p','curation-revision',`讀後修正：${step.revision}`));
    helpText.hidden = $('#curation-help').getAttribute('aria-expanded') !== 'true';
    $('#curation-step-actions').replaceChildren();
    if (isCategory) renderCategoryActions(step);
    if (isPodcast) renderPodcastActions(step);
    if (isData) renderDataActions(step);
    if (isWriting) renderWritingActions(step);
    $('#curation-bookmark').textContent = bookmarks.includes(step.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed',String(bookmarks.includes(step.id)));
    $('#curation-prev').disabled = !isCategory && !isPodcast && !isData && !isWriting && step.index === 0;
    const categoryFinal = isCategory && step.index === categorySteps.length - 1;
    const podcastFinal = isPodcast && step.kind === 'complete';
    const dataFinal=isData&&step.kind==='complete';
    const writingFinal=isWriting&&step.type==='complete';
    $('#curation-next').disabled = (podcastFinal && state.podcastStageComplete)||(dataFinal&&state.dataStageComplete)||(writingFinal&&state.writingStageComplete);
    $('#curation-next').textContent = isWriting?(writingFinal?(state.writingStageComplete?'Stage 5 已完成 ✓':'完成 Stage 5 ✓'):'下一步 →'):isData ? (dataFinal ? state.dataStageComplete ? 'Stage 4 已完成 ✓' : '完成 Stage 4 ✓' : '下一步 →') : isPodcast ? (podcastFinal ? state.podcastStageComplete ? 'Stage 3 已完成 ✓' : '完成 Stage 3 ✓' : '下一步 →') : isCategory ? (categoryFinal ? '完成 Stage 2 並進入 Stage 3 →' : '下一步 →') : step.final ? (state.stageComplete ? '進入 Stage 2 →' : '完成 Stage 1 並進入 Stage 2 →') : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    dock.classList.toggle('is-complete',isWriting?state.writingStageComplete&&writingFinal:isData ? state.dataStageComplete&&dataFinal : isPodcast ? state.podcastStageComplete && podcastFinal : isCategory ? state.categoryStageComplete && categoryFinal : state.stageComplete && step.final);
    if (focus && isPodcast && step.kind === 'transcript') {
      const rect = step.target?.getBoundingClientRect(),box = transcriptBody.getBoundingClientRect();
      if (rect) transcriptBody.scrollTo({top:transcriptBody.scrollTop + rect.top - box.top - 70,behavior:reducedMotion() ? 'auto' : 'smooth'});
    } else if (focus && isPodcast && step.target === audioBar) spotlight();
    else if (focus) focusSource(step); else spotlight();
    persist();
  }

  function setOpen(value) {
    state.open = value;
    stage.hidden = !value;
    dock.hidden = !value;
    bank.hidden = !value;
    document.body.classList.toggle('curation-active',value);
    launch.setAttribute('aria-pressed',String(value));
    launch.textContent = value ? '✦ 離開 Curation' : '✦ Super Curation';
    if (value) {
      history.scrollRestoration = 'manual';
      render();
    } else {
      history.scrollRestoration = 'auto';
      audio.pause();
      if (state.activeStage === 'podcast') state.podcastPlaybackTime = audio.currentTime || state.podcastPlaybackTime;
      audioBar.hidden = true;
      transcriptWindow.hidden = true;
      writingWorkspace.hidden=true;
      writingSourceCard.hidden=true;
      document.body.classList.remove('curation-podcast-active');
      document.body.classList.remove('curation-writing-active');
      masks.forEach(mask => { mask.hidden = true; });
      routeArrow.setAttribute('hidden','');
      routeCallout.hidden = true;
      $$('.curation-current').forEach(node => node.classList.remove('curation-current'));
      persist('已儲存；可安全返回');
    }
  }

  function go(index) {
    const list = currentSteps();
    const step = list[Math.min(Math.max(index,0),list.length - 1)];
    if (state.activeStage === 'writing'){state.writingCurrentId=step.id;if(step.task){state.writingTask=step.task;state.writingTaskStepIds[step.task]=step.id;}}
    else if (state.activeStage === 'data') state.dataCurrentId = step.id;
    else if (state.activeStage === 'categorize') state.categoryCurrentId = step.id;
    else if (state.activeStage === 'podcast') state.podcastCurrentId = step.id;
    else state.currentStepId = step.id;
    $('#curation-help').setAttribute('aria-expanded','false');
    render();
  }

  function activateStage(stageId) {
    state.spotlightByStage[state.activeStage] = state.spotlight;
    state.activeStage = stageId;
    state.spotlight = state.spotlightByStage[stageId];
  }

  function switchStage(stageId) {
    if (!['instruction','categorize','podcast','data','writing'].includes(stageId)) return;
    audio.pause();
    activateStage(stageId);
    $('#curation-help').setAttribute('aria-expanded','false');
    render();
  }

  function showPicker(mode) {
    const lookup = state.activeStage === 'writing' ? writingById : state.activeStage === 'data' ? dataById : state.activeStage === 'categorize' ? categoryById : state.activeStage === 'podcast' ? podcastById : stepById;
    const bookmarks = currentBookmarks();
    const source = mode === 'bookmark' ? bookmarks.map(id => lookup.get(id)).filter(Boolean) : currentSteps();
    $('#curation-picker-title').textContent = mode === 'bookmark' ? '已儲存的書籤' : `跳至 ${state.activeStage === 'writing'?'Part 5':state.activeStage === 'data' ? 'Part 4' : state.activeStage === 'podcast' ? 'Part 3' : state.activeStage === 'categorize' ? 'Part 2' : 'Part 1'} 步驟`;
    const list = $('#curation-picker-list');
    list.replaceChildren();
    for (const step of source) {
      const button = el('button','curation-picker-option');
      button.type = 'button';
      button.dataset.search = `${step.id} ${step.title} ${step.shortTitle || ''} ${step.quote || step.phrase || ''}`.toLocaleLowerCase();
      button.append(el('strong','',`${step.index + 1}. ${step.title}`),el('span','',step.quote || step.phrase || step.id));
      button.addEventListener('click',() => { picker.close(); go(step.index); });
      list.append(button);
    }
    if (!source.length) list.append(el('p','curation-picker-empty','暫時沒有書籤。'));
    $('#curation-picker-search').value = '';
    picker.showModal();
    $('#curation-picker-search').focus();
  }

  launch.addEventListener('click',() => setOpen(!state.open));
  $('#curation-close').addEventListener('click',() => setOpen(false));
  $('#curation-prev').addEventListener('click',() => {
    const step = current();
    if(state.activeStage==='writing'&&step.index===0){activateStage('data');state.dataCurrentId=dataSteps.at(-1).id;render();return;}
    if (state.activeStage === 'data' && step.index === 0) {
      activateStage('podcast');
      state.podcastCurrentId = podcastSteps.at(-1).id;
      render();
      return;
    }
    if (state.activeStage === 'podcast' && step.index === 0) {
      activateStage('categorize');
      state.categoryCurrentId = categorySteps.at(-1).id;
      render();
      return;
    }
    if (state.activeStage === 'categorize' && step.index === 0) {
      activateStage('instruction');
      state.currentStepId = steps.at(-1).id;
      render();
      return;
    }
    go(step.index - 1);
  });
  $('#curation-next').addEventListener('click',() => {
    const step = current();
    if(state.activeStage==='writing'){
      if(!state.writingCompletedIds.includes(step.id))state.writingCompletedIds.push(step.id);
      if(step.type==='complete'){
        state.writingStageComplete=true;render(false);persist('Stage 5 已完成');return;
      }
      go(step.index+1);return;
    }
    if (state.activeStage === 'data') {
      state.dataBankRevisitEvidenceId=null;state.dataReturnStepId=null;
      if(!state.dataCompletedIds.includes(step.id))state.dataCompletedIds.push(step.id);
      if(step.evidenceId){
        const item=dataEvidenceById.get(step.evidenceId);
        if(item&&!state.dataReachedEvidenceIds.includes(item.id))state.dataReachedEvidenceIds.push(item.id);
        if(item?.addToBank&&!state.dataEvidenceBankIds.includes(item.id))state.dataEvidenceBankIds.push(item.id);
      }
      if(step.kind==='sourceIntroduction'){
        const source=dataSourceById.get(step.sourceId),original=source.provisional||source.tasks;
        state.dataSourceStamps[step.sourceId]={originalTasks:[...original],revisedTasks:null,status:'provisional',stepId:step.id};
      }
      if(step.classificationRevision){
        const selection=state.categorySelections[step.classificationRevision.categoryId];
        state.dataClassificationRevisions[step.classificationRevision.categoryId]={originalTasks:[...(selection?.originalTasks||step.classificationRevision.from)],revisedTasks:[...step.classificationRevision.to],causeStepId:step.id,updated:Date.now()};
        state.dataSourceStamps[step.sourceId]={...(state.dataSourceStamps[step.sourceId]||{}),revisedTasks:[...step.classificationRevision.to],status:'revised',stepId:step.id};
      }
      if(step.kind==='routeVisit')state.dataDetourState={originStepId:step.routeFrom,visitStepId:step.id,returnStepId:dataSteps[step.index+1]?.id||null};
      if(step.kind==='routeReturn')state.dataDetourState=null;
      if(step.kind==='complete'){
        state.dataCompletedIds=dataSteps.map(item=>item.id);state.dataStageComplete=true;audio.pause();activateStage('writing');render(false,true);return;
      }
      go(step.index+1);return;
    }
    if (state.activeStage === 'podcast') {
      if (!state.podcastCompletedIds.includes(step.id)) state.podcastCompletedIds.push(step.id);
      if (step.kind === 'verification') state.podcastReviewComplete = true;
      if (step.kind === 'complete') {
        state.podcastCompletedIds = podcastSteps.map(item => item.id);
        state.podcastReviewComplete = true;
        state.podcastStageComplete = true;
        audio.pause();
        render(false,true);
        return;
      }
      go(step.index + 1);
      return;
    }
    if (state.activeStage === 'categorize') {
      const selection = ensureCategorySelection(step);
      if (!Array.isArray(selection.originalTasks)) {
        selection.originalTasks = [...selection.currentTasks];
        selection.originalExcluded = selection.currentExcluded;
      }
      if (!state.categoryCompletedIds.includes(step.id)) state.categoryCompletedIds.push(step.id);
      if (step.index === categorySteps.length - 1) {
        state.categoryStageComplete = true;
        activateStage('podcast');
        render();
        return;
      }
      go(step.index + 1);
      return;
    }
    if (!state.completedIds.includes(step.id)) state.completedIds.push(step.id);
    if (step.final) {
      state.stageComplete = true;
      activateStage('categorize');
      render();
      return;
    }
    go(step.index + 1);
  });
  $('#curation-bookmark').addEventListener('click',() => {
    const id = current().id;
    if (state.activeStage === 'writing') state.writingBookmarks = state.writingBookmarks.includes(id) ? state.writingBookmarks.filter(item => item !== id) : [...state.writingBookmarks,id];
    else if (state.activeStage === 'data') state.dataBookmarks = state.dataBookmarks.includes(id) ? state.dataBookmarks.filter(item => item !== id) : [...state.dataBookmarks,id];
    else if (state.activeStage === 'categorize') state.categoryBookmarks = state.categoryBookmarks.includes(id) ? state.categoryBookmarks.filter(item => item !== id) : [...state.categoryBookmarks,id];
    else if (state.activeStage === 'podcast') state.podcastBookmarks = state.podcastBookmarks.includes(id) ? state.podcastBookmarks.filter(item => item !== id) : [...state.podcastBookmarks,id];
    else state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks,id];
    render(false);
  });
  $('#curation-help').addEventListener('click',event => {
    const expanded = event.currentTarget.getAttribute('aria-expanded') !== 'true';
    event.currentTarget.setAttribute('aria-expanded',String(expanded));
    $('#curation-help-text').hidden = !expanded;
  });
  $('#curation-spotlight').addEventListener('change',event => {
    state.spotlight = event.target.checked;
    state.spotlightByStage[state.activeStage] = state.spotlight;
    spotlight();
    persist();
  });
  $('#curation-step-jump').addEventListener('click',() => showPicker('step'));
  $('#curation-bookmark-jump').addEventListener('click',() => showPicker('bookmark'));
  $('#curation-picker-close').addEventListener('click',() => picker.close());
  $('#curation-picker-search').addEventListener('input',event => {
    const query = event.target.value.trim().toLocaleLowerCase();
    for (const option of $$('.curation-picker-option',picker)) option.hidden = !option.dataset.search.includes(query);
  });
  picker.addEventListener('click',event => { if (event.target === picker) picker.close(); });
  $('[data-stage-id="instruction"]',stage).addEventListener('click',() => switchStage('instruction'));
  $('[data-stage-id="categorize"]',stage).addEventListener('click',() => switchStage('categorize'));
  $('[data-stage-id="podcast"]',stage).addEventListener('click',() => switchStage('podcast'));
  $('[data-stage-id="data"]',stage).addEventListener('click',() => switchStage('data'));
  $('[data-stage-id="writing"]',stage).addEventListener('click',() => switchStage('writing'));
  bank.addEventListener('click',event=>{
    const filter=event.target.closest('[data-evidence-filter]');
    if(filter){if(state.activeStage==='writing'||state.writingSourceOrigin)state.writingEvidenceFilter=filter.dataset.evidenceFilter;else state.dataEvidenceFilter=filter.dataset.evidenceFilter;renderDataEvidenceBank();persist('證據庫篩選已儲存');return;}
    const revisit=event.target.closest('[data-revisit-evidence]');
    if(revisit&&(state.activeStage==='writing'||state.writingSourceOrigin)){
      const id=revisit.dataset.revisitEvidence,task=writingEvidenceRecord(id)?.task||state.writingTask;
      state.writingSourceOrigin={returnStepId:state.writingSourceOrigin?.returnStepId||state.writingCurrentId,originStepId:id,task,unitId:state.writingModelPosition[task],scrollY:state.writingSourceOrigin?.scrollY??scrollY};state.dataBankRevisitEvidenceId=id;
      if(id.startsWith('cue-')){const cueStep=podcastById.get(id);if(!cueStep)return;activateStage('podcast');state.podcastCurrentId=cueStep.id;render();return;}
      const origin=dataStepForEvidence.get(id);if(!origin)return;activateStage('data');state.dataCurrentId=origin.id;render();return;
    }
    if(revisit&&state.activeStage==='data'){
      const origin=dataStepForEvidence.get(revisit.dataset.revisitEvidence);if(!origin)return;
      state.dataReturnStepId=state.dataCurrentId;state.dataBankRevisitEvidenceId=revisit.dataset.revisitEvidence;state.dataCurrentId=origin.id;render();return;
    }
    if(event.target.closest('#curation-data-return')&&state.writingSourceOrigin){const origin=state.writingSourceOrigin;state.writingSourceOrigin=null;state.dataBankRevisitEvidenceId=null;activateStage('writing');state.writingCurrentId=origin.returnStepId;render();requestAnimationFrame(()=>scrollTo({top:origin.scrollY||0,behavior:'auto'}));return;}
    if(event.target.closest('#curation-data-return')&&state.dataReturnStepId){state.dataCurrentId=state.dataReturnStepId;state.dataReturnStepId=null;state.dataBankRevisitEvidenceId=null;render();}
  });
  $('#curation-reset').addEventListener('click',() => {
    if (!confirm('重設 2024 B2 Part 1–5 的導覽進度、分類、錄音、證據、書籤和顯示設定？')) return;
    audio.pause();
    audio.currentTime = 0;
    state = blankState();
    state.open = true;
    render();
  });

  writingWorkspace.addEventListener('click',event=>{
    const taskButton=event.target.closest('[data-writing-task]');
    if(taskButton){const task=taskButton.dataset.writingTask,target=writingById.get(state.writingTaskStepIds[task])||writingById.get(writingFirstStepIdByTask[task]);if(target){state.writingCurrentId=target.id;state.writingTask=task;render();}return;}
  });
  $('#curation-writing-source-return').addEventListener('click',()=>{const origin=state.writingSourceOrigin;if(!origin)return;state.writingCurrentId=origin.returnStepId;state.writingSourceOrigin=null;render();requestAnimationFrame(()=>scrollTo({top:origin.scrollY||0,behavior:'auto'}));});

  $('[data-audio-play]',audioBar).addEventListener('click',() => {
    if (audio.paused) audio.play().then(monitorAudioBoundary).catch(() => { $('[data-audio-status]',audioBar).textContent = '錄音未能播放，請重新整理後再試。'; });
    else audio.pause();
  });
  $('[data-audio-speed]',audioBar).addEventListener('change',event => {
    state.podcastSpeed = Number(event.target.value) || 1;
    audio.playbackRate = state.podcastSpeed;
    persist('播放速度已儲存');
  });
  $('[data-audio-pins]',audioBar).addEventListener('click',() => { state.podcastPinsVisible = !state.podcastPinsVisible; syncAudioBar(); persist(); });
  $('[data-audio-seek]',audioBar).addEventListener('input',event => {
    audio.pause();
    const nextTime = Number(event.target.value) || 0;
    audio.currentTime = nextTime;
    projectPodcastAt(nextTime);
    const cue = cueAt(nextTime);
    state.podcastCurrentId = `cue-${cue.id}`;
    syncGeneratedNotes();
    syncPodcastFieldStamps();
    syncTranscriptMarks();
    syncAudioBar();
    render(false,true);
  });
  pins.addEventListener('click',event => {
    const pin = event.target.closest('.curation-player-pin');
    if (!pin) return;
    const cue = podcastLesson.cues.find(item => item.id === pin.dataset.cueId);
    if (!cue) return;
    state.podcastCurrentId = `cue-${cue.id}`;
    render(false,true);
    playCue(cue,true);
  });
  audio.addEventListener('loadedmetadata',() => {
    audio.currentTime = Math.min(state.podcastPlaybackTime || 0,Math.max(0,audio.duration - .05));
    audio.playbackRate = state.podcastSpeed;
    syncAudioBar();
  },{once:true});
  audio.addEventListener('play',monitorAudioBoundary);
  audio.addEventListener('pause',() => {
    cancelAnimationFrame(audioBoundaryFrame);
    if (state.activeStage === 'podcast') state.podcastPlaybackTime = audio.currentTime || 0;
    syncAudioBar();
    persist();
  });
  audio.addEventListener('timeupdate',() => {
    if (state.activeStage !== 'podcast') {
      syncAudioBar();
      syncTranscriptMarks();
      return;
    }
    state.podcastPlaybackTime = audio.currentTime || 0;
    const crossed = podcastLesson.cues.find(cue => !state.podcastHeard.includes(cue.id) && audio.currentTime >= cue.endpoint - .055);
    if (!audio.paused && state.activeStage === 'podcast' && crossed) {
      commitCue(crossed);
      return;
    }
    syncAudioBar();
    syncTranscriptMarks();
    focusTranscriptAt(audio.currentTime);
  });
  audio.addEventListener('ended',() => {
    const crossed = podcastLesson.cues.find(cue => !state.podcastHeard.includes(cue.id) && audio.currentTime >= cue.endpoint - .12);
    if (state.activeStage === 'podcast' && crossed) commitCue(crossed);
  });
  audio.addEventListener('error',() => { $('[data-audio-status]',audioBar).textContent = '錄音載入失敗；請確認本機伺服器仍在運作。'; });
  $('[data-transcript-translation]',transcriptWindow).addEventListener('click',() => {
    state.podcastTranscriptTranslation = !state.podcastTranscriptTranslation;
    syncAudioBar();
    persist('錄音稿語言顯示已儲存');
  });
  $('[data-transcript-follow]',transcriptWindow).addEventListener('click',() => { state.podcastTranscriptFollow = !state.podcastTranscriptFollow; syncAudioBar(); if (state.podcastTranscriptFollow) focusTranscriptAt(audio.currentTime); persist(); });
  for (const name of ['wheel','touchstart']) transcriptBody.addEventListener(name,() => {
    if (programmaticTranscriptScroll) return;
    state.podcastTranscriptFollow = false;
    syncAudioBar();
    persist();
  },{passive:true});

  function installTranscriptDrag() {
    const head = $('.curation-transcript-head',transcriptWindow);
    const resize = $('.curation-transcript-resize',transcriptWindow);
    const begin = (event,mode) => {
      if (event.target.closest('button')) return;
      event.preventDefault();
      const rect = transcriptWindow.getBoundingClientRect();
      const start = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height};
      const move = moveEvent => {
        if (mode === 'move') {
          transcriptWindow.style.left = `${Math.max(8,Math.min(innerWidth - rect.width - 8,start.left + moveEvent.clientX - start.x))}px`;
          transcriptWindow.style.top = `${Math.max(165,Math.min(innerHeight - 120,start.top + moveEvent.clientY - start.y))}px`;
          transcriptWindow.style.right = 'auto';
        } else {
          transcriptWindow.style.width = `${Math.max(320,Math.min(innerWidth - start.left - 8,start.width + moveEvent.clientX - start.x))}px`;
          transcriptWindow.style.height = `${Math.max(210,Math.min(innerHeight - start.top - 8,start.height + moveEvent.clientY - start.y))}px`;
        }
      };
      const end = () => { removeEventListener('pointermove',move); removeEventListener('pointerup',end); };
      addEventListener('pointermove',move);
      addEventListener('pointerup',end,{once:true});
    };
    head.addEventListener('pointerdown',event => begin(event,'move'));
    resize.addEventListener('pointerdown',event => begin(event,'resize'));
  }
  installTranscriptDrag();

  document.addEventListener('click',event => {
    const mark = event.target.closest?.('.curation-mark');
    if (!state.open || !mark) return;
    const step = stepById.get(mark.dataset.stepId);
    if (step) { event.preventDefault(); go(step.index); }
  },true);
  document.addEventListener('keydown',event => {
    if (!state.open || ['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName)) return;
    if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); $('#curation-prev').click(); }
    if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); $('#curation-next').click(); }
    if (event.key === 'Escape' && !picker.open) setOpen(false);
  });
  window.addEventListener('scroll',spotlight,{passive:true});
  window.addEventListener('resize',spotlight);
  window.addEventListener('pageshow',() => { if (state.open) render(false); });

  window.__EDMUND_2024_B2_CURATION_AUDIT__ = {
    stage4StepCount:dataSteps.length,
    stage4EvidenceCount:dataLesson.evidence.length,
    stage4TaskOrder:()=>dataSteps.filter(step=>step.kind==='evidence').map(step=>({id:step.id,routePhase:step.routePhase,task:step.task,groupTask:step.groupTask,sourceId:step.sourceId,semantic:step.semantic})),
    stage4TargetResolutions:()=>Object.fromEntries(dataSteps.reduce((map,step)=>map.set(step.targetResolution||'context',(map.get(step.targetResolution||'context')||0)+1),new Map())),
    stage4TargetResolutionDetails:()=>dataSteps.map(step=>({id:step.id,kind:step.kind,phrase:step.phrase,resolution:step.targetResolution||'context',selector:step.selector})),
    stage4State:()=>structuredClone({currentId:state.dataCurrentId,completedIds:state.dataCompletedIds,evidenceBankIds:state.dataEvidenceBankIds,classificationRevisions:state.dataClassificationRevisions,stageComplete:state.dataStageComplete}),
    stage5StepCount:writingSteps.length,
    stage5ModelUnitCount:writingUnitById.size,
    stage5LedgerCounts:()=>Object.fromEntries(Object.entries(writingLesson.tasks).map(([task,spec])=>[task,spec.ledger.length])),
    stage5SourceReferences:()=>writingSteps.filter(step=>step.type==='source').map(step=>({stepId:step.id,task:step.task,unitId:step.unitId,...writingSourceReference(step)})),
    stage5SourceTargetAudit:()=>writingSteps.filter(step=>step.type==='source').map(step=>{const reference=writingSourceReference(step),target=writingSourceTarget(reference);return {stepId:step.id,task:step.task,unitId:step.unitId,kind:reference?.kind,evidenceId:reference?.evidenceId,selector:reference?.selector,resolved:Boolean(target),targetTag:target?.tagName||null,targetText:target?.textContent?.trim().slice(0,160)||null};}),
    stage5State:()=>structuredClone({currentId:state.writingCurrentId,task:state.writingTask,completedIds:state.writingCompletedIds,visitedIds:state.writingVisitedIds,plans:state.writingPlans,drafts:state.writingDrafts,checklist:state.writingChecklist,modelReveal:state.writingModelReveal,reachedModelUnits:state.writingReachedModelUnits,modelPosition:state.writingModelPosition,sourceOrigin:state.writingSourceOrigin,evidenceFilter:state.writingEvidenceFilter,transferredAt:state.writingTransferredAt,stageComplete:state.writingStageComplete})
  };

  if (new URLSearchParams(location.search).get('curation') === '1') state.open = true;
  setOpen(state.open);
})();
