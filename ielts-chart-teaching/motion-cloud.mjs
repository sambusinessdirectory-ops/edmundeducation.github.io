// JSON only. The application pins the exact content of each lesson, including
// the bilingual passages that will be inserted as markup by the renderer.
const origin='https://edmund-ielts-motion.edmundeducation.workers.dev/v1';
const pending=new Map();
async function read(id,digest){
 const url=origin+'/'+id+'/'+digest+'.json';
 for(let attempt=0;attempt<2;attempt++){
  try{
   const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
    cache:attempt?'reload':'default',signal:AbortSignal.timeout(12000)});
   if(!response.ok||!response.headers.get('content-type')?.startsWith('application/json'))throw Error('Lesson unavailable');
   const data=await response.arrayBuffer();
   const bytes=await crypto.subtle.digest('SHA-256',data);
   const actual=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
   if(actual!==digest)throw Error('Unexpected lesson revision');
   const lesson=JSON.parse(new TextDecoder().decode(data));
   if(lesson.id!==id||lesson.version!==1||!lesson.body)throw Error('Unexpected lesson format');
   return lesson.body;
  }catch(error){
   if(attempt)throw error;
  }
 }
}
export function fetchLesson(id,digest){
 if(!/^T1-0\d\d$/.test(id)||!/^[a-f0-9]{64}$/.test(digest))throw Error('Unknown lesson');
 if(!pending.has(digest))pending.set(digest,read(id,digest).catch(e=>{pending.delete(digest);throw e}));
 return pending.get(digest);
}
