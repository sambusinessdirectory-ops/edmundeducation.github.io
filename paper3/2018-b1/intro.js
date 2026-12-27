/* 2018 B1, Data File pp. 2–4. A full source excerpt is distinct from the shorter ink inside it. */
(() => {
  'use strict';
  const B = window.B1, $ = s => document.querySelector(s);
  const refs = {}, tasks = {}, heads = {}, stamps = {}, points = [], visits = [];
  const ident = (p,n) => `p${p}-${String(n).padStart(3,'0')}`;
  const pageHeading = p => $(`#page-${p} .recreated-page > h2`);
  const genres = {A:'申請表', B:'邀請電郵', C:'會議報告'};
  const steps = [], categories = [];
  const boss = (n,key,title,task='',mark='',ink=task,number=0) => {
    const record = ident(4,n);
    steps.push({id:'boss-'+key, title, task, record, mark, ink, number, target:()=>refs[record]});
  };
  for(const [n,key,title,mark] of [
    [3,'writer','先確定自己的身份','Sammy Tsang'],
    [4,'job','以甚麼身份寫作','board game company'],
    [5,'company','代表哪一間公司','Griffin Workshop'],
    [6,'location','公司所在地'],[7,'scale','規模與人數的分別'],[8,'founders','創業背景與現況'],
    [9,'project','辨認新作','latest board game'],[10,'game','遊戲名稱','Escape to Hong Kong Island'],
    [11,'manager','誰交代工作','Angel Fu'],[12,'tasks','到哪裏找指示'],
    [13,'podcast','先認清節目','The Classical'],[14,'interview','訪問中的上司'],
    [15,'guest','第二位受訪者','Eric Park'],[16,'expertise','分清意見和事實'],
    [17,'headings','聽之前先看欄目','appropriate headings']
  ]){
    const record=ident(2,n);
    steps.push({id:'situation-'+key,title,record,mark,ink:'route',target:()=>refs[record]});
  }
  const route = (key,task,page,title,reason) => {
    const origin=steps.at(-1);
    const id='boss-visit-'+key;
    const visit={id,task,title:'到第 '+page+' 頁 · '+title,page,reason,origin:origin.id,
      target:()=>pageHeading(page),kind:'visit'};
    visits.push(visit);
    steps.push(visit,{id:'boss-return-'+key,task,title:'返回指示 · '+title,kind:'return',
      target:origin.target,record:origin.record,origin:origin.id,page,reason});
  };
  boss(1,'message','誰寫給誰');
  boss(2,'recipient','收件人要負責辦事');
  boss(3,'as-of','以哪一天為準');
  boss(4,'sender','寄件人的角色');
  boss(5,'subject','主旨涵蓋三項工作');
  boss(6,'greeting','稱呼不用抄寫','','Dear Sammy','omit');
  boss(7,'request','三件事如何分配');
  boss(8,'bullets','三個圓點，三組讀者');
  boss(9,'conference','辨認大會','A','MegaGame Conference');
  boss(10,'designers','參會者與玩家','A');
  boss(11,'form','公司申請表','A','application form');
  boss(12,'skype','先查 Skype','A','Skype chat between me and Mabel','route');
  route('skype','A',7,'Skype 對話','核對 Mabel 和 Angel 的名字。先標記這一頁，稍後才逐句查出席及示範安排。');
  boss(13,'email-chain','再查電郵往來','A','email exchange between me, Tommy and Mabel','route');
  route('email-chain','A',8,'電郵往來','標題只概括最新一封電郵的收發人。找齊三封信，再按時間先後讀，才知道各人需要甚麼。');
  boss(14,'company-interview','訪問中的公司資料','A','The Classical podcast','route');
  route('company-interview','A',3,'聆聽筆記','留意申請表第二部分。公司背景和出版經驗分屬不同欄目。');
  boss(15,'reviewer','電郵寫給誰','B','Paul Achebe');
  boss(16,'reviewer-role','評論員的身份','B');
  boss(17,'video','邀請對方做甚麼','B','a video review');
  boss(18,'new-game','邀請評論哪一款遊戲','B','Escape to Hong Kong Island');
  boss(19,'platform','影片的平台','B','YouTube');
  boss(20,'prior-review','找回雙方的聯繫','B','reviewed our other game');
  boss(21,'last-year','先前合作的時間','B','last year');
  boss(22,'invitation-email','選用電郵格式','B','an email');
  boss(23,'willingness','邀請要留下選擇','B','ask him if he wants to do the video review','B',1);
  boss(24,'brief','簡述遊戲','B','briefly describe the game','B',2);
  boss(25,'audience','不可漏掉目標玩家','B','target audience of the game','B',3);
  boss(26,'forum','認出討論區','B','BoardGameFan forum','route');
  route('forum','B',5,'討論區','開啟話題後要分辨玩家提問和設計者回覆。同一頁提及兩款遊戲，不要混在一起。');
  boss(27,'game-interview','再次用到同一段訪問','B','listen to the podcast','route');
  route('game-interview','B',3,'聆聽筆記','這次要找新遊戲的玩法和對象。保留上一次的 Task A 標記，同一份訪問可幫助兩項工作。');
  boss(28,'playtest','報告的調查背景','C','tested Escape to Hong Kong Island');
  boss(29,'monday','試玩日期','C','on Monday');
  boss(30,'survey','試玩和問卷的先後','C','questionnaire afterwards');
  boss(31,'meeting-report','報告的讀者和用途','C','a report for our company meeting');
  boss(32,'next-week','會議日期和工作進度','C');
  boss(33,'results','概述問卷結果','C','results of the questionnaire','C',1);
  boss(34,'problems','說明遊戲問題','C','what the problems with the game were','C',2);
  boss(35,'done','交代已完成的修改','C','what has been done','C',3);
  boss(36,'pending','交代仍未完成的修改','C','what follow-up action hasn’t been done yet','C',4);
  boss(37,'questionnaire','問卷是調查來源','C','questionnaire results','route');
  route('questionnaire','C',6,'問卷結果','核對每道問題、選項和百分比。圖旁的個別意見需要另外判斷。');
  boss(38,'messages','用工作訊息核實進度','C','WhatsApp Escape to Hong Kong Island group messages','route');
  route('messages','C',9,'群組訊息','找出誰接到甚麼工作，再追蹤本人的回覆。單靠一項指派不能判斷工作已完成。');
  boss(39,'thanks','禮貌結語','','Thanks','omit');
  boss(40,'signature','確認寄件人後略去署名','','Angel','omit');

  const defs=[
    ['sheet',3,1,'聆聽筆記表','AB','節目同時提供公司和遊戲資料。先看大標題，再把五個記錄位置分開。'],
    ['company',3,3,'公司背景','A','對照申請表第 8 欄。需要創業原因、成立時間和現在的規模。'],
    ['funding',3,4,'資金來源','', '三項工作均沒有問籌款方法。紅線只表示寫作不採用，聆聽時仍可按欄記錄。'],
    ['details',3,5,'兩款遊戲共用的標題','AB','Details about 下有兩個分項。先辨認 first 和 latest，再決定資料放在哪一欄。'],
    ['first',3,7,'第一款遊戲','AB','先為申請表找出版經驗。電郵的 other game 也可能用到這一欄，留待訪問核對。'],
    ['latest',3,8,'最新遊戲','B','要向 Paul 簡介的是這款遊戲。先留意玩法和玩家，再考慮怎樣簡述。'],
    ['advice',3,9,'關於新遊戲的意見','B','先查有沒有說明目標玩家。Eric 的意見不能代替試玩問卷或同事的進度報告。'],
    ['forum',5,null,'討論區','B','討論區是 Angel 指給 Paul 那封電郵的資料。先按標題分類，讀到留言才判斷哪一句可靠。'],
    ['questionnaire',6,null,'試玩問卷','C','報告要概述結果和問題。先認題目，避免把所有百分比當成同一個問題的答案。'],
    ['skype',7,null,'Skype 對話','A','Angel 指定這段對話支援大會申請表。試想每個數字可填哪一欄。'],
    ['email',8,null,'電郵往來','A','核對收發人，再從最早一封追查誰有特別需要。'],
    ['whatsapp',9,null,'工作群組','C','報告的跟進部分要分清已完成和未完成。群組內的動詞和日期最有用。']
  ];
  for(const [key,page,n,title,guess,why] of defs){
    const record=n?ident(3,n):ident(page,1);
    categories.push({id:'classify-'+key,page,record,title,guess,why,key,target:()=>heads[key]});
  }
  function spanFor(root,needle,from=0){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
      if(node.parentElement.closest('.translation,.b1-clause'))continue;
      const pos=node.data.indexOf(needle,from);
      if(pos<0)continue;
      const split=node.splitText(pos);
      split.splitText(needle.length);
      const span=document.createElement('span');
      split.replaceWith(span);
      span.append(split);
      return span;
    }
    throw Error(`未能對應原文：${needle}`);
  }
  function initBoss(){
    const message=$('#page-4 .email-content');
    const metadata=[...document.querySelectorAll('#page-4 .email-headers > div')];
    for(const s of steps){
      if(s.kind)continue;
      const r=B.records[s.record], n=+r.id.slice(-3);
      let node;
      if(r.page===2) node=spanFor($('#page-2 .situation-box'),r.quote);
      else if(n===1) node=pageHeading(4);
      else if(n<=5)node=metadata[n-2];
      else if(n===8)node=message.querySelector('ul');
      else node=spanFor(n>=39?message.lastElementChild:message,r.quote);
      refs[r.id]=node;
      node.dataset.b1Record=r.id;
      if(n===8&&r.page===4)continue;
      node.classList.add('b1-clause');
      if(s.mark){
        const text=node.firstChild;
        const start=text.data.indexOf(s.mark);
        if(start<0)throw Error('Missing ink '+s.mark);
        const part=text.splitText(start);
        part.splitText(s.mark.length);
        const ink=document.createElement('span');
        part.replaceWith(ink);
        ink.append(part);
        ink.dataset.ink=s.ink;
        ink.className='b1-ink';
        if(s.number)ink.dataset.point=s.number;
        points.push({s,ink});
      }
    }
    document.querySelectorAll('#page-4 .email-content li').forEach((li,i)=>{
      const entry=document.createElement('span');
      entry.className='b1-round';
      const t='ABC'[i];
      entry.textContent=t;entry.setAttribute('aria-label',`Task ${t}`);
      li.prepend(entry);tasks[t]=entry;
    });
  }

  function initCategory(){
    for(const [i,key] of ['company','funding','first','latest','advice'].entries()){
      heads[key]=document.querySelectorAll('#page-3 .notes-form-body h3')[i];
    }
    heads.details=$('#page-3 .b1-details-heading');
    for(const s of categories){
      const h=heads[s.key] ||= pageHeading(s.page);
      refs[s.record]=h;
      const node=document.createElement('span');
      node.className='b1-page-stamp';node.hidden=true;
      h.after(node);
      stamps[s.key]=node;
    }
  }
  function project(first,second){
    for(const {s,ink} of points)ink.classList.toggle('b1-show',first>=steps.indexOf(s));
    for(const t of 'ABC')tasks[t].hidden=first<steps.findIndex(s=>s.task===t);
    for(const [j,s] of categories.entries()){
      const found=visits.filter(v=>v.page===s.page && first>=steps.indexOf(v) && (s.page!==3||s.key==='sheet'));
      const marked=second>=j;
      const stamp=stamps[s.key];
      const guessed=B.state.data[2][s.id];
      const answered=Array.isArray(guessed);
      const codes=marked?s.guess:found.map(v=>v.task).join('');
      const isShown=marked||found.length>0;
      stamp.hidden=!isShown;
      const guessText=answered?guessed.map(t=>'Task '+t).join('、')||'暫不採用':'';
      const checked=answered&&guessed.join('')===codes;
      const html=isShown?(marked&&answered?`<span class="b1-guess">${checked?'✓ 判斷相符':'我的初選：'+B.esc(guessText)+' →'}</span>`:'')+
        ([...codes].map(t=>B.badge(t)).join(' ') || '<span class="b1-muted">聆聽筆記 · 寫作不採用</span>'):'';
      if(stamp.innerHTML!==html)stamp.innerHTML=html;
      heads[s.key].classList.toggle('b1-excluded-heading',marked&&!s.guess);
    }
  }
  const teacher=[
    '讀信時先看方向。寄出指示的人和代公司寫信的人不同。',
    '看到 To 就先問「誰要負責？」。寫給外人的信要換成對方的稱呼。',
    '這是上司發出指示的時間。讀到 last year、next week 和完成式時，都要找出它們各自的參照日期。',
    '同一人可在不同文件裏擔任不同角色。這封信中她訂出任務，在其他地方她也可能提供資料。',
    '主旨指出三件事屬於同一項目。對外發信時，應按收件人要做的事另擬主旨。',
    '第 6 題會另有收件人。紅線表示這幾個字不會照抄進答案。',
    '先把 three 和答題簿的第 5、6、7 題配對，每個圓點交代一項工作。',
    '每遇新圓點便重新找讀者、文體、要求和資料來源。圈起的字母只標示工作。',
    '申請表已印大會名稱。這是認出表格的線索，收到邀請並不能證明有多少人出席。',
    '參會者、示範玩家和遊戲的目標年齡層是不同概念。讀數字時連同所指對象一起讀。',
    '先分開表格兩部分。上半部問參加大會的安排，下半部要簡介公司和出版經驗。',
    'me 指 Angel。查找兩人的對話，用表格的欄目逐一追蹤安排，不能把兩個發言人當成全體出席者。',
    '同一串電郵由下往上讀。把每人回覆的事項放回正確欄目。',
    '出席人數和公司規模要分開。聽公司的來歷時，分清創辦時和現在。',
    '第 6 題的信是給 Paul 的。還未收到回覆，邀請要保留讓他拒絕的餘地。',
    '對方熟悉遊戲評論。介紹新作時把篇幅留給特色，不用替他解釋自己的職業。',
    'video 限定形式，review 限定內容。漏了其中一項，對方就不清楚要提供甚麼。',
    '把產品全名和邀請一起讀。不要把舊作與這次希望對方評論的產品調換。',
    '現在把形式、作品、發布平台連成同一個請求。',
    'other 提醒你這是另一款作品。可以先感謝以往的合作，再引出這次邀請。',
    'last year 修飾 reviewed。它沒有說出公司成立的年份或遊戲出版的日期。',
    'him 指 Paul。把上司的第三人稱指示，轉成電郵裏直接對讀者說的第二人稱。',
    '第一項內容是問對方是否願意。讀者要能看出自己可以接受或婉拒。',
    '第二項內容要簡潔。選能讓評論員明白遊戲的特點、玩的方法和目標，省去網民閒談。',
    '第三項內容關乎為誰設計。要找目標玩家的資料，別把每局人數當作年齡。',
    '討論區裏既有問題也有回答。先認發言人的身份，才判斷哪句能用。',
    '仍是同一段訪問，今次要核對新遊戲和目標玩家。邊聽邊按欄目分開記。',
    '第三段轉到試玩，用報告向同事交代調查及工作進度。這批人是回答問卷的人。',
    '這是試玩的日子。別把它放到開會或完成修改的句子裏。',
    'afterwards 交代先試玩、後填問卷。說明結果前先讓讀者知道反應來自誰。',
    '報告供公司內部討論。用清楚的分題整理調查結果和跟進，毋須加電郵稱呼。',
    '這是開會時間，不能推斷所有工作在會議前都能辦好。',
    '先按每道問題找主要結果。數字要與選項一起用，否則不知道數字說明甚麼。',
    '再找評語說明問題。個別留言可以舉例，不能說同一百分比的玩家都這樣說。',
    '找出動作已經完成的語言證據。分配工作不等於完成工作。',
    '把待辦的項目另列。即使提到將來的日子，也要分清預計和已完成。',
    '問卷可以交代反應和問題，不能證明同事後來有沒有修改。',
    '回到訊息中的發言人、日期和動詞，逐項對照試玩者提到的問題。',
    '這是上司對員工的謝意。三項工作都不需要沿用原信的結語。',
    '確認發信人後即可略去。替公司寄出電郵的是 Sammy，不能照抄上司的署名。'
  ];
  const situation=[
    '把職員和上司分開。向外發信時，你才是寄件人。',
    '你代表公司聯絡別人，寫信時須清楚交代任職關係。',
    '把人名和公司名配成一組。申請表與電郵都用得到公司名稱。',
    '這是公司的所在地。遊戲的場景要另找證據。',
    'small 沒有給確實數目。遇到問規模的欄目，要留意稍後提供的具體數字。',
    '這裏只說創辦人之間的關係，尚未交代為何創業、哪年創業。',
    '正在製作與已經出版不能互換。看見 latest 就把最新作品和第一款作品分開。',
    '留意書名中的 to。向別人介紹產品時保留原名。',
    '先找上司寄給你的信，從中分辨工作。她在訪問裏的說話另有用途。',
    'some tasks 沒有列細節。下一步先辨認資料來源。',
    '認清節目名稱，到第 3 頁便能找到相配的筆記表。',
    '聆聽時留意說話人轉換，先分清主持人的提問和 Angel 的答覆。',
    '訪問有兩位嘉賓。Eric 的見解和公司的決定未必相同。',
    '同樣談遊戲，有人代表公司，有人提供專業意見。不要把他的建議當作玩家問卷。',
    '筆記按話題分欄，寫作則按任務選料。先到第 4 頁了解上司的要求。'
  ];
  const types=['','任務 A','任務 B','任務 C','背景與核實','提示與指路','不作答案'];
  function renderBoss(s){
    if(s.kind==='visit')return `${B.badge(s.task)}<h2>${s.title}</h2><blockquote lang="en">${B.esc(B.records[steps.find(z=>z.id===s.origin).record].excerpt)}</blockquote><p>${s.reason}</p><p class="b1-hint">認出標題後，按「下一步」回到上司原句。</p>`;
    if(s.kind==='return')return `${B.badge(s.task)}<h2>${s.title}</h2><blockquote lang="en">${B.esc(B.records[s.record].quote)}</blockquote><p>已找到資料簿第 ${s.page} 頁。${s.reason}</p><p class="b1-hint">沿着原信讀下一項要求。</p>`;
    const r=B.records[s.record], n=Number(s.record.slice(-3)), note=r.page===4?teacher[n-1]:situation[n-3];
    return `<small>${B.recordRef(r.id)} · ${s.task?genres[s.task]:'任務指示'}</small>
      <h2>${s.title}</h2>${s.task?B.badge(s.task):''}
      <blockquote lang="en">${B.esc(r.quote)}</blockquote><p class="b1-zh">${B.esc(r.zh)}</p>
      <p class="b1-type" data-type="${r.type}">${B.esc(r.typeLabel)} · ${r.decision}</p>
      <h3>${r.prompts[0]}</h3><p>${B.rich(r.analysis[0])}</p><h3>讀題時要留意甚麼</h3><p>${note}</p>
      <details><summary>完整逐句分析（含後文對照）</summary>${B.analysis(r.id)}</details>`;
  }
  function renderCategory(s){
    const picked=B.state.data[2][s.id]??[...s.guess];
    return `<small>資料簿第 ${s.page} 頁 · 暫定分類</small><h2>${s.title}</h2>
      <blockquote lang="en">${B.esc(B.records[s.record].quote)}</blockquote>
      <fieldset><legend>我會在哪一題用到？可選多項</legend>
      ${[...'ABC'].map((t,i)=>`<label><input type="checkbox" data-classify="${t}" ${picked.includes(t)?'checked':''}> Task ${t} · 第 ${i+5} 題 · ${genres[t]}</label>`).join('')}
      <small>全部取消表示暫不選用。你的選擇會獨立儲存。</small></fieldset>
      <h3>建議分類</h3>${[...s.guess].map(t=>B.badge(t)).join(' ')||'只記筆記'}<p>${s.why}</p>
      <details><summary>六類資料怎樣分？</summary>${types.slice(1).map((t,i)=>`<p>${i+1} · ${t}</p>`).join('')}<p>任務只說明資料與哪份答案有關。要等內容確認後，才決定是否寫入。</p></details>
      <details><summary>完整逐句分析（含後文對照）</summary>${B.analysis(s.record)}</details>`;
  }
  B.stages[1]={steps, init:initBoss, render:renderBoss, source:id=>refs[id],project};
  B.stages[2]={steps:categories, init:initCategory,render:renderCategory,source:id=>refs[id],afterRender(s,i){
    const boxes=[...document.querySelectorAll('#b1-lesson [data-classify]')];
    for(const box of boxes)box.onchange=()=>{
      B.state.data[2][s.id]=boxes.filter(x=>x.checked).map(x=>x.dataset.classify);
      project(steps.length-1,i);B.save();
      B.message('已保留你的初選。逐句閱讀時再核實。');
    };
  }};
})();
