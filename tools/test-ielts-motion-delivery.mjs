// No account, network access or deployment credentials needed.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {mkdtemp,cp,readFile,writeFile,rm,readdir} from 'node:fs/promises';
import {fetchLesson} from '../ielts-chart-teaching/motion-cloud.mjs';
import worker from '../workers/edmund-ielts-motion/index.mjs';

const scratch=await mkdtemp(join(tmpdir(),'ielts-qa-'));
const folder=join(scratch,'ielts-chart-teaching');
const pack=()=>execFileSync('python3',['tools/pack-ielts-motion.py',scratch],{stdio:'pipe'});
const sha=b=>createHash('sha256').update(b).digest('hex');
const original=globalThis.fetch;
try{
 await cp('ielts-chart-teaching',folder,{recursive:true});
 const path=join(folder,'bar-1.mjs'),source=await readFile(path);
 await writeFile(path,'changed');
 assert.throws(pack,/Unpublished/);
 await writeFile(path,source);
 pack();
 const loader=await readFile(join(folder,'motion-material.mjs'),'utf8');
 pack();
 assert.equal(await readFile(join(folder,'motion-material.mjs'),'utf8'),loader);
 const manifest=JSON.parse(await readFile('tools/ielts-motion-release.json','utf8'));
 const names=await readdir(folder);
 for(const f of Object.keys(manifest.files))assert(!names.includes(f),f);
 for(const hash of Object.values(manifest.lessons))assert(loader.includes(hash));
 const json=JSON.stringify({version:1,id:'T1-001',body:{test:true}}),digest=sha(json);
 let requests=0;
 globalThis.fetch=async()=>{requests++;return Response.json({body:{unverified:true}})};
 await assert.rejects(fetchLesson('T1-001',digest),/revision/);
 assert.equal(requests,2);
 globalThis.fetch=async()=>{requests++;return new Response(json,{headers:{'content-type':'application/json'}})};
 const [a,b]=await Promise.all([fetchLesson('T1-001',digest),fetchLesson('T1-001',digest)]);
 assert.equal(requests,3);
 assert(a.test&&a===b);
 globalThis.fetch=async()=>new Response(json,{headers:{'content-type':'application/json'}});
 await assert.rejects(fetchLesson('T1-002',sha(json+' ')),/revision/);
 const url='https://example.org/v1/T1-001/'+digest+'.json';
 globalThis.caches={default:{match:async()=>null,put:async()=>{}}};
 const get=async key=>{
  assert.equal(key,'ielts-motion/v1/T1-001/'+digest+'.json');
  return {body:json,size:json.length,httpEtag:'"v1"'};
 };
 const call=(addr,method='GET')=>worker.fetch(new Request(addr,{method}),{ART:{get,head:get}},{waitUntil(){}});
 assert.equal(await (await call(url)).text(),json);
 assert.equal((await call(url,'POST')).status,405);
 assert.equal((await call(url.replace('001','061'))).status,404);
 assert.equal((await call(url+'?list')).status,404);
 console.log('PASS · stale sources, repeat packaging, pinned revisions, failed requests, retry, public routes');
}finally{globalThis.fetch=original;await rm(scratch,{recursive:true,force:true})}
