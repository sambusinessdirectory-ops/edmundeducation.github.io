(() => {
  const referenceRuntime = document.createElement('script');
  referenceRuntime.src = '/paper3/2015-b2/super-curation-stage5-reference-runtime.js?v=20261201-model-boundary-v5';
  referenceRuntime.dataset.stage5ReferenceRuntime = '';
  document.head.append(referenceRuntime);
  return;
  'use strict';

  const data = window.EDMUND_2015_B2_STAGE5;
  const stage4Data = window.EDMUND_2015_B2_STAGE4;
  const stage3Data = window.EDMUND_2015_B2_STAGE3;
  const shell = window.EDMUND_2015_B2_CURATION_DEBUG;
  if (!data || !stage4Data?.units?.length || !shell || !document.querySelector('#page-11')) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  };
  const taskList = [...'ABC'];
  const evidenceById = new Map(stage4Data.units.map(unit => [unit.id, unit]));
  const cues = stage3Data?.cues || stage3Data?.cueLedger || [];
  const cueById = new Map(cues.map(cue => [cue.id, cue]));
  const mainStage = $('.curation-stage');
  const mainDock = $('.curation-dock:not(.curation-stage4-dock)');
  const launch = $('.curation-launch');
  const masks = $$('.curation-mask');

  const steps = [];
  for (const task of taskList) {
    data.preparation[task].forEach(([kind, title, guidance], order) => steps.push({
      id:`stage5-${task.toLowerCase()}-${kind}`,
      task, kind:'preparation', preparationKind:kind, title, guidance, order
    }));
    if (data.modelAuthority.approved) {
      data.models[task].units.forEach((unit, unitIndex) => {
        const base = {task, kind:'model', modelUnit:unitIndex + 1, unit, title:`Task ${task} 範文 · 第 ${unitIndex + 1} 句`};
        steps.push({...base, id:`stage5-model-${task.toLowerCase()}-${String(unitIndex + 1).padStart(2, '0')}`});
        unit[3].forEach((evidenceId, sourceIndex) => {
          steps.push({...base, kind:'source-visit', evidenceId, sourceIndex, id:`stage5-source-${task.toLowerCase()}-${String(unitIndex + 1).padStart(2, '0')}-${sourceIndex + 1}`, title:`Task ${task} · 核對範文證據`});
          steps.push({...base, kind:'source-return', evidenceId, sourceIndex, id:`stage5-return-${task.toLowerCase()}-${String(unitIndex + 1).padStart(2, '0')}-${sourceIndex + 1}`, title:`Task ${task} · 返回範文第 ${unitIndex + 1} 單位`});
        });
      });
    }
  }
  steps.forEach((step, index) => { step.index = index; step.total = steps.length; });
  const stepById = new Map(steps.map(step => [step.id, step]));
  const firstStepByTask = Object.fromEntries(taskList.map(task => [task, steps.find(step => step.task === task)]));
  const modelLayouts = {
    A:[['p',[0]],['p',[1]],['list',[2,3,4,5,6]],['p',[7]],['signoff',[8]]],
    B:[['p',[0]],['p',[1]],['p',[2,3,4,5]],['p',[6,7,8]],['p',[9]],['p',[10]],['signoff',[11]]],
    C:[['p',[0]],['p',[1]],['p',[2]],['p',[3]],['p',[4]],['p',[5,6]]]
  };
  const modelStructurePhrases = {
    A:{1:['Dear Ms Wong'],2:['I am writing on behalf of','to enquire about','We require at least','all ready by'],3:['in different colours'],4:['bearing the name'],6:['including','with the Bubblegum logo printed on their bellies'],7:['metal, not plastic','bearing the Bubblegum logo'],8:['Could you please provide us with'],9:['Yours sincerely']},
    B:{1:['Dear Ms Ma'],2:['Further to your reply','this concerns'],3:['will show','so the Peak is'],4:['Only 27% of','surveyed while'],5:['Because','could raise'],6:['was also','so this exposure could'],7:['We would need','after business hours','should take only'],8:['The only heavy items are'],9:['Filming will be quiet','we will use only'],10:['strictly confidential','only the production team','with no','so no fans'],11:['We would be grateful for'],12:['Yours sincerely']},
    C:{1:['On 13 March','while','when'],2:['The available accounts give'],3:['claimed that','however','also said that'],4:['claimed that','In contrast'],5:['portrayed','described'],6:['Other celebrities have reported'],7:['was injured when','cutting his nose']}
  };
  const modelEvidencePhrases = {
    A:{2:['Bubblegum’s Asian tour','20,000','beginning of May'],3:['Bubblegum T-shirts'],4:['souvenir Hong Kong flags','Bubblegum'],5:['temporary tattoos'],6:['soft toys','teddy bears and pandas','Bubblegum logo','bellies'],7:['metal','not plastic','keychains'],8:['tour souvenirs','quotation']},
    B:{2:['19 May'],3:['Around the World with You','famous landmarks','Peak','Hong Kong'],4:['27%','international travellers','Hong Kong airport'],5:['television, films and music videos'],6:['Visiting landmarks','USA and Europe','Hong Kong'],7:['whole Sky Deck building','midnight to 6 a.m.','six hours'],8:['60 kg camera crane','45 kg lights with stands'],9:['small CD player','mime'],10:['no social-media posts','no fans will gather'],11:['board’s approval']},
    C:{1:['13 March','Mark Nelson','Notting Hill, London','Ruari King'],3:['Gossip Week','pushed King over','walking backwards','taking photographs','help King to his feet'],4:['seriously injured','unable to walk','back on his feet','taking photographs'],5:['violent and dangerous','Malcolm Parker','gentle','never behaved violently'],6:['Donna Rae','followed late at night','contacted the police several times'],7:['Bernie Lee','pushed a camera into his face','cutting his nose']}
  };

  const blankState = () => ({
    version:data.version,
    task:'A',
    stepIds:Object.fromEntries(taskList.map(task => [task, firstStepByTask[task].id])),
    completed:[],
    visited:[],
    bookmarks:[],
    plans:{A:'',B:'',C:''},
    drafts:{A:'',B:'',C:''},
    subjects:{A:'',B:'',C:''},
    checklist:{A:{},B:{},C:{}},
    modelReveal:{A:false,B:false,C:false},
    modelPositions:{A:0,B:0,C:0},
    evidenceFilter:{A:'all',B:'all',C:'all'},
    sourceOrigin:null,
    spotlight:true,
    activeTab:'draft',
    open:false,
    complete:false
  });
  function sanitize(raw) {
    const state = blankState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return state;
    state.task = taskList.includes(raw.task) ? raw.task : 'A';
    for (const task of taskList) {
      state.stepIds[task] = stepById.has(raw.stepIds?.[task]) && stepById.get(raw.stepIds[task]).task === task ? raw.stepIds[task] : firstStepByTask[task].id;
      state.plans[task] = typeof raw.plans?.[task] === 'string' ? raw.plans[task].slice(0, 30000) : '';
      state.drafts[task] = typeof raw.drafts?.[task] === 'string' ? raw.drafts[task].slice(0, 60000) : '';
      state.subjects[task] = typeof raw.subjects?.[task] === 'string' ? raw.subjects[task].slice(0, 500) : '';
      state.checklist[task] = {};
      for (const [id] of data.checklists[task]) state.checklist[task][id] = raw.checklist?.[task]?.[id] === true;
      state.modelReveal[task] = data.modelAuthority.approved && raw.modelReveal?.[task] === true;
      state.modelPositions[task] = Number.isFinite(raw.modelPositions?.[task]) ? Math.max(0, Number(raw.modelPositions[task])) : 0;
      state.evidenceFilter[task] = ['all','data','listening','used'].includes(raw.evidenceFilter?.[task]) ? raw.evidenceFilter[task] : 'all';
    }
    state.completed = [...new Set((Array.isArray(raw.completed) ? raw.completed : []).filter(id => stepById.has(id)))];
    state.visited = [...new Set((Array.isArray(raw.visited) ? raw.visited : []).filter(id => stepById.has(id)))];
    state.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => stepById.has(id)))];
    state.sourceOrigin = raw.sourceOrigin && stepById.has(raw.sourceOrigin.stepId) ? raw.sourceOrigin : null;
    state.spotlight = raw.spotlight !== false;
    state.activeTab = ['draft','model','checklist','submission'].includes(raw.activeTab) ? raw.activeTab : 'draft';
    state.open = raw.open === true;
    state.complete = raw.complete === true;
    return state;
  }
  let state = blankState();
  try { state = sanitize(JSON.parse(localStorage.getItem(data.storageKey) || 'null')); }
  catch (error) { console.warn('2015 Stage 5 state could not be restored.', error); }
  let active = false;

  const workspace = el('section', 'stage5-workspace');
  workspace.id = 'stage5-workspace';
  workspace.hidden = true;
  workspace.setAttribute('aria-label', '2015 B2 Stage 5 writing workspace');
  workspace.innerHTML = `
    <header class="stage5-workspace-head">
      <div><small>2015 B2 · STAGE 5</small><h2>三篇寫作 · Model essays</h2></div>
      <nav id="stage5-task-tabs" aria-label="選擇寫作任務"></nav>
    </header>
    <div class="stage5-status-line"><span id="stage5-authority"></span><span id="stage5-save-status" role="status"></span></div>
    <nav class="stage5-workspace-tabs" id="stage5-workspace-tabs" aria-label="Stage 5 writing tools">
      <button type="button" data-tab="draft">提綱與草稿</button><button type="button" data-tab="model">範文導讀</button><button type="button" data-tab="checklist">任務清單</button><button type="button" data-tab="submission">答題簿及交文</button>
    </nav>
    <section id="stage5-panel-draft" class="stage5-panel" data-panel="draft"></section>
    <section id="stage5-panel-model" class="stage5-panel" data-panel="model"></section>
    <section id="stage5-panel-checklist" class="stage5-panel" data-panel="checklist"></section>
    <section id="stage5-panel-submission" class="stage5-panel" data-panel="submission"></section>`;
  $('#page-11').before(workspace);

  const dock = el('aside', 'curation-dock stage5-dock');
  dock.hidden = true;
  dock.setAttribute('aria-label', '2015 Super Curation Stage 5 writing guide');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2015 B2 · SUPER CURATION · STAGE 5</span><button type="button" id="stage5-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span>可直接查看完整範文；逐句前進時，句子功能和來源會在這裡說明。</span><button type="button" id="stage5-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="stage5-step-jump" aria-label="跳至任何 Stage 5 步驟"></select></label><label>書籤<select id="stage5-bookmark-jump" aria-label="跳至 Stage 5 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-task-jump" id="stage5-task-jump"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div>
    <div class="curation-step-meta"><span id="stage5-step-id"></span><span id="stage5-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="stage5-step-count"></span><progress id="stage5-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 5 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="stage5-spotlight"> 聚光燈</label><span>Stage 5 / 5</span></div>
    <div class="curation-content"><p id="stage5-source"></p><h2 id="stage5-title"></h2><blockquote id="stage5-quote" lang="en"></blockquote><div id="stage5-guidance"></div></div>
    <div class="curation-actions"><button type="button" id="stage5-prev">← 上一步</button><button type="button" id="stage5-help">需要更多協助</button><button type="button" id="stage5-next">下一步 →</button></div>`;
  document.body.append(dock);

  const bank = el('aside', 'curation-bank stage5-bank');
  bank.hidden = true;
  bank.setAttribute('aria-label', 'Stage 5 task evidence bank');
  bank.innerHTML = `<header><h2>Task <span id="stage5-bank-task">A</span> 證據庫</h2><p>只顯示已確認可寫資料。使用事實，不要整句照抄。</p><label>篩選 <select id="stage5-evidence-filter"><option value="all">全部</option><option value="data">Data File</option><option value="listening">錄音</option><option value="used">範文已用</option></select></label></header><ol id="stage5-evidence-list"></ol>`;
  document.body.append(bank);

  const sourcePreview = el('aside', 'stage5-source-preview');
  sourcePreview.hidden = true;
  sourcePreview.setAttribute('role', 'dialog');
  sourcePreview.setAttribute('aria-modal', 'false');
  sourcePreview.setAttribute('aria-label', 'Stage 5 source reference');
  sourcePreview.innerHTML = `<header><strong>原頁取證</strong><button type="button" id="stage5-source-close" aria-label="關閉原頁取證">×</button></header><div id="stage5-source-preview-body"></div><footer><button type="button" id="stage5-source-open-page">在原頁查看</button><button type="button" id="stage5-source-return">返回範文</button></footer>`;
  document.body.append(sourcePreview);

  const help = el('dialog', 'curation-help-dialog stage5-help-dialog');
  help.innerHTML = `<form method="dialog"><header><div><small>STAGE 5 · 寫作提示</small><h2 id="stage5-help-title"></h2></div><button value="close" aria-label="關閉提示">×</button></header><p id="stage5-help-copy"></p><div><button value="close">明白，返回寫作</button></div></form>`;
  document.body.append(help);

  const current = () => stepById.get(state.stepIds[state.task]) || firstStepByTask[state.task];
  const navigableTaskSteps = task => steps.filter(item => item.task === task);
  const wordCount = value => value.trim() ? value.trim().split(/\s+/).length : 0;
  function markModelPhrase(unit, phrase, className) {
    const canonical = value => String(value).replace(/[’‘]/g,"'").toLocaleLowerCase();
    const at = canonical(unit.textContent).indexOf(canonical(phrase));
    if (at < 0) return false;
    const walker = document.createTreeWalker(unit, NodeFilter.SHOW_TEXT);
    const nodes = []; let node, offset = 0;
    while ((node = walker.nextNode())) { nodes.push({node,start:offset,end:offset+node.length}); offset += node.length; }
    const first = nodes.find(item => item.end > at);
    const last = nodes.find(item => item.end >= at + phrase.length);
    if (!first || !last) return false;
    const range = document.createRange();
    range.setStart(first.node, at-first.start); range.setEnd(last.node, at+phrase.length-last.start);
    const mark = el('mark', className); mark.append(range.extractContents()); range.insertNode(mark); return true;
  }
  function appendModelUnit(container, task, index, {listItem=false}={}) {
    const unit = data.models[task].units[index];
    const text = listItem ? unit[0].replace(/^\s*-\s*/, '') : unit[0];
    const span = el('span', `stage5-model-text-unit stage5-model-text-unit-${task}`, text);
    span.dataset.modelUnit = String(index+1);
    for (const phrase of modelEvidencePhrases[task]?.[index+1] || []) markModelPhrase(span, phrase, `stage5-model-keyword stage5-model-keyword-${task}`);
    for (const phrase of modelStructurePhrases[task]?.[index+1] || []) markModelPhrase(span, phrase, 'stage5-model-structure');
    const step = current();
    const position = step.task === task && ['model','source-visit','source-return'].includes(step.kind) ? step.modelUnit : state.modelPositions[task];
    span.classList.toggle('is-revealed', index+1 <= position);
    span.classList.toggle('is-current', step.task === task && step.modelUnit === index+1 && ['model','source-visit','source-return'].includes(step.kind));
    container.append(span);
    return span;
  }
  function persist(message = 'Stage 5 已自動儲存在此瀏覽器。') {
    state.open = active;
    try { localStorage.setItem(data.storageKey, JSON.stringify(state)); }
    catch (error) { message = 'Stage 5 可繼續，但瀏覽器未能儲存進度。'; }
    // An inactive Stage 5 instance must not steal the shared shell's current
    // stage during pagehide. This preserves plain ?curation=1 reloads in
    // Stage 1 while still recording open/closed state when writing is active.
    if (active || shell.getState().activeStage === 'writing') {
      shell.updatePodcastState({activeStage:'writing', open:active});
    }
    $('#stage5-save-status').textContent = message;
  }

  function taskEvidence(task) {
    const brief = data.tasks[task];
    const dataItems = brief.evidenceIds.map(id => evidenceById.get(id)).filter(Boolean).map(item => ({
      id:item.id, kind:'data', page:item.printedPage, phrase:item.exactPhrase, handling:item.answerHandling, sourceId:item.sourceId
    }));
    const listening = brief.listeningCueIds.map(id => cueById.get(id)).filter(Boolean).map(item => ({
      id:`cue:${item.id}`, kind:'listening', page:3, phrase:item.quote, handling:item.note, sourceId:'2015-part-b-conference'
    }));
    return [...dataItems, ...listening];
  }

  function usedEvidence(task) {
    if (!data.modelAuthority.approved || !state.modelReveal[task]) return new Set();
    const currentStep = current();
    const position = currentStep.task === task && ['model','source-visit','source-return'].includes(currentStep.kind) ? currentStep.modelUnit : state.modelPositions[task];
    return new Set(data.models[task].units.slice(0, position).flatMap(unit => unit[3]));
  }

  function renderDraftPanel() {
    const brief = data.tasks[state.task];
    const panel = $('#stage5-panel-draft');
    panel.replaceChildren();
    if (brief.subjectField) {
      const label = el('label', 'stage5-field-label', 'Subject');
      const subject = el('input', 'stage5-subject'); subject.type = 'text'; subject.maxLength = 500; subject.value = state.subjects[state.task]; subject.setAttribute('aria-label', `Task ${state.task} email subject`);
      subject.addEventListener('input', () => { state.subjects[state.task] = subject.value; persist(); });
      label.append(subject); panel.append(label);
    }
    const planLabel = el('label', 'stage5-field-label', '提綱 / planning notes');
    const plan = el('textarea', 'stage5-plan'); plan.rows = 9; plan.value = state.plans[state.task]; plan.placeholder = '先列段落功能、內容點和證據 ID。這裡的文字不會送交 Writing Submission。'; plan.setAttribute('aria-label', `Task ${state.task} planning notes`);
    const planCount = el('small', 'stage5-count', `${wordCount(plan.value)} words · planning only`);
    plan.addEventListener('input', () => { state.plans[state.task] = plan.value; planCount.textContent = `${wordCount(plan.value)} words · planning only`; persist(); });
    planLabel.append(plan, planCount); panel.append(planLabel);
    const draftLabel = el('label', 'stage5-field-label', '自己的完整草稿 / independent draft');
    const draft = el('textarea', 'stage5-draft'); draft.rows = 18; draft.value = state.drafts[state.task]; draft.placeholder = `Task ${state.task} · around ${brief.wordTarget} words`; draft.setAttribute('aria-label', `Task ${state.task} independent draft`);
    const draftCount = el('small', 'stage5-count', `${wordCount(draft.value)} / around ${brief.wordTarget} words`);
    draft.addEventListener('input', () => { state.drafts[state.task] = draft.value; draftCount.textContent = `${wordCount(draft.value)} / around ${brief.wordTarget} words`; persist(); renderNavigation(); });
    draftLabel.append(draft, draftCount); panel.append(draftLabel);
    const note = el('p', 'stage5-safe-note', '提綱與草稿分開儲存；切換 Task、返回較早步驟或查看來源都不會清除或覆寫任何文字。'); panel.append(note);
  }

  function renderModelPanel() {
    const panel = $('#stage5-panel-model'); panel.replaceChildren();
    if (!data.modelAuthority.approved) {
      const warning = el('section', 'stage5-model-pending');
      warning.append(el('h3','',data.modelAuthority.label), el('p','',data.modelAuthority.sourceAudit), el('p','','沒有找到獲核准的 2015 範文。本頁不會把內部教師草稿冒充 benchmark，也不會在批准前顯示其內容。'));
      const button = el('button','', '範文待審核'); button.type='button'; button.disabled=true; warning.append(button); panel.append(warning); return;
    }
    const disclosure = el('details', `stage5-model-disclosure stage5-model-${state.task}`);
    disclosure.open = state.modelReveal[state.task];
    const summary = el('summary','',`查看 Task ${state.task} Full-Marks-Target 範文`);
    disclosure.append(summary);
    disclosure.addEventListener('toggle', () => {
      if (!disclosure.open || state.modelReveal[state.task]) return;
      state.modelReveal[state.task] = true;
      const firstModel = steps.find(step => step.task === state.task && step.kind === 'model');
      if (firstModel) { state.stepIds[state.task] = firstModel.id; state.modelPositions[state.task] = 1; }
      persist('範文已開啟。'); render(false);
    });
    if (state.modelReveal[state.task]) {
      const article = el('article', 'stage5-model-paper'); article.lang='en';
      article.append(el('h3','',data.models[state.task].title));
      for (const [kind,indexes] of modelLayouts[state.task]) {
        if (kind === 'list') {
          const list = el('ul','stage5-model-list');
          for (const index of indexes) { const item=el('li'); appendModelUnit(item,state.task,index,{listItem:true}); list.append(item); }
          article.append(list); continue;
        }
        const paragraph = el('p', kind === 'signoff' ? 'stage5-model-signoff' : '');
        indexes.forEach((index,position) => { if(position)paragraph.append(document.createTextNode(' '));appendModelUnit(paragraph,state.task,index); });
        article.append(paragraph);
      }
      disclosure.append(article);
    }
    panel.append(disclosure);
  }

  function renderChecklist() {
    const panel = $('#stage5-panel-checklist'); panel.replaceChildren();
    panel.append(el('h3','',`Task ${state.task} · final checklist`));
    for (const [id, copy] of data.checklists[state.task]) {
      const label = el('label','stage5-check'); const input=el('input'); input.type='checkbox'; input.checked=state.checklist[state.task][id]===true;
      input.addEventListener('change',()=>{state.checklist[state.task][id]=input.checked;persist();}); label.append(input,document.createTextNode(` ${copy}`));panel.append(label);
    }
  }

  function writeAnswerBook() {
    const brief=data.tasks[state.task], draft=state.drafts[state.task];
    if (!draft.trim()) { $('#stage5-submission-status').textContent='草稿是空白，沒有寫入答題簿。'; return; }
    const fields=brief.answerFields.map(selector=>$(selector)).filter(Boolean);
    const subject=brief.subjectField?$(brief.subjectField):null;
    const existing=[subject?.value||'',...fields.map(field=>field.value)].join('\n').trim();
    if (existing && existing !== [state.subjects[state.task],draft].join('\n').trim() && !window.confirm('答題簿已有不同內容。要用目前 Task '+state.task+' 草稿取代嗎？')) return;
    if (subject) { subject.value=state.subjects[state.task]; subject.dispatchEvent(new Event('input',{bubbles:true})); }
    if (fields[0]) { fields[0].value=draft; fields[0].dispatchEvent(new Event('input',{bubbles:true})); }
    for (const field of fields.slice(1)) { field.value=''; field.dispatchEvent(new Event('input',{bubbles:true})); }
    $('#stage5-submission-status').textContent=`只把 Task ${state.task} subject 和完整草稿寫入答題簿；提綱、證據、範文和 checklist 均未寫入。`;
  }

  function renderSubmission() {
    const panel=$('#stage5-panel-submission'); panel.replaceChildren();
    panel.append(el('h3','',`Task ${state.task} · answer-book bridge`),el('p','','只會在你按掣後寫入目前 Task 的 subject（如適用）和完整草稿。永不自動提交，也不會傳送提綱、範文、證據 ID 或 checklist。'));
    const action=el('button','stage5-copy-answer', '把自己的草稿寫入答題簿'); action.type='button'; action.addEventListener('click',writeAnswerBook); panel.append(action);
    const jump=el('a','stage5-answer-link',`前往 Task ${data.tasks[state.task].examTask} 答題欄`); jump.href=`#page-${state.task==='A'?11:state.task==='B'?13:15}`; panel.append(jump);
    panel.append(el('p','stage5-submission-status','')); panel.lastChild.id='stage5-submission-status';
    panel.append(el('p','stage5-safe-note','答題簿下方的「檢查答案及交文」仍需要你再次明確按掣；空白答案不會提交。'));
  }

  function evidenceSource(id) {
    if (id.startsWith('cue:')) { const cue=cueById.get(id.slice(4)); return cue ? {id, kind:'listening', page:3, phrase:cue.quote, handling:cue.note, selector:'#page-3'} : null; }
    const unit=evidenceById.get(id); return unit ? {id,kind:'data',page:unit.printedPage,phrase:unit.exactPhrase,handling:unit.answerHandling,selector:unit.sectionSelector||`#page-${unit.readerPage||unit.printedPage}`} : null;
  }
  function openSource(id) {
    const source=evidenceSource(id); if(!source)return;
    state.sourceOrigin={stepId:current().id,evidenceId:id,task:state.task}; persist();
    const body=$('#stage5-source-preview-body'); body.replaceChildren(el('p','stage5-source-page',source.kind==='listening'?'Skype conference · listening cue':`Data File p.${source.page}`),el('blockquote','',source.phrase),el('p','',source.handling||''));
    sourcePreview.dataset.evidenceId=id; sourcePreview.dataset.selector=source.selector; sourcePreview.hidden=false;
  }
  function closeSource() { sourcePreview.hidden=true; }
  function openSourcePage() {
    const source=evidenceSource(sourcePreview.dataset.evidenceId||''); if(!source)return;
    closeSource(); const target=$(source.selector); target?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); target?.classList.add('stage5-source-flash'); setTimeout(()=>target?.classList.remove('stage5-source-flash'),900);
  }

  function renderBank() {
    const filter=state.evidenceFilter[state.task], used=usedEvidence(state.task), list=$('#stage5-evidence-list'); list.replaceChildren(); $('#stage5-bank-task').textContent=state.task; $('#stage5-evidence-filter').value=filter;
    for(const item of taskEvidence(state.task)) {
      if(filter==='data'&&item.kind!=='data'||filter==='listening'&&item.kind!=='listening'||filter==='used'&&!used.has(item.id))continue;
      const li=el('li',used.has(item.id)?'is-used':''); li.dataset.evidenceId=item.id;
      const button=el('button','',`${item.kind==='listening'?'錄音':`p.${item.page}`} · ${item.phrase}`);button.type='button';button.addEventListener('click',()=>openSource(item.id));
      li.append(button,el('small','',item.handling||'')); list.append(li);
    }
    if(!list.children.length)list.append(el('li','stage5-empty','此篩選沒有項目。'));
  }

  function renderTabs() {
    const tabs=$('#stage5-task-tabs'); tabs.replaceChildren();
    for(const task of taskList){const b=el('button',task===state.task?'active':'',`Task ${task}`);b.type='button';b.dataset.task=task;b.setAttribute('aria-pressed',String(task===state.task));b.addEventListener('click',()=>switchTask(task));tabs.append(b);}
    $$('#stage5-workspace-tabs [data-tab]').forEach(button=>{const activeTab=button.dataset.tab===state.activeTab;button.classList.toggle('active',activeTab);button.setAttribute('aria-pressed',String(activeTab));});
    $$('.stage5-panel').forEach(panel=>{panel.hidden=panel.dataset.panel!==state.activeTab;});
  }

  function renderStageRail() {
    $$('.curation-stage-item',mainStage).forEach((button,index)=>{
      const id=button.dataset.stage,isActive=id==='writing';button.disabled=false;button.classList.toggle('active',isActive);button.classList.toggle('complete',index<4);button.setAttribute('aria-current',isActive?'step':'false');
      const count=$('.curation-stage-count',button);if(count)count.textContent=isActive?`${current().index+1}/${steps.length}`:'完成';
    });
    const fill=$('.curation-stage-fill',mainStage);if(fill)fill.style.width='80%';
  }

  function renderNavigation() {
    const step=current();
    if(!state.visited.includes(step.id))state.visited.push(step.id);
    $('#stage5-step-id').textContent=`STEP ID · ${step.id}`;$('#stage5-bookmark-count').textContent=state.bookmarks.length?`${state.bookmarks.length} 個書籤`:'尚無書籤';
    $('#stage5-step-count').textContent=`步驟 ${step.index+1} / ${steps.length} · 完成 ${state.completed.length} / ${steps.length}`;$('#stage5-progress').max=steps.length;$('#stage5-progress').value=state.completed.length;
    $('#stage5-source').textContent=`TASK ${step.task} · ${data.tasks[step.task].genre}`;$('#stage5-title').textContent=step.title;
    $('#stage5-quote').textContent=step.kind==='preparation'?step.guidance:step.unit?.[0]||'';
    const guide=$('#stage5-guidance');guide.replaceChildren();
    if(step.kind==='preparation'){guide.append(el('p','',step.guidance));if(step.preparationKind==='plan')guide.append(el('p','curation-caution','提綱由你自行決定是否填寫；證據庫可供核對。'));}
    else if(step.kind==='model'){guide.append(el('p','',step.unit[1]),el('p','',`可重用結構：${step.unit[2]}`));}
    else guide.append(el('p','',step.kind==='source-visit'?'核對原頁事實；下一步返回範文。':'已返回範文；把來源意思和句子功能分開理解。'));
    const bookmarked=state.bookmarks.includes(step.id);$('#stage5-bookmark').textContent=bookmarked?'★':'☆';$('#stage5-bookmark').setAttribute('aria-pressed',String(bookmarked));
    const taskSteps=navigableTaskSteps(state.task),localIndex=taskSteps.indexOf(step);$('#stage5-prev').disabled=localIndex<=0;
    $('#stage5-next').disabled=false;$('#stage5-next').textContent=localIndex===taskSteps.length-1?`完成 Task ${step.task} ✓`:'下一步 →';
    $('#stage5-spotlight').checked=state.spotlight;
    const jump=$('#stage5-step-jump');jump.replaceChildren();for(const item of taskSteps){const o=el('option','',`${item.index+1}. ${item.title}`);o.value=item.id;jump.append(o);}jump.value=step.id;
    const bookmarkJump=$('#stage5-bookmark-jump');bookmarkJump.replaceChildren();const p=el('option','','選擇書籤');p.value='';bookmarkJump.append(p);for(const id of state.bookmarks){const item=stepById.get(id);if(item?.task!==state.task)continue;const o=el('option','',`${item.index+1}. ${item.title}`);o.value=id;bookmarkJump.append(o);}
  }

  function spotlight() {
    const target=workspace;if(!active||!state.spotlight||!target||workspace.hidden){masks.forEach(mask=>mask.hidden=true);return;}
    const rect=target.getBoundingClientRect(),pad=12,w=innerWidth,h=innerHeight;const [top,left,right,bottom]=masks;
    if(!top||!left||!right||!bottom)return;
    Object.assign(top.style,{left:'0px',top:'0px',width:`${w}px`,height:`${Math.max(0,rect.top-pad)}px`});Object.assign(bottom.style,{left:'0px',top:`${Math.min(h,rect.bottom+pad)}px`,width:`${w}px`,height:`${Math.max(0,h-rect.bottom-pad)}px`});Object.assign(left.style,{left:'0px',top:`${Math.max(0,rect.top-pad)}px`,width:`${Math.max(0,rect.left-pad)}px`,height:`${Math.min(h,rect.height+pad*2)}px`});Object.assign(right.style,{left:`${Math.min(w,rect.right+pad)}px`,top:`${Math.max(0,rect.top-pad)}px`,width:`${Math.max(0,w-rect.right-pad)}px`,height:`${Math.min(h,rect.height+pad*2)}px`});masks.forEach(mask=>mask.hidden=false);
  }

  function render(focus=false) {
    renderStageRail();renderDraftPanel();renderModelPanel();renderChecklist();renderSubmission();renderTabs();renderBank();renderNavigation();
    $('#stage5-authority').textContent=data.modelAuthority.approved?'Model authority: canonical Full-Marks-Target set':'Model authority: pending approval · learner benchmark hidden';persist();
    if(focus){const unit=current().modelUnit?workspace.querySelector(`[data-model-unit="${current().modelUnit}"]`):null;(unit||workspace).scrollIntoView({block:unit?'center':'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});requestAnimationFrame(()=>spotlight());}else spotlight();
    window.dispatchEvent(new CustomEvent('super-curation:render',{detail:{stage:5,task:state.task,stepId:current().id,index:current().index,completed:state.completed}}));
  }

  function switchTask(task) { if(!taskList.includes(task))return;closeSource();state.task=task;if(state.activeTab==='model'&&!state.modelReveal[task]){const first=steps.find(step=>step.task===task&&step.kind==='model');if(first){state.modelReveal[task]=true;state.stepIds[task]=first.id;state.modelPositions[task]=1;}}render(false); }
  function go(stepOrIndex) {
    let step=typeof stepOrIndex==='string'?stepById.get(stepOrIndex):steps[Number(stepOrIndex)];
    if(!step)return;
    state.task=step.task;state.stepIds[step.task]=step.id;
    if(step.kind==='model'||step.kind==='source-visit'||step.kind==='source-return'){state.modelReveal[step.task]=true;state.modelPositions[step.task]=step.modelUnit;state.activeTab='model';}
    render(true);
    if(step.kind==='source-visit')openSource(step.evidenceId);
    else if(step.kind==='source-return')closeSource();
  }
  function next() {
    const step=current();if(!state.completed.includes(step.id))state.completed.push(step.id);
    const taskSteps=navigableTaskSteps(step.task),i=taskSteps.indexOf(step);if(i<taskSteps.length-1)go(taskSteps[i+1].id);else{const nextTask=taskList[taskList.indexOf(step.task)+1];if(nextTask)switchTask(nextTask);else{state.complete=true;persist('Stage 5 三項任務流程已完成。');render(false);}}
  }
  function prev() { const step=current(),taskSteps=navigableTaskSteps(step.task),i=taskSteps.indexOf(step);if(i>0)go(taskSteps[i-1].id); }

  function activate({focus=true}={}) {
    if(active)return;
    window.EDMUND_2015_B2_STAGE3_DEBUG?.deactivate?.();window.EDMUND_2015_B2_STAGE4_DEBUG?.deactivate?.();
    active=true;workspace.hidden=false;dock.hidden=false;bank.hidden=false;mainStage.hidden=false;if(mainDock)mainDock.hidden=true;
    document.body.classList.add('curation-active','curation-stage5-active');launch?.setAttribute('aria-pressed','true');if(launch)launch.textContent='✦ 離開 Curation';render(focus);
  }
  function deactivate(targetStage='') {
    active=false;workspace.hidden=true;dock.hidden=true;bank.hidden=true;closeSource();masks.forEach(mask=>mask.hidden=true);document.body.classList.remove('curation-stage5-active');persist('Stage 5 已儲存。');
    if(!targetStage){document.body.classList.remove('curation-active');launch?.setAttribute('aria-pressed','false');if(launch)launch.textContent='✦ Super Curation';shell.updatePodcastState({activeStage:'writing',open:false});return;}
    shell.updatePodcastState({activeStage:targetStage,open:true});
    if(targetStage==='data')window.EDMUND_2015_B2_STAGE4_DEBUG?.activate?.();else if(targetStage==='podcast')window.EDMUND_2015_B2_STAGE3_DEBUG?.activate?.();else{shell.setStage(targetStage);if(mainDock)mainDock.hidden=false;}
  }

  $('#stage5-close').addEventListener('click',()=>deactivate());$('#stage5-prev').addEventListener('click',prev);$('#stage5-next').addEventListener('click',next);
  $('#stage5-bookmark').addEventListener('click',()=>{const id=current().id;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(item=>item!==id):[...state.bookmarks,id];render(false);});
  $('#stage5-step-jump').addEventListener('change',event=>go(event.target.value));$('#stage5-bookmark-jump').addEventListener('change',event=>{if(event.target.value)go(event.target.value);event.target.value='';});
  $('#stage5-task-jump').addEventListener('click',event=>{const task=event.target.closest('[data-task]')?.dataset.task;if(task)switchTask(task);});
  $('#stage5-spotlight').addEventListener('change',event=>{state.spotlight=event.target.checked;spotlight();persist();});
  $('#stage5-help').addEventListener('click',()=>{$('#stage5-help-title').textContent=current().title;$('#stage5-help-copy').textContent=current().guidance||current().unit?.[1]||'先核對任務、來源和你自己的草稿。';help.showModal();});
  $('#stage5-evidence-filter').addEventListener('change',event=>{state.evidenceFilter[state.task]=event.target.value;renderBank();persist();});
  $('#stage5-workspace-tabs').addEventListener('click',event=>{const tab=event.target.closest('[data-tab]')?.dataset.tab;if(!tab)return;state.activeTab=tab;if(tab==='model'&&!state.modelReveal[state.task]){const first=steps.find(step=>step.task===state.task&&step.kind==='model');if(first){state.modelReveal[state.task]=true;state.stepIds[state.task]=first.id;state.modelPositions[state.task]=1;}}render(tab==='model');});
  $('#stage5-source-close').addEventListener('click',closeSource);$('#stage5-source-return').addEventListener('click',closeSource);$('#stage5-source-open-page').addEventListener('click',openSourcePage);
  mainStage.addEventListener('click',event=>{const button=event.target.closest?.('[data-stage]');if(!button)return;const id=button.dataset.stage;if(id==='writing'){event.preventDefault();event.stopImmediatePropagation();activate();}else if(active){event.preventDefault();event.stopImmediatePropagation();deactivate(id);}},true);
  launch?.addEventListener('click',event=>{if(active){event.preventDefault();event.stopImmediatePropagation();deactivate();}else if(shell.getState().activeStage==='writing'){event.preventDefault();event.stopImmediatePropagation();activate();}},true);
  document.addEventListener('keydown',event=>{if(!active||help.open||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;if(event.key==='ArrowLeft'){event.preventDefault();prev();}else if(event.key==='ArrowRight'&&!$('#stage5-next').disabled){event.preventDefault();next();}else if(event.key==='Escape'){event.preventDefault();deactivate();}});
  window.addEventListener('scroll',()=>{if(active)spotlight();},{passive:true});window.addEventListener('resize',()=>{if(active)spotlight();});window.addEventListener('pagehide',()=>persist());

  window.EDMUND_2015_B2_STAGE5_DEBUG=Object.freeze({
    version:data.version,steps,getState:()=>({...state,active,index:current().index,stepId:current().id,total:steps.length}),activate,deactivate,go,select:go,switchTask,
    setPlan:(task,value)=>{state.plans[task]=String(value);render(false);},setDraft:(task,value)=>{state.drafts[task]=String(value);render(false);},setSubject:(task,value)=>{state.subjects[task]=String(value);render(false);},
    setChecklist:(task,id,value)=>{if(id in state.checklist[task])state.checklist[task][id]=value!==false;render(false);},openSource,writeAnswerBook,
    reset:()=>{state=blankState();if(active)render(false);persist('Stage 5 已重設。');}
  });

  // Register only the final answer-book fields with the shared writing bridge.
  // Planning, evidence, model and checklist UI deliberately have no data-save
  // attributes, so they cannot enter a submission payload.
  for (const task of taskList) {
    data.tasks[task].answerFields.forEach((selector, index) => {
      const field=$(selector);if(!field)return;
      field.dataset.save=`task${data.tasks[task].examTask}-page${index+1}`;
      field.dataset.wordTask=String(data.tasks[task].examTask);
    });
  }
  if (!document.querySelector('script[data-paper3-writing-reader]')) {
    const reader=document.createElement('script');reader.type='module';reader.src='/paper3-writing-reader.mjs?v=20261130-stage5-v1';reader.dataset.paper3WritingReader='';document.head.append(reader);
  }

  const params=new URLSearchParams(location.search);const direct=params.get('curation')==='1'&&params.get('stage')==='writing';
  if(direct||(shell.getState().activeStage==='writing'&&shell.getState().open))activate({focus:true});
})();
