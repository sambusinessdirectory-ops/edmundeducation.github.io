/* 2023 B2 · one source, one decision. A view never earns a listening cue. */
(() => {
  'use strict';
  const J=lesson23, N=lessonNavigation23;
  const el=(tag,cls='',text='')=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node};
  const button=(label,action,cls='curation-small ev-action')=>{
    const b=el('button',cls,label);b.type='button';b.onclick=action;return b;
  };
  const guide=$s('#curation-explanation'),actionsBox=$s('#curation-step-actions'),dockNext=$s('#curation-next');
  const bankBox=$s('#curation-bank-groups'),toLetter=t=>'ABC'[t-8];
  const isAudio=id=>id?.startsWith('cue-');
  const cueFor=id=>podcastController23.cues.find(c=>c.id===id);
  const noteFor=id=>cueFor(id)?.text||'';
  const eligible=id=>!isAudio(id)||J.heard(id);
  const details=(label,cls='')=>{const box=el('details',cls);box.append(el('summary','',label));return box};
  const para=(text,cls='')=>el('p',cls,text);
  const rich=(node,copy)=>{
    for(const part of copy.split(/(\*{1,2}[^*]+\*{1,2})/g)){
      if(part.startsWith('*'))node.append(el(part.startsWith('**')?'strong':'em','',part.replace(/\*/g,'')));
      else node.append(part);
    }
    return node;
  };
  const setInfo=(src,title,quote)=>{
    $s('#curation-source').textContent=src;$s('#curation-title').textContent=title;
    const q=$s('#curation-quote');q.hidden=!quote;q.textContent=quote||'';
  };
  const done=r=>completed.has(key23(r));
  const stop=ref=>J.at('recall-'+ref);
  let working=false,returnTo=readerStore23.getItem('cur23-listen-return')||'',lastDraw='',lastEssay='',bankTrack='',showTask='';
  function project(){
    const collected=new Map(),used=new Map(),shown=new Set(),written=[];
    const add=(map,id,ref)=>{if(!map.has(id))map.set(id,new Set());map.get(id).add(ref)};
    for(const row of J.route){
      const n=J.at(key23(row));if(n>=i)break;
      if(!done(row))continue;
      if(row.mode==='read'){
        const d=J.decisions[row.id];shown.add(row.id);
        if(['merge','collect'].includes(d?.action))for(const id of d.claims)add(collected,id,row.id);
      }
      if(row.mode==='recall'&&J.heard(row.review.id)){
        shown.add(row.review.id);
        for(const id of row.review.claims)add(collected,id,row.review.id);
      }
    }
    for(const c of J.claims){
      const refs=collected.get(c.id);
      if(refs)for(const ref of c.sources)if(shown.has(ref))refs.add(ref);
    }
    if(rows[i].stage===4){
      for(const row of J.writing){
        if(J.at(row.lessonId)>i)break;
        if(row.mode!=='visit'||!eligible(row.ref))continue;
        // Opening a model or jumping across its sources never grants them.
        if(row!==rows[i] && !done(row))continue;
        written.push(row);
        for(const id of J.uses[row.unit.id][row.ref])add(used,id,row.ref);
      }
    }
    return {collected,used,shown,written};
  }
  function sourceStep(ref){return isAudio(ref)?stop(ref):J.at(ref)}
  function inspect(ref){
    const j=sourceStep(ref);
    if(j>=0&&j!==i){if(!returnTo)returnTo=key23(rows[i]);jump23(j)}
  }
  function backLink(){
    if(!returnTo)return;
    if(key23(rows[i])===returnTo){returnTo='';readerStore23.removeItem('cur23-listen-return');return}
    const prev=J.at(returnTo);
    if(prev>=0)actionsBox.prepend(button(rows[prev].stage===4?'↩ 返回原來的範文':'↩ 返回剛才的步驟',()=>{returnTo='';readerStore23.removeItem('cur23-listen-return');jump23(prev)}));
  }
  function linkList(ids){
    const list=el('div','evidence-links');
    for(const ref of ids){
      const row=J.sources.get(ref);
      const b=button(row?'第 '+row.p+' 頁 · '+row.q.slice(0,42)+(row.q.length>42?'…':''):J.label(ref),()=>inspect(ref));
      if(row)b.title=row.q;
      list.append(b);
    }
    return list;
  }
  function bank(){
    const r=rows[i],P=project(),prevOpen=new Set([...bankBox.querySelectorAll('details[open]')].map(d=>d.dataset.t));
    const changed=bankTrack!==key23(r);bankTrack=key23(r);
    const now=r.mode==='visit'&&eligible(r.ref)?J.uses[r.unit.id][r.ref]:[];
    const target=now.length?String(r.t):showTask;
    const scroll=$s('.curation-bank').scrollTop;
    bankBox.replaceChildren();
    for(let task=8;task<=10;task++){
      const letter=toLetter(task),group=details('', 'curation-bank-'+letter);
      group.dataset.t=String(task-7);
      const affected=target===group.dataset.t,summary=group.firstChild;
      group.open=target&&changed?affected:prevOpen.has(group.dataset.t);
      summary.append(el('span','','Task '+letter),el('span','ev-count','0'));
      const list=el('ol');
      for(const claim of J.claims.filter(c=>c.task===task)){
        const saved=P.collected.get(claim.id),spent=P.used.get(claim.id);
        if(!saved&&!spent)continue;
        const refs=[...new Set([...(saved||[]),...(spent||[])])];
        const item=el('li');item.dataset.claim=claim.id;
        if(spent)item.classList.add('curation-bank-used');
        if(now.includes(claim.id))item.classList.add('curation-bank-used-new');
        const line=button(claim.label,()=>inspect(refs[0]),'ev-claim');
        const tag=el('small','ev-origin',(!saved?'範文核對 · ':'')+J.label(refs[0]));
        item.append(line,tag);
        if(refs.length>1){
          const other=button('另 '+(refs.length-1)+' 處',()=>{const links=linkList(refs);other.replaceWith(links)},'ev-other');item.append(other);
        }
        line.replaceChildren(el('span','curation-bank-ink',claim.label));line.title=claim.why;list.append(item);
      }
      summary.lastChild.textContent=list.children.length+' 項';
      group.append(list);
      if(!list.children.length)group.append(para('暫未收錄。讀到有用資料後，按下一步收下。','ev-empty'));
      bankBox.append(group);
    }
    showTask='';
    const panel=$s('.curation-bank');panel.scrollTop=scroll;
    if(changed && now.length) requestAnimationFrame(()=>{
      const item=bankBox.querySelector('.curation-bank-used-new');if(!item)return;
      for(const parent of [item.parentElement,item.closest('details'),panel]){
        if(parent.scrollHeight<=parent.clientHeight)continue;
        const b=parent.getBoundingClientRect(),a=item.getBoundingClientRect();
        if(a.bottom>b.bottom||a.top<b.top)parent.scrollTop+=a.top-b.top-35;
      }
    });
  }
  function reading(row,fromTrip=false){
    const d=J.decisions[row.id],action=({merge:'合併資料',collect:'收錄證據',hold:'暫存待核',context:'只作理解',reject:'不採用'})[d?.action]||'核對來源';
    setInfo('Data File 第 '+row.p+' 頁 · 逐句分析',fromTrip?'返回原句 · 再作判斷':'逐句取證 · '+action,row.excerpt);
    guide.append(para('類型：'+(row.typeLabel||types[row.t]),'curation-type curation-type-'+row.t));
    guide.append(para('作答決定：'+row.status,'curation-answer-status'));
    if(d)guide.append(para(d.reason,'ev-why'));
    guide.append(para('中文翻譯：'+row.translation,'curation-translation'));
    const prompts=el('dl','curation-authority-analysis');
    for(const prompt of row.prompts)prompts.append(el('dt','',prompt.label),rich(el('dd'),prompt.text));
    guide.append(prompts);
    if(row.relatedVisualSelectors?.length)guide.append(para('對照同頁標示的圖像或版面，核對文字和畫面是否一致。','ev-muted'));
    if(row.referenceNotes?.length){
      const ref=details('原版導讀 · 跨句背景','ev-details');
      for(const item of row.referenceNotes){
        const touched=J.sources.size&&atomicRows23.filter(x=>x.referenceNotes?.some(n=>n.manualId===item.manualId));
        const available=touched.every(x=>J.at(x.id)<=i);
        const needsMeeting=item.manualAnalysis.some(t=>/會議|錄音|聆聽|podcast/i.test(t));
        ref.append(el('strong','','教材第 '+item.manualPdfLabel+' 頁'));
        if(!available||needsMeeting&&!J.reviews.every(v=>J.heard(v.id))){
          ref.append(para('這段舊導讀包含後文或會議內容。完成相關閱讀及聆聽後可再核對。'));continue;
        }
        ref.append(para('這是原版跨句說明。遇到更新，以本句及已核實的會議資料為準。','ev-muted'));
        for(const text of item.manualAnalysis)ref.append(rich(para(''),text));
      }
      guide.append(ref);
    }
    if(help){
      const note=details('如何判斷這一句？','ev-details');note.open=true;
      note.append(para(d?.claims.length?'先圈出支持以下內容的詞語，再檢查主語、時間和限制。':'找出說話者和句子的作用，先判斷這句有沒有提供能回答任務的事實。'));
      if(d?.claims.length)for(const id of d.claims){
        const claim=J.claims.find(c=>c.id===id);if(claim&&['collect','merge'].includes(d.action))note.append(para(claim.label));
      }
      guide.prepend(note);
    }
    if(!fromTrip&&rows[i+1]?.mode==='compare'){
      dockNext.textContent='核對線索 →';
      const target=J.sources.get(rows[i+1].target);
      guide.append(para('下一步 · 到第 '+target.p+' 頁核對「'+rows[i+1].title+'」','ev-summary'));
    }
    if(fromTrip)guide.prepend(para(rows[i].why,'ev-summary'));
  }
  function transcriptLine(token){
    const speech=J.clause(token),p=el('div','ev-speech');
    p.append(el('strong','',speech.speaker),el('span','',speech.sentence));
    return p;
  }
  function listenLink(ref){
    const k=cueFor(ref).index;
    return button('回到第 3 階段聆聽這一段',()=>{
      returnTo=key23(rows[i]);readerStore23.setItem('cur23-listen-return',returnTo);if(diag.open)diag.close();N.enterCue(k);
    });
  }
  function personalNote(ref){
    const cue=cueFor(ref),field=native.querySelector('#page-3 textarea[data-note="3-'+(fieldIds[cue.index]+1)+'"]');
    const lines=(field?.value||'').split('\n').filter(s=>s.trim()&&!podcastController23.cues.some(c=>c.text===s.trim()));
    return lines.length?lines.join('\n'):'';
  }
  function recall(row){
    const v=row.review,hit=J.heard(v.id),c=cueFor(v.id),letter=toLetter(v.task);
    setInfo('會議回看 · Task '+letter+' · '+tstr(c.end-meetingStart23),hit?v.title:'待聆聽的會議資料',hit?c.text:'這段錄音尚未完成，先保留書面線索。');
    const card=el('section','ev-review evidence-focus23');
    card.append(el('div','ev-kicker','Task '+letter+' · 聆聽筆記 '+v.id.slice(-2)),el('h3','',hit?v.title:'聽過這一段後再核對'));
    if(hit){
      const personal=personalNote(v.id);
      card.append(para(c.text,'ev-note'));
      if(personal){const box=details('我的補充筆記','ev-details');box.append(para(personal));card.append(box)}
      for(const token of v.speech)card.append(transcriptLine(token));
      guide.append(para('核對原話','ev-label'),para(v.why),para('取捨與寫法','ev-label'),para(v.decision,'ev-why'));
      const links=linkList(v.written);
      guide.append(para('返回書面證據','ev-label'),links);
      const compare=details('書面原句 · 逐項核對','ev-details');
      for(const id of v.written){const src=J.sources.get(id);compare.append(para('第 '+src.p+' 頁 · '+src.q))}
      card.append(compare);
    }else{
      card.append(para('未聽到的內容不會寫進筆記或證據庫。可以回到錄音，也可以先讀下一步。'));
      guide.append(para('聆聽後再回到這一頁，比較原話和書面線索。這次略過會保留待核狀態。','ev-why'),listenLink(v.id));
      dockNext.textContent='稍後核對 →';
    }
    native.querySelector('#page-3').append(card);
  }
  function audit(){
    const P=project(),panel=el('section','ev-review evidence-focus23'),count=J.route.filter(r=>r.mode==='read'&&done(r)).length;
    const pending=J.reviews.filter(v=>!J.heard(v.id)||!done(rows[stop(v.id)]));
    panel.append(el('div','ev-kicker','逐句取證 · 核對清單'),el('h3','',count+' / 220 個原文單位　·　'+(10-pending.length)+' / 10 項會議核對'));
    setInfo('第 4 階段 · 整理證據','三篇寫作準備好了嗎？','先分清已核實的資料、仍待查證的線索和已被取代的說法。');
    for(const task of [8,9,10]){
      const group=J.claims.filter(c=>c.task===task&&P.collected.has(c.id));
      const box=details('Task '+toLetter(task)+' · '+group.length+' 項已核實資料','ev-details');
      for(const c of group){
        box.append(el('strong','',c.label),para(c.why),linkList(P.collected.get(c.id)));
      }
      for(const v of pending.filter(v=>v.task===task))box.append(button('待核對 · 會議 '+v.id.slice(-2),()=>inspect(v.id)));
      panel.append(box);
    }
    const outdated=J.trips.filter(t=>t[4]&&done(rows[J.at(t[0]+'-compare')]));
    if(outdated.length){const box=details('已排除或取代的選項 · '+outdated.length,'ev-details');for(const t of outdated)box.append(para(t[3]),linkList([t[0],t[1]]));panel.append(box)}
    native.querySelector('#page-10').append(panel);
    guide.append(para('未完成的核對可以稍後補回。直接進入範文不會改寫你的聆聽進度。'));
    const missing=J.route.find(r=>r!==rows[i]&&!done(r));
    if(missing)guide.append(button('查看首個待辦步驟',()=>{returnTo=key23(rows[i]);jump23(J.at(key23(missing)))}));
    if(pending.length)guide.append(para('還有 '+pending.length+' 項會議資料待核對。','ev-why'),linkList(pending.map(v=>v.id)));
    dockNext.textContent='進入三篇寫作 →';
  }


  function sentence(unit,letter){
    const span=el('span','curation-essay-unit curation-essay-task-'+letter);
    span.dataset.unit=unit.id;span.lang='en';span.tabIndex=0;
    span.setAttribute('role','button');span.title='跳到本句導讀';
    const change=()=>jump23(J.at('model-'+unit.id));
    span.onclick=change;
    span.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();change()}};
    let start=0;
    const bits=[unit.pattern,...unit.keywords].map((text,n)=>({text,n,pos:unit.text.indexOf(text)})).sort((a,b)=>a.pos-b.pos);
    for(const {text,n,pos} of bits){
      if(pos<start)throw Error('Ambiguous model emphasis in '+unit.id+' '+text);
      span.append(unit.text.slice(start,pos),el('span',n?'curation-essay-keyword curation-essay-keyword-'+letter:'curation-essay-structure',text));
      start=pos+text.length;
    }
    span.append(unit.text.slice(start));return span;
  }
  function mountModels(){
    if(native.querySelector('.curation-model-essay'))return;
    lastEssay='';
    for(const essay of J.essays){
      const t=essay.task,letter=toLetter(t),page=native.querySelector('#page-'+[11,14,16][t-8]);
      const wrap=el('section','curation-model-essay ev-'+letter);
      wrap.setAttribute('aria-label','Task '+letter+' 範文');
      const title=['公開聲明','推薦課程電郵','節目宣傳稿'][t-8];
      const plan=details('先試寫 · 我的構思','ev-details');
      const field=el('textarea');field.dataset.note='plan-'+t;
      field.setAttribute('aria-label','Task '+letter+' 寫作構思');
      field.placeholder=['公司的立場是甚麼？哪些指控要承認、澄清或道歉？','哪三門課合適？每門課如何解決公司或員工的需要？','怎樣吸引觀眾？先排節目流程，再加上投票方法和獎品送遞安排。'][t-8];
      field.value=readerStore23.getItem('cur23-reader-note:'+field.dataset.note)||'';
      plan.append(field,button('到答題區試寫',()=>{const target=page.querySelector('[data-note="'+page.id.slice(5)+'-response"]');target?.scrollIntoView({block:'center'});target?.focus({preventScroll:true})}));
      wrap.append(el('div','ev-kicker','Task '+letter+'  /  '+t+'　·　'+title),plan);
      const body=el('div','ev-essay');let last=null,line;
      for(const u of essay.units){
        if(last!==u.para||u.role==='production'||line.classList.contains('ev-production')){
          last=u.para;line=el('p','ev-'+u.role);body.append(line);
        }else line.append(' ');
        if(u.role==='subject')line.append(el('strong','','Subject: '));
        if(u.id==='c1')line.before(el('h3','ev-label','可選製作提示 · 以下文字不朗讀'));
        line.append(sentence(u,letter));
        const cue={c3:['開場與節目介紹','c4'],c8:['首集選擇及投票','c9'],c12:['獎品與結語','c13']}[u.id];
        if(cue)line.append('　',button(cue[0]+' ↗',()=>jump23(J.at('model-'+cue[1]))));
      }
      wrap.append(body,para('按範文任何一句可重看解說。紫色標示可借用的句式，粗體標示要點。','ev-muted'));
      const header=page.querySelector(':scope > header');
      if(header)header.after(wrap);else page.prepend(wrap);
    }
  }
  function reveal(r){
    mountModels();
    const item=native.querySelector('[data-unit="'+r.unit.id+'"]');
    for(const span of native.querySelectorAll('.curation-essay-unit')){
      const current=span===item;
      span.classList.toggle('is-revealed',J.at('model-'+span.dataset.unit)<=i);
      span.classList.toggle('is-current',current);
      if(current)span.setAttribute('aria-current','step');else span.removeAttribute('aria-current');
    }
    if(lastEssay!==r.unit.id){
      lastEssay=r.unit.id;
      const focus=()=>{
        if(!item.isConnected||!opened||rows[i].unit!==r.unit)return;
        const frame=$s('.curation-stage').getBoundingClientRect();
        const y=Math.max(innerWidth<=1099?frame.bottom+56:174,frame.bottom+14);
        const rect=item.getBoundingClientRect();
        window.scrollBy({top:rect.top-y,behavior:'instant'});
      };
      focus();requestAnimationFrame(focus);
    }
  }
  function listenPreview(r){
    if(!J.heard(r.ref)){
      const card=el('section','evidence-pending');
      card.append(el('strong','','會議資料尚待核對'),para('尚未聽過這一段，暫不引用原話。可先聆聽，再回到本句；或按「返回範文」繼續。'),listenLink(r.ref));
      excerpt.append(card);return;
    }
    const span=r.unit.spans[r.ref],v=J.reviews.find(x=>x.id===r.ref);
    const box=el('section','ev-meeting');
    const note=para('','ev-note');
    note.append(el('span','curation-navy-ink',noteFor(r.ref)));box.append(note);
    for(const token of span.review){
      const p=transcriptLine(token),s=p.lastChild,quote=span.quote;
      const at=s.textContent.indexOf(quote);
      if(at>=0){
        const mark=el('mark','curation-essay-source-new');
        mark.dataset.paperUnit=r.ref;mark.append(el('span','curation-navy-ink',quote));
        s.replaceChildren(s.textContent.slice(0,at),mark,s.textContent.slice(at+quote.length));
      }
      box.append(p);
    }
    if(!box.querySelector('mark')){
      const mark=el('mark','curation-essay-source-new');mark.dataset.paperUnit=r.ref;
      mark.append(el('span','curation-navy-ink',span.quote));box.append(mark);
    }
    box.append(para(v.decision,'ev-why'));
    const my=personalNote(r.ref);if(my){const d=details('我的補充筆記','ev-details');d.append(para(my));box.append(d)}
    excerpt.append(box);
  }
  function printedPreview(r){
    const src=J.sources.get(r.ref),host=el('div'),root=host.attachShadow({mode:'open'});
    const used=project().written.filter(v=>!isAudio(v.ref)&&v!==r).map(v=>({id:v.ref,quote:v.unit.spans[v.ref].quote}));
    const currentUse={id:r.ref,quote:r.unit.spans[r.ref].quote};
    const page=el('div','source curation-active ev-preview');
    page.innerHTML=nativePages23[src.p-1];
    const adjust=()=>{
      if(!diag.open||!host.isConnected)return;
      const mark=root.querySelector('.curation-essay-source-new');if(!mark)return;
      const rect=mark.getBoundingClientRect(),bounds=excerpt.getBoundingClientRect();
      excerpt.scrollTop+=rect.top-bounds.top-Math.max(12,(bounds.height-rect.height)*.35);
      excerpt.scrollLeft+=Math.min(0,rect.left-bounds.left-10)+Math.max(0,rect.right-bounds.right+10);
    };
    for(const sheet of native.querySelectorAll('link,style')){
      const css=sheet.cloneNode(true);if(css.tagName==='LINK')css.onload=adjust;root.append(css);
    }
    root.append(page);excerpt.append(host);
    annotateNativePage23(page.querySelector('article'),src.p,r,{through:i,focus:null,reject:J.rejected(i),used,currentUse,interactive:false});
    for(const img of page.querySelectorAll('img'))if(!img.complete)img.addEventListener('load',adjust,{once:true});
    requestAnimationFrame(adjust);
  }
  function visit(r){
    if(diag.open&&diag.dataset.step===r.lessonId)return;
    diag.dataset.step=r.lessonId;diag.classList.add('ev-window');
    previewTitle.textContent=J.label(r.ref)+' · '+r.refNumber+' / '+r.unit.refs.length;
    previewHint.textContent=eligible(r.ref)?'藍線標示本句引用的原話':'尚待聆聽';
    previewClose.setAttribute('aria-label','返回範文');
    excerpt.replaceChildren();excerpt.scrollTop=excerpt.scrollLeft=0;
    let footer=diag.querySelector('.ev-footer');
    if(!footer){footer=el('footer','ev-footer');diag.append(footer)}
    footer.replaceChildren(button('返回範文 ↩',next,'return-model'));
    if(isAudio(r.ref))listenPreview(r);else printedPreview(r);
    if(!diag.open)diag.show();
    footer.firstChild.focus({preventScroll:true});
  }
  function closeWindow(){
    if(!diag.classList.contains('ev-window'))return;
    if(diag.open)diag.close();
    diag.querySelector('.ev-footer')?.remove();diag.classList.remove('ev-window');
    previewHint.textContent='拖曳移動 · 四角調整大小';previewClose.setAttribute('aria-label','關閉原頁取證視窗');
    delete diag.dataset.step;
  }
  function writing(r){
    reveal(r);
    const u=r.unit,task=J.essays[r.t-1],index=r.ordinal+' / '+task.units.length;
    setInfo('Task '+'ABC'[r.t-1]+' · 第 '+r.p+' 頁 · '+index,r.mode==='visit'?'核對來源 · '+J.label(r.ref):r.mode==='resume'?'返回範文 · 逐句拆解':'範文 · 逐句拆解',u.text);
    guide.append(para('為何這樣寫','ev-label'),para(u.explain),para(u.pattern,'curation-structure'),para(u.function));
    const practice=details('換個情境試寫','ev-details');practice.open=!!help;
    practice.append(para(u.transfer));guide.append(practice);
    if(u.refs.length){
      const links=el('div','evidence-links');
      for(const [j,ref] of u.refs.entries()){
        const b=button((j+1)+' · '+J.label(ref)+(!eligible(ref)?'（待聆聽）':''),()=>jump23(J.at('model-'+u.id+'-visit-'+ref)));
        b.setAttribute('aria-pressed',String(r.ref===ref));links.append(b);
      }
      guide.append(para('逐一核對來源','ev-label'),links);
    }else guide.append(para('這部分負責文體或銜接，毋須另引資料。','ev-muted'));
    dockNext.textContent=r.mode==='visit'?'返回範文 ↩':rows[i+1]?.mode==='visit'?'核對來源 '+rows[i+1].refNumber+' / '+u.refs.length+' →':i===rows.length-1?'檢查進度 ✓':'下一句 →';
    if(r.mode==='visit')visit(r);
    if(i===rows.length-1&&done(r)){
      const left=J.writing.filter(s=>!done(s));
      guide.prepend(para(left.length?'尚有 '+left.length+' 步待核對，包括未聆聽的來源。':'三篇範文及全部來源已核對。','ev-summary'));
      dockNext.textContent=left.length?'首個待辦步驟 →':'重溫範文 →';
    }
  }

  function draw(r){
    if(r.mode!=='visit')closeWindow();
    native.querySelectorAll('.ev-review').forEach(n=>n.remove());
    guide.replaceChildren();actionsBox.replaceChildren();
    const jump=$s('#curation-task-jump');
    jump.replaceChildren();
    for(let j=0;j<3;j++){
      const dest=r.stage===4?J.writing.find(x=>x.t===j+1):J.route.find(x=>x.p===[5,8,6][j]);
      const b=button('Task '+'ABC'[j],()=>jump23(J.at(key23(dest))));
      b.setAttribute('aria-pressed',String(r.t===j+1));jump.append(b);
    }
    switch(r.mode){
      case 'read':reading(r);break;
      case 'back':reading(J.rowOf(r),true);break;
      case 'compare':{
        const src=J.sources.get(r.target),from=J.sources.get(r.from);
        setInfo('第 '+from.p+' 頁 → 第 '+src.p+' 頁',r.title,src.q);
        guide.append(para('原先的線索','ev-label'),para(from.q),para('比較後的決定','ev-label'),para(r.why,'ev-why'));
        dockNext.textContent='返回第 '+from.p+' 頁 ↩';break;
      }
      case 'recall':recall(r);break;
      case 'audit':audit();break;
      default:writing(r);
    }
    backLink();
    if(lastDraw!==key23(r)){
      const area=$s('.curation-content');if(area)area.scrollTop=0;
      dock.scrollTop=0;
      bankPanel.classList.remove('ev-expanded');bankButton.setAttribute('aria-expanded','false');
      lastDraw=key23(r);
    }
  }
  async function next(){
    const r=rows[i];if(working||r.stage<3)return;
    const ok=r.mode==='recall'?J.heard(r.review.id):r.mode!=='visit'||eligible(r.ref);
    const d=r.mode==='read'?J.decisions[r.id]:null;
    const refs=d&&['merge','collect'].includes(d.action)?d.claims:r.mode==='recall'&&ok?r.review.claims:[];
    if(refs.length&&!done(r)){
      const target=J.claims.find(c=>c.id===refs[0]);
      showTask=String(target.task-7);
      const from=native.querySelector('.ev-review .ev-note, mark.target,.curation-visual-target.target');
      working=true;
      try{await N.fly(target.label,from,target.task-7)}finally{working=false}
      if(rows[i]!==r||!opened)return;
    }
    const already=done(r);
    if(ok)completed.add(key23(r));
    chaptersDone();
    if(i<rows.length-1)jump23(i+1);
    else if(already)jump23(J.at(key23(J.writing.find(x=>!done(x))||J.writing[0])));
    else{update23(true);N.save()}
  }
  function back(){if(!working&&i>0)jump23(i-1)}
  previewClose.addEventListener('click',event=>{
    if(!diag.classList.contains('ev-window'))return;
    event.preventDefault();event.stopImmediatePropagation();next();
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&diag.open&&diag.classList.contains('ev-window')){
      e.preventDefault();e.stopImmediatePropagation();next();
    }
  },true);
  const bankPanel=$s('.curation-bank'),dock=$s('.curation-dock');
  const bankButton=button('證據庫',()=>{
    const on=bankPanel.classList.toggle('ev-expanded');
    bankButton.setAttribute('aria-expanded',String(on));
    bankPanel.scrollTop=0;
  },'ev-bank-switch');
  bankButton.setAttribute('aria-expanded','false');bankButton.setAttribute('aria-controls','curation-bank-groups');
  bankPanel.prepend(bankButton);
  const originalUpdate=update23;
  update23=function(force=false){
    const late=opened&&rows[i].stage>=3;
    $s('.ref-root').classList.toggle('ev-late',late);
    originalUpdate(force);
    bankButton.textContent='證據庫 · '+bankBox.querySelectorAll('li').length+' 項　'+(bankPanel.classList.contains('ev-expanded')?'收起 ▴':'展開 ▾');
    if(!opened||rows[i].stage<3){
      closeWindow();lastDraw=lastEssay='';
      if(returnTo&&opened&&!actionsBox.querySelector('.ev-action'))backLink();
    }
  };
  if(readerStore23.getItem('cur23-unverified-history')==='1'){
    const notice=el('div','ev-summary');
    notice.append(para('舊版跳章可能自動填入會議答案。已保留原存檔、個人筆記及草稿。請重新聆聽未能核實的段落。'));
    const slot=$s('#curation-slot').value;
    const original=readerStore23.getItem('cur23-slot-backup-2-'+slot);
    if(original)notice.append(button('匯出原存檔',()=>{
      const state=JSON.parse(original);
      const url=URL.createObjectURL(new Blob([JSON.stringify({format:'edmund-paper3-2023-b2-v11',version:1,paper:'2023-b2',state,slot})],{type:'application/json'}));
      const link=el('a');link.href=url;link.download='2023-b2-original-'+slot+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }));
    notice.append(button('知道了',()=>{readerStore23.removeItem('cur23-unverified-history');notice.remove();N.save()}));
    $s('.curation-actions').after(notice);
  }
  window.evidenceReader23={draw,bank,next,back,project};
  const skin=`
/* Keep the focus and the pen inside the source instead of covering the first
   letter of a neighbouring phrase or widening D8's two-line email toolbar. */
.curation-active mark[data-paper-unit].curation-mark.is-revealed{box-shadow:none!important}
.curation-target[data-paper-outline]{outline-offset:1px!important;outline-width:2px!important}
:is(img,figure,.review-emoticon)[data-paper-visual]{outline:2px solid #1c7969;outline-offset:3px}
    .chef-email .email-toolbar :is([data-paper-outline],.curation-pen-line,.curation-navy-ink){display:inline;border:0;margin:0;padding:0;font-size:inherit}
    .ev-bank-switch{display:none}
    @media(max-width:1099px){
      .ev-late .toolbar{top:0;left:8px;right:8px;height:55px;flex-wrap:nowrap;overflow-x:auto;padding:4px 8px;align-items:center}
      .ev-late .toolbar>*{flex-shrink:0}
      .ev-late .curation-bank{padding:0 9px 4px;left:9px;right:9px;width:auto;max-height:43vh;z-index:127;background:#fffefa;overflow:auto}
      .ev-late .curation-bank:not(.ev-expanded)>:not(.ev-bank-switch){display:none!important}
      .ev-late .ev-bank-switch{position:sticky;top:0;display:block;text-align:left;background:#fffefa;z-index:2;border:0;cursor:pointer;color:#194c42;width:100%;margin:0;padding:7px 8px 3px;font:700 13px/1.5 system-ui}
      .ev-late .curation-dock{left:9px;right:9px;max-height:41dvh;height:41dvh;display:flex;flex-direction:column;overflow-y:auto}
      .ev-late .curation-dock>*{flex:none}
      .ev-late .curation-actions{position:sticky;top:0;order:-4;z-index:3;padding:6px;background:#f5f8f3}
      .ev-late .curation-actions button{font-size:13px;padding:6px 3px}
      .ev-late .curation-content{order:-2;overflow:visible;padding:6px 13px;min-height:0}
      .ev-late .curation-dock>.ev-summary{order:-3}.ev-late .curation-local-progress{order:-3;padding:2px 13px}
      .ev-late #curation-source{margin:0}.ev-late #curation-title{margin:3px 0;font-size:17px}
      .ev-late #curation-quote{margin:4px 0;padding:5px 9px;font-size:15px}
      .ev-late .curation-top{padding:2px 12px}
      .ev-late .curation-content p{margin:4px 0}
      .ev-late .curation-dock .curation-save{position:static}
    }
    @media(max-height:600px) and (max-width:1099px){
      .ev-late .curation-stage{top:0;height:62px}
      .ev-late .toolbar{display:none}
      .ev-late .curation-bank{top:63px}
      .ev-late .curation-dock{height:36dvh;max-height:36dvh}
    }
    @media(prefers-reduced-motion:reduce){.curation-bank li.curation-bank-used-new .curation-bank-ink{animation:none!important}}

    .ev-label,.ev-kicker{font:800 13px/1.45 system-ui!important;letter-spacing:.065em;color:#126051!important;margin:14px 0 4px!important}
    .ev-label:first-child,.ev-kicker{margin-top:0!important}
    .ev-muted,.ev-empty{font:13px/1.6 system-ui;color:#476760}
    .ev-summary,.ev-why,.ev-note{padding:9px 12px;border-radius:6px;background:#eaf4ee;color:#154a42;font:500 15px/1.62 system-ui}
    .ev-note{background:#fff5cf;color:#493f24}
    .ev-review,.curation-model-essay{display:block;box-sizing:border-box;clear:both;border-top:4px solid var(--accent,#1f7160);background:#fffefa;margin:12px auto;padding:clamp(14px,3vw,34px);color:#183933;font:16px/1.68 system-ui;overflow-wrap:anywhere;max-width:100%;text-align:left}
    .ev-review h3{font-size:21px;line-height:1.45;margin:8px 0}
    .ev-B{--accent:#c48b17}.ev-C{--accent:#cc7288}
    .ev-essay{font:18px/1.96 Georgia,"Times New Roman",serif;color:#162d32}
    .ev-essay p{margin:.8em 0;line-height:inherit;font-size:inherit}
    .ev-essay .ev-heading,.ev-essay .ev-subject{font-weight:bold}
    .ev-essay .ev-production{font:600 15px/1.6 system-ui;color:#3e625d;padding-left:12px;border-left:3px solid var(--accent)}
    .curation-essay-unit{cursor:pointer;box-decoration-break:clone;-webkit-box-decoration-break:clone}
    .ev-essay .curation-essay-keyword{font-weight:700}
    .curation-model-essay .is-current{position:relative}
    .ev-review .ev-speech,.ev-meeting .ev-speech{display:grid;gap:5px;margin:14px 0;border-left:3px solid #b4cdc5;padding-inline-start:14px}
    .ev-details{font:15px/1.6 system-ui;color:#224a43;margin:10px 0;white-space:normal;padding:9px 11px;border:1px solid #b9d0c9;border-radius:8px;overflow-wrap:anywhere;background:#fffc}
    .ev-details summary{cursor:pointer;font-weight:bold;color:#22554d}
    .ev-details textarea{display:block;width:100%;min-height:7em;resize:vertical;font:15px/1.6 system-ui;margin:8px 0;padding:8px;box-sizing:border-box}
    .evidence-links{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}
    button.ev-action,.ev-other,.return-model{border:1px solid #8db9ae;background:#f6fcfa;color:#155444;font:650 13px/1.4 system-ui;border-radius:7px;cursor:pointer;padding:6px 9px;text-align:left;white-space:normal;max-width:100%;overflow-wrap:anywhere}
    button.ev-action[aria-pressed=true],.return-model{background:#16564b;color:white}
    button.ev-action:hover,.return-model:hover{background:#236359;color:#fff}
    .ev-claim{font:inherit;line-height:1.42;cursor:pointer;text-align:left;background:transparent;border:none;padding:0;color:inherit;text-decoration:inherit}
    .ev-origin{display:block;font-size:11px;line-height:1.5;color:#485e58}
    .ev-empty{padding:8px 10px;margin:0}
    .ev-count{float:right}.ev-other{font-size:11px;margin:4px 0;padding:2px 6px}
    .ev-preview .paper-page{width:100%;margin:0}.ev-preview article>header,.ev-preview .native-label,.ev-preview .translation{display:none!important}
    .ev-preview .native-document{padding:10px}
    .ev-preview mark,.ev-meeting mark{box-decoration-break:clone;-webkit-box-decoration-break:clone}
    .ev-preview .curation-navy-ink,.ev-meeting .curation-navy-ink{background-image:linear-gradient(#1d528f,#1d528f);background-repeat:no-repeat;background-position:0 100%;background-size:100% 3px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
    .curation-essay-source-new .curation-navy-ink{animation:ev-write .7s ease both}
    @keyframes ev-write{from{background-size:0 3px}to{background-size:100% 3px}}
    #pop.ev-window[open]{position:fixed;display:flex;flex-direction:column;margin:0;inset:min(36vh,335px) auto auto 448px;width:min(760px,calc(100vw - 760px));height:min(61vh,620px);max-height:calc(100vh - 12px);max-width:calc(100vw - 12px);min-width:250px;min-height:180px;padding:0;overflow:hidden;box-sizing:border-box;border:1px solid #8cafa3;box-shadow:0 14px 52px #0f392e40;z-index:2147483000;background:#fffefa;color:#17332d;border-radius:12px}
    #pop.ev-window .curation-source-preview-head{flex:none;min-height:40px;align-items:center;margin:0;padding:8px 14px;display:flex;gap:10px;line-height:1.3;position:relative;inset:auto}
    #pop.ev-window header button{margin-left:auto}
    #pop.ev-window .curation-source-preview-body{min-height:0;flex:1;height:auto;overflow:auto;overscroll-behavior:contain;padding:4px 10px}
    #pop.ev-window .ev-footer{flex:none;text-align:right;background:#eef6f1;padding:6px 14px}
    #pop.ev-window .return-model{font-size:15px;padding:8px 18px}
    .evidence-pending,.ev-meeting{line-height:1.65;padding:14px}
    @media(max-width:1130px){#pop.ev-window[open]{left:auto;right:8px;width:min(610px,calc(100vw - 432px))}}
    @media(max-width:850px){#pop.ev-window[open]{left:8px;right:auto;top:30vh;width:calc(100vw - 16px);height:52vh}
    #pop.ev-window header span{display:none!important}
    .ev-essay{font-size:17px}.curation-model-essay{padding:12px}}
    @media(prefers-reduced-motion:reduce){.curation-model-essay .curation-essay-unit,.curation-model-essay .curation-essay-keyword{transition:none!important;animation:none!important}.curation-essay-source-new .curation-navy-ink{animation:none!important}}
  `;
  for(const root of [document.head,shell,native])root.append(el('style','',skin));
  update23(true);
})();
