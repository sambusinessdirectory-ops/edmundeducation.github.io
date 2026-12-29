// Optional practice inside the guided reader. No results are saved or submitted.
// Keep the source strings intact. The lab only selects evidence and presents it.
// A full question, original notes and passage remain available on every scene.
import { e, icon } from './view.mjs?v=3';

const compact = value => String(value ?? '').replace(/\s+/g,' ').trim();
const rx = str => str.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const clean = s => compact(s).replace(/^[_\s]+(?=\S)/,'').replace(/^“(.+)”$/,'$1');
const notAStem = s => !s || !/[a-z]/i.test(s) ||
  /請參照|^(?:questions?|Q)\s*\d+(?:\s*[-–—]\s*\d+)?[.：:\s]*$/i.test(s);
const latinWords = text => [...text.matchAll(/[\p{L}\d]+(?:[’'–-][\p{L}\d]+)*/gu)];
const stop = new Set(('a an also and are as at be been being but by can could do did does during each for from given had has have he her his hold how if in into is it its made make many may more most must no not of on one or other our out own people should so some such than that the their them then there these they this those to two us was were what when where whether which who why will with would you your paragraph according following statements statement questions answer passage information reading text').split(' '));

// Find the numbered blank in the original paper before consulting the analysis
// prompt. Some notes quote a *completed* sentence, which would reveal the answer.
function promptFor(ctx, kind, paper) {
  const n = ctx.q.number;
  const raw = clean(ctx.q.prompt).replace(/\s+List of (?:Opinions|Statements|People|Names|Researchers|Dates|Options)\b.*$/i,'');
  const alt = clean(String(ctx.prompt??ctx.group?.prompt??'').match(/^“([^”]+)”(?=[\u3400-\u9fff])/u)?.[1] ?? ctx.prompt ??ctx.group?.prompt);
  if(['facts','views'].includes(kind) && !notAStem(alt) && !/[\u3400-\u9fff]/.test(alt) && alt.length<280)return alt;
  if(kind==='sequence') return compact(paper.match(/Reorder[^.]+\./i)?.[0]);
  if(kind==='heading' && /Paragraph [A-Z]\b/.test(raw))return raw.match(/Paragraph [A-Z]\b/)[0];
  // In the original PDF, some short questions appear *above* a numbered
  // answer line. A practice stem reading forward from the number may show
  // the next question. Prefer the matching analysis when available.
  if(kind==='short'){
    if(alt!==raw && !notAStem(alt) && alt.length<290 && !/[\u3400-\u9fff]/.test(alt))return alt;
    const hit=new RegExp(`^\\s*${n}[.)]?\\s*_{2,}`,'m').exec(paper);
    if(hit){
      const above=compact(paper.slice(0,hit.index).trim().split(/_+|[.!]\s|\n\s*\n/).at(-1));
      if(above.endsWith('?') && above.length<290)return above;
    }
  }
  if (kind==='bundle') {
    if(ctx.q.type==='multiple')return !notAStem(raw)?raw:(!notAStem(alt)?alt:'');
    const list = paper.split(/^\s*A(?:[.)]|\s+[a-zA-Z])/m)[0];
    const target = list.match(/(?:(?:[Aa]ccording to [^?]{0,60},\s*)?(?:[Ww]hich|[Ww]hat|[Hh]ow|[Ww]hy)\b[^?]{5,280}\?)/)?.[0];
    if(target){
      const intro=compact(list.slice(0,list.indexOf(target)).trim().split(/\n\s*\n/).at(-1));
      if(/^The (?:list|writer|author|passage)/i.test(intro)&&intro.length<190)return intro+' '+compact(target);
      return compact(target);
    }
    const stem = list.split(/\n/).map(compact).filter(s => s && !/^(?:questions?|write|choose|NB|look |boxes|on |your |answer sheet)/i.test(s)).slice(-2).join(' ');
    if (!notAStem(stem) && stem.length < 230) return stem;
    if (!notAStem(raw)) return raw;
    if (!notAStem(alt) && alt.endsWith('?')) return alt;
    return '';
  }
  const numbered = new RegExp(`\\b${n}(?!\\d)[.()\\s:–-]*(?:_{2,}|\\.{3,}|…+)`);
  if (numbered.test(alt) && !notAStem(alt) && alt.length<280 && !/[\u3400-\u9fff]/.test(alt)) return alt;
  if(!notAStem(raw)&&raw.length<330 && (numbered.test(raw) || !['summary','extract','bank','note','flow','table'].includes(kind)))return raw;
  const blank = numbered.exec(paper);
  if (blank) {
    const before = paper.slice(0,blank.index).split(/[.!?]\s+|\n[ \t]*\n|↓/).at(-1);
    const after = paper.slice(blank.index + blank[0].length).split(/(?<=[.!?])\s+|\n[ \t]*\n|↓|\n\s*\d+\b/)[0];
    let left = before;
    let right = after;
    if (kind==='table' || kind==='diagram') {
      left = before.split(/\n/).at(-1);
      right = after.split(/\n/)[0];
    }
    const fragment = compact((left.length>125?'… '+left.slice(-120).replace(/^\S+\s*/,''):left)
      +' '+ n +' ____ '+(right.length>110?right.slice(0,108).replace(/\s\S*$/,'')+' …':right));
    if (!notAStem(fragment)) return fragment;
  }
  if(!notAStem(raw) && raw.length<330)return raw;
  if (kind==='diagram' && /^Diagram label/i.test(alt))return alt;
  if (!notAStem(alt) && alt.length<270 && !/[\u3400-\u9fff]/.test(alt) &&
      !/^(?:Answer|Choose |Questions? \d+ [—:.-]|Correct)/i.test(alt) &&
      !['ending','extract','flow','table','summary','diagram','note','bank'].includes(kind)) return alt;
  const split = new RegExp(`^\\s*${n}(?:\\b|[.)_])\\s*[.)_]*\\s*(.+)`,'im').exec(paper);
  return split && !notAStem(split[1]) && !/answer sheet|write|boxes|Questions? \d/i.test(split[1]) ? clean(split[1]) : '';
}

// Work only with complete lists of option labels. A fragment of a matching
// list would accidentally favour the one choice we could reconstruct.
function labelsFor(ctx, ids, paper) {
  const supplied = ctx.q.options ?? [];
  if (supplied.length && supplied.every(x=>x.label)) return supplied.map(x=>x.label);
  if (!ids.length || !paper || ids.some(id=>!/^(?:[A-Z]|[ivx]+)$/.test(id))) return [];
  // A PDF row may be vertically centred on an isolated option marker. Put
  // both printed halves together first or “... medical / A / technology.”
  // would leave A with just the final word of its description.
  const lines = paper.replace(/\r/g,'')
    .replace(/^[ \t]{6,}(\S[^\n]*)\n[ \t]*([A-Z]|[ivx]+)[ \t]*\n(?=[ \t]{6,}\S|[ \t]*\n)/gm,
      (_,first,id)=>ids.includes(id)?id+' '+first+'\n':_)
    .split('\n').map(s=>s.trim()).filter(Boolean);
  const token = new RegExp(`^(${ids.slice().sort((a,b)=>b.length-a.length).join('|')})(?:\\s+|[.):–—-]\\s*|$)(.*)$`);
  const item = new RegExp(`^${ctx.q.number}(?:\\s+|[.)]|$)`);
  const lists = [];
  let near=-1, active=null;
  for(let i=0;i<lines.length;i++){
    if(item.test(lines[i])) near=i;
    const hit=token.exec(lines[i]);
    if(!hit || (hit[1]!==ids[0] && !(ids[0]==='B' && hit[1]==='E')))continue;
    const rows=new Map();
    for(let j=i; j<lines.length && rows.size<ids.length; j++){
      const m=token.exec(lines[j]);
      if(!m || rows.has(m[1]))break;
      let label=m[2];
      while(j+1<lines.length && !token.test(lines[j+1]) &&
        !/^(\d+\b|Questions?\b|Section\b|Example\b|NB\b|Which\b|Write\b|___)/i.test(lines[j+1]) &&
        (!label || !/[.?!]$/.test(label) && (rows.size+1<ids.length || /^[a-z]/.test(lines[j+1])))){
        label+=' '+lines[++j];
      }
      if(!label.trim() || label.length>335)break;
      rows.set(m[1],compact(label));
    }
    if(rows.size===ids.length){
      const list=ids.map(id=>rows.get(id));
      if(near>=0 && !active && i-near<13)active=list;
      lists.push(list);
    }
  }
  if(lists.length===1 && (!ctx.q.group || !/choose the correct letter/i.test(paper) ||
    !/\n\s*\d+[.)]?\s+/.test(paper) || active || ctx.numbers?.length>1)) return lists[0];
  return active ?? [];
}

const format = {
  sequence: ['按原文重排事件', '從例子開始，依照事件的先後順序，選出這一格對應的事件。'],
  facts: ['逐項核對事實', '找出題目聲稱的細節。原文支持、推翻，還是未有交代？'],
  views: ['分清作者的立場', '先找出誰在發表意見，再判斷作者有否表明相同或相反的立場。'],
  heading: ['用一句標題概括全段', '連起段首和段尾，選出能涵蓋整段重點的標題。'],
  locate: ['這項資料出現在哪一段？', '比較各段的線索，點開原文核對整句意思，再選段落。'],
  person: ['配對人物與說法', '先定位說話者或研究者，再核對他提出的說法。'],
  match: ['把線索配回正確項目', '固定題目描述的特徵，逐項檢查原文把它歸在哪一類。'],
  time: ['把事件放回時間線', '先定位事件，再分清原文提到的日期各自對應甚麼。'],
  ending: ['哪個結尾能接上這一句？', '將句首和各個結尾合讀，再用原文核對整句的意思。'],
  wordbox: ['先看句意，再從詞庫選詞', '找出空格需要的詞性，再按原文意思選出詞庫中的詞。'],
  bank: ['從詞庫選出合適的詞', '先看空格前後需要哪類詞，再用原文確認意思。'],
  choice: ['哪一項有原文支持？', '把選項接回題幹，剔除改變了人物、範圍或因果關係的說法。'],
  bundle: ['逐項找出獨立證據', '為每一項各找一句支持，選滿後一起核對。次序不限。'],
  extract: ['從原文摘出答案', '先判斷空格需要哪一類詞，再從原文選出合適的字詞。'],
  summary: ['把原文的詞填回摘要', '比對摘要和原文的同義表達，再看哪個詞能接上空格前後。'],
  short: ['找出問題指定的資料', '先看疑問詞要求哪類資料，再從原文摘出答案。'],
  table: ['沿同一行找出缺項', '打開原題，核對欄名和同一行的項目，再從原文摘錄。'],
  diagram: ['跟着圖示找出名稱', '先看原題中標號指向哪一部分，再按位置和功能核對原文。'],
  flow: ['這一步缺少甚麼？', '順着原題的箭頭，對照前後步驟，再到原文找出缺項。'],
  note: ['補回筆記的關鍵詞', '先看小標題與相鄰項目，再找能補足這一點的字詞。'],
  review: ['對照原題與老師的說明', '這題有資料需要核對。先讀原題，再看老師怎樣處理。'],
};
function typeFor(ctx, ids, paper) {
  const type = compact(ctx.group?.type);
  const lead = compact(paper.slice(0,550));
  const instruction = type+' '+lead;
  if (ctx.review || ctx.q.requiresReview || /no fully supported/i.test(ctx.answer)) return 'review';
  if(/sequence of events/i.test(type))return 'sequence';
  if(ctx.q.type==='text') {
    if(/(?:flow[- ]?chart|process completion)/i.test(instruction))return 'flow';
    if(/diagram|label the|picture/i.test(instruction))return 'diagram';
    if(/table completion|complete the table/i.test(instruction))return 'table';
    if(/notes? completion|complete the notes?/i.test(instruction))return 'note';
    if(/summary completion|complete the summary/i.test(instruction))return 'summary';
    if(/short[- ]answer|answer the (?:following )?questions?/i.test(instruction) || /^(?:what|where|who|how|why|which|when)\b/i.test(ctx.q.prompt))return 'short';
    return 'extract';
  }
  if(ids.includes('TRUE') || ids.includes('YES'))return ids[0]==='YES'?'views':'facts';
  if(ids[0]==='i')return 'heading';
  if(ctx.q.type==='multiple' || (ctx.numbers?.length > 1 && (/multiple[- ]answer|choose (?:TWO|THREE|FOUR|FIVE)|FIVE true statements|in any order|(?:TWO|THREE|FOUR|FIVE) of the following|which (?:TWO|THREE|FOUR|FIVE)\b/i.test(instruction) ||
    /^(?:[A-Z][、,，]\s*)+[A-Z]$/.test(ctx.group?.answer) && !/sequence|order/i.test(type))))return 'bundle';
  if(/complete the (?:summary|notes?|table).*?(?:list of words|from the box)/i.test(lead))return 'bank';
  if(/matching information|which (?:paragraph|section)|(?:paragraph|section)s? (?:contains?|mentions?)/i.test(instruction))return 'locate';
  if(/sentence endings?|correct ending|complete each sentence/i.test(instruction))return 'ending';
  if(/summary completion|complete the (?:summary|notes?)|words? in the box/i.test(instruction))return 'bank';
  if(/matching dates|matching periods|list of dates|match.*date\b/i.test(instruction))return 'time';
  if(/matching (?:people|scientists|researchers)|人物配對|list of (?:people|scientists|researchers)|correct (?:people|person|researcher|scientist|writer)/i.test(instruction))return 'person';
  if(/multiple choice|choose the (?:correct|best) (?:letter|answer)|correct answer/i.test(instruction))return 'choice';
  return 'match';
}

function correctIds(ctx,kind,ids){
  if(kind==='review' || !ids.length)return [];
  const answer=compact(ctx.answer);
  if(kind==='bundle'){
    const count=ctx.numbers?.length || 1;
    const group=compact(count>1?ctx.group?.answer:answer);
    const set=group.replace(/(?:\s+and\s+|\s*和\s*|[、，,])/gi,' ').trim().split(/\s+/);
    if((count===1 || set.length===count) && new Set(set).size===set.length && set.every(id=>ids.includes(id)))return set;
    if(count>1) {
      const keys=ctx.numbers.map(n=>ctx.analysis.answerKey[ctx.article.questions.findIndex(q=>q.number===n)]);
      if(keys.every(x=>ids.includes(x)) && new Set(keys).size===count)return keys;
    }
    return [];
  }
  const match=answer.replace(/^Paragraph [A-Z]\s+/i,'').match(/^(NOT GIVEN|TRUE|FALSE|YES|NO|[ivx]+|[A-Z])\b/i);
  return match ? ids.filter(id=>id.toUpperCase()===match[1].toUpperCase()) : [];
}

// Keep the selected text *verbatim*, including apostrophes, punctuation and
// paragraph boundaries. The same string can then locate the passage on tap.
const segmenter = typeof Intl.Segmenter==='function' ? new Intl.Segmenter('en',{granularity:'sentence'}) : null;
const sentenceCache = new WeakMap();
function sentences(para) {
  if(!sentenceCache.has(para)){
    const list=segmenter ? Array.from(segmenter.segment(para.text),s=>s.segment.trim())
      : para.text.split(/(?<=[.!?])\s+(?=[A-Z])/);
    sentenceCache.set(para,list.filter(Boolean));
  }
  return sentenceCache.get(para);
}
function windowAt(line,at,len,limit=290) {
  if(line.length<=limit)return line;
  let start=Math.max(0,Math.min(at-Math.max(24,Math.floor((limit-len)/2)),line.length-limit));
  let end=Math.min(line.length, Math.max(at+len,start+limit));
  while(start && !/\s/.test(line[start-1]))start--;
  while(end<line.length && !/\s/.test(line[end]))end++;
  return line.slice(start,end).trim();
}
function clip(article,p,full,term,tag=''){
  const para=article.paragraphs[p-1];
  const text=windowAt(full,Math.max(0,full.indexOf(term)),term.length,tag?166:288);
  const at=para.text.indexOf(text);
  return {p,text,term,tag,label:para.label || p,left:full.indexOf(text)>0,
    right:at>=0 && full.indexOf(text)+text.length<full.length};
}
function citations(ctx,kind,stem){
  const {article,pins}=ctx;
  const pin=pins?.[0];
  const p=pin?.p;
  const para=article.paragraphs[p-1];
  if(!para)return [];
  const lines=sentences(para);
  if(!lines.length)return [];
  if(kind==='heading' && lines.length>=2){
    return [[lines[0],'段首'],[lines.at(-1),'段尾']].map(([line,tag])=>{
      const term=pin.terms.find(t=>line.includes(t)) ?? '';
      return clip(article,p,line,term,tag);
    });
  }
  const clues=new Set(latinWords(stem).map(w=>w[0].toLowerCase()).filter(w=>!stop.has(w)));
  let best=null;
  for(const line of lines){
    const overlap=latinWords(line).filter(w=>clues.has(w[0].toLowerCase())).length;
    const terms=pin.terms.filter(t=>line.includes(t)).sort((a,b)=>b.length-a.length);
    const term=terms[0] || '';
    const score=(term?5:0)+Math.min(5,term.length/12)+overlap+terms.length;
    if(!best || score>best.score)best={score,line,term};
  }
  if(!best.term && pin.terms?.length){
    const term=pin.terms.slice().sort((a,b)=>b.length-a.length)[0];
    if(para.text.includes(term))return [clip(article,p,para.text,term)];
  }
  return [clip(article,p,best.line,best.term)];
}

// The extract exercise never fabricates a distractor. Every chip consists of
// consecutive words in the same source paragraph. No grading when the supplied
// answer is ambiguous or has no exact extract.
function extraction(ctx,stem) {
  const {article,pins,answer}=ctx;
  const value=compact(answer);
  if(!value || value.length>90 || /[\/|；;()（）\u3400-\u9fff]/.test(value))return null;
  const needle=new RegExp(`(?<![A-Za-z0-9])${rx(value).replace(/['’]/g,"['’]").replace(/ /g,'\\s+')}(?![A-Za-z0-9])`,'i');
  const clues=new Set(latinWords(stem).map(w=>w[0].toLowerCase()).filter(w=>!stop.has(w)));
  let best=null;
  const ps=[...new Set([...(pins??[]).map(pin=>pin.p),...article.paragraphs.map((_,i)=>i+1)])];
  for(const p of ps){
    const para=article.paragraphs[p-1];
    if(!needle.test(para.text))continue;
    for(const line of sentences(para)){
      const hit=needle.exec(line);
      if(!hit)continue;
      const score=latinWords(line).filter(w=>clues.has(w[0].toLowerCase())).length+
        (pins?.[0]?.p===p?4:0) + (pins?.find(pin=>pin.p===p)?.terms.filter(t=>line.includes(t)).length ?? 0)*2;
      if(!best || score>best.score)best={p,line,term:hit[0],score};
    }
  }
  if(!best)return null;
  const {p,line,term}=best;
  const para=article.paragraphs[p-1].text;
  const cite=clip(article,p,line,term);
  const size=latinWords(term).length;
  if(size<1 || size>7)return null;
  const cleanKey=val=>val.trim().toLowerCase().replace(/\s+/g,' ');
  const strings=new Set([cleanKey(term)]);
  const from=para.indexOf(line)+line.indexOf(term);
  const candidates=[];
  const traps=ctx.numbers.length===1 ? compact(ctx.group.sections.filter(s=>s.id==='trap')
    .flatMap(s=>s.blocks.map(b=>b.text)).join(' ')).toLowerCase() : '';
  const words=latinWords(para);
  for(let i=0;i+size<=words.length;i++){
    const start=words[i].index,last=words[i+size-1];
    const end=last.index+last[0].length;
    if(start<from+term.length && end>from)continue;
    const phrase=para.slice(start,end);
    const key=cleanKey(phrase);
    if(strings.has(key) || /[^\p{L}\d’'\s–-]/u.test(phrase) || !key || key.length>65 ||
        stop.has(words[i][0].toLowerCase()) || stop.has(last[0].toLowerCase()) ||
        key.includes(cleanKey(term)) || cleanKey(term).includes(key))continue;
    const sameClass = /(^(?:\d[\d,.]*)$)/.test(term)===/^(?:\d[\d,.]*)$/.test(phrase);
    const score=(traps.includes(key)&&key.length>3?4:0)+(sameClass?2:0)+(cite.text.includes(phrase)?3:0)+
      (/^[A-Z]/.test(term)===/^[A-Z]/.test(phrase)?1:0) - Math.abs(start-from)/200;
    candidates.push({value:phrase,start,end,score});
  }
  const options=[{value:term,start:from,end:from+term.length}];
  for(const candidate of candidates.sort((a,b)=>b.score-a.score)){
    const key=cleanKey(candidate.value);
    if(strings.has(key) || options.some(x=>candidate.start<x.end && candidate.end>x.start))continue;
    strings.add(key);
    options.push(candidate);
    if(options.length===3)break;
  }
  if(options.length<2)return {cite,choices:[],right:[]};
  options.sort((a,b)=>a.start-b.start);
  return {cite,choices:options.map(x=>({id:x.value,label:''})),right:[options.findIndex(x=>x.value===term)]};
}

function coaches(ctx,kind,stem) {
  // Quote one short, complete author sentence as an invitation to the full
  // reasoning. Never attach another slot's explanation to a shared answer.
  if(ctx.numbers?.length>1 || kind==='review')return '';
  const pool=[];
  const clueSet=new Set(latinWords(stem).map(w=>w[0].toLowerCase()).filter(w=>!stop.has(w)));
  for(const section of ctx.group?.sections ?? []){
    if(!/^(?:read|trap|why-not|answer-form|paraphrase|options)$/.test(section.id))continue;
    for(const b of section.blocks){
      if(b.kind!=='paragraph' || !b.text)continue;
      const text=b.text.trim();
      if(text.length<16 || text.length>127 || !/[。！？]$/.test(text) || !/[\u3400-\u9fff]/.test(text) ||
        /Golden Manual|不是.+而是|(?:定位詞|中文意思|答案形式|原文|選項|判斷|正確答案)[:：]$/.test(text) ||
        /^(?:中文|但|然而|這裡|因此|所以|這句|另外|而且|再看|接着|同樣|它|這個|對應|接下來|[A-Za-z][.、：:，)）\s])/.test(text))continue;
      let score=Number(section.id==='trap')*4 + Number(section.id==='why-not')*3+
        Number(section.id==='answer-form')*2 + Number(/\b[A-Za-z]{3,}\b/.test(text))*2;
      score+=Math.min(3,latinWords(text).filter(w=>clueSet.has(w[0].toLowerCase())).length);
      if(/不|對應|改寫|只有|問題|題目|原文|證明|關鍵|必須|忽略|留意|最容易|同義|注意|判斷|限制/.test(text))score+=2;
      if(score>=4)pool.push({text,score});
    }
  }
  return pool.sort((a,b)=>b.score-a.score)[0]?.text || '';
}
function matchingWords(stem,line) {
  const keys=new Set(latinWords(stem).map(w=>w[0].toLowerCase()).filter(w=>w.length>=3 && !stop.has(w)));
  const pairs=latinWords(line).filter(w=>keys.has(w[0].toLowerCase()));
  return [...new Set(pairs.map(w=>w[0].toLowerCase()))].sort((a,b)=>b.length-a.length).slice(0,3);
}
function anchors(ctx,ids){
  const ps=ctx.article.paragraphs;
  const alphabetical=ids.every(id=>ps.some(p=>p.label===id));
  const direct=ps.length===ids.length && ids.every((id,i)=>id===String.fromCharCode(65+i)) &&
    ps.every((p,i)=>!p.label || String(i+1)===String(p.label));
  if(!alphabetical && !direct)return [];
  return ids.map((id,i)=>{
    const p=alphabetical?ps.findIndex(p=>p.label===id)+1:i+1;
    const line=ps[p-1].text.trim();
    const start=line.length<=46 ? line : line.slice(0,46).replace(/\s+\S*$/,'')+'…';
    return {p,start};
  });
}
// Some summaries have a non-lettered word box above or below the passage.
// Read its actual columns, including multi-word entries. Do not treat an
// inflected answer in the box as an exact quotation from the passage.
function wordBox(ctx,paper){
  if(!/(?:words?|answers?) from the box/i.test(paper))return [];
  const rows=[];
  for(const row of paper.split('\n')){
    if(!row.trim())continue;
    const cells=row.trim().split(/\s{3,}/);
    if((cells.length<2 && !(rows.length>1 && cells.length===1 && row.trim()===paper.trim().split('\n').at(-1).trim())) ||
       cells.some(s=>!s || !/^[A-Za-z][A-Za-z'’-]*(?: [A-Za-z][A-Za-z'’-]*){0,3}$/.test(s)))continue;
    rows.push({index:paper.indexOf(row),cells});
  }
  const first=paper.indexOf('_'),last=paper.lastIndexOf('_');
  const selected=rows.find(r=>r.cells.includes(ctx.answer));
  if(!selected)return [];
  const choices=rows.filter(r=>r.index<first && selected.index<first || r.index>last && selected.index>last).flatMap(r=>r.cells);
  if(!choices.includes(ctx.answer) || new Set(choices).size!==choices.length || choices.length<3 || choices.length>25)return [];
  return choices.map(id=>({id,label:''}));
}
export function labPlan(ctx){
  const paper=ctx.instructions ?? ctx.article.questionGroups?.find(g=>g.id===ctx.q.group)?.text ?? '';
  // A flow-chart gap happens to require the English word “true”. It is
  // not a claim for TRUE / FALSE / NOT GIVEN classification.
  if(ctx.q.options?.[0]==='TRUE' && /complete the flow[- ]?chart/i.test(paper) && /one word only/i.test(paper)){
     ctx={...ctx,q:{...ctx.q,type:'text',options:[]}};
  }
  // Recover heading options from the actual neighbouring question group
  // when the practice form is free text for just one member of a heading list.
  if(ctx.q.type==='text' && /matching headings/i.test(ctx.group?.type)){
    const sibling=ctx.article.questions.find(q=>q.group===ctx.q.group && q.options?.[0]==='i');
    const range=paper.match(/paragraphs,?\s+A[–-]([A-Z])\b/);
    const options=sibling?.options ?? (range && /Which paragraph does each/i.test(paper)
      ? Array.from({length:range[1].charCodeAt(0)-64},(_,i)=>String.fromCharCode(65+i)) : []);
    if(options.length)ctx={...ctx,q:{...ctx.q,type:'choice',options}};
  }
  const ids=(ctx.q.options ?? []).map(x=>x.value ?? x);
  // A handful of papers put each step of one unordered question in a separate
  // analysis group. The original answer boxes, never proximity, define this set.
  const requested=paper.match(/(?:choose|which) (TWO|THREE|FOUR|FIVE)\b/i)?.[1].toUpperCase();
  if(requested && ids[0]==='A' && ctx.q.type!=='multiple'){
    const cohort=ctx.article.questions.filter(q=>q.group===ctx.q.group);
    if (cohort.length===({TWO:2,THREE:3,FOUR:4,FIVE:5})[requested]){
      const incomplete=cohort.some(q=>q.requiresReview || /未提供/.test(ctx.analysis.answerKey[ctx.article.questions.indexOf(q)]));
      ctx={...ctx,review:ctx.review || incomplete && /未提供/.test(ctx.group?.answer),
        numbers:cohort.map(q=>q.number)};
    }
  }
  let kind=typeFor(ctx,ids,paper);
  let matches=correctIds(ctx,kind,ids);
  if(ctx.q.type!=='text' && !matches.length)kind='review';
  const translation=compact(ctx.q.translation);
  const stem=promptFor(ctx,kind,paper) ||
    (kind==='bundle'?compact(paper.match(/Choose [^\n.]+\.?/i)?.[0]):'') ||
    (kind!=='review' && /_{2,}/.test(translation)?translation:'');
  const box=kind!=='review' && ctx.q.type==='text' ? wordBox(ctx,paper):[];
  if(box.length)kind='wordbox';
  const extract=ctx.q.type==='text' && kind!=='review' && !box.length;
  const chunk=extract?extraction(ctx,stem):null;
  const quotes=chunk ? [chunk.cite] : citations(ctx,kind,stem);
  const routes=kind==='locate'?anchors(ctx,ids):[];
  const judgments=kind==='facts'||kind==='views';
  const labels=judgments || kind==='locate' || kind==='review' ? [] : labelsFor(ctx,ids,paper);
  const choices=box.length?box:kind==='review'?[]:extract?chunk?.choices ?? []:
    ids.map((id,i)=>({id,label:labels[i] ?? '',...routes[i]}));
  const right=box.length?[box.findIndex(x=>x.id===ctx.answer)]:extract ? chunk?.right ?? [] : matches.map(id=>ids.indexOf(id));
  const count=right.length;
  const focus=kind==='bundle' ? right[Math.max(0,ctx.numbers.indexOf(ctx.q.number)) % count] : right[0];
  let [title,guide]=format[kind];
  if(kind==='sequence')title+=' · 第 '+(ctx.slot+1)+' 格';
  const limit=compact(paper.match(/\b(?:NO MORE THAN (?:ONE|TWO|THREE|FOUR|FIVE) WORDS?(?:\s+(?:AND\/OR|AND|OR)\s+A NUMBER)?|ONE WORD (?:ONLY|AND\/OR A NUMBER))\b/i)?.[0]);
  const bridge=matchingWords(stem,quotes[0]?.text || '');
  // For claims and viewpoints, direct attention to a short expression that
  // the teacher singled out in the question. Exact matches only.
  let qualifier='';
  if(judgments && ctx.numbers.length===1){
    const guideText=ctx.group.sections.filter(s=>s.id==='task' || s.id==='trap')
      .flatMap(s=>s.blocks.map(b=>b.text)).join(' ');
    for(const [,phrase] of guideText.matchAll(/(?:控制詞|關鍵詞|關鍵字眼|關鍵在於|重點是|限制詞|控制答案|題目中的)[^“。]{0,16}“([^”]{2,46})”/g)){
      const start=stem.toLocaleLowerCase('en').indexOf(phrase.toLocaleLowerCase('en'));
      if(start>=0){qualifier=stem.slice(start,start+phrase.length);break;}
    }
  }
  return {kind,title,guide,choices,right,count,focus,quotes,stem,extract,judgments,limit,bridge,qualifier,
    coach:coaches(ctx,kind,stem),value:compact(ctx.answer),hasLabels:!!labels.length};
}

// The lesson controller owns navigation, timers, pause, focus and replay. Keep
// these views stateless so jumping between a question and a passage is lossless.
const verb = {
  TRUE:'資料相符',FALSE:'資料相反',YES:'立場相同',NO:'立場相反','NOT GIVEN':'證據不足'
};
const relation = {
  TRUE:'M4 8h16M4 16h16',FALSE:'M4 8h16M4 16h16M18 3 6 21',
  YES:'M5 12l5 5L20 7',NO:'M4 8h16M4 16h16M18 3 6 21',
  'NOT GIVEN':'M6 8a6 6 0 1 1 9 5q-3 1-3 4M12 21h.01'
};
const stamp=id=>`<svg aria-hidden="true" class="lab-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="${relation[id]}" pathLength="1"/></svg>`;
const action=(name,label,glyph)=>`<button type="button" data-action="${name}" class="lab-tool">${icon(glyph)}${label}</button>`;
const paperLink=()=>action('paper','原題','book');
const sourceLink=(cite,solved)=>`<button type="button" class="lab-tool" data-passage="${cite.p}" data-terms="${solved?e(cite.term||cite.text):''}">${icon('book')}原文 · ${e(cite.label)}</button>`;
function ink(line,term,words){
  if(term && line.includes(term)){
    const i=line.indexOf(term);
    return e(line.slice(0,i))+`<mark class="lab-ink" data-ink>${e(term)}</mark>`+e(line.slice(i+term.length));
  }
  if(!words?.length)return e(line);
  let out='',start=0;
  for(const {0:word,index} of latinWords(line)){
    if(!words.includes(word.toLowerCase()))continue;
    out+=e(line.slice(start,index))+`<mark class="lab-ink" data-ink>${e(word)}</mark>`;
    start=index+word.length;
  }
  return out+e(line.slice(start));
}
function stemView(ctx,solved) {
  const {lab:l,q}=ctx;
  const words=solved ? l.bridge : [];
  const stem=l.stem;
  const lang=/[\u3400-\u9fff]/.test(stem)?'zh-Hant':'en';
  const slot=new RegExp(`\\b${q.number}(?!\\d)[.()\\s:–-]*(?:_{2,}|\\.{3,}|…+)`).exec(stem) ??
    (/_{2,}/.exec(stem));
  const fillable=l.extract || l.kind==='wordbox' || l.kind==='bank' || l.kind==='match';
  const fit=fillable && slot && l.count && l.choices[l.focus];
  const value=fit ? l.extract||l.kind==='wordbox'?l.choices[l.focus].id:l.choices[l.focus].label : '';
  const shown=solved && value;
  let text=slot ? ink(stem.slice(0,slot.index),'',words)+
    `<span class="lab-gap${shown?' lab-land':''}">${shown?e(value):'Q'+e(q.number)}</span>`+
    ink(stem.slice(slot.index+slot[0].length),'',words) : ink(stem,solved?l.qualifier:'',words);
  if(l.kind==='ending')text+=' …';
  const lead=l.kind==='views'?'題目中的觀點':l.kind==='facts'?'題目中的說法':l.kind==='bundle'?'多選題':
    l.kind==='heading'?'本題段落':l.kind==='locate'?'要找的資料':l.kind==='flow'?'流程中的缺項':
    l.kind==='table'?'表格中的缺項':l.kind==='diagram'?'圖中標號':'題目';
  const left=solved && l.kind==='ending' && l.hasLabels;
  return `<div class="lab-question" data-in>
    <div class="lab-sub"><b>${lead} · Q${e(q.number)}</b>${l.limit?`<small>${e(l.limit)}</small>`:''}${paperLink()}</div>
    ${stem?`<div class="lab-stem ${stem.length>115?'lab-dense':''}" lang="${lang}">${text}${left?` <span class="lab-land">${e(l.choices[l.focus].label)}</span>`:''}</div>`:
      `<button class="lab-missing" type="button" data-action="paper">查看第 ${e(q.number)} 題的原題${icon('next')}</button>`}
  </div>`;
}
function quotesView(l,solved) {
  if(!l.quotes.length || (!solved && l.kind==='locate'))return '';
  const list=l.quotes;
  const heading=l.kind==='heading';
  const title=heading?'段落線索':l.kind==='views'?'原文中的說法':l.kind==='bundle' && solved?
    `選項 ${e(l.choices[l.focus].id)} · 線索` :l.kind==='bundle'?'其中一處線索':'原文節錄';
  return `<div class="lab-proof" data-in>
    <div class="lab-sub"><b>${title}</b>${sourceLink(list[0],solved)}</div>
    ${list.map(cite=>`<div class="lab-line">${cite.tag?`<b>${cite.tag}</b>`:''}<div lang="en">${cite.left?'… ':''}${ink(cite.text,solved && (l.extract||!l.bridge.length||cite.term.length<80)?cite.term:'',solved?l.bridge:[])}${cite.right?' …':''}</div></div>`).join('')}
  </div>`;
}

function choiceView(l,c,i,pick) {
  const solved=!!pick;
  const right=solved && l.right.includes(i);
  const selected=solved && pick.includes(i);
  const wrong=selected&&!right;
  const tag=right?icon('ok'):wrong?icon('close'):'';
  const status=right?(selected?'已選 · 參考答案':'參考答案'):wrong?'你的選擇':'';
  const id=e(c.id);
  const body=l.judgments ?
    `${stamp(c.id)}<b lang="en">${id}</b><span>${verb[c.id]}</span>` :
    l.extract||l.kind==='wordbox' ? `<span lang="en">${id}</span>` :
    `<b class="lab-chip">${id}</b>${c.label||c.start?`<span class="lab-copy" lang="en">${e(c.label||c.start)}</span>`:''}`;
  const peek=c.p ? `<button type="button" data-passage="${c.p}" data-terms="" class="lab-peek" aria-label="查看段落 ${id} 的全文">${icon('book')}</button>` : '';
  const control=solved ? 'disabled' : `data-field="${i}" aria-pressed="false"`;
  return `<div class="lab-row${right?' lab-right':''}${wrong?' lab-wrong':''}${solved&&!right&&!wrong?' lab-skip':''}" data-lab-row="${i}">
   <button class="lab-pick" type="button" ${control}>
     ${body}<span class="lab-check">${tag}${status?`<span class="lab-a11y">${status}</span>`:''}</span>
   </button>${peek}
  </div>`;
}
function resultBox(ctx,pick) {
  const l=ctx.lab;
  const review=l.kind==='review';
  const demo=pick.includes(-1)||!l.count;
  const same=!demo && l.right.length===pick.length && l.right.every(i=>pick.includes(i));
  const value=review ? '' : l.right.length ?
    l.right.map(i=>l.choices[i].id).join(' · '):l.value;
  let label=review?'對照老師的說明':demo?'參考答案':same?'與答案相符':'再核對一次';
  if(same && l.extract)label='找到原詞';
  const picked=!same&&!demo?pick.map(i=>l.choices[i]?.id).filter(Boolean).join(' · '):'';
  const reason= ctx.article.id==='p2-062' && ctx.numbers.includes(21)
    ? '答案表把 F 標上星號。原文只列出幾所大學的學生人數，未能證明哪一所是全球最大。'
    : l.judgments ? ({
    TRUE:'題目的說法有原文支持。核對主語和條件，看看哪些詞換了說法。',
    FALSE:'找出與題目說法相反的原文細節，再把兩句並排讀一次。',
    YES:'原文顯示作者認同這個觀點。留意表明立場的詞。',
    NO:'作者表達了相反的立場。核對直接反駁或作出限制的字眼。',
    'NOT GIVEN':'原文未提供足以判斷的資料。找到相同主題後，還要檢查題目增加了哪個條件。'
  })[value]:l.kind==='bundle'?'每項各有依據。按「逐步分析」核對其餘選項和原文的關係。':
    l.kind==='review'?'原題或答案附有需要留意的地方。請打開逐步分析，查看老師的處理方法。':
    l.kind==='heading'?'把標題套回全段，檢查它能否涵蓋主要內容。':
    l.kind==='locate'?'重讀節錄的上下文，再核對題目要求的細節。':
    l.extract && !l.count?'對照逐步分析，核對答案的拼寫、可接受形式和字數限制。':
    l.extract?'將原詞放回題目，檢查意思、單複數和字數限制。':'打開逐步分析，重看老師怎樣把選項和原文配對。';
  const coach=l.coach || reason;
  return `<div class="lab-result${review?' careful':''}" role="status">
    <div class="lab-verdict">
      <small>${label}</small>${value?`<strong lang="en" ${l.count===1?'data-result':''}>${e(value)}</strong>`:''}
      ${picked?`<small>你選了 ${e(picked)}</small>`:''}
    </div>
    <div class="lab-note">${l.coach?'<b>老師筆記</b>':''}${e(coach)}</div>
    <div class="lab-links">${action('detail','逐題圖解','next')}${action('ref','逐步分析','book')}</div>
  </div>`;
}

export function labContent(ctx,pick=null){
  const l=ctx.lab;
  const solved=!!pick;
  const lengths=l.choices.map(c=>(c.label||c.start||c.id).length);
  const compactList=l.kind!=='wordbox' && !l.hasLabels && !l.extract && !l.judgments && !l.choices[0]?.start;
  const style= l.kind==='wordbox'?'lab-box':l.judgments?'lab-scale':l.extract?'lab-words':
    compactList?'lab-codes':l.choices.length>5 && Math.max(...lengths)<=38?'lab-pairs':'lab-list';
  const density=l.choices.length>5 || lengths.reduce((x,y)=>x+y,0)>360;
  const route=l.kind==='locate';
  const topic=l.extract?'從同段原文選詞':l.kind==='heading'?'候選標題':route?'選擇段落':
    l.kind==='ending'?'候選結尾':l.kind==='time'?'時間線':l.kind==='person'?'人物與說法':
    ['bank','wordbox'].includes(l.kind)?'詞庫':l.judgments?'作出判斷':l.count>1?'多項選擇':'選擇一項';
  const guide=l.count>1?`請選 ${l.count} 項，次序不限。`+l.guide.replace('次序不限。',''):l.guide;
  const choiceTitle=compactList && !route?'打開原題查看選項':topic;
  const bank=l.choices.length ? `<div class="lab-bank ${style}">
    <div class="lab-sub"><b>${choiceTitle}</b>${l.count>1&&!solved?`<span class="counter" aria-live="polite">0 / ${l.count}</span>`:''}${compactList&&!route?paperLink():''}</div>
    <div class="lab-rows">${l.choices.map((c,i)=>choiceView(l,c,i,pick)).join('')}</div>
  </div>`:'';
  const root=['lab','field',solved?'solved':'open',l.extract?'lab-extract':'',density?'lab-many':'',!bank?'lab-solo':''].join(' ');
  const passive=!l.count && l.kind!=='review';
  return `<div class="${root}" data-lab="${l.kind}">
    ${solved?'':`<div class="lab-head">
      <div>${e(passive?'按原題指示試答，再看老師的示範。':guide)}</div>
      ${action('show-proof',l.kind==='review'?'查看說明':'看示範','play')}
    </div>`}
    <div class="lab-frame"><div class="lab-reading">${stemView(ctx,solved)}${quotesView(l,solved)}
      ${solved && density ? resultBox(ctx,pick):''}</div>${bank}</div>
    ${solved && !density ?resultBox(ctx,pick):''}
  </div>`;
}

// All transforms stay inside the player. A single clock handles reduced motion,
// pause, speed changes, cancellation and replay, including the answer transfer.
export function labMotion(target,add,wait=0,reveal=false) {
  const root=target.querySelector('.lab');
  if(!root)return;
  const all=s=>Array.from(root.querySelectorAll(s));
  const one=s=>root.querySelector(s);
  const queue=[];
  const at=(node,frames,t,d)=>{if(node)queue.push([node,frames,wait+t,d]);};
  const still={transform:'none',opacity:1};
  const enter=(x,y)=>[{opacity:0,transform:`translate(${x}px,${y}px)`},still];
  const draw=[{strokeDashoffset:1,strokeDasharray:1},{strokeDashoffset:0,strokeDasharray:1}];
  const mode=root.dataset.lab;
  const judgment=mode==='views'||mode==='facts';
  const trace=mode==='time'||mode==='flow';
  if(!reveal && root.classList.contains('open')){
    at(one('.lab-question'),enter(0,-6),0,340);
    at(one('.lab-gap'),[{borderColor:'transparent',backgroundColor:'transparent'},{}],135,360);
    at(one('.lab-proof'),enter(-10,0),155,370);
    all('.lab-line').forEach((line,i)=>at(line,enter(0,6),190+i*160,320));
    const rows=all('.lab-row');
    rows.forEach((el,i)=>{
      const delay=260+i*Math.min(trace?110:66,530/rows.length);
      at(el,enter(judgment?0:trace?-8:9,judgment?9:0),delay,330);
      if(judgment)at(el.querySelector('path'),draw,delay+150,390);
    });
  }else{
    const marks=all('[data-ink]');
    let after=140;
    marks.forEach((el,i)=>{
      const delay=75+i*Math.min(115,330/marks.length);
      at(el,[{backgroundSize:'0% 57%',color:'#143e35'},{backgroundSize:'100% 57%'}],delay,410);
      after=Math.max(after,delay+260);
    });
    if(mode==='locate')at(one('.lab-proof'),enter(0,-10),70,365);
    const accepted=all('.lab-right');
    const wrong=all('.lab-wrong');
    const rows=all('.lab-row');
    rows.forEach((row,i)=>{
      const success=row.classList.contains('lab-right');
      const start=after+i*Math.min(68,350/rows.length);
      const tile=row.querySelector('.lab-pick');
      if(success){
        at(tile,[{backgroundColor:'#ffffff',borderColor:'#d3e4db'},
          {backgroundColor:'#ffedb5',offset:.42},{}],start,465);
        at(tile.querySelector('.lab-check'),[{opacity:0,transform:'scale(.5)'},still],start+175,310);
        if(judgment)at(tile.querySelector('.lab-symbol path'),draw,start,405);
      }else{
        at(tile,[{backgroundColor:'#fff',borderColor:'#cbded4'},{}],start,340);
        at(tile.querySelector('.lab-check'),enter(5,0),start+75,265);
      }
    });
    if(wrong.length)after+=150;
    const end=after+390;
    // Move the actual selected words from their source to the numbered blank,
    // or the matched key to the verdict. Measure before starting any animation.
    const land=one('.lab-land')||one('[data-result]');
    const origin=(root.classList.contains('lab-extract')?one('.lab-proof mark'):null) ||
      (accepted.length===1?accepted[0].querySelector('.lab-chip,.lab-pick > b,.lab-pick > span'):null);
    if(land && origin && land.getClientRects().length===1){
      const a=origin.getBoundingClientRect(),b=land.getBoundingClientRect();
      const x=a.left-b.left+(a.width-b.width)/2;
      const y=a.top-b.top+(a.height-b.height)/2;
      const scale=Math.min(1,a.width/Math.max(1,b.width),a.height/Math.max(1,b.height));
      if(a.width && b.width && Math.abs(y)<560){
        at(land,[{opacity:0,transform:`translate(${x}px,${y}px) scale(${scale})`},
          {opacity:.9,offset:.4},still],end-130,535);
      }else at(land,enter(0,8),end-65,300);
    }
    at(one('.lab-note'),enter(0,7),end+130,350);
    at(one('.lab-links'),enter(0,7),end+200,320);
  }
  for(const args of queue)add(...args);
}
