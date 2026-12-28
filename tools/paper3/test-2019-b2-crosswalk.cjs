'use strict';
// Optional argument: the supplied 2019 B2 Fact Line V2.1 Markdown file.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{}};
for(const file of ['curation-lessons','source-units']){
 const script=fs.readFileSync(path.join(__dirname,'../../paper3/2019-b2',file+'.js'),'utf8');
 vm.runInNewContext(script,ctx);
}
const {EDMUND_2019_B2_LESSONS:{print,voice,writing},EDMUND_2019_B2_SOURCE_UNITS:{units}}=JSON.parse(JSON.stringify(ctx.window));
assert.equal(units.length,420);
assert.equal(new Set(units.map(u=>u.id)).size,420);
if(process.argv[2]){
 const lines=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/);
 for(const u of units){
   const first=u.analysisLine-1;
   assert.match(lines[first],/^### /,u.id);
   let last=first+1;
   while(last<lines.length&&lines[last]!=='---'&&!/^### /.test(lines[last]))last++;
   const fields=lines.slice(first,last).filter(s=>/^- \*\*[^*]+：\*\* /.test(s)).map(s=>s.replace(/^- \*\*[^*]+：\*\* /,'').trimEnd());
   assert.deepEqual(fields,['says','use','reason','treatment'].map(k=>u.prompts[k]),u.id);
 }
 console.log('All 1,680 teacher fields match the supplied authority.');
}
const distinct=a=>[...new Set(a)].sort();
assert.equal(print.length,279);
assert.deepEqual(distinct(print.flatMap(r=>r.ids)),units.slice(89,303).map(u=>u.id.slice(-5)));
assert.equal(Object.keys(voice.cues).length,107);
assert.deepEqual(Object.keys(voice.links).sort(),units.slice(303).map(u=>u.id.slice(-5)));
assert.equal(voice.links.U0373.cue,'C070');
assert.equal(voice.links.U0413.cue,'C098');
assert.equal(voice.links.U0416.end,voice.links.U0417.start);
assert.deepEqual([8,9,10].map(t=>voice.reviews.filter(r=>r.task===t).length),[8,0,8]);
for(const r of voice.reviews){
 assert.equal(voice.notes[r.noteId].filter(n=>n===r.note).length,1,r.id);
 for(const turn of r.turns){
  const cue=voice.cues[turn.cue];
  assert.equal(cue.speaker,turn.speaker);
  assert.ok(cue.text.includes(turn.text));
  assert.ok(r.spans.some(s=>s.start<=turn.start&&turn.start<turn.end&&turn.end<=s.end));
 }
 for(const id of r.useIds){
  const t=r.turns.filter(t=>t.ids.includes(id));
  assert.equal(t.length,1,id);
  assert.equal(t[0].cue,voice.links[id].cue,id);
 }
}
const {bank,models}=writing;
const uses=models.flatMap(m=>m.uses.map(u=>({...u,task:m.task})));
assert.equal(bank.length,112);
assert.equal(uses.length,111);
assert.equal(distinct(uses.map(r=>r.id)).length,105);
const spare=bank.filter(b=>!uses.some(u=>u.task===b.task&&u.id===b.id));
assert.equal(spare.length,7);
assert.ok(spare.every(b=>b.kind!=='fact'&&b.note));
const podcast=distinct(uses.filter(u=>voice.links[u.id]).map(u=>u.id));
assert.equal(podcast.length,28);
assert.deepEqual(distinct(voice.reviews.flatMap(r=>r.useIds)),podcast);
const facts=distinct(bank.filter(b=>b.kind==='fact'&&podcast.includes(b.id)).map(b=>b.key));
assert.equal(facts.length,21);
assert.deepEqual(distinct(voice.reviews.flatMap(r=>r.bankIds)),facts);
assert.deepEqual([8,9,10].map(t=>distinct(bank.filter(b=>b.kind==='fact'&&b.task===t).map(b=>b.key)).length),[30,16,25]);
assert.equal(models.filter(m=>m.kind==='heading').length,4);
assert.equal(models.filter(m=>m.kind==='sentence').length,36);
assert.equal(models.flatMap(m=>m.phrases).length,115);
assert.equal(models.flatMap(m=>m.facts).length,84);
console.log('2019 B2 source, voice, bank and writing checks passed.');
