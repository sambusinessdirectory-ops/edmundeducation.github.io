import assert from 'node:assert/strict';
import test from 'node:test';
import {stagesFor,shuffled} from '../proverb-curation-core.mjs';
import {createPlayback,clipURL} from '../proverb-playback.mjs';

test('the exercise label follows the visible count, including local extensions',()=>{
  for(const n of [12,30,60]){
    const stages=stagesFor({items:Array(n)});
    assert.equal(stages.at(-1)[1],n+' 題練習');
    assert.deepEqual(stages.map(x=>x[0]),[1,2,3,5,6,7,8]);
  }
});

test('balance all four positions without key or text access across the full expansion',()=>{
  for(let n=4;n<=1205;n++){
    const counts=Array.from({length:4},()=>Array(4).fill(0));
    const columns=['','','',''];
    for(let i=1;i<=30;i++){
      const id='proverb-'+String(n).padStart(2,'0')+'-q'+String(i).padStart(2,'0');
      const opts=[0,1,2,3].map(index=>({correct:index===0,text:'word '+index}));
      const order=shuffled(opts,id).map(x=>x.sourceIndex);
      assert.equal(new Set(order).size,4,id);
      assert.deepEqual(shuffled(opts.map(o=>({correct:!o.correct,text:'another'})),id).map(o=>o.sourceIndex),order);
      order.forEach((src,pos)=>counts[src][pos]++);
      order.forEach((src,pos)=>columns[pos]+=src);
      if(n>12||i>12)assert(!columns.some(s=>/(.)\1{3}$/.test(s)),'repeated option position '+id);
    }
    assert(counts.flat().every(x=>x>=6&&x<=9),'lesson '+n+' distribution '+counts);
  }
});

const clip={text:'The exact model.',file:'af4123456789012345678901.mp3'};
function setup(){
  const audios=[],voices=[];
  const env={Audio:class{
    constructor(){audios.push(this)}
    play(){this.onplaying();return Promise.resolve()}
    pause(){this.paused=true}
    removeAttribute(){this.src=''}
    load(){}
  },SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
  speechSynthesis:{speak(u){voices.push(u);u.onstart()},cancel(){}}};
  const p=createPlayback(env),status={textContent:''};
  return {env,p,status,voices,audios,start:(s=clip.text)=>p.play({clip,text:s,status})};
}
test('Kokoro plays the approved line, stops on navigation and ignores stale events',()=>{
  assert.match(clipURL(clip,clip.text),/\/af\/af4123456789012345678901\.mp3$/);
  assert.equal(clipURL({...clip,file:'../other.mp3'},clip.text),null);
  const {start,voices,audios,p,status}=setup();
  start();start();assert(audios[0].paused);audios[0].onerror();
  assert.equal(voices.length,0);assert.match(status.textContent,/正在播放/);
  p.stop();assert(audios[1].paused);audios[1].onended();assert.equal(status.textContent,'');
});
test('no stale audio after a text change, no double fallback on a network error',()=>{
  const {start,env,voices,audios,p,status}=setup();
  start('New line.');assert.equal(audios.length,0);assert.equal(voices[0].text,'New line.');
  assert.equal(voices[0].lang,'en-GB');assert.equal(voices[0].rate,.88);
  start();audios[0].onerror();audios[0].onerror();assert.equal(voices.length,2);
  p.stop();delete env.speechSynthesis;start('New line.');assert.match(status.textContent,/自行朗讀/);
});

import {COMPASS_VERSION,registerCompassEditions,compassVersionFor,compatibleCompassAttempt,compassStorageKey,readCompassCache,writeCompassCache,applyCompassAnswer,reviewedOriginalCount,hydrateCompassSelections,replayPending} from '../proverb-compass-progress.mjs';

test('12-question attempts and pending choices cannot become 30-question credit',()=>{
 const id='proverb-04',owner='student:A',entries=new Map();
 const disk={getItem:key=>entries.get(key),setItem:(key,v)=>entries.set(key,v)};
 const old={id,version:COMPASS_VERSION,scoredCount:12},next={id,version:'2026-12-29.1',scoredCount:30};
 const oldAttempt={lessonId:id,totalCount:12,lessonVersion:'1'};
 registerCompassEditions({[id]:old});
 const oldKey=compassStorageKey(owner,id),stableKey=compassStorageKey(owner,'proverb-01');
 assert(compatibleCompassAttempt(old,oldAttempt));
 writeCompassCache(disk,owner,id,{pending:{'proverb-04-q01':{index:1}},selections:{'proverb-04-q01':1}});
 registerCompassEditions({[id]:next});
 assert.equal(compassVersionFor(id),next.version);
 assert.notEqual(compassStorageKey(owner,id),oldKey);
 assert.equal(compassStorageKey(owner,'proverb-01'),stableKey);
 assert.deepEqual(readCompassCache(disk,owner,id).pending,{});
 assert(!compatibleCompassAttempt(next,oldAttempt));
 assert(!compatibleCompassAttempt(next,{...oldAttempt,totalCount:30}));
 assert(!compatibleCompassAttempt(next,{...oldAttempt,lessonVersion:next.version}));
 assert(compatibleCompassAttempt(next,{...oldAttempt,totalCount:30,lessonVersion:next.version}));
 const q={number:1,id:id+'-q01',options:['yes','no','other','almost'].map((text,i)=>({text,correct:i===0}))};
 next.items=[q];
 const make=()=>({lessonId:id,correctIds:[],questionState:{}});
 const exercise=make();
 applyCompassAnswer(exercise,q,q.options[0]);
 assert.equal(exercise.questionState[q.id].curationVersion,next.version);
 assert.equal(reviewedOriginalCount(next,exercise),1);
 const cache={pending:{[q.id]:{index:shuffled(q.options,q.id).findIndex(o=>o.correct)}},selections:{}};
 writeCompassCache(disk,owner,id,cache);
 assert.deepEqual(readCompassCache(disk,'student:B',id).pending,{});
 const restored=make();replayPending(next,restored,readCompassCache(disk,owner,id));
 assert.equal(reviewedOriginalCount(next,restored),1);
 restored.questionState[q.id].curationVersion=old.version;
 assert.equal(reviewedOriginalCount(next,restored),0);
 assert.deepEqual(hydrateCompassSelections(next,restored,cache),{});
 registerCompassEditions({[id]:old});
 assert.deepEqual(readCompassCache(disk,owner,id).pending,{[q.id]:{index:1}});
});
