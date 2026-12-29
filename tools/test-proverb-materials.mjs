import assert from 'node:assert/strict';
import test from 'node:test';
import {createHash} from 'node:crypto';
import worker from '../workers/proverb-system/src/index.js';
import {createEditionLoader,materialURL} from '../proverb-editions.mjs';

const origin='https://edmundeducation.com', endpoint='https://edmund-proverb-system.edmundeducation.workers.dev';
const root='workers/proverb-system/materials/content/proverb-editions/';
const call=(file,env,method='GET',host=origin)=>worker.fetch(new Request(endpoint+'/v1/content/proverb-editions/'+file,
 {method,headers:{Origin:host,Authorization:'Bearer fixture',Cookie:'fixture=unused'}}),env);
const hash=s=>createHash('sha256').update(s).digest('hex');

test('Only immutable public proverb materials go through the lesson service',async()=>{
 const body='[{"id":"fixture"}]\n';
 const file='proverb-23-'+hash(body).slice(0,16)+'.json';
 const env={ALLOWED_ORIGINS:origin,PROVERB_MATERIALS:{fetch:async req=>{
  assert.equal(req.url,endpoint+'/content/proverb-editions/'+file);
  assert.equal(req.headers.has('Authorization'),false);
  assert.equal(req.headers.has('Cookie'),false);
  return new Response(body);
 }}};
 assert.equal(materialURL(root+file,'localhost'),root+file);
 assert.equal(materialURL(root+file,'edmundeducation.com'),endpoint+'/v1/content/proverb-editions/'+file);
 assert.equal(materialURL('content/proverb-editions/'+file,'edmundeducation.com'),'content/proverb-editions/'+file);
 const got=await call(file,env);
 assert.equal(got.status,200);
 assert.equal(got.headers.get('access-control-allow-origin'),origin);
 assert.match(got.headers.get('cache-control'),/immutable/);
 assert.equal(await got.text(),body);
 assert.equal(await (await call(file,env,'HEAD')).text(),'');
 assert.equal((await call(file,env,'GET','https://example.org')).status,403);
 assert.equal((await call(file,env,'POST')).status,404);
 for(const other of ['draft.json','proverb-23.json',file+'?q=1',file+'.js','public/'+file]){
  assert.equal((await call(other,env)).status,404);
 }
 const miss=await call(file,{...env,PROVERB_MATERIALS:{fetch:async()=>new Response(null,{status:404})}});
 assert.equal(miss.status,404);assert.equal(miss.headers.get('cache-control'),'no-store');
});

test('A search request retries a mismatched file and accepts only the matching SHA-256',async()=>{
 const id='proverb-23',sha='1'.repeat(64);
 const meta={id,order:23,scoredCount:30,visibleCount:30,version:'2026-12-29.1',sha,file:root+id+'-'+sha.slice(0,16)+'.json'};
 const rows=Array.from({length:36},(_,i)=>[i]);
 const data=JSON.stringify([[id,sha,rows]]),digest=hash(data);
 const name='search-'+digest.slice(0,16)+'.json';
 let first=true;
 const env={ALLOWED_ORIGINS:origin,PROVERB_MATERIALS:{fetch:async()=>new Response(first?'[]':data)}};
 const options={native:{},content:{},index:{[id]:meta},searchIndex:[{file:root+name,sha:digest}],
  fetchFile:async file=>{assert.equal(file,root+name);return call(name,env);}};
 const reader=createEditionLoader(options);
 await assert.rejects(reader.prepareSearch(),/Outdated content/);
 assert.equal(reader.searchReady(),false);
 first=false;
 await reader.prepareSearch();
 assert.deepEqual(reader.searchRows(id),rows);
 assert.throws(()=>createEditionLoader({...options,index:{[id]:{...meta,file:'unknown/'+meta.file}}}),/Invalid edition/);
});
