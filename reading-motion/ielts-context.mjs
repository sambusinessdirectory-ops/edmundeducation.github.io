// Keep all source fields unchanged. Use the editorial solution for damaged key cells.
const repairedSet=new Set(['p2-059','p2-060','p2-096','p2-144']);
export const isStub=s=>!s||/^(?:Questions?\s*[\d–\-−—, ]+\.?$|Question\s*\d+\s*·\s*請參照)/i.test(s.trim());
export function makeContext(article,analysis,q,pins) {
  const group=analysis.questions.find(g=>(g.numbers||[g.number]).includes(q.number));
  const numbers=group.numbers||[group.number], index=article.questions.indexOf(q);
  const instructions=article.questionGroups?.find(g=>g.id===q.group)?.text || article.instructions[q.group] || '';
  const rawAnswer=analysis.answerKey[index], slot=numbers.indexOf(q.number);
  const stamp=article.id+'/'+q.number;
  let answer=rawAnswer;
  if(repairedSet.has(article.id)&&/[\u3400-\u9fff]/u.test(rawAnswer)&&numbers.length>1){
    const parts=group.answer.split(/\s*,\s*/);
    if(parts.length===numbers.length && parts.every(s=>/^[A-Z]$/.test(s)))answer=parts[slot];
  }else if(['p2-070/21','p3-111/36','p3-132/40'].includes(stamp)||article.id==='p3-130'&&rawAnswer.includes('重建流程'))answer=group.answer;
  else if(['p2-150/26','p2-174/27','p3-153/40','p3-158/28'].includes(stamp))
    answer=rawAnswer.split(/ (?:People list|A =|Level Map|Example Paragraph)/)[0];
  else if(/^Paragraph [A-Z] [ivx]+$/i.test(rawAnswer))answer=rawAnswer.split(' ').at(-1);
  const review=stamp==='p2-094/23'||(article.id==="p3-157"&&q.number<=30)||!!q.requiresReview||/[\u3400-\u9fff*]/u.test(answer);
  const prompt=(!slot&&!isStub(group.prompt))?group.prompt:q.prompt;
  const translation=(!slot&&group.translation)||q.translation||'';
  return {article,analysis,q,pins,group,numbers,answer,rawAnswer,review,prompt,translation,instructions,index,slot};
}
