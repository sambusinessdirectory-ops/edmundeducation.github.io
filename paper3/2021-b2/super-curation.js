(() => {
  'use strict';

  const lesson = window.EDMUND_2021_B2_SUPER_CURATION_PART1;
  const categoryLesson = window.EDMUND_2021_B2_SUPER_CURATION_PART2;
  const podcastLesson = window.EDMUND_2021_B2_SUPER_CURATION_PART3;
  const dataLesson = window.EDMUND_2021_B2_SUPER_CURATION_PART4;
  const writingLesson = window.EDMUND_2021_B2_SUPER_CURATION_PART5;
  const writingFlow = window.EDMUND_2021_B2_SUPER_CURATION_PART5_FLOW;
  const listeningTranscript = window.EDMUND_DSE_LISTENING_2021_TRANSCRIPT;
  const listeningTranslation = window.EDMUND_DSE_LISTENING_2021_TRANSCRIPT_ZH;
  const toolbar = document.querySelector('.toolbar');
  if (!lesson || !categoryLesson || !podcastLesson || !dataLesson || !writingLesson || !writingFlow || !listeningTranscript?.partB || !listeningTranslation?.translations || !toolbar || document.body.dataset.reader !== '2021-b2') return;

  const STORAGE = 'edmund-paper3-2021-b2-curation';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const clean = value => String(value || '').replace(/\s+/g, ' ').trim();
  const canonical = value => String(value || '').replace(/[’‘]/g, "'").replace(/[–—]/g, '-');
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Resolve source units by semantic text rather than by visual position.
  function exactText(root, selector, text) {
    return $$(selector, root).find(node => clean(node.textContent) === clean(text));
  }
  function startsWithText(root, selector, prefix) {
    return $$(selector, root).find(node => clean(node.textContent).startsWith(prefix));
  }
  const page4 = $('#page-4');
  const sourceRoots = {
    'letter-to': startsWithText(page4, '.email-headers > div', 'To:'),
    'letter-from': startsWithText(page4, '.email-headers > div', 'From:'),
    'letter-subject': startsWithText(page4, '.email-headers > div', 'Subject:'),
    'letter-sent': startsWithText(page4, '.email-headers > div', 'Sent:'),
    'letter-greeting': exactText(page4, '.email-content p[lang="en"]', 'Dear Nico,'),
    'three-things': exactText(page4, '.email-content p[lang="en"]', 'These are the three things that I’d like you to do in preparation for the Victoria Cup.'),
    'task-a-heading': exactText(page4, '.email-content p[lang="en"]', 'Volunteer Ball Kids'),
    'task-a-instruction': startsWithText(page4, '.email-content p[lang="en"]', 'We have decided to choose Changing Young Lives'),
    'task-a-requirements': startsWithText(page4, '.email-content p[lang="en"]', 'Why we didn’t choose them'),
    'task-a-route': startsWithText(page4, '.email-content p[lang="en"]', 'You may want to start by looking at the notice'),
    'task-b-heading': exactText(page4, '.email-content p[lang="en"]', 'Letter to the Editor from Ms. Singh'),
    'task-b-instruction': startsWithText(page4, '.email-content p[lang="en"]', 'You may have seen the letter to the editor'),
    'task-c-heading': exactText(page4, '.email-content p[lang="en"]', 'Email to PR Department about Promotional Poster'),
    'task-c-context': startsWithText(page4, '.email-content p[lang="en"]', 'Our promotional poster for the Victoria Cup has received criticism.'),
    'task-c-instruction': startsWithText(page4, '.email-content p[lang="en"]', 'Our promotional poster for the Victoria Cup has received criticism.'),
    'task-c-route': exactText(page4, '.email-content p[lang="en"]', 'You can start by looking at the Bon Accord News article.'),
    'letter-thanks': exactText(page4, '.email-content p[lang="en"]', 'Thanks again for your help.'),
    'letter-signature': exactText(page4, '.email-content p[lang="en"]', 'Anthony Au, Project Leader, Events Horizon'),
    'source-charity-notice': exactText($('#page-5'), 'h2', 'Volunteer opportunities notice sent to Hong Kong charities'),
    'source-singh-letter': exactText($('#page-7'), 'h2', 'Letter to the Editor of the Hong Kong Press & Journal from Ms. Geeta Singh'),
    'source-phone-transcript': exactText($('#page-8'), 'h2', 'Transcript of phone conversation between Sana Javed and Leon Barnes'),
    'source-bon-accord': startsWithText($('#page-9'), '.masthead', 'Bon Accord News article')
  };

  const sourceAudit = [];
  for (const [key, target] of Object.entries(sourceRoots)) if (!target) sourceAudit.push(`Missing target: ${key}`);
  const steps = lesson.steps.map((step, index) => ({...step, index, total:lesson.steps.length, root:sourceRoots[step.target]}));
  const stepById = new Map(steps.map(step => [step.id, step]));
  const categoryRoots = {
    'volunteer-notice': exactText($('#page-5'), 'h2', 'Volunteer opportunities notice sent to Hong Kong charities'),
    'charity-forms': exactText($('#page-5'), 'h2', 'Hong Kong Charity Google Forms'),
    'committee-minutes': exactText($('#page-6'), 'h2', 'Minutes of the Victoria Cup Committee meeting'),
    'singh-letter': exactText($('#page-7'), 'h2', 'Letter to the Editor of the Hong Kong Press & Journal from Ms. Geeta Singh'),
    'phone-transcript': exactText($('#page-8'), 'h2', 'Transcript of phone conversation between Sana Javed and Leon Barnes'),
    'bon-accord-news': startsWithText($('#page-9'), '.masthead', 'Bon Accord News article'),
    'summer-li-interview': startsWithText($('#page-10'), 'h2', 'Interview with singer Summer Li'),
    'listening-concerns-arrangements': exactText($('#page-3'), '.notes-form-body h3', 'Concerns about Tournament and Special Arrangements'),
    'listening-tickets': exactText($('#page-3'), '.notes-form-body h3', 'Tickets'),
    'listening-activity-day': exactText($('#page-3'), '.notes-form-body h3', 'Activity Day'),
    'listening-charities': exactText($('#page-3'), '.notes-form-body h3', 'Charities'),
    'listening-advertising': exactText($('#page-3'), '.notes-form-body h3', 'Advertising'),
    'listening-contact-details': exactText($('#page-3'), '.notes-form-body h3', 'Contact Details')
  };
  for (const [key, target] of Object.entries(categoryRoots)) if (!target) sourceAudit.push(`Missing category target: ${key}`);
  const categorySteps = categoryLesson.documents.map((entry, index) => ({...entry, index, total:categoryLesson.documents.length, targetNode:categoryRoots[entry.target]}));
  const categoryById = new Map(categorySteps.map(step => [step.id, step]));
  const podcastSteps = podcastLesson.steps.map(step => ({...step}));
  const podcastById = new Map(podcastSteps.map(step => [step.id, step]));
  const cueById = new Map(podcastLesson.cues.map(cue => [cue.id, cue]));
  const cueStepIndex = new Map(podcastSteps.filter(step => step.cueId).map(step => [step.cueId, step.index]));
  const fieldById = new Map(podcastLesson.fields.map(field => [field.id, field]));
  const usefulTurns = new Set(listeningTranslation.roles.useful);
  const irrelevantTurns = new Set(listeningTranslation.roles.irrelevant);
  const transcriptMarkKind = turn => {
    if (turn.role === 'irrelevant') return 'rejected';
    if (turn.role !== 'useful') return 'context';
    if (turn.number >= 39 && turn.number <= 98) return 'B';
    if (turn.number >= 99 && turn.number <= 121) return 'listening';
    if (turn.number >= 122 && turn.number <= 148) return 'A';
    if (turn.number >= 149 && turn.number <= 158) return 'C';
    if (turn.number >= 159 && turn.number <= 165) return 'listening';
    return 'context';
  };
  const transcriptTurns = listeningTranscript.partB.map((turn, index) => {
    const number = index + 1;
    const role = irrelevantTurns.has(number) ? 'irrelevant' : usefulTurns.has(number) ? 'useful' : 'context';
    const item = {...turn, id:`2021-turn-${String(number).padStart(3, '0')}`, index, number, translation:listeningTranslation.translations[index], role};
    return Object.freeze({...item, markKind:transcriptMarkKind(item)});
  });
  const transcriptById = new Map(transcriptTurns.map(turn => [turn.id, turn]));
  const podcastRoots = new Map(podcastLesson.fields.map(field => [field.id, $(`#page-3 textarea[data-note="${field.noteKey}"]`)]));
  for (const field of podcastLesson.fields) if (!podcastRoots.get(field.id)) sourceAudit.push(`Missing podcast field: ${field.id}`);
  const dataSteps = dataLesson.records.map((record, index) => ({...record, index, total:dataLesson.records.length, targetRoot:$(record.dom)}));
  const dataById = new Map(dataSteps.map(step => [step.id, step]));
  const dataSourceById = new Map(dataLesson.sources.map(source => [source.id, source]));
  const dataBankById = new Map(dataLesson.bank.map(entry => [entry.id, entry]));
  const writingSteps = writingFlow.steps.map((step, index) => ({...step, index, total:writingFlow.steps.length}));
  const writingById = new Map(writingSteps.map(step => [step.id, step]));
  const writingTaskFirst = new Map(['A','B','C'].map(task => [task, writingSteps.find(step => step.task === task && ['focus-unit','heading','salutation','closing'].includes(step.kind))]));
  const stageOrder = ['instruction','categorize','podcast','data','writing'];
  const stageDisplayTotals = Object.freeze({instruction:52,categorize:14,podcast:185,data:dataSteps.length,writing:writingSteps.length});
  for (const step of dataSteps) if (!step.targetRoot) sourceAudit.push(`Missing Stage 4 root: ${step.id} -> ${step.dom}`);

  const compactCanonical = value => canonical(String(value || '').normalize('NFKC')).replace(/[“”]/g, '"').toLowerCase().replace(/\s+/g, '');
  function compactTextMap(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('.translation,[lang="zh-Hant"]:not(html),.curation-data-source-stamp')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const map = [];
    let text = '';
    let node;
    while ((node = walker.nextNode())) {
      for (let offset = 0; offset < node.data.length; offset += 1) {
        const rendered = compactCanonical(node.data[offset]);
        if (!rendered) continue;
        for (const character of rendered) {
          text += character;
          map.push({node,offset});
        }
      }
    }
    return {text,map};
  }
  function markDataSegment(step, segment, segmentIndex) {
    const root = step.targetRoot;
    if (!root) return null;
    const needle = compactCanonical(segment);
    const {text,map} = compactTextMap(root);
    const starts = [];
    let cursor = 0;
    while (needle && cursor <= text.length) {
      const found = text.indexOf(needle, cursor);
      if (found < 0) break;
      starts.push(found);
      cursor = found + Math.max(1, needle.length);
    }
    if (starts.length !== 1) {
      sourceAudit.push(`${starts.length ? 'Ambiguous' : 'Missing'} Stage 4 phrase: ${step.id} -> ${segment}`);
      return null;
    }
    const start = map[starts[0]];
    const end = map[starts[0] + needle.length - 1];
    if (!start || !end) return null;
    const range = document.createRange();
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset + 1);
    const mark = el('mark', `curation-data-mark curation-data-type-${step.type}`);
    mark.dataset.evidenceId = step.id;
    mark.dataset.segment = String(segmentIndex);
    mark.dataset.tasks = step.tasks.join('');
    mark.tabIndex = -1;
    mark.setAttribute('aria-label', `${step.typeLabel}：${step.excerpt}`);
    try { range.surroundContents(mark); }
    catch {
      const fragment = range.extractContents();
      mark.append(fragment);
      range.insertNode(mark);
    }
    return mark;
  }
  for (const step of dataSteps) {
    step.markNodes = [];
    if (!step.visualTarget) for (const [index, segment] of step.matchCandidates.entries()) {
      const mark = markDataSegment(step, segment, index);
      if (mark) step.markNodes.push(mark);
    }
    if (step.visualTarget && step.type === 6 && step.targetRoot) {
      step.visualRejectionNode = el('span', 'curation-data-visual-rejection', step.excerpt);
      step.visualRejectionNode.hidden = true;
      step.visualRejectionNode.dataset.evidenceId = step.id;
      step.visualRejectionNode.setAttribute('aria-label', `Type 6 不採用：${step.excerpt}`);
      step.targetRoot.append(step.visualRejectionNode);
    }
    step.targetNode = step.markNodes[0] || step.targetRoot;
  }

  function markExactPhrase(step, annotation) {
    const text = step.root.textContent;
    const phrase = annotation.phrase;
    const start = canonical(text).indexOf(canonical(phrase));
    if (start < 0) {
      sourceAudit.push(`Missing annotation for ${step.id}: ${phrase}`);
      return null;
    }
    const walker = document.createTreeWalker(step.root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    let offset = 0;
    while ((node = walker.nextNode())) {
      nodes.push({node, start:offset, end:offset + node.length});
      offset += node.length;
    }
    const first = nodes.find(item => item.end > start);
    const last = nodes.find(item => item.end >= start + phrase.length);
    if (!first || !last) {
      sourceAudit.push(`Invalid annotation range for ${step.id}: ${phrase}`);
      return null;
    }
    const range = document.createRange();
    range.setStart(first.node, start - first.start);
    range.setEnd(last.node, start + phrase.length - last.start);
    const mark = el('mark', `curation-mark curation-mark-${annotation.kind}`);
    if (phrase.length <= 25) mark.classList.add('curation-short-phrase');
    mark.dataset.stepId = step.id;
    mark.dataset.stepIndex = String(step.index);
    if (annotation.point) mark.dataset.point = annotation.point;
    mark.tabIndex = 0;
    mark.setAttribute('role', 'button');
    mark.setAttribute('aria-label', `${step.index + 1}. ${step.title}`);
    if (step.task) mark.dataset.task = step.task;
    if (annotation.kind === 'noise') {
      const ink = el('span', 'curation-pen-line');
      ink.append(range.extractContents());
      mark.append(ink);
    } else mark.append(range.extractContents());
    range.insertNode(mark);
    return mark;
  }
  function prepareStep(step) {
    if (!step.root) return;
    step.targetNode = step.root;
    if (step.sourceJump) {
      step.root.dataset.curationRouteTarget = step.id;
      step.root.classList.add('curation-source-heading', 'curation-has-file-stamps');
      let stamps = $('.curation-file-stamps', step.root);
      if (!stamps) {
        stamps = el('span', 'curation-file-stamps');
        stamps.setAttribute('aria-label', '此來源頁的任務標記');
        step.root.prepend(stamps);
      }
      const stamp = el('span', `curation-file-stamp curation-file-stamp-${step.task}`, step.task);
      stamp.hidden = true;
      stamp.setAttribute('role', 'img');
      stamp.setAttribute('aria-label', `Task ${step.task} 來源頁標記`);
      stamps.append(stamp);
      step.stampNode = stamp;
      return;
    }
    step.markNodes = (step.marks || []).map(annotation => markExactPhrase(step, annotation)).filter(Boolean);
    if (!step.markNodes.length) sourceAudit.push(`No exact keyword marks for ${step.id}`);
    if (step.badge && step.task && step.root.matches('p[lang="en"]')) step.root.dataset.curationTask = step.task;
  }
  for (const step of steps) prepareStep(step);
  for (const step of categorySteps) {
    if (!step.targetNode) continue;
    step.targetNode.classList.add('curation-category-heading');
    if (step.targetNode.matches('#page-3 .notes-form-body h3')) {
      const label = el('span', 'curation-category-heading-label', clean(step.targetNode.textContent));
      step.targetNode.replaceChildren(label);
      step.labelNode = label;
    }
    const holder = el('span', 'curation-category-stamps');
    holder.hidden = true;
    holder.setAttribute('aria-label', '這份文件的暫定任務標記');
    step.targetNode.prepend(holder);
    step.stampHolder = holder;
  }

  const blankState = () => ({
    schema:lesson.storageSchema,
    sequenceVersion:categoryLesson.version,
    activeStage:'instruction',
    currentStepId:steps[0].id,
    completedIds:[],
    bookmarks:[],
    spotlight:true,
    helpOpen:false,
    stageComplete:false,
    categoryStepId:categorySteps[0].id,
    categoryCompletedIds:[],
    categoryChoices:{},
    categoryOriginalChoices:{},
    categoryStageComplete:false,
    podcastStateVersion:podcastLesson.stateVersion,
    podcastStepId:podcastSteps[0].id,
    podcastCompletedIds:[],
    podcastVisitedIds:[],
    heardCueIds:[],
    generatedNotes:{},
    transcriptReviews:[],
    podcastStageComplete:false,
    podcastSpeed:1,
    transcriptOpen:true,
    transcriptLanguage:'en',
    transcriptFollow:true,
    transcriptGeometry:null,
    pinsVisible:false,
    recordingClosingHeard:false,
    dataStateVersion:dataLesson.stateVersion,
    dataStepId:dataSteps[0].id,
    dataCompletedIds:[],
    dataVisitedIds:[],
    dataReachedEvidenceIds:[],
    dataBankIds:[],
    dataStageComplete:false,
    dataBankTask:'A',
    dataReturnStepId:null,
    dataRouteOriginId:null,
    writingStateVersion:writingFlow.stateVersion,
    writingStepId:writingSteps[0].id,
    writingTask:'A',
    writingCompletedIds:[],
    writingVisitedIds:[],
    writingUseEvents:{A:[],B:[],C:[]},
    writingHelpQuestions:{A:'',B:'',C:''},
    writingPreviewGeometry:null,
    writingStageComplete:false,
    open:false,
    updated:Date.now()
  });
  function sanitizeChoice(rawChoice) {
    if (!rawChoice || typeof rawChoice !== 'object') return null;
    const tasks = [...new Set((Array.isArray(rawChoice.tasks) ? rawChoice.tasks : []).filter(task => 'ABC'.includes(task)))].sort();
    return {tasks, excluded:rawChoice.excluded === true && tasks.length === 0};
  }
  function sanitize(raw) {
    const next = blankState();
    if (!raw || typeof raw !== 'object') return next;
    const validCompleted = Array.isArray(raw.completedIds) ? raw.completedIds.filter(id => stepById.has(id)) : [];
    next.completedIds = [...new Set(validCompleted)];
    next.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => stepById.has(id) || categoryById.has(id) || podcastById.has(id) || dataById.has(id) || writingById.has(id)))];
    if (stepById.has(raw.currentStepId)) next.currentStepId = raw.currentStepId;
    else if (next.completedIds.length) {
      const last = Math.max(...next.completedIds.map(id => stepById.get(id).index));
      next.currentStepId = steps[Math.min(last + 1, steps.length - 1)].id;
    }
    next.spotlight = raw.spotlight !== false;
    next.helpOpen = raw.helpOpen === true;
    next.stageComplete = raw.stageComplete === true && next.completedIds.includes(steps.at(-1).id);
    if (raw.sequenceVersion !== categoryLesson.version) next.bookmarks = next.bookmarks.filter(id => stepById.has(id));
    const legacyListeningId = '2021-category-listening-note-sheet';
    next.categoryCompletedIds = [...new Set((Array.isArray(raw.categoryCompletedIds) ? raw.categoryCompletedIds : []).filter(id => categoryById.has(id)))];
    if (categoryById.has(raw.categoryStepId)) next.categoryStepId = raw.categoryStepId;
    else if (raw.categoryStepId === legacyListeningId) next.categoryStepId = '2021-category-listening-concerns-arrangements';
    else if (next.categoryCompletedIds.length) {
      const last = Math.max(...next.categoryCompletedIds.map(id => categoryById.get(id).index));
      next.categoryStepId = categorySteps[Math.min(last + 1, categorySteps.length - 1)].id;
    }
    for (const field of ['categoryChoices','categoryOriginalChoices']) {
      if (!raw[field] || typeof raw[field] !== 'object') continue;
      for (const [id, value] of Object.entries(raw[field])) {
        if (!categoryById.has(id)) continue;
        const choice = sanitizeChoice(value);
        if (choice) next[field][id] = choice;
      }
    }
    next.categoryStageComplete = raw.categoryStageComplete === true && next.categoryCompletedIds.includes(categorySteps.at(-1).id);
    const podcastVersionMatches = raw.podcastStateVersion === podcastLesson.stateVersion;
    if (podcastVersionMatches) {
      next.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => podcastById.has(id)))];
      next.podcastVisitedIds = [...new Set((Array.isArray(raw.podcastVisitedIds) ? raw.podcastVisitedIds : []).filter(id => podcastById.has(id)))];
      next.heardCueIds = [...new Set((Array.isArray(raw.heardCueIds) ? raw.heardCueIds : []).filter(id => cueById.has(id)))];
      next.transcriptReviews = [...new Set((Array.isArray(raw.transcriptReviews) ? raw.transcriptReviews : []).filter(id => transcriptById.has(id)))];
      if (podcastById.has(raw.podcastStepId)) next.podcastStepId = raw.podcastStepId;
      else if (next.podcastCompletedIds.length) {
        const last = Math.max(...next.podcastCompletedIds.map(id => podcastById.get(id).index));
        next.podcastStepId = podcastSteps[Math.min(last + 1, podcastSteps.length - 1)].id;
      }
      if (raw.generatedNotes && typeof raw.generatedNotes === 'object') {
        for (const id of next.heardCueIds) next.generatedNotes[id] = clean(raw.generatedNotes[id]) || cueById.get(id).note;
      }
      next.podcastStageComplete = raw.podcastStageComplete === true && next.podcastCompletedIds.includes(podcastSteps.at(-1).id);
      next.podcastSpeed = [0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3].includes(Number(raw.podcastSpeed)) ? Number(raw.podcastSpeed) : 1;
      next.transcriptOpen = raw.transcriptOpen !== false;
      next.transcriptLanguage = raw.transcriptLanguage === 'zh-Hant' ? 'zh-Hant' : 'en';
      next.transcriptFollow = raw.transcriptFollow !== false;
      if (raw.transcriptGeometry && typeof raw.transcriptGeometry === 'object') {
        const {left,top,width,height} = raw.transcriptGeometry;
        if ([left,top,width,height].every(Number.isFinite)) next.transcriptGeometry = {left,top,width,height};
      }
      next.pinsVisible = raw.pinsVisible === true;
      next.recordingClosingHeard = raw.recordingClosingHeard === true;
    } else {
      next.bookmarks = next.bookmarks.filter(id => !podcastById.has(id));
      // V1 → V2 migration: cue IDs and generated answers are stable, while the
      // new one-turn-per-step transcript review is intentionally incomplete.
      next.heardCueIds = [...new Set((Array.isArray(raw.heardCueIds) ? raw.heardCueIds : []).filter(id => cueById.has(id)))];
      if (raw.generatedNotes && typeof raw.generatedNotes === 'object') {
        for (const id of next.heardCueIds) next.generatedNotes[id] = clean(raw.generatedNotes[id]) || cueById.get(id).note;
      }
      next.podcastCompletedIds = [...new Set((Array.isArray(raw.podcastCompletedIds) ? raw.podcastCompletedIds : []).filter(id => podcastById.has(id) && id !== '2021-podcast-stage-complete'))];
      next.recordingClosingHeard = raw.recordingClosingHeard === true;
      next.podcastStepId = raw.podcastStageComplete && next.recordingClosingHeard ? podcastSteps.find(step => step.kind === 'transcript').id : podcastById.has(raw.podcastStepId) ? raw.podcastStepId : podcastSteps[0].id;
      next.podcastSpeed = [0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3].includes(Number(raw.podcastSpeed)) ? Number(raw.podcastSpeed) : 1;
      next.transcriptOpen = raw.transcriptOpen !== false;
    }
    const dataVersionMatches = raw.dataStateVersion === dataLesson.stateVersion;
    if (dataVersionMatches) {
      next.dataCompletedIds = [...new Set((Array.isArray(raw.dataCompletedIds) ? raw.dataCompletedIds : []).filter(id => dataById.has(id)))];
      next.dataVisitedIds = [...new Set((Array.isArray(raw.dataVisitedIds) ? raw.dataVisitedIds : []).filter(id => dataById.has(id)))];
      next.dataReachedEvidenceIds = [...new Set((Array.isArray(raw.dataReachedEvidenceIds) ? raw.dataReachedEvidenceIds : []).filter(id => dataById.has(id)))];
      next.dataBankIds = [...new Set((Array.isArray(raw.dataBankIds) ? raw.dataBankIds : []).filter(id => dataBankById.has(id)))];
      if (dataById.has(raw.dataStepId)) next.dataStepId = raw.dataStepId;
      else if (next.dataCompletedIds.length) {
        const last = Math.max(...next.dataCompletedIds.map(id => dataById.get(id).index));
        next.dataStepId = dataSteps[Math.min(last + 1, dataSteps.length - 1)].id;
      }
      next.dataStageComplete = raw.dataStageComplete === true && next.dataCompletedIds.includes(dataSteps.at(-1).id);
      next.dataBankTask = ['A','B','C'].includes(raw.dataBankTask) ? raw.dataBankTask : 'A';
      next.dataReturnStepId = dataById.has(raw.dataReturnStepId) ? raw.dataReturnStepId : null;
      next.dataRouteOriginId = dataById.has(raw.dataRouteOriginId) ? raw.dataRouteOriginId : null;
    } else {
      // Stage 4 v1 → v2 migration: preserve every stable authored source ID and
      // insert the new structural Podcast reviews without discarding progress.
      next.dataCompletedIds = [...new Set((Array.isArray(raw.dataCompletedIds) ? raw.dataCompletedIds : []).filter(id => dataById.has(id)))];
      next.dataVisitedIds = [...new Set((Array.isArray(raw.dataVisitedIds) ? raw.dataVisitedIds : []).filter(id => dataById.has(id)))];
      next.dataReachedEvidenceIds = [...new Set((Array.isArray(raw.dataReachedEvidenceIds) ? raw.dataReachedEvidenceIds : []).filter(id => dataById.has(id)))];
      next.dataBankIds = [...new Set((Array.isArray(raw.dataBankIds) ? raw.dataBankIds : []).filter(id => dataBankById.has(id)))];
      if (dataById.has(raw.dataStepId)) next.dataStepId = raw.dataStepId;
      const trustworthyComplete = raw.dataStageComplete === true && next.dataCompletedIds.includes('2021-data-stage-complete') && next.podcastStageComplete;
      if (trustworthyComplete) {
        const reviews = dataSteps.filter(step => step.kind === 'podcast-review');
        next.dataCompletedIds = [...new Set([...next.dataCompletedIds,...reviews.map(step => step.id)])];
        next.dataVisitedIds = [...new Set([...next.dataVisitedIds,...reviews.map(step => step.id)])];
        next.dataReachedEvidenceIds = [...new Set([...next.dataReachedEvidenceIds,...reviews.map(step => step.id)])];
        next.dataBankIds = [...new Set([...next.dataBankIds,...reviews.flatMap(step => step.bankEvidenceIds || [])])];
        next.dataStageComplete = true;
      }
      next.dataBankTask = ['A','B','C'].includes(raw.dataBankTask) ? raw.dataBankTask : 'A';
      next.dataReturnStepId = dataById.has(raw.dataReturnStepId) ? raw.dataReturnStepId : null;
      next.dataRouteOriginId = dataById.has(raw.dataRouteOriginId) ? raw.dataRouteOriginId : null;
    }

    const writingVersionMatches = raw.writingStateVersion === writingFlow.stateVersion;
    if (writingVersionMatches) {
      next.writingCompletedIds = [...new Set((Array.isArray(raw.writingCompletedIds) ? raw.writingCompletedIds : []).filter(id => writingById.has(id)))];
      next.writingVisitedIds = [...new Set((Array.isArray(raw.writingVisitedIds) ? raw.writingVisitedIds : []).filter(id => writingById.has(id)))];
      if (writingById.has(raw.writingStepId)) next.writingStepId = raw.writingStepId;
      else if (next.writingCompletedIds.length) {
        const last = Math.max(...next.writingCompletedIds.map(id => writingById.get(id).index));
        next.writingStepId = writingSteps[Math.min(last + 1, writingSteps.length - 1)].id;
      }
      next.writingTask = ['A','B','C'].includes(raw.writingTask) ? raw.writingTask : (writingById.get(next.writingStepId)?.task || 'A');
      for (const task of ['A','B','C']) {
        const events = raw.writingUseEvents?.[task];
        next.writingUseEvents[task] = [...new Set((Array.isArray(events) ? events : []).filter(id => {
          const step = writingById.get(id);
          return step?.task === task && step.kind === 'source-visit' && Array.isArray(step.evidenceIds) && step.evidenceIds.length;
        }))];
        next.writingHelpQuestions[task] = String(raw.writingHelpQuestions?.[task] || '').slice(0,1000);
      }
      if (raw.writingPreviewGeometry && typeof raw.writingPreviewGeometry === 'object') {
        const {left,top,width,height} = raw.writingPreviewGeometry;
        if ([left,top,width,height].every(Number.isFinite)) next.writingPreviewGeometry = {left,top,width,height};
      }
      next.writingStageComplete = raw.writingStageComplete === true && next.writingCompletedIds.includes(writingSteps.at(-1).id);
    } else next.bookmarks = next.bookmarks.filter(id => !writingById.has(id));
    next.activeStage = stageOrder.includes(raw.activeStage) ? raw.activeStage : 'instruction';
    next.open = raw.open === true;
    return next;
  }

  function preservePriorStages(targetStage, targetState) {
    const targetRank = stageOrder.indexOf(targetStage);
    if (targetRank >= 1) {
      targetState.completedIds = [...new Set([...targetState.completedIds, ...steps.map(step => step.id)])];
      targetState.stageComplete = true;
    }
    if (targetRank >= 2) {
      targetState.categoryCompletedIds = [...new Set([...targetState.categoryCompletedIds, ...categorySteps.map(step => step.id)])];
      for (const step of categorySteps) {
        const expected = {tasks:[...(step.initialTasks || [])], excluded:step.excluded === true};
        if (!targetState.categoryChoices[step.id]) targetState.categoryChoices[step.id] = expected;
        if (!targetState.categoryOriginalChoices[step.id]) targetState.categoryOriginalChoices[step.id] = {tasks:[...expected.tasks], excluded:expected.excluded};
      }
      targetState.categoryStageComplete = true;
    }
    if (targetRank >= 3) {
      targetState.podcastCompletedIds = [...new Set([...targetState.podcastCompletedIds, ...podcastSteps.map(step => step.id)])];
      targetState.podcastVisitedIds = [...new Set([...targetState.podcastVisitedIds, ...podcastSteps.map(step => step.id)])];
      targetState.heardCueIds = [...new Set([...targetState.heardCueIds, ...podcastLesson.cues.map(cue => cue.id)])];
      for (const cue of podcastLesson.cues) if (!targetState.generatedNotes[cue.id]) targetState.generatedNotes[cue.id] = cue.note;
      targetState.transcriptReviews = [...new Set([...targetState.transcriptReviews, ...transcriptTurns.map(turn => turn.id)])];
      targetState.recordingClosingHeard = true;
      targetState.podcastStageComplete = true;
    }
    if (targetRank >= 4) {
      const allDataIds = dataSteps.map(step => step.id);
      targetState.dataCompletedIds = [...new Set([...targetState.dataCompletedIds, ...allDataIds])];
      targetState.dataVisitedIds = [...new Set([...targetState.dataVisitedIds, ...allDataIds])];
      targetState.dataReachedEvidenceIds = [...new Set([...targetState.dataReachedEvidenceIds, ...allDataIds])];
      targetState.dataBankIds = [...new Set([...targetState.dataBankIds, ...dataLesson.bank.map(entry => entry.id)])];
      targetState.dataStageComplete = true;
    }
    targetState.updated = Date.now();
  }

  function stageDisplayProgress(stageId) {
    const total = stageDisplayTotals[stageId];
    if (stageId === 'instruction') return {count:state.stageComplete ? total : Math.min(total,state.completedIds.length),total};
    if (stageId === 'categorize') return {count:state.categoryStageComplete ? total : Math.min(total,state.categoryCompletedIds.length),total};
    if (stageId === 'podcast') return {count:state.podcastStageComplete ? total : Math.min(total,state.podcastCompletedIds.length),total};
    if (stageId === 'data') {
      if (state.activeStage === 'writing') return {count:total,total};
      return {count:Math.min(total,state.dataCompletedIds.length),total};
    }
    return {count:state.writingStageComplete ? total : Math.min(total,state.writingCompletedIds.length),total};
  }
  let state = blankState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) || 'null');
    if (saved?.schema === lesson.storageSchema) state = sanitize(saved.state);
  } catch {}
  preservePriorStages(state.activeStage,state);

  const launch = el('button', 'curation-launch', '✦ Super Curation');
  launch.type = 'button';
  launch.id = 'curation-toggle';
  launch.setAttribute('aria-pressed', 'false');
  toolbar.append(launch);

  const stage = el('nav', 'curation-stage');
  stage.id = 'curation-stage';
  stage.hidden = true;
  stage.setAttribute('aria-label', 'Super Curation 五個階段');
  stage.innerHTML = `<div class="curation-stage-line" aria-hidden="true"></div><div class="curation-stage-fill" aria-hidden="true"></div><div class="curation-stage-items">${lesson.stages.map((item, index) => `<button type="button" class="curation-stage-item${index === 0?' active':''}" data-stage="${item.id}" aria-disabled="false"${index === 0?' aria-current="step"':''}><span class="curation-stage-dot">${index + 1}</span><span class="curation-stage-label">${item.label}</span><small class="curation-stage-count">0/${stageDisplayTotals[item.id]}</small></button>`).join('')}</div>`;

  const dock = el('aside', 'curation-dock');
  dock.id = 'curation-dock';
  dock.hidden = true;
  dock.setAttribute('aria-label', 'Super Curation 教學卡');
  dock.innerHTML = `
    <header class="curation-top"><span class="curation-kicker" id="curation-kicker">SUPER CURATION · 2021 B2 · PART 1</span><button type="button" id="curation-close" aria-label="離開導覽">×</button></header>
    <div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div>
    <div class="curation-header"><p id="curation-chapter">先找身分、讀者、文類、必須內容、限制與指定來源。</p><button type="button" id="curation-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jumps"><label>跳至任何步驟<select id="curation-step-jump"></select></label><label>書籤<select id="curation-bookmark-jump"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-local-progress"><span id="curation-step-count"></span><progress id="curation-progress" min="0" max="${steps.length}" value="0"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><span id="curation-save-status" role="status">進度會自動儲存</span></div>
    <div class="curation-content"><p id="curation-source"></p><h2 id="curation-title"></h2><p id="curation-category-status" class="curation-category-status" hidden></p><blockquote id="curation-quote" lang="en"></blockquote><section class="curation-writing-analysis" id="curation-writing-analysis" hidden aria-labelledby="curation-writing-analysis-title"><header><h2 id="curation-writing-analysis-title">句式分析</h2><p>先看完整句子，再看句式如何配合內容、讀者及語氣。</p></header><div id="curation-writing-analysis-list"></div></section><dl id="curation-category-meta" class="curation-category-meta" hidden></dl><p id="curation-type"></p><div id="curation-points"></div><div id="curation-explanation"></div><div id="curation-extra-help" hidden></div></div><div id="curation-step-actions"></div>`;

  const contracts = el('aside', 'curation-contracts');
  contracts.id = 'curation-contracts';
  contracts.hidden = true;
  contracts.setAttribute('aria-label', '已辨認的 Task A、B、C 任務合約');
  contracts.innerHTML = `<div class="curation-contract-summary"><h2>三項任務合約</h2><p>只顯示已讀到的指示；不會提前提供 Data File 答案。</p><div class="curation-contract-groups">${['A','B','C'].map(task => `<section class="curation-contract curation-contract-${task}"><h3>Task ${task}<span data-contract-count="${task}">0</span></h3><ul data-contract-list="${task}"><li class="is-empty">尚未讀到</li></ul></section>`).join('')}</div></div><div class="curation-category-summary" hidden><h2>暫定資料分類</h2><p>只列已檢視文件或分欄；可在近讀後修正。</p>${['A','B','C','excluded'].map(task => `<section class="curation-category-group curation-category-group-${task}"><h3>${task === 'excluded' ? '不採用' : `Task ${task}`}<span data-category-count="${task}">0</span></h3><ul data-category-list="${task}"><li class="is-empty">尚未分類</li></ul></section>`).join('')}</div>`;

  const evidenceBank = el('aside', 'curation-evidence-bank');
  evidenceBank.id = 'curation-evidence-bank';
  evidenceBank.hidden = true;
  evidenceBank.setAttribute('aria-label', 'Stage 4 任務證據庫');
  evidenceBank.innerHTML = `<header><div><strong>Task 證據庫</strong><small>只列目前步驟已發現的可用證據</small></div><button type="button" id="curation-data-return" hidden>↩ 返回閱讀位置</button></header><div class="curation-bank-filters" role="group" aria-label="按任務篩選證據">${['A','B','C'].map(task => `<button type="button" data-bank-task="${task}" aria-pressed="${task === 'A'}">Task ${task}<span data-bank-count="${task}">0</span></button>`).join('')}</div><ol id="curation-bank-list"></ol>`;

  const writingWorkspace = el('main', 'curation-writing-workspace');
  writingWorkspace.id = 'curation-writing-workspace';
  writingWorkspace.hidden = true;
  writingWorkspace.setAttribute('aria-label', 'Stage 5 完整範文與句式分析');
  writingWorkspace.innerHTML = `
    <header class="curation-writing-head">
      <div><p class="curation-writing-eyebrow">STAGE 5 · FULL ESSAYS</p><h1>三篇完整範文與句式分析</h1><p id="curation-writing-status" role="status">完整範文一次顯示；句式分析以繁體中文說明。</p></div>
      <div class="curation-writing-tasks" role="tablist" aria-label="選擇寫作任務">${['A','B','C'].map(task => `<button type="button" role="tab" data-writing-task="${task}" aria-selected="${task === 'A'}">Task ${task}<small>${writingLesson.taskBriefs[task].wordGuide}</small></button>`).join('')}</div>
    </header>
    <section class="curation-writing-brief" id="curation-writing-brief" aria-labelledby="curation-writing-brief-title"><div><span id="curation-writing-task-number"></span><h2 id="curation-writing-brief-title"></h2><p id="curation-writing-purpose"></p></div><dl id="curation-writing-brief-meta"></dl></section>
    <section class="curation-writing-model" id="curation-writing-model" aria-labelledby="curation-writing-model-title">
      <header><h2 id="curation-writing-model-title"></h2><p id="curation-writing-model-words"></p></header>
      <article id="curation-writing-model-full" lang="en"></article>
    </section>`;
  const writingEvidenceBank = el('aside','curation-writing-bank');
  writingEvidenceBank.id = 'curation-writing-bank';
  writingEvidenceBank.hidden = true;
  writingEvidenceBank.setAttribute('aria-label','Stage 5 寫作證據庫');
  writingEvidenceBank.innerHTML = `<header><h2>寫作證據庫</h2><p>紅線表示這項內容已寫入範文；navy 線表示原始證據已被使用。</p></header><div class="curation-writing-bank-filters" role="tablist" aria-label="選擇寫作證據庫">${['A','B','C'].map(task => `<button type="button" role="tab" data-writing-bank-task="${task}" aria-selected="${task === 'A'}">Task ${task}<span data-writing-bank-count="${task}">0</span></button>`).join('')}</div><ol id="curation-writing-bank-list"></ol>`;
  const writingSourceWindow = el('aside','curation-writing-source-window');
  writingSourceWindow.id = 'curation-writing-source-window';
  writingSourceWindow.hidden = true;
  writingSourceWindow.setAttribute('role','dialog');
  writingSourceWindow.setAttribute('aria-modal','false');
  writingSourceWindow.setAttribute('aria-labelledby','curation-writing-source-title');
  writingSourceWindow.innerHTML = `<header class="curation-writing-source-head" id="curation-writing-source-drag"><div><strong id="curation-writing-source-title">原文</strong><small id="curation-writing-source-meta"></small></div><div class="curation-writing-source-tools"><button type="button" id="curation-writing-source-fit">重設位置</button><button type="button" id="curation-writing-source-close" aria-label="關閉原文視窗">×</button></div></header><div class="curation-writing-source-body" id="curation-writing-source-body" tabindex="0"></div>${['nw','ne','sw','se'].map(corner => `<span class="curation-resize-handle curation-resize-${corner}" data-resize="${corner}" aria-hidden="true"></span>`).join('')}`;
  const audioBar = el('aside', 'curation-podcast-player');
  audioBar.id = 'curation-podcast-player';
  audioBar.hidden = true;
  audioBar.setAttribute('aria-label', '2021 Part B 聆聽錄音控制');
  audioBar.innerHTML = `
    <span class="curation-player-title">會議錄音 · 2021 B2<small>顯示時間由正式會議開始計算</small></span>
    <button type="button" class="curation-player-button" id="curation-audio-play" aria-label="播放錄音">▶</button>
    <button type="button" class="curation-player-button secondary" id="curation-audio-replay" aria-label="重播目前答案段落">↺ 重播本段</button>
    <div class="curation-player-timeline"><div class="curation-pin-layer" id="curation-pin-layer" hidden aria-hidden="true"></div><input class="curation-player-seek" id="curation-audio-seek" type="range" aria-label="錄音進度" step="0.01"></div>
    <output class="curation-player-time" id="curation-audio-time">0:00 / 7:10</output>
    <select class="curation-player-speed" id="curation-audio-speed" aria-label="播放速度">${[0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3].map(rate => `<option value="${rate}">${rate}×</option>`).join('')}</select>
    <button type="button" class="curation-pin-toggle" id="curation-pin-toggle" aria-pressed="false">顯示停點</button>
    <p class="curation-player-status" id="curation-audio-status" role="status">錄音不會自動播放。</p>`;
  const audio = new Audio();
  audio.preload = 'metadata';
  audio.src = podcastLesson.recording.url;
  audio.setAttribute('aria-label', '2021 DSE Paper 3 Part B 會議錄音');
  const audioSeek = $('#curation-audio-seek', audioBar);
  audioSeek.min = String(podcastLesson.recording.guidedStart);
  audioSeek.max = String(podcastLesson.recording.guidedEnd);
  audioSeek.value = String(podcastLesson.recording.guidedStart);
  const pinLayer = $('#curation-pin-layer', audioBar);
  for (const stop of podcastLesson.stops) {
    const pin = el('span', 'curation-cue-pin');
    pin.dataset.stopId = stop.id;
    pin.style.left = `${((stop.endpoint - podcastLesson.recording.guidedStart) / podcastLesson.recording.guidedDuration) * 100}%`;
    pin.title = stop.closing ? '錄音結束' : `Cue ${stop.number}`;
    pinLayer.append(pin);
  }

  const transcriptWindow = el('aside', 'curation-transcript-window');
  transcriptWindow.id = 'curation-transcript-window';
  transcriptWindow.hidden = true;
  transcriptWindow.setAttribute('aria-label', '錄音雙語逐字稿');
  transcriptWindow.innerHTML = `<header class="curation-transcript-head" id="curation-transcript-drag"><div class="curation-transcript-head-title"><strong>錄音逐字稿</strong><small>English · 繁體中文</small></div><div class="curation-transcript-tools"><button type="button" id="curation-transcript-language" aria-pressed="false">顯示繁中</button><button type="button" id="curation-transcript-follow" aria-pressed="true">跟隨：開</button><button type="button" id="curation-transcript-fit">重設位置</button><button type="button" id="curation-transcript-toggle" aria-expanded="true">收起</button></div></header><div class="curation-transcript-body" id="curation-transcript-body" tabindex="0"></div>${['nw','ne','sw','se'].map(corner => `<span class="curation-resize-handle curation-resize-${corner}" data-resize="${corner}" aria-hidden="true"></span>`).join('')}`;
  const transcriptBody = $('#curation-transcript-body', transcriptWindow);
  const transcriptRows = new Map();
  for (const turn of transcriptTurns.filter(item => item.number >= 23 && item.number <= 168)) {
    const row = el('p', 'curation-transcript-turn');
    row.id = turn.id;
    row.dataset.start = String(turn.start);
    row.dataset.end = String(turn.end);
    row.dataset.role = turn.role;
    row.dataset.mark = turn.markKind;
    const speaker = el('span', 'curation-transcript-speaker', `${turn.speaker}:`);
    const copy = el('span', 'curation-transcript-copy');
    const textNode = el('span', 'curation-transcript-text', turn.text);
    const translationNode = el('span', 'curation-transcript-translation', turn.translation);
    copy.append(textNode, translationNode);
    row.append(speaker, copy);
    transcriptBody.append(row);
    transcriptRows.set(turn.id, {row, copy, textNode, translationNode, turn});
  }

  function clampTranscriptGeometry(geometry) {
    const margin = 8;
    const minWidth = Math.min(280, innerWidth - margin * 2);
    const minHeight = 220;
    const width = Math.max(minWidth, Math.min(geometry.width, innerWidth - margin * 2));
    const height = Math.max(minHeight, Math.min(geometry.height, innerHeight - 170));
    const left = Math.max(margin, Math.min(geometry.left, innerWidth - width - margin));
    const top = Math.max(150, Math.min(geometry.top, innerHeight - height - margin));
    return {left,top,width,height};
  }
  function fitTranscriptWindow(save = false) {
    if (innerWidth <= 620) {
      transcriptWindow.style.removeProperty('left');
      transcriptWindow.style.removeProperty('top');
      transcriptWindow.style.removeProperty('width');
      transcriptWindow.style.removeProperty('height');
      transcriptWindow.style.removeProperty('right');
      if (save) state.transcriptGeometry = null;
      return;
    }
    const geometry = clampTranscriptGeometry({left:innerWidth - 406,top:264,width:390,height:Math.min(620,innerHeight - 280)});
    Object.assign(transcriptWindow.style, {left:`${geometry.left}px`,top:`${geometry.top}px`,width:`${geometry.width}px`,height:`${geometry.height}px`,right:'auto'});
    if (save) state.transcriptGeometry = geometry;
  }
  function applyTranscriptGeometry() {
    if (!state.transcriptGeometry || innerWidth <= 620) { fitTranscriptWindow(false); return; }
    const geometry = clampTranscriptGeometry(state.transcriptGeometry);
    state.transcriptGeometry = geometry;
    Object.assign(transcriptWindow.style, {left:`${geometry.left}px`,top:`${geometry.top}px`,width:`${geometry.width}px`,height:`${geometry.height}px`,right:'auto'});
  }
  function beginTranscriptPointer(event, mode, corner = '') {
    if (event.button !== 0 || innerWidth <= 620 || event.target.closest('button')) return;
    event.preventDefault();
    const rect = transcriptWindow.getBoundingClientRect();
    const origin = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height};
    const move = moveEvent => {
      const dx = moveEvent.clientX - origin.x;
      const dy = moveEvent.clientY - origin.y;
      let geometry = {left:origin.left,top:origin.top,width:origin.width,height:origin.height};
      if (mode === 'move') { geometry.left += dx; geometry.top += dy; }
      else {
        if (corner.includes('e')) geometry.width += dx;
        if (corner.includes('s')) geometry.height += dy;
        if (corner.includes('w')) { geometry.left += dx; geometry.width -= dx; }
        if (corner.includes('n')) { geometry.top += dy; geometry.height -= dy; }
      }
      geometry = clampTranscriptGeometry(geometry);
      Object.assign(transcriptWindow.style, {left:`${geometry.left}px`,top:`${geometry.top}px`,width:`${geometry.width}px`,height:`${geometry.height}px`,right:'auto'});
      state.transcriptGeometry = geometry;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      persist('逐字稿視窗位置已儲存。');
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, {once:true});
  }

  let writingPreviewDismissedStepId = null;
  function clampWritingPreviewGeometry(geometry) {
    const margin = 8;
    const minWidth = Math.min(300,innerWidth - margin * 2);
    const minHeight = Math.min(220,innerHeight - 158);
    const width = Math.max(minWidth,Math.min(geometry.width,innerWidth - margin * 2));
    const height = Math.max(minHeight,Math.min(geometry.height,innerHeight - 158));
    const left = Math.max(margin,Math.min(geometry.left,innerWidth - width - margin));
    const top = Math.max(150,Math.min(geometry.top,innerHeight - height - margin));
    return {left,top,width,height};
  }
  function fitWritingPreviewWindow(save = false) {
    const margin = 12;
    const dockRect = dock.getBoundingClientRect();
    const leftBoundary = innerWidth > 700 ? Math.max(8,dockRect.right + 8) : 8;
    const width = Math.min(700,innerWidth - leftBoundary - 8);
    const preferredHeight = Math.min(680,innerHeight * (innerWidth <= 700 ? .52 : .68),innerHeight - 170);
    const focusStep = writingFocusStep(currentWriting());
    const focusNode = focusStep ? $(`[data-writing-focus-id="${focusStep.id}"]`,writingWorkspace) : null;
    const rect = focusNode?.getBoundingClientRect();
    const above = rect ? rect.top - 150 - margin : 0;
    const below = rect ? innerHeight - rect.bottom - margin - 8 : 0;
    let height = preferredHeight;
    let top = Math.max(150,innerHeight * .16);
    if (rect && Math.max(above,below) >= 220) {
      const useBelow = below >= above;
      height = Math.min(preferredHeight,useBelow ? below : above);
      top = useBelow ? rect.bottom + margin : rect.top - margin - height;
    }
    const left = leftBoundary;
    const geometry = clampWritingPreviewGeometry({left,top,width,height});
    Object.assign(writingSourceWindow.style,{left:`${geometry.left}px`,top:`${geometry.top}px`,width:`${geometry.width}px`,height:`${geometry.height}px`,right:'auto',bottom:'auto'});
    if (save) state.writingPreviewGeometry = geometry;
  }
  function applyWritingPreviewGeometry() {
    if (!state.writingPreviewGeometry) { fitWritingPreviewWindow(false); return; }
    const geometry = clampWritingPreviewGeometry(state.writingPreviewGeometry);
    state.writingPreviewGeometry = geometry;
    Object.assign(writingSourceWindow.style,{left:`${geometry.left}px`,top:`${geometry.top}px`,width:`${geometry.width}px`,height:`${geometry.height}px`,right:'auto',bottom:'auto'});
  }
  function beginWritingPreviewPointer(event,mode,corner = '') {
    if (event.button !== 0 || event.target.closest('button')) return;
    event.preventDefault();
    const rect = writingSourceWindow.getBoundingClientRect();
    const origin = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height};
    const move = moveEvent => {
      const dx = moveEvent.clientX - origin.x;
      const dy = moveEvent.clientY - origin.y;
      let geometry = {left:origin.left,top:origin.top,width:origin.width,height:origin.height};
      if (mode === 'move') { geometry.left += dx; geometry.top += dy; }
      else {
        if (corner.includes('e')) geometry.width += dx;
        if (corner.includes('s')) geometry.height += dy;
        if (corner.includes('w')) { geometry.left += dx; geometry.width -= dx; }
        if (corner.includes('n')) { geometry.top += dy; geometry.height -= dy; }
      }
      geometry = clampWritingPreviewGeometry(geometry);
      Object.assign(writingSourceWindow.style,{left:`${geometry.left}px`,top:`${geometry.top}px`,width:`${geometry.width}px`,height:`${geometry.height}px`,right:'auto',bottom:'auto'});
      state.writingPreviewGeometry = geometry;
    };
    const up = () => {
      window.removeEventListener('pointermove',move);
      window.removeEventListener('pointerup',up);
      persist('原文視窗位置已儲存。');
    };
    window.addEventListener('pointermove',move);
    window.addEventListener('pointerup',up,{once:true});
  }

  const masks = ['top','left','right','bottom'].map(side => {
    const mask = el('div', `curation-mask curation-mask-${side}`);
    mask.hidden = true;
    document.body.append(mask);
    return mask;
  });
  const routeArrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArrow.id = 'curation-route-arrow';
  routeArrow.setAttribute('aria-hidden', 'true');
  routeArrow.setAttribute('hidden', '');
  routeArrow.innerHTML = '<defs><marker id="curation-route-tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" marker-end="url(#curation-route-tip)"/>';
  const routeCallout = el('div', 'curation-route-callout');
  routeCallout.hidden = true;
  document.body.append(stage, dock, contracts, evidenceBank, writingWorkspace, writingEvidenceBank, writingSourceWindow, audioBar, transcriptWindow, routeArrow, routeCallout);

  const currentInstruction = () => stepById.get(state.currentStepId) || steps[0];
  const currentCategory = () => categoryById.get(state.categoryStepId) || categorySteps[0];
  const currentPodcast = () => podcastById.get(state.podcastStepId) || podcastSteps[0];
  const currentData = () => dataById.get(state.dataStepId) || dataSteps[0];
  const currentWriting = () => writingById.get(state.writingStepId) || writingSteps[0];
  const current = () => state.activeStage === 'writing' ? currentWriting() : state.activeStage === 'data' ? currentData() : state.activeStage === 'podcast' ? currentPodcast() : state.activeStage === 'categorize' ? currentCategory() : currentInstruction();
  const maxInstructionUnlocked = () => steps.length - 1;
  const maxCategoryUnlocked = () => categorySteps.length - 1;
  const maxPodcastUnlocked = () => podcastSteps.length - 1;
  const maxDataUnlocked = () => dataSteps.length - 1;
  const maxWritingUnlocked = () => writingSteps.length - 1;
  const maxUnlocked = () => state.activeStage === 'writing' ? maxWritingUnlocked() : state.activeStage === 'data' ? maxDataUnlocked() : state.activeStage === 'podcast' ? maxPodcastUnlocked() : state.activeStage === 'categorize' ? maxCategoryUnlocked() : maxInstructionUnlocked();
  const defaultCategoryChoice = step => ({tasks:[...step.initialTasks], excluded:step.excluded === true});
  const categoryChoice = step => state.categoryChoices[step.id] ? {tasks:[...state.categoryChoices[step.id].tasks], excluded:state.categoryChoices[step.id].excluded === true} : defaultCategoryChoice(step);
  const categoryChoiceValid = step => {
    const choice = categoryChoice(step);
    return choice.excluded || choice.tasks.length > 0;
  };
  function persist(status = '進度已自動儲存在此瀏覽器') {
    state.updated = Date.now();
    try {
      localStorage.setItem(STORAGE, JSON.stringify({schema:lesson.storageSchema, state}));
      $('#curation-save-status').textContent = status;
    } catch {
      $('#curation-save-status').textContent = '未能儲存；請保持頁面開啟。';
    }
  }

  const guidedStart = podcastLesson.recording.guidedStart;
  const guidedEnd = podcastLesson.recording.guidedEnd;
  let audioPositionInitialized = false;
  let playbackMode = 'normal';
  let armedCueId = null;
  let armedClosing = false;
  let boundaryLocked = false;
  let playbackFrame = 0;
  let noteTyping = false;
  let noteTypingTimer = 0;
  let programmaticNoteWrite = false;
  let renderedTranscriptTurnId = null;
  let renderedTranscriptReached = false;
  function dispatchNoteInput(textarea) {
    programmaticNoteWrite = true;
    textarea.dispatchEvent(new Event('input', {bubbles:true}));
    programmaticNoteWrite = false;
  }
  function cancelNoteTyping(message = '筆記動畫已取消；保留目前文字。') {
    if (!noteTyping) return;
    clearInterval(noteTypingTimer);
    noteTypingTimer = 0;
    noteTyping = false;
    $$('.curation-note-writing').forEach(node => node.classList.remove('curation-note-writing'));
    setAudioStatus(message, 'is-paused');
    const next = $('#curation-next');
    if (next) next.disabled = false;
  }

  const formatClock = seconds => {
    const value = Math.max(0, Number(seconds) || 0);
    const minutes = Math.floor(value / 60);
    return `${minutes}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
  };
  const currentCue = () => cueById.get(currentPodcast().cueId) || null;
  const cueIsVisibleAtStep = (cue, step = currentPodcast()) => (cueStepIndex.get(cue.id) ?? Infinity) <= step.index;
  const cueIsHeard = cue => state.heardCueIds.includes(cue.id);
  // Playback must stop at every chronological argument boundary. A cue may
  // already be revealed because the learner scrubbed forward or replayed it;
  // that prior state must never make normal playback skip its pause point.
  const nextCueBoundary = time => podcastLesson.cues.find(cue => cue.endpoint > time + 0.035) || null;
  const fieldTextarea = fieldId => podcastRoots.get(fieldId) || null;

  function projectGeneratedNotes(step = currentPodcast()) {
    for (const field of podcastLesson.fields) {
      const textarea = fieldTextarea(field.id);
      if (!textarea) continue;
      const fieldCues = podcastLesson.cues.filter(cue => cue.field === field.id);
      const knownGenerated = fieldCues
        .map(cue => state.generatedNotes[cue.id] || cue.note);
      const learnerLines = textarea.value ? textarea.value.split(/\r?\n/) : [];
      for (const generated of knownGenerated) {
        const index = learnerLines.findIndex(line => clean(line) === clean(generated) || (clean(line).length >= 4 && clean(generated).startsWith(clean(line))));
        if (index >= 0) learnerLines.splice(index, 1);
      }
      const visibleGenerated = fieldCues
        .filter(cue => cueIsHeard(cue))
        .map(cue => state.generatedNotes[cue.id] || cue.note);
      const merged = [...visibleGenerated, ...learnerLines];
      while (merged.length && merged.at(-1) === '') merged.pop();
      const value = merged.join('\n');
      if (textarea.value !== value) {
        textarea.value = value;
        dispatchNoteInput(textarea);
      }
      textarea.dataset.curationGeneratedCueIds = fieldCues.filter(cue => cueIsHeard(cue)).map(cue => cue.id).join(' ');
    }
  }

  function transcriptTargetsForStep(step = currentPodcast()) {
    if (step.kind === 'cue') {
      const cue = cueById.get(step.cueId);
      return cue && (cueIsHeard(cue) || playbackMode === 'replay') ? [cue.transcriptTarget, cue.confirmationTarget].filter(Boolean) : [];
    }
    if (step.kind === 'transcript') return [step.turnId];
    return [];
  }

  function maxVisibleHeardEndpoint(step = currentPodcast()) {
    if (step.kind === 'transcript' || step.kind === 'complete') return state.recordingClosingHeard ? guidedEnd : Math.max(guidedStart, ...podcastLesson.cues.filter(cueIsHeard).map(cue => cue.endpoint));
    return Math.max(guidedStart, ...podcastLesson.cues.filter(cue => cueIsHeard(cue) && cueIsVisibleAtStep(cue, step)).map(cue => cue.endpoint));
  }

  function transcriptTurnIsReached(turn, step = currentPodcast()) {
    const heardThrough = Math.max(maxVisibleHeardEndpoint(step), audioPositionInitialized ? audio.currentTime : guidedStart);
    return turn.end <= heardThrough + 0.02;
  }

  function syncTranscript({scrollTarget = false} = {}) {
    const step = currentPodcast();
    const targets = new Set(transcriptTargetsForStep(step));
    let currentRow = null;
    for (const {row, copy, textNode, translationNode, turn} of transcriptRows.values()) {
      const isCurrent = audioPositionInitialized && audio.currentTime > turn.start + 0.02 && audio.currentTime < turn.end;
      const reached = transcriptTurnIsReached(turn, step);
      row.classList.toggle('is-current', isCurrent);
      row.classList.toggle('is-target', targets.has(turn.id));
      row.classList.toggle('is-heard', reached);
      copy.classList.toggle('is-rejected', reached && turn.markKind === 'rejected');
      textNode.textContent = turn.text;
      translationNode.textContent = turn.translation;
      if (isCurrent) currentRow = row;
    }
    if (scrollTarget || (state.transcriptFollow && currentRow)) {
      const target = transcriptRows.get([...targets][0])?.row || currentRow;
      if (target) transcriptBody.scrollTo({top:Math.max(0, target.offsetTop - (transcriptBody.clientHeight - target.offsetHeight) / 2), behavior:reducedMotion() ? 'auto' : 'smooth'});
    }
  }

  function setAudioStatus(message, className = '') {
    const status = $('#curation-audio-status');
    status.textContent = message;
    status.className = `curation-player-status${className ? ` ${className}` : ''}`;
  }

  function syncPlayer() {
    const currentTime = audioPositionInitialized ? Math.min(guidedEnd, Math.max(guidedStart, audio.currentTime)) : guidedStart;
    audioSeek.value = String(currentTime);
    $('#curation-audio-time').textContent = `${formatClock(currentTime - guidedStart)} / ${formatClock(guidedEnd - guidedStart)}`;
    const playButton = $('#curation-audio-play');
    playButton.textContent = audio.paused ? '▶' : 'Ⅱ';
    playButton.setAttribute('aria-label', audio.paused ? '播放錄音' : '暫停錄音');
    for (const pin of $$('.curation-cue-pin', pinLayer)) {
      const stop = podcastLesson.stops.find(item => item.id === pin.dataset.stopId);
      pin.classList.toggle('is-heard', stop?.closing ? state.recordingClosingHeard : state.heardCueIds.includes(stop?.cueId));
      pin.classList.toggle('is-current', stop?.cueId === currentCue()?.id || (stop?.closing && currentPodcast().kind === 'verification'));
    }
    pinLayer.hidden = !state.pinsVisible;
    const pinToggle = $('#curation-pin-toggle');
    pinToggle.textContent = state.pinsVisible ? '隱藏停點' : '顯示停點';
    pinToggle.setAttribute('aria-pressed', String(state.pinsVisible));
    transcriptWindow.classList.toggle('show-translation', state.transcriptLanguage === 'zh-Hant');
    $('#curation-transcript-language').textContent = state.transcriptLanguage === 'zh-Hant' ? '隱藏繁中' : '顯示繁中';
    $('#curation-transcript-language').setAttribute('aria-pressed', String(state.transcriptLanguage === 'zh-Hant'));
    $('#curation-transcript-follow').textContent = `跟隨：${state.transcriptFollow ? '開' : '關'}`;
    $('#curation-transcript-follow').setAttribute('aria-pressed', String(state.transcriptFollow));
    syncTranscript();
  }

  function positionForPodcastStep(step = currentPodcast()) {
    if (step.kind === 'cue') return cueById.get(step.cueId)?.playbackStart ?? guidedStart;
    if (step.kind === 'verification' || step.kind === 'complete') return podcastLesson.cues.at(-1).endpoint;
    if (step.kind === 'transcript') return transcriptById.get(step.turnId)?.start ?? guidedEnd;
    return guidedStart;
  }

  function seekAudio(time) {
    const safe = Math.min(guidedEnd, Math.max(guidedStart, Number(time) || guidedStart));
    if (audio.readyState >= 1) {
      audio.currentTime = safe;
      audioPositionInitialized = true;
      syncPlayer();
    } else audio.dataset.pendingSeek = String(safe);
  }

  function pauseAudio(message = '錄音已暫停。') {
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    playbackFrame = 0;
    setAudioStatus(message, 'is-paused');
    syncPlayer();
  }

  function finishCue(cue) {
    if (boundaryLocked) return;
    boundaryLocked = true;
    audio.pause();
    audio.currentTime = cue.endpoint;
    const firstCompletion = !cueIsHeard(cue);
    if (firstCompletion) {
      state.heardCueIds.push(cue.id);
      state.generatedNotes[cue.id] = cue.note;
    }
    const cueIndex = cueStepIndex.get(cue.id);
    if (Number.isInteger(cueIndex)) state.podcastStepId = podcastSteps[cueIndex].id;
    const textarea = fieldTextarea(cue.field);
    projectGeneratedNotes();
    setAudioStatus(firstCompletion ? `Cue ${cue.number} 已到答案點；正在寫入筆記。` : `Cue ${cue.number} 重播已到答案點。`, 'is-paused');
    render(false);
    if (textarea && firstCompletion) typeGeneratedNote(cue, textarea);
    syncTranscript({scrollTarget:true});
    persist(`Cue ${cue.number} 已完成並儲存。`);
    armedCueId = null;
    setTimeout(() => { boundaryLocked = false; }, 0);
  }

  function typeGeneratedNote(cue, textarea) {
    clearInterval(noteTypingTimer);
    noteTyping = true;
    const fieldCues = podcastLesson.cues.filter(item => item.field === cue.field);
    const known = fieldCues.map(item => item.note).filter(Boolean);
    const learnerLines = textarea.value.split(/\r?\n/).filter(line => {
      const value = clean(line);
      if (!value) return false;
      return !known.some(note => clean(note) === value || (value.length >= 4 && clean(note).startsWith(value)));
    });
    const earlier = fieldCues.filter(item => item.id !== cue.id && cueIsHeard(item)).map(item => state.generatedNotes[item.id] || item.note);
    const base = [...earlier, ...learnerLines];
    let length = reducedMotion() ? cue.note.length : 0;
    const paint = () => {
      const partial = cue.note.slice(0, length);
      textarea.value = [...base, partial].filter(Boolean).join('\n');
      textarea.dataset.curationGeneratedCueIds = fieldCues.filter(cueIsHeard).map(item => item.id).join(' ');
      dispatchNoteInput(textarea);
      textarea.scrollTop = textarea.scrollHeight;
    };
    textarea.classList.add('curation-note-writing');
    textarea.focus({preventScroll:true});
    paint();
    const finish = () => {
      clearInterval(noteTypingTimer);
      noteTypingTimer = 0;
      noteTyping = false;
      textarea.value = [...base, cue.note].filter(Boolean).join('\n');
      textarea.classList.remove('curation-note-writing');
      dispatchNoteInput(textarea);
      setAudioStatus(`Cue ${cue.number} 已到答案點；筆記已完整寫入。`, 'is-paused');
      render(false);
      persist(`Cue ${cue.number} 已完成並儲存。`);
    };
    if (reducedMotion()) { finish(); return; }
    noteTypingTimer = setInterval(() => {
      length = Math.min(cue.note.length, length + 2);
      paint();
      if (length >= cue.note.length) finish();
    }, 28);
  }

  function finishClosing() {
    if (boundaryLocked || state.recordingClosingHeard) return;
    boundaryLocked = true;
    audio.pause();
    audio.currentTime = guidedEnd;
    state.recordingClosingHeard = true;
    armedClosing = false;
    setAudioStatus('正式會議錄音已播放完畢；可進入 Stage 3 完成頁。', 'is-paused');
    render(false);
    persist('錄音收尾已完成並儲存。');
    setTimeout(() => { boundaryLocked = false; }, 0);
  }

  function checkPlaybackBoundary() {
    if (audio.paused) return;
    const armedCue = cueById.get(armedCueId);
    if (armedCue && audio.currentTime >= armedCue.endpoint - 0.035) finishCue(armedCue);
    else if (armedClosing && audio.currentTime >= guidedEnd - 0.035) finishClosing();
    if (!audio.paused) playbackFrame = requestAnimationFrame(checkPlaybackBoundary);
  }

  async function startPlayback(mode = 'normal') {
    const cue = currentCue();
    playbackMode = mode;
    boundaryLocked = false;
    if (mode === 'replay' && cue) {
      seekAudio(cue.replayStart);
      armedCueId = cue.id;
      armedClosing = false;
      syncTranscript({scrollTarget:true});
    } else {
      const nextCue = nextCueBoundary(audio.currentTime);
      armedCueId = nextCue?.id || null;
      armedClosing = !nextCue && !state.recordingClosingHeard && audio.currentTime < guidedEnd - 0.035;
    }
    try {
      audio.playbackRate = state.podcastSpeed;
      await audio.play();
      const armedCue = cueById.get(armedCueId);
      setAudioStatus(mode === 'replay' && cue ? `正在重播 Cue ${cue.number}；會在答案點自動暫停。` : armedCue ? `正在正常播放；會在下一個答案點 Cue ${armedCue.number} 自動暫停。` : armedClosing ? '正在播放錄音收尾；會在會議終點自動暫停。' : '正在正常播放；不會自行倒帶。');
      cancelAnimationFrame(playbackFrame);
      playbackFrame = requestAnimationFrame(checkPlaybackBoundary);
      syncPlayer();
    } catch {
      setAudioStatus('瀏覽器未能開始播放；請再次按播放。', 'is-error');
    }
  }

  function reconcileTimelineToTime(time) {
    const safe = Math.min(guidedEnd, Math.max(guidedStart, Number(time) || guidedStart));
    const shouldBeHeard = podcastLesson.cues.filter(cue => cue.endpoint <= safe + 0.02);
    const shouldBeHeardIds = new Set(shouldBeHeard.map(cue => cue.id));
    const priorIds = new Set(state.heardCueIds);
    const closingHeard = safe >= guidedEnd - 0.02;
    const changed = closingHeard !== state.recordingClosingHeard || priorIds.size !== shouldBeHeardIds.size || [...priorIds].some(id => !shouldBeHeardIds.has(id));
    if (!changed) return false;

    state.heardCueIds = shouldBeHeard.map(cue => cue.id);
    for (const cue of podcastLesson.cues) {
      if (shouldBeHeardIds.has(cue.id)) state.generatedNotes[cue.id] = cue.note;
      else delete state.generatedNotes[cue.id];
    }
    state.recordingClosingHeard = closingHeard;
    state.podcastCompletedIds = state.podcastCompletedIds.filter(id => {
      const step = podcastById.get(id);
      if (!step) return false;
      if (step.kind === 'cue') return (cueById.get(step.cueId)?.endpoint ?? Infinity) <= safe + 0.02;
      if (step.kind === 'transcript') return (transcriptById.get(step.turnId)?.end ?? Infinity) <= safe + 0.02;
      return step.kind === 'orientation' || step.kind === 'controls';
    });
    state.transcriptReviews = state.transcriptReviews.filter(id => (transcriptById.get(id)?.end ?? Infinity) <= safe + 0.02);
    state.podcastStageComplete = false;
    projectGeneratedNotes(currentPodcast());
    return true;
  }

  function syncReveals(step) {
    for (const item of steps) {
      if (!item.targetNode || item.sourceJump) continue;
      const visible = item.index <= step.index;
      for (const mark of item.markNodes || []) {
        mark.classList.toggle('is-revealed', visible);
        mark.classList.toggle('is-current', item.id === step.id);
      }
    }
    for (const item of steps.filter(candidate => candidate.badge)) {
      item.root.classList.toggle('curation-task-revealed', item.index <= step.index);
    }
  }

  function syncFileStamps(step) {
    for (const item of steps) {
      if (!item.sourceJump || !item.stampNode) continue;
      const visible = item.index <= step.index;
      item.stampNode.hidden = !visible;
      item.stampNode.classList.toggle('is-persistent', visible && item.id !== step.id);
      item.stampNode.classList.remove('curation-file-stamp-enter');
      if (visible && item.id === step.id) {
        void item.stampNode.getBoundingClientRect();
        item.stampNode.classList.add('curation-file-stamp-enter');
      }
    }
  }

  function renderContracts(step) {
    const seen = {A:[], B:[], C:[]};
    for (const item of steps) {
      if (item.index > step.index || !item.task || !Array.isArray(item.contract)) continue;
      for (const line of item.contract) if (!seen[item.task].includes(line)) seen[item.task].push(line);
    }
    for (const task of ['A','B','C']) {
      const list = $(`[data-contract-list="${task}"]`);
      list.replaceChildren();
      if (!seen[task].length) list.append(el('li', 'is-empty', '尚未讀到'));
      else for (const line of seen[task]) list.append(el('li', '', line));
      $(`[data-contract-count="${task}"]`).textContent = String(seen[task].length);
    }
  }

  function renderJumps(step) {
    const activeSteps = state.activeStage === 'writing' ? writingSteps : state.activeStage === 'data' ? dataSteps : state.activeStage === 'podcast' ? podcastSteps : state.activeStage === 'categorize' ? categorySteps : steps;
    const activeMap = state.activeStage === 'writing' ? writingById : state.activeStage === 'data' ? dataById : state.activeStage === 'podcast' ? podcastById : state.activeStage === 'categorize' ? categoryById : stepById;
    const jump = $('#curation-step-jump');
    jump.replaceChildren();
    for (const item of activeSteps) {
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = item.id;
      option.selected = item.id === step.id;
      jump.append(option);
    }
    const bookmarks = $('#curation-bookmark-jump');
    bookmarks.replaceChildren(el('option', '', state.bookmarks.length ? '選擇書籤' : '暫無書籤'));
    bookmarks.firstElementChild.value = '';
    for (const id of state.bookmarks) {
      const item = activeMap.get(id);
      if (!item) continue;
      const option = el('option', '', `${item.index + 1}. ${item.title}`);
      option.value = id;
      bookmarks.append(option);
    }
  }

  function syncCategoryStamps(step) {
    for (const item of categorySteps) {
      if (!item.stampHolder) continue;
      const visible = item.index <= step.index;
      item.stampHolder.hidden = !visible;
      item.targetNode.classList.toggle('is-category-excluded', visible && categoryChoice(item).excluded);
      if (!visible) continue;
      const choice = categoryChoice(item);
      const selected = choice.excluded ? ['excluded'] : choice.tasks;
      const existing = $$('[data-category-stamp]', item.stampHolder).map(node => node.dataset.categoryStamp);
      if (existing.join('|') === selected.join('|')) continue;
      item.stampHolder.replaceChildren();
      for (const task of selected) {
        const label = task === 'excluded' ? '?' : task;
        const stamp = el('span', `curation-file-stamp curation-file-stamp-${task}`, label);
        stamp.dataset.categoryStamp = task;
        stamp.setAttribute('role', 'img');
        stamp.setAttribute('aria-label', task === 'excluded' ? '不採用分欄' : `暫定標記：Task ${task}`);
        if (item.id === step.id) stamp.classList.add('curation-file-stamp-enter');
        item.stampHolder.append(stamp);
      }
    }
  }

  function renderCategorySummary(step) {
    const grouped = {A:[], B:[], C:[], excluded:[]};
    for (const item of categorySteps.slice(0, step.index + 1)) {
      const choice = categoryChoice(item);
      if (choice.excluded) grouped.excluded.push(item);
      for (const task of choice.tasks) grouped[task].push(item);
    }
    for (const key of ['A','B','C','excluded']) {
      const list = $(`[data-category-list="${key}"]`);
      list.replaceChildren();
      if (!grouped[key].length) list.append(el('li', 'is-empty', '尚未分類'));
      else for (const item of grouped[key]) list.append(el('li', '', `P.${item.sourcePage} · ${item.title}`));
      $(`[data-category-count="${key}"]`).textContent = String(grouped[key].length);
    }
  }

  function renderStageRail() {
    const instruction = $('.curation-stage-item[data-stage="instruction"]');
    const categorize = $('.curation-stage-item[data-stage="categorize"]');
    const podcast = $('.curation-stage-item[data-stage="podcast"]');
    const data = $('.curation-stage-item[data-stage="data"]');
    const writing = $('.curation-stage-item[data-stage="writing"]');
    for (const button of $$('.curation-stage-item')) {
      const id = button.dataset.stage;
      const progress = stageDisplayProgress(id);
      const done = progress.count === progress.total;
      button.disabled = false;
      button.setAttribute('aria-disabled', 'false');
      button.classList.remove('locked');
      button.classList.toggle('done', done);
      button.classList.toggle('active', state.activeStage === id);
      button.toggleAttribute('aria-current', state.activeStage === id);
    }
    $('.curation-stage-dot', instruction).textContent = state.stageComplete ? '✓' : '1';
    $('.curation-stage-count', instruction).textContent = `${stageDisplayProgress('instruction').count}/${stageDisplayTotals.instruction}`;
    $('.curation-stage-dot', categorize).textContent = state.categoryStageComplete ? '✓' : '2';
    $('.curation-stage-count', categorize).textContent = `${stageDisplayProgress('categorize').count}/${stageDisplayTotals.categorize}`;
    $('.curation-stage-dot', podcast).textContent = state.podcastStageComplete ? '✓' : '3';
    $('.curation-stage-count', podcast).textContent = `${stageDisplayProgress('podcast').count}/${stageDisplayTotals.podcast}`;
    $('.curation-stage-dot', data).textContent = stageDisplayProgress('data').count === stageDisplayTotals.data ? '✓' : '4';
    $('.curation-stage-count', data).textContent = `${stageDisplayProgress('data').count}/${stageDisplayTotals.data}`;
    $('.curation-stage-dot', writing).textContent = state.writingStageComplete ? '✓' : '5';
    $('.curation-stage-count', writing).textContent = `${stageDisplayProgress('writing').count}/${stageDisplayTotals.writing}`;
    const progress = !state.stageComplete ? 0 : !state.categoryStageComplete ? (state.activeStage === 'categorize' ? 20 + ((currentCategory().index + 1) / categorySteps.length) * 20 : 20) : !state.podcastStageComplete ? (state.activeStage === 'podcast' ? 40 + ((currentPodcast().index + 1) / podcastSteps.length) * 20 : 40) : !state.dataStageComplete ? (state.activeStage === 'data' ? 60 + ((currentData().index + 1) / dataSteps.length) * 20 : 60) : state.writingStageComplete ? 100 : state.activeStage === 'writing' ? 80 + ((currentWriting().index + 1) / writingSteps.length) * 20 : 80;
    $('.curation-stage-fill').style.width = `${progress}%`;
  }

  function setMaskRect(mask, top, left, width, height) {
    Object.assign(mask.style, {top:`${Math.max(0,top)}px`, left:`${Math.max(0,left)}px`, width:`${Math.max(0,width)}px`, height:`${Math.max(0,height)}px`});
  }
  function spotlight() {
    const step = current();
    const target = step.targetNode;
    if (!state.open || !state.spotlight || !target?.isConnected) {
      masks.forEach(mask => { mask.hidden = true; });
      return;
    }
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const pad = 10;
    const left = Math.max(0, rect.left - pad);
    const top = Math.max(0, rect.top - pad);
    const right = Math.min(innerWidth, rect.right + pad);
    const bottom = Math.min(innerHeight, rect.bottom + pad);
    masks.forEach(mask => { mask.hidden = false; });
    setMaskRect(masks[0], 0, 0, innerWidth, top);
    setMaskRect(masks[1], top, 0, left, bottom - top);
    setMaskRect(masks[2], top, right, innerWidth - right, bottom - top);
    setMaskRect(masks[3], bottom, 0, innerWidth, innerHeight - bottom);
  }

  function updateRoute(step) {
    if (!step.sourceJump || !step.targetNode?.isConnected) {
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      return;
    }
    const rect = step.targetNode.getBoundingClientRect();
    routeCallout.hidden = false;
    routeCallout.replaceChildren(el('strong', '', `來源路線 · Task ${step.task}`), el('span', '', step.sourceLabel));
    const width = Math.min(270, Math.max(190, routeCallout.scrollWidth));
    const x = Math.max(440, Math.min(innerWidth - width - 20, rect.right + 34));
    const y = Math.max(172, Math.min(innerHeight - 80, rect.top - 12));
    Object.assign(routeCallout.style, {left:`${x}px`, top:`${y}px`});
    routeArrow.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    routeArrow.removeAttribute('hidden');
    const startX = x - 7;
    const startY = y + routeCallout.offsetHeight / 2;
    const endX = rect.right + 6;
    const endY = rect.top + Math.min(rect.height / 2, 28);
    $('.curation-route-path', routeArrow).setAttribute('d', `M ${startX} ${startY} C ${startX - 28} ${startY}, ${endX + 28} ${endY}, ${endX} ${endY}`);
    routeArrow.classList.remove('is-drawing');
    void routeArrow.getBoundingClientRect();
    routeArrow.classList.add('is-drawing');
  }

  function focusSource(step) {
    $$('.curation-target').forEach(node => node.classList.remove('curation-target', 'curation-category-target'));
    $$('.curation-podcast-field-current').forEach(node => node.classList.remove('curation-podcast-field-current'));
    const target = step.targetNode;
    if (!target) return;
    target.classList.add('curation-target');
    if (state.activeStage === 'categorize') target.classList.add('curation-category-target');
    if (state.activeStage === 'podcast' && target.matches('textarea')) target.classList.add('curation-podcast-field-current');
    const choice = state.activeStage === 'categorize' ? categoryChoice(step) : null;
    target.dataset.curationCurrent = choice?.excluded ? 'excluded' : choice?.tasks.length === 1 ? choice.tasks[0] : step.task || (step.kind === 'noise' ? 'noise' : 'hint');
    if (state.activeStage === 'writing') {
      if (writingWorkspace.contains(target)) {
        const viewport = writingWorkspace.getBoundingClientRect();
        const rect = target.getBoundingClientRect();
        const inset = 24;
        if (rect.top < viewport.top + inset || rect.bottom > viewport.bottom - inset) {
          writingWorkspace.scrollTop += rect.top - viewport.top - (writingWorkspace.clientHeight - rect.height) / 2;
        }
      }
      requestAnimationFrame(spotlight);
      return;
    }
    // Data-file steps must land on the exact evidence unit deterministically.
    // A smooth document scroll can still be running after the rail/card reflow,
    // which lets the final viewport drift away from the current source line.
    const behavior = reducedMotion() || step.sourceJump || state.activeStage === 'data' ? 'instant' : 'smooth';
    const reservedTop = state.activeStage === 'podcast' ? 246 : 170;
    target.scrollIntoView({block:'center', inline:'nearest', behavior});
    const align = () => {
      const rect = target.getBoundingClientRect();
      const desiredTop = Math.max(reservedTop, (innerHeight - rect.height) / 2);
      if (Math.abs(rect.top - desiredTop) > 2) window.scrollBy({top:rect.top - desiredTop, behavior:'instant'});
    };
    // The curation layout changes the reader width. Re-centre after that reflow so
    // the marked source unit—not the preceding paper page—remains in view.
    requestAnimationFrame(() => requestAnimationFrame(align));
    // Large backward jumps can remove hundreds of projected marks. Their line
    // wrapping settles over several frames, so re-anchor after those reflows too.
    for (const delay of [90, 260, 620]) setTimeout(align, delay);
    const until = performance.now() + (behavior === 'smooth' ? 750 : 80);
    const track = () => {
      spotlight();
      updateRoute(step);
      if (performance.now() < until) requestAnimationFrame(track);
    };
    requestAnimationFrame(track);
  }

  function renderInstruction(focus) {
    const step = currentInstruction();
    document.body.dataset.curationStage = 'instruction';
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    audioBar.hidden = true;
    transcriptWindow.hidden = true;
    contracts.hidden = false;
    evidenceBank.hidden = true;
    $('.curation-contract-summary').hidden = false;
    $('.curation-category-summary').hidden = true;
    $('#curation-step-actions').className = '';
    $('#curation-step-actions').replaceChildren();
    $('#curation-kicker').textContent = 'SUPER CURATION · 2021 B2 · PART 1';
    $('#curation-chapter').textContent = '先找身分、讀者、文類、必須內容、限制與指定來源。';
    syncReveals(step);
    syncFileStamps(step);
    renderContracts(step);
    renderJumps(step);
    renderStageRail();
    const stageProgress = stageDisplayProgress('instruction');
    $('#curation-step-count').textContent = `步驟 ${step.index + 1}/${steps.length} · 階段進度 ${stageProgress.count}/${stageProgress.total}`;
    $('#curation-progress').max = stageProgress.total;
    $('#curation-progress').value = stageProgress.count;
    $('#curation-source').textContent = step.sourceJump ? `SOURCE ROUTE · PRINTED PAGE ${step.sourcePage}` : `BOSS LETTER · PRINTED PAGE ${step.sourcePage}`;
    $('#curation-title').textContent = step.title;
    $('#curation-category-status').hidden = true;
    $('#curation-category-meta').hidden = true;
    $('#curation-quote').hidden = false;
    $('#curation-quote').className = '';
    $('#curation-quote').textContent = step.quote || step.phrase;
    $('#curation-type').textContent = step.typeLabel || '';
    $('#curation-type').className = `curation-type curation-type-${step.kind}`;
    const points = $('#curation-points');
    points.replaceChildren();
    if (Array.isArray(step.points)) {
      const list = el('ol', 'curation-points');
      step.points.forEach(point => list.append(el('li', '', point)));
      points.append(list);
    }
    const explanation = $('#curation-explanation');
    explanation.replaceChildren();
    for (const paragraph of step.explanation || []) explanation.append(el('p', '', paragraph));
    const extra = $('#curation-extra-help');
    extra.hidden = !state.helpOpen;
    extra.replaceChildren(el('strong', '', 'Eddy 提示'), el('p', '', step.help || '先讀目前標示的原句，再核對任務合約。'));
    const bookmark = $('#curation-bookmark');
    bookmark.textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    bookmark.setAttribute('aria-pressed', String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = step.index === 0;
    const next = $('#curation-next');
    next.disabled = false;
    next.textContent = step.final ? state.stageComplete ? '前往 Stage 2 →' : '完成 Part 1 ✓' : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    persist(state.stageComplete ? 'Part 1 已完成；可進入 Stage 2。' : '進度已自動儲存在此瀏覽器');
    if (focus) focusSource(step); else { spotlight(); updateRoute(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail:{stage:'instruction',stepId:step.id,index:step.index,total:steps.length,complete:state.stageComplete}}));
  }

  function renderCategory(focus) {
    const step = currentCategory();
    document.body.dataset.curationStage = 'categorize';
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    audioBar.hidden = true;
    transcriptWindow.hidden = true;
    contracts.hidden = false;
    evidenceBank.hidden = true;
    $('.curation-contract-summary').hidden = true;
    $('.curation-category-summary').hidden = false;
    $('#curation-kicker').textContent = 'SUPER CURATION · 2021 B2 · PART 2';
    $('#curation-chapter').textContent = '先按標題、文類、人物、日期與 Part 1 路線作暫定分類。';
    syncReveals(steps.at(-1));
    syncFileStamps(steps.at(-1));
    syncCategoryStamps(step);
    renderCategorySummary(step);
    renderJumps(step);
    renderStageRail();
    const stageProgress = stageDisplayProgress('categorize');
    $('#curation-step-count').textContent = `步驟 ${step.index + 1}/${categorySteps.length} · 階段進度 ${stageProgress.count}/${stageProgress.total}`;
    $('#curation-progress').max = stageProgress.total;
    $('#curation-progress').value = stageProgress.count;
    $('#curation-source').textContent = `DATA FILE · PRINTED PAGE ${step.sourcePage}`;
    $('#curation-title').textContent = step.title;
    const choice = categoryChoice(step);
    const status = $('#curation-category-status');
    status.hidden = false;
    status.className = `curation-category-status${choice.excluded ? ' is-excluded' : ''}`;
    status.textContent = choice.excluded ? '不採用：與三項寫作無關' : `暫定：${choice.tasks.map(task => `Task ${task}`).join(' + ')}`;
    $('#curation-quote').hidden = true;
    $('#curation-quote').className = '';
    const meta = $('#curation-category-meta');
    meta.hidden = false;
    meta.replaceChildren();
    for (const [label, value] of [['文件類型',step.documentType],['寫作者／說話者',step.writer],['預期讀者',step.intendedReader],['日期',step.date],['Part 1 路線',step.sourceReference]]) {
      meta.append(el('dt', '', label), el('dd', '', value));
    }
    $('#curation-type').textContent = '資料分類（暫定）';
    $('#curation-type').className = 'curation-type';
    $('#curation-points').replaceChildren();
    const explanation = $('#curation-explanation');
    explanation.replaceChildren(el('p', '', step.initialExplanation), el('p', '', step.verificationReminder));
    const extra = $('#curation-extra-help');
    extra.hidden = !state.helpOpen;
    extra.replaceChildren(el('strong', '', '讀後修正提示'), el('p', '', step.revisionGuidance), el('strong', '', '誤分類風險'), el('p', '', step.risk));
    $('#curation-step-actions').replaceChildren();
    const bookmark = $('#curation-bookmark');
    bookmark.textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    bookmark.setAttribute('aria-pressed', String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = false;
    const next = $('#curation-next');
    next.disabled = !categoryChoiceValid(step);
    next.textContent = state.categoryStageComplete && step.index === categorySteps.length - 1 ? '前往 Stage 3 →' : step.index === categorySteps.length - 1 ? '完成 Stage 2 ✓' : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    persist(state.categoryStageComplete ? 'Stage 2 已完成；可進入 Stage 3。' : '暫定分類已儲存在此瀏覽器');
    if (focus) focusSource(step); else { spotlight(); updateRoute(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail:{stage:'categorize',stepId:step.id,index:step.index,total:categorySteps.length,complete:state.categoryStageComplete}}));
  }

  function podcastStepTarget(step) {
    if (step.kind === 'cue') return fieldTextarea(cueById.get(step.cueId)?.field);
    if (step.kind === 'transcript') return transcriptRows.get(step.turnId)?.row || $('#page-3 .conference-notes');
    if (step.kind === 'controls') return $('#page-3 .conference-notes');
    if (step.kind === 'verification') return $('#page-3 .notes-form-body');
    return $('#page-3 .conference-notes h2');
  }

  function renderPodcast(focus) {
    const step = currentPodcast();
    const cue = currentCue();
    step.targetNode = podcastStepTarget(step);
    step.task = cue?.task || null;
    document.body.dataset.curationStage = 'podcast';
    $('#page-3').hidden = false;
    $('.curation-contract-summary').hidden = true;
    $('.curation-category-summary').hidden = true;
    audioBar.hidden = false;
    transcriptWindow.hidden = false;
    contracts.hidden = true;
    evidenceBank.hidden = true;
    transcriptBody.hidden = !state.transcriptOpen;
    applyTranscriptGeometry();
    syncReveals(steps.at(-1));
    syncFileStamps(steps.at(-1));
    syncCategoryStamps(categorySteps.at(-1));
    projectGeneratedNotes(step);
    renderJumps(step);
    renderStageRail();
    if (!state.podcastVisitedIds.includes(step.id)) state.podcastVisitedIds.push(step.id);

    $('#curation-kicker').textContent = 'SUPER CURATION · 2021 B2 · STAGE 3';
    $('#curation-chapter').textContent = step.kind === 'transcript' ? '逐句核對完整逐字稿；不採用的說話只在英文原句上畫紅線。' : '聽到答案點後自動暫停，寫入正確筆記，再繼續。';
    const stageProgress = stageDisplayProgress('podcast');
    $('#curation-step-count').textContent = `步驟 ${step.index + 1}/${podcastSteps.length} · 階段進度 ${stageProgress.count}/${stageProgress.total}`;
    $('#curation-progress').max = stageProgress.total;
    $('#curation-progress').value = stageProgress.count;
    const reviewTurn = step.kind === 'transcript' ? transcriptById.get(step.turnId) : null;
    const reviewReached = reviewTurn ? transcriptTurnIsReached(reviewTurn, step) : false;
    renderedTranscriptTurnId = reviewTurn?.id || null;
    renderedTranscriptReached = reviewReached;
    $('#curation-source').textContent = step.kind === 'cue' ? `RECORDING · FULL-FILE ${formatClock(cue.start)}–${formatClock(cue.endpoint)} · PRINTED PAGE 20` : reviewTurn ? `TRANSCRIPT · ${formatClock(reviewTurn.start)}–${formatClock(reviewTurn.end)} · TURN ${reviewTurn.number}` : 'LISTENING NOTE SHEET · PRINTED PAGE 20';
    $('#curation-title').textContent = step.title;
    $('#curation-category-status').hidden = true;
    $('#curation-category-meta').hidden = true;
    $('#curation-type').className = 'curation-type';
    $('#curation-points').replaceChildren();
    const quote = $('#curation-quote');
    quote.className = '';
    const explanation = $('#curation-explanation');
    const actions = $('#curation-step-actions');
    actions.className = 'curation-podcast-actions';
    actions.replaceChildren();
    explanation.replaceChildren();

    if (step.kind === 'orientation') {
      quote.hidden = true;
      $('#curation-type').textContent = '原卷筆記表導向';
      const fieldList = el('div', 'curation-listening-fields');
      for (const field of podcastLesson.fields) {
        const card = el('div', 'curation-listening-field');
        const scope = field.excluded ? 'Stage 2：Boss Letter 未能判給 A／B／C；仍須完成聆聽筆記' : `Stage 2：${field.tasks.map(task => `Task ${task}`).join(' + ')}`;
        card.append(el('strong', '', field.heading), el('small', '', scope));
        fieldList.append(card);
      }
      explanation.append(el('p', '', '本階段只使用原卷第 20 頁的六個真實文字欄；不另造工作紙，也不把分欄合併。'), fieldList, el('p', '', '錄音原檔長 14:09.488；導學範圍由「Recording is about to begin」至會議結束，共 7:10.370。'));
    } else if (step.kind === 'controls') {
      quote.hidden = false;
      quote.textContent = '正常播放從目前位置繼續；「重播本段」才會回到目前 Cue 的安全起點，並在答案終點再次暫停。';
      $('#curation-type').textContent = '錄音控制';
      explanation.append(el('p', '', '播放速度支援 0.5× 至 3×；「顯示停點」只顯示時間軸上的 19 個停點，不會取代自動暫停。拖動時間軸不會自動解鎖答案。'), el('p', '', '重新載入不會自動播放，也不保存 audio currentTime；系統會保留穩定步驟、已聽 Cue、筆記、語言、跟隨模式和視窗位置。'));
    } else if (step.kind === 'cue' && cue) {
      const heard = cueIsHeard(cue);
      quote.hidden = false;
      quote.textContent = heard ? cue.quote : `聆聽任務：${cue.listenFor}`;
      $('#curation-type').textContent = heard ? cue.task ? `答案已確認 · Task ${cue.task}` : '答案已確認 · 聆聽筆記' : '等待聆聽 · 尚未顯示答案';
      $('#curation-type').className = `curation-type${heard && cue.task ? ` curation-type-${cue.task}` : ''}`;
      if (heard) {
        explanation.append(el('div', 'curation-generated-note', cue.note), el('p', '', cue.explanation));
      } else explanation.append(el('p', '', '答案只會在錄音真正到達這一 Cue 的終點後顯示並寫入指定欄；向前拖動不會代替聆聽。'));
      const replay = el('button', '', heard ? `↺ 重播 Cue ${cue.number}` : `▶ 播放 Cue ${cue.number}`);
      replay.type = 'button';
      replay.setAttribute('aria-label', `${heard ? '重播' : '播放'} Cue ${cue.number}：${cue.listenFor}`);
      replay.addEventListener('click', () => startPlayback('replay'));
      actions.append(replay);
    } else if (step.kind === 'transcript' && reviewTurn) {
      quote.hidden = false;
      quote.textContent = reviewTurn.text;
      const roleText = !reviewReached ? '錄音尚未到達此句終點' : reviewTurn.markKind === 'rejected' ? 'Type 6 · 不採用' : ['A','B','C'].includes(reviewTurn.markKind) ? `Task ${reviewTurn.markKind} · 可用重點` : reviewTurn.markKind === 'listening' ? '可用聆聽筆記 · 非 A／B／C 寫作點' : '語境／提示';
      $('#curation-type').textContent = roleText;
      const card = el('div', `curation-transcript-review-card${reviewReached ? ` is-revealed mark-${reviewTurn.markKind}` : ''}`);
      if (reviewReached) card.append(el('span', `curation-role-label role-${reviewTurn.markKind}`, roleText));
      card.append(el('div', 'speaker', `${reviewTurn.speaker} · ${formatClock(reviewTurn.start - guidedStart)}`), el('div', 'english', reviewTurn.text), el('div', 'chinese', reviewTurn.translation));
      const rationale = !reviewReached
        ? '英文原句與中文翻譯保持完整可見；錄音到達本句終點後，才顯示任務色、可用標記或紅線判斷。'
        : reviewTurn.markKind === 'rejected'
        ? '這句只屬寒暄、猶豫、修補對話、重複反應或禮貌收尾，沒有提供六個原裝筆記分欄所需的事實或最後決定；紅線只劃過英文原句，不劃說話者或中文翻譯。'
        : ['A','B','C'].includes(reviewTurn.markKind)
          ? `這句提供可記錄的 Task ${reviewTurn.markKind} 事實、限制、決定、問題或確認；以該任務顏色標示。`
          : reviewTurn.markKind === 'listening'
            ? '這句是原裝筆記表需要的有效聆聽資料，但不屬 Boss Letter 指定的 A、B 或 C 寫作點；以綠色標示。'
          : '這句協助理解談話走向、問題背景或說話者關係，但本身不直接生成筆記答案，也不因而視作無用。';
      explanation.append(card, el('p', '', rationale));
    } else if (step.kind === 'verification') {
      quote.hidden = false;
      quote.textContent = state.recordingClosingHeard ? '會議收尾已聽完；六個筆記欄已可逐一核對。' : '從最後一個電話號碼答案點繼續播放，聽到會議及 listening component 結束。';
      $('#curation-type').textContent = state.recordingClosingHeard ? '最終核對已解鎖' : '尚欠錄音收尾';
      const checklist = el('ol', 'curation-review-list');
      podcastLesson.fields.forEach(field => checklist.append(el('li', field.excluded ? 'listening-only' : `task-${field.tasks[0]}`, `${field.heading}：${podcastLesson.cues.filter(item => item.field === field.id && cueIsHeard(item)).length} 個已確認答案`)));
      explanation.append(checklist);
      const closing = el('button', '', state.recordingClosingHeard ? '✓ 收尾已完成' : '▶ 播放最後收尾');
      closing.type = 'button';
      closing.disabled = state.recordingClosingHeard;
      closing.addEventListener('click', () => { if (audio.currentTime < podcastLesson.cues.at(-1).endpoint || audio.currentTime >= guidedEnd) seekAudio(podcastLesson.cues.at(-1).endpoint); startPlayback('normal'); });
      actions.append(closing);
    } else if (step.kind === 'complete') {
      quote.hidden = false;
      quote.textContent = 'Stage 3 到此為止；完成核對後才會開啟 Stage 4 的逐句資料取證。';
      $('#curation-type').textContent = state.podcastStageComplete ? 'Stage 3 已完成' : '準備完成 Stage 3';
      $('#curation-type').className = 'curation-type curation-type-complete';
      explanation.append(el('p', '', `已完成 ${state.heardCueIds.length} / ${podcastLesson.cues.length} 個答案 Cue、${state.transcriptReviews.length} / 144 句會議逐字稿核對。`), el('p', '', 'Stage 3 完成後開啟 Stage 4；Stage 5 仍保持鎖定，等待 Stage 4 獨立審批。'));
    }

    const extra = $('#curation-extra-help');
    extra.hidden = !state.helpOpen;
    extra.replaceChildren(el('strong', '', 'Eddy 提示'), el('p', '', cue ? `若錯過答案，按「重播 Cue ${cue.number}」；正常播放不會自行倒帶。` : step.kind === 'transcript' ? '每一步只判斷一個說話單位；沒有選項按鈕，也不要求你先猜分類。' : '保持原卷第 20 頁筆記表、播放器與逐字稿同時可見。'));
    const bookmark = $('#curation-bookmark');
    bookmark.textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    bookmark.setAttribute('aria-pressed', String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = false;
    const next = $('#curation-next');
    next.disabled = noteTyping || (step.kind === 'verification' && !state.recordingClosingHeard);
    next.textContent = step.kind === 'complete' ? state.podcastStageComplete ? '前往 Stage 4 →' : '完成 Stage 3 ✓' : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    $('#curation-audio-replay').disabled = !cue;
    $('#curation-audio-speed').value = String(state.podcastSpeed);
    $('#curation-transcript-toggle').textContent = state.transcriptOpen ? '收起' : '展開';
    $('#curation-transcript-toggle').setAttribute('aria-expanded', String(state.transcriptOpen));
    syncPlayer();
    persist(state.podcastStageComplete ? 'Stage 3 已完成；Stage 4 已解鎖。' : 'Stage 3 進度已儲存在此瀏覽器');
    if (step.kind === 'transcript') { syncTranscript({scrollTarget:true}); spotlight(); updateRoute(step); }
    else if (focus) focusSource(step);
    else { spotlight(); updateRoute(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail:{stage:'podcast',stepId:step.id,index:step.index,total:podcastSteps.length,complete:state.podcastStageComplete,cueId:cue?.id || null}}));
  }

  function syncDataProjection(step = currentData()) {
    const visible = dataSteps.filter(item => item.index <= step.index);
    const visibleIds = new Set(visible.map(item => item.id));
    const visualRoots = new Map();
    state.dataReachedEvidenceIds = [...visibleIds];
    state.dataBankIds = [...new Set(visible.flatMap(item => item.addToBank && dataBankById.has(item.id)
      ? [item.id]
      : item.kind === 'podcast-review'
        ? (item.bankEvidenceIds || []).filter(id => dataBankById.has(id))
        : []))];
    for (const item of dataSteps) {
      const reached = visibleIds.has(item.id);
      const currentStep = item.id === step.id;
      for (const mark of item.markNodes) {
        mark.classList.toggle('is-reached', reached);
        mark.classList.toggle('is-current', currentStep);
        mark.dataset.status = item.status;
      }
      if (item.kind === 'podcast-review' && item.targetRoot) {
        item.targetRoot.classList.toggle('curation-data-podcast-review-reached',reached);
        item.targetRoot.classList.toggle('curation-data-podcast-review-current',currentStep);
      } else if (item.visualTarget && item.targetRoot) {
        const aggregate = visualRoots.get(item.targetRoot) || {reached:false,current:false};
        aggregate.reached ||= reached;
        aggregate.current ||= currentStep;
        visualRoots.set(item.targetRoot, aggregate);
      }
      if (item.visualRejectionNode) item.visualRejectionNode.hidden = !reached;
    }
    // Several visual-evidence steps can legitimately share one poster or
    // answer-frame container. Project their state once per DOM root so a later
    // unreached sibling cannot erase an earlier reached/current highlight.
    for (const [root, aggregate] of visualRoots) {
      root.classList.toggle('curation-data-visual-reached', aggregate.reached);
      root.classList.toggle('curation-data-visual-current', aggregate.current);
    }
    for (const source of dataLesson.sources) {
      if (source.reviewOnly) continue;
      const sourceSteps = dataSteps.filter(item => item.sourceId === source.id);
      const sourceRoot = $(source.dom);
      if (!sourceRoot) continue;
      let stamp = $('.curation-data-source-stamp', sourceRoot);
      const reached = sourceSteps.some(item => item.index <= step.index);
      if (!stamp) {
        stamp = el('span', 'curation-data-source-stamp');
        stamp.setAttribute('aria-label', '資料分類：暫定與近讀後確認');
        sourceRoot.prepend(stamp);
      }
      stamp.hidden = !reached;
      const provisional = source.provisionalTasks.length ? source.provisionalTasks.join(' + ') : '未定';
      const confirmed = source.tasks.length ? source.tasks.join(' + ') : '不採用';
      stamp.textContent = `暫定 ${provisional} → 已確認 ${confirmed}`;
    }
  }

  function renderEvidenceBank(step = currentData()) {
    const reached = new Set(state.dataBankIds);
    const activeTask = state.dataBankTask;
    for (const button of $$('[data-bank-task]', evidenceBank)) {
      const task = button.dataset.bankTask;
      const count = dataLesson.bank.filter(entry => entry.task === task && reached.has(entry.id)).length;
      button.setAttribute('aria-pressed', String(task === activeTask));
      $('[data-bank-count]', button).textContent = String(count);
    }
    const list = $('#curation-bank-list', evidenceBank);
    list.replaceChildren();
    const entries = dataLesson.bank.filter(entry => entry.task === activeTask && reached.has(entry.id));
    if (!entries.length) list.append(el('li', 'is-empty', `尚未發現 Task ${activeTask} 可用證據`));
    else for (const entry of entries) {
      const item = el('li', `curation-bank-entry task-${entry.task}`);
      const button = el('button', '', entry.text);
      button.type = 'button';
      button.setAttribute('aria-label', `重看 Task ${entry.task} 證據：${entry.text}，原卷第 ${entry.printedPage} 頁`);
      button.addEventListener('click', () => {
        state.dataReturnStepId = step.id;
        state.dataRouteOriginId = step.id;
        setDataCurrent(dataById.get(entry.stepId).index, true);
      });
      item.append(el('span', 'curation-bank-task', `Task ${entry.task}`), button, el('small', '', `原卷第 ${entry.printedPage} 頁 · Type ${entry.type}${entry.requiresParaphrase ? ' · 需改寫' : ''}`));
      list.append(item);
    }
    const returnButton = $('#curation-data-return', evidenceBank);
    returnButton.hidden = !state.dataReturnStepId || state.dataReturnStepId === step.id;
  }

  function writingStepTarget(step = currentWriting()) {
    const focusStep = writingFocusStep(step);
    if (focusStep?.modelUnitId) return $(`[data-writing-focus-id="${focusStep.id}"]`,writingWorkspace) || $('#curation-writing-model');
    if (step.kind === 'complete') return $('#curation-writing-analysis');
    return $('#curation-writing-brief');
  }
  function writingFocusStep(step = currentWriting()) {
    if (!step) return null;
    return writingById.get(step.parentStepId) || step;
  }
  function writingFocusSteps(task) {
    return writingSteps.filter(step => step.task === task && step.modelUnitId && !['source-visit','source-return'].includes(step.kind));
  }
  function appendWritingHighlights(root,text,step,reached) {
    if (!reached || (!step.contentHighlights?.length && !step.structureHighlights?.length)) {
      root.append(document.createTextNode(text));
      return;
    }
    const ranges = [];
    const add = (needles,kind) => {
      for (const needle of needles || []) {
        const start = text.indexOf(needle);
        if (start < 0) continue;
        ranges.push({start,end:start + needle.length,kind});
      }
    };
    add(step.contentHighlights,`content task-${step.task}`);
    add(step.structureHighlights,'structure');
    ranges.sort((a,b) => a.start - b.start || b.end - a.end);
    let cursor = 0;
    for (const range of ranges) {
      if (range.start < cursor) continue;
      if (range.start > cursor) root.append(document.createTextNode(text.slice(cursor,range.start)));
      const mark = el('mark',`curation-writing-${range.kind}`,text.slice(range.start,range.end));
      root.append(mark);
      cursor = range.end;
    }
    if (cursor < text.length) root.append(document.createTextNode(text.slice(cursor)));
  }
  function renderWritingModel(task,activeStep) {
    const model = writingLesson.models[task];
    $('#curation-writing-model-title').textContent = `Task ${task} 完整範文`;
    $('#curation-writing-model-words').textContent = `${model.wordCount} 字 · ${model.wordGuide}`;
    const full = $('#curation-writing-model-full');
    full.replaceChildren();
    for (const unit of model.units) {
      const block = el(unit.kind === 'subject' ? 'p' : 'section','curation-writing-model-unit');
      block.dataset.modelUnitId = unit.id;
      let cursor = 0;
      for (const focusStep of writingFocusSteps(task).filter(step => step.modelUnitId === unit.id)) {
        const start = unit.text.indexOf(focusStep.text,cursor);
        if (start < 0) continue;
        const appendPlain = value => {
          for (const [index,line] of value.split('\n').entries()) {
            if (index) block.append(document.createElement('br'));
            if (line) block.append(document.createTextNode(line));
          }
        };
        appendPlain(unit.text.slice(cursor,start));
        const span = el('span','curation-writing-focus-unit');
        span.dataset.writingFocusId = focusStep.id;
        const reached = focusStep.index <= activeStep.index;
        span.classList.toggle('is-reached',reached);
        span.classList.toggle('is-current',focusStep.id === activeStep.id);
        appendWritingHighlights(span,focusStep.text,focusStep,reached);
        block.append(span);
        cursor = start + focusStep.text.length;
      }
      const rest = unit.text.slice(cursor);
      for (const [index,line] of rest.split('\n').entries()) {
        if (index) block.append(document.createElement('br'));
        if (line) block.append(document.createTextNode(line));
      }
      full.append(block);
    }
  }
  function fallbackWritingExplanation(step) {
    if (step.kind === 'heading') return ['標題／主旨先讓讀者知道文件處理的事情。','保持簡潔；不要在主旨加入正文沒有的新事實。'];
    if (step.kind === 'salutation') return ['稱呼建立收件人關係和文體。','稱呼要配合已知姓名及正式程度。'];
    if (step.kind === 'closing') return ['結尾完成行動或關係功能，並用合適署名收束。','署名格式不可取代正文所需內容。'];
    return ['這個單位負責承接或交代目前內容。','保持原文功能，不要為追求複雜而加長。'];
  }
  function writingUsedEvidence(task, throughStep = currentWriting()) {
    const ids = new Set();
    const throughIndex = throughStep?.index ?? -1;
    for (const step of writingSteps) {
      if (step.task !== task || step.kind !== 'source-visit' || step.index > throughIndex) continue;
      for (const evidenceId of step.evidenceIds || []) ids.add(evidenceId);
    }
    return ids;
  }
  function recordWritingUse(step) {
    if (step.kind !== 'source-visit' || !step.evidenceId) return;
    const events = state.writingUseEvents[step.task];
    if (!events.includes(step.id)) events.push(step.id);
  }
  function syncWritingSourceMarks() {
    $$('.curation-writing-used-source').forEach(node => node.classList.remove('curation-writing-used-source'));
    const used = new Set(['A','B','C'].flatMap(task => [...writingUsedEvidence(task)]));
    for (const evidenceId of used) {
      const dataStep = dataById.get(evidenceId);
      for (const node of dataStep?.markNodes || []) node.classList.add('curation-writing-used-source');
      const cue = cueById.get(evidenceId);
      const transcript = cue ? transcriptRows.get(cue.transcriptTarget) : null;
      transcript?.textNode.classList.add('curation-writing-used-source');
    }
  }
  function writingEvidenceReferences(task) {
    return [...new Map(writingLesson.sourceReferences.filter(ref => ref.task === task).map(ref => [ref.evidenceId,ref])).values()];
  }
  function renderWritingEvidence(step) {
    const task = step.task || state.writingTask;
    const refs = writingEvidenceReferences(task);
    const used = writingUsedEvidence(task);
    const currentIds = new Set(step.evidenceId ? [step.evidenceId] : (step.evidenceIds || []));
    writingEvidenceBank.hidden = false;
    for (const button of $$('[data-writing-bank-task]',writingEvidenceBank)) {
      const selected = button.dataset.writingBankTask === task;
      button.setAttribute('aria-selected',String(selected));
      button.classList.toggle('active',selected);
      $(`[data-writing-bank-count="${button.dataset.writingBankTask}"]`,button).textContent = String(writingEvidenceReferences(button.dataset.writingBankTask).length);
    }
    const list = $('#curation-writing-bank-list',writingEvidenceBank);
    list.replaceChildren();
    for (const [index,ref] of refs.entries()) {
      const item = el('li',`curation-writing-bank-entry task-${task}`);
      item.dataset.evidenceId = ref.evidenceId;
      item.classList.toggle('is-used',used.has(ref.evidenceId));
      item.classList.toggle('is-current',currentIds.has(ref.evidenceId));
      const number = el('span','curation-writing-bank-number',String(index + 1));
      const copy = el('span','curation-writing-bank-copy',ref.exactDistinguishingPhrase);
      const source = el('small','',ref.route.stage === 'podcast' ? '錄音稿／筆記' : `Data File · 原卷第 ${ref.sourcePage} 頁`);
      const status = el('span','curation-writing-bank-status',used.has(ref.evidenceId) ? '已使用' : '可用');
      item.append(number,copy,source,status);
      list.append(item);
    }
  }

  function scrubWritingSourceClone(clone) {
    clone.removeAttribute?.('id');
    for (const node of clone.querySelectorAll('[id]')) node.removeAttribute('id');
    for (const node of clone.querySelectorAll('a,button,input,textarea,select,[tabindex]')) {
      node.tabIndex = -1;
      if ('disabled' in node) node.disabled = true;
    }
    clone.querySelectorAll('.curation-target,.curation-category-target,.curation-data-current,.curation-writing-used-source').forEach(node => node.classList.remove('curation-target','curation-category-target','curation-data-current','curation-writing-used-source'));
    return clone;
  }
  function renderWritingPodcastSource(ref,evidenceId) {
    const cue = cueById.get(evidenceId);
    const body = document.createDocumentFragment();
    const transcript = el('section','curation-writing-source-context-block');
    transcript.append(el('h3','',`錄音逐字稿 · ${cue?.transcriptTarget ? `Turn ${Number(cue.transcriptTarget.split('-').at(-1))}` : '原文語境'}`));
    const targetIndex = transcriptTurns.findIndex(turn => turn.id === cue?.transcriptTarget);
    const contextTurns = targetIndex >= 0 ? transcriptTurns.slice(Math.max(0,targetIndex - 2),Math.min(transcriptTurns.length,targetIndex + 3)) : [];
    for (const turn of contextTurns) {
      const row = el('p','curation-writing-source-transcript-row');
      row.append(el('strong','',`${turn.speaker}:`));
      const copy = el('span',turn.id === cue?.transcriptTarget ? 'curation-writing-source-used' : '',turn.text);
      row.append(copy,el('small','',turn.translation));
      transcript.append(row);
    }
    const note = el('section','curation-writing-source-note');
    note.append(el('h3','', 'Data File 第 20 頁 · 原裝聆聽筆記'),el('p','curation-writing-source-used',cue?.note || writingLesson.evidenceById[evidenceId]?.exactPhrase || ''));
    body.append(transcript,note);
    return body;
  }
  function renderWritingDataSource(ref,evidenceId) {
    const dataStep = dataById.get(evidenceId);
    const sourceRoot = document.querySelector(ref.route.targetId) || dataStep?.targetRoot;
    const fragment = document.createDocumentFragment();
    if (sourceRoot) {
      const clone = scrubWritingSourceClone(sourceRoot.cloneNode(true));
      const exactMarks = clone.querySelectorAll(`[data-evidence-id="${CSS.escape(evidenceId)}"]`);
      exactMarks.forEach(node => node.classList.add('curation-writing-source-used'));
      if (!exactMarks.length) {
        const visual = el('p','curation-writing-source-visual-use');
        visual.append(el('span','curation-writing-source-used',dataStep?.excerpt || ref.exactDistinguishingPhrase));
        clone.prepend(visual);
      }
      fragment.append(clone);
    } else fragment.append(el('p','curation-writing-source-used',dataStep?.excerpt || ref.exactDistinguishingPhrase));
    return fragment;
  }
  function centerWritingSourceEvidence(body) {
    const used = $('.curation-writing-source-used',body);
    if (!used) { body.scrollTop = 0; return; }
    const bodyRect = body.getBoundingClientRect();
    const usedRect = used.getBoundingClientRect();
    body.scrollTop += usedRect.top - bodyRect.top - (body.clientHeight - usedRect.height) / 2;
  }
  function hideWritingSourcePreview(refocus = false) {
    writingSourceWindow.hidden = true;
    if (refocus) writingStepTarget(currentWriting())?.focus?.({preventScroll:true});
  }
  function renderWritingSourcePreview(step) {
    if (step.kind !== 'source-visit' || !step.evidenceId || writingPreviewDismissedStepId === step.id) {
      hideWritingSourcePreview(false);
      return;
    }
    const ref = writingLesson.sourceReferences.find(item => item.task === step.task && item.evidenceId === step.evidenceId);
    if (!ref) { hideWritingSourcePreview(false); return; }
    $('#curation-writing-source-title').textContent = ref.route.stage === 'podcast' ? '錄音逐字稿 · 原文' : `Data File 第 ${ref.sourcePage} 頁 · 原文`;
    const sourceTitle = dataSourceById.get(ref.sourceId)?.title || (ref.route.stage === 'podcast' ? '原裝錄音及聆聽筆記' : `Task ${ref.task} 原始資料`);
    $('#curation-writing-source-meta').textContent = `Task ${ref.task} · ${sourceTitle}`;
    const body = $('#curation-writing-source-body');
    body.replaceChildren(ref.route.stage === 'podcast' ? renderWritingPodcastSource(ref,step.evidenceId) : renderWritingDataSource(ref,step.evidenceId));
    writingSourceWindow.hidden = false;
    requestAnimationFrame(() => {
      applyWritingPreviewGeometry();
      centerWritingSourceEvidence(body);
      body.focus({preventScroll:true});
    });
  }
  function renderWritingAnalysis(task,step) {
    const panel = $('#curation-writing-analysis');
    panel.hidden = false;
    const root = $('#curation-writing-analysis-list');
    root.replaceChildren();
    const analysis = writingLesson.sentenceAnalyses[task].find(item => item.id === step.analysisId);
    if (analysis) {
      const card = el('article','curation-writing-analysis-card');
      card.id = `${analysis.id}-current`;
      const heading = el('h3','',analysis.focus);
      const example = el('blockquote','curation-writing-analysis-example',step.text || analysis.example);
      example.lang = 'en';
      const details = el('dl','curation-writing-analysis-details');
      for (const [label,value] of [['形式與語意',analysis.formMeaning],['在本文的作用',analysis.contextEffect],['句子公式',analysis.transfer],['注意',analysis.limit]]) {
        if (!value) continue;
        details.append(el('dt','',label),el('dd','',value));
      }
      card.append(heading,example,details);
      root.append(card);
    } else if (step.modelUnitId) {
      const [meaning,limit] = fallbackWritingExplanation(step);
      const card = el('article','curation-writing-analysis-card');
      card.append(el('h3','',step.title),el('blockquote','curation-writing-analysis-example',step.text));
      const details = el('dl','curation-writing-analysis-details');
      details.append(el('dt','','內容功能'),el('dd','',meaning),el('dt','','注意'),el('dd','',limit));
      card.append(details);
      root.append(card);
    } else {
      root.append(el('p','curation-writing-analysis-empty',step.kind === 'introduction' ? '下一步開始逐一分析每個標題、句子及結語單位。' : '本步用作完成核對；句式分析已在前面各步顯示。'));
    }
  }
  function renderWriting(focus) {
    const step = currentWriting();
    const focusStep = writingFocusStep(step);
    const task = ['A','B','C'].includes(step.task) ? step.task : state.writingTask;
    state.writingTask = task;
    if (!state.writingVisitedIds.includes(step.id)) state.writingVisitedIds.push(step.id);
    recordWritingUse(step);
    syncWritingSourceMarks();
    document.body.dataset.curationStage = 'writing';
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    audioBar.hidden = true;
    transcriptWindow.hidden = true;
    contracts.hidden = true;
    evidenceBank.hidden = true;
    writingWorkspace.hidden = false;
    writingEvidenceBank.hidden = false;
    const brief = writingLesson.taskBriefs[task];
    for (const button of $$('[data-writing-task]',writingWorkspace)) {
      const selected = button.dataset.writingTask === task;
      button.setAttribute('aria-selected',String(selected));
      button.classList.toggle('active',selected);
    }
    $('#curation-writing-task-number').textContent = `Task ${task} · Question ${brief.taskNumber}`;
    $('#curation-writing-brief-title').textContent = brief.title;
    $('#curation-writing-purpose').textContent = brief.purpose;
    const meta = $('#curation-writing-brief-meta');
    meta.replaceChildren();
    for (const [label,value] of [['作者／身份',`${brief.writer} · ${brief.role}`],['讀者',brief.reader],['文體',brief.genre],['語氣',brief.tone],['字數',brief.wordGuide]]) meta.append(el('dt','',label),el('dd','',value));
    renderWritingModel(task,focusStep);
    renderWritingAnalysis(task,focusStep);
    renderWritingEvidence(step);
    renderWritingSourcePreview(step);
    $('#curation-kicker').textContent = 'SUPER CURATION · 2021 B2 · STAGE 5';
    $('#curation-chapter').textContent = '完整範文一次顯示；句式分析以繁體中文說明。';
    const stageProgress = stageDisplayProgress('writing');
    $('#curation-step-count').textContent = `步驟 ${step.index + 1}/${writingSteps.length} · 階段進度 ${stageProgress.count}/${stageProgress.total}`;
    $('#curation-progress').max = stageProgress.total;
    $('#curation-progress').value = stageProgress.count;
    $('#curation-source').textContent = `完整範文 · TASK ${task}`;
    $('#curation-title').textContent = step.title;
    $('#curation-category-status').hidden = true;
    $('#curation-category-meta').hidden = true;
    const quote = $('#curation-quote');
    quote.hidden = false;
    quote.className = '';
    quote.textContent = step.instruction;
    $('#curation-type').textContent = step.guidance;
    $('#curation-type').className = `curation-type curation-type-${task}`;
    $('#curation-points').replaceChildren();
    $('#curation-explanation').replaceChildren(el('p','',step.completionRule));
    const help = $('#curation-extra-help');
    help.hidden = !state.helpOpen;
    help.replaceChildren();
    const helpLabel = el('label','curation-writing-help-label','向老師／助教提問');
    const helpInput = document.createElement('textarea');
    helpInput.className = 'curation-writing-help-input';
    helpInput.rows = 3;
    helpInput.placeholder = '輸入你對目前句子、內容或來源的問題…';
    helpInput.value = state.writingHelpQuestions[task] || '';
    helpInput.addEventListener('input',event => {
      state.writingHelpQuestions[task] = event.target.value.slice(0,1000);
      persist('問題已儲存在此瀏覽器。');
    });
    helpLabel.append(helpInput);
    help.append(helpLabel,el('small','','問題會按 Task A／B／C 分開保存。'));
    $('#curation-step-actions').replaceChildren();
    const bookmark = $('#curation-bookmark');
    bookmark.textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    bookmark.setAttribute('aria-pressed',String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = false;
    const next = $('#curation-next');
    next.disabled = false;
    next.textContent = step.final ? state.writingStageComplete ? '五個階段已完成 ✓' : '完成 Stage 5 ✓' : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    renderJumps(step);
    renderStageRail();
    step.targetNode = writingStepTarget(step);
    persist(state.writingStageComplete ? '五個階段已完成。' : 'Stage 5 進度已儲存。');
    if (focus) focusSource(step); else spotlight();
    if (!writingSourceWindow.hidden && !state.writingPreviewGeometry) requestAnimationFrame(() => fitWritingPreviewWindow(false));
    window.dispatchEvent(new CustomEvent('super-curation:render',{detail:{stage:'writing',stepId:step.id,index:step.index,total:writingSteps.length,task,complete:state.writingStageComplete}}));
  }

  function renderData(focus) {
    const step = currentData();
    const podcastReview = step.kind === 'podcast-review';
    if (podcastReview) projectGeneratedNotes(podcastSteps.at(-1));
    step.task = step.primaryTask;
    step.sourceJump = Boolean(step.routeTo || step.returnTo || state.dataReturnStepId);
    step.sourceLabel = step.routeTo ? `原卷第 ${dataById.get(step.routeTo)?.printedPage || step.printedPage} 頁 · 更新／確認來源` : state.dataReturnStepId ? '返回原閱讀位置' : '';
    document.body.dataset.curationStage = 'data';
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    audioBar.hidden = true;
    transcriptWindow.hidden = true;
    contracts.hidden = true;
    evidenceBank.hidden = false;
    $('.curation-contract-summary').hidden = true;
    $('.curation-category-summary').hidden = true;
    syncReveals(steps.at(-1));
    syncFileStamps(steps.at(-1));
    syncCategoryStamps(categorySteps.at(-1));
    syncDataProjection(step);
    renderEvidenceBank(step);
    renderJumps(step);
    renderStageRail();
    if (!state.dataVisitedIds.includes(step.id)) state.dataVisitedIds.push(step.id);

    $('#curation-kicker').textContent = 'SUPER CURATION · 2021 B2 · STAGE 4';
    $('#curation-chapter').textContent = podcastReview ? '在正確 task boundary 重看 Stage 3 已保存的 Podcast 筆記；不重播錄音。' : '逐句近讀完整 Data File；判斷證據、語義、更新、拒絕項與可寫入資料。';
    const stageProgress = stageDisplayProgress('data');
    $('#curation-step-count').textContent = `步驟 ${step.index + 1}/${dataSteps.length} · 階段進度 ${stageProgress.count}/${stageProgress.total}`;
    $('#curation-progress').max = stageProgress.total;
    $('#curation-progress').value = stageProgress.count;
    const source = dataSourceById.get(step.sourceId);
    $('#curation-source').textContent = podcastReview ? `STAGE 3 PODCAST NOTES · PRINTED PAGE ${step.printedPage} · CUMULATIVE REVIEW` : `${step.part === 'IV' ? 'VISUAL EVIDENCE' : 'DATA FILE'} · PRINTED PAGE ${step.printedPage} · ${source?.documentType || 'source'}`;
    $('#curation-title').textContent = step.title;
    $('#curation-category-status').hidden = false;
    $('#curation-category-status').className = `curation-category-status curation-data-status${step.status === 'rejected' ? ' is-excluded' : ''}`;
    $('#curation-category-status').textContent = podcastReview ? `${step.sourceStamp} · Podcast review` : `${step.sourceStamp} · ${step.status}`;
    $('#curation-category-meta').hidden = true;
    const quote = $('#curation-quote');
    quote.hidden = false;
    quote.className = podcastReview ? 'curation-data-podcast-review-quote' : step.type === 6 ? 'curation-data-quote-type-6' : '';
    quote.textContent = podcastReview ? (fieldTextarea(step.podcastFieldId)?.value.trim() || step.excerpt) : step.excerpt;
    $('#curation-type').textContent = podcastReview ? `${step.typeLabel} · ${step.decision}` : `${step.typeLabel} · ${step.decision}`;
    $('#curation-type').className = `curation-type curation-data-type-label type-${step.type}${step.primaryTask ? ` curation-type-${step.primaryTask}` : ''}`;
    const points = $('#curation-points');
    points.replaceChildren();
    if (step.translation) points.append(el('p', 'curation-data-translation', step.translation));
    const explanation = $('#curation-explanation');
    explanation.replaceChildren();
    if (podcastReview) {
      const available = (step.bankEvidenceIds || []).map(id => cueById.get(id)).filter(cue => cue && cueIsHeard(cue));
      explanation.append(el('strong','curation-podcast-review-heading',`Task ${step.primaryTask} · 已保存及可用的 Podcast 資料`));
      const list = el('ul','curation-podcast-review-list');
      for (const cue of available) list.append(el('li','',cue.note));
      if (!available.length) list.append(el('li','is-empty','目前沒有已聽到且可寫入此任務的 Podcast 資料。'));
      explanation.append(list,el('p','curation-bank-confirmation',`已按目前步驟把 ${available.length} 項已確認資料投影到 Task ${step.primaryTask} 證據庫。倒退到本步之前會撤銷這些項目。`));
    } else {
      const analysisList = el('dl', 'curation-data-analysis');
      for (const label of ['這句在說甚麼','這句有甚麼用','為甚麼採用這個作答決定','答案可以怎樣處理']) {
        analysisList.append(el('dt', '', label), el('dd', '', step.analysis[label] || '—'));
      }
      explanation.append(analysisList);
      if (step.addToBank) explanation.append(el('p', 'curation-bank-confirmation', `✓ 已加入 Task ${step.primaryTask} 證據庫；原句保持來源措辭，${step.requiresParaphrase ? '成文時必須改寫。' : '成文時按語境整合。'}`));
      else explanation.append(el('p', 'curation-bank-skip', `不加入證據庫：${step.decision}`));
    }
    const extra = $('#curation-extra-help');
    extra.hidden = !state.helpOpen;
    extra.replaceChildren(el('strong', '', 'Eddy 提示'), el('p', '', podcastReview ? '這一步只重看已完成的 Stage 3 筆記；不會播放、倒帶或移動錄音。' : `來源：${source?.title || step.sourceId}。狀態：${step.status}。每一步只處理目前這一行，不把整段當作同一決定。`));
    const actions = $('#curation-step-actions');
    actions.className = 'curation-data-actions';
    actions.replaceChildren();
    if (step.routeTo && dataById.has(step.routeTo)) {
      const route = el('button', 'curation-data-route', `前往更新來源 · 原卷第 ${dataById.get(step.routeTo).printedPage} 頁 →`);
      route.type = 'button';
      route.addEventListener('click', () => {
        state.dataReturnStepId = step.id;
        state.dataRouteOriginId = step.id;
        setDataCurrent(dataById.get(step.routeTo).index, true);
      });
      actions.append(route);
    }
    if (state.dataReturnStepId && state.dataReturnStepId !== step.id) {
      const back = el('button', 'curation-data-return-action', '↩ 返回原閱讀位置');
      back.type = 'button';
      back.addEventListener('click', () => {
        const destination = dataById.get(state.dataReturnStepId);
        state.dataReturnStepId = null;
        state.dataRouteOriginId = null;
        if (destination) setDataCurrent(destination.index, true);
      });
      actions.append(back);
    }
    const bookmark = $('#curation-bookmark');
    bookmark.textContent = state.bookmarks.includes(step.id) ? '★' : '☆';
    bookmark.setAttribute('aria-pressed', String(state.bookmarks.includes(step.id)));
    $('#curation-prev').disabled = false;
    const next = $('#curation-next');
    next.disabled = false;
    next.textContent = step.final ? state.dataStageComplete ? '前往 Stage 5 →' : '完成 Stage 4 ✓' : '下一步 →';
    $('#curation-spotlight').checked = state.spotlight;
    persist(state.dataStageComplete ? 'Stage 4 已完成；Stage 5 已解鎖。' : 'Stage 4 進度與證據庫已儲存。');
    if (focus) focusSource(step); else { spotlight(); updateRoute(step); }
    window.dispatchEvent(new CustomEvent('super-curation:render', {detail:{stage:'data',stepId:step.id,index:step.index,total:dataSteps.length,complete:state.dataStageComplete,evidenceIds:[...state.dataReachedEvidenceIds]}}));
  }

  function render(focus = true) {
    if (!state.open) return;
    writingWorkspace.hidden = state.activeStage !== 'writing';
    writingEvidenceBank.hidden = state.activeStage !== 'writing';
    if (state.activeStage !== 'writing') writingSourceWindow.hidden = true;
    $('#curation-writing-analysis').hidden = state.activeStage !== 'writing';
    if (state.activeStage === 'writing') renderWriting(focus);
    else if (state.activeStage === 'data') renderData(focus);
    else if (state.activeStage === 'podcast') renderPodcast(focus);
    else if (state.activeStage === 'categorize') renderCategory(focus);
    else renderInstruction(focus);
  }

  function setInstructionCurrent(index, focus = true) {
    const safe = Math.max(0, Math.min(index, steps.length - 1));
    state.activeStage = 'instruction';
    state.currentStepId = steps[safe].id;
    state.helpOpen = false;
    render(focus);
  }
  function setCategoryCurrent(index, focus = true) {
    const safe = Math.max(0, Math.min(index, categorySteps.length - 1));
    state.activeStage = 'categorize';
    state.categoryStepId = categorySteps[safe].id;
    state.helpOpen = false;
    render(focus);
  }
  function setPodcastCurrent(index, focus = true, reposition = false) {
    cancelNoteTyping('已切換步驟；保留學習者已輸入的文字。');
    const safe = Math.max(0, Math.min(index, podcastSteps.length - 1));
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    playbackFrame = 0;
    armedCueId = null;
    armedClosing = false;
    playbackMode = 'normal';
    state.activeStage = 'podcast';
    state.podcastStepId = podcastSteps[safe].id;
    state.helpOpen = false;
    if (!audioPositionInitialized || reposition) seekAudio(positionForPodcastStep(podcastSteps[safe]));
    projectGeneratedNotes(podcastSteps[safe]);
    render(focus);
  }
  function setDataCurrent(index, focus = true) {
    cancelNoteTyping('已切換至逐句取證；保留學習者已輸入的筆記。');
    const safe = Math.max(0, Math.min(index, dataSteps.length - 1));
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    state.activeStage = 'data';
    state.dataStepId = dataSteps[safe].id;
    state.helpOpen = false;
    render(focus);
  }
  function setWritingCurrent(index, focus = true) {
    const safe = Math.max(0, Math.min(index, writingSteps.length - 1));
    if (writingSteps[safe].id !== state.writingStepId) writingPreviewDismissedStepId = null;
    state.activeStage = 'writing';
    state.writingStepId = writingSteps[safe].id;
    if (writingSteps[safe].task) state.writingTask = writingSteps[safe].task;
    state.helpOpen = false;
    render(focus);
  }
  function undoWritingStep(step) {
    state.writingCompletedIds = state.writingCompletedIds.filter(id => id !== step.id);
    state.writingVisitedIds = state.writingVisitedIds.filter(id => id !== step.id);
    if (step.task && state.writingUseEvents[step.task]) state.writingUseEvents[step.task] = state.writingUseEvents[step.task].filter(id => id !== step.id);
    if (step.final) state.writingStageComplete = false;
    syncWritingSourceMarks();
  }
  function setCurrent(index, focus = true) {
    if (state.activeStage === 'writing') setWritingCurrent(index, focus);
    else if (state.activeStage === 'data') setDataCurrent(index, focus);
    else if (state.activeStage === 'podcast') setPodcastCurrent(index, focus);
    else if (state.activeStage === 'categorize') setCategoryCurrent(index, focus);
    else setInstructionCurrent(index, focus);
  }
  function setStage(stageId, focus = true) {
    if (!stageOrder.includes(stageId)) return;
    preservePriorStages(stageId,state);
    if (stageId === 'instruction') setInstructionCurrent(currentInstruction().index, focus);
    else if (stageId === 'categorize') setCategoryCurrent(currentCategory().index, focus);
    else if (stageId === 'podcast') setPodcastCurrent(currentPodcast().index, focus);
    else if (stageId === 'data') setDataCurrent(currentData().index, focus);
    else if (stageId === 'writing') setWritingCurrent(currentWriting().index, focus);
  }
  function setOpen(value) {
    state.open = value;
    stage.hidden = !value;
    dock.hidden = !value;
    contracts.hidden = !value;
    evidenceBank.hidden = true;
    writingWorkspace.hidden = !value || state.activeStage !== 'writing';
    writingEvidenceBank.hidden = !value || state.activeStage !== 'writing';
    writingSourceWindow.hidden = !value || state.activeStage !== 'writing' || currentWriting().kind !== 'source-visit';
    $('#curation-writing-analysis').hidden = !value || state.activeStage !== 'writing';
    document.body.classList.toggle('curation-active', value);
    launch.setAttribute('aria-pressed', String(value));
    launch.textContent = value ? '✦ 離開 Curation' : '✦ Super Curation';
    if (value) render(true);
    else {
      cancelNoteTyping();
      audio.pause();
      cancelAnimationFrame(playbackFrame);
      audioBar.hidden = true;
      transcriptWindow.hidden = true;
      evidenceBank.hidden = true;
      writingWorkspace.hidden = true;
      writingEvidenceBank.hidden = true;
      writingSourceWindow.hidden = true;
      $('#curation-writing-analysis').hidden = true;
      masks.forEach(mask => { mask.hidden = true; });
      routeArrow.setAttribute('hidden', '');
      routeCallout.hidden = true;
      $$('.curation-target').forEach(node => node.classList.remove('curation-target', 'curation-category-target'));
      $$('.curation-podcast-field-current').forEach(node => node.classList.remove('curation-podcast-field-current'));
      persist('已保留 Super Curation 進度');
    }
  }

  launch.addEventListener('click', () => setOpen(!state.open));
  $('#curation-close').addEventListener('click', () => setOpen(false));
  $('#curation-prev').addEventListener('click', () => {
    cancelNoteTyping('已返回上一步；保留學習者已輸入的文字。');
    const step = current();
    if (state.activeStage === 'writing' && step.index === 0) { undoWritingStep(step); setDataCurrent(dataSteps.length - 1, true); }
    else if (state.activeStage === 'writing') { undoWritingStep(step); setWritingCurrent(step.index - 1); }
    else if (state.activeStage === 'data' && step.index === 0) setPodcastCurrent(podcastSteps.length - 1, true, false);
    else if (state.activeStage === 'data') setDataCurrent(step.index - 1);
    else if (state.activeStage === 'podcast' && step.index === 0) setCategoryCurrent(categorySteps.length - 1);
    else if (state.activeStage === 'podcast') setPodcastCurrent(step.index - 1, true, true);
    else if (state.activeStage === 'categorize' && step.index === 0) setInstructionCurrent(steps.length - 1);
    else setCurrent(step.index - 1);
  });
  $('#curation-next').addEventListener('click', () => {
    const step = current();
    if (state.activeStage === 'writing') {
      if (step.final) {
        if (!state.writingCompletedIds.includes(step.id)) state.writingCompletedIds.push(step.id);
        state.writingStageComplete = true;
        render(false);
        return;
      }
      if (!state.writingCompletedIds.includes(step.id)) state.writingCompletedIds.push(step.id);
      setWritingCurrent(step.index + 1,true);
      return;
    }
    if (state.activeStage === 'data') {
      if (step.final && state.dataStageComplete) {
        setWritingCurrent(0,true);
        return;
      }
      if (!state.dataCompletedIds.includes(step.id)) state.dataCompletedIds.push(step.id);
      if (step.addToBank && !state.dataBankIds.includes(step.id)) state.dataBankIds.push(step.id);
      if (step.final) {
        const incomplete = dataSteps.find(item => !state.dataCompletedIds.includes(item.id));
        if (incomplete) {
          setDataCurrent(incomplete.index, true);
          return;
        }
        state.dataStageComplete = true;
        state.dataReturnStepId = null;
        state.dataRouteOriginId = null;
        setWritingCurrent(0,true);
        return;
      }
      setDataCurrent(step.index + 1, true);
      return;
    }
    if (state.activeStage === 'podcast') {
      const cue = currentCue();
      if (noteTyping) return;
      if (step.kind === 'verification' && !state.recordingClosingHeard) return;
      if (step.kind === 'transcript' && !state.transcriptReviews.includes(step.turnId)) state.transcriptReviews.push(step.turnId);
      if (!state.podcastCompletedIds.includes(step.id)) state.podcastCompletedIds.push(step.id);
      if (step.final) {
        // The Stage 3 jump menu intentionally exposes all 166 steps. Reaching
        // the final audit step must therefore complete the stage directly;
        // sending the learner back to the first unvisited step made “Next” at
        // 166 appear broken and could wrap the panel to the beginning.
        state.podcastCompletedIds = podcastSteps.map(item => item.id);
        state.podcastStageComplete = true;
        pauseAudio('Stage 3 已完成；Stage 4 已解鎖。');
        setDataCurrent(0, true);
        return;
      }
      setPodcastCurrent(step.index + 1, true, false);
      return;
    }
    if (state.activeStage === 'categorize') {
      if (state.categoryStageComplete && step.index === categorySteps.length - 1) {
        setPodcastCurrent(0, true, true);
        return;
      }
      if (!categoryChoiceValid(step)) return;
      const choice = categoryChoice(step);
      state.categoryChoices[step.id] = choice;
      if (!state.categoryOriginalChoices[step.id]) state.categoryOriginalChoices[step.id] = {tasks:[...choice.tasks], excluded:choice.excluded};
      if (!state.categoryCompletedIds.includes(step.id)) state.categoryCompletedIds.push(step.id);
      if (step.index === categorySteps.length - 1) {
        const incomplete = categorySteps.find(item => !state.categoryCompletedIds.includes(item.id));
        if (incomplete) {
          setCategoryCurrent(incomplete.index);
          return;
        }
        state.categoryStageComplete = true;
        setPodcastCurrent(0, true, true);
        return;
      }
      setCategoryCurrent(step.index + 1);
      return;
    }
    if (!state.completedIds.includes(step.id)) state.completedIds.push(step.id);
    if (step.final) {
      const incomplete = steps.find(item => !state.completedIds.includes(item.id));
      if (incomplete) {
        setInstructionCurrent(incomplete.index);
        return;
      }
      state.stageComplete = true;
      setCategoryCurrent(currentCategory().index);
      return;
    }
    setInstructionCurrent(step.index + 1);
  });
  $('#curation-help').addEventListener('click', () => {
    state.helpOpen = !state.helpOpen;
    render(false);
  });
  $('#curation-bookmark').addEventListener('click', () => {
    const id = current().id;
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    render(false);
  });
  for (const button of $$('.curation-stage-item')) button.addEventListener('click', () => setStage(button.dataset.stage));
  $('#curation-spotlight').addEventListener('change', event => {
    state.spotlight = event.target.checked;
    spotlight();
    persist();
  });
  $('#curation-step-jump').addEventListener('change', event => {
    const map = state.activeStage === 'writing' ? writingById : state.activeStage === 'data' ? dataById : state.activeStage === 'podcast' ? podcastById : state.activeStage === 'categorize' ? categoryById : stepById;
    const step = map.get(event.target.value);
    if (step) {
      if (state.activeStage === 'writing') setWritingCurrent(step.index,true);
      else if (state.activeStage === 'data') setDataCurrent(step.index, true);
      else if (state.activeStage === 'podcast') setPodcastCurrent(step.index, true, true);
      else setCurrent(step.index);
    }
  });
  $('#curation-bookmark-jump').addEventListener('change', event => {
    const instructionStep = stepById.get(event.target.value);
    const categoryStep = categoryById.get(event.target.value);
    const podcastStep = podcastById.get(event.target.value);
    const dataStep = dataById.get(event.target.value);
    const writingStep = writingById.get(event.target.value);
    if (instructionStep) setInstructionCurrent(instructionStep.index);
    else if (categoryStep) { preservePriorStages('categorize',state); setCategoryCurrent(categoryStep.index); }
    else if (podcastStep) { preservePriorStages('podcast',state); setPodcastCurrent(podcastStep.index, true, true); }
    else if (dataStep) { preservePriorStages('data',state); setDataCurrent(dataStep.index, true); }
    else if (writingStep) { preservePriorStages('writing',state); setWritingCurrent(writingStep.index,true); }
    event.target.value = '';
  });
  for (const button of $$('[data-bank-task]', evidenceBank)) button.addEventListener('click', () => {
    state.dataBankTask = button.dataset.bankTask;
    renderEvidenceBank(currentData());
    persist('證據庫篩選已儲存。');
  });
  $('#curation-data-return', evidenceBank).addEventListener('click', () => {
    const destination = dataById.get(state.dataReturnStepId);
    state.dataReturnStepId = null;
    state.dataRouteOriginId = null;
    if (destination) setDataCurrent(destination.index, true);
  });
  for (const button of $$('[data-writing-task]',writingWorkspace)) button.addEventListener('click',() => {
    const target = writingTaskFirst.get(button.dataset.writingTask);
    if (target) setWritingCurrent(target.index,true);
  });
  for (const button of $$('[data-writing-bank-task]',writingEvidenceBank)) button.addEventListener('click',() => {
    const target = writingTaskFirst.get(button.dataset.writingBankTask);
    if (target) setWritingCurrent(target.index,true);
  });
  $('#curation-audio-play').addEventListener('click', () => {
    if (audio.paused) startPlayback('normal');
    else pauseAudio('由學習者手動暫停；再次播放會從目前位置繼續。');
  });
  $('#curation-audio-replay').addEventListener('click', () => {
    if (currentCue()) startPlayback('replay');
  });
  $('#curation-audio-speed').addEventListener('change', event => {
    const speed = Number(event.target.value);
    if (![0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3].includes(speed)) return;
    state.podcastSpeed = speed;
    audio.playbackRate = speed;
    setAudioStatus(`播放速度已設為 ${speed}×。`);
    persist();
  });
  $('#curation-transcript-toggle').addEventListener('click', () => {
    state.transcriptOpen = !state.transcriptOpen;
    transcriptBody.hidden = !state.transcriptOpen;
    $('#curation-transcript-toggle').textContent = state.transcriptOpen ? '收起' : '展開';
    $('#curation-transcript-toggle').setAttribute('aria-expanded', String(state.transcriptOpen));
    persist();
  });
  $('#curation-pin-toggle').addEventListener('click', () => {
    state.pinsVisible = !state.pinsVisible;
    syncPlayer();
    persist();
  });
  $('#curation-transcript-language').addEventListener('click', () => {
    state.transcriptLanguage = state.transcriptLanguage === 'zh-Hant' ? 'en' : 'zh-Hant';
    syncPlayer();
    persist('逐字稿語言顯示已儲存。');
  });
  $('#curation-transcript-follow').addEventListener('click', () => {
    state.transcriptFollow = !state.transcriptFollow;
    syncPlayer();
    persist(`逐字稿跟隨已${state.transcriptFollow ? '開啟' : '關閉'}。`);
  });
  $('#curation-transcript-fit').addEventListener('click', () => {
    fitTranscriptWindow(true);
    persist('逐字稿視窗已重設。');
  });
  $('#curation-transcript-drag').addEventListener('pointerdown', event => beginTranscriptPointer(event, 'move'));
  for (const handle of $$('.curation-resize-handle', transcriptWindow)) handle.addEventListener('pointerdown', event => beginTranscriptPointer(event, 'resize', handle.dataset.resize));
  $('#curation-writing-source-fit').addEventListener('click',() => {
    state.writingPreviewGeometry = null;
    fitWritingPreviewWindow(true);
    persist('原文視窗已重設。');
  });
  $('#curation-writing-source-close').addEventListener('click',() => {
    writingPreviewDismissedStepId = currentWriting().id;
    hideWritingSourcePreview(true);
  });
  $('#curation-writing-source-drag').addEventListener('pointerdown',event => beginWritingPreviewPointer(event,'move'));
  for (const handle of $$('.curation-resize-handle',writingSourceWindow)) handle.addEventListener('pointerdown',event => beginWritingPreviewPointer(event,'resize',handle.dataset.resize));
  const disableTranscriptFollow = () => {
    if (!state.transcriptFollow) return;
    state.transcriptFollow = false;
    $('#curation-transcript-follow').textContent = '跟隨：關';
    $('#curation-transcript-follow').setAttribute('aria-pressed', 'false');
    persist('手動瀏覽逐字稿；跟隨已關閉。');
  };
  transcriptBody.addEventListener('wheel', disableTranscriptFollow, {passive:true});
  transcriptBody.addEventListener('touchstart', disableTranscriptFollow, {passive:true});
  for (const textarea of podcastRoots.values()) textarea.addEventListener('input', () => {
    if (noteTyping && !programmaticNoteWrite && currentCue()?.field && fieldTextarea(currentCue().field) === textarea) {
      cancelNoteTyping('偵測到你自行編輯筆記；動畫已停止並保留你的文字。');
      persist('已保留你自行編輯的筆記。');
    }
  });
  audioSeek.addEventListener('input', event => {
    cancelNoteTyping('時間軸已移動；已停止筆記動畫。');
    audio.pause();
    cancelAnimationFrame(playbackFrame);
    playbackFrame = 0;
    armedCueId = null;
    armedClosing = false;
    const time = Number(event.target.value);
    seekAudio(time);
    if (state.activeStage === 'podcast' && reconcileTimelineToTime(time)) render(false);
    setAudioStatus('時間軸已移動；已同步目前位置之前的筆記。', 'is-paused');
  });
  audioSeek.addEventListener('change', event => {
    const time = Number(event.target.value);
    if (state.activeStage === 'podcast') {
      reconcileTimelineToTime(time);
      render(false);
    }
    persist('時間軸位置不會在重新載入後保存；Cue 進度已保存。');
  });
  audio.addEventListener('loadedmetadata', () => {
    const pending = Number(audio.dataset.pendingSeek);
    delete audio.dataset.pendingSeek;
    audio.currentTime = Number.isFinite(pending) ? pending : state.activeStage === 'podcast' ? positionForPodcastStep() : guidedStart;
    audio.playbackRate = state.podcastSpeed;
    audioPositionInitialized = true;
    setAudioStatus('錄音已就緒；不會自動播放。');
    syncPlayer();
  });
  audio.addEventListener('timeupdate', () => {
    if (audio.currentTime < guidedStart) audio.currentTime = guidedStart;
    if (audio.currentTime > guidedEnd && !audio.paused) pauseAudio('已到達本階段會議錄音終點。');
    checkPlaybackBoundary();
    if (state.activeStage === 'podcast' && !boundaryLocked && reconcileTimelineToTime(audio.currentTime)) {
      render(false);
      persist('播放進度與筆記已同步。');
    } else {
      const step = currentPodcast();
      const reviewTurn = step.kind === 'transcript' ? transcriptById.get(step.turnId) : null;
      const disclosureChanged = reviewTurn && renderedTranscriptTurnId === reviewTurn.id && transcriptTurnIsReached(reviewTurn, step) !== renderedTranscriptReached;
      if (disclosureChanged) render(false);
      else syncPlayer();
    }
  });
  audio.addEventListener('pause', syncPlayer);
  audio.addEventListener('play', syncPlayer);
  audio.addEventListener('ratechange', syncPlayer);
  audio.addEventListener('error', () => setAudioStatus('錄音載入失敗；請檢查網絡後重新開啟頁面。', 'is-error'));
  audio.addEventListener('ended', () => {
    if (state.activeStage === 'podcast' && currentPodcast().kind === 'verification') finishClosing();
    else pauseAudio('錄音已播放完畢。');
  });
  document.addEventListener('click', event => {
    const mark = event.target.closest?.('.curation-mark');
    const dataMark = event.target.closest?.('.curation-data-mark.is-reached');
    if (!state.open) return;
    if (state.activeStage === 'instruction' && mark) {
      const step = stepById.get(mark.dataset.stepId);
      if (!step || step.index > maxUnlocked()) return;
      event.preventDefault();
      setCurrent(step.index);
    } else if (state.activeStage === 'data' && dataMark) {
      const step = dataById.get(dataMark.dataset.evidenceId);
      if (!step || step.index > currentData().index) return;
      event.preventDefault();
      setDataCurrent(step.index);
    }
  }, true);
  document.addEventListener('keydown', event => {
    if (!state.open) return;
    if (state.activeStage === 'instruction' && (event.key === 'Enter' || event.key === ' ') && event.target.matches?.('.curation-mark')) {
      const step = stepById.get(event.target.dataset.stepId);
      if (step && step.index <= maxUnlocked()) { event.preventDefault(); setCurrent(step.index); }
      return;
    }
    if (/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); $('#curation-prev').click(); }
    else if (event.key === 'ArrowRight' && !$('#curation-next').disabled) { event.preventDefault(); $('#curation-next').click(); }
    else if (event.key === 'Escape' && !writingSourceWindow.hidden) {
      event.preventDefault();
      writingPreviewDismissedStepId = currentWriting().id;
      hideWritingSourcePreview(true);
    }
    else if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
  });
  window.addEventListener('scroll', () => { spotlight(); updateRoute(current()); }, {passive:true});
  window.addEventListener('resize', () => { spotlight(); updateRoute(current()); if (state.activeStage === 'podcast') applyTranscriptGeometry(); if (state.activeStage === 'writing' && !writingSourceWindow.hidden) applyWritingPreviewGeometry(); });
  window.visualViewport?.addEventListener('resize', () => { if (state.activeStage === 'podcast') applyTranscriptGeometry(); if (state.activeStage === 'writing' && !writingSourceWindow.hidden) applyWritingPreviewGeometry(); });
  window.addEventListener('pageshow', () => { if (state.open) requestAnimationFrame(() => focusSource(current())); });

  window.EDMUND_2021_B2_CURATION_DEBUG = Object.freeze({
    version:podcastLesson.version,
    steps:steps.map(({root,targetNode,markNodes,stampNode,...step}) => step),
    categorySteps:categorySteps.map(({targetNode,stampHolder,...step}) => step),
    podcastSteps:podcastSteps.map(({targetNode,...step}) => step),
    dataSteps:dataSteps.map(({targetRoot,targetNode,markNodes,...step}) => step),
    dataSources:dataLesson.sources,
    dataBank:dataLesson.bank,
    writingSteps:writingSteps.map(({targetNode,...step}) => step),
    writingTaskBriefs:writingLesson.taskBriefs,
    writingContentLedger:writingLesson.contentLedger,
    writingModels:writingLesson.models,
    writingSentenceAnalyses:writingLesson.sentenceAnalyses,
    writingSourceReferences:writingLesson.sourceReferences,
    podcastCues:podcastLesson.cues,
    listeningFields:podcastLesson.fields,
    transcriptTurns,
    recording:podcastLesson.recording,
    sourceAudit:[...sourceAudit],
    getState:() => ({...state,position:current().index,stepId:current().id,maxUnlocked:maxUnlocked()}),
    open:() => setOpen(true),
    close:() => setOpen(false),
    next:() => $('#curation-next').click(),
    prev:() => $('#curation-prev').click(),
    goById:id => {
      const instructionStep=stepById.get(id);
      const categoryStep=categoryById.get(id);
      const podcastStep=podcastById.get(id);
      const dataStep=dataById.get(id);
      const writingStep=writingById.get(id);
      if(instructionStep)setInstructionCurrent(instructionStep.index);
      else if(categoryStep&&state.stageComplete)setCategoryCurrent(categoryStep.index);
      else if(podcastStep&&state.categoryStageComplete)setPodcastCurrent(podcastStep.index, true, true);
      else if(dataStep&&state.podcastStageComplete)setDataCurrent(dataStep.index, true);
      else if(writingStep&&state.dataStageComplete)setWritingCurrent(writingStep.index,true);
    },
    setStage:id => setStage(id),
    setAudioTime:time => {
      seekAudio(time);
      if (state.activeStage === 'podcast' && reconcileTimelineToTime(time)) render(false);
      else syncPlayer();
    },
    play:() => startPlayback('normal'),
    replay:() => startPlayback('replay'),
    pause:() => pauseAudio(),
    completeCue:id => { const cue=cueById.get(id); if(cue) finishCue(cue); },
    reset:() => { state=blankState(); setOpen(true); }
  });

  document.body.dataset.curationSourceAuditCount = String(sourceAudit.length);
  document.body.dataset.curationSourceAuditSample = sourceAudit.slice(0, 8).join(' | ');
  if (sourceAudit.length) console.error('2021 B2 Super Curation source audit failed', sourceAudit);
  const deepLink = new URLSearchParams(location.search).get('curation') === '1';
  if (deepLink || state.open) setOpen(true);
})();
