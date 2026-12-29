// Build one lookup for the complete history of content-addressed recordings.
// The uploader creates each published-index.json only after R2 readback.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const prefix='assets/proverb-system/kokoro/v1/';
const hex=s=>/^[a-f0-9]+$/.test(s);
export function mergePublishedPacks(sources,lessons) {
  assert(sources.length>0);
  const packs=[],entries={},packIds=new Map();
  for(const idx of sources){
    assert.equal(idx.audioPathPrefix,prefix);
    assert.equal(idx.meta.r2UploadComplete,true,'A readback-verified index is required');
    let count=0;
    for(const [shard,group] of Object.entries(idx.entries)){
      assert(hex(shard)&&shard.length===2);
      const output=entries[shard]??={};
      for(const [suffix,row] of Object.entries(group)){
        assert(hex(suffix)&&suffix.length===22);
        assert(Array.isArray(row)&&[2,3].includes(row.length));
        const [offset,bytes,id]=row;
        if(row.length===3)assert(Number.isSafeInteger(id)&&id>=0);
        const pack=idx.packs[row.length===3?id:shard];
        assert(typeof pack?.sha256==='string'&&pack.sha256.length===64&&hex(pack.sha256));
        const name=pack.key.slice(prefix.length);
        assert(pack.key.startsWith(prefix)&&['packs/batch-'+pack.sha256.slice(0,32)+'.bin',
          'packs/'+shard+'-'+pack.sha256.slice(0,24)+'.bin'].includes(name));
        assert(Number.isSafeInteger(pack.size)&&Number.isSafeInteger(offset)&&Number.isSafeInteger(bytes));
        assert(offset>=0&&bytes>1000&&offset+bytes<=pack.size);
        count++;
        // If a line occurs in more than one edition, retain its first published recording.
        if(output[suffix])continue;
        if(!packIds.has(pack.key)){
          packIds.set(pack.key,packs.length);
          packs.push(pack);
        }
        const packId=packIds.get(pack.key);
        assert.deepEqual(packs[packId],pack);
        output[suffix]=[offset,bytes,packId];
      }
    }
    assert.equal(count,idx.meta.entryCount);
  }
  assert(lessons.length);
  const ids=new Set();
  let clipCount=0;
  for(const lesson of lessons){
    assert(!ids.has(lesson.id));
    ids.add(lesson.id);
    const scripts={model:lesson.guide.model.en,readAloud:lesson.guide.readAloud.en,
      ...Object.fromEntries(lesson.items.map(q=>[q.id,q.promptEn]))};
    assert.deepEqual(Object.keys(lesson.kokoro).sort(),Object.keys(scripts).sort());
    for(const [key,line] of Object.entries(scripts)){
      const ref=lesson.kokoro[key];
      assert.equal(ref.text,line);
      assert.match(ref.file,/^[a-f0-9]{24}\.mp3$/);
      assert(entries[ref.file.slice(0,2)]?.[ref.file.slice(2,-4)],lesson.id+' '+key+' missing');
      ++clipCount;
    }
  }
  const entryCount=Object.values(entries).reduce((n,a)=>n+Object.keys(a).length,0);
  const meta={clipCount,entryCount,lessonCount:ids.size,packCount:packs.length,r2UploadComplete:true,
    totalBytes:packs.reduce((n,x)=>n+x.size,0)};
  return {audioPathPrefix:prefix,entries,meta,packs};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [stage,output,...indexes]=process.argv.slice(2);
  assert(stage&&output&&indexes.length);
  const load=name=>JSON.parse(fs.readFileSync(name,'utf8'));
  const {PROVERB_EDITIONS}=await import(pathToFileURL(path.resolve(stage,'proverb-edition-index.mjs')));
  const lessons=Object.values(PROVERB_EDITIONS).map(m=>load(path.resolve(stage,m.file)));
  const idx=mergePublishedPacks(indexes.map(load),lessons);
  fs.writeFileSync(output,JSON.stringify(idx)+'\n');
  console.log(idx.meta);
}
