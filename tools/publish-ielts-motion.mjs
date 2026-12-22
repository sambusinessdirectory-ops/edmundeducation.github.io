// Run from a trusted checkout. No secrets are included in the site or manifest.
import {sources,loadMaterial} from '../ielts-chart-teaching/motion-material.mjs';
import {createHash} from 'node:crypto';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import assert from 'node:assert/strict';
const run=promisify(execFile);
const folder=new URL('../ielts-chart-teaching/',import.meta.url);
const manifest=new URL('./ielts-motion-release.json',import.meta.url);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const mode=process.argv[2]||'--check';
assert(['--publish','--check','--verify'].includes(mode));
const index={version:1,files:{},support:{},lessons:{}};
const jobs=[];
for(const file of [...Object.values(sources).flat(),'motion-material.mjs','pie-course.mjs','pie-guide.mjs']){
 const group=Object.values(sources).flat().includes(file)?index.files:index.support;
 group[file]=sha(await readFile(new URL(file,folder)));
}
for(const id of Object.keys(sources)){
 const body=await loadMaterial(id);
 const json=JSON.stringify({id,version:1,body},(_,v)=>{
  if(typeof v==='function'||(typeof v==='number'&&!Number.isFinite(v)))throw Error(id+' has non-data values');
  return v;
 });
 assert(json.length>1000&&JSON.parse(json).body);
 const digest=sha(json);
 index.lessons[id]=digest;
 jobs.push({id,json,digest,path:id+'/'+digest+'.json'});
}
console.log(jobs.length,'lessons',jobs.reduce((n,j)=>n+Buffer.byteLength(j.json),0),'bytes');
if(mode!=='--publish')assert.deepEqual(index,JSON.parse(await readFile(manifest,'utf8')));
if(mode!=='--check'){
 const scratch=await mkdtemp(join(tmpdir(),'ielts-motion-'));
 const origin='https://edmund-ielts-motion.edmundeducation.workers.dev/v1/';
 async function verify(job){
  const {stdout}=await run('curl',['-sS','--max-time','25','--retry','2','--write-out','%{http_code}',origin+job.path],{encoding:'buffer'});
  const status=stdout.subarray(-3).toString();
  if(status==='404')return false;
  if(status!=='200'||sha(stdout.subarray(0,-3))!==job.digest)throw Error('Unexpected response for '+job.id+' '+status);
  return true;
 }
 async function publish(){
  while(jobs.length){
   const job=jobs.shift();
   if(await verify(job)){console.log('Verified',job.id);continue}
   if(mode!=='--publish')throw Error('Missing '+job.id);
   const file=join(scratch,job.id+'.json');
   await writeFile(file,job.json);
   await run(process.env.WRANGLER_BIN||'wrangler',['r2','object','put','edmund-assets/ielts-motion/v1/'+job.path,'--file',file,'--content-type','application/json','--remote','--force'],{timeout:120000});
   if(!await verify(job))throw Error('Failed verification '+job.id);
   console.log('Uploaded and verified',job.id);
  }
 }
 try{
  const result=await Promise.allSettled([publish(),publish(),publish()]);
  for(const task of result)if(task.status==='rejected')throw task.reason;
  if(mode==='--publish')await writeFile(manifest,JSON.stringify(index,null,2)+'\n');
 }finally{await rm(scratch,{recursive:true,force:true})}
}
