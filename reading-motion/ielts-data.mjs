import {makeContext} from './ielts-context.mjs?v=1';

// Passage translations arrive separately, only after the signed-in app matches
// every English paragraph. Include embedded translations in the source check.
export function sourceText(article,analysis){
 const {titleTranslation,headingTranslation,translationLoadFailed,questionPages,paragraphs,...paper}=article;
 const original=article.id==='p1-069-albert-einstein'?paragraphs:paragraphs.map(({translation,...row})=>row);
 return JSON.stringify([paper,original,questionPages?.map(path=>path.replace('https://edmund-site-assets.edmundeducation.workers.dev/site-assets/v1/','/')),analysis]);
}
export async function digest(data) {
 const out=await crypto.subtle.digest('SHA-256',typeof data==='string'?new TextEncoder().encode(data):data);
 return Array.from(new Uint8Array(out),b=>b.toString(16).padStart(2,'0')).join('');
}
export function unpack(article,analysis,data){
 if(data.id!==article.id || data.q.length!==article.questions.length)throw Error('Wrong exercise');
 return article.questions.map((q,i)=>{
  const [number,offsets,spans]=data.q[i];
  if(number!==q.number)throw Error('Wrong question order');
  const pins=spans.map(([p,role,terms])=>({p,role,terms:terms.map(([start,end])=>article.paragraphs[p-1].text.slice(start,end))}));
  return {...makeContext(article,analysis,q,pins),offsets};
 });
}
