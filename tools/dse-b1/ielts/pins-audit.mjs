// From the site root: node tools/dse-b1/ielts/pins-audit.mjs
// This checks link integrity, not the correctness of the imported answer keys.
import assert from 'node:assert/strict'
import { catalogue, sources } from './sources.mjs'
import { inspectPins, sectionOffsets } from './pins.mjs'
import { reviewed } from './pins-links.mjs'

const report = {
  exercises:catalogue.length, questions:0, sharedQuestions:0,
  groupSectionLinks:0, reviewed:0, multiParagraph:0,
  paragraphs:0, terms:0, quote:0, reference:0, context:0,
}
const results = new Map()
for (const record of catalogue) {
  const {article,analysis} = sources(record)
  const seen = new Set()
  for (const q of article.questions) {
    const groups = analysis.questions.filter(g => (g.numbers || [g.number]).includes(q.number))
    assert.equal(groups.length,1,`${article.id}/${q.number} must resolve to exactly one source group`)
    const [group] = groups
    const result = inspectPins(article,analysis,q,group)
    const {key,pins,answer} = result
    assert(!results.has(key),key)
    assert(pins.length>0,key)
    assert.equal(new Set(pins.map(x=>x.p)).size,pins.length,key)
    const sections = sectionOffsets(group,q,analysis,article)
    assert(sections.every((j,i) => Number.isInteger(j) && group.sections[j] && (!i || j>sections[i-1])),key)
    assert(group.numbers || !sections.length,key)
    if (group.numbers) report.sharedQuestions++
    if (sections.length) report.groupSectionLinks++
    if (result.reviewed) report.reviewed++
    if (pins.length > 1) report.multiParagraph++
    for (const {p,role,terms} of pins) {
      assert(Number.isInteger(p) && p>=1 && p<=article.paragraphs.length,key)
      assert(['quote','reference','context'].includes(role),key)
      if (q.requiresReview || /^(NOT GIVEN|NG)\b/i.test(answer)) assert.equal(role,'context',key)
      assert(terms.length>0,key)
      assert.equal(new Set(terms).size,terms.length,key)
      for (const term of terms) {
        const text = article.paragraphs[p-1].text
        const start = text.indexOf(term)
        assert(term.trim() && start>=0,key)
        assert.equal(text.slice(start,start+term.length),term,key)
        report.terms++
      }
      report.paragraphs++
      report[role]++
    }
    seen.add(group)
    results.set(key,pins)
    report.questions++
  }
  assert.equal(seen.size,analysis.questions.length,article.id)
}
assert.equal(report.exercises,437)
assert.equal(report.questions,5827)
assert.equal(report.sharedQuestions,371)
assert.equal(report.reviewed,Object.keys(reviewed).length,'Stale reviewed links')

// Shared groups include unrelated questions, plus multi-select tasks with lossily
// extracted options. Probe different question types and reversed answer order.
for (const [article,first,expected] of [
  ['p1-005',9,[7,8,8]],
  ['p2-122',14,[2,3,4,5,6,7]],
  ['p3-005',31,[2,2,3,3,4,3,4,5,6,8]],
  ['p3-015',37,[1,4,6,7]],
  ['p3-029',32,[1,2,2,3,4,3,5]],
  ['p3-111',39,[3,2]],
  ['p3-157',27,[2,4,5,7]],
  ['p3-158',27,[1,2,4,5,6,7,8]],
]) {
  assert.deepEqual(expected.map((_,i)=>results.get(`${article}/${first+i}`)[0].p),expected,article)
}
assert(results.get('p1-005/10')[0].terms.some(t=>t.includes('craft enthusiasts')))
assert(results.get('p1-005/11')[0].terms.some(t=>t.includes('Nordic communities')))
assert(results.get('p1-127/4').every(p=>p.role==='context'))
assert(results.get('p2-122/14')[0].terms.some(t=>t.includes('machine learning')))
assert(results.get('p3-157/30').some(p=>p.p===6))
console.log('IELTS Reading passage links',report)
