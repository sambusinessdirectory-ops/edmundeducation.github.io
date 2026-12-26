// Check the presentation separately from the CDN payload. The optional report
// contains only coordinates, counts and authored labels. It never embeds exam text.
import assert from 'node:assert/strict';
import {prepare,expand,blocks,label} from '../../reading-motion/course.mjs';
import {fieldScenes,fieldContent} from '../../reading-motion/field.mjs';
import {studyAt,studyContent} from '../../reading-motion/study.mjs';

const expected=[1,3,1,1,2,1,1,4,1,1,3,1,1,1,1,1,1,1,1,1,4];
const count=(html,regexp)=>[...html.matchAll(regexp)].length;
function coordinates(ctx,html){
  const ids=new Set(Array.from(html.matchAll(/data-source="(\d+)\.(\d+)"/g),m=>{
    const [p,i]=m.slice(1).map(Number);
    assert(ctx.lines[p-1]?.[i]?.zh,'Missing translation '+m[0]);
    return label(p)+' · '+(i+1);
  }));
  return [...ids];
}
export function verifyEvidence({article,analysis,course,hash}){
  const steps=[],activities=[];
  let worked=0,citations=0,checked=0;
  const mappedPages=new Set();
  for(const q of article.questions){
    const number=q.number;
    const ctx=prepare({article,analysis,course,number});
    const stops=fieldScenes(ctx);
    const start=activities.length;
    assert.equal(stops.length,expected[number-22],'missing stop Q'+number);
    for(const s of stops){
      const name='Q'+number+' activity '+(s.i+1);
      assert.equal(studyAt(ctx,s.detail).stop,s.i,'wrong destination '+name);
      assert.equal(s.page,ctx.scenes[s.detail].page);
      const open=fieldContent(ctx,s,null),demo=fieldContent(ctx,s,[-1]);
      const passages=coordinates(ctx,demo);
      assert(passages.length&&coordinates(ctx,open).length,name+' lacks a source');
      assert(!/class="reason"|class="target hit|data-origin=|data-land=/.test(open),'early answer '+name);
      assert(demo.includes('class="reason"')&&demo.includes('data-action="show-proof"'),name);
      assert.equal(count(demo,/class="target hit/g),s.count,'answer count '+name);
      const keys=Array.from(demo.matchAll(/class="target hit[^"]*" data-field="(\d+)"/g),m=>Number(m[1]));
      assert.equal(new Set(keys).size,s.count,name);
      const predicted=fieldContent(ctx,s,keys);
      assert.equal(count(predicted,/class="target hit/g),s.count,'prediction mismatch '+name);
      assert(!predicted.includes('class="target miss'),name);
      const ids=[...demo.matchAll(/data-origin="([^"]+)"/g)].map(m=>m[1]);
      assert.equal(new Set(ids).size,ids.length,name);
      for(const [,key] of demo.matchAll(/data-land="([^"]+)"/g))assert(ids.includes(key),name+' → '+key);
      for(const [,v] of open.matchAll(/data-field="(\d+)"/g)){
        const trial=fieldContent(ctx,s,[+v]);
        // The translation is the author's text. Apply the house style to new guidance.
        const guidance=trial.slice(trial.indexOf('<div class="reason"'));
        assert(!/NaN|undefined/.test(trial)&&!/不是[^<>]*而是/.test(guidance),'invalid activity '+name);
        checked++;
      }
      activities.push({id:activities.length+1,number,operation:s.section,title:s.title,passages,
        detail:s.detail+1,page:s.page,choices:s.count});
    }
    ctx.scenes.forEach((s,pos)=>{
      const route=studyAt(ctx,pos),html=studyContent(ctx,s,pos,null);
      assert(stops[route.stop],'unmapped step '+number+'#'+pos);
      assert(!/undefined|NaN/.test(html),s.title);
      assert(expand(s.page).every(v=>ctx.pages.includes(v)));
      expand(s.page).forEach(v=>mappedPages.add(v));
      if(s.mode==='seek'||s.mode==='quiz')assert(!/class="word right|class="right"|class="reference-line"/.test(html));
      if(s.p)assert(s.en&&s.zh,label(s.p));
      if(route.evidence.length){
        worked++;
        citations+=route.evidence.length;
        assert.equal(count(html,/class="reference-line"/g),route.evidence.length);
      }
      steps.push({number,step:pos+1,mode:s.mode,title:s.title,pages:s.page,
        activity:start+route.stop+1,citations:s.p?[label(s.p)]:coordinates(ctx,html)});
    });
  }
  const expectedPages=analysis.questions.flatMap(q=>q.pages);
  assert.deepEqual([...mappedPages].sort((a,b)=>a-b),expectedPages);
  const pages=[...analysis.supplementaryPages.slice(1),...expectedPages];
  assert.deepEqual(pages,Array.from({length:209},(_,i)=>i+2));
  const book=pages.flatMap(p=>blocks(analysis.pages[p-1]));
  assert.equal(book.length,938);
  assert.equal(activities.length,32);assert.equal(steps.length,367);
  assert.equal(course.guide.length,85);
  return {article:article.id,revision:hash,summary:{questions:article.questions.length,
    activities:activities.length,detailed:steps.length,guide:course.guide.length,worked,citations,
    choicesRendered:checked,pages:pages.length,sourceSections:book.length},activities,steps};
}
