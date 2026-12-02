(() => {
  'use strict';

  const lesson = window.EDMUND_2017_B2_SUPER_CURATION_PART1;
  const categorization = window.EDMUND_2017_B2_SUPER_CURATION_PART2;
  const podcast = window.EDMUND_2017_B2_SUPER_CURATION_PART3;
  const dataFile = window.EDMUND_2017_B2_SUPER_CURATION_STAGE4;
  const toolbar = document.querySelector('.toolbar');
  if (!lesson || !categorization || !podcast || !dataFile || !toolbar || !document.querySelector('#p1-letter-task-a')) return;

  const STORAGE = 'edmund-paper3-2017-b2-curation';
  const STORAGE_SCHEMA = 6;
  const steps = lesson.steps.map((step,index) => ({...step,index,total:lesson.steps.length}));
  const categories = categorization.steps.map((step,index) => ({...step,index,total:categorization.steps.length}));
  const stepById = new Map(steps.map(step => [step.id,step]));
  const categoryById = new Map(categories.map(step => [step.id,step]));
  const cueById = new Map(podcast.podcastCues.map(cue => [cue.id,cue]));
  const transcriptById = new Map(podcast.transcriptSegments.map(segment => [segment.id,segment]));
  const podcastSteps = podcast.steps.map((step,index) => ({
    ...step,index,total:podcast.steps.length,
    cue:step.cueId ? cueById.get(step.cueId) : null,
    segment:step.transcriptTarget ? transcriptById.get(step.transcriptTarget) : null,
    target:null
  }));
  const podcastStepById = new Map(podcastSteps.map(step => [step.id,step]));
  const dataSteps = dataFile.steps;
  const dataStepById = dataFile.stepById;
  const stage1NoiseAuthority = new Map([
    ['p1-greeting-not-content','2017-fact-206-hi-gehry'],
    ['p1-thanks-not-content','2017-fact-212-thank-you-for-all-your-hard-work'],
    ['p1-signoff-not-content','2017-fact-213-regards-norman']
  ]);
  const stage1NoiseAuthorityIds = new Set(stage1NoiseAuthority.values());
  const dataNoiseTargets = dataFile.dataNoiseResolutions
    .filter(item => !stage1NoiseAuthorityIds.has(item.record.id))
    .map(item => ({
      id:`type6-${item.record.id}`,kind:'noise',type6RecordId:item.record.id,record:item.record,
      range:item.range,ranges:item.ranges || (item.range ? [item.range] : []),target:item.target,
      activeIndex:item.record.originStage4StepId && dataStepById.has(item.record.originStage4StepId) ? dataStepById.get(item.record.originStage4StepId).index : -1,
      visualTargets:[],inlineTargets:[]
    }));
  const $ = (selector,root=document) => root.querySelector(selector);
  const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];
  const el = (tag,className='',text='') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  // The 2025 Stage 4 reference keeps source colour behind the text by wrapping
  // the exact phrase in an inline <mark>. Build one non-overlapping set of
  // text-node segments so overlapping authority ranges never create invalid
  // nested marks or document-position overlays.
  function installDataInlineMarks() {
    const intervalsByNode = new Map();
    const markSteps = [...dataSteps,...dataNoiseTargets];
    for (const step of markSteps) {
      step.inlineTargets = [];
      for (const sourceRange of step.ranges?.length ? step.ranges : step.range ? [step.range] : []) {
        if (!sourceRange || sourceRange.collapsed) continue;
        const ancestor = sourceRange.commonAncestorContainer;
        const nodes = ancestor.nodeType === Node.TEXT_NODE ? [ancestor] : [];
        if (ancestor.nodeType !== Node.TEXT_NODE) {
          const walker = document.createTreeWalker(ancestor,NodeFilter.SHOW_TEXT);
          let node;
          while ((node = walker.nextNode())) nodes.push(node);
        }
        for (const node of nodes) {
          if (!node.nodeValue || !sourceRange.intersectsNode(node)) continue;
          const start = node === sourceRange.startContainer ? sourceRange.startOffset : 0;
          const end = node === sourceRange.endContainer ? sourceRange.endOffset : node.nodeValue.length;
          if (start >= end) continue;
          if (!intervalsByNode.has(node)) intervalsByNode.set(node,[]);
          intervalsByNode.get(node).push({start,end,step});
        }
      }
    }

    for (const [node,intervals] of intervalsByNode) {
      const boundaries = [...new Set(intervals.flatMap(item => [item.start,item.end]))].sort((a,b) => a-b);
      for (let index=boundaries.length - 2; index>=0; index -= 1) {
        const start = boundaries[index], end = boundaries[index + 1];
        const members = [...new Set(intervals.filter(item => item.start <= start && item.end >= end).map(item => item.step))];
        if (!members.length || start >= end) continue;
        const segment = node.splitText(start);
        if (segment.length > end - start) segment.splitText(end - start);
        const primary = members[0];
        const displayKind = members.some(step => step.kind === 'noise') ? 'noise' : primary.kind;
        const mark = el('mark',`curation-data-inline curation-data-${displayKind}`);
        mark.dataset.curationStepIds = members.map(step => step.id).join(' ');
        const type6RecordIds = [...new Set(members.flatMap(step => step.type6RecordId ? [step.type6RecordId] : (step.records || []).filter(record => record.type === 6).map(record => record.id)))];
        if (type6RecordIds.length) {
          mark.classList.add('curation-type6-authority');
          mark.dataset.type6RecordIds = type6RecordIds.join(' ');
        }
        segment.parentNode.insertBefore(mark,segment);
        mark.append(segment);
        for (const step of members) step.inlineTargets.push(mark);
      }
    }

    for (const step of dataSteps) {
      step.inlineTargets.sort((a,b) => a === b ? 0 : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      const normalizeText = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
      const inlineText = step.inlineTargets.map(mark => mark.textContent).join(' ');
      step.focusTarget = step.target?.nodeType === Node.ELEMENT_NODE && normalizeText(step.target.textContent) === normalizeText(inlineText) ? step.target : null;
      // The original Ranges have served their resolver/audit purpose. All live
      // rendering and focus geometry now comes from inline text-native marks.
      if (step.inlineTargets.length) { step.range = null; step.ranges = []; }
    }
    for (const step of dataNoiseTargets) {
      step.inlineTargets.sort((a,b) => a === b ? 0 : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      if (step.inlineTargets.length || !step.target) continue;
      const targets = step.target.matches?.('tr') ? [...step.target.querySelectorAll('th,td')] : [step.target];
      for (const target of targets) {
        let visual = target;
        if (target.matches?.('img')) {
          const wrapper = el('span','curation-type6-visual-target');
          target.parentNode.insertBefore(wrapper,target);
          wrapper.append(target);
          visual = wrapper;
        } else target.classList.add('curation-type6-visual-target');
        visual.dataset.type6RecordIds = [visual.dataset.type6RecordIds,step.type6RecordId].filter(Boolean).join(' ');
        step.visualTargets.push(visual);
      }
    }
  }
  installDataInlineMarks();

  const blankState = () => ({
    sequenceVersion:lesson.version,
    categorySequenceVersion:categorization.version,
    podcastSequenceVersion:podcast.version,
    dataSequenceVersion:dataFile.version,
    currentStage:'instruction',
    currentStepId:steps[0].id,
    categoryStepId:categories[0].id,
    podcastStepId:podcastSteps[0].id,
    dataStepId:dataSteps[0].id,
    completedIds:[],
    categoryCompletedIds:[],
    podcastCompletedIds:[],
    dataCompletedIds:[],
    dataVisitedIds:[],
    heardCueIds:[],
    generatedNotes:Object.fromEntries(podcast.listeningFields.map(field => [field.id,[]])),
    learnerNotes:Object.fromEntries(podcast.listeningFields.map(field => [field.id,''])),
    audioCurrentTime:podcast.programmeStart,
    playbackRate:1,
    showCuePins:true,
    transcriptTranslation:false,
    categorySelections:Object.fromEntries(categories.filter(step => !step.final).map(step => [step.id,{
      originalTasks:[...step.initialTasks],
      currentTasks:[...step.initialTasks],
      uncertain:step.uncertain === true,
      updated:null
    }])),
    bookmarks:[],
    spotlight:true,
    stageComplete:false,
    stage2Complete:false,
    stage3Complete:false,
    stage4Complete:false,
    stage4PrerequisitesRecovered:false,
    dataClassificationRevisions:Object.fromEntries(dataFile.authority.sources.map(source => [source.id,{
      originalTasks:[...source.provisionalTasks],revisedTasks:[...source.revisedTasks]
    }])),
    open:false,
    updated:Date.now()
  });

  const stage4StructuralMigration = new Map([
    ['2017-route-concept-email-to-staff-comments-visit','2017-review-stage3-task-a-mall'],
    ['2017-route-concept-email-to-staff-comments-return','2017-review-stage3-task-b-island'],
    ['2017-route-ripple-to-engineering-visit','2017-route-alison-to-ripple-claim-visit'],
    ['2017-route-ripple-to-engineering-return','2017-route-alison-to-ripple-claim-return'],
    ['2017-route-minutes-to-mariana-profile-visit','2017-route-profile-to-minutes-decision-visit'],
    ['2017-route-minutes-to-mariana-profile-return','2017-route-profile-to-minutes-decision-return']
  ]);
  const migrateStage4Id = id => stage4StructuralMigration.get(id) || id;

  function sanitize(raw) {
    const state = blankState();
    if (!raw || typeof raw !== 'object') return state;
    state.completedIds = [...new Set((Array.isArray(raw.completedIds) ? raw.completedIds : []).filter(id => stepById.has(id)))];
    state.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => stepById.has(id) || categoryById.has(id) || podcastStepById.has(id) || dataStepById.has(id)))];
    if (stepById.has(raw.currentStepId)) state.currentStepId = raw.currentStepId;
    else if (state.completedIds.length) {
      const last = Math.max(...state.completedIds.map(id => stepById.get(id).index));
      state.currentStepId = steps[Math.min(last + 1,steps.length - 1)].id;
    }
    state.spotlight = raw.spotlight !== false;
    state.stageComplete = raw.stageComplete === true && state.completedIds.includes(steps.at(-1).id);
    state.currentStage = ['instruction','categorize','podcast','data'].includes(raw.currentStage) ? raw.currentStage : (state.stageComplete && !raw.currentStage ? 'categorize' : 'instruction');
    if (categoryById.has(raw.categoryStepId)) state.categoryStepId = raw.categoryStepId;
    state.categoryCompletedIds = [...new Set((Array.isArray(raw.categoryCompletedIds) ? raw.categoryCompletedIds : []).filter(id => categoryById.has(id)))];
    const savedSelections = raw.categorySelections && typeof raw.categorySelections === 'object' ? raw.categorySelections : {};
    for (const step of categories.filter(item => !item.final)) {
      const saved = savedSelections[step.id];
      if (!saved || typeof saved !== 'object') continue;
      state.categorySelections[step.id] = {
        originalTasks:[...step.initialTasks],
        currentTasks:[...new Set((Array.isArray(saved.currentTasks) ? saved.currentTasks : []).filter(task => 'ABC'.includes(task)))],
        uncertain:saved.uncertain === true,
        updated:Number.isFinite(saved.updated) ? saved.updated : null
      };
      if (state.categorySelections[step.id].currentTasks.length) state.categorySelections[step.id].uncertain = false;
    }
    state.stage2Complete = raw.stage2Complete === true && state.categoryCompletedIds.includes(categories.at(-1).id);
    if (podcastStepById.has(raw.podcastStepId)) state.podcastStepId = raw.podcastStepId;
    state.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => podcastStepById.has(id)))];
    state.heardCueIds = [...new Set((Array.isArray(raw.heardCueIds) ? raw.heardCueIds : []).filter(id => cueById.has(id)))];
    for (const field of podcast.listeningFields) {
      const generated = raw.generatedNotes?.[field.id];
      const learner = raw.learnerNotes?.[field.id];
      state.generatedNotes[field.id] = [...new Set((Array.isArray(generated) ? generated : []).filter(note => typeof note === 'string' && podcast.podcastCues.some(cue => cue.field === field.id && cue.note === note)))];
      state.learnerNotes[field.id] = typeof learner === 'string' ? learner : '';
    }
    state.audioCurrentTime = Number.isFinite(raw.audioCurrentTime) ? Math.min(podcast.programmeEnd,Math.max(podcast.programmeStart,raw.audioCurrentTime)) : podcast.programmeStart;
    state.playbackRate = [0.75,1,1.25,1.5,1.75,2].includes(Number(raw.playbackRate)) ? Number(raw.playbackRate) : 1;
    state.showCuePins = raw.showCuePins !== false;
    state.transcriptTranslation = podcast.chineseTranscriptAvailable && raw.transcriptTranslation === true;
    state.stage3Complete = raw.stage3Complete === true && podcastSteps.every(step => state.podcastCompletedIds.includes(step.id));
    const migratedDataStepId = migrateStage4Id(raw.dataStepId);
    if (dataStepById.has(migratedDataStepId)) state.dataStepId = migratedDataStepId;
    state.dataCompletedIds = [...new Set((Array.isArray(raw.dataCompletedIds) ? raw.dataCompletedIds : []).map(migrateStage4Id).filter(id => dataStepById.has(id)))];
    state.dataVisitedIds = [...new Set((Array.isArray(raw.dataVisitedIds) ? raw.dataVisitedIds : []).map(migrateStage4Id).filter(id => dataStepById.has(id)))];
    state.stage4Complete = raw.stage4Complete === true && dataSteps.every(step => state.dataCompletedIds.includes(step.id));
    state.stage4PrerequisitesRecovered = raw.stage4PrerequisitesRecovered === true;
    // Builds before schema 5 could retain Stage 4 while dropping the three
    // prerequisite arrays. A started Stage 4 is proof that the learner had
    // already crossed those cumulative chapters in that legacy workflow. Do a
    // one-time reconstruction so the Stage 4 view can project the earlier
    // marks, classifications and generated listening notes again.
    const stage4Started = state.dataCompletedIds.length > 0 || state.dataVisitedIds.length > 0 || state.dataStepId !== dataSteps[0].id;
    const prerequisitesMissing = state.completedIds.length === 0 && state.categoryCompletedIds.length === 0 && state.podcastCompletedIds.length === 0 && state.heardCueIds.length === 0;
    if (stage4Started && prerequisitesMissing && !state.stage4PrerequisitesRecovered) {
      state.completedIds = steps.map(step => step.id);
      state.currentStepId = steps.at(-1).id;
      state.stageComplete = true;
      state.categoryCompletedIds = categories.map(step => step.id);
      state.categoryStepId = categories.at(-1).id;
      state.stage2Complete = true;
      state.podcastCompletedIds = podcastSteps.map(step => step.id);
      state.podcastStepId = podcastSteps.at(-1).id;
      state.heardCueIds = podcast.podcastCues.map(cue => cue.id);
      for (const field of podcast.listeningFields) {
        state.generatedNotes[field.id] = podcast.podcastCues
          .filter(cue => cue.field === field.id && cue.note)
          .map(cue => cue.note);
      }
      state.audioCurrentTime = podcast.programmeEnd;
      state.stage3Complete = true;
      state.stage4PrerequisitesRecovered = true;
    }
    state.open = raw.open === true;
    state.sequenceVersion = lesson.version;
    state.categorySequenceVersion = categorization.version;
    state.podcastSequenceVersion = podcast.version;
    state.dataSequenceVersion = dataFile.version;
    return state;
  }

  let state = blankState();
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE) || '{}');
    if ([1,2,3,4,5,STORAGE_SCHEMA].includes(stored.schema)) state = sanitize(stored.state);
  } catch {}

  function writingStageStatus() {
    try {
      const saved = JSON.parse(localStorage.getItem('edmund-paper3-2017-b2-writing-v1') || 'null');
      const completed = Array.isArray(saved?.state?.completedIds) ? saved.state.completedIds : [];
      if (completed.includes('2017-writing-stage-complete')) return '完成';
      return `${completed.length}/${window.EDMUND_2017_B2_STAGE5?.steps?.length || 40}`;
    } catch {}
    return `0/${window.EDMUND_2017_B2_STAGE5?.steps?.length || 40}`;
  }

  function persist(status='進度已自動儲存在此瀏覽器') {
    state.updated = Date.now();
    try {
      localStorage.setItem(STORAGE,JSON.stringify({schema:STORAGE_SCHEMA,state}));
      if ($('#curation-save-status')) $('#curation-save-status').textContent = status;
    } catch {
      if ($('#curation-save-status')) $('#curation-save-status').textContent = '未能儲存；本次仍可繼續使用。';
    }
  }

  function completeStagesOneToFourForWriting() {
    state.completedIds = steps.map(step => step.id);
    state.currentStepId = steps.at(-1).id;
    state.stageComplete = true;
    state.categoryCompletedIds = categories.map(step => step.id);
    state.categoryStepId = categories.at(-1).id;
    state.stage2Complete = true;
    state.podcastCompletedIds = podcastSteps.map(step => step.id);
    state.podcastStepId = podcastSteps.at(-1).id;
    state.heardCueIds = podcast.podcastCues.map(cue => cue.id);
    for (const field of podcast.listeningFields) {
      state.generatedNotes[field.id] = podcast.podcastCues
        .filter(cue => cue.field === field.id && cue.note)
        .map(cue => cue.note);
    }
    state.audioCurrentTime = podcast.programmeEnd;
    state.stage3Complete = true;
    state.dataCompletedIds = dataSteps.map(step => step.id);
    state.dataVisitedIds = dataSteps.map(step => step.id);
    state.dataStepId = dataSteps.at(-1).id;
    state.stage4Complete = true;
    state.stage4PrerequisitesRecovered = true;
    persist('Stages 1–4 已標記完成；Stage 5 已開啟。');
  }

  document.addEventListener('edmund:2017-b2-stage5-open',completeStagesOneToFourForWriting);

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
  for (const [stepId,recordId] of stage1NoiseAuthority) {
    const step = stepById.get(stepId);
    if (!step?.target) continue;
    step.target.classList.add('curation-type6-authority');
    step.target.dataset.type6RecordIds = recordId;
  }
  for (const step of categories) {
    step.target = $(step.selector);
    if (!step.target) throw new Error(`Missing Part 2 target for ${step.id}: ${step.selector}`);
  }

  const fieldById = new Map();
  for (const field of podcast.listeningFields) {
    const textarea = document.getElementById(field.textareaId);
    const heading = document.getElementById(field.headingId);
    if (!textarea || !heading) throw new Error(`Missing authentic Stage 3 note field: ${field.id}`);
    fieldById.set(field.id,textarea);
    textarea.classList.add('curation-listening-field');
    textarea.dataset.listeningField = field.id;
    heading.classList.add('curation-listening-heading');
    heading.classList.toggle('is-listening-only',!field.task);
    if (!heading.querySelector('.curation-note-classification')) {
      const badge = el('span',`curation-note-classification ${field.task ? `task-${field.task}` : 'is-listening-only'}`,field.task ? `Task ${field.task}` : '只作聆聽筆記');
      badge.setAttribute('aria-label',field.task ? `支援 Task ${field.task}` : '只作聆聽筆記，不直接支援 Tasks A、B、C');
      heading.append(badge);
    }
    if (!state.learnerNotes[field.id] && textarea.value.trim()) state.learnerNotes[field.id] = textarea.value;
    const evidence = el('details','curation-notes-evidence');
    evidence.dataset.notesEvidence = field.id;
    const summary = el('summary','',`顯示「${field.title}」錄音證據`);
    const evidenceBody = el('div','curation-notes-evidence-body');
    const fieldCues = podcast.podcastCues.filter(cue => cue.field === field.id);
    evidenceBody.append(...fieldCues.map(cue => {
      const item = el('button','curation-evidence-cue');
      item.type = 'button';
      item.dataset.replayCue = cue.id;
      item.append(el('strong','',`${cue.number}. ${cue.note}`),el('span','',cue.quote));
      return item;
    }));
    evidence.append(summary,evidenceBody);
    textarea.insertAdjacentElement('afterend',evidence);
  }
  for (const step of dataSteps.filter(item => item.kind === 'podcast-reading')) {
    step.target = document.querySelector(step.selector);
    if (!step.target) throw new Error(`Missing Stage 4 podcast-reading target for ${step.id}: ${step.selector}`);
  }

  const fmtTime = seconds => {
    const safe = Math.max(0,Math.min(podcast.programmeDuration,seconds - podcast.programmeStart));
    return `${Math.floor(safe / 60)}:${String(Math.floor(safe % 60)).padStart(2,'0')}`;
  };

  const player = el('section','curation-player');
  player.id = 'curation-player';
  player.hidden = true;
  player.setAttribute('aria-label','2017 Part B 聆聽錄音控制');
  player.innerHTML = `
    <audio id="curation-audio" preload="metadata" src="${podcast.audio}"></audio>
    <strong class="curation-player-title">Business Matters · Stage 3</strong>
    <button type="button" id="curation-audio-play" aria-label="播放錄音">▶ 播放</button>
    <button type="button" id="curation-audio-replay" aria-label="重播目前答案前一段">↶ Cue Replay</button>
    <button type="button" id="curation-audio-pins" aria-pressed="true">隱藏停頓點</button>
    <div class="curation-player-timeline"><input id="curation-audio-seek" type="range" min="${podcast.programmeStart}" max="${podcast.programmeEnd}" step="0.01" value="${podcast.programmeStart}" aria-label="錄音進度"><span id="curation-cue-pins" class="curation-cue-pins" aria-hidden="true"></span></div>
    <output id="curation-audio-time" class="curation-player-time">0:00 / ${fmtTime(podcast.programmeEnd)}</output>
    <label class="curation-player-speed">速度<select id="curation-audio-speed" aria-label="播放速度">${[0.75,1,1.25,1.5,1.75,2].map(rate => `<option value="${rate}">${rate}×</option>`).join('')}</select></label>
    <output id="curation-audio-cue-count" class="curation-player-cue-count">Cue 1/${podcast.podcastCues.length}</output>
    <span id="curation-audio-status" class="curation-player-status" role="status" aria-live="polite">已暫停</span>`;

  const cuePins = $('#curation-cue-pins',player);
  for (const cue of podcast.podcastCues) {
    const pin = el('button','curation-cue-pin');
    pin.type = 'button';
    pin.dataset.pinCue = cue.id;
    pin.style.left = `${(cue.endpoint - podcast.programmeStart) / podcast.programmeDuration * 100}%`;
    pin.setAttribute('aria-label',`重播 Cue ${cue.number}：${cue.note || '錄音完結'}，${fmtTime(cue.endpoint)}`);
    cuePins.append(pin);
  }

  const transcriptWindow = el('aside','curation-transcript-window');
  transcriptWindow.id = 'curation-transcript-window';
  transcriptWindow.hidden = true;
  transcriptWindow.setAttribute('aria-label','2017 Business Matters 英文及繁體中文錄音稿');
  transcriptWindow.innerHTML = `<header class="curation-transcript-window-head"><strong id="curation-transcript-language">錄音稿 · English</strong><span>自由捲動；播放標示目前句段</span><button type="button" id="curation-transcript-translate" aria-pressed="false">顯示中文對照</button></header><div id="curation-transcript-body" class="curation-transcript-window-body" tabindex="0"></div>`;
  const transcriptBody = $('#curation-transcript-body',transcriptWindow);
  const transcriptTranslate = $('#curation-transcript-translate',transcriptWindow);
  const transcriptRowById = new Map();
  const transcriptNoiseTargets = [];
  const transcriptAdminRow = el('article','curation-transcript-row curation-transcript-admin');
  transcriptAdminRow.dataset.start = String(podcast.programmeStart);
  transcriptAdminRow.dataset.end = String(podcast.programmeStart);
  transcriptAdminRow.append(el('strong','curation-transcript-speaker','Recording'),el('span','curation-transcript-copy'));
  const transcriptAdminEnglish = el('span','curation-transcript-en','Part B');
  transcriptAdminEnglish.lang = 'en';
  const transcriptAdminChinese = el('span','curation-transcript-zh','乙部');
  transcriptAdminChinese.lang = 'zh-Hant';
  transcriptAdminChinese.hidden = true;
  $('.curation-transcript-copy',transcriptAdminRow).append(transcriptAdminEnglish,transcriptAdminChinese);
  transcriptBody.append(transcriptAdminRow);
  for (const segment of podcast.transcriptSegments) {
    const row = el('article',`curation-transcript-row curation-transcript-${segment.role}`);
    row.id = segment.id;
    row.dataset.transcriptId = segment.id;
    row.dataset.start = String(segment.start);
    row.dataset.end = String(segment.end);
    row.tabIndex = 0;
    const speaker = el('strong','curation-transcript-speaker',segment.speaker);
    const copy = el('span','curation-transcript-copy');
    const english = el('span','curation-transcript-en',segment.text);
    english.lang = 'en';
    const chinese = el('span','curation-transcript-zh',segment.zh);
    chinese.lang = 'zh-Hant';
    chinese.hidden = true;
    copy.append(english,chinese);
    row.append(speaker,copy);
    transcriptBody.append(row);
    transcriptRowById.set(segment.id,row);
  }

  function transcriptIndexedText() {
    const raw = [];
    for (const english of $$('.curation-transcript-en',transcriptBody)) {
      const walker = document.createTreeWalker(english,NodeFilter.SHOW_TEXT);
      let node;
      if (raw.length) raw.push({node:english.firstChild,offset:0,char:' '});
      while ((node = walker.nextNode())) for (let offset=0; offset<node.nodeValue.length; offset += 1) raw.push({node,offset,char:node.nodeValue[offset]});
    }
    let text = '', pendingSpace = false;
    const map = [];
    for (const item of raw) {
      const value = item.char.normalize('NFKC').toLocaleLowerCase();
      const normalized = /^[\p{L}\p{N}]$/u.test(value) ? value : item.char === '&' ? ' and ' : ' ';
      for (const char of normalized) {
        if (char === ' ') { pendingSpace = text.length > 0; continue; }
        if (pendingSpace) { text += ' '; map.push(item); pendingSpace = false; }
        text += char; map.push(item);
      }
    }
    return {text:text.trim(),map};
  }
  const normalizeTranscriptText = value => String(value || '').normalize('NFKC').toLocaleLowerCase()
    .replace(/&/g,' and ').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
  function transcriptRange(indexed,start,length) {
    const first = indexed.map[start], last = indexed.map[start + length - 1];
    if (!first || !last) return null;
    const range = document.createRange();
    range.setStart(first.node,first.offset);
    range.setEnd(last.node,last.offset + 1);
    return range;
  }
  function installTranscriptNoiseMarks() {
    const indexed = transcriptIndexedText();
    const aliases = new Map([
      ['2017-fact-308-it-s-taken-us-only-4-years-to-finish-it',"It's taken us only four years to finish it."],
      ['2017-fact-311-only-four-years','Only four years']
    ]);
    let cursor = 0;
    const unresolved = [];
    for (const record of dataFile.recordingType6Records) {
      const raw = aliases.get(record.id) || record.quote
        .replace(/^[“”"']+|[“”"']+$/g,'')
        .replace(/\s*\([^)]*\)\s*$/,'');
      const exact = normalizeTranscriptText(raw);
      let start = exact ? indexed.text.indexOf(exact,cursor) : -1;
      let end = start >= 0 ? start + exact.length : -1;
      if (start < 0) {
        const anchors = raw.split(/\.{3}|…/).map(normalizeTranscriptText).filter(Boolean);
        if (anchors.length >= 2) {
          start = indexed.text.indexOf(anchors[0],cursor);
          const last = start < 0 ? -1 : indexed.text.indexOf(anchors.at(-1),start + anchors[0].length);
          if (last >= 0) end = last + anchors.at(-1).length;
        }
      }
      const range = start >= 0 && end > start ? transcriptRange(indexed,start,end-start) : null;
      if (!range) { unresolved.push(record.id); continue; }
      cursor = end;
      transcriptNoiseTargets.push({
        record,range,marks:[],revealAt:podcast.programmeStart,
        activeIndex:record.originStage4StepId && dataStepById.has(record.originStage4StepId)
          ? dataStepById.get(record.originStage4StepId).index
          : -1
      });
    }

    const intervalsByNode = new Map();
    for (const target of transcriptNoiseTargets) {
      const ancestor = target.range.commonAncestorContainer;
      const nodes = ancestor.nodeType === Node.TEXT_NODE ? [ancestor] : [];
      if (ancestor.nodeType !== Node.TEXT_NODE) {
        const walker = document.createTreeWalker(ancestor,NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) nodes.push(node);
      }
      for (const node of nodes) {
        if (!node.nodeValue || !target.range.intersectsNode(node)) continue;
        const start = node === target.range.startContainer ? target.range.startOffset : 0;
        const end = node === target.range.endContainer ? target.range.endOffset : node.nodeValue.length;
        if (start >= end) continue;
        if (!intervalsByNode.has(node)) intervalsByNode.set(node,[]);
        intervalsByNode.get(node).push({start,end,target});
      }
    }
    for (const [node,intervals] of intervalsByNode) {
      const boundaries = [...new Set(intervals.flatMap(item => [item.start,item.end]))].sort((a,b) => a-b);
      for (let index=boundaries.length - 2; index>=0; index -= 1) {
        const start = boundaries[index], end = boundaries[index + 1];
        const members = [...new Set(intervals.filter(item => item.start <= start && item.end >= end).map(item => item.target))];
        if (!members.length || start >= end) continue;
        const segment = node.splitText(start);
        if (segment.length > end - start) segment.splitText(end - start);
        const mark = el('mark','curation-transcript-noise curation-type6-authority');
        mark.dataset.type6RecordIds = members.map(item => item.record.id).join(' ');
        segment.parentNode.insertBefore(mark,segment);
        mark.append(segment);
        for (const target of members) target.marks.push(mark);
      }
    }
    for (const target of transcriptNoiseTargets) {
      target.marks = [...new Set(target.marks)];
      target.revealAt = Math.max(...target.marks.map(mark => Number(mark.closest('.curation-transcript-row')?.dataset.end) || podcast.programmeStart));
    }
    const diagnostics = {
      authority:112,data:dataFile.diagnostics.dataType6Units,recording:dataFile.diagnostics.recordingType6Units,
      dataResolved:dataFile.diagnostics.resolvedDataType6Units,recordingResolved:transcriptNoiseTargets.length,
      stage1Mapped:stage1NoiseAuthority.size,unresolved
    };
    const report = el('script');
    report.id = 'curation-type6-diagnostics';
    report.type = 'application/json';
    report.textContent = JSON.stringify(diagnostics);
    document.head.append(report);
    document.documentElement.dataset.type6Coverage = unresolved.length || diagnostics.dataResolved !== diagnostics.data ? 'failed' : 'passed';
    if (unresolved.length) throw new Error(`Type 6 transcript targets unresolved: ${unresolved.join(', ')}`);
  }
  installTranscriptNoiseMarks();
  function syncTranscriptLanguage() {
    const showingChinese = state.transcriptTranslation === true;
    for (const row of transcriptRowById.values()) $('.curation-transcript-zh',row).hidden = !showingChinese;
    transcriptAdminChinese.hidden = !showingChinese;
    $('#curation-transcript-language',transcriptWindow).textContent = showingChinese ? '錄音稿 · English + 繁體中文' : '錄音稿 · English';
    transcriptTranslate.textContent = showingChinese ? '隱藏中文對照' : '顯示中文對照';
    transcriptTranslate.setAttribute('aria-pressed',String(showingChinese));
  }
  syncTranscriptLanguage();
  for (const step of podcastSteps) {
    if (step.cue?.field) step.target = fieldById.get(step.cue.field);
    else if (step.segment) step.target = transcriptRowById.get(step.segment.id);
    else step.target = document.querySelector('#page-3 .conference-notes');
  }

  const audio = $('#curation-audio',player);
  const audioSeek = $('#curation-audio-seek',player);
  const audioPlay = $('#curation-audio-play',player);
  const audioReplay = $('#curation-audio-replay',player);
  const audioPins = $('#curation-audio-pins',player);
  const audioSpeed = $('#curation-audio-speed',player);
  let armedCueId = null;
  let replayCueId = null;
  let typingTimer = null;
  let typingCueId = null;
  let completingCueId = null;
  let audioFrame = 0;
  let playbackRequestId = 0;
  let pauseRequested = true;

  document.body.append(player,transcriptWindow);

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
    button.disabled = index > 4;
    button.setAttribute('aria-current',index === 0 ? 'step' : 'false');
    button.setAttribute('aria-label',`${index + 1}. ${item.label}`);
    button.append(el('span','curation-stage-dot',String(index + 1)),el('span','curation-stage-label',item.label),el('small','curation-stage-status',index === 0 ? `1/${steps.length}` : index === 1 ? '未開始' : index === 2 ? '可直接開啟' : index === 3 ? '可直接開啟' : writingStageStatus()));
    stageTrack.append(button);
  }
  stage.append(stageTrack);

  const dock = el('aside','curation-dock');
  dock.id = 'curation-dock';
  dock.hidden = true;
  dock.setAttribute('aria-label','2017 B2 Super Curation 指導卡');
  dock.innerHTML = `
    <div class="curation-top"><span id="curation-top-label">SUPER CURATION · 2017 B2 · PART 1</span><button type="button" id="curation-close" aria-label="離開 Super Curation">×</button></div>
    <div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help" aria-expanded="false">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div>
    <div class="curation-heading"><div><span id="curation-chapter-label">1 · 任務指示</span><strong id="curation-chapter-scope">Situation · Boss email · QAB</strong></div><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jumps"><label>跳至步驟<button type="button" id="curation-step-jump" aria-haspopup="dialog" aria-controls="curation-picker"></button></label><label>書籤<button type="button" id="curation-bookmark-jump" aria-haspopup="dialog" aria-controls="curation-picker"></button></label></div>
    <div class="curation-legend" aria-label="標記圖例"><span class="task-A">Task A</span><span class="task-B">Task B</span><span class="task-C">Task C</span><span class="task-hint">來源／提示</span><span class="task-noise">不可直接使用</span></div>
    <div id="curation-data-tools" class="curation-data-tools" hidden><span>任務捷徑</span><button type="button" data-data-task="A">A</button><button type="button" data-data-task="B">B</button><button type="button" data-data-task="C">C</button><button type="button" data-data-status="revision">更新／淘汰</button></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><span id="curation-completion-count"></span><span id="curation-audio-progress" hidden></span></div>
    <label class="curation-spotlight-option"><input type="checkbox" id="curation-spotlight"> 聚光燈</label>
    <div class="curation-content"><p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote" lang="en"></blockquote><p id="curation-type"></p><dl id="curation-document-meta" class="curation-document-meta" hidden></dl><div id="curation-explanation"></div><button type="button" id="curation-revision-toggle" class="curation-revision-toggle" aria-expanded="false" hidden>顯示日後核對方向</button><div id="curation-revision" class="curation-revision" hidden></div><fieldset id="curation-task-controls" class="curation-task-controls" hidden><legend>你會先標哪個任務？</legend><label><input type="checkbox" value="A"> Task A</label><label><input type="checkbox" value="B"> Task B</label><label><input type="checkbox" value="C"> Task C</label><label class="is-uncertain"><input type="checkbox" value="uncertain"> 待分類</label></fieldset><div id="curation-help-text" hidden></div></div>
    <div class="curation-save"><span id="curation-save-status">準備儲存</span><button type="button" id="curation-reset">重設 Part 1</button></div>`;

  const bank = el('aside','curation-contract-bank');
  bank.id = 'curation-contract-bank';
  bank.hidden = true;
  bank.setAttribute('aria-label','Tasks A、B、C 任務合約');
  bank.innerHTML = '<h2 id="curation-bank-title">三項任務合約</h2><p id="curation-bank-description">只顯示已在指示文件中確認的要求；不揭示 Data File 或錄音答案。</p>' + ['A','B','C'].map(task => `<section class="curation-contract task-${task}"><h3><span>Task ${task}</span><b data-contract-count="${task}">0 項</b></h3><ol data-contract-list="${task}"></ol></section>`).join('');

  const picker = el('dialog','curation-picker');
  picker.id = 'curation-picker';
  picker.innerHTML = '<div class="curation-picker-head"><h2 id="curation-picker-title">跳至步驟</h2><button type="button" id="curation-picker-close" aria-label="關閉">×</button></div><label>搜尋<input id="curation-picker-search" type="search" autocomplete="off"></label><div id="curation-picker-list"></div>';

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

  document.body.append(stage,dock,bank,picker,routeArrow,routeCallout,...masks);

  const isCategory = () => state.currentStage === 'categorize';
  const isPodcast = () => state.currentStage === 'podcast';
  const isData = () => state.currentStage === 'data';
  const currentSequence = () => isData() ? dataSteps : isPodcast() ? podcastSteps : isCategory() ? categories : steps;
  const current = () => isData() ? (dataStepById.get(state.dataStepId) || dataSteps[0]) : isPodcast() ? (podcastStepById.get(state.podcastStepId) || podcastSteps[0]) : isCategory() ? (categoryById.get(state.categoryStepId) || categories[0]) : (stepById.get(state.currentStepId) || steps[0]);
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const completedLimit = (completed,lookup,complete,length) => complete ? length - 1 : completed.reduce((limit,id) => Math.max(limit,lookup.get(id)?.index ?? -1),-1);
  const priorInstructionLimit = () => completedLimit(state.completedIds,stepById,state.stageComplete,steps.length);
  const priorCategoryLimit = () => completedLimit(state.categoryCompletedIds,categoryById,state.stage2Complete,categories.length);
  const visibleLimit = () => (isCategory() || isPodcast() || isData()) ? priorInstructionLimit() : current().index;
  const categoryVisibleLimit = () => isCategory() ? current().index : -1;

  function syncMarks() {
    const limit = visibleLimit();
    for (const mark of $$('.curation-mark')) {
      const revealed = Number(mark.dataset.stepIndex) <= limit;
      mark.classList.toggle('is-revealed',revealed);
      mark.setAttribute('aria-hidden',String(!revealed));
      const paragraph = mark.closest('p');
      if (paragraph) paragraph.classList.toggle('curation-task-revealed',!!$('.curation-mark.is-revealed[data-task]',paragraph));
    }
    $$('.curation-current').forEach(node => node.classList.remove('curation-current'));
    const active = current();
    if (!(isData() && active.inlineTargets?.length)) active.target?.classList.add('curation-current');
  }

  function syncContracts() {
    const limit = visibleLimit();
    const categoryLimit = categoryVisibleLimit();
    $('#curation-bank-title').textContent = isData() ? '逐句證據庫' : isPodcast() ? '聆聽證據庫' : isCategory() ? '暫定資料地圖' : '三項任務合約';
    $('#curation-bank-description').textContent = isData() ? '累積顯示 Stages 1–3 已完成的任務要求、資料分類和錄音筆記，再加入目前步驟以前的 Stage 4 逐句證據；Stage 4 倒退只收回較後的逐句證據。' : isPodcast() ? '只顯示已到達 cue 的 Task A／B 錄音筆記；Jade Islands 筆記只留在原卷欄目。' : isCategory() ? '只投影已到達文件的暫定分類；「相關」不等於每句都可作證據。' : '只顯示已在指示文件中確認的要求；不揭示 Data File 或錄音答案。';
    for (const task of ['A','B','C']) {
      const entries = [];
      if (isData()) {
        const seen = new Set();
        const add = (text,source,stepId=null) => {
          const key = `${source}\u0000${text}`;
          if (!text || seen.has(key)) return;
          seen.add(key);
          entries.push({text,source,stepId});
        };
        for (const instruction of steps.slice(0,priorInstructionLimit() + 1)) {
          if (instruction.task !== task || !Array.isArray(instruction.contract)) continue;
          for (const item of instruction.contract) add(item,'Stage 1 · 任務指示');
        }
        for (const classification of categories.slice(0,priorCategoryLimit() + 1).filter(item => !item.final)) {
          if (state.categorySelections[classification.id]?.currentTasks.includes(task)) add(classification.title,'Stage 2 · 資料分類');
        }
        const dataLimit = current().index;
        for (const sourceStep of dataSteps.slice(0,dataLimit + 1)) for (const entry of sourceStep.bankEntries || []) {
          if (entry.task === task) add(entry.text,`Stage 4 · ${sourceStep.source?.title || sourceStep.sourceId}`,sourceStep.id);
        }
      } else if (isPodcast()) {
        for (const cue of podcast.podcastCues.filter(item => item.task === task && state.heardCueIds.includes(item.id) && item.note)) entries.push(cue.note);
      } else if (isCategory()) {
        for (const step of categories.slice(0,categoryLimit + 1).filter(item => !item.final)) {
          if (state.categorySelections[step.id]?.currentTasks.includes(task)) entries.push(step.title);
        }
      } else {
        for (const step of steps.slice(0,limit + 1)) {
          if (step.task !== task || !Array.isArray(step.contract)) continue;
          for (const item of step.contract) if (!entries.includes(item)) entries.push(item);
        }
      }
      const list = $(`[data-contract-list="${task}"]`,bank);
      list.replaceChildren(...entries.map(item => {
        if (typeof item === 'string') return el('li','',item);
        const li = el('li','curation-bank-evidence');
        if (item.stepId) {
          const button = el('button','',item.text); button.type='button'; button.dataset.dataStep=item.stepId;
          li.append(button);
        } else li.append(el('span','curation-bank-prior',item.text));
        li.append(el('small','',item.source)); return li;
      }));
      if (!entries.length) list.append(el('li','curation-contract-empty',isData() ? '尚未到達可用證據' : isPodcast() ? '尚未聽到可用錄音證據' : isCategory() ? '尚未分類文件' : '尚未讀到要求'));
      $(`[data-contract-count="${task}"]`,bank).textContent = `${entries.length} ${isCategory() ? '份' : '項'}`;
    }
  }

  function syncSourceStamps() {
    $$('.curation-source-stamps').forEach(node => node.remove());
    $$('.curation-has-source-stamps').forEach(node => node.classList.remove('curation-has-source-stamps'));
    $$('.curation-category-stamps').forEach(node => node.remove());
    $$('.curation-has-category-stamps').forEach(node => node.classList.remove('curation-has-category-stamps'));
    if (isPodcast()) return;
    if (isCategory() || isData()) {
      const limit = isData() ? priorCategoryLimit() : categoryVisibleLimit();
      for (const step of categories.slice(0,limit + 1).filter(item => !item.final)) {
        const selection = state.categorySelections[step.id];
        if (!selection || !step.target) continue;
        const stamps = el('span','curation-category-stamps');
        stamps.dataset.categoryId = step.id;
        const tasks = selection.currentTasks;
        const label = tasks.length ? tasks.map(task => `Task ${task}`).join(' plus ') : '待分類';
        stamps.setAttribute('role','img');
        stamps.setAttribute('aria-label',`暫定分類：${label}`);
        if (tasks.length) for (const task of tasks) stamps.append(el('span',`curation-category-stamp task-${task}`,task));
        else stamps.append(el('span','curation-category-stamp is-uncertain','?'));
        step.target.classList.add('curation-has-category-stamps');
        step.target.append(stamps);
      }
      if (isCategory()) return;
    }
    for (const step of steps.slice(0,visibleLimit() + 1)) {
      if (!step.sourceJump || !step.target) continue;
      const stamps = el('span',`curation-source-stamps${step.sourceStatus === 'missing' ? ' is-missing' : ''}`);
      stamps.dataset.routeStepId = step.id;
      stamps.setAttribute('role','img');
      stamps.setAttribute('aria-label',`${step.sourceLabel}${step.sourceStatus === 'missing' ? '，來源缺失' : '，來源路線'}`);
      // Cross-task sources receive three separate square stamps instead of an
      // ambiguous A+B+C pill; single-task routes retain one authored task stamp.
      for (const task of step.task ? [step.task] : ['A','B','C']) {
        stamps.append(el('span',`curation-source-stamp task-${task}`,task));
      }
      const holder = step.target.matches?.('tr') ? step.target.lastElementChild : step.target;
      holder.classList.add('curation-has-source-stamps');
      holder.append(stamps);
    }
  }

  function setMaskRect(mask,top,left,width,height) {
    Object.assign(mask.style,{top:`${Math.max(0,top)}px`,left:`${Math.max(0,left)}px`,width:`${Math.max(0,width)}px`,height:`${Math.max(0,height)}px`});
  }

  function authoredStepRect(step) {
    const rects = (step.inlineTargets?.length ? step.inlineTargets : [])
      .flatMap(target => [...target.getClientRects()])
      .filter(rect => rect.width && rect.height);
    if (!rects.length) return step.target?.getBoundingClientRect();
    const left = Math.min(...rects.map(rect => rect.left));
    const top = Math.min(...rects.map(rect => rect.top));
    const right = Math.max(...rects.map(rect => rect.right));
    const bottom = Math.max(...rects.map(rect => rect.bottom));
    return {left,top,right,bottom,width:right-left,height:bottom-top};
  }

  function syncRoute() {
    const step = current();
    if (!state.open || isCategory() || !step.sourceJump || !step.target?.isConnected) {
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
    const step = current();
    const target = step.target;
    if (!state.open || !state.spotlight || !target?.isConnected) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    // Stage 4 owns an exact authored source Range. Use that geometry for the
    // spotlight instead of the containing paragraph, so one MD analysis unit
    // never appears to select a whole paragraph.
    const rect = isData() && step.inlineTargets?.length ? authoredStepRect(step) : target.getBoundingClientRect();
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
    if (isPodcast() && step.segment) {
      const row = transcriptRowById.get(step.segment.id);
      if (row) transcriptBody.scrollTo({top:Math.max(0,row.offsetTop - transcriptBody.clientHeight * .35),behavior:reducedMotion() ? 'instant' : 'smooth'});
      spotlight();
      return;
    }
    if (isData() && step.kind === 'podcast-reading') {
      const evidence = step.target?.closest('details.curation-notes-evidence');
      if (evidence) evidence.open = true;
    }
    const page = step.target?.closest('[data-kind]');
    if (page?.hidden) $('[data-filter="all"]')?.click();
    if (!step.target) return;
    const rect = isData() && step.inlineTargets?.length ? authoredStepRect(step) : step.target.getBoundingClientRect();
    const offset = step.sourceJump ? 175 : Math.min(380,innerHeight * .38);
    window.scrollTo({top:Math.max(0,scrollY + rect.top - offset),behavior:reducedMotion() || step.sourceJump ? 'instant' : 'smooth'});
    let until = performance.now() + 700;
    const track = () => { spotlight(); if (performance.now() < until) requestAnimationFrame(track); };
    requestAnimationFrame(track);
  }

  const generatedForField = fieldId => podcast.podcastCues
    .filter(cue => cue.field === fieldId && cue.note && state.heardCueIds.includes(cue.id))
    .map(cue => cue.note);

  const composeNoteValue = (fieldId,generated=generatedForField(fieldId)) => {
    const learner = state.learnerNotes[fieldId] || '';
    return [...generated,learner].filter(value => value !== '').join('\n');
  };

  function projectNotes() {
    for (const field of podcast.listeningFields) {
      const generated = generatedForField(field.id);
      state.generatedNotes[field.id] = generated;
      const textarea = fieldById.get(field.id);
      const value = composeNoteValue(field.id,generated);
      if (textarea.value !== value && typingCueId == null) textarea.value = value;
      textarea.classList.toggle('has-generated-note',generated.length > 0);
    }
  }

  function cancelTyping(commit=true) {
    if (typingTimer) clearInterval(typingTimer);
    typingTimer = null;
    const cue = typingCueId ? cueById.get(typingCueId) : null;
    typingCueId = null;
    if (commit && cue?.field && cue.note) {
      if (!state.heardCueIds.includes(cue.id)) state.heardCueIds.push(cue.id);
      state.generatedNotes[cue.field] = generatedForField(cue.field);
      const textarea = fieldById.get(cue.field);
      textarea.value = composeNoteValue(cue.field);
      textarea.classList.remove('is-writing');
      textarea.classList.add('has-generated-note');
    }
  }

  function typeCueNote(cue) {
    cancelTyping();
    if (!cue.field || !cue.note) return Promise.resolve();
    const textarea = fieldById.get(cue.field);
    const previous = podcast.podcastCues.filter(item => item.field === cue.field && item.note && item.id !== cue.id && state.heardCueIds.includes(item.id)).map(item => item.note);
    const prefix = composeNoteValue(cue.field,previous);
    if (reducedMotion()) {
      state.generatedNotes[cue.field] = generatedForField(cue.field);
      textarea.value = composeNoteValue(cue.field);
      textarea.focus({preventScroll:true});
      return Promise.resolve();
    }
    typingCueId = cue.id;
    textarea.classList.add('is-writing');
    textarea.focus({preventScroll:true});
    let offset = 0;
    return new Promise(resolve => {
      typingTimer = setInterval(() => {
        offset = Math.min(cue.note.length,offset + 2);
        const partial = cue.note.slice(0,offset);
        textarea.value = [previous.join('\n'),partial,state.learnerNotes[cue.field] || ''].filter(Boolean).join('\n');
        textarea.scrollTop = textarea.scrollHeight;
        if (offset < cue.note.length) return;
        clearInterval(typingTimer);
        typingTimer = null;
        typingCueId = null;
        textarea.classList.remove('is-writing');
        state.generatedNotes[cue.field] = generatedForField(cue.field);
        textarea.value = composeNoteValue(cue.field);
        resolve();
      },28);
    });
  }

  function syncTranscriptNoise(time=Number(audio.currentTime) || state.audioCurrentTime || podcast.programmeStart) {
    // During Stage 3, reveal rejected recording text only after playback reaches
    // it. During Stage 4, project only rejections whose canonical Stage 4 step
    // has been reached. Rewinding must hide later answers again.
    const dataLimit = state.currentStage === 'data' ? current().index : -1;
    for (const target of transcriptNoiseTargets) {
      const revealed = state.currentStage === 'podcast'
        ? time >= target.revealAt - .02
        : state.currentStage === 'data' && target.activeIndex >= 0 && target.activeIndex <= dataLimit;
      for (const mark of target.marks) mark.classList.toggle('is-revealed',revealed);
    }
  }
  function syncTranscript() {
    const time = audio.paused ? (state.audioCurrentTime || podcast.programmeStart) : (Number(audio.currentTime) || state.audioCurrentTime || podcast.programmeStart);
    let active = null;
    for (const segment of podcast.transcriptSegments) {
      const row = transcriptRowById.get(segment.id);
      const currentNow = time >= segment.start && time < segment.end;
      if (currentNow) active = row;
      row.classList.toggle('is-current',currentNow);
      row.classList.remove('is-cue-revealed','is-rejected');
    }
    for (const cue of podcast.podcastCues.filter(item => state.heardCueIds.includes(item.id))) {
      transcriptRowById.get(cue.transcriptTarget)?.classList.add('is-cue-revealed');
      if (cue.id === '2017-cue-island-nature-park-seventy-percent') [79,80,81].forEach(index => transcriptRowById.get(`2017-partb-segment-${String(index).padStart(3,'0')}`)?.classList.add('is-rejected'));
      if (cue.id === '2017-cue-island-vegetation-wall') transcriptRowById.get('2017-partb-segment-087')?.classList.add('is-rejected');
    }
    syncTranscriptNoise(time);
    return active;
  }

  function syncPlayer() {
    const mediaTime = audio.paused ? state.audioCurrentTime : (Number(audio.currentTime) || state.audioCurrentTime);
    const time = Math.min(podcast.programmeEnd,Math.max(podcast.programmeStart,mediaTime));
    state.audioCurrentTime = time;
    audioSeek.value = String(time);
    $('#curation-audio-time').textContent = `${fmtTime(time)} / ${fmtTime(podcast.programmeEnd)}`;
    audioPlay.textContent = audio.paused ? '▶ 播放' : '❚❚ 暫停';
    audioPlay.setAttribute('aria-label',audio.paused ? '播放錄音' : '暫停錄音');
    const cue = current()?.cue || podcast.podcastCues.find(item => item.endpoint > time + .02) || podcast.podcastCues.at(-1);
    $('#curation-audio-cue-count').textContent = `Cue ${cue.number}/${podcast.podcastCues.length}`;
    for (const pin of $$('.curation-cue-pin',cuePins)) {
      const item = cueById.get(pin.dataset.pinCue);
      pin.classList.toggle('is-heard',state.heardCueIds.includes(item.id));
      pin.classList.toggle('is-current',item.id === cue.id);
    }
    syncTranscript();
  }

  function rewindToTime(time) {
    const removed = podcast.podcastCues.filter(cue => cue.endpoint > time + .02 && state.heardCueIds.includes(cue.id));
    if (!removed.length) return;
    const removedIds = new Set(removed.map(cue => cue.id));
    state.heardCueIds = state.heardCueIds.filter(id => !removedIds.has(id));
    state.podcastCompletedIds = state.podcastCompletedIds.filter(id => !removedIds.has(id));
    state.stage3Complete = false;
    const nextCue = podcast.podcastCues.find(cue => cue.endpoint > time + .02);
    if (nextCue) state.podcastStepId = nextCue.id;
    projectNotes();
  }

  function userSeek(time) {
    cancelTyping();
    pauseRequested = true;
    playbackRequestId += 1;
    audio.pause();
    const next = Math.min(podcast.programmeEnd,Math.max(podcast.programmeStart,time));
    let synced = 0;
    rewindToTime(next);
    for (const cue of podcast.podcastCues.filter(item => item.endpoint <= next + .02)) {
      if (!state.heardCueIds.includes(cue.id)) {
        state.heardCueIds.push(cue.id);
        synced += 1;
      }
      if (!state.podcastCompletedIds.includes(cue.id)) state.podcastCompletedIds.push(cue.id);
    }
    projectNotes();
    audio.currentTime = next;
    state.audioCurrentTime = next;
    replayCueId = null;
    armedCueId = null;
    const nextCue = podcast.podcastCues.find(cue => cue.endpoint > next + .02);
    state.podcastStepId = nextCue?.id || podcastSteps.find(step => step.kind === 'verification')?.id || podcastSteps.at(-1).id;
    syncPlayer();
    render(false);
    persist(synced ? `已跳至 ${fmtTime(next)}；已同步 ${synced} 個經過的 cue 筆記。` : `已跳至 ${fmtTime(next)}；筆記已與錄音位置同步。`);
  }

  function armForPlayback() {
    const time = Number(audio.currentTime) || podcast.programmeStart;
    const cue = replayCueId ? cueById.get(replayCueId) : podcast.podcastCues.find(item => item.endpoint > time + .015 && !state.heardCueIds.includes(item.id));
    armedCueId = cue?.id || null;
    if (cue) {
      state.podcastStepId = cue.id;
      $('#curation-audio-status').textContent = `播放至 Cue ${cue.number} 停頓點`;
    } else $('#curation-audio-status').textContent = '沒有未完成 cue；可用 Cue Replay 重溫。';
    return cue;
  }

  async function completeCue(cue) {
    if (!cue || completingCueId) return;
    completingCueId = cue.id;
    pauseRequested = true;
    playbackRequestId += 1;
    audio.pause();
    audio.currentTime = cue.endpoint;
    state.audioCurrentTime = cue.endpoint;
    armedCueId = null;
    replayCueId = null;
    state.podcastStepId = cue.id;
    if (!state.heardCueIds.includes(cue.id)) state.heardCueIds.push(cue.id);
    $('#curation-audio-status').textContent = `Cue ${cue.number} 已停頓 · ${fmtTime(cue.endpoint)}`;
    syncTranscript();
    await typeCueNote(cue);
    // A browser may deliver a delayed `play` event after a ranged seek. Keep
    // the just-completed cue authoritative and pin the media to its endpoint.
    audio.pause();
    audio.currentTime = cue.endpoint;
    state.audioCurrentTime = cue.endpoint;
    state.podcastStepId = cue.id;
    armedCueId = null;
    replayCueId = null;
    projectNotes();
    syncPlayer();
    render(false);
    if (cue.field) {
      fieldById.get(cue.field)?.focus({preventScroll:true});
      spotlight();
    }
    completingCueId = null;
    persist(`Cue ${cue.number} 已記錄；錄音保持暫停。`);
  }

  function checkBoundary() {
    if (audio.paused || !armedCueId) return;
    const cue = cueById.get(armedCueId);
    if (!cue) return;
    if (audio.currentTime >= cue.endpoint - .08) void completeCue(cue);
    else if (audio.currentTime >= podcast.programmeEnd) {
      pauseRequested = true;
      playbackRequestId += 1;
      audio.pause();
    }
  }

  function audioLoop() {
    syncPlayer();
    checkBoundary();
    if (!audio.paused) audioFrame = requestAnimationFrame(audioLoop);
  }

  function playCue(cue,fromPin=false) {
    if (!cue) return;
    cancelTyping();
    pauseRequested = true;
    playbackRequestId += 1;
    audio.pause();
    state.currentStage = 'podcast';
    state.podcastStepId = cue.id;
    replayCueId = cue.id;
    armedCueId = cue.id;
    const start = fromPin ? cue.playbackStart : cue.replayStart;
    rewindToTime(start);
    audio.currentTime = start;
    state.audioCurrentTime = audio.currentTime;
    render(false);
    persist(`已回到 Cue ${cue.number} 起點；其後筆記已與錄音位置同步。`);
    requestAudioPlay('瀏覽器阻止播放；請再按一次播放。');
  }

  function requestAudioPlay(errorMessage) {
    const requestId = ++playbackRequestId;
    pauseRequested = false;
    audio.play().then(() => {
      if (pauseRequested || requestId !== playbackRequestId) audio.pause();
    }).catch(() => {
      if (requestId === playbackRequestId) pauseRequested = true;
      $('#curation-audio-status').textContent = errorMessage;
      syncPlayer();
    });
  }

  for (const field of podcast.listeningFields) {
    fieldById.get(field.id).addEventListener('input',event => {
      if (!event.isTrusted) return;
      cancelTyping(false);
      const generated = state.generatedNotes[field.id] || [];
      const learnerLines = event.currentTarget.value.split('\n').filter(line => !generated.includes(line));
      state.learnerNotes[field.id] = learnerLines.join('\n');
      persist('已保留你的自訂筆記；系統筆記會獨立重建。');
    });
  }

  function renderPodcast(focus=true) {
    const step = current();
    const completed = state.podcastCompletedIds.length;
    player.hidden = false;
    transcriptWindow.hidden = false;
    document.body.classList.add('curation-podcast-active');
    $('#curation-data-tools').hidden = true;
    syncTranscriptLanguage();
    projectNotes();
    syncMarks();
    syncContracts();
    syncSourceStamps();
    syncPlayer();
    $('#curation-top-label').textContent = 'SUPER CURATION · 2017 B2 · PART 3';
    $('#curation-chapter-label').textContent = '3 · 聆聽錄音';
    $('#curation-chapter-scope').textContent = 'Business Matters · 16 guided cues · bilingual transcript';
    $('#curation-step-count').textContent = `${step.index + 1} / ${podcastSteps.length}`;
    $('#curation-completion-count').textContent = `${completed} 已完成`;
    $('#curation-audio-progress').hidden = true;
    const audioProgress = $('#curation-audio-progress');
    audioProgress.hidden = false;
    if (step.cue) audioProgress.textContent = `Cue ${step.cue.number}/${podcast.podcastCues.length} · ${state.heardCueIds.length} 已聽`;
    else audioProgress.textContent = `${state.heardCueIds.length}/${podcast.podcastCues.length} cues · 92 行雙語錄音稿`;
    const jumpLabel = step.cue?.note || step.segment?.text || step.title;
    $('#curation-step-jump').textContent = `${step.index + 1}/${podcastSteps.length} · ${jumpLabel.slice(0,25)}${jumpLabel.length > 25 ? '…' : ''}　⌄`;
    $('#curation-bookmark-jump').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤　⌄` : '選擇書籤　⌄';
    $('#curation-source').textContent = step.segment ? `2017 PART B 錄音稿 · ${fmtTime(step.segment.start)}–${fmtTime(step.segment.end)}` : step.cue ? `DATA FILE 第 3 頁 · ${fmtTime(step.cue.sourceStart)}–${fmtTime(step.cue.endpoint)}` : 'DATA FILE 第 3 頁 · STAGE 3';
    $('#curation-title').textContent = step.kind === 'cue' ? (step.cue.note ? `Cue ${step.cue.number} · ${step.title}` : `Cue ${step.cue.number} · 錄音完結`) : step.title;
    $('#curation-quote').hidden = ['orientation','controls','verification','complete'].includes(step.kind);
    $('#curation-quote').textContent = step.cue?.quote || step.segment?.text || '';
    const type = $('#curation-type');
    type.className = `curation-type curation-type-${step.cue?.task || step.segment?.task || step.kind}`;
    type.textContent = step.cue ? `${step.cue.task ? `Task ${step.cue.task}` : '聆聽筆記'} · ${step.cue.finalDecision ? '最後資料' : '暫記，Stage 4 再核對'}` : step.segment ? `${step.segment.task ? `Task ${step.segment.task}` : '聆聽語境'} · ${step.segment.role === 'rejected' ? '被更正／淘汰' : '逐段複核'}` : step.kind === 'complete' ? 'Stage 3 完成' : '聆聽流程';
    const explanation = $('#curation-explanation');
    explanation.replaceChildren();
    if (step.kind === 'orientation') {
      explanation.append(
        el('p','curation-process','原卷第 3 頁只有四個真實筆記欄。先按標題分流，不另造工作紙。'),
        el('p','','Jade Islands 的 facts／problems 只作聆聽筆記；商場欄支援 Task A，Golden Flower Island issues 欄支援 Task B。'),
        el('p','curation-caution','Task C 沒有錄音 cue；不要為了填滿任務而臆造錄音資料。')
      );
    } else if (step.kind === 'controls') {
      explanation.append(
        el('p','curation-process','「播放」從目前位置繼續；不會無故倒帶。'),
        el('p','','「Cue Replay」從答案前的核定位置重播，並在同一答案終點再次停下。時間軸停頓點會重播完整 cue interval。'),
        el('p','curation-caution','拖動時間軸到較後位置時，系統會立即補回所有已經過 cue 的筆記；錄音稿會標示目前句段，並可顯示繁體中文對照。')
      );
    } else if (step.cue) {
      explanation.append(el('p','curation-process',step.cue.explanationZh));
      if (step.cue.note) explanation.append(el('p','curation-generated-note',`寫入 ${podcast.listeningFields.find(field => field.id === step.cue.field)?.title}：${step.cue.note}`));
      if (step.cue.rejectedAlternatives.length) explanation.append(el('p','curation-caution',`已淘汰／更正：${step.cue.rejectedAlternatives.join('；')}`));
      explanation.append(el('p','curation-timing-note',`答案語句 ${fmtTime(step.cue.sourceStart)}–${fmtTime(step.cue.endpoint)}；Replay 從 ${fmtTime(step.cue.replayStart)} 開始。`));
    } else if (step.kind === 'verification') {
      explanation.append(el('p','curation-process','逐欄核對：每個答案是否放在正確欄目、是否保留最後決定、是否排除更正前資料。'));
      for (const field of podcast.listeningFields) {
        const generated = generatedForField(field.id);
        explanation.append(el('p','curation-verification-line',`${field.title}：${generated.length} 項系統筆記${generated.length ? ` · ${generated.join('；')}` : ''}`));
      }
    } else {
      pauseRequested = true;
      playbackRequestId += 1;
      audio.pause();
      cancelAnimationFrame(audioFrame);
      player.hidden = true;
      transcriptWindow.hidden = true;
      document.body.classList.remove('curation-podcast-active');
      explanation.append(
        el('p','curation-process','Stage 3 的 16 個 cue 和四個原卷筆記欄已完成；92 行英文錄音稿均附有繁體中文對照。'),
        el('p','','進度、已聽 cue、錄音位置、書籤和顯示設定已儲存在此瀏覽器。重新進入不會自動播放。'),
        el('p','curation-caution','Stage 4 和 Stage 5 仍未開始；本步不會揭示 Data File 細讀答案或任何寫作內容。')
      );
    }
    $('#curation-document-meta').hidden = true;
    $('#curation-revision-toggle').hidden = true;
    $('#curation-revision').hidden = true;
    $('#curation-task-controls').hidden = true;
    const helpText = $('#curation-help-text');
    helpText.replaceChildren(el('strong','',step.cue ? '先重播 cue，聽清楚最後關鍵詞，再比較更正前後資料。' : '依次完成 16 個聆聽 cue，再作最後筆記檢查。'));
    helpText.hidden = $('#curation-help').getAttribute('aria-expanded') !== 'true';
    $('#curation-bookmark').textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed',String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = step.index === 0;
    const allCuesHeard = state.heardCueIds.length === podcast.podcastCues.length;
    const verificationIndex = podcastSteps.findIndex(item => item.kind === 'verification');
    const completeIndex = podcastSteps.findIndex(item => item.kind === 'complete');
    const readyForVerification = allCuesHeard && podcastSteps.slice(0,verificationIndex).every(item => state.podcastCompletedIds.includes(item.id));
    const readyForCompletion = podcastSteps.slice(0,completeIndex).every(item => state.podcastCompletedIds.includes(item.id));
    $('#curation-next').disabled = typingCueId != null ||
      (step.cue && !state.heardCueIds.includes(step.cue.id)) ||
      (step.kind === 'verification' && !readyForVerification) ||
      (step.kind === 'complete' && (state.stage3Complete || !readyForCompletion));
    $('#curation-next').textContent = step.kind === 'complete' ? (state.stage3Complete ? 'Stage 3 已完成 ✓' : '完成 Stage 3 ✓') : step.index === podcastSteps.length - 1 ? '完成 Stage 3 ✓' : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    lesson.stages.forEach((item,index) => {
      const button = $(`[data-stage-id="${item.id}"]`,stage);
      const done = index === 0 ? state.stageComplete : index === 1 ? state.stage2Complete : index === 2 ? state.stage3Complete : index === 3 ? state.stage4Complete : false;
      button.disabled = index > 4;
      button.setAttribute('aria-current',index === 2 ? 'step' : 'false');
      button.classList.toggle('is-complete',done);
      $('.curation-stage-dot',button).textContent = done ? '✓' : String(index + 1);
      $('.curation-stage-status',button).textContent = index === 0 ? (done ? '完成' : '可直接開啟') : index === 1 ? (done ? '完成' : '可直接開啟') : index === 2 ? (done ? '完成' : `${step.index + 1}/${podcastSteps.length}`) : index === 3 ? (state.stage4Complete ? '完成' : '可直接開啟') : writingStageStatus();
    });
    $('#curation-reset').textContent = '重設 Part 3';
    dock.classList.toggle('is-complete',state.stage3Complete && step.kind === 'complete');
    if (focus) focusSource(step); else spotlight();
    persist(state.stage3Complete ? 'Stage 3 已完成；Stage 4 尚未開始。' : 'Stage 3 進度已自動儲存；重新進入不會自動播放。');
  }

  function syncDataAnnotations() {
    $$('.curation-data-inline').forEach(mark => mark.classList.remove('is-revealed','curation-data-current'));
    $$('.curation-data-container-current').forEach(node => {
      node.classList.remove('curation-data-container-current');
      delete node.dataset.curationDataCurrent;
    });
    $$('.curation-data-revealed').forEach(node => {
      node.classList.remove('curation-data-revealed','curation-data-A','curation-data-B','curation-data-C','curation-data-semantic','curation-data-hint','curation-data-noise','curation-data-current');
      delete node.dataset.curationDataLabel;
    });
    $$('.curation-data-current').forEach(node => node.classList.remove('curation-data-current'));
    $$('.curation-data-source-stamps').forEach(node => node.remove());
    const limit = current().index;
    const reachedSources = new Map();
    for (const step of dataSteps.slice(0,limit + 1)) {
      if (step.final || step.kind === 'route' || step.kind === 'return' || step.kind === 'review' || step.kind === 'podcast-reading') continue;
      if (step.inlineTargets?.length) step.inlineTargets.forEach(mark => mark.classList.add('is-revealed'));
      else if (step.target && step.matchMode === 'visual-authority') {
        step.target.classList.add('curation-data-revealed',`curation-data-${step.kind}`);
        step.target.dataset.curationDataLabel = step.kind === 'semantic' ? '語義' : step.kind === 'hint' ? '提示' : step.kind === 'noise' ? '不用' : `Task ${step.kind}`;
      }
      if (!reachedSources.has(step.sourceId)) reachedSources.set(step.sourceId,new Set());
      for (const task of step.tasks) reachedSources.get(step.sourceId).add(task);
    }
    for (const target of dataNoiseTargets) {
      // Rejections obey the same progressive boundary as accepted evidence.
      // Never expose later answers merely because Stage 4 is open or was
      // completed before the learner rewound to this step.
      const revealed = target.activeIndex >= 0 && target.activeIndex <= limit;
      for (const mark of target.inlineTargets) mark.classList.toggle('is-revealed',revealed);
      for (const visual of target.visualTargets) visual.classList.toggle('is-revealed',revealed);
    }
    syncTranscriptNoise();
    const step = current();
    if (step.inlineTargets?.length) {
      step.inlineTargets.forEach(mark => mark.classList.add('curation-data-current'));
      if (step.focusTarget) {
        step.focusTarget.classList.add('curation-data-container-current');
        step.focusTarget.dataset.curationDataCurrent = step.kind;
      }
    }
    else if (step.target && (step.matchMode === 'visual-authority' || step.kind === 'route' || step.kind === 'return' || step.kind === 'review' || step.kind === 'podcast-reading')) step.target.classList.add('curation-data-current');
    for (const [sourceId,tasks] of reachedSources) {
      const root = dataFile.sourceRoots.get(sourceId);
      if (!root || !tasks.size) continue;
      const stamp = el('span','curation-data-source-stamps');
      stamp.setAttribute('role','img');
      stamp.setAttribute('aria-label',[...tasks].map(task => `Task ${task}`).join('、'));
      for (const task of [...tasks]) stamp.append(el('i',`task-${task}`,task));
      root.prepend(stamp);
    }
  }

  function dataAnalysisCard(record) {
    const card = el('section','curation-analysis-card');
    card.dataset.recordId = record.id;
    const head = el('h3','',record.heading);
    const badges = el('p','curation-analysis-badges');
    badges.append(el('span',`curation-type-${record.type}`,record.typeLabel || `Type ${record.type}`));
    if (record.decision) badges.append(el('span','curation-decision',record.decision));
    card.append(head,badges);
    if (record.translation) { const translation = el('p','curation-translation',record.translation); translation.lang='zh-Hant'; card.append(translation); }
    const list = el('dl','curation-analysis-lines');
    for (const item of record.analysis) list.append(el('dt','',item.label),el('dd','',item.text));
    card.append(list);
    if (record.requiresParaphrase) card.append(el('p','curation-caution','使用時必須概括／轉述，不可照抄。'));
    return card;
  }

  function renderData(focus=true) {
    const step = current();
    player.hidden = true;
    transcriptWindow.hidden = true;
    document.body.classList.remove('curation-podcast-active');
    $('#curation-audio-progress').hidden = true;
    // Stage 4 is cumulative: reconstruct all heard Stage 3 notes even when the
    // page was loaded directly into Stage 4, then retain the completed Stage 1
    // marks and Stage 2 classification stamps alongside the new annotations.
    projectNotes();
    syncMarks();
    syncContracts();
    syncSourceStamps();
    syncDataAnnotations();
    $('#curation-data-tools').hidden = false;
    $('#curation-top-label').textContent = 'SUPER CURATION · 2017 B2 · PART 4';
    $('#curation-chapter-label').textContent = '4 · 逐句取證';
    $('#curation-chapter-scope').textContent = 'Stages 1–3 cumulative progress · Fact File · exact line-by-line evidence';
    $('#curation-step-count').textContent = `${step.index + 1} / ${dataSteps.length}`;
    $('#curation-completion-count').textContent = `${state.dataCompletedIds.length} 已完成`;
    const jumpLabel = step.title || step.quote;
    $('#curation-step-jump').textContent = `${step.index + 1}/${dataSteps.length} · ${jumpLabel.slice(0,25)}${jumpLabel.length > 25 ? '…' : ''}　⌄`;
    $('#curation-bookmark-jump').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤　⌄` : '選擇書籤　⌄';
    $('#curation-source').textContent = step.final ? 'PART 4 · FINAL AUDIT' : `DATA FILE 第 ${step.readerPage} 頁 · ${step.sourceId}`;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').hidden = step.final;
    $('#curation-quote').textContent = step.quote || '';
    const type = $('#curation-type');
    type.className = `curation-type curation-type-${step.kind}`;
    type.textContent = step.final ? 'Stage 4 完成核對' : step.kind === 'route' ? '來源路線 · 前往核對' : step.kind === 'return' ? '來源路線 · 返回原句' : step.kind === 'podcast-reading' ? `錄音論點閱讀 · Task ${step.cue.task}` : `${step.typeLabel || step.types.map(value => `Type ${value}`).join(' + ')}${step.tasks.length ? ` · ${step.tasks.map(task => `Task ${task}`).join(' + ')}` : ''}`;
    const explanation = $('#curation-explanation');
    explanation.replaceChildren();
    if (step.final) {
      const d = dataFile.diagnostics;
      explanation.append(
        el('p','curation-process',`Fact File 完整核對：${d.activeRecordUnits} 個逐句分析單位；未配對 0，歧義 0。`),
        el('p','',`${d.sourceUnitSteps} 個文件來源步驟；${d.podcastReadingSteps} 個錄音論點閱讀步驟；${d.duplicateUnitsMerged} 個重複分析單位已併入同一原句；${d.routePairs} 組來源來回路線。`),
        el('p','',`已移除 ${d.removedPreludeSteps} 個前置步驟；Situation、聆聽筆記及 Boss Letter 已在 Stages 1-3 處理，不會在 Fact File 重複。`),
        el('p','curation-process','Stage 5 已實作；完成本步後可進入三篇寫作。')
      );
    } else if (step.kind === 'podcast-reading') {
      explanation.append(
        el('p','curation-process','Stage 3 已把這個內容點寫入原卷筆記欄；現在於 Stage 4 閱讀原句、核對用途，並把可用論點轉入證據庫。'),
        el('p','curation-generated-note',`Stage 3 筆記：${step.cue.note}`),
        el('p','',step.translation)
      );
      if (step.cue.rejectedAlternatives?.length) explanation.append(el('p','curation-caution',`已淘汰／更正：${step.cue.rejectedAlternatives.join('；')}`));
      if (!step.cue.finalDecision) explanation.append(el('p','curation-caution','這是錄音中的原方案／承諾，須與本閱讀線的文件證據一併核對，不可當成最終設計細節。'));
      explanation.append(el('p','curation-bank-result',`證據庫：加入 Task ${step.cue.task}，供 Stage 5 選用。`));
    } else if (step.kind === 'review') {
      const field = podcast.listeningFields.find(item => item.id === step.reviewField);
      const notes = field ? generatedForField(field.id) : [];
      explanation.append(
        el('p','curation-process',step.translation),
        el('p','',notes.length ? `Stage 3 已保存筆記：${notes.join('；')}` : '這個欄目目前沒有已保存的 cue 筆記；本步不會補寫或臆測。'),
        el('p','curation-process','這是累積回看邊界；不重播錄音、不改寫 Stage 3，也不自動加入新證據。')
      );
    } else if (step.kind === 'route' || step.kind === 'return') {
      explanation.append(el('p','curation-process',step.translation),el('p','',step.kind === 'route' ? '先查看相連來源，再按下一步返回原句。' : '已回到觸發路線的原句；繼續按原卷次序閱讀。'));
    } else {
      for (const record of step.records) explanation.append(dataAnalysisCard(record));
      if (step.addToBank) explanation.append(el('p','curation-bank-result',`證據庫：加入 ${step.bankEntries.map(item => `Task ${item.task}`).join('、')}。`));
      else explanation.append(el('p','curation-bank-result is-excluded','證據庫：不加入；只保留語境、更新、行政提示或淘汰判斷。'));
    }
    const meta = $('#curation-document-meta');
    meta.replaceChildren();
    meta.hidden = step.final;
    if (!step.final) {
      const source = step.source;
      const revision = state.dataClassificationRevisions[step.sourceId];
      const reachedTasks = new Set(dataSteps.slice(0,step.index + 1).filter(item => item.sourceId === step.sourceId && !['route','return','review'].includes(item.kind)).flatMap(item => item.tasks));
      const visibleRevisionTasks = [...new Set([...(revision?.originalTasks || []),...reachedTasks])].filter(task => 'ABC'.includes(task)).sort();
      for (const [label,value] of [['來源',source?.title],['閱讀線',step.routePhase ? `Task ${step.routePhase}` : null],['進入依據',step.entryAuthority || source?.entryAuthority],['文類',source?.type],['寫作者',source?.writer],['讀者',source?.audience],['日期',source?.date],['Part 2 原分類',revision?.originalTasks.length ? revision.originalTasks.map(task=>`Task ${task}`).join(' + ') : '閱讀前頁／行政'],['目前已核對關係',visibleRevisionTasks.length ? visibleRevisionTasks.map(task=>`Task ${task}`).join(' + ') : '不入任務證據'],['時間／更新',source?.chronology]]) if (value) meta.append(el('dt','',label),el('dd','',value));
    }
    $('#curation-revision-toggle').hidden = true;
    $('#curation-revision').hidden = true;
    $('#curation-task-controls').hidden = true;
    const helpText = $('#curation-help-text');
    helpText.replaceChildren(el('strong','',step.final ? '核對證據庫、更新表和來源路線後完成 Stage 4。' : '先看原句，再逐項讀完中文翻譯、類型、作答決定及四條完整分析。'));
    helpText.hidden = $('#curation-help').getAttribute('aria-expanded') !== 'true';
    $('#curation-bookmark').textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed',String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = step.index === 0;
    const remainingBeforeFinal = dataSteps.slice(0,-1).filter(item => !state.dataCompletedIds.includes(item.id)).length;
    $('#curation-next').disabled = step.final && (state.stage4Complete || remainingBeforeFinal > 0);
    $('#curation-next').textContent = step.final ? (state.stage4Complete ? 'Stage 4 已完成 ✓' : remainingBeforeFinal ? `尚有 ${remainingBeforeFinal} 步未完成` : '完成 Stage 4 ✓') : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    lesson.stages.forEach((item,index) => {
      const button = $(`[data-stage-id="${item.id}"]`,stage);
      const done = index === 0 ? state.stageComplete : index === 1 ? state.stage2Complete : index === 2 ? state.stage3Complete : index === 3 ? state.stage4Complete : false;
      button.disabled = index > 4;
      button.setAttribute('aria-current',index === 3 ? 'step' : 'false');
      button.classList.toggle('is-complete',done);
      $('.curation-stage-dot',button).textContent = done ? '✓' : String(index + 1);
      $('.curation-stage-status',button).textContent = index === 0 ? (done ? '完成' : `${state.completedIds.length}/${steps.length}`) : index === 1 ? (done ? '完成' : `${state.categoryCompletedIds.length}/${categories.length}`) : index === 2 ? (done ? '完成' : `${state.heardCueIds.length}/${podcast.podcastCues.length} cues`) : index === 3 ? (done ? '完成' : `${state.dataCompletedIds.length}/${dataSteps.length} 已完成`) : writingStageStatus();
    });
    $('#curation-reset').textContent = '重設 Part 4';
    dock.classList.toggle('is-complete',state.stage4Complete && step.final);
    if (!state.dataVisitedIds.includes(step.id)) state.dataVisitedIds.push(step.id);
    if (focus) focusSource(step); else spotlight();
    persist(state.stage4Complete ? 'Stage 4 已完成；可進入 Stage 5。' : 'Stage 4 進度、證據庫及分類修訂已儲存。');
  }

  function render(focus=true) {
    if (!state.open) return;
    if (isData()) { renderData(focus); return; }
    if (isPodcast()) { renderPodcast(focus); return; }
    player.hidden = true;
    transcriptWindow.hidden = true;
    document.body.classList.remove('curation-podcast-active');
    $('#curation-data-tools').hidden = true;
    const step = current();
    const categoryMode = isCategory();
    const sequence = currentSequence();
    const completed = categoryMode ? state.categoryCompletedIds.length : state.completedIds.length;
    syncMarks();
    syncContracts();
    syncSourceStamps();
    $('#curation-top-label').textContent = `SUPER CURATION · 2017 B2 · PART ${categoryMode ? '2' : '1'}`;
    $('#curation-chapter-label').textContent = categoryMode ? '2 · 資料分類' : '1 · 任務指示';
    $('#curation-chapter-scope').textContent = categoryMode ? 'Document title · Type · Writer · Date' : 'Situation · Boss email · QAB';
    $('#curation-step-count').textContent = `${step.index + 1} / ${sequence.length}`;
    $('#curation-completion-count').textContent = `${completed} 已完成`;
    const jumpLabel = categoryMode ? step.title : (step.quote || step.phrase || step.title);
    $('#curation-step-jump').textContent = `${step.index + 1}/${sequence.length} · ${jumpLabel.slice(0,25)}${jumpLabel.length > 25 ? '…' : ''}　⌄`;
    $('#curation-bookmark-jump').textContent = state.bookmarks.length ? `${state.bookmarks.length} 個書籤　⌄` : '選擇書籤　⌄';
    $('#curation-source').textContent = categoryMode ? (step.final ? 'PART 2 · COMPLETION' : `DATA FILE 第 ${step.page} 頁 · 原卷第 ${step.sourcePage} 頁`) : step.sourceJump ? `來源路線 · Data File 第 ${step.page} 頁` : `DATA FILE 第 ${step.sourcePage} 頁 · ${step.id}`;
    $('#curation-title').textContent = step.title;
    $('#curation-quote').textContent = categoryMode ? step.documentTitle : (step.quote || step.phrase || '');
    $('#curation-quote').hidden = categoryMode && step.final;
    $('#curation-type').textContent = categoryMode ? (step.final ? '暫定資料地圖完成' : '暫定分類 · 後續可修訂') : step.typeLabel || (step.sourceJump ? '來源路線' : '教學提示');
    $('#curation-type').className = `curation-type curation-type-${categoryMode ? (step.final ? 'complete' : 'route') : step.kind}`;
    const explanation = $('#curation-explanation');
    if (categoryMode) {
      explanation.replaceChildren(
        el('p','curation-process',step.initialExplanation),
        el('p','',step.verificationReminder),
        el('p','curation-caution',step.final ? 'Stage 3 尚未進入；本步不會顯示錄音答案或句子證據。' : '這是工作假設；文件相關，不代表其中每句都可直接使用。')
      );
    } else {
      explanation.replaceChildren(...step.explanation.map(text => el('p','',text)));
      if (step.sourceStatus === 'missing') explanation.append(el('p','curation-caution','來源缺失：Data File 第 11 頁及其原頁影像不在目前來源包內。'));
    }

    const meta = $('#curation-document-meta');
    meta.replaceChildren();
    meta.hidden = !categoryMode || step.final;
    if (categoryMode && !step.final) {
      for (const [label,value] of [['文類',step.documentType],['寫作者',step.writer],['預期讀者',step.intendedReader],['日期',step.date]]) meta.append(el('dt','',label),el('dd','',value));
    }
    const revisionToggle = $('#curation-revision-toggle');
    const revision = $('#curation-revision');
    revisionToggle.hidden = !categoryMode || step.final;
    if (!categoryMode || step.final) {
      revision.hidden = true;
      revisionToggle.setAttribute('aria-expanded','false');
    } else {
      const revisionOpen = revisionToggle.getAttribute('aria-expanded') === 'true';
      revision.hidden = !revisionOpen;
      revision.textContent = `${step.revisionGuidance} 可能的後續分類：${step.possibleFinalTasks.length ? step.possibleFinalTasks.map(task => `Task ${task}`).join(' + ') : '仍待確認'}。`;
      revisionToggle.textContent = revisionOpen ? '收起日後核對方向' : '顯示日後核對方向';
    }
    const taskControls = $('#curation-task-controls');
    taskControls.hidden = !categoryMode || step.final;
    if (categoryMode && !step.final) {
      const selection = state.categorySelections[step.id];
      $$('input',taskControls).forEach(input => { input.checked = input.value === 'uncertain' ? selection.uncertain : selection.currentTasks.includes(input.value); });
    }
    const helpText = $('#curation-help-text');
    helpText.replaceChildren(el('strong','',categoryMode ? step.risk : step.help));
    helpText.hidden = $('#curation-help').getAttribute('aria-expanded') !== 'true';
    $('#curation-bookmark').textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    $('#curation-bookmark').setAttribute('aria-pressed',String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = !categoryMode && step.index === 0;
    if (categoryMode) {
      const selection = step.final ? null : state.categorySelections[step.id];
      $('#curation-next').disabled = step.final ? state.stage2Complete : !(selection.currentTasks.length || selection.uncertain);
      $('#curation-next').textContent = step.final ? (state.stage2Complete ? 'Stage 2 已完成 ✓' : '完成 Stage 2 ✓') : '下一步 →';
    } else {
      $('#curation-next').disabled = false;
      $('#curation-next').textContent = step.final ? (state.stageComplete ? '前往 Stage 2 →' : '完成 Stage 1 並前往 Stage 2 →') : '下一步 →';
    }
    $('#curation-spotlight').checked = state.spotlight;
    lesson.stages.forEach((item,index) => {
      const button = $(`[data-stage-id="${item.id}"]`,stage);
      const active = index === (categoryMode ? 1 : 0);
      const done = index === 0 ? state.stageComplete : index === 1 ? state.stage2Complete : index === 2 ? state.stage3Complete : index === 3 ? state.stage4Complete : false;
      button.disabled = index > 4;
      button.setAttribute('aria-current',active ? 'step' : 'false');
      button.classList.toggle('is-complete',done);
      $('.curation-stage-dot',button).textContent = done ? '✓' : String(index + 1);
      $('.curation-stage-status',button).textContent = index === 0 ? (done ? '完成' : `${categoryMode ? (stepById.get(state.currentStepId)?.index ?? 0) + 1 : step.index + 1}/${steps.length}`) : index === 1 ? (done ? '完成' : categoryMode ? `${step.index + 1}/${categories.length}` : '未開始') : index === 2 ? (state.stage3Complete ? '完成' : '可直接開啟') : index === 3 ? (state.stage4Complete ? '完成' : '可直接開啟') : writingStageStatus();
    });
    $('#curation-reset').textContent = categoryMode ? '重設 Part 2' : '重設 Part 1';
    dock.classList.toggle('is-complete',(categoryMode ? state.stage2Complete : state.stageComplete) && step.final);
    if (focus) focusSource(step); else spotlight();
    persist(categoryMode && state.stage2Complete ? 'Part 2 已完成；可直接開啟 Stage 3。' : '進度已自動儲存在此瀏覽器');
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
      pauseRequested = true;
      playbackRequestId += 1;
      audio.pause();
      cancelAnimationFrame(audioFrame);
      history.scrollRestoration = 'auto';
      masks.forEach(mask => { mask.hidden = true; });
      routeArrow.setAttribute('hidden','');
      routeCallout.hidden = true;
      $$('.curation-current').forEach(node => node.classList.remove('curation-current'));
      persist('已儲存；可安全返回');
    }
  }

  function go(index) {
    pauseRequested = true;
    playbackRequestId += 1;
    audio.pause();
    cancelAnimationFrame(audioFrame);
    if (isData() && index < 0) {
      state.currentStage = 'podcast';
      state.podcastStepId = podcastSteps.at(-1).id;
    } else if (isPodcast() && index < 0) {
      state.currentStage = 'categorize';
      state.categoryStepId = categories.at(-1).id;
    } else if (isCategory() && index < 0) {
      state.currentStage = 'instruction';
    } else {
      const sequence = currentSequence();
      const step = sequence[Math.min(Math.max(index,0),sequence.length - 1)];
      if (isData()) state.dataStepId = step.id;
      else if (isPodcast()) {
        const previousIndex = current().index;
        state.podcastStepId = step.id;
        if (step.cue && step.index < previousIndex) {
          rewindToTime(step.cue.playbackStart);
          audio.currentTime = step.cue.playbackStart;
          state.audioCurrentTime = step.cue.playbackStart;
        }
      } else if (isCategory()) state.categoryStepId = step.id;
      else state.currentStepId = step.id;
    }
    $('#curation-help').setAttribute('aria-expanded','false');
    $('#curation-revision-toggle').setAttribute('aria-expanded','false');
    render();
  }

  function showPicker(mode) {
    const source = mode === 'bookmark' ? state.bookmarks.map(id => stepById.get(id) || categoryById.get(id) || podcastStepById.get(id) || dataStepById.get(id)).filter(Boolean) : currentSequence();
    $('#curation-picker-title').textContent = mode === 'bookmark' ? '已儲存的書籤' : `跳至 Part ${isData() ? '4' : isPodcast() ? '3' : isCategory() ? '2' : '1'} 步驟`;
    const list = $('#curation-picker-list');
    list.replaceChildren();
    for (const step of source) {
      const button = el('button','curation-picker-option');
      button.type = 'button';
      const quote = step.cue?.quote || step.segment?.text || step.quote || step.phrase || '';
      button.dataset.search = `${step.id} ${step.title} ${quote}`.toLocaleLowerCase();
      button.append(el('strong','',`${step.index + 1}. ${step.title}`),el('span','',quote || step.id));
      button.addEventListener('click',() => {
        picker.close();
        state.currentStage = dataStepById.has(step.id) ? 'data' : podcastStepById.has(step.id) ? 'podcast' : categoryById.has(step.id) ? 'categorize' : 'instruction';
        if (isData()) state.dataStepId = step.id;
        else if (isPodcast()) state.podcastStepId = step.id;
        else if (isCategory()) state.categoryStepId = step.id;
        else state.currentStepId = step.id;
        $('#curation-help').setAttribute('aria-expanded','false');
        $('#curation-revision-toggle').setAttribute('aria-expanded','false');
        render();
      });
      list.append(button);
    }
    if (!source.length) list.append(el('p','curation-picker-empty','暫時沒有書籤。'));
    $('#curation-picker-search').value = '';
    picker.showModal();
    $('#curation-picker-search').focus();
  }

  launch.addEventListener('click',() => setOpen(!state.open));
  $('#curation-close').addEventListener('click',() => setOpen(false));
  $('#curation-prev').addEventListener('click',() => go(current().index - 1));
  $('#curation-next').addEventListener('click',() => {
    const step = current();
    if (isData()) {
      if (step.final && dataSteps.slice(0,-1).some(item => !state.dataCompletedIds.includes(item.id))) return;
      if (!state.dataCompletedIds.includes(step.id)) state.dataCompletedIds.push(step.id);
      if (step.final) {
        state.stage4Complete = true;
        renderData(false);
        return;
      }
      state.dataStepId = dataSteps[Math.min(step.index + 1,dataSteps.length - 1)].id;
      render();
      return;
    }
    if (isPodcast()) {
      if (typingCueId || (step.cue && !state.heardCueIds.includes(step.cue.id))) return;
      const allCuesHeard = state.heardCueIds.length === podcast.podcastCues.length;
      const verificationIndex = podcastSteps.findIndex(item => item.kind === 'verification');
      const completeIndex = podcastSteps.findIndex(item => item.kind === 'complete');
      const readyForVerification = allCuesHeard && podcastSteps.slice(0,verificationIndex).every(item => state.podcastCompletedIds.includes(item.id));
      const readyForCompletion = podcastSteps.slice(0,completeIndex).every(item => state.podcastCompletedIds.includes(item.id));
      if (step.kind === 'verification' && !readyForVerification) return;
      if (step.kind === 'complete' && !readyForCompletion) return;
      if (!state.podcastCompletedIds.includes(step.id)) state.podcastCompletedIds.push(step.id);
      if (step.kind === 'complete') {
        state.stage3Complete = true;
        pauseRequested = true;
        playbackRequestId += 1;
        audio.pause();
        renderPodcast(false);
        return;
      }
      const next = podcastSteps[Math.min(step.index + 1,podcastSteps.length - 1)];
      state.podcastStepId = next.id;
      render();
      if (next.cue && (step.kind === 'controls' || step.cue)) {
        if (step.kind === 'controls') {
          audio.currentTime = podcast.programmeStart;
          state.audioCurrentTime = podcast.programmeStart;
        }
        replayCueId = null;
        armForPlayback();
        requestAudioPlay('請按播放器的「播放」開始。');
      }
      return;
    }
    const completed = isCategory() ? state.categoryCompletedIds : state.completedIds;
    if (!completed.includes(step.id)) completed.push(step.id);
    if (isCategory() && step.final) {
      state.stage2Complete = true;
      render(false);
      return;
    }
    if (!isCategory() && step.final) {
      state.stageComplete = true;
      state.currentStage = 'categorize';
      render();
      return;
    }
    go(step.index + 1);
  });
  $('#curation-bookmark').addEventListener('click',() => {
    const id = current().id;
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks,id];
    render(false);
  });
  $('#curation-help').addEventListener('click',event => {
    const expanded = event.currentTarget.getAttribute('aria-expanded') !== 'true';
    event.currentTarget.setAttribute('aria-expanded',String(expanded));
    $('#curation-help-text').hidden = !expanded;
  });
  $('#curation-revision-toggle').addEventListener('click',event => {
    const expanded = event.currentTarget.getAttribute('aria-expanded') !== 'true';
    event.currentTarget.setAttribute('aria-expanded',String(expanded));
    render(false);
  });
  $('#curation-task-controls').addEventListener('change',event => {
    if (!isCategory() || current().final || event.target.type !== 'checkbox') return;
    const selection = state.categorySelections[current().id];
    if (event.target.value === 'uncertain') {
      selection.uncertain = event.target.checked;
      if (selection.uncertain) selection.currentTasks = [];
    } else {
      selection.currentTasks = event.target.checked ? [...new Set([...selection.currentTasks,event.target.value])].sort() : selection.currentTasks.filter(task => task !== event.target.value);
      selection.uncertain = selection.currentTasks.length === 0;
    }
    selection.updated = Date.now();
    render(false);
  });
  $('#curation-data-tools').addEventListener('click',event => {
    if (!isData()) return;
    const task = event.target.closest('[data-data-task]')?.dataset.dataTask;
    const revision = event.target.closest('[data-data-status]');
    const predicate = task ? step => step.tasks?.includes(task) : revision ? step => step.obsolete || step.replacesEarlier || step.updatesLater : null;
    if (!predicate) return;
    const after = dataSteps.slice(current().index + 1).find(predicate) || dataSteps.find(predicate);
    if (after) { state.dataStepId = after.id; render(); }
  });
  bank.addEventListener('click',event => {
    const button = event.target.closest('[data-data-step]');
    if (!button || !dataStepById.has(button.dataset.dataStep)) return;
    state.currentStage = 'data';
    state.dataStepId = button.dataset.dataStep;
    render();
  });
  $('#curation-spotlight').addEventListener('change',event => {
    state.spotlight = event.target.checked;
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
  $('#curation-reset').addEventListener('click',() => {
    if (isData()) {
      if (!confirm('重設 2017 B2 Part 4 的逐句進度、證據庫、路線和 Part 4 書籤？Parts 1–3 會保留。')) return;
      state.dataStepId = dataSteps[0].id;
      state.dataCompletedIds = [];
      state.dataVisitedIds = [];
      state.stage4Complete = false;
      state.bookmarks = state.bookmarks.filter(id => !dataStepById.has(id));
      render();
    } else if (isPodcast()) {
      if (!confirm('重設 2017 B2 Part 3 的 cue、錄音位置、系統筆記和 Part 3 書籤？你自行輸入的筆記會保留。')) return;
      pauseRequested = true;
      playbackRequestId += 1;
      audio.pause();
      cancelTyping(false);
      const fresh = blankState();
      state.podcastStepId = fresh.podcastStepId;
      state.podcastCompletedIds = [];
      state.heardCueIds = [];
      state.generatedNotes = fresh.generatedNotes;
      state.audioCurrentTime = podcast.programmeStart;
      state.stage3Complete = false;
      state.bookmarks = state.bookmarks.filter(id => !podcastStepById.has(id));
      audio.currentTime = podcast.programmeStart;
      projectNotes();
      render();
    } else if (isCategory()) {
      if (!confirm('重設 2017 B2 Part 2 的分類、進度和 Part 2 書籤？Part 1 會保留。')) return;
      const fresh = blankState();
      state.categoryStepId = fresh.categoryStepId;
      state.categoryCompletedIds = fresh.categoryCompletedIds;
      state.categorySelections = fresh.categorySelections;
      state.stage2Complete = false;
      state.bookmarks = state.bookmarks.filter(id => !categoryById.has(id));
      state.open = true;
      render();
    } else {
      if (!confirm('重設 2017 B2 Part 1 及其後的 Part 2 進度、書籤和聚光燈設定？')) return;
      state = blankState();
      state.open = true;
      render();
    }
  });

  audioPlay.addEventListener('click',() => {
    if (!isPodcast()) return;
    if (!audio.paused || !pauseRequested) {
      pauseRequested = true;
      playbackRequestId += 1;
      audio.pause();
      cancelAnimationFrame(audioFrame);
      $('#curation-audio-status').textContent = '已暫停';
      syncPlayer();
      persist('錄音已暫停。');
      return;
    }
    if (audio.currentTime >= podcast.programmeEnd - .02) {
      $('#curation-audio-status').textContent = '已到節目結尾；請用 Cue Replay 或時間軸選擇重溫位置。';
      return;
    }
    replayCueId = null;
    armForPlayback();
    requestAudioPlay('瀏覽器未能播放；請再按一次。');
  });
  audioReplay.addEventListener('click',() => {
    const step = current();
    const cue = step.cue || podcast.podcastCues.find(item => item.endpoint > audio.currentTime + .02) || podcast.podcastCues.at(-1);
    playCue(cue,false);
  });
  audioPins.addEventListener('click',() => {
    state.showCuePins = !state.showCuePins;
    cuePins.hidden = !state.showCuePins;
    audioPins.setAttribute('aria-pressed',String(state.showCuePins));
    audioPins.textContent = state.showCuePins ? '隱藏停頓點' : '顯示停頓點';
    persist();
  });
  audioSpeed.addEventListener('change',() => {
    const rate = Number(audioSpeed.value);
    state.playbackRate = [0.75,1,1.25,1.5,1.75,2].includes(rate) ? rate : 1;
    audio.playbackRate = state.playbackRate;
    persist(`播放速度：${state.playbackRate}×`);
  });
  audioSeek.addEventListener('input',() => {
    pauseRequested = true;
    playbackRequestId += 1;
    audio.pause();
    $('#curation-audio-time').textContent = `${fmtTime(Number(audioSeek.value))} / ${fmtTime(podcast.programmeEnd)}`;
  });
  audioSeek.addEventListener('change',() => userSeek(Number(audioSeek.value)));
  cuePins.addEventListener('click',event => {
    const pin = event.target.closest('[data-pin-cue]');
    if (pin) playCue(cueById.get(pin.dataset.pinCue),true);
  });
  document.addEventListener('click',event => {
    const replay = event.target.closest?.('[data-replay-cue]');
    if (replay) { event.preventDefault(); playCue(cueById.get(replay.dataset.replayCue),false); }
  });
  transcriptBody.addEventListener('click',event => {
    const row = event.target.closest('.curation-transcript-row');
    if (row) userSeek(Number(row.dataset.start));
  });
  transcriptBody.addEventListener('keydown',event => {
    if (!['Enter',' '].includes(event.key)) return;
    const row = event.target.closest('.curation-transcript-row');
    if (row) { event.preventDefault(); userSeek(Number(row.dataset.start)); }
  });
  transcriptTranslate.addEventListener('click',() => {
    state.transcriptTranslation = !state.transcriptTranslation;
    syncTranscriptLanguage();
    persist(state.transcriptTranslation ? '已顯示繁體中文對照。' : '已隱藏繁體中文對照。');
  });
  audio.addEventListener('loadedmetadata',() => {
    audio.currentTime = state.audioCurrentTime;
    audio.playbackRate = state.playbackRate;
    audioSpeed.value = String(state.playbackRate);
    cuePins.hidden = !state.showCuePins;
    audioPins.setAttribute('aria-pressed',String(state.showCuePins));
    audioPins.textContent = state.showCuePins ? '隱藏停頓點' : '顯示停頓點';
    syncPlayer();
  });
  audio.addEventListener('play',() => {
    if (pauseRequested || !isPodcast() || completingCueId) { audio.pause(); return; }
    if (!armedCueId) armForPlayback();
    cancelAnimationFrame(audioFrame);
    audioFrame = requestAnimationFrame(audioLoop);
  });
  audio.addEventListener('pause',() => {
    cancelAnimationFrame(audioFrame);
    if (!typingCueId && !completingCueId) {
      const cue = current()?.cue;
      const stoppedAtCue = cue && state.heardCueIds.includes(cue.id) && Math.abs(audio.currentTime - cue.endpoint) < .12;
      $('#curation-audio-status').textContent = stoppedAtCue ? `Cue ${cue.number} 已停頓 · ${fmtTime(cue.endpoint)}` : '已暫停';
    }
    syncPlayer();
    persist();
  });
  audio.addEventListener('timeupdate',() => { syncPlayer(); checkBoundary(); });
  audio.addEventListener('error',() => {
    $('#curation-audio-status').textContent = '錄音未能載入；可閱讀錄音稿，但系統不會把 cue 標成已聽。';
    audioPlay.disabled = true;
    audioReplay.disabled = true;
  });

  const transcriptHead = $('.curation-transcript-window-head',transcriptWindow);
  let transcriptDrag = null;
  transcriptHead.addEventListener('pointerdown',event => {
    if (event.target.closest('button')) return;
    const rect = transcriptWindow.getBoundingClientRect();
    transcriptDrag = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};
    transcriptHead.setPointerCapture(event.pointerId);
  });
  transcriptHead.addEventListener('pointermove',event => {
    if (!transcriptDrag) return;
    const left = Math.max(8,Math.min(innerWidth - transcriptWindow.offsetWidth - 8,transcriptDrag.left + event.clientX - transcriptDrag.x));
    const top = Math.max(120,Math.min(innerHeight - 90,transcriptDrag.top + event.clientY - transcriptDrag.y));
    Object.assign(transcriptWindow.style,{left:`${left}px`,right:'auto',top:`${top}px`});
  });
  transcriptHead.addEventListener('pointerup',event => {
    transcriptDrag = null;
    transcriptHead.releasePointerCapture(event.pointerId);
  });

  stage.addEventListener('click',event => {
    const button = event.target.closest?.('[data-stage-id]');
    if (!button || button.disabled) return;
    pauseRequested = true;
    playbackRequestId += 1;
    audio.pause();
    state.currentStage = button.dataset.stageId === 'data' ? 'data' : button.dataset.stageId === 'podcast' ? 'podcast' : button.dataset.stageId === 'categorize' ? 'categorize' : 'instruction';
    $('#curation-help').setAttribute('aria-expanded','false');
    $('#curation-revision-toggle').setAttribute('aria-expanded','false');
    render();
  });

  document.addEventListener('click',event => {
    const mark = event.target.closest?.('.curation-mark');
    if (!state.open || isCategory() || isPodcast() || !mark) return;
    const step = stepById.get(mark.dataset.stepId);
    if (step) { event.preventDefault(); go(step.index); }
  },true);
  document.addEventListener('click',event => {
    const stamp = event.target.closest?.('.curation-category-stamps');
    if (!state.open || !stamp || !categoryById.has(stamp.dataset.categoryId)) return;
    event.preventDefault();
    state.currentStage = 'categorize';
    state.categoryStepId = stamp.dataset.categoryId;
    render();
  },true);
  document.addEventListener('keydown',event => {
    if (!state.open || ['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName)) return;
    if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); go(current().index - 1); }
    if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); $('#curation-next').click(); }
    if (event.key === 'Escape' && !picker.open) setOpen(false);
  });
  window.addEventListener('scroll',spotlight,{passive:true});
  window.addEventListener('resize',spotlight);
  document.addEventListener('DOMContentLoaded',() => {
    if (state.open && isData()) projectNotes();
  },{once:true});
  window.addEventListener('pageshow',() => {
    if (!state.open) return;
    render(false);
    // Reload form restoration can run after the end-of-body controller. Reapply
    // cumulative Stage 3 notes on the next frame so Stage 4 never shows stale
    // or blank note fields after a direct load.
    if (isData()) requestAnimationFrame(projectNotes);
  });

  if (new URLSearchParams(location.search).get('curation') === '1') state.open = true;
  setOpen(state.open);
})();
