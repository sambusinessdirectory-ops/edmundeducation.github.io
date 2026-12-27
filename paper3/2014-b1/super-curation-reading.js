// B1 stages 4–5. Data sources, lesson order and reversible UI projections are independent.
window.createB1Reading = function createReading(host) {
  'use strict';
  const {rail,dock,taskMap,node,panel,panelBody,openPanel} = host;
  const $ = (s,root=document) => root.querySelector(s);
  const $$ = (s,root=document) => [...root.querySelectorAll(s)];
  const into = s => $(s,dock);
  const tasks = ['A','B','C'];
  const names = {A:'醫院網頁',B:'回覆張太太',C:'虛擬寵物報告'};
  const stages = {data:'逐句取證',writing:'三篇寫作'};
  const routes=window.EDMUND_2014_B1_ROUTES;
  const podcast=window.EDMUND_2014_B1_PODCAST;
  const models=window.EDMUND_2014_B1_MODELS;
  const facts=window.EDMUND_2014_B1_FACTS;
  const plan=window.buildB1ReadingPlan({facts,models,routes,podcast});
  const {all,positions,factMap,cueMap} = plan;
  const chapters=['data','writing'];
  const catalogue=new Map(host.categories.map(s=>[s.id.replace('2014-category-',''),s]));
  const heads=new Map(host.steps.map(s=>[s.id,s]));
  const questionBook=$('#page-11');
  const reader=questionBook.parentElement;
  const sheet=$('#page-3');
  const english=(tag,cls,text)=>{const x=node(tag,cls,text); x.lang='en';return x;};
  const button=(text,action,cls='b1-button')=>{
    const b=node('button',cls,text);b.type='button';b.onclick=action;return b;
  };
  const taskNames=arr=>arr.map(t=>names[t]?'Task '+t:t==='notes'?'只作筆記':'待核實').join(' ＋ ');
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bound=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
  const stepTask=step=>step.task || step.doc?.phase;
  const factNodes=new Map();
  for (const el of $$('[data-fact]',reader)) {
    for (const id of el.dataset.fact.split(/\s+/)) {
      if (!factNodes.has(id)) factNodes.set(id,[]);
      factNodes.get(id).push(el);
    }
  }
  const textTargets=new Map();
  const noteField=key=>$('[data-note="'+key+'"]',sheet);
  const factNode=id=>factNodes.get(id)?.[0];
  function describeRef(id) {
    if (factMap.has(id)) {
      const f=factMap.get(id);
      return {id,title:catalogue.get(f.source).label,text:f.quote,page:f.page,target:factNode(id)};
    }
    if (cueMap.has(id)) {
      const c=cueMap.get(id);
      return {id,title:'Pet Club · '+podcast.fields[Number(c.field.slice(-1))-1],text:c.note,page:3,target:noteField(c.field),cue:c};
    }
    const st=heads.get(id);
    if (!st?.target) throw Error('Missing 2014 B1 source '+id);
    return {id,title:st.title,text:st.phrase,page:Number(st.target.closest('.paper-page').id.slice(5)),target:st.target};
  }
  for (const f of facts) {
    if (!factNode(f.id)?.closest('#page-'+f.page)) throw Error('2014 B1 target '+f.id);
  }
  for (const model of models) for (const ref of model.refs) describeRef(ref.id);

  // This envelope is a companion to the three existing stores. An earlier
  // saved cursor is never advanced by entering a later stage.
  const slotKey=n=>'edmund-paper3-2014-b1-reading:slot:'+n;
  const memory=new Map();
  const blank=()=>({
    schema:1,lesson:'2014-b1',sequence:routes.sequence,
    cursor:{data:plan.data[0].id,writing:plan.writing[0].id},
    visited:[],completed:[],bookmarks:[],questions:{},filter:{data:'all',writing:'auto'},
    dialogue:false,spotlight:false,source:null,rect:null,scroll:{},openAnswer:false
  });
  const migrate=raw=>{
    const next=blank();
    if (raw==null) return next;
    if (raw.lesson!==next.lesson || raw.schema!==1 || !Number.isInteger(raw.sequence) || raw.sequence>routes.sequence) throw Error('Unsupported save version');
    // A sequence update preserves known IDs only. Never infer the position
    // of a newly inserted source from an old index or cached bank total.
    for (const k of chapters) {
      if (all.get(raw.cursor?.[k])?.stage===k) next.cursor[k]=raw.cursor[k];
      if (['all','auto',...tasks].includes(raw.filter?.[k])) next.filter[k]=raw.filter[k];
      const a=raw.scroll?.[k];
      if (a?.id===next.cursor[k] && Number.isFinite(a.offset)) next.scroll[k]={id:a.id,offset:a.offset};
    }
    for (const k of ['visited','completed','bookmarks']) {
      if (Array.isArray(raw[k])) next[k]=[...new Set(raw[k].filter(id=>all.has(id)))];
    }
    for (const [id,value] of Object.entries(raw.questions||{}))
      if (all.has(id) && typeof value==='string') next.questions[id]=value.slice(0,4000);
    for (const k of ['spotlight','dialogue','openAnswer']) next[k]=raw[k]===true;
    if (raw.rect && ['x','y','w','h'].every(k=>Number.isFinite(raw.rect[k]))) next.rect=raw.rect;
    if (raw.sequence===routes.sequence && raw.source && Object.values(next.cursor).includes(raw.source.origin)) {
      const {id,origin}=raw.source;
      const s=all.get(origin);
      if (plan.visibleBank(s.stage==='writing'?Infinity:s.index).some(p=>p.ids.includes(id))) next.source={id,origin};
    }
    return next;
  };
  const broken=new Set();
  function load(n) {
    if (!memory.has(n)) {
      try {memory.set(n,migrate(JSON.parse(localStorage.getItem(slotKey(n)))));}
      catch {broken.add(n);memory.set(n,blank());}
    }
    return memory.get(n);
  }
  let stage='',slot,state,abort,pickerStage,focused=[],anchor,inkLimit=-1;
  let inventory=[],stamps=[],used=new Set(),suppressed,previousFilter='';
  let scrollFrame, lastModel, windowScroll;
  const here=()=>all.get(state.cursor[stage]);
  const list=()=>plan[stage];
  const limit=()=>stage==='writing'?plan.data.length-1:here().index;
  const atEnd=k=>state.completed.includes(plan[k].at(-1).id);
  const pinned=()=>state.source?.origin===here().id?state.source.id:null;
  const remember=(xs,x)=>{if(!xs.includes(x)) xs.push(x);};
  const say=message=>{if (stage) into('#s2-status').textContent=message;};
  function snapshot() {
    return {...state,chapter:stage,task:stepTask(here()),translation:$('#toggle-zh').checked,
      reached:plan.data.slice(0,limit()+1).filter(s=>s.kind==='fact').map(s=>s.ref),
      evidence:inventory.map(e=>({id:e.id,ids:e.ids,primary:e.primary})),stamps,
      used:[...used],detour:here().pair||null};
  }
  function save() {
    if (!stage) return;
    memory.set(slot,state);
    if (broken.has(slot)) {say('保留未能讀取的存檔。請先匯出本次進度。');return false;}
    try {
      localStorage.setItem(slotKey(slot),JSON.stringify(snapshot()));
      say('存檔 '+slot+' · 已儲存');
      return true;
    } catch {say('未能儲存，請匯出進度。');return false;}
  }

  // All model words remain visible. Structural and evidence spans are independent.
  const texts=node('section','b1-models');
  const articles=new Map();
  function markUnit(m) {
    const unit=english('span','b1-unit');
    unit.dataset.unit=m.id;
    unit.tabIndex=-1;
    textTargets.set(m.id,unit);
    const ranges=[];
    for (const key of ['keywords','syntax']) for (const phrase of m[key]) {
      const offset=m.text.indexOf(phrase);
      if (!phrase || offset<0 || m.text.indexOf(phrase,offset+1)>=0) throw Error('Ambiguous model phrase '+m.id+' '+phrase);
      ranges.push({key,start:offset,end:offset+phrase.length});
    }
    const cuts=[...new Set([0,m.text.length,...ranges.flatMap(r=>[r.start,r.end])])].sort((a,b)=>a-b);
    for (let i=1;i<cuts.length;i++) {
      const start=cuts[i-1],end=cuts[i],part=m.text.slice(start,end);
      const roles=ranges.filter(r=>r.start<=start&&r.end>=end).map(r=>'b1-'+r.key);
      unit.append(roles.length?node('span',roles.join(' '),part):part);
    }
    return unit;
  }
  function makeModels() {
    for (const t of tasks) {
      const article=english('article','b1-essay');
      article.dataset.task=t;
      const group=models.filter(m=>m.task===t);
      if (t==='A') {
        const root=$('.faq-columns main',questionBook).cloneNode(true);
        for (const field of $$('[data-note]',root)) {
          const m=group.find(x=>x.field===field.dataset.note);
          if (!m) throw Error('Missing FAQ model '+field.dataset.note);
          field.closest('label').replaceWith(markUnit(m));
        }
        article.append(root);
      } else {
        let last=null,block;
        for (const m of group) {
          if (!block || last!==m.paragraph || m.kind!=='sentence') {
            block=node(m.kind==='title'?'h2':m.kind==='heading'?'h3':'p','b1-'+m.kind);
            article.append(block);
          } else block.append(' ');
          block.append(markUnit(m));
          last=m.paragraph;
        }
      }
      articles.set(t,article);
      texts.append(article);
    }
    if (textTargets.size!==models.length || $('input,textarea',texts)) throw Error('Invalid model structure');
  }
  const nav=node('div','b1-nav');
  const fragment=document.createDocumentFragment();
  fragment.append(...host.controlNodes.map(n=>n.cloneNode(true)));
  $('#s2-controls',fragment).remove();
  $('#s2-done',fragment).remove();
  $('.s2-key',fragment).innerHTML='<span>A 網頁</span><span>B 回信</span><span>C 報告</span><span>語意</span><span>提示</span><span>略去</span>';
  $('.s2-description span',fragment).replaceWith(nav);
  const nodes=[...fragment.childNodes];
  const bankRoot=node('div','b1-bank');
  const bankTitle=node('div','b1-bank-title');
  const bankTabs=node('div','b1-tabs'),bankList=node('div','b1-list');
  const narrow=()=>innerWidth<1200;
  function drawer(show) {
    document.body.classList.toggle('b1-drawer',show);
    $('#b1-bank-open',dock)?.setAttribute('aria-expanded',String(show));
    if (show) $('#b1-bank-close',bankTitle).focus();
    else if (narrow()) $('#b1-bank-open',dock)?.focus({preventScroll:true});
  }
  const openBank=button('證據庫',()=>drawer(true));
  openBank.id='b1-bank-open';
  openBank.setAttribute('aria-expanded','false');
  const closeBank=button('×',()=>drawer(false));
  closeBank.id='b1-bank-close'; closeBank.setAttribute('aria-label','關閉證據庫');
  bankTitle.append(node('h2','','三項寫作證據庫'),closeBank);
  const bankHint=node('p','b1-bank-hint');
  bankRoot.append(bankTitle,bankTabs,bankHint,bankList);
  $('.curation-options',fragment).insertBefore(openBank,$('#s2-search',fragment));
  const answer=button('我的答案',()=>{state.openAnswer=!state.openAnswer; render(true);});
  answer.id='b1-answers';
  const transfer=button('轉到寫作系統',window.EDMUND_2014_B1_WRITE_TRANSFER.open);
  transfer.id='b1-transfer-open';
  const audit=node('section','b1-audit');
  const highlightTasks=(kind,t)=>{const badge=node('span','b1-badge',kind); if(t)badge.dataset.task=t;return badge;};
  const sourceName=id=>{
    const ref=describeRef(id);
    return 'DF '+ref.page+' · '+ref.title;
  };
  function paintFacts() {
    const next=limit();
    if (inkLimit===next) return;
    for (let n=Math.min(next,inkLimit)+1;n<=Math.max(next,inkLimit);n++) {
      const step=plan.data[n];
      if (step?.kind!=='fact') continue;
      const f=factMap.get(step.ref);
      for (const el of factNodes.get(step.ref)) {
        el.classList.toggle('b1-reached',next>inkLimit);
        if(next>inkLimit) el.dataset.ink=f.type;
        else delete el.dataset.ink;
      }
    }
    inkLimit=next;
  }
  function projectHeadings() {
    const clean=limit(), seen=plan.stamps.filter(x=>x.index<=clean);
    stamps=[];
    for (const [source,item] of catalogue) {
      const initial=host.selected(item);
      const original=host.original(item);
      const moments=seen.filter(x=>x.source===source);
      const confirmed=moments.map(m=>m.task);
      let final=!!item.field || !!item.overview;
      if (final) {
        const byField=[['A'],['A'],['A','B'],['B'],['notes'],['notes']];
        confirmed.push(...(item.overview?['A','B']:byField[item.field-1]));
      } else final=plan.data.some(s=>s.last && s.doc.source===source && s.index<=clean);
      const shown=final?confirmed:confirmed.length?tasks.filter(t=>confirmed.includes(t)||initial.includes(t)):initial;
      const revised=confirmed.some(t=>!initial.includes(t)) || final && initial.some(t=>!confirmed.includes(t));
      host.stamp(item,shown,confirmed);
      stamps.push({source,original,initial,confirmed,shown,final,revised,through:moments.at(-1)?.id});
    }
  }
  function projectModels() {
    const s=here(), inWriting=stage==='writing',show=inWriting&&!state.openAnswer;
    used=new Set();
    texts.hidden=!show;
    if (show) {
      for (const [task,article] of articles) article.hidden=task!==s.task;
      for (const u of models) {
        const span=textTargets.get(u.id);
        span.classList.toggle('b1-taught',all.get('2014-model-'+u.id).index<=s.index);
      }
    }
    if (inWriting) for (const step of plan.writing.slice(0,s.index+1)) {
      if (step.kind==='check') used.add(step.task+'|'+step.ref);
    }
    for (const el of $$('.b1-used',reader)) el.classList.remove('b1-used');
    for (const token of used) {
      const [task,id]=token.split('|');
      if (task!==s.task) continue;
      const ref=describeRef(id);
      if (!ref.cue) for (const el of factNodes.get(id)||[ref.target]) el.classList.add('b1-used');
    }
    document.body.classList.toggle('b1-reading-model',show);
    audit.hidden=s.kind!=='audit';
    if (s.kind==='audit') {
      audit.replaceChildren(node('h2','','逐句取證 · 核對來源'));
      for (const doc of routes.order) {
        const a=stamps.find(x=>x.source===doc.source);
        const line=node('p');
        const item=catalogue.get(doc.source);
        line.append(node('strong','','第 '+item.page+' 頁 · '+item.label));
        for (const task of a.shown) line.append(highlightTasks('Task '+task,task));
        audit.append(line);
      }
    }
  }

  // Stable controls, role labels and separate current vs. previously used marks.
  function pointUses(entry) {
    return entry.ids.some(id=>used.has(entry.task+'|'+id)) ||
      (stage==='writing' && plan.writing.slice(0,here().index+1).some(s=>
        s.kind==='check' && s.task===entry.task && s.unit.points?.includes(entry.id.replace('2014-b1-point-','')) &&
        entry.ids.includes(s.ref)));
  }
  function renderBank(reset=false) {
    const filter=state.filter[stage], s=here();
    const show=filter==='auto' ? s.task||'all' : filter;
    const pos=bankList.scrollTop;
    bankTabs.replaceChildren(...['all',...tasks].map(k=>{
      const n=inventory.filter(e=>e.task===k||k==='all').length;
      const tab=button((k==='all'?'全部':k)+' '+n,()=>{
        state.filter[stage]=k;renderBank(true);save();
        $('[data-filter-task="'+k+'"]',bankTabs).focus({preventScroll:true});
      });
      tab.setAttribute('aria-pressed',String(show===k));
      tab.setAttribute('aria-label',(k==='all'?'全部':'Task '+k)+' · '+n+' 項');
      tab.dataset.filterTask=k;
      return tab;
    }));
    bankHint.textContent=stage==='data'?'沿用聆聽筆記。按內容查閱原文，按頁碼切換來源。':'紅線表示範文已用。按內容核對原文，可返回同一句。';
    const chunk=document.createDocumentFragment();
    let hot;
    for(const t of tasks) {
      if (show!=='all' && show!==t) continue;
      const group=node('section','b1-bank-group is-revealed');
      group.dataset.task=t;
      group.append(node('h3','','Task '+t+' · '+names[t]));
      const items=inventory.filter(e=>e.task===t);
      if (!items.length) group.append(node('p','b1-quiet','尚未取得這項任務的資料。'));
      for(const e of items) {
        const row=node('div','b1-point');
        row.dataset.pointId=e.id;
        const consumed=pointUses(e);
        row.classList.toggle('b1-consumed',consumed);
        const selectedId=pinned()||s.ref;
        const current=e.ids.includes(selectedId) && (!s.task||s.task===t);
        if(current){row.classList.add('is-current');hot=row;}
        const openId=current?selectedId:e.primary;
        const btn=button(e.text,()=>revisit(openId),'b1-point-text');
        btn.setAttribute('aria-label',(consumed?'已用 · ':'')+e.text+' · 查閱 '+sourceName(openId));
        row.append(btn);
        const sources=node('div','b1-links');
        const grouped=new Map();
        for (const id of e.ids) {
          const ref=describeRef(id);
          const loc=ref.cue?'聆聽':'DF '+ref.page;
          if(!grouped.has(loc)) grouped.set(loc,[]);
          grouped.get(loc).push(ref);
        }
        for(const [loc,refs] of grouped) {
          const b=button(loc+(refs.length>1?' ×'+refs.length:''),()=>{
            if(refs.length===1) return revisit(refs[0].id);
            openPanel('核對原文 · '+loc);
            for(const ref of refs) panelBody.append(button(ref.text,()=>{panel.close();revisit(ref.id);},'b1-choice'));
          },'b1-ref');
          b.setAttribute('aria-label',e.text+' · 查看 '+loc+' 的 '+refs.length+' 個來源');
          sources.append(b);
        }
        if (consumed) sources.append(node('span','b1-consumed-label','已用'));
        else if(e.updated) sources.append(node('span','b1-updated','已補充'));
        row.append(sources);group.append(row);
      }
      chunk.append(group);
    }
    bankList.replaceChildren(chunk);
    bankList.scrollTop=reset || previousFilter!==show?0:pos;
    if (hot && !reset) {
      const r=hot.getBoundingClientRect(), v=bankList.getBoundingClientRect();
      if(r.top<v.top+16||r.bottom>v.bottom-10) bankList.scrollTop+=r.top-v.top-v.height*.3;
    }
    previousFilter=show;
  }
  function revisit(id) {
    if(document.body.classList.contains('b1-drawer')) drawer(false);
    rememberScroll();
    state.source={origin:here().id,id};
    suppressed=false;
    preview(id);
    controls();info();
    renderBank();
    save();
    closePreview.focus({preventScroll:true});
  }
  function backToWork() {
    const peeking=!!pinned();
    state.source=null;
    suppressed=!peeking;
    if (peeking && here().kind==='check' && !state.openAnswer) preview(here().ref);
    else popup.hidden=true;
    controls();info();renderBank();spotlight();save();
    into('#curation-next').focus({preventScroll:true});
  }

  function paragraph(parent,label,copy,cls='') {
    const el=node('p',cls);
    if (label) el.append(node('strong','',label+'　'));
    const value=node('span');
    // Only the author's own paired emphasis marks are interpreted.
    for(const [i,part] of copy.split(/\*([^*\n]+)\*/g).entries()) value.append(i%2?english('em','',part):part);
    el.append(value);parent.append(el);return el;
  }
  function quote(parent,text) {
    parent.append(english('blockquote','b1-quote',text));
  }
  const formatKind=f=>f.type<=3?'Task '+'ABC'[f.type-1]:['語意相關','提示','不取材'][f.type-4];
  function classify(parent,f) {
    const tag=highlightTasks('類型 '+f.type+' · '+formatKind(f),f.type<=3?'ABC'[f.type-1]:null);
    tag.dataset.type=f.type;
    parent.append(tag,highlightTasks(f.decision));
  }
  function teachFact(box,s,f) {
    const source=catalogue.get(f.source);
    if(s.first) paragraph(box,'',s.doc.why,'b1-guide');
    classify(box,f);
    quote(box,f.quote);
    if (f.observation && f.observation!==f.quote) paragraph(box,'圖像',f.observation);
    paragraph(box,'',f.translation,'b1-translation');
    const labels=f.modality==='text'?['這句在說甚麼','這句有甚麼用']:['這項圖像資料顯示甚麼','這項圖像資料有甚麼用'];
    labels.push('為甚麼採用這個作答決定','答案可以怎樣處理');
    f.analysis.forEach((text,i)=>{
      const p=paragraph(box,labels[i],text,i===3?'b1-action':'');
      p.dataset.analysis=String(i+1);
    });
    const stamp=stamps.find(record=>record.source===f.source);
    const changed=plan.stamps.find(x=>x.id===f.id);
    if (changed || s.last) {
      const msg=stamp.revised?'分類修訂':'分類核對';
      paragraph(box,msg,taskNames(stamp.initial)+' → '+taskNames(stamp.shown)+'。'+
        (changed?changed.why:'這份文件已讀完，方印只保留有根據的用途。'),'b1-change');
    }
    const active=inventory.filter(r=>r.ids.includes(f.id));
    if (active.length) {
      const trail=active.map(entry=>'Task '+entry.task+' · '+entry.text).join('　');
      paragraph(box,'證據庫',trail,'b1-bank-decision');
    } else {
      const pending=plan.bank.some(r=>r.ids.includes(f.id)&&r.start>s.index);
      paragraph(box,'證據庫',pending?'保留這條線索，仍要讀下文才可組成完整內容點。':'這一行不另立內容點。','b1-bank-decision');
    }
    if(state.dialogue) paragraph(box,'Eddy',source.help,'b1-guide');
  }
  function teachWriting(box,s) {
    const m=s.unit;
    const task=highlightTasks('Task '+m.task+' · '+names[m.task],m.task);
    box.append(task);
    if(s.kind==='check') {
      const ref=describeRef(s.ref);
      if (factMap.has(s.ref)) classify(box,factMap.get(s.ref));
      quote(box,s.link.phrase||ref.text);
      paragraph(box,'如何改寫',s.link.why,'b1-action');
      box.append(button('再看原文',()=>{suppressed=false;preview(s.ref);}));
    } else {
      quote(box,m.text);
      if(s.kind==='resume') paragraph(box,'從原文到範文',s.link.why,'b1-guide');
    }
    paragraph(box,'為甚麼這樣寫',m.why);
    paragraph(box,'形式與語意',m.form);
    paragraph(box,'語境與效果',m.context);
    paragraph(box,'句子公式',m.formula,'b1-formula');
    paragraph(box,'例句',m.example,'b1-example');
    if(state.dialogue) paragraph(box,'Eddy','遮住例句，把公式中可替換的部分改成另一個情境，再看看語氣是否適合讀者。','b1-guide');
  }
  function info() {
    const s=here(),box=into('#curation-explanation'),f=factMap.get(s.ref);
    box.replaceChildren();
    let top, title=s.title;
    if (pinned()) {
      const ref=describeRef(pinned());
      top='原文回看 · DF '+ref.page;
      title=ref.title;
      box.append(button('← 返回原來位置',backToWork));
      quote(box,ref.text);
      const unit=factMap.get(ref.id);
      if (unit) {
        classify(box,unit);
        paragraph(box,'',unit.translation,'b1-translation');
        paragraph(box,'取材',unit.analysis[3]);
      } else if (ref.cue) paragraph(box,'',ref.cue.why);
    } else if (s.kind==='fact') {
      top='Task '+s.doc.phase+' 閱讀 · '+sourceName(f.id);
      teachFact(box,s,f);
    } else if(s.kind==='note') {
      top='Task '+s.doc.phase+' · DF 3 · 聆聽筆記';
      box.append(highlightTasks('Task '+s.doc.phase,s.doc.phase));
      paragraph(box,'',s.note.why,'b1-action');
      const c=s.note.cues.map(n=>podcast.cues[n-1]);
      for(const cue of c) quote(box,cue.note);
    } else if (s.kind==='audit') {
      top='逐句取證 · 來源核對';
      for (const t of tasks) {
        const n=inventory.filter(e=>e.task===t).length;
        box.append(highlightTasks('Task '+t+' · '+n+' 項',t));
      }
      paragraph(box,'','網頁的動物例子與飼養原因要填進相應欄位。回信要交代投訴、飼養困難和替代建議。報告的背景、活動與好處要分清楚。');
      paragraph(box,'','證據庫的項目數目並非分數。報告中的四種活動合共最多得三分。按證據庫的內容可以核對原文。');
    } else if (s.kind==='visit'||s.kind==='return') {
      top='Task '+s.doc.phase+' · '+sourceName(s.ref);
      paragraph(box,'',s.kind==='visit'?s.pair.outward:s.pair.back,'b1-guide');
      quote(box,f.quote);
      paragraph(box,'',f.translation,'b1-translation');
      paragraph(box,'取材',f.analysis[3]);
    } else {
      top=s.kind==='check'?sourceName(s.ref):'Task '+s.task+' · '+names[s.task];
      const group=models.filter(m=>m.task===s.task);
      title=s.kind==='check'?'核對原文':s.kind==='resume'?'回到範文':
        s.task==='A'?'網頁填答 · 第 '+(group.indexOf(s.unit)+1)+' 格':
          ({title:'報告標題',heading:'段落標題',greeting:'稱呼',signoff:'結語',name:'署名'})[s.unit.kind]||
          '範文 · 第 '+group.slice(0,group.indexOf(s.unit)+1).filter(m=>m.kind==='sentence').length+' 句';
      teachWriting(box,s);
    }
    into('#curation-source').textContent=top;
    into('#curation-title').textContent=title;
    into('.curation-content').scrollTop=0;
  }

  const popup=node('aside','b1-preview');
  popup.setAttribute('aria-label','核對原文');
  const bar=node('header'), label=node('strong'),closePreview=button('×',backToWork);
  closePreview.setAttribute('aria-label','關閉原文');
  const view=node('div','b1-preview-body');
  view.tabIndex=0;
  bar.append(label,button('重設視窗',()=>{state.rect=null;fit();save();}),closePreview);
  popup.append(bar,view);popup.hidden=true;
  function fit() {
    const top=rail.getBoundingClientRect().bottom+8;
    const left=innerWidth>900?dock.getBoundingClientRect().right+12:6;
    const gap=innerWidth>=1200?taskMap.offsetWidth+34:10;
    const maxW=innerWidth-left-7,maxH=Math.max(120,(innerWidth>900?innerHeight:dock.getBoundingClientRect().top)-top-8);
    const w=bound(state.rect?.w??Math.min(850,innerWidth-left-gap),Math.min(315,maxW),maxW);
    const note=view.querySelector(".b1-note-preview");
    if(note)popup.style.width=w+"px";
    const preferred=note?Math.min(480,note.scrollHeight+bar.offsetHeight+18):610;
    const h=bound(state.rect?.h??Math.min(preferred,maxH*.85),Math.min(205,maxH),maxH);
    const x=bound(state.rect?.x??(left+Math.max(0,(innerWidth-left-gap-w)/2)),6,innerWidth-w-6);
    const y=bound(state.rect?.y??(top+(maxH-h)*(note ? .72 : .4)),top,top+maxH-h);
    Object.assign(popup.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  }
  function grip(el,corner='') {
    el.onpointerdown=e=>{
      if(e.button!==0 || e.target.closest('button'))return;
      e.preventDefault();el.setPointerCapture(e.pointerId);
      const b=popup.getBoundingClientRect(),x=e.clientX,y=e.clientY;
      el.onpointermove=p=>{
        const dx=p.clientX-x,dy=p.clientY-y,l=corner.includes('w'),u=corner.includes('n');
        state.rect={x:b.x+(!corner||l?dx:0),y:b.y+(!corner||u?dy:0),
          w:b.width+(corner?(l?-dx:dx):0),h:b.height+(corner?(u?-dy:dy):0)};
        fit();
      };
      el.onlostpointercapture=()=>{el.onpointermove=null;save();};
    };
  }
  grip(bar);
  for(const corner of ['ne','nw','se','sw']){
    const el=node('i','b1-grip '+corner);popup.append(el);grip(el,corner);
  }
  function preview(id) {
    host.hideSpotlight();
    if (!id) {popup.hidden=true;view.replaceChildren();return;}
    const ref=describeRef(id);
    label.textContent='Data File 第 '+ref.page+' 頁 · '+(ref.cue?'聆聽筆記':'原文');
    let copy,targets;
    if (ref.cue) {
      copy=node('section','b1-note-preview');copy.append(english('h3','','Pet Club'));
      for (const c of podcast.cues.filter(c=>c.field===ref.cue.field)) {
        const el=english('p','',c.note);
        if (used.has(here().task+'|'+c.id)) el.classList.add('b1-used');
        if (c.id===id) targets=[el];
        copy.append(el);
      }
    } else {
      const root=ref.target.closest('.native-document');
      copy=root.cloneNode(true);
      targets=factNodes.has(id)?$$('[data-fact~="'+id+'"]',copy):[$$('*',copy)[$$('*',root).indexOf(ref.target)]];
      for (const el of $$('[id],[data-note],[data-step-ids]',copy)) {
        for(const key of ['id','data-note','data-step-ids']) el.removeAttribute(key);
      }
      for(const el of $$('.b1-focus',copy)) el.classList.remove('b1-focus');
    }
    const t=targets[0];
    targets.forEach(el=>el.classList.add('b1-preview-focus'));
    const sub=here().link?.phrase;
    if(!pinned() && sub && t.childNodes.length===1 && t.textContent.includes(sub)) {
      const i=t.textContent.indexOf(sub), raw=t.textContent;
      t.classList.remove('b1-used');
      t.replaceChildren(raw.slice(0,i),node('span','b1-used',sub),raw.slice(i+sub.length));
    }
    popup.dataset.ref=id;popup.hidden=false;
    view.replaceChildren(copy);fit();
    view.scrollTop+=t.getBoundingClientRect().top-view.getBoundingClientRect().top-view.clientHeight*.28;
  }

  function spotlight() {
    host.hideSpotlight();
    if(!stage || !state.spotlight || !anchor || !popup.hidden)return;
    const b=anchor.getBoundingClientRect();
    const x=bound(b.left-8,0,innerWidth),y=bound(b.top-8,0,innerHeight);
    const w=bound(b.right+8,x,innerWidth),h=bound(b.bottom+8,y,innerHeight);
    if(w<=x||h<=y)return;
    [[0,0,innerWidth,y],[0,h,innerWidth,innerHeight-h],[0,y,x,h-y],[w,y,innerWidth-w,h-y]].forEach(([left,top,width,height],i)=>{
      const mask=host.masks[i];
      Object.assign(mask.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
      mask.hidden=false;
    });
  }
  function rememberScroll() {
    if(stage && anchor?.isConnected && anchor.getClientRects().length)
      state.scroll[stage]={id:here().id,offset:anchor.getBoundingClientRect().top};
  }
  function center(restored) {
    if(!anchor)return;
    if(anchor.closest('.paper-page')?.hidden) $('[data-filter="all"]').click();
    const r=anchor.getBoundingClientRect(),top=rail.getBoundingClientRect().bottom+18;
    const bottom=innerWidth>900?innerHeight-20:dock.getBoundingClientRect().top-14;
    const y=restored!==undefined?bound(restored,top,Math.max(top,bottom-30)):
      top+Math.max(0,(bottom-top-r.height)*.34);
    if(restored!==undefined || r.top<top || r.bottom>bottom || here().first || here().kind==='return')
      window.scrollBy({top:r.top-y,behavior:'instant'});
    spotlight();
  }
  function focus(restore=false) {
    const s=here();
    for (const el of focused) el.classList.remove('b1-focus');
    if(s.unit) focused=[state.openAnswer?
      $('[data-note="'+(s.unit.field||(s.task==='B'?'12-task6':'13-task7'))+'"]',reader):textTargets.get(s.unit.id)];
    else if(s.note) focused=[noteField(s.note.field)];
    else focused=s.ref?factNodes.get(s.ref):[audit];
    anchor=focused[0];
    for (const el of focused) el.classList.add('b1-focus');
    const saved=state.scroll[stage];
    const returning=restore && saved?.id===s.id;
    if(s.kind==='return' && windowScroll?.origin===s.ref) {
      window.scrollTo({top:windowScroll.top,behavior:'instant'});windowScroll=null;
    }
    if(!s.unit||lastModel!==anchor||restore) center(returning?saved.offset:undefined);
    lastModel=s.unit?anchor:null;
    spotlight();
  }
  function stepLabel(s) {
    const label=s.kind==='fact'?factMap.get(s.ref).quote:s.title;
    return (s.index+1)+' · '+label.slice(0,64);
  }
  function controls() {
    const s=here(), last=s===list().at(-1), writing=stage==='writing';
    const picker=into('#curation-step-jump'),bm=into('#curation-bookmark-jump');
    if(pickerStage!==stage) {
      picker.replaceChildren(...list().map(item=>new Option(stepLabel(item),item.id)));
      pickerStage=stage;
    }
    picker.value=s.id;
    const found=state.bookmarks.includes(s.id);
    const star=into('#curation-bookmark');
    star.textContent=found?'★':'☆';
    star.setAttribute('aria-pressed',String(found));
    star.setAttribute('aria-label',found?'移除書籤':'加入書籤');
    bm.replaceChildren(new Option('選擇書籤',''),...state.bookmarks.map(id=>new Option(stages[all.get(id).stage]+' '+stepLabel(all.get(id)),id)));
    const count=state.completed.filter(id=>all.get(id)?.stage===stage).length;
    into('header span').textContent='SUPER CURATION · 2014 B1 · STAGE '+(writing?'5':'4');
    into('#curation-step-count').textContent=(s.index+1)+' / '+list().length+' · '+count+' 已完成'+(atEnd(stage)?' · 本章完成':'');
    into('#curation-spotlight').checked=state.spotlight;
    into('#s2-eddy').checked=state.dialogue;
    into('.s2-key').hidden=writing;
    const next=into('#curation-next');
    next.disabled=writing && last && atEnd(stage) && !pinned();
    next.textContent=pinned()?'返回原位':last ? writing?(atEnd(stage)?'全部完成 ✓':'完成學習 ✓'):(atEnd(stage)?'三篇寫作 →':'完成本章 ✓'):
      s.kind==='visit'?'返回原文 →':s.kind==='check'?'回到範文 →':'下一步 →';
    nav.replaceChildren(...tasks.map(t=>{
      const b=button(writing?'Task '+t:t+' '+names[t],()=>{
        const dest=writing?plan.leads[t]:plan.data.findIndex(x=>x.doc?.phase===t);
        go(list()[dest].id);
      });
      b.dataset.task=t;
      b.setAttribute('aria-pressed',String(stepTask(s)===t));return b;
    }));
    answer.textContent=state.openAnswer?'返回範文':'我的答案';
    if(writing) nav.append(answer,transfer);
    host.updateRail();
  }
  function render(restore=false) {
    const s=here();
    remember(state.visited,s.id);
    inventory=plan.visibleBank(limit());
    paintFacts();projectHeadings();projectModels();
    dock.dataset.step=s.id;dock.dataset.kind=s.kind;
    controls();info();renderBank();
    preview(pinned()||(!state.openAnswer && s.kind==='check'&&!suppressed?s.ref:null));
    focus(restore);
    dock.scrollTop=0;
    rememberScroll();save();
  }
  function go(id) {
    const dest=all.get(id);
    if(!dest)return;
    state.source=null;suppressed=false;
    state.openAnswer=false;
    if(dest.stage!==stage) {host.advance(dest.stage,id);return;}
    if(dest.kind==='visit'&&here().ref===dest.pair.after)
      windowScroll={origin:here().ref,top:scrollY};
    if(dest.task && dest.task!==here().task) state.filter.writing='auto';
    state.cursor[stage]=id;
    render();
  }
  function next() {
    if(pinned())return backToWork();
    const s=here();
    if(s===list().at(-1)) {
      if(atEnd(stage)) {if(stage==='data')host.advance('writing');return;}
      for(const it of list()) remember(state.completed,it.id);
      controls();save();return;
    }
    remember(state.completed,s.id);
    go(list()[s.index+1].id);
  }
  function previous() {
    if(pinned())return backToWork();
    if(here().index) go(list()[here().index-1].id);
    else if(stage==='writing') host.advance('data',plan.data.at(-1).id);
    else host.listen();
  }

  function ask(){
    openPanel('需要更多協助 · 提問');
    const s=here(),q=node('textarea');
    q.value=state.questions[s.id]||'';q.maxLength=4000;
    q.setAttribute('aria-label','問題草稿');
    panelBody.append(node('strong','',stepLabel(s)),node('p','',s.unit?.context||catalogue.get(s.doc?.source)?.help||'比較資料的出處與讀者需要。'),q,node('small','','草稿只儲存在本機。'));
    q.oninput=()=>{state.questions[s.id]=q.value;save();};q.focus();
  }
  function search(){
    openPanel('搜尋步驟');
    const q=node('input'),results=node('div','s2-results');q.type='search';q.setAttribute('aria-label','搜尋');
    panelBody.append(q,results);
    q.oninput=()=>results.replaceChildren(...list().filter(s=>(s.title+' '+stepLabel(s)).toLowerCase().includes(q.value.toLowerCase())).map(s=>button(stepLabel(s),()=>{panel.close();go(s.id);})));
    q.oninput();q.focus();
  }
  function manage(){
    openPanel('逐句取證與三篇寫作');
    const sel=node('select'),input=node('input'),msg=node('p','','進度檔包含兩章的書籤和提問。原卷答案獨立儲存，不會被匯入覆蓋。');
    sel.setAttribute('aria-label','選擇存檔');
    for(let n=1;n<=5;n++)sel.add(new Option('存檔 '+n,n,false,n===slot));
    sel.onchange=()=>{panel.close();host.switchSlot(Number(sel.value));};
    input.type='file';input.accept='.json';
    input.onchange=async()=>{
      try{
        const raw=JSON.parse(await input.files[0].text());
        if(!raw?.cursor)throw Error();
        const data=migrate(raw);
        if(confirm('取代目前兩章的進度？')){
          broken.delete(slot);state=data;panel.close();render(true);
        }
      }catch{msg.textContent='未能匯入。請選擇本卷的進度檔。';}
    };
    panelBody.append(sel,msg,button('匯出進度',()=>{
      const a=node('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot())],{type:'application/json'}));
      a.download='2014-B1-'+slot+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    }),input);
  }
  function bind(){
    into('#curation-next').onclick=next;into('#curation-prev').onclick=previous;
    into('#curation-close').onclick=host.close;
    into('#curation-help').onclick=into('#s2-ask').onclick=ask;
    into('#s2-search').onclick=search;into('#s2-save').onclick=manage;
    into('#curation-step-jump').onchange=into('#curation-bookmark-jump').onchange=e=>go(e.target.value);
    into('#curation-bookmark').onclick=()=>{
      const id=here().id;
      state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(x=>x!==id):[...state.bookmarks,id];
      controls();save();
    };
    into('#curation-spotlight').onchange=e=>{state.spotlight=e.target.checked;center();save();};
    into('#s2-eddy').onchange=e=>{state.dialogue=e.target.checked;info();save();};
    const opt={signal:abort.signal};
    window.addEventListener('pagehide',()=>{rememberScroll();save();},opt);
    window.addEventListener('resize',()=>{fit();center();},opt);
    $('#toggle-zh').addEventListener('change',()=>{center();save();},opt);
    document.addEventListener('keydown',e=>{
      if(panel.open||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable],dialog'))return;
      if(e.key==='Escape'){
        if(!popup.hidden)backToWork();
        else if(document.body.classList.contains('b1-drawer'))drawer(false);
        else host.close();
      }
      if(e.key==='ArrowLeft'){e.preventDefault();previous();}
      if(e.key==='ArrowRight'){e.preventDefault();next();}
    },opt);
  }
  function mount(n,k,id,t){
    if(!stage){
      abort=new AbortController();
      dock.replaceChildren(...nodes);taskMap.replaceChildren(bankRoot);
      document.body.append(popup);reader.prepend(texts);questionBook.before(audit);
      host.noteView(true);
      bind();
    }
    if(stage&&stage!==k){rememberScroll();state.source=null;state.openAnswer=false;}
    slot=n;state=load(slot);stage=k;suppressed=false;
    if(all.get(id)?.stage===k)state.cursor[k]=id;
    else if(k==='writing'&&tasks.includes(t))state.cursor[k]=plan.writing[plan.leads[t]].id;
    if(id||t){state.openAnswer=false;state.source=null;}
    if(stage==='writing'&&!articles.size)makeModels();
    document.body.classList.add('b1-active');
    document.body.dataset.reading=k;
    render(true);
  }
  function unmount(){
    if(!stage)return;
    rememberScroll();save();abort.abort();host.noteView(false);
    for(const el of $$('.b1-focus,.b1-reached,.b1-used',reader)){
      el.classList.remove('b1-focus','b1-reached','b1-used');delete el.dataset.ink;
    }
    for(const el of $$('.b1-confirmed',reader))el.classList.remove('b1-confirmed');
    for(const el of [texts,audit,popup])el.remove();
    view.replaceChildren();
    document.body.classList.remove('b1-active','b1-reading-model','b1-drawer');
    delete document.body.dataset.reading;
    delete dock.dataset.step;delete dock.dataset.kind;
    inkLimit=-1;stage='';lastModel=anchor=null;host.hideSpotlight();
  }
  return {mount,unmount,spotlight,chapterFor:id=>all.get(id)?.stage,
    finished(i,n){const k=chapters[i-3];return !!k&&load(n).completed.includes(plan[k].at(-1).id);},
    counter(i,n,current){
      const k=chapters[i-3],length=plan[k].length;
      const v=load(n);
      const value=current===k?all.get(v.cursor[k]).index+1:
        (k==='data'&&current==='writing')?length:v.completed.filter(id=>all.get(id)?.stage===k).length;
      return value+'/'+length;
    }};
};
