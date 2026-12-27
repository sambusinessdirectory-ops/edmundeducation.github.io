// Run against the unmodified, range-enabled B1 reader. Set JOURNEY=1 for full audio playback.
const pw=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.env.B1_URL||'http://127.0.0.1:8878/paper3/2018-b1/';
const out=process.env.B1_OUT;
if(out)fs.mkdirSync(out,{recursive:true});
async function run(engine,rate){
  const browser=await pw[engine].launch({headless:true});
  const id=(process.env.AUDIBLE?"decoded-":process.env.INTERACTIONS?"interactive-":"")+engine+'-'+rate,errors=[],log=[];
  try{
    const page=await browser.newPage({viewport:{width:1680,height:1030}});
    page.on('pageerror',e=>{errors.push(e.message);console.warn(id,e.message);});
    await page.goto(base+'?curation=1&stage=3');
    const click=s=>page.locator(s).click({timeout:45000});
    const evaluate=(f,v)=>page.evaluate(f,v);
    const shot=async name=>out&&page.screenshot({path:out+'/'+id+'-'+name+'.png'});
    const status=()=>evaluate(()=>{
      const a=document.querySelector('audio'),stage=B1.stages[3],state=B1.state.data[3],c=B1.current().cue;
      return {clock:state.clock,heard:state.heard,paused:a.paused,t:a.currentTime,id:B1.current().id,rate:a.playbackRate,
        next:!document.querySelector('#b1-next').disabled,active:document.querySelector('.b1s3-turn.is-current')?.id,
        answer:c && stage.source(c.target).classList.contains('is-answer'),
        values:[...document.querySelectorAll('#page-3 textarea')].map(e=>e.value)};
    });
    const cues=await evaluate(()=>B1.listening.cues.map(c=>({...c,row:B1.listening.byRecord[c.target].id})));
    assert.equal(cues.length,20);
    assert.equal(cues[0].playbackStart,0);assert.equal(cues.at(-1).endpoint,422.65);
    for(const [i,c] of cues.entries()){
      if(i)assert.equal(c.playbackStart,cues[i-1].endpoint);
      assert(c.sourceStart>=c.playbackStart && c.sourceEnd<=c.endpoint,c.id);
    }
    const before=await status();
    assert.equal(before.paused,true);assert(!before.next);assert.deepEqual(before.values,Array(5).fill(''));
    assert.equal(before.clock.playhead,0);assert.equal(before.heard.length,0);
    assert.equal(await page.locator('audio').count(),1);
    assert.equal(await page.locator('.b1s3-turn.is-reached').count(),0);
    assert.equal(await page.locator('#b1s3-pins button').count(),20);
    await page.selectOption('#b1s3-rate',String(rate));
    await shot('entry');
    const waitDone=async c=>{
      await page.waitForFunction(id=>B1.state.data[3].clock?.done && B1.current().id===id,c.id,
        {timeout:Math.ceil(1000*(c.endpoint-c.playbackStart)/rate)+50000}).catch(async e=>{ console.error(id,await status()); throw e; });
      const s=await status();
      assert.equal(s.id,c.id);assert(s.next&&s.paused&&s.answer&&s.heard.includes(c.id),JSON.stringify(s));
      assert.equal(s.active,c.row);assert.equal(s.clock.playhead,c.endpoint);
      assert(Math.abs(s.t-c.endpoint)<.09,c.id+' at '+s.t);
      assert.equal(s.rate,rate);
      for(let f=1;f<=5;f++){
        const exact=cues.slice(0,c.number).filter(q=>q.field==='3-'+f&&q.note).map(q=>q.note).join('\n');
        assert.equal(s.values[f-1],exact);
      }
      log.push({id:c.id,number:c.number,t:s.t,start:c.playbackStart,endpoint:c.endpoint,field:c.field,note:c.note,turn:s.active});
      console.log(id,c.number,s.t,c.key);
      if(out)fs.writeFileSync(out+'/'+id+'.json',JSON.stringify(log,null,2));
    };
    if(process.env.JOURNEY){
      const from=Number(process.env.START||1)-1;
      if(from)await evaluate(i=>B1.go(3,i),from);
      for(const c of cues.slice(from,Number(process.env.LIMIT||20))){
        const s=await status();
        assert(!s.next && s.paused && s.clock.playhead===c.playbackStart);
        await click('#b1s3-play');
        await waitDone(c);
        if(c.number===1||c.number===14)await shot('cue'+c.number);
        await click('#b1-next');
      }
    }
    if(process.env.AUDIBLE){
      const result=[];
      for(const n of [0,15]){
        // WebKit can leave samples from its first media-source graph queued on a seek.
        // Use an independent fresh graph at each point so captured windows cannot mix.
        await page.reload();
        await evaluate(async()=>{
        const audio=document.querySelector('audio');
        const ac=new AudioContext();await ac.resume();
        const original=await ac.decodeAudioData(await (await fetch(audio.src)).arrayBuffer());
        const sequential=original.getChannelData(0),size=512;
        const rms=block=>Math.sqrt(block.reduce((s,v)=>s+v*v,0)/block.length);
        const energy=[];
        for(let i=0;i<sequential.length-size;i+=size)energy.push(rms(sequential.subarray(i,i+size)));
        const src=ac.createMediaElementSource(audio),proc=ac.createScriptProcessor(size,1,1);
        const trace=[];
        src.connect(proc);proc.connect(ac.destination);
        proc.onaudioprocess=e=>{
          const pcm=e.inputBuffer.getChannelData(0);
          e.outputBuffer.getChannelData(0).set(pcm);
          trace.push(rms(pcm));
        };
        const correlation=(j,len,start)=>{
          let x=0,y=0,z=0;
          for(let i=0;i<len;i++){
            const u=trace[start+i],v=energy[j+i];x+=u*u;y+=v*v;z+=u*v;
          }
          return z/Math.sqrt(x*y||1);
        };
        window.auditSamples={ac,energy,trace,correlation,size};
      });
        await evaluate(n=>{
          const {trace}=window.auditSamples;

          const c=B1.listening.cues[n];
          const slider=document.querySelector('#b1s3-time');
          slider.value=c.endpoint-4;
          slider.dispatchEvent(new Event('input',{bubbles:true}));
          trace.length=0;
        },n);
        await click('#b1s3-play');
        result.push(await evaluate(async n=>{
          const {trace,ac,energy,correlation,size}=window.auditSamples;
          const c=B1.listening.cues[n];
          for(let i=0;i<150 && !B1.state.data[3].clock.done;i++)await new Promise(resolve=>setTimeout(resolve,50));
          await new Promise(resolve=>setTimeout(resolve,170));
          const start=trace.findIndex(v=>v>.002),len=trace.findLastIndex(v=>v>.002)+1-start;
          const hz=ac.sampleRate/size;
          // Match the actual output envelope against the complete sequential decode,
          // independently of the time reported by the active media element.
          let best=0,offset=0;
          if(start>=0)for(let i=0;i<energy.length-len;i++){
            const c=correlation(i,len,start);
            if(c>best){best=c;offset=i;}
          }
          return {key:c.key,words:c.quote,source:c.target,field:c.field,
            exact:B1.stages[3].note(c.key)?.textContent,endpoint:c.endpoint,
            decodedStart:offset/hz,decodedFinalSpeech:(offset+len)/hz,score:best,len};
        },n));
        await evaluate(()=>window.auditSamples.ac.close());
      }
      console.log(id,'audible',result);
      if(out)fs.writeFileSync(out+'/'+id+'-decoded.json',JSON.stringify(result,null,2));
      for(const r of result){
        // The first non-silent decoded block must map to the requested passage.
        // The capture must include the answer through the end of its voiced syllables.
        assert(r.exact && r.score>.85 && Math.abs(r.decodedStart-(r.endpoint-4))<.30,JSON.stringify(r));
        assert(r.decodedFinalSpeech>r.endpoint-.30,JSON.stringify(r));
        if(r.decodedFinalSpeech>r.endpoint+.30)console.warn(id,'extra buffered samples in Web Audio capture',r.decodedFinalSpeech-r.endpoint);
      }
    }
    if(process.env.INTERACTIONS){
      const seek=t=>evaluate(v=>{
        const bar=document.querySelector('#b1s3-time');
        bar.value=v;
        bar.dispatchEvent(new Event('input',{bubbles:true}));
      },t);
      const go=i=>evaluate(i=>B1.go(3,i),i);
      const near=async c=>{
        await seek(c.endpoint-1.7);
        await click('#b1s3-play');
        await waitDone(c);
      };
      const restore=async()=>{
        const a=await status();
        await page.reload();
        const b=await status();
        assert.equal(b.id,a.id);
        assert.equal(b.paused,true);assert.equal(b.next,a.next);
        assert.deepEqual(b.values,a.values);
        assert.deepEqual(b.heard,a.heard);
        assert(Math.abs(b.clock.playhead-a.clock.playhead)<.27);
      };
      await click('#b1s3-pins-button');
      assert.equal(await page.locator('#b1s3-pins button:visible').count(),20);
      await click('#b1s3-pins-button');
      await click('#b1s3-lang');
      await seek(5.99);
      assert.equal(await page.locator('.b1s3-copy [data-record="audio-039"]').first().evaluate(e=>getComputedStyle(e).textDecorationLine),'line-through');
      assert.equal(await page.locator('.b1s3-speaker:visible').first().evaluate(e=>getComputedStyle(e).textDecorationLine),'none');
      await shot('bilingual');
      await click('#b1-light');
      await shot('spotlight');
      await click('#b1-light');
      await seek(54.7);await click('#b1s3-play');
      await page.waitForFunction(()=>document.querySelector("audio").currentTime>55.2);
      await click('#b1s3-play');
      const paused=await status();
      assert(!paused.next && paused.paused && paused.t>55.2);
      await restore();
      await click('#b1s3-play');await waitDone(cues[0]);
      await restore();
      await click('#b1s3-replay');await click('#b1s3-replay');
      assert((await status()).t<1);
      await click('#b1s3-play');
      await seek(cues[9].endpoint-3);
      assert.equal((await status()).id,cues[9].id);
      await restore();
      await click('#b1s3-play');
      await page.waitForTimeout(420);
      await click('#b1-prev');
      const prev=await status();
      assert(prev.paused && prev.id===cues[8].id && prev.clock.playhead===cues[8].playbackStart);
      assert.equal(prev.values[2],'');
      await page.locator('#b1s3-list').evaluate(e=>{
        e.dispatchEvent(new WheelEvent('wheel',{deltaY:-50}));e.scrollTop=0;
      });
      await click('#b1s3-play');await page.waitForTimeout(310);await click('#b1s3-play');
      assert.equal(await page.locator('#b1s3-follow').getAttribute('aria-pressed'),'false');
      assert.equal(await page.locator('#b1s3-list').evaluate(e=>e.scrollTop),0);
      await click('#b1s3-follow');
      for(const c of cues.slice(1))await near(c);
      await restore();
      await click('#b1-next');
      assert.equal(await evaluate(()=>B1.current().record),'audio-001');
      await click('#b1s3-play');
      await page.waitForFunction(()=>document.querySelector('#b1s3-status').textContent==='本段已完',null,{timeout:18000});
      assert((await status()).paused);
      assert((await evaluate(()=>document.querySelector('audio').src)).endsWith('exam-directions.mp3'));
      await go(20+235);await shot('review');
      await click('#b1s3-replay');await page.waitForTimeout(360);await click('#b1s3-play');
      assert((await status()).t>316);
      await go(315);
      assert(!await page.locator('#b1s3-player').isVisible());
      const fields=page.locator('#page-3 textarea');
      const first=await fields.first().inputValue();
      await fields.first().fill(first+'\nMy own note.');
      await fields.first().blur();
      await page.reload();
      assert.equal(await fields.first().inputValue(),first+'\nMy own note.');
      await go(0);
      assert.equal(await fields.first().inputValue(),'My own note.');
      await evaluate(()=>B1.go(4,0));
      assert.equal(await fields.first().inputValue(),first+'\nMy own note.');
      await evaluate(()=>B1.go(3,0,'stage'));
      assert.equal(await fields.first().inputValue(),'My own note.');
      await seek(200.5);
      const midway=await status();
      await evaluate(()=>B1.go(2,0));await evaluate(()=>B1.go(3,B1.index(3),'stage'));
      const back=await status();assert.deepEqual(back.clock,midway.clock);assert(back.paused);
      await go(0);
      for(const width of [1250,960,390]){
        await page.setViewportSize({width,height:860});await page.waitForTimeout(125);await shot('width'+width);
        assert(await evaluate(()=>document.querySelector('#b1s3-player').getBoundingClientRect().right<=innerWidth));
      }
    }
    assert.deepEqual(errors,[]);
    console.log(id,'PASS',log.length);
  }finally{await browser.close();}
}
const engines=process.argv.slice(2);
Promise.allSettled((engines.length?engines:['chromium:1']).map(s=>{const [name,rate]=s.split(':');return run(name,Number(rate||1));})).then(results=>{
  for(const r of results)if(r.status==='rejected'){console.error(r.reason);process.exitCode=1;}
});
