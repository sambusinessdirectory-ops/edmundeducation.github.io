(() => {
  'use strict';

  const data = window.EDMUND_2015_B2_STAGE5;
  const sentenceAnalyses = window.EDMUND_2015_B2_STAGE5_ANALYSES;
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
  const pageByTask = {A:11, B:13, C:15};
  const taskSection = task => $(`#page-${pageByTask[task]} .answer-book`);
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
      id:`stage5-${task.toLowerCase()}-${kind}`, task, kind:'preparation', preparationKind:kind, title, guidance, order
    }));
    data.models[task].units.forEach((unit, unitIndex) => {
      const base = {task, kind:'model', modelUnit:unitIndex + 1, unit, title:`Task ${task} 範文 · 第 ${unitIndex + 1} 句`};
      steps.push({...base, id:`stage5-model-${task.toLowerCase()}-${String(unitIndex + 1).padStart(2, '0')}`});
      unit[3].forEach((evidenceId, sourceIndex) => {
        steps.push({...base, kind:'source-visit', evidenceId, sourceIndex, id:`stage5-source-${task.toLowerCase()}-${String(unitIndex + 1).padStart(2, '0')}-${sourceIndex + 1}`, title:`Task ${task} · 核對範文證據`});
        steps.push({...base, kind:'source-return', evidenceId, sourceIndex, id:`stage5-return-${task.toLowerCase()}-${String(unitIndex + 1).padStart(2, '0')}-${sourceIndex + 1}`, title:`Task ${task} · 返回範文第 ${unitIndex + 1} 句`});
      });
    });
  }
  steps.forEach((step, index) => { step.index = index; step.total = steps.length; });
  const stepById = new Map(steps.map(step => [step.id, step]));
  const firstStepByTask = Object.fromEntries(taskList.map(task => [task, steps.find(step => step.task === task)]));
  const firstModelByTask = Object.fromEntries(taskList.map(task => [task, steps.find(step => step.task === task && step.kind === 'model')]));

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
    version:data.version, task:'A',
    stepIds:Object.fromEntries(taskList.map(task => [task, firstStepByTask[task].id])),
    completed:[], visited:[], bookmarks:[], plans:{A:'',B:'',C:''}, drafts:{A:'',B:'',C:''}, subjects:{A:'',B:'',C:''},
    checklist:{A:{},B:{},C:{}}, modelReveal:{A:false,B:false,C:false}, modelPositions:{A:0,B:0,C:0},
    evidenceFilter:{A:'all',B:'all',C:'all'}, sourceOrigin:null, spotlight:false, open:false, complete:false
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
      for (const [id] of data.checklists[task]) state.checklist[task][id] = raw.checklist?.[task]?.[id] === true;
      state.modelReveal[task] = raw.modelReveal?.[task] === true;
      state.modelPositions[task] = Number.isFinite(raw.modelPositions?.[task]) ? Math.max(0, Number(raw.modelPositions[task])) : 0;
      state.evidenceFilter[task] = ['all','data','listening','used'].includes(raw.evidenceFilter?.[task]) ? raw.evidenceFilter[task] : 'all';
    }
    state.completed = [...new Set((Array.isArray(raw.completed) ? raw.completed : []).filter(id => stepById.has(id)))];
    state.visited = [...new Set((Array.isArray(raw.visited) ? raw.visited : []).filter(id => stepById.has(id)))];
    state.bookmarks = [...new Set((Array.isArray(raw.bookmarks) ? raw.bookmarks : []).filter(id => stepById.has(id)))];
    state.sourceOrigin = raw.sourceOrigin && stepById.has(raw.sourceOrigin.stepId) ? raw.sourceOrigin : null;
    state.spotlight = raw.spotlight === true;
    state.open = raw.open === true;
    state.complete = raw.complete === true;
    return state;
  }
  let state = blankState();
  try { state = sanitize(JSON.parse(localStorage.getItem(data.storageKey) || 'null')); }
  catch (error) { console.warn('2015 Stage 5 state could not be restored.', error); }
  let active = false;
  let syncingDetails = false;

  function wrapTextRange(root, start, end, className) {
    if (!(end > start)) return false;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; let node, offset = 0;
    while ((node = walker.nextNode())) { nodes.push({node,start:offset,end:offset+node.length}); offset += node.length; }
    const first = nodes.find(item => item.end > start), last = nodes.find(item => item.end >= end);
    if (!first || !last) return false;
    const range = document.createRange(); range.setStart(first.node, start-first.start); range.setEnd(last.node, end-last.start);
    const mark = el('mark', className); mark.append(range.extractContents()); range.insertNode(mark); return true;
  }
  function markPhrase(root, phrase, className) {
    const canonical = value => String(value).replace(/[’‘]/g,"'").toLocaleLowerCase();
    const text = canonical(root.textContent), needle = canonical(phrase), at = text.indexOf(needle);
    if (at < 0) return false;
    return wrapTextRange(root, at, at + phrase.length, className);
  }
  function searchable(value) {
    const raw=String(value), map=[];let text='';
    for(let index=0;index<raw.length;index+=1){
      const folded=raw[index].normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
      for(const char of folded){
        if(/[a-z0-9%]/.test(char)){text+=char;map.push(index);}
        else if(text&&!text.endsWith(' ')){text+=' ';map.push(index);}
      }
    }
    while(text.endsWith(' ')){text=text.slice(0,-1);map.pop();}
    return {text,map};
  }
  function markNormalizedPhrase(root, phrase, className) {
    const haystack=searchable(root.textContent), needle=searchable(phrase).text;
    if(!needle)return false;const at=haystack.text.indexOf(needle);if(at<0)return false;
    return wrapTextRange(root,haystack.map[at],haystack.map[at+needle.length-1]+1,className);
  }
  function markFlexiblePhrase(root, phrase, className) {
    if(markPhrase(root,phrase,className)||markNormalizedPhrase(root,phrase,className))return true;
    const parts=String(phrase).split(/…|\.{3,}/).map(part=>part.trim()).filter(part=>searchable(part).text.length>=4);
    let marked=false;for(const part of parts)marked=markNormalizedPhrase(root,part,className)||marked;return marked;
  }
  function cloneEquivalent(original, copy, target) {
    if(!original||!copy||!target||!original.contains(target))return null;
    const path=[];let node=target;
    while(node&&node!==original){const parent=node.parentElement;if(!parent)return null;path.unshift([...parent.children].indexOf(node));node=parent;}
    let clone=copy;for(const index of path){clone=clone?.children?.[index];if(!clone)return null;}return clone;
  }
  function markVisualTarget(target) {
    if(!target)return false;
    if(target.matches('tr')){const cells=$$('th,td',target);(cells.length?cells:[target]).forEach(cell=>cell.classList.add('stage5-preview-source-ink'));return true;}
    target.classList.add('stage5-preview-source-ink','stage5-preview-source-visual-ink');return true;
  }
  function appendModelUnit(container, task, index, {listItem=false}={}) {
    const unit = data.models[task].units[index];
    const text = listItem ? unit[0].replace(/^\s*-\s*/, '') : unit[0];
    const span = el('span', `stage5-model-text-unit stage5-model-text-unit-${task}`, text);
    span.dataset.modelTask = task; span.dataset.modelUnit = String(index+1);
    for (const phrase of modelEvidencePhrases[task]?.[index+1] || []) markPhrase(span, phrase, `stage5-model-keyword stage5-model-keyword-${task}`);
    for (const phrase of modelStructurePhrases[task]?.[index+1] || []) markPhrase(span, phrase, 'stage5-model-structure');
    container.append(span); return span;
  }
  function mountModel(task) {
    const card = taskSection(task); if (!card || $(`#curation-model-${task}`)) return;
    const details = el('details', `stage5-model-disclosure stage5-model-${task} curation-model-essay`); details.id=`curation-model-${task}`;
    details.append(el('summary','',`查看 Task ${task} 參考範文 · Full-Marks-Target Model`));
    const article = el('article','stage5-model-paper'); article.lang='en'; article.append(el('h3','',data.models[task].title));
    for (const [kind,indexes] of modelLayouts[task]) {
      if (kind === 'list') {
        const list = el('ul','stage5-model-list');
        for (const index of indexes) { const item=el('li'); appendModelUnit(item,task,index,{listItem:true}); list.append(item); }
        article.append(list); continue;
      }
      const paragraph = el('p', kind === 'signoff' ? 'stage5-model-signoff' : '');
      indexes.forEach((index, position) => { if (position) paragraph.append(document.createTextNode(' ')); appendModelUnit(paragraph,task,index); });
      article.append(paragraph);
    }
    details.append(article); card.append(details);
    details.addEventListener('toggle', () => {
      if (syncingDetails) return;
      state.modelReveal[task] = details.open;
      if (details.open) {
        if (!active) activate({focus:false});
        const selected = stepById.get(state.stepIds[task]);
        if (!selected || !['model','source-visit','source-return'].includes(selected.kind)) state.stepIds[task] = firstModelByTask[task].id;
        state.task = task; state.modelPositions[task] = Math.max(1, state.modelPositions[task]); render(true);
      } else persist();
    });
  }
  taskList.forEach(mountModel);

  const dock = el('aside', 'curation-dock stage5-dock');
  dock.hidden = true; dock.setAttribute('aria-label', '2015 Super Curation Stage 5 writing guide');
  dock.innerHTML = `
    <div class="curation-top"><span class="curation-kicker">2015 B2 · SUPER CURATION · STAGE 5</span><button type="button" id="stage5-close" aria-label="關閉 Super Curation">×</button></div>
    <div class="curation-header"><span>逐句閱讀三篇參考範文；句子功能、可重用結構和來源會在這裡說明。</span><button type="button" id="stage5-bookmark" aria-label="將本步加入書籤" aria-pressed="false">☆</button></div>
    <div class="curation-jump"><label>跳至任何步驟<select id="stage5-step-jump" aria-label="跳至任何 Stage 5 步驟"></select></label><label>書籤<select id="stage5-bookmark-jump" aria-label="跳至 Stage 5 書籤"><option value="">選擇書籤</option></select></label></div>
    <div class="curation-task-jump" id="stage5-task-jump"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div>
    <div class="curation-step-meta"><span id="stage5-step-id"></span><span id="stage5-bookmark-count"></span></div>
    <div class="curation-local-progress"><span id="stage5-step-count"></span><progress id="stage5-progress" min="0" max="${steps.length}" value="0" aria-label="Stage 5 完成進度"></progress></div>
    <div class="curation-options"><label><input type="checkbox" id="stage5-spotlight"> 聚光燈</label><span>Stage 5 / 5</span></div>
    <div class="curation-content"><p id="stage5-source"></p><h2 id="stage5-title"></h2><blockquote id="stage5-quote" lang="en"></blockquote><div id="stage5-guidance"></div></div>
    <div class="curation-actions"><button type="button" id="stage5-prev">← 上一步</button><button type="button" id="stage5-help">需要更多協助</button><button type="button" id="stage5-next">下一步 →</button></div>`;
  document.body.append(dock);

  const bank = el('aside', 'curation-bank stage5-bank');
  bank.hidden = true; bank.setAttribute('aria-label', 'Stage 5 task evidence bank');
  bank.innerHTML = `<header><h2>Task <span id="stage5-bank-task">A</span> 證據庫</h2><p>紅線表示這個來源已在範文中使用。</p><label>篩選 <select id="stage5-evidence-filter"><option value="all">全部</option><option value="data">Data File</option><option value="listening">錄音</option><option value="used">範文已用</option></select></label></header><ol id="stage5-evidence-list"></ol>`;
  document.body.append(bank);

  const sourcePreview = el('aside', 'stage5-source-preview');
  sourcePreview.hidden = true; sourcePreview.setAttribute('role','dialog'); sourcePreview.setAttribute('aria-modal','false'); sourcePreview.setAttribute('aria-label','Stage 5 original source reference');
  sourcePreview.innerHTML = `<header><strong>原頁取證</strong><span>藍線：範文已用來源</span><button type="button" id="stage5-source-close" aria-label="關閉原頁取證">×</button></header><div id="stage5-source-preview-body"></div><footer><button type="button" id="stage5-source-open-page">在原頁查看</button><button type="button" id="stage5-source-return">返回範文</button></footer>`;
  document.body.append(sourcePreview);

  const help = el('dialog', 'curation-help-dialog stage5-help-dialog');
  help.innerHTML = `<form method="dialog"><header><div><small>STAGE 5 · 寫作提示</small><h2 id="stage5-help-title"></h2></div><button value="close" aria-label="關閉提示">×</button></header><p id="stage5-help-copy"></p><div><button value="close">明白，返回範文</button></div></form>`;
  document.body.append(help);

  const current = () => stepById.get(state.stepIds[state.task]) || firstStepByTask[state.task];
  function persist() {
    state.open = active;
    try { localStorage.setItem(data.storageKey, JSON.stringify(state)); } catch (error) { console.warn('2015 Stage 5 state could not be saved.',error); }
    if (active || shell.getState().activeStage === 'writing') shell.updatePodcastState({activeStage:'writing', open:active});
  }
  function showAnswerBook() { const filter=$('[data-filter="qab"]');if(filter?.getAttribute('aria-pressed')!=='true')filter.click(); }
  function evidenceSource(id) {
    if (id.startsWith('cue:')) { const cue=cueById.get(id.slice(4)),transcript=stage3Data.transcript?.find(item=>item.id===cue?.transcriptTarget); return cue ? {id,kind:'listening',page:3,phrase:cue.quote,handling:cue.note,selector:'#page-3',transcript} : null; }
    const unit=evidenceById.get(id); return unit ? {id,kind:'data',page:unit.printedPage,phrase:unit.exactPhrase,normalizedPhrase:unit.normalizedPhrase,handling:unit.answerHandling,selector:unit.sectionSelector||`#page-${unit.readerPage||unit.printedPage}`,targetSelector:unit.targetSelector,targetKind:unit.targetKind} : null;
  }
  function taskEvidence(task) {
    const brief=data.tasks[task];return [...brief.evidenceIds.map(id=>evidenceSource(id)).filter(Boolean),...brief.listeningCueIds.map(id=>evidenceSource(`cue:${id}`)).filter(Boolean)];
  }
  function usedEvidence(task) {
    const step=current();const position=step.task===task&&['model','source-visit','source-return'].includes(step.kind)?step.modelUnit:state.modelPositions[task];
    return new Set(data.models[task].units.slice(0,position).flatMap(unit=>unit[3]));
  }
  function openSource(id) {
    const source=evidenceSource(id); if(!source)return;
    state.sourceOrigin={stepId:current().id,evidenceId:id,task:state.task};persist();
    const body=$('#stage5-source-preview-body');body.replaceChildren();
    if(source.kind==='listening'&&source.transcript){
      const article=el('article','stage5-preview-transcript');article.append(el('h2','',`${source.transcript.speaker} · Conference Call`));
      const english=el('p','stage5-preview-transcript-en',source.transcript.en),chinese=el('p','translation stage5-preview-transcript-zh',source.transcript.zh);article.append(english,chinese);
      markFlexiblePhrase(english,source.phrase,'stage5-preview-source-ink');body.append(article);
    }else{
      const original=$(`#page-${source.page}`)||$(source.selector);
      if(original){
        const originalTarget=source.targetSelector?$(source.targetSelector):null,copy=original.cloneNode(true),copyTarget=cloneEquivalent(original,copy,originalTarget);
        copy.hidden=false;copy.classList.add('stage5-preview-page');copy.removeAttribute('id');$$('[id]',copy).forEach(node=>node.removeAttribute('id'));$$('script',copy).forEach(node=>node.remove());copy.setAttribute('inert','');
        const plain=source.phrase.replace(/[“”"]/g,'').trim();let marked=source.targetKind==='visual'&&markVisualTarget(copyTarget);
        if(!marked)marked=markFlexiblePhrase(copy,source.phrase,'stage5-preview-source-ink')||markFlexiblePhrase(copy,plain,'stage5-preview-source-ink');
        if(!marked&&source.normalizedPhrase)marked=markNormalizedPhrase(copy,source.normalizedPhrase,'stage5-preview-source-ink');
        if(!marked)markVisualTarget(copyTarget);body.append(copy);
      }else{const quote=el('blockquote','',source.phrase);body.append(quote);markFlexiblePhrase(quote,source.phrase,'stage5-preview-source-ink');}
    }
    $('.stage5-source-preview>header strong').textContent=source.kind==='listening'?'Conference Call · 錄音逐字稿原文':`Data File 第 ${source.page} 頁 · 原文`;
    sourcePreview.dataset.evidenceId=id;sourcePreview.dataset.selector=source.selector;sourcePreview.hidden=false;
    requestAnimationFrame(()=>{const target=$('.stage5-preview-source-ink',body);if(!target)return;const targetRect=target.getBoundingClientRect(),bodyRect=body.getBoundingClientRect();body.scrollTop+=targetRect.top-bodyRect.top-Math.max(24,body.clientHeight*.28);});
  }
  function closeSource(){sourcePreview.hidden=true;}
  function openSourcePage(){const source=evidenceSource(sourcePreview.dataset.evidenceId||'');if(!source)return;closeSource();$('[data-filter="data"]')?.click();const target=$(source.selector)||$(`#page-${source.page}`);target?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});target?.classList.add('stage5-source-flash');setTimeout(()=>target?.classList.remove('stage5-source-flash'),900);}
  function renderBank(){
    const filter=state.evidenceFilter[state.task],used=usedEvidence(state.task),list=$('#stage5-evidence-list');list.replaceChildren();$('#stage5-bank-task').textContent=state.task;$('#stage5-evidence-filter').value=filter;
    for(const item of taskEvidence(state.task)){if(filter==='data'&&item.kind!=='data'||filter==='listening'&&item.kind!=='listening'||filter==='used'&&!used.has(item.id))continue;const li=el('li',used.has(item.id)?'is-used':'');li.dataset.evidenceId=item.id;const button=el('button');button.type='button';button.append(el('span','stage5-bank-ink',`${item.kind==='listening'?'錄音':`p.${item.page}`} · ${item.phrase}`));button.addEventListener('click',()=>openSource(item.id));li.append(button,el('small','',item.handling||''));list.append(li);}if(!list.children.length)list.append(el('li','stage5-empty','此篩選沒有項目。'));
  }
  function syncModels(){
    const step=current();syncingDetails=true;for(const task of taskList){const details=$(`#curation-model-${task}`);if(details)details.open=state.modelReveal[task];$$('[data-model-task="'+task+'"]').forEach(unit=>{const number=Number(unit.dataset.modelUnit),activeUnit=step.task===task&&['model','source-visit','source-return'].includes(step.kind)&&step.modelUnit===number;unit.classList.toggle('is-revealed',number<=state.modelPositions[task]);unit.classList.toggle('is-current',activeUnit);});}syncingDetails=false;
  }
  function renderStageRail(){$$('.curation-stage-item',mainStage).forEach((button,index)=>{const isActive=button.dataset.stage==='writing';button.disabled=false;button.classList.toggle('active',isActive);button.classList.toggle('complete',index<4);button.setAttribute('aria-current',isActive?'step':'false');const count=$('.curation-stage-count',button);if(count)count.textContent=isActive?`${current().index+1}/${steps.length}`:'完成';});const fill=$('.curation-stage-fill',mainStage);if(fill)fill.style.width='80%';}
  function renderSentenceAnalysis(guide,step){
    const analysis=sentenceAnalyses?.analyses?.[step.task]?.[step.modelUnit-1];
    if(!analysis){
      guide.append(el('p','curation-warning','這個句子分析尚未載入。'),el('p','curation-process',step.unit?.[1]||''),el('p','',`可重用結構：${step.unit?.[2]||''}`));
      return;
    }
    const routeCopy=step.kind==='source-visit'
      ? '原文核對｜藍線是本句使用的內容點。'
      : step.kind==='source-return'
        ? '返回範文｜留意來源意思如何改寫成這個句型。'
        : step.unit[3].length
          ? `本句用了 ${step.unit[3].length} 個來源點；下一步核對。`
          : '本句重點是文體、組織或語氣。';
    const panel=el('section',`stage5-analysis stage5-analysis-${step.task}`);
    panel.dataset.stage5Analysis='';
    panel.dataset.task=step.task;
    panel.dataset.modelUnit=String(step.modelUnit);
    const route=el('p',`stage5-analysis-route-note is-${step.kind}`,routeCopy);
    const head=el('header','stage5-analysis-head');
    head.append(el('span','stage5-analysis-task',`Task ${step.task} · Unit ${step.modelUnit}`),el('h3','stage5-analysis-title',analysis.title));
    const mission=el('section','stage5-analysis-mission');
    mission.dataset.analysisSection='purpose';
    mission.append(el('h4','stage5-analysis-label','用途'),el('p','',step.unit[1]));
    const focus=el('section','stage5-analysis-focus');
    focus.dataset.analysisSection='focus';
    focus.append(el('h4','stage5-analysis-label','句型'),el('code','',analysis.focus));
    const parts=el('div','stage5-analysis-parts');
    parts.dataset.analysisSection='parts';
    for(const part of analysis.parts){
      const item=el('article','stage5-analysis-part');
      item.append(el('strong','',part.chunk),el('span','',part.role));
      parts.append(item);
    }
    const transfer=el('section','stage5-analysis-card stage5-analysis-transfer');
    transfer.dataset.analysisSection='transfer';
    transfer.append(el('h4','stage5-analysis-label','套用'),el('p','stage5-analysis-example',analysis.transfer.example));
    panel.append(route,head,mission,focus,parts,transfer);
    guide.append(panel);
  }
  function renderNavigation(){
    const step=current();if(!state.visited.includes(step.id))state.visited.push(step.id);$('#stage5-step-id').textContent=`STEP ID · ${step.id}`;$('#stage5-bookmark-count').textContent=state.bookmarks.length?`${state.bookmarks.length} 個書籤`:'尚無書籤';$('#stage5-step-count').textContent=`步驟 ${step.index+1} / ${steps.length} · 完成 ${state.completed.length} / ${steps.length}`;$('#stage5-progress').value=state.completed.length;
    const source=step.kind==='source-visit'?evidenceSource(step.evidenceId):null;$('#stage5-source').textContent=source?`範文取證 · ${source.kind==='listening'?'錄音':`Data File 第 ${source.page} 頁`}`:`TASK ${step.task} · ${data.tasks[step.task].genre}`;$('#stage5-title').textContent=step.title;$('#stage5-quote').textContent=step.kind==='preparation'?step.guidance:step.unit?.[0]||'';
    const guide=$('#stage5-guidance');guide.replaceChildren();if(step.kind==='preparation')guide.append(el('p','curation-process',step.guidance),el('p','curation-caution','參考範文可隨時直接開啟；不要求先填寫草稿。'));else renderSentenceAnalysis(guide,step);
    const bookmarked=state.bookmarks.includes(step.id);$('#stage5-bookmark').textContent=bookmarked?'★':'☆';$('#stage5-bookmark').setAttribute('aria-pressed',String(bookmarked));$('#stage5-prev').disabled=step.index===0;$('#stage5-next').disabled=false;$('#stage5-next').textContent=step.index===steps.length-1?'Stage 5 完成 ✓':'下一步 →';$('#stage5-spotlight').checked=state.spotlight;$$('#stage5-task-jump [data-task]').forEach(button=>button.classList.toggle('active',button.dataset.task===state.task));
    const jump=$('#stage5-step-jump');jump.replaceChildren();for(const item of steps){const option=el('option','',`${item.index+1}. Task ${item.task} · ${item.title}`);option.value=item.id;jump.append(option);}jump.value=step.id;const bookmarks=$('#stage5-bookmark-jump');bookmarks.replaceChildren();const empty=el('option','','選擇書籤');empty.value='';bookmarks.append(empty);for(const id of state.bookmarks){const item=stepById.get(id);if(!item)continue;const option=el('option','',`${item.index+1}. Task ${item.task} · ${item.title}`);option.value=id;bookmarks.append(option);}
  }
  function spotlight(){document.body.classList.toggle('stage5-spotlight-on',active&&state.spotlight);const allMasks=$$('.curation-mask'),step=current(),target=step.modelUnit?$('[data-model-task="'+step.task+'"][data-model-unit="'+step.modelUnit+'"]'):taskSection(step.task);if(!active||!state.spotlight||!target){allMasks.forEach(mask=>mask.hidden=true);return;}const rect=target.getBoundingClientRect(),pad=10,w=innerWidth,h=innerHeight,[top,left,right,bottom]=allMasks;if(!top||!left||!right||!bottom)return;Object.assign(top.style,{left:'0px',top:'0px',width:`${w}px`,height:`${Math.max(0,rect.top-pad)}px`});Object.assign(bottom.style,{left:'0px',top:`${Math.min(h,rect.bottom+pad)}px`,width:`${w}px`,height:`${Math.max(0,h-rect.bottom-pad)}px`});Object.assign(left.style,{left:'0px',top:`${Math.max(0,rect.top-pad)}px`,width:`${Math.max(0,rect.left-pad)}px`,height:`${Math.min(h,rect.height+pad*2)}px`});Object.assign(right.style,{left:`${Math.min(w,rect.right+pad)}px`,top:`${Math.max(0,rect.top-pad)}px`,width:`${Math.max(0,w-rect.right-pad)}px`,height:`${Math.min(h,rect.height+pad*2)}px`});allMasks.forEach(mask=>mask.hidden=false);}
  function focusCurrent(){showAnswerBook();requestAnimationFrame(spotlight);}
  function render(focus=false){const step=current();if(['model','source-visit','source-return'].includes(step.kind)){state.modelReveal[step.task]=true;state.modelPositions[step.task]=step.modelUnit;}renderStageRail();syncModels();renderBank();renderNavigation();persist();if(focus)focusCurrent();else spotlight();window.dispatchEvent(new CustomEvent('super-curation:render',{detail:{stage:5,task:state.task,stepId:step.id,index:step.index,completed:state.completed}}));}
  function switchTask(task){if(!taskList.includes(task))return;closeSource();state.task=task;render(true);}
  let pageHoldGeneration=0;
  function holdPagePosition(left,top){
    const generation=++pageHoldGeneration;
    let frames=6;
    const restore=()=>{if(generation!==pageHoldGeneration)return;window.scrollTo(left,top);frames-=1;if(frames>0)requestAnimationFrame(restore);};
    restore();
  }
  function scrollToModel(task){
    pageHoldGeneration+=1;
    const model=$(`#curation-model-${task}`);if(!model)return;
    // Opening a <details> model changes the answer-book height. Wait until that
    // expanded layout has settled before applying the one intentional outer-page
    // movement in Stage 5. All ordinary essay/source/return steps still use the
    // position hold in go().
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      model.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }));
  }
  function go(stepOrIndex,{scrollToModelEssay=false}={}){const step=typeof stepOrIndex==='string'?stepById.get(stepOrIndex):steps[Number(stepOrIndex)];if(!step)return;const left=scrollX,top=scrollY;state.task=step.task;state.stepIds[step.task]=step.id;if(['model','source-visit','source-return'].includes(step.kind)){state.modelReveal[step.task]=true;state.modelPositions[step.task]=step.modelUnit;}if(step.kind!=='source-visit')closeSource();render(true);if(step.kind==='source-visit')openSource(step.evidenceId);if(scrollToModelEssay)scrollToModel(step.task);else holdPagePosition(left,top);}
  function next(){const step=current();if(!state.completed.includes(step.id))state.completed.push(step.id);if(step.index<steps.length-1){const target=steps[step.index+1],enteringModel=step.kind==='preparation'&&target.kind==='model'&&target.task===step.task;go(target.index,{scrollToModelEssay:enteringModel});}else{state.complete=true;persist();render(false);}}
  function prev(){const step=current();if(step.index>0)go(step.index-1);}
  function activate({focus=true}={}){if(active){if(focus)focusCurrent();return;}window.EDMUND_2015_B2_STAGE3_DEBUG?.deactivate?.();window.EDMUND_2015_B2_STAGE4_DEBUG?.deactivate?.();active=true;dock.hidden=false;bank.hidden=false;mainStage.hidden=false;if(mainDock)mainDock.hidden=true;document.body.classList.add('curation-active','curation-stage5-active');launch?.setAttribute('aria-pressed','true');if(launch)launch.textContent='✦ 離開 Curation';showAnswerBook();render(focus);}
  function deactivate(targetStage=''){active=false;dock.hidden=true;bank.hidden=true;closeSource();$$('.curation-mask').forEach(mask=>mask.hidden=true);document.body.classList.remove('curation-stage5-active','stage5-spotlight-on');persist();if(!targetStage){document.body.classList.remove('curation-active');launch?.setAttribute('aria-pressed','false');if(launch)launch.textContent='✦ Super Curation';shell.updatePodcastState({activeStage:'writing',open:false});return;}shell.updatePodcastState({activeStage:targetStage,open:true});if(targetStage==='data')window.EDMUND_2015_B2_STAGE4_DEBUG?.activate?.();else if(targetStage==='podcast')window.EDMUND_2015_B2_STAGE3_DEBUG?.activate?.();else{shell.setStage(targetStage);if(mainDock)mainDock.hidden=false;}}
  function writeAnswerBook(){const brief=data.tasks[state.task],draft=state.drafts[state.task];if(!draft.trim())return;const fields=brief.answerFields.map(selector=>$(selector)).filter(Boolean),subject=brief.subjectField?$(brief.subjectField):null;if(subject){subject.value=state.subjects[state.task];subject.dispatchEvent(new Event('input',{bubbles:true}));}if(fields[0]){fields[0].value=draft;fields[0].dispatchEvent(new Event('input',{bubbles:true}));}for(const field of fields.slice(1)){field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));}}

  $('#stage5-close').addEventListener('click',()=>deactivate());$('#stage5-prev').addEventListener('click',prev);$('#stage5-next').addEventListener('click',next);$('#stage5-bookmark').addEventListener('click',()=>{const id=current().id;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(item=>item!==id):[...state.bookmarks,id];render(false);});$('#stage5-step-jump').addEventListener('change',event=>go(event.target.value));$('#stage5-bookmark-jump').addEventListener('change',event=>{if(event.target.value)go(event.target.value);event.target.value='';});$('#stage5-task-jump').addEventListener('click',event=>{const task=event.target.closest('[data-task]')?.dataset.task;if(task)switchTask(task);});$('#stage5-spotlight').addEventListener('change',event=>{state.spotlight=event.target.checked;spotlight();persist();});$('#stage5-help').addEventListener('click',()=>{$('#stage5-help-title').textContent=current().title;$('#stage5-help-copy').textContent=current().guidance||current().unit?.[1]||'先核對任務、來源和範文句子的功能。';help.showModal();});$('#stage5-evidence-filter').addEventListener('change',event=>{state.evidenceFilter[state.task]=event.target.value;renderBank();persist();});$('#stage5-source-close').addEventListener('click',closeSource);$('#stage5-source-return').addEventListener('click',()=>{closeSource();focusCurrent();});$('#stage5-source-open-page').addEventListener('click',openSourcePage);
  mainStage.addEventListener('click',event=>{const button=event.target.closest?.('[data-stage]');if(!button)return;const id=button.dataset.stage;if(id==='writing'){event.preventDefault();event.stopImmediatePropagation();activate();}else if(active){event.preventDefault();event.stopImmediatePropagation();deactivate(id);}},true);launch?.addEventListener('click',event=>{if(active){event.preventDefault();event.stopImmediatePropagation();deactivate();}else if(shell.getState().activeStage==='writing'){event.preventDefault();event.stopImmediatePropagation();activate();}},true);document.addEventListener('keydown',event=>{if(!active||help.open||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;if(event.key==='ArrowLeft'){event.preventDefault();prev();}else if(event.key==='ArrowRight'){event.preventDefault();next();}else if(event.key==='Escape'){event.preventDefault();deactivate();}});window.addEventListener('scroll',()=>{if(active)spotlight();},{passive:true});window.addEventListener('resize',()=>{if(active)spotlight();});window.addEventListener('pagehide',persist);

  window.EDMUND_2015_B2_STAGE5_DEBUG=Object.freeze({version:data.version,steps,getState:()=>({...state,active,index:current().index,stepId:current().id,total:steps.length}),activate,deactivate,go,select:go,switchTask,setPlan:(task,value)=>{state.plans[task]=String(value);persist();},setDraft:(task,value)=>{state.drafts[task]=String(value);persist();},setSubject:(task,value)=>{state.subjects[task]=String(value);persist();},setChecklist:(task,id,value)=>{if(id in state.checklist[task])state.checklist[task][id]=value!==false;persist();},openSource,writeAnswerBook,reset:()=>{state=blankState();taskList.forEach(task=>{const details=$(`#curation-model-${task}`);if(details)details.open=false;});if(active)render(false);persist();}});
  for(const task of taskList)data.tasks[task].answerFields.forEach((selector,index)=>{const field=$(selector);if(!field)return;field.dataset.save=`task${data.tasks[task].examTask}-page${index+1}`;field.dataset.wordTask=String(data.tasks[task].examTask);});
  if(!document.querySelector('script[data-paper3-writing-reader]')){const reader=document.createElement('script');reader.type='module';reader.src='/paper3-writing-reader.mjs?v=20261130-stage5-reference-layout';reader.dataset.paper3WritingReader='';document.head.append(reader);}
  const params=new URLSearchParams(location.search),direct=params.get('curation')==='1'&&params.get('stage')==='writing';if(direct||(shell.getState().activeStage==='writing'&&shell.getState().open))activate({focus:true});
})();
