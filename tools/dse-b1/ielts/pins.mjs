// Build-time links only. Never send a shortened analysis in place of the original blocks.
// p is the paragraph's position in the displayed passage, independent of its printed label.
import { reviewed } from './pins-links.mjs'

const indexes = new WeakMap()
const word = /[\p{Script=Latin}\p{Mark}\d]+/gu
const common = new Set('a an and are as at be been being but by can could did do does for from had has have he her his i if in into is it its may more most no not of on one or our out over she than that the their them there these they this those to up us was we were what when which who will with would you paragraph section'.split(' '))
function tokens(s) {
  return Array.from(s.matchAll(word), m => ({ w:m[0].toLowerCase(), start:m.index, end:m.index + m[0].length }))
}
function index(article) {
  if (indexes.has(article)) return indexes.get(article)
  const lex = new Map()
  const labels = new Map()
  const paragraphs = article.paragraphs.map(({ text, label }, i) => {
    const p = i + 1
    if (label) labels.set(String(label).toUpperCase(), p)
    const words = tokens(text)
    for (const [pos, { w }] of words.entries()) {
      if (!lex.has(w)) lex.set(w, [])
      lex.get(w).push({ p, pos })
    }
    return { p, text, words }
  })
  const result = { lex, paragraphs, labels }
  indexes.set(article, result)
  return result
}

// Collect exact passage spans. Ignore punctuation differences between PDFs and web editions,
// but never join separate quotations across omissions or explanatory Chinese.
function collect(db, text, section, add) {
  const words = tokens(text)
  for (let i = 0; i < words.length; i++) {
    const starts = db.lex.get(words[i].w)
    if (!starts) continue
    if (section !== 'answer' && common.has(words[i].w) && i + 2 >= words.length) continue
    const hits = []
    let length = 1
    for (const { p, pos } of starts) {
      const source = db.paragraphs[p-1].words
      let n = 1
      while (i + n < words.length && source[pos+n]?.w === words[i+n].w &&
        !/[\p{Script=Han}…“”]|\.{2,}/u.test(text.slice(words[i+n-1].end, words[i+n].start))) n++
      if (n > length) { length = n; hits.length = 0 }
      if (n === length) hits.push({ p, pos })
    }
    const matched = words.slice(i, i+length)
    const content = matched.filter(t => !common.has(t.w) && (t.w.length > 1 || /\d/.test(t.w)))
    if (section === 'answer') {
      if (length !== words.length || !content.length) return
    } else {
      if (!content.length || (length < 3 && hits.length > 3)) continue
      if (length === 1 && (!/\d/.test(words[i].w) && words[i].w.length < 4 || section === 'skim')) continue
    }
    for (const { p, pos } of hits) add({ p, pos, length, section, count:hits.length })
    // For short matches let a stronger phrase start inside a weak one.
    if (length >= 4) i += length-1
  }
}

function paragraphNumber(db, label) {
  return db.labels.get(label.toUpperCase()) || (/^\d+$/.test(label) && +label <= db.paragraphs.length ? +label : undefined)
}
function references(db, text) {
  const refs = []
  for (const m of text.matchAll(/(?:\b(?:paragraphs?|sections?|para\.?)|段落)\s*[:：]?\s*([A-Z]|\d{1,2})(?![a-zA-Z0-9])/gi)) {
    const p = paragraphNumber(db,m[1])
    if (p) refs.push(p)
  }
  for (const m of text.matchAll(/第\s*(\d{1,2}|[一二三四五六七八九十])\s*段/g)) {
    const p = +m[1] || '〇一二三四五六七八九十'.indexOf(m[1])
    if (p > 0 && p <= db.paragraphs.length) refs.push(p)
  }
  return [...new Set(refs)]
}

function anchors(article, db, q, group, answer) {
  const task = article.questionGroups?.find(g => g.id === q.group)?.text || ''
  const line = task.split('\n').find(s => s.trim().match(new RegExp(`^${q.number}(?!\\d)`))) || ''
  if (/heading/i.test(group.type + ' ' + task) || /^\s*_* *(paragraph|section)\s+[\dA-Z]\b/i.test(q.prompt)) {
    const [p] = references(db, q.prompt + '\n' + line)
    if (p) return p
  }
  if (/matching information|which (?:paragraph|section)|(?:paragraph|section).*contains? (?:the|each|this)/i.test(group.type + ' ' + task) && /^[A-Z]$/.test(answer)) {
    return db.labels.get(answer)
  }
}

// The imported analysis occasionally spans multiple independently numbered questions.
// Offsets are navigation advice, never permission to discard or rewrite a shared block.
// Where the beginning or end of one section also covers its neighbour, the same index
// may appear twice. Empty results mean that the complete bundle is the useful unit.
const groupedSections = {
  'p1-015/6': [[0,1],[1,2],[2,3]],
  'p1-016/1': [[3,4],[3,5],[3,6]],
  'p1-127/1': [[7,8,9,10],[11,12,13],[14,15,16],[18]],
  'p2-095/18': [[1,2],[5,6],[7,8],[11,12],[13,14]],
  'p2-096/18': [[2,3],[4,5],[6,7],[9],[11]],
  'p2-167/19': Array.from({length:9}, (_,i) => [i,i+1]),
  'p3-005/31': [[0,1],[1,2,3],[3],[3,4],[4,5]],
  'p3-005/36': [[0],[0],[0],[0,1],[1,2]],
  'p3-007/39': [[5,6,7,8,9],[10,11,12,13,14]],
  'p3-015/37': [[0,1],[1,2],[2,3],[3,4]],
  'p3-029/39': [[0,1],[1,2]],
  'p3-042/38': [[0],[0,1],[1,2]],
  'p3-054/37': [[1,2],[2],[2,3]],
  'p3-111/39': [[3],[2]],
  'p3-157/27': [[1],[2],[3],[4,5]],
}
export function sectionOffsets(group, question, analysis, article) {
  const numbers = group.numbers
  if (!numbers?.length) return []
  const i = numbers.indexOf(question.number)
  if (i === -1) return []
  const id = `${article.id}/${group.number}`
  const manual = groupedSections[id]?.[i]
  if (manual) return manual.slice()
  const sections = group.sections
  const reads = sections.flatMap((s,j) => s.id === 'read' ? [j] : [])
  let n = i
  if (id === 'p2-092/18') n = [0,3,4,6,7][i]
  else if (id === 'p2-033/24') return [1,2,3].map(j => i*3+j)
  else if (reads.length !== numbers.length) return []
  let start = reads[n]
  let end = start
  while (start > 0 && ['scan','skim'].includes(sections[start-1].id)) start--
  while (['paraphrase','trap','options'].includes(sections[end+1]?.id)) end++
  return Array.from({length:end-start+1}, (_,j) => start+j)
}


// A bundle may repeat the same set of sections for each question. Resolve against the
// question's position or its own option before considering material from the whole group.
function sources(group, q, answer, analysis, article) {
  const offsets = sectionOffsets(group, q, analysis, article)
  const numbers = group.numbers || [group.number]
  const ordinal = numbers.indexOf(q.number)
  const sets = new Map()
  for (const [idx, { id, blocks }] of group.sections.entries()) {
    if (offsets.length && !offsets.includes(idx)) continue
    if (!/^(?:skim|read|scan|context|analysis|paraphrase|answer-form)$/.test(id)) continue
    if (!sets.has(id)) sets.set(id, [])
    sets.get(id).push(blocks.map(b => b.text ?? [b.from,b.to].join(' ')).join('\n'))
  }
  const out = []
  for (const [name, list] of sets) {
    if (offsets.length || numbers.length === 1) {
      out.push([name,list.join('\n')])
    } else if (list.length === numbers.length) {
      out.push([name,list[ordinal]])
    } else if (list.length === 8 && /^[A-H]$/.test(answer)) {
      out.push([name,list[answer.charCodeAt(0)-65]])
    } else if (list.length === 1) {
      const text = list[0]
      const parts = [...text.matchAll(/(?:^|\n)(?:Question\s*)?(\d{1,2})[.\s：—–]/g)]
      const start = parts.findIndex(m => +m[1] === q.number)
      if (start !== -1 && parts.length >= 2) {
        out.push([name,text.slice(parts[start].index,parts[start+1]?.index)])
      } else if (name === 'read' || name === 'context' || name === 'scan') {
        out.push(['shared',text])
      }
    }
  }
  return out
}
const weights = {read:1, scan:.64, analysis:1, context:.8, paraphrase:.6, 'answer-form':.45, skim:.37, shared:.22, prompt:.32}
function strength({section,length,count}) {
  return section === 'answer' ? 18 / Math.sqrt(count) :
    weights[section] * (length === 1 ? 1.4 : Math.min(20, length + 1)) / Math.sqrt(count)
}
function terms(row, para) {
  // Match offsets on original text, then merge overlapping hits. Keep the terms readable
  // when an analysis quotes a complete paragraph. They are highlights, not a transcript.
  const ranges = []
  const seen = new Set()
  for (const hit of row.hits) {
    if (ranges.length >= 3 || (ranges.length && hit.score < 1)) break
    if (hit.section === 'skim' && ranges.length) continue
    const quote = hit.section === 'answer' && row.hits.find(h =>
      h.section === 'read' && h.length > hit.length &&
      h.pos <= hit.pos && h.pos+h.length >= hit.pos+hit.length)
    const start = quote ? Math.max(quote.pos, hit.pos-10) : hit.pos
    const end = quote ? Math.min(quote.pos+quote.length, hit.pos+hit.length+10) :
      hit.pos + Math.min(hit.length, 28)
    const phrase = para.words.slice(start,end).map(t => t.w).join(' ')
    if (seen.has(phrase) || ranges.some(([lo,hi]) => start < hi && end > lo)) continue
    seen.add(phrase)
    ranges.push([start,end])
  }
  return ranges.sort((a,b) => a[0]-b[0]).map(([a,b]) => para.text.slice(para.words[a].start,para.words[b-1].end))
}
export function inspectPins(article,analysis,question,group) {
  const db = index(article)
  const key = `${article.id}/${question.number}`
  const answer = String(analysis.answerKey?.[article.questions.findIndex(q => q.number === question.number)] ?? group.answerKey ?? group.answer).trim().replace(/\*$/,'')
  const negative = /^(?:NOT GIVEN|NG)\b/i.test(answer)
  const pinned = reviewed[key]
  if (pinned) {
    const pins = pinned.map(([p,...phrases]) => {
      const para = db.paragraphs[p-1]
      if (!para || phrases.some(t => !t || !para.text.includes(t))) throw Error(`Invalid reviewed passage link ${key} `+p)
      return {p,terms:phrases,role:negative || question.requiresReview ? 'context':'reference'}
    })
    return {pins,key,answer,reviewed:true}
  }
  const rows = db.paragraphs.map(({p}) => ({p,refs:0,hits:[],score:0}))
  const target = anchors(article,db,question,group,answer)
  const add = hit => {
    const row = rows[hit.p-1]
    row.hits.push({...hit,score:strength(hit)})
  }
  for (const [section,text] of sources(group,question,answer,analysis,article)) {
    if (!text) continue
    if (section !== 'shared') {
      const refs = references(db,text)
      for (const p of refs) rows[p-1].refs += Math.min(3, weights[section]*5) / refs.length
    }
    collect(db,text,section,add)
  }
  if (question.type === 'text' && !negative && !/^(?:yes|no|true|false|[A-Z]|[ivx]+)$/i.test(answer)) {
    for (const part of answer.split(/\s*[/,;|]\s*|\s+or\s+/i)) {
      if (part && !/\p{Script=Han}/u.test(part)) collect(db,part,'answer',add)
    }
  }
  collect(db,question.prompt,'prompt',add)
  for (const row of rows) {
    row.hits.sort((a,b) => b.score-a.score)
    const [first,second,third,fourth] = row.hits
    row.score = (first?.score || 0) + .5*(second?.score || 0) + .3*(third?.score || 0) + .15*(fourth?.score || 0) + row.refs
  }
  rows.sort((a,b) => b.score-a.score)
  const best = target ? rows.find(r => r.p === target) : rows[0]
  const chosen = best.score || target ? [best] : []
  if (!target && best.score) {
    for (const row of rows.slice(1)) {
      if (chosen.length === 4 || row.score < 5) break
      if (row.hits.some(h => h.section === 'read' && h.score >= 5) ||
        (row.refs && row.hits.some(h => h.section === 'scan' && h.score >= 3)) ||
        (question.slots && row.hits.some(h => h.section === 'answer'))) chosen.push(row)
    }
  }
  const pins = chosen.map(r => ({
    p:r.p,
    terms:terms(r,db.paragraphs[r.p-1]),
    role:negative || question.requiresReview ? 'context' :
      r.hits.some(h => h.section === 'read' && h.length >= 3) ? 'quote':'reference'
  }))
  return {pins,key,answer,target,score:best.score,rows}
}

export function buildPins(article,analysis,question,group) {
  return inspectPins(article,analysis,question,group).pins
}
