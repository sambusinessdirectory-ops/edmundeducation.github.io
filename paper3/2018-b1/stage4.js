/* 2018 B1 · Close reading. Source units and hearing/review events stay distinct.
 * A step's phase controls routing only. Its own primary type determines its task. */
(() => {
  'use strict';
  const B = window.B1;
  const {pages, reviews, revisions, detours, facts} = B.reading;
  const steps = [], units = [], nodes = new Map(), references = new Map();
  const root = p => document.querySelector('#page-' + p + ' .recreated-page');
  const source = id => nodes.get(id);
  const labels = {5:'討論區', 6:'問卷', 7:'Skype', 8:'電郵', 9:'群組訊息'};
  const details = ['','申請表資料','邀請信資料','報告資料','補充資料','提示或核對','不採用'];
  const prefix = '2018-b1-reading-';
  const add = (kind, key, title, props) => {
    const step = {kind, id: prefix + key, title, bank: [], ...props};
    steps.push(step);
    return step;
  };
  const target = id => () => source(id);
  const entries = id => facts[id] ? [facts[id]] : [];
  const label = n => '第 ' + n + ' 頁';
  const pageOf = id => B.records[id].page;

  function read(page, phase) {
    for (const data of pages[page]) {
      const {record, key, type, title, records} = data;
      const ending = page === 9 && ['end','credits','folio'].includes(data.scope);
      const step = add('read', labelsKey(page) + '-' + key, labels[page] + ' · ' + title, {
        ...data, phase: ending ? 'final' : phase, task: ['','A','B','C'][type] || '',
        target: target(key), bank: entries(record), index: steps.length,
        help: data.editorial || B.records[record].analysis[2]
      });
      units.push(step);
      for (const id of [key, ...records]) references.set(id, step);
      if (revisions[record]) {
        const revision = revisions[record];
        add('revision', 'forum-check-' + record, revision.title,
          {phase, origin:record, target:target(record), ...revision, help:revision.text});
      }
      if (detours[record]) {
        const [destination, title, visit, back] = detours[record];
        const route = {phase, origin:record, destination, visit, back, help:back};
        if (!references.has(destination) || references.get(destination).index >= step.index)
          throw new Error('2018 B1 往前跳讀 ' + destination);
        add('visit','compare-' + record + '-' + destination, '回看 · ' + title,
          {...route, target:target(destination)});
        add('return','return-' + record + '-' + destination, '回到原句 · ' + title,
          {...route, target:target(record)});
      }
    }
  }
  function labelsKey(page) {
    return {5:'forum',6:'questionnaire',7:'skype',8:'email',9:'whatsapp'}[page];
  }
  function podcast(phase) {
    for (const [key, field, title, numbers, text, fact] of reviews[phase]) {
      const transcript = numbers.map(n => 'audio-' + String(n).padStart(3,'0'));
      add('podcast','notes-' + phase.toLowerCase() + '-' + key, '聆聽筆記 · ' + title,
        {phase, task:phase, field, key, transcript, text, help:text, bank:entries(fact),
          target: () => B.stages[3].note(key)});
    }
  }
  add('intro','orientation','先分清證據與線索', {
    target:target('p7-001'), help:'由 Angel 點名的 Skype 開始。先認清發言人，再把出席、天數、示範逐項配回申請表。'
  });
  read(7,'A');
  read(8,'A');
  podcast('A');
  read(5,'B');
  podcast('B');
  read(6,'C');
  read(9,'C');
  add('audit','evidence-check','按題目核對三份證據', {target:target('p9-042'), help:'第 5 題分清三種人數，第 6 題分清新舊作，第 7 題分清結果與進度。'});
  add('finish','complete','完成逐句取證', {target:target('p9-042'), help:'要核對資料時可按證據庫內的來源，或跳回指定的閱讀步驟。'});

  const select = {
    'post':'.forum-post', 'turn':'.skype-row', 'chart':'.survey-item', 'mail':'.email-window',
    'bubble':'.chat-bubble', 'day':'.chat-date', heading:'h2', contact:'.b1s4-contact',
    skypeMenu:'.skype-header', filters:'.skype-filters', date:'.skype-date', next:'.b1s4-next',
    mailTools:'.b1s4-tools', browser:'.forum-browser', location:'.browser-strip', topic:'h3',
    actions:'.forum-actions', pages:'.forum-footer', end:'.end-note', credits:'.b1s4-credits',
    folio:'.b1s4-folio'
  };
  function scope({page,scope}) {
    const [name,n] = scope.split('-');
    return root(page).querySelectorAll(select[name])[Number(n || 0)];
  }
  function make(tag, css, text) {
    const el = document.createElement(tag);
    el.className = css;
    if (text) el.textContent = text;
    return el;
  }
  const pies = [];
  function preparePages() {
    const forum = root(5), skype = root(7), mail = root(8), group = root(9);
    const extra = (css, value, tag='div') => make(tag, 'b1s4-added b1s4-' + css, value);
    skype.querySelector('.skype-header').before(extra('contact','Angel Fu'));
    const lucky = skype.querySelectorAll('.skype-row p[lang="en"]')[19].firstChild;
    lucky.splitText(lucky.data.indexOf('!') + 1).before(extra('face','☺','span'));
    group.querySelectorAll('.chat-bubble p[lang="en"]')[2].append(extra('face','☹','span'));
    forum.querySelector('.browser-strip').append(extra('go','Go','span'));
    const originalActions = forum.querySelector('.forum-footer span');
    originalActions.classList.add('b1s4-plain');
    originalActions.after(extra('controls','ADD REPLY　│　NEW TOPIC','span'));
    const tools = extra('tools');
    for (const item of pages[8].filter(u => u.scope === 'mailTools')) {
      tools.append(make('span','',item.quote));
    }
    mail.querySelector('.email-window').prepend(tools);
    const boxes = mail.querySelectorAll('.email-window');
    for (const box of [boxes[0],boxes[1]]) box.after(extra('divider'));
    group.querySelector('.end-note').after(extra('credits', pages[9].find(u => u.scope === 'credits').quote, 'p'));
    for (const p of [5,6,7,8,9]) {
      const footer = extra('foot');
      footer.append(make('span','b1s4-folio',pages[p].find(u => u.scope === 'folio').quote));
      if (p === 5 || p === 7) footer.append(make('span','b1s4-next','Go on to the next page'));
      root(p).append(footer);
    }
    // The native list sorts by response size. Restore the printed clockwise
    // order and labels with a separate, curation-only key and matching sectors.
    root(6).querySelectorAll('.survey-item').forEach((chart,i) => {
      const oldKey = chart.querySelector('.chart-key');
      oldKey.classList.add('b1s4-plain');
      const key = extra('legend', '', 'ul');
      key.classList.add('chart-key');
      oldKey.after(key);
      const pie = chart.querySelector('.pie');
      const sectors = [];
      let start = 0;
      for (const unit of pages[6].filter(u => u.scope === 'chart-' + i && u.quote.endsWith('%'))) {
        const node = make('li', '', unit.quote);
        const size = Number(unit.quote.match(/(\d+)%$/)[1]);
        const color = ['#808689','#e1e3e4','#b8bdc1'][sectors.length];
        key.append(node);
        node.style.setProperty('--b1s4-key', color);
        sectors.push({unit, color, start, end:start + size});
        start += size;
      }
      pies.push({pie,sectors});
    });
  }

  function wrapText(text, quote, css) {
    const offset = text.data.indexOf(quote);
    if (offset < 0) return null;
    const part = text.splitText(offset);
    part.splitText(quote.length);
    const span = make('span',css);
    part.before(span);
    span.append(part);
    return span;
  }
  function mark(unit) {
    const host = scope(unit);
    const css = 'b1s4-mark';
    // Email fields have a bold label and a plain value. Preserve their parent
    // layout and the <em> tags in the original document headings.
    const whole = unit.scope === 'heading' ? host :
      [...host.querySelectorAll('.email-headers > div')].find(el => el.textContent === unit.quote);
    if (whole && whole.textContent === unit.quote) {
      const el = make('span',css);
      el.append(...whole.childNodes);
      whole.append(el);
      return el;
    }
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('.b1s4-plain,.b1s4-mark,.translation')) continue;
      const el = wrapText(node, unit.quote, css);
      if (!el) continue;
      if (unit.type !== 6 && unit.records.length > 1) {
        for (const id of unit.records) {
          const r = B.records[id];
          if (r.type !== 6) continue;
          const leaf = [...el.childNodes].find(n => n.nodeType === 3 && n.data.includes(r.excerpt));
          if (leaf) wrapText(leaf,r.excerpt,'b1s4-excluded');
        }
      }
      return el;
    }
    throw new Error('2018 B1 未能定位原句 ' + unit.key + ' ' + unit.quote);
  }
  // Visual observations have exact regions, never a fabricated quotation.
  // Related elements allow a layout relationship to be seen in context.
  const visuals = new Map();
  function visual(unit) {
    const page = root(unit.page);
    const all = selector => [...page.querySelectorAll(selector)];
    const first = selector => page.querySelector(selector);
    const anchor = (el, related=[], part='') => {
      el.classList.add('b1s4-anchor');
      const box = make('span','b1s4-region ' + part);
      box.setAttribute('role','img');
      box.setAttribute('aria-label',B.records[unit.record].zh);
      el.append(box);
      visuals.set(unit.key, related);
      return box;
    };
    switch (unit.key) {
      case 'p7-011': return anchor(first('.skype-row'),all('.skype-row > strong'));
      case 'p7-075':
      case 'p9-027': {
        const face = first('.b1s4-face');
        face.setAttribute('role','img');
        face.setAttribute('aria-label',B.records[unit.record].zh);
        return face;
      }
      case 'p8-002': return anchor(first('.b1s4-divider'),all('.b1s4-divider,.email-headers > div:nth-child(2)'));
      case 'p5-005': return anchor(first('.forum-post'),all('.forum-post header'));
      case 'p5-051': return anchor(first('.boardgame-art'),[source('p5-050')]);
      case 'p5-052': return anchor(first('.boardgame-art'),[],'b1s4-art-left');
      case 'p5-053': return anchor(first('.boardgame-art'),[],'b1s4-art-right');
      case 'p5-054': case 'p5-055': case 'p5-056': return anchor(first('.boardgame-art'));
      case 'p6-002': return anchor(first('.survey-item'),all('.pie,.survey-item h3'));
      case 'p6-003': return anchor(first('.b1s4-legend'),all('.b1s4-legend'));
      case 'p6-004': return anchor(first('.survey-item h3'),all('.survey-item h3'));
      case 'p6-009': return anchor(first('.survey-item'),[first('.survey-comment')]);
      case 'p6-030': return anchor(all('.pie')[3],all('.pie'));
      case 'p6-031': return anchor(all('.survey-comment')[2],all('.survey-comment'));
      case 'p9-003': return anchor(first('.chat-bubble'),all('.chat-bubble strong,.chat-bubble time'));
      case 'p9-040': return anchor(all('.chat-bubble')[4],[first('.chat-shell')]);
      case 'p9-041': return anchor(all('.chat-bubble')[4],all('.chat-bubble'));
      default: throw new Error('2018 B1 缺少圖像定位 ' + unit.key);
    }
  }

  let stamp;
  function init() {
    preparePages();
    for (const unit of units) {
      const el = unit.observation ? visual(unit) : mark(unit);
      el.dataset.b1s4 = unit.key;
      el.dataset.b1s4Type = String(unit.type);
      for (const ref of [unit.key, ...unit.records]) nodes.set(ref,el);
    }
    stamp = make('span','b1s4-check');
    root(5).querySelector('h2').append(stamp);
  }
  let previous = -1;
  let related = [];
  function project(index) {
    const active = steps[index];
    const current = active?.kind === 'read' ? active.key :
      active?.kind === 'visit' ? active.destination : active?.origin;
    for (const item of related) item.classList.remove('b1s4-related');
    related = visuals.get(current) || [];
    for (const item of related) item.classList.add('b1s4-related');
    for (const unit of units) {
      const node = source(unit.key);
      const reached = unit.index <= index;
      if (reached !== (unit.index <= previous)) node.classList.toggle('b1s4-read', reached);
      node.classList.toggle('b1s4-now', unit.key === current);
    }
    for (const id of ['p7-044','p7-046']) {
      const node = source(id);
      const superseded = index >= references.get('p7-053').index;
      node.classList.toggle('b1s4-old', superseded);
      if (superseded) node.title = 'Angel 查證後已更正為三天';
      else node.removeAttribute('title');
    }
    for (const {pie,sectors} of pies) {
      const largest = sectors.reduce((a,b) => a.end - a.start > b.end - b.start ? a : b);
      const gradient = sectors.map(({unit,color,start,end}) => {
        const match = current === unit.key || (current === 'p6-030' && unit === largest.unit);
        return (match ? '#b63254' : color) + ' ' + start + '% ' + end + '%';
      });
      pie.style.setProperty('--b1s4-pie','conic-gradient(' + gradient.join(',') + ')');
    }
    const revision = steps.slice(0, index + 1).filter(s => s.kind === 'revision').pop();
    stamp.hidden = !revision;
    stamp.textContent = revision ? '另可核對 ' + revision.to.slice(1).split('').join('、') : '';
    previous = index;
  }

  function routeLabel(step) {
    return step.phase === 'final' ? '末頁核對' : 'Task ' + step.phase + ' 閱讀線';
  }
  function outcome(step) {
    const item = step.bank[0];
    if (item) return '<p class="b1s4-result">' + B.badge(item.task) +
      '<b> 下一步收錄</b><br>' + B.esc(item.text) + '</p>';
    let reason;
    if (step.kind === 'podcast') reason = '只核對已收錄的資料，毋須再記一次。';
    else if (step.type === 6) reason = '這項不用寫進答案。';
    else if (step.type === 5) reason = '用作辨認來源或判斷證據。';
    else if (step.type === 4) reason = '只作背景或核對。';
    else reason = '要與相關證據合讀，或已經記下結論。';
    return '<p class="b1s4-result"><b>不另收錄</b>　' + reason + '</p>';
  }
  const quote = text => '<blockquote lang="en" class="b1s4-original">' + B.esc(text) + '</blockquote>';
  function readBody(step) {
    const grouped = step.records.length > 1;
    const record = step.record;
    const header = '<small>' + routeLabel(step) + ' · 資料簿' + label(step.page) + '</small>' +
      '<h2>' + B.esc(step.title) + '</h2>' +
      '<p class="b1s4-primary">' + (step.task ? '本句對應 ' + B.badge(step.task) : '') +
      ' 主類型 ' + step.type + ' · ' + details[step.type] + '</p>';
    if (step.editorial) return header + quote(step.quote) +
      '<p><b>編輯補充</b>　' + B.esc(step.editorial) + '</p>' + outcome(step);
    const cue = {
      'p7-044':'先留意 I think。這是 Angel 未查證的估計。',
      'p7-046':'both 沿用剛才估計的天數。暫不填表。',
      'p7-053':'Angel 查證後由兩天改為三天。回看上面兩句，原來的日數已劃去。',
      'p7-054':'all 3 才能證明公司參加全部三天。',
      'p8-002':'最早一封在最下方。先讀 Angel 的問題，再往上看 Mabel 和 Tommy 的答覆。',
      'p9-010':'一句話列出三組分工。只知道誰負責，還未知道誰做完。',
      'p9-042':'資料到這裏為止。沒有交圖後的新訊息，也沒有第二次測試的結果。'
    }[record];
    return header + (grouped ? quote(step.quote) : '') +
      (cue ? '<p class="b1-hint">' + cue + '</p>' : '') + outcome(step) +
      (grouped ? '<h3>逐段看這一句</h3>' : '') +
      step.records.map(id => B.analysis(id)).join('');
  }
  // A comparison should preserve the exact line the reader left on screen.
  // Save only adjacent navigation, never a scroll offset from another slot.
  let comparison;
  function render(step,index,reason) {
    if (reason !== 'next' && reason !== 'prev') comparison = null;
    else if (step.kind === 'visit' && Math.abs(index - previous) === 1) {
      comparison = {id:step.origin, top:source(step.origin).getBoundingClientRect().top,
        width:innerWidth, height:innerHeight};
    }
    project(index);
    const head = '<h2>' + B.esc(step.title) + '</h2>';
    switch (step.kind) {
      case 'read': return readBody(step);
      case 'intro':
        return head + '<p>先跟 Angel 指定的來源閱讀。看到一句話，先問「誰說的？是決定、猜測，還是只在提問？」</p>' +
          '<ol><li>申請表先讀 Skype 和電郵，再核對訪問筆記。</li><li>邀請信先讀論壇，再把訪問中的玩法配回去。</li><li>報告先讀問卷，再跟群組訊息核對進度。</li></ol>' +
          '<p class="b1-hint">按「下一步」才會把已確認的結論放進證據庫。綠色標記提示或背景，紅線劃去不用的資料。回到較早一步，標記也會跟着回復。</p>';
      case 'revision': return head + quote(references.get(step.origin).quote) +
        '<p>' + step.text + '</p><p class="b1-hint">繼續讀 Task B 的論壇。另可核對 ' +
        step.to.slice(1).split('').join('、') + '，不會重複入庫。</p>';
      case 'visit':
      case 'return': {
        const visit = step.kind === 'visit';
        const from = pageOf(visit ? step.origin : step.destination);
        const to = pageOf(visit ? step.destination : step.origin);
        const ref = references.get(visit ? step.destination : step.origin);
        return '<small>' + routeLabel(step) + ' · ' + label(from) + ' → ' + label(to) + '</small>' +
          head + quote(ref.quote) + '<p>' + (visit ? step.visit : step.back) + '</p>' +
          '<p class="b1-hint">' + (visit ? '下一步回到剛才的原句。' : '已回到原句，繼續閱讀。') +
          '核對時不會重複收錄。</p>';
      }
      case 'podcast': {
        const link = step.task === 'A' ? '已讀 Skype 及三封電郵。現在核對申請表最後兩欄。' :
          '已讀論壇。現在核對給 Paul 的邀請信。';
        return '<small>' + routeLabel(step) + ' · 第 3 頁聆聽筆記</small>' + head +
          '<p>' + link + '</p>' + step.transcript.map(id => quote(B.records[id].quote)).join('') +
          '<p>' + step.text + '</p>' + outcome(step) +
          '<details><summary>重溫訪問原文分析</summary>' + step.transcript.map(id => B.analysis(id)).join('') + '</details>';
      }
      case 'audit':
        return head + '<p>按證據庫中的任何一項查看原文。試着回答這三個問題。</p>' +
          [['A','出席者、示範玩家和公司成員各有多少人？','四人出席，每次示範要四名玩家，公司現有五名成員。'],
           ['B','Paul 去年評論了哪一款？這次要邀請他評論哪一款？','去年是 Death Kick，這次是 Escape to Hong Kong Island。'],
           ['C','哪些改動已完成？哪些仍未完成？','Tommy 已改地圖文字。Mabel 還沒補例子，Alex 仍等 Ryan 交圖。']]
            .map(([t,q,a]) => '<details class="b1s4-answer"><summary>' + B.badge(t) + ' ' + q + '</summary><p>' + a + '</p></details>').join('');
      case 'finish':
        return head + '<p>已到資料簿末頁。寫作時可按證據庫中的項目回看出處。</p>' +
          [...'ABC'].map(t => '<p>' + B.badge(t) + '　' +
            Object.values(facts).filter(f => f.task === t).length + ' 項已確認資料</p>').join('') +
          '<p class="b1-hint">要繼續時可前往第五階段，或先回看任何一步。</p>';
    }
  }
  function afterRender(step) {
    if (!comparison || step.kind === 'visit') return;
    const {id, top, width, height} = comparison;
    comparison = null;
    if (width !== innerWidth || height !== innerHeight ||
        id !== (step.kind === 'return' ? step.origin : step.record)) return;
    const origin = source(id).getBoundingClientRect();
    const lower = width <= 1000 ? document.querySelector('#b1-dock').getBoundingClientRect().top : height;
    const upper = document.querySelector('#b1-rail').getBoundingClientRect().bottom;
    if (top >= upper + 10 && top + origin.height <= lower - 10)
      window.scrollBy({top:origin.top - top, behavior:'instant'});
  }
  B.stages[4] = {steps, init, source, project, render, afterRender};
})();
