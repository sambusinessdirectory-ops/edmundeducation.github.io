// The guided reader is a view of the supplied analysis, never another copy of it.
// Each source span has a block index and a field. Concatenating spans in playback
// order must recover each original block exactly (see verify-folio.mjs).
const html = value => String(value ?? '').replace(/[&<>"']/g,
  ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
const mass = text => text.length + (text.match(/[\u3000-\u9fff]/g) || []).length;
const cue = /^(?:先看段落功能|用題目詞定位|細讀答案句|先看題型|答案形式檢查)[。︰：:]?$/;
const translation = /^中文(?:意思|翻譯)/;
// Some source PDFs run the teaching note directly into a translation block.
// Keep that note in the main reading sequence even when translations are off.
const teachingNote = /[。！？][」』”]?\s*(?=(?:只看首尾|題目|答案|因此|所以|判斷|原文(?:說|沒有|提到|指出|是)|這(?:題|句話|一段|段|句)|關鍵|最後一句[：:]|Paragraph\s+[A-Z0-9]))/;
const first = /第一句|首句|段首/;
const last = /最後一句|尾句|段尾/;
const keyword = /定位詞|關鍵詞|題目(?:中|問|字眼|說|[:：])/;
const quoteLabel = /原文|證據|答案句|關鍵句/;
const option = /^([A-H])(?:[.、：:，)）\s]|正確|錯誤|錯。)/;
const operators = /[≠=＝→↔⇒]/g;
const titles = {
  skim: '這一段在說甚麼？', scan: '哪些字可以幫你定位？',
  read: '原文怎樣支持判斷？', options: '逐項核對原文', task: '題目要求你找甚麼？',
  trap: '哪個細節會影響判斷？', 'why-not': '原文有足夠證據嗎？',
  paraphrase: '比較兩種表達的意思', context: '這題要留意甚麼？',
  'answer-form': '核對字數與文法', analysis: '逐步核對答案'
};

// Split at full sentence boundaries only. Keep decimals, English phrases, all
// whitespace and punctuation attached to their source. Never split quotations.
function fragments(text) {
  if (mass(text) <= 320) return [text];
  const pieces = text.match(/[^。！？]+[。！？]*[」』”]?|[。！？]+/g) || [text];
  const parts = [];
  for (const piece of pieces) {
    if (!parts.length || mass(parts.at(-1) + piece) > 258) parts.push(piece);
    else parts[parts.length - 1] += piece;
  }
  if (parts.length > 1 && mass(parts.at(-1)) < 50 && mass(parts.at(-2)) < 270) {
    const tail = parts.pop();
    parts[parts.length - 1] += tail;
  }
  return parts;
}

function units(section) {
  const rows = [];
  const {id, blocks} = section;
  let prefix = [];
  const entry = (i, text, field = 'text') => ({i, text, field});
  const row = (items, role) => {
    const out = {prefix, items, role, zh:[]};
    rows.push(out);
    prefix = [];
    return out;
  };
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.kind === 'label' || (b.kind === 'paragraph' && cue.test(b.text) && i+1 < blocks.length)) {
      prefix.push(entry(i, b.text));
    } else if (b.kind === 'comparison') {
      row([entry(i,b.from,'from'), entry(i,b.to,'to')], 'pair');
    } else if (b.kind === 'quote') {
      const label = prefix.map(x => x.text).join('');
      const items = [entry(i,b.text)];
      // A set of clue phrases belongs on the same line. A paragraph-sized
      // quotation gets its own reading space and paired translation.
      let size = mass(b.text);
      while (blocks[i+1]?.kind === 'quote' && size + mass(blocks[i+1].text) < 170 && items.length < 7) {
        i++;
        size += mass(blocks[i].text);
        items.push(entry(i,blocks[i].text));
      }
      const role = last.test(label) ? 'last' : first.test(label) ? 'first'
        : keyword.test(label) && !quoteLabel.test(label) ? 'clue'
        : items.length > 1 && items.every(x => x.text.length <= 58) ? 'phrases' : 'quote';
      const current = row(items,role);
      if (blocks[i+1]?.kind === 'label' && translation.test(blocks[i+1].text) && blocks[i+2]?.kind === 'paragraph') {
        const text = blocks[i+2].text;
        const marker = teachingNote.exec(text);
        const split = marker ? marker.index + marker[0].length : text.length;
        const [meaning,...tail] = fragments(text.slice(0,split));
        current.zh = [entry(i+1,blocks[i+1].text),entry(i+2,meaning)];
        if (split < text.length) tail.push(...fragments(text.slice(split)));
        for (const part of tail) row([entry(i+2,part)],'note');
        i += 2;
      }
    } else if (b.kind === 'paragraph') {
      let role = 'note';
      if (id === 'options' && option.test(b.text)) role = 'option';
      else if (id === 'paraphrase' && b.text.search(operators) >= 0) role = 'equation';
      else if (/^(?:答案|所以答案|因此答案|正確答案|判斷|結論|字數|文法|詞性|最終答案)/.test(b.text)) role = 'result';
      else if (id === 'trap' || id === 'why-not') role = 'warning';
      for (const part of fragments(b.text)) {
        row([entry(i,part)], role);
        if (role === 'option') role = 'note';
      }
    } else throw new TypeError(`Unrecognised analysis block ${b.kind}`);
  }
  if (prefix.length) row([], 'note');
  for (const line of rows) {
    line.weight = [...line.prefix, ...line.items, ...line.zh].reduce((n,x) => n + mass(x.text),0)
      + (line.prefix.length ? 28 : 0) + (line.zh.length ? 30 : 0) + 30;
  }
  return rows;
}

function layouts(section) {
  const lines = units(section);
  const pages = [];
  for (let i=0; i<lines.length; i++) {
    const line = lines[i], next = lines[i+1];
    let design = 'guide';
    let rows = [line];
    if (line.role === 'first' && next?.role === 'last' && line.weight + next.weight <= 720) {
      design = 'bookends';
      rows.push(next);
    } else if (line.role === 'clue' && ['quote','phrases'].includes(next?.role)
        && line.weight + next.weight <= 635) {
      design = section.id === 'paraphrase' ? 'parallel' : 'locator';
      rows.push(next);
    } else if (['first','last','quote','phrases','clue'].includes(line.role)) {
      design = 'citation';
      if (line.role === 'quote' && next?.role === 'note' && !line.zh.length
          && line.weight + next.weight <= 380) rows.push(next);
    } else {
      const options = line.role === 'option';
      const match = ['pair','equation'].includes(line.role);
      design = options ? 'choices' : match ? 'parallel'
        : line.role === 'warning' ? 'caution'
        : line.role === 'result' || section.id === 'answer-form' ? 'result' : 'guide';
      let weight = line.weight;
      const maxWeight = options ? 520 : match ? 425 : 338;
      const limit = options ? 4 : 3;
      for (const part of lines.slice(i+1,i+limit)) {
        if ((options || match) ? part.role !== line.role : !['note','result','warning'].includes(part.role)) break;
        if (weight + part.weight > maxWeight) break;
        rows.push(part);
        weight += part.weight;
      }
    }
    i += rows.length - 1;
    const weight = rows.reduce((n, x) => n+x.weight, 0);
    pages.push({rows, design, density:weight > 425 ? 'high' : weight > 230 || rows.length >= 3 ? 'medium' : 'low'});
  }
  return pages;
}

function title(id, {design, rows}) {
  const role = rows[0].role;
  const text = rows.flatMap(r => r.items.map(item => item.text)).join(' ');
  if (design === 'bookends') return '從首尾兩句找出段落重點';
  if (role === 'first') return '段首引入了甚麼？';
  if (role === 'last') return '段尾補充了甚麼？';
  if (design === 'locator') return '從題目用詞找到原文位置';
  if (design === 'parallel') return /≠|相反|反義|反向/.test(text) ? '哪個字改變了原意？' : '對照題目與原文的用詞';
  if (role === 'clue') return '先圈出題目的定位詞';
  if (role === 'result') return /字數|文法|詞性/.test(text) ? titles['answer-form'] : '答案符合哪些條件？';
  if (id === 'skim' && role === 'note' && /首尾|主旨|段落功能/.test(text)) return '這段在全文有甚麼作用？';
  if (id === 'task' && /空格|填入/.test(text)) return '從空格前後判斷要填甚麼';
  if (id === 'read' && role === 'quote') return '細讀原文的關鍵句';
  if (id === 'read' && /NOT GIVEN|沒有提及|沒有交代/.test(text)) return '原文交代了哪些資料？';
  if (id === 'trap' && /因果|原因/.test(text)) return '原文有說明因果關係嗎？';
  if (id === 'trap' && /範圍|所有|部分/.test(text)) return '兩者涵蓋的範圍一樣嗎？';
  return titles[id] || titles.analysis;
}

export function folioSteps(group) {
  return group.sections.flatMap((section, sectionIndex) => {
    const pages = layouts(section);
    return pages.map((page, index) => ({
      mode:'folio', section:section.title, sectionId:section.id, sectionIndex,
      unit:index+1, count:pages.length, title:title(section.id,page), ...page
    }));
  });
}

const paths = {
  skim: ['M3 5H21M3 10H15M3 15H18M3 20H21','M3 5H21M3 20H21'],
  first: ['M3 5H21M3 10H15M3 15H18M3 20H21','M3 5H21'],
  last: ['M3 5H21M3 10H15M3 15H18M3 20H21','M3 20H21'],
  scan: ['M3 7V3H7 M17 3H21V7 M21 17V21H17 M7 21H3V17','M2 12H22'],
  read: ['M12 6V21 M3 4Q7 3 12 6Q17 3 21 4V19Q17 18 12 21Q7 18 3 19Z','M6 9L9 10M15 10L18 9M15 14L18 13'],
  task: ['M4 5H12 M4 12H12 M4 19H10','M15 11L17 13L22 7'],
  paraphrase:['M3 7H21L17 3','M21 17H3L7 21'],
  trap: ['M3 8V4H21V8M3 16V20H21V16','M12 8V12 M12 15.8V16'],
  options:['M3 5H11M3 12H11M3 19H11','M16 11L18 13L22 8'],
  open:['M17 13V19H4V6H10','M10 13L20 3M13 3H20V10']
};
function glyph(id) {
  const [shape,focus] = paths[id] || paths[id === 'why-not' ? 'trap' : 'read'];
  return `<svg class="if-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shape}"/><path class="if-draw" d="${focus}" pathLength="1"/></svg>`;
}

const linkArrow = `<svg class="if-arrow" viewBox="0 0 66 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path class="if-draw" d="M2 10C22 10 31 10 63 10 M55 2L63 10L55 18" pathLength="1"/></svg>`;

// Source fields always contain text and inline annotations only. This also lets
// the offline verifier reconstruct the exact input without scraping UI strings.
const source = (item, value = html(item.text), cls = '') =>
  `<span class="if-text ${cls}" data-folio-source="${item.i}:${item.field}">${value}</span>`;
const clean = text => text.trim().replace(/^[“"‘「]|[”"’」]$/g,'').trim();

function reference({article,pins=[]}, text) {
  const term = clean(text);
  if (!article?.paragraphs || term.length < 7) return;
  const hits = [];
  for (const [idx, para] of article.paragraphs.entries()) {
    if (para.text?.includes(term)) hits.push(idx+1);
  }
  const matches = hits.length === 1 ? hits : hits.filter(p => pins.some(pin => pin.p === p));
  if (matches.length === 1) return {p:matches[0],term};
  // A quote may contain an ellipsis. Only link the part of it attested both
  // in this exact quotation and in the indicated original paragraph.
  let best;
  for (const {p,terms=[]} of pins) for (const phrase of terms) {
    if (phrase.length >= 16 && phrase.length > (best?.term.length || 0)
        && term.includes(phrase) && article.paragraphs[p-1]?.text?.includes(phrase)) best = {p,term:phrase};
  }
  return best;
}

function cite({article}, {p,term}) {
  const label = article.paragraphs[p-1].label || String(p);
  return `<button type="button" class="if-cite" data-passage="${p}" data-terms="${html(term)}" aria-label="查看原文第 ${html(label)} 段">原文 · ${html(label)}${glyph('open')}</button>`;
}

const wordPattern = /[a-z0-9]+(?:['’-][a-z0-9]+)*/gi;
const stopWords = new Set('about after again also among another away back because been before being between both called certain could does during early each even every first found from give given good have having into just last made make many more most much other others over people same should some such take than that their them then there these they this those through time using very were what when where whether which while whom with would years'.split(' '));
const words = str => [...str.matchAll(wordPattern)];
function sharedWords(ctx, rows) {
  const clues = rows.filter(r => r.role === 'clue').flatMap(r => r.items.map(item => item.text));
  const prompt = clues.length ? clues.join(' ') : String(ctx.group?.prompt || ctx.q?.prompt || '');
  const found = new Set();
  const evidence = new Set(rows.filter(r=>r.role!=='clue').flatMap(r=>r.items.flatMap(item =>
    words(item.text).map(([word])=>word.toLowerCase()))));
  for (const [word] of words(prompt)) {
    const key = word.toLowerCase();
    if ((key.length > 3 || /^[A-Z0-9]{2,}$/.test(word)) && !stopWords.has(key) && evidence.has(key)) found.add(key);
  }
  return found;
}

function quoteInk(text, anchors) {
  let pos = 0, out = '', length = 0;
  for (const match of words(text)) {
    if (!anchors.has(match[0].toLowerCase())) continue;
    out += html(text.slice(pos, match.index)) + `<mark class="if-ink">${html(match[0])}</mark>`;
    pos = match.index + match[0].length;
    if (++length >= 4) break;
  }
  return out + html(text.slice(pos));
}

const emphasis = /“[^”]{1,125}”|「[^」]{1,68}」|\b(?:NOT GIVEN|FALSE|TRUE|YES|NO)\b|(?:但是|然而|相反|可是|所以|因此|換言之|關鍵在於|真正控制答案的是|真正關鍵是)|\b(?:ONE WORD ONLY|NO MORE THAN [A-Z]+ WORDS?)\b/gi;
function ink(text) {
  const selected = [...text.matchAll(emphasis)].filter(m => /[“「\u3000-\u9fff]/.test(m[0]) || m[0] === m[0].toUpperCase());
  let pos = 0, result = '';
  for (const m of selected.slice(0,3)) {
    const style = m[0].length > 48 ? 'if-phrase' : 'if-ink';
    result += html(text.slice(pos,m.index)) + `<mark class="${style}">${html(m[0])}</mark>`;
    pos = m.index + m[0].length;
  }
  return result + html(text.slice(pos));
}

function prose(text) {
  const chunks = text.match(/[^。！？]+[。！？]*[」』”]?|[。！？]+/g) || [text];
  return chunks.map(chunk => `<em class="if-clause">${ink(chunk)}</em>`).join('');
}

function equation(item) {
  const {text} = item;
  const matches = [...text.matchAll(operators)];
  const [op] = matches;
  // Only break a genuine single pair into columns. Several expressions often
  // share one line in the original, without delimiters between the pairs.
  if (matches.length === 1 && op.index > 0 && op.index < text.length - 1
      && !/[。；！？]/.test(text) && mass(text) < 152) {
    return source(item, `<i class="if-a">${html(text.slice(0,op.index))}</i><b class="if-op">${html(op[0])}</b><i class="if-b">${html(text.slice(op.index+op[0].length))}</i>`, 'if-grid-pair');
  }
  const segments = text.split(/([≠=＝→↔⇒])/g);
  return source(item,segments.map((seg,i) => i%2 ? `<b class="if-op">${html(seg)}</b>`
    : `<i class="if-eq-part">${ink(seg)}</i>`).join(''), 'if-eq');
}

function choice(item) {
  const text = item.text;
  // Style only verdicts stated by the author, including partially correct items.
  const token = text.match(/^([A-H])(?:[.、：:，)）\s]*)(正確|錯誤|錯|有部分支援|部分正確|不正確)?/);
  const verdict = token?.[2];
  const tone = verdict === '正確' ? 'accept'
    : ['錯誤','錯','不正確'].includes(verdict) ? 'reject' : 'check';
  return source(item, `<b class="if-key">${html(text[0])}</b><i class="if-test">${prose(text.slice(1))}</i>`,`if-option if-${tone}`);
}

function renderRow(ctx, line, anchors) {
  const {role,prefix,items,zh} = line;
  const isQuote = ['quote','clue','phrases','first','last'].includes(role);
  const pin = isQuote && role !== 'clue'
    ? items.map(item => reference(ctx,item.text)).find(Boolean) : undefined;
  const label = prefix.map(item => source(item)).join('');
  const flag = ['first','last'].includes(role) ? glyph(role) : '';
  const header = label || pin ? `<div class="if-label">${flag}${label}${pin ? cite(ctx,pin) : ''}</div>` : '';
  let body;
  if (isQuote) {
    const chips = (role === 'clue' || role === 'phrases') && items.every(item => item.text.length <= 68);
    body = `<div class="if-quotes${chips ? ' if-chips' : ''}">${items.map(item =>
      source(item,quoteInk(item.text,anchors),'if-fragment')).join('')}</div>`;
  } else if (role === 'pair') {
    body = `<div class="if-grid-pair">${source(items[0],html(items[0].text),'if-a')}${linkArrow}${source(items[1],html(items[1].text),'if-b')}</div>`;
  } else if (role === 'option') body = choice(items[0]);
  else if (role === 'equation') body = equation(items[0]);
  else body = items.map(item => source(item,prose(item.text),'if-prose')).join('');
  const translated = zh.length ? `<div class="zh if-translation" lang="zh-Hant">${zh.map(item => source(item)).join('')}</div>` : '';
  const weight = line.weight >= 520 ? 'long' : line.weight > 305 ? 'regular' : 'short';
  return `<div class="if-row if-${role}" data-size="${weight}">${header}${body}${translated}</div>`;
}

export function folioContent(ctx,s) {
  const anchors = sharedWords(ctx,s.rows);
  const chain = s.rows.length > 1 && ['locator','parallel'].includes(s.design) && s.rows[0].role === 'clue';
  const badge = s.count > 1 ? `<span class="if-counter">${s.unit} / ${s.count}</span>` : '';
  const [head,...rest] = s.rows;
  const lead = head.prefix[0];
  const showLead = lead && cue.test(lead.text);
  const rows = showLead ? [{...head,prefix:head.prefix.slice(1)},...rest] : s.rows;
  return `<section class="ifolio" data-design="${s.design}" data-density="${s.density}" data-kind="${html(s.sectionId)}" aria-label="${html(s.section)}">
    <div class="if-section">${glyph(s.sectionId)}<strong>${html(s.section)}</strong>${showLead ? source(lead) : ''}${badge}</div>
    <div class="if-sheet${chain ? ' if-chain' : ''}">${rows.map(row => renderRow(ctx,row,anchors)).join(chain ? linkArrow : '')}</div>
  </section>`;
}

// No timeouts, clones or measurements. Each cue belongs to the player's shared
// timeline. Cancelling it, or using reduced motion, leaves complete readable text.
export function folioMotion(target, add, wait = 0) {
  const sheet = target.querySelector('.ifolio');
  if (!sheet) return;
  const {design} = sheet.dataset;
  const rise = [{opacity:0, transform:'translateY(8px)'},{opacity:1,transform:'none'}];
  const fade = [{opacity:0},{opacity:1}];
  const stroke = [{strokeDashoffset:1},{strokeDashoffset:0}];
  const stripe = [{backgroundSize:'0% 43%'},{backgroundSize:'100% 43%'}];
  const all = (el, sel) => [...el.querySelectorAll(sel)];
  const draw = (el,start) => {
    for (const path of all(el,'.if-draw')) add(path,stroke,start,385);
  };
  const label = sheet.querySelector('.if-section');
  add(label,rise,wait,300);
  draw(label,wait+100);
  const chain = sheet.querySelector('.if-chain > .if-arrow');
  if (chain) draw(chain,wait+550);
  const delay = chain ? 645 : design === 'bookends' ? 495 : design === 'choices' ? 330 : 365;
  const rows = all(sheet,'.if-row');
  rows.forEach((line, i) => {
    const t = wait + 140 + delay*i;
    const head = line.querySelector('.if-label');
    if (head) {
      add(head,rise,t,300);
      draw(head,t+140);
    }
    let at = t + (head ? 120 : 0);
    if (design === 'bookends' || design === 'choices') {
      add(line,[{opacity:0, transform:`translateX(${i && design === 'bookends' ? -10 : 10}px)`},
        {opacity:1,transform:'none'}],t,360);
    } else add(line,fade,t,300);
    if (line.querySelector('.if-grid-pair')) {
      add(line.querySelector('.if-a'),rise,at,330);
      draw(line,at+210);
      const symbol = line.querySelector('.if-op');
      if (symbol) add(symbol,[{opacity:0,transform:'scale(.58)'},{opacity:1,transform:'none'}],at+170,280);
      add(line.querySelector('.if-b'),rise,at+410,380);
      return;
    }
    const key = line.querySelector('.if-key');
    if (key) {
      add(key,[{opacity:0,transform:'scale(.75)'},{opacity:1,transform:'none'}],at,320);
      // Keep the verdict neutral until the row has appeared.
      add(key,[{color:'#244e45',backgroundColor:'#e8f1ec',borderColor:'#c5d9d0'},{}],at+350,325);
    }
    for (const [j,el] of all(line,'.if-fragment').entries()) {
      const chip = el.parentElement.classList.contains('if-chips');
      add(el,chip ? [{opacity:0,transform:'translateY(4px) scale(.965)'},{opacity:1,transform:'none'}] : rise,at+j*90,345);
    }
    const zh = line.querySelector('.if-translation');
    if (zh) add(zh,rise,at+420,365);
    // Whole clauses stay in flow across line breaks. Each piece of evidence is
    // inked before the next inference appears, in the author's original order.
    const parts = all(line,'.if-clause,.if-eq-part,.if-eq .if-op');
    const interval = Math.min(rows.length > 1 ? 145 : 285, 1280 / (parts.length || 1));
    if (parts.length) parts.forEach((part,j) => {
      add(part,fade,at+interval*j,300);
      all(part,'.if-ink').forEach((el,k) => add(el,stripe,at+interval*j+170+k*100,380));
    });
    else all(line,'.if-ink').forEach((el,k) => add(el,stripe,at+215+Math.min(5,k)*95,390));
  });
}
