// The search index has only material visible before a student makes a choice.
// Each entry retains the original stage or question identity.
export function studentSearchRows(lesson) {
  const g=lesson.guide, pair=x=>[x.zh,x.en];
  const stages=[
    [1,g.meaning,g.model,g.picture,g.boundary],
    [2,g.choices[2].prompt],[3,g.where,g.tone,g.choices[3].prompt],
    [5,g.choices[5].prompt],[6,g.boundary,g.choices[6].prompt],
    [7,...g.checks,g.readAloud]
  ];
  return [...stages.map(([stage,...notes])=>[stage,...notes.flatMap(pair)]),
    ...lesson.items.map(q=>[8,q.id,q.promptZh,q.promptEn])];
}

const materialRoot='workers/proverb-system/materials/';
const materialOrigins=new Set(['edmundeducation.com','www.edmundeducation.com','edmundeducation.github.io']);
export function materialURL(file,host=globalThis.location?.hostname) {
  if(!file.startsWith(materialRoot)||!materialOrigins.has(host))return file;
  return 'https://edmund-proverb-system.edmundeducation.workers.dev/v1/'+file.slice(materialRoot.length);
}
function matchesFile(file,filename){
  const expected='content/proverb-editions/'+filename;
  return file===expected||file===materialRoot+expected;
}
const fetchMaterial=file=>globalThis.fetch(materialURL(file),{credentials:'omit'});
// Navigation and cards need only the catalogue. Load the full bilingual
// lesson and its audio references once on demand, and allow retries.
export function createEditionLoader({content,native,index,searchIndex=[],fetchFile=fetchMaterial}) {
  const inflight=new Map(), pending=new Map();
  const entries=Object.values(index);
  const lessons=new Map((content.lessons||[]).map(l=>[l.id,l]));
  for(const meta of entries){
    const {id,order,version,scoredCount,visibleCount,file,sha}=meta;
    if(!Number.isInteger(order)||order<1||order>9999||id!=='proverb-'+String(order).padStart(2,'0')||
       index[id]!==meta||!/^\d{4}-\d\d-\d\d\.\d+$/.test(version)||!/^[a-f0-9]{64}$/.test(sha)||
       !matchesFile(file,id+'-'+sha.slice(0,16)+'.json')||
       scoredCount!==(order<=3?50:30)||visibleCount!==(order<=3?60:30))throw Error('Invalid edition '+id);
    const old=lessons.get(id);
    const questions=Array.from({length:scoredCount},(_,i)=>({id:id+'-q'+String(i+1).padStart(2,'0'),number:i+1}));
    const shell={...old,id,order,title:meta.titleZh,titleZh:meta.titleZh,titleEn:meta.titleEn,questions,
      version:order<=3&&version==='2026-10-28.1'?'1':version,edition:meta,
      image:old?.image||'content/proverb-editions/'+id+'.svg',imageWidth:old?.imageWidth||1200,imageHeight:old?.imageHeight||900};
    lessons.set(id,shell);
    pending.set(id,meta);
  }
  async function verifiedFile({file,sha}){
    const response=await fetchFile(file);
    if(!response.ok)throw Error('Missing content '+file);
    const bytes=await response.arrayBuffer();
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
    if(hash!==sha)throw Error('Outdated content '+file);
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  async function fetchEdition(id){
    const meta=pending.get(id);
    const l=await verifiedFile(meta);
    if(l.id!==id||l.version!==meta.version||l.titleEn!==meta.titleEn||l.titleZh!==meta.titleZh||
      (l.scoredCount??50)!==meta.scoredCount||l.items.length!==meta.visibleCount)throw Error('Mismatched edition '+id);
    const questions=l.items.slice(0,meta.scoredCount).map((q,i)=>{
      const correct=q.options.filter(a=>a.correct);
      if(correct.length!==1||q.number!==i+1||q.id!==lessons.get(id).questions[i].id)throw Error('Invalid question '+id);
      return {id:q.id,number:q.number,prompt:q.promptEn,promptZh:q.promptZh,answer:correct[0].text,answerZh:correct[0].reasonZh,
        starter:l.titleEn,highlight:l.titleEn};
    });
    Object.assign(lessons.get(id),{questions});
    native[id]=l;
    pending.delete(id);
    return l;
  }
  const pages=new Map();
  let searchRequest;
  async function loadIndex(){
    const queue=searchIndex.slice();
    async function next(){
      while(queue.length){
        const asset=queue.shift();
        if(!/^[a-f0-9]{64}$/.test(asset.sha)||!matchesFile(asset.file,'search-'+asset.sha.slice(0,16)+'.json'))throw Error('Invalid search path');
        const chunk=await verifiedFile(asset);
        for(const [id,hash,rows] of chunk){
          if(index[id]?.sha!==hash||rows.length!==6+index[id].visibleCount)throw Error('Search version '+id);
          pages.set(id,rows);
        }
      }
    }
    await Promise.all(Array.from({length:Math.min(4,queue.length)},next));
    if(pages.size!==entries.length)throw Error('Incomplete search index');
  }
  return {
    content:entries.length?{...content,lessons:[...lessons.values()]}:content,
    needs:id=>pending.has(id),
    searchReady:()=>pages.size===entries.length,
    searchRows(id){
      if(pages.has(id))return pages.get(id);
      if(!pending.has(id)&&native[id]?.guide)return studentSearchRows(native[id]);
      return [];
    },
    prepareSearch(){
      if(!searchRequest)searchRequest=loadIndex().finally(()=>{searchRequest=null;});
      return searchRequest;
    },
    load(id){
      if(!pending.has(id))return Promise.resolve(native[id]);
      if(!inflight.has(id))inflight.set(id,fetchEdition(id).finally(()=>inflight.delete(id)));
      return inflight.get(id);
    }
  };
}
