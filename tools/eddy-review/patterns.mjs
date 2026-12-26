import {clean,norm,question,exactGap,shuffle,seeded} from '../../eddy-review/questions.mjs'
// Phrase families test the original connective or grammatical construction.
// They are explicitly exact-recall exercises, not claims about every grammatical paraphrase.
const families=[
 ['although','unless','because','before','until'],
 ['while','because','after','if','unless'],
 ['despite','because of','instead of','without','apart from'],
 ['whereas','provided that','in case','so that','because'],
 ['provided that','even though','now that','in case','so that'],
 ['even if','only if','as soon as','every time','in case'],
 ['as long as','as often as','as soon as','as far as','even though'],
 ['in order to','instead of','in spite of','so that','in case'],
 ['so that','given that','provided that','even though','now that'],
 ['instead of','in addition to','because of','in spite of','as a result of'],
 ['in spite of','thanks to','without','as a result of','in place of'],
 ['in contrast','for example','as a result','in other words','in addition'],
 ['by contrast','as a result','for instance','in summary','in particular'],
 ['in other words','on the contrary','above all','by comparison','on the other hand'],
 ['in fact','in short','for instance','more importantly','by contrast'],
 ['for example','as a result','in contrast','first of all','in conclusion'],
 ['however','therefore','similarly','moreover','otherwise'],
 ['therefore','nevertheless','likewise','furthermore','meanwhile'],
 ['without','against','after','before','with'],
 ['a few','a little','few','little'],['much','many','few','a few'],
 ['between','among','across','within','throughout'],['both','neither','each','either'],
 ['whose','whom','which','who','where'],['whether','until','whenever','before','where'],
 ['had better','would rather','used to','did not','might not'],
 ['as soon as','even if','because','unless','whereas'],
 ['the more','the less','the most','the least'],
 ['only when','not until','by the time','long before','even though'],
 ['to','of','for','by','from','with','at','on','in','about','into','as','through','over','under','against'],
 ['could','should','must','would','might','cannot'],
 ['was','were','is','are','be','being','been'],
 ['had','has','have','having'],['did','do','does','doing','done']
]
const patterns=families.map((words,i)=>({words,i,regexp:new RegExp('\\b('+(i<23?[words[0]]:words).join('|')+')\\b','ig')}))
const wordSet=x=>new Set(norm(x).match(/[a-z]+/g)||[])
export function patternQuestion(q,title){
  const answer=clean(q.answer||q.answerEn), original=clean(q.prompt||q.promptEn)
  const before=wordSet(original)
  const cue=norm(title)
  const hits=[]
  for(const {words,i,regexp} of patterns){
    for(const match of answer.matchAll(regexp)){
      const key=norm(match[0])
      const inTitle=(' '+cue.replace(/[^a-z]+/g,' ')+' ').includes(' '+key+' ')
      if(!inTitle&&before.has(key))continue
      const gap=exactGap(answer,match[0]);if(!gap)continue
      hits.push({gap,words,key,score:(inTitle?12:0)+(i<27?6:0)+key.length*.1-(match.index/answer.length)})
    }
  }
  if(!hits.length)return null
  const {gap,words,key}=hits.sort((a,b)=>b.score-a.score)[0]
  const others=shuffle(words.filter(w=>w!==key),seeded(q.id))
  const upper=gap.trim().startsWith('____')
  const cap=w=>upper?w[0].toUpperCase()+w.slice(1):w
  const form=question({task:'按原句意思，填回課文中的句式',prompt:gap,answer:cap(key),others:others.map(cap),explain:answer+' · '+title,min:4})
  if(form)form.cue=clean(q.promptZh||q.answerZh||original)
  return form
}
export function expressionGap(q,pattern,nearby){
  if(!pattern)return null
  const rx=new RegExp(pattern,'i')
  const model=q.answers.find(x=>rx.test(x))
  const phrase=model?.match(rx)?.[0]
  if(!phrase)return null
  const gap=exactGap(model,phrase)
  if(!gap)return null
  const others=shuffle(nearby.filter(x=>x&&!rx.test(x)&&!norm(x).includes(norm(phrase))),seeded(q.id))
    .sort((x,y)=>Math.abs(x.length-phrase.length)-Math.abs(y.length-phrase.length))
  return question({task:'哪個表達能補回示範句？',prompt:gap,answer:phrase,others,
    hint:q.answersZh?.[model]||q.prompt,explain:model+(q.explanation?' · '+q.explanation:''),min:4})
}
