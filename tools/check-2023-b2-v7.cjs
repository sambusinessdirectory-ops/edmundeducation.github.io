// V7 Paper 3 release gate. Pass a local or public 2023 B2 curation URL.
const { chromium, firefox, webkit } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');

const url = process.argv[2] || pathToFileURL(path.resolve(__dirname,'../paper3/2023-b2/curation/index.html')).href+'?curation=1';
const evidenceDir = process.env.PAPER3_EVIDENCE_DIR || '';

async function auditEntryLaunch(page){
  if(!/^https?:/.test(url))return;
  const source=new URL(url),entry=new URL('/paper3/2023-b2/',source);
  const release=source.searchParams.get('release');
  if(release)entry.searchParams.set('release',release);
  await page.goto(entry.href);
  const launch=page.locator('#curation-launch');
  await launch.waitFor();
  assert.equal(await launch.innerText(),'✦ Super Curation');
  assert.equal(await launch.getAttribute('aria-label'),'開啟 2023 B2 Super Curation');
  const style=await launch.evaluate(button=>({
    background:getComputedStyle(button).backgroundColor,
    color:getComputedStyle(button).color,
    visible:button.getBoundingClientRect().width>0&&button.getBoundingClientRect().height>0
  }));
  assert.deepEqual(style,{background:'rgb(23, 79, 68)',color:'rgb(255, 255, 255)',visible:true});
  await launch.click();
  await page.waitForURL(target=>target.pathname.endsWith('/paper3/2023-b2/curation/index.html')&&target.searchParams.get('curation')==='1');
  await page.locator('#curation-step-jump').waitFor();
}

async function fresh(page){
  await page.goto(url);
  await page.evaluate(()=>{try{localStorage.clear()}catch{}try{sessionStorage.clear()}catch{}});
  await page.reload();
  await page.locator('#curation-step-jump').waitFor();
}
async function enterPodcast(page){
  await page.locator('[data-chapter=podcast]').click();
  await page.locator('.curation-player[data-podcast-architecture="v7-continuous-single-owner"]').waitFor();
}
async function waitForAudio(page){
  await page.evaluate(()=>audio.readyState>=1?true:new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(new Error('meeting-track-8.mp3 metadata timeout')),15000);
    audio.addEventListener('loadedmetadata',()=>{clearTimeout(timer);resolve(true)},{once:true});audio.load();
  }));
  await page.waitForFunction(()=>Math.abs(audio.currentTime-425.8)<.15,null,{timeout:5000});
}
async function auditBoss(page){
  const result=await page.evaluate(()=>{
    const boss=rows.filter(row=>row.stage===0),page4=boss.filter(row=>row.leaf===4);
    const quotes=page4.map(row=>row.q).join('\n')+'\n'+nativePages23[3];
    jump23(rows.findIndex(row=>row.stage===0&&row.leaf===4));
    const page=document.querySelector('.native-reader-host').shadowRoot.querySelector('#page-4');
    const future=[...page.querySelectorAll('mark[data-step-index]')].filter(mark=>Number(mark.dataset.stepIndex)>i);
    return {
      count:boss.length,page4:page4.length,
      required:['Teen NetChef TV','William Puddle','Dante Cruz’s most recent email sets the scene','briefly describe the three courses staff should sign up for','Viewer’s Choice','draft of the storyboard for the video'].every(text=>quotes.includes(text)),
      futureHidden:future.every(mark=>!mark.classList.contains('is-revealed')&&getComputedStyle(mark).backgroundColor==='rgba(0, 0, 0, 0)'),
      synthetic:document.querySelectorAll('#notes23').length
    };
  });
  const message=JSON.stringify(result);assert(result.count>=16,message);assert(result.page4>=15,message);assert.equal(result.required,true,message);
  assert.equal(result.futureHidden,true,message);assert.equal(result.synthetic,0,message);
}
async function auditCumulativeStageEntry(page){
  const snapshot=()=>page.evaluate(()=>{
    const stageButtons=[...shell.querySelectorAll('.curation-stage-item')];
    const noteFields=[...document.querySelector('.native-reader-host').shadowRoot.querySelectorAll('.note-sheet textarea')];
    const stageRows=[0,1,2,3,4].map(stage=>rows.filter(row=>row.stage===stage));
    const positions=JSON.parse(readerStore23.getItem('cur23-v11-stage-positions')||'{}');
    return {
      active:rows[i].stage,
      done:stageButtons.map(button=>button.classList.contains('done')),
      rowCounts:stageRows.map(group=>group.length),
      completedRows:stageRows.map(group=>group.filter(row=>completed.has(key23(row))).length),
      cueTotal:cues.length,
      reviewTotal:reviewUnits23.length,
      completedCues:cues.filter(cue=>completed.has('cue:'+cue[0])).length,
      completedReviews:reviewUnits23.filter(unit=>completed.has(`review:${unit.turn}:${unit.part}`)).length,
      podcast:podcastController23.snapshot(),
      savedPodcast:JSON.parse(readerStore23.getItem('cur23-audioState')||'null'),
      notes:noteFields.map(field=>field.value),
      positions
    };
  });


  function noCredit(state,active){
    assert.equal(state.active,active);
    assert.deepEqual(state.rowCounts,[21,15,1,247,216]);
    assert.deepEqual(state.completedRows,[0,0,0,0,0]);
    assert.deepEqual(state.done,[false,false,false,false,false]);
    assert.equal(state.cueTotal,17);assert.equal(state.reviewTotal,151);
    assert.equal(state.completedCues,0);assert.equal(state.completedReviews,0);
    assert.equal(state.podcast.completedThrough,-1);
    assert.deepEqual(state.podcast.heardIds,[]);
    if(state.savedPodcast)assert.equal(state.savedPodcast.completedThrough,-1);
    assert.deepEqual(state.notes,['','','','','','']);
  }
  for(const [active,name] of ['boss','categorize','podcast','data','writing'].entries()){
    await fresh(page);
    const button=page.locator('[data-chapter='+name+']');
    assert.equal(await button.isEnabled(),true);
    await button.click();if(active===2)await waitForAudio(page);
    noCredit(await snapshot(),active);
    await page.reload();await page.locator('#curation-step-jump').waitFor();
    noCredit(await snapshot(),active);
    assert.equal(await page.locator('[data-chapter=writing]').isEnabled(),true);
    if(active===4){
      assert.equal(await page.locator('.curation-model-essay').count(),3);
      assert.equal(await page.locator('.curation-essay-unit.is-current').count(),1);
    }
  }
}
async function auditInitialPodcast(page){
  await waitForAudio(page);
  const state=await page.evaluate(()=>{
    const root=document.querySelector('.native-reader-host').shadowRoot,page3=root.querySelector('#page-3');
    const fields=[...page3.querySelectorAll('.note-sheet textarea')],headings=[...page3.querySelectorAll('.note-sheet .notes-form-body>h3')];
    const meta=window.podcastCueMetaV7;
    return {
      architecture:document.querySelector('#player')?.dataset.podcastArchitecture,
      transcriptArchitecture:document.querySelector('#trans')?.dataset.podcastArchitecture,
      audioConnected:audio.isConnected,audioMuted:audio.muted,audioVolume:audio.volume,audioSource:audio.currentSrc,
      playerCount:document.querySelectorAll('#player').length,transcriptCount:document.querySelectorAll('#trans').length,
      timelines:document.querySelectorAll('.curation-player-timeline').length,pins:document.querySelectorAll('.curation-player-pin').length,
      legacy:document.querySelectorAll('.seek-wrap,.pin-layer,#notes23').length,
      timeText:document.querySelector('#time')?.textContent,currentTime:audio.currentTime,
      cueIndex,done,completed:podcastController23.snapshot().completedThrough,
      cueProgress:E('count').textContent,
      revealed:document.querySelectorAll('#turns>.speech.is-revealed').length,
      strikes:document.querySelectorAll('#turns>.speech.curation-transcript-strike').length,
      currentSentences:document.querySelectorAll('#turns .curation-transcript-sentence.is-current').length,
      currentSentence:document.querySelector('#turns .curation-transcript-sentence.is-current')?.textContent||'',
      firstVisibleSentence:[...document.querySelectorAll('#turns .curation-transcript-sentence')].find(node=>node.getClientRects().length>0)?.textContent||'',
      greetingsVisible:[...document.querySelectorAll('#turns>.speech')].some(line=>getComputedStyle(line).display!=='none'&&line.textContent.includes('Thanks for joining us today')),
      sentenceCount:document.querySelectorAll('#turns .curation-transcript-sentence').length,
      follow:document.querySelector('#transcript-follow')?.getAttribute('aria-pressed'),
      structured:[...document.querySelectorAll('#turns>.speech')].every(line=>line.querySelector(':scope>.speaker')&&line.querySelector(':scope>.curation-transcript-copy')),
      turnCount:document.querySelectorAll('#turns>.speech').length,
      minCopyWidth:Math.min(...[...document.querySelectorAll('#turns>.speech>.curation-transcript-copy')].filter(node=>node.getClientRects().length>0).map(node=>node.getBoundingClientRect().width)),
      fieldIds:fields.map(field=>field.id),fieldValues:fields.map(field=>field.value),
      headingTasks:headings.filter(h=>h.classList.contains('curation-note-task')).map(h=>h.dataset.task),
      headingNoise:headings.filter(h=>h.classList.contains('curation-note-noise')).length,
      taskBadges:[...page3.querySelector('#notes-heading-william-video').querySelectorAll('.curation-note-task-badge')].map(node=>node.textContent),
      evidence:page3.querySelectorAll('.notes-evidence').length,
      evidenceOpen:[...page3.querySelectorAll('.notes-evidence')].filter(section=>section.open).map(section=>section.dataset.notesSection),
      evidenceLabels:[...page3.querySelectorAll('.notes-evidence>summary')].map(summary=>summary.textContent),
      togglePressed:document.querySelector('#pins')?.getAttribute('aria-pressed'),pinsHidden:document.querySelector('#ticks')?.hidden,
      coverage:{
        first:meta[0].playbackStart,last:meta.at(-1).end,
        contiguous:meta.every((cue,index)=>index===0?cue.playbackStart===425.8:Math.abs(cue.playbackStart-meta[index-1].end)<.001),
        sourceInside:meta.every(cue=>cue.sourceStart>=cue.playbackStart-.001&&cue.sourceEnd===cue.end),
        duration:meta.reduce((sum,cue)=>sum+cue.end-cue.playbackStart,0)
      }
    };
  });
  assert.equal(state.architecture,'v7-continuous-single-owner');assert.equal(state.transcriptArchitecture,'v7-continuous-single-owner');
  assert.equal(state.audioConnected,true);assert.equal(state.audioMuted,false);assert(state.audioVolume>=.99,state);assert.match(state.audioSource,/meeting-track-8\.mp3/);
  assert.equal(state.playerCount,1);assert.equal(state.transcriptCount,1);assert.equal(state.timelines,1);assert.equal(state.pins,17);assert.equal(state.legacy,0);
  assert.match(state.timeText,/^0:00 \/ 6:52/);assert(Math.abs(state.currentTime-425.8)<.15,JSON.stringify(state));assert.equal(state.cueIndex,0);assert.equal(state.done,false);assert.equal(state.completed,-1);
  assert.match(state.cueProgress,/1 \/ 17/);assert.doesNotMatch(state.cueProgress,/166/);
  assert.equal(state.revealed,0);assert.equal(state.strikes,0);assert.equal(state.currentSentences,1);assert.equal(state.currentSentence,"Hi everyone.");assert.equal(state.firstVisibleSentence,"Hi everyone.");assert.equal(state.greetingsVisible,true);assert.equal(state.sentenceCount,151);assert.equal(state.follow,'true');
  assert.equal(state.structured,true);assert.equal(state.turnCount,76);assert(state.minCopyWidth>180,state);
  assert.deepEqual(state.fieldIds,['notes-live-study-cook','notes-filming-schedule','notes-food-kinds','notes-william-video','notes-golden-sun','notes-viewers-choice']);
  assert(state.fieldValues.every(value=>value===''),state.fieldValues);assert.deepEqual(state.headingTasks,['AB','B','C']);assert.equal(state.headingNoise,3);
  assert.deepEqual(state.taskBadges,['Task A','Task B']);assert.equal(state.evidence,6);
  assert.deepEqual(state.evidenceOpen,[]);assert(state.evidenceLabels.every(label=>label==='顯示相關錄音內容'),state.evidenceLabels);
  assert.equal(state.togglePressed,String(!state.pinsHidden));
  assert.equal(state.coverage.first,425.8);assert.equal(state.coverage.last,838.79);assert.equal(state.coverage.contiguous,true);assert.equal(state.coverage.sourceInside,true);
  assert(Math.abs(state.coverage.duration-(838.79-425.8))<.01,state.coverage);
}
async function auditSentenceAlignment(page){
  const units=await page.evaluate(()=>{
    const units=podcastSentenceMetaV7.filter(unit=>unit.turn===38);
    return [units[0],units.at(-1)].map(unit=>({index:unit.index,text:unit.sentence,start:unit.start,end:unit.end}));
  });
  const matched=await page.evaluate(()=>podcastSentenceMetaV7.map(({start,end,speaker,sentence})=>({start,end,speaker,sentence})));
  assert(matched.every((row,i)=>row.start<row.end&&(!i||matched[i-1].end<=row.start)));
  for(const [text,speaker,start] of [['Sure.','Archie Li',461.08],['Oh, dear.','Winnie Tang',575.94],['Overtime pay?','Winnie Tang',638.6]]){
    const row=matched.find(item=>item.sentence===text);assert.equal(row.speaker,speaker);assert.equal(row.start,start);
  }
  assert(matched.some(row=>row.sentence.includes('Live, Study, Cook')));
  const samples=[];
  for(const unit of units){
    await page.evaluate(unit=>{podcastController23.seek((unit.start+unit.end)/2);podcastController23.paint();},unit);
    await page.waitForTimeout(250);
    samples.push(await page.evaluate(unit=>{
      const active=[...document.querySelectorAll('#turns .curation-transcript-sentence.is-current')],body=E('turns'),bodyRect=body.getBoundingClientRect(),activeRect=active[0]?.getBoundingClientRect(),style=active[0]&&getComputedStyle(active[0]);
      return {expectedIndex:unit.index,expectedText:unit.text,activeCount:active.length,actualIndex:Number(active[0]?.dataset.reviewIndex),actualText:active[0]?.textContent||'',visible:!!activeRect&&activeRect.bottom>bodyRect.top&&activeRect.top<bodyRect.bottom,background:style?.backgroundColor,boxShadow:style?.boxShadow,status:E('podcast-cue-status').textContent};
    },unit));
  }
  for(const sample of samples){assert.equal(sample.activeCount,1,sample);assert.equal(sample.actualIndex,sample.expectedIndex,sample);assert.equal(sample.actualText,sample.expectedText,sample);assert.equal(sample.visible,true,sample);assert.notEqual(sample.background,'rgba(0, 0, 0, 0)',sample);assert.notEqual(sample.boxShadow,'none',sample);assert.equal(sample.status.includes(sample.expectedText.slice(0,20)),true,sample);}
  await page.evaluate(()=>podcastController23.replay(0,false));
}
async function playCue(page,index){
  await page.evaluate(index=>{podcastController23.replay(index,false);audio.playbackRate=16;},index);
  const start=await page.evaluate(index=>({time:audio.currentTime,start:podcastCueMetaV7[index].playbackStart}),index);
  assert(Math.abs(start.time-start.start)<.08,start);
  await page.locator('#play').click();
  await page.waitForFunction(index=>window.podcastCueTransactions23.some(entry=>entry.index===index),index,{timeout:45000});
  await page.waitForFunction(()=>window.podcastTransactionV5===false,null,{timeout:10000});
  return page.evaluate(index=>window.podcastCueTransactions23.find(entry=>entry.index===index),index);
}
async function auditListeningJourney(page){
  await waitForAudio(page);
  await page.evaluate(()=>window.podcastCueTransactions23.length=0);
  const first=await playCue(page,0);
  assert.equal(first.destination,'notes-live-study-cook');assert.equal(first.text,'10 episodes');
  const firstState=await page.evaluate(()=>{
    const root=document.querySelector('.native-reader-host').shadowRoot;
    const body=document.querySelector('#turns'),source=body.querySelector('[data-id="18"]'),bodyRect=body.getBoundingClientRect(),sourceRect=source.getBoundingClientRect();
    const current=body.querySelector('.curation-transcript-sentence.is-current');
    return {value:root.querySelector('#notes-live-study-cook').value,follow:document.querySelector('#transcript-follow').getAttribute('aria-pressed'),done,completed:podcastController23.snapshot().completedThrough,revealed:document.querySelectorAll('#turns>.speech.is-revealed').length,currentTurn:current?.closest('.speech')?.dataset.id,currentText:current?.textContent,source:source.classList.contains('is-cue-source'),sourceVisible:sourceRect.bottom>bodyRect.top&&sourceRect.top<bodyRect.bottom};
  });
  assert.match(firstState.value,/10 episodes/);assert.equal(firstState.follow,'true');assert.equal(firstState.done,true);assert.equal(firstState.completed,0);assert(firstState.revealed>0);
  assert.equal(firstState.currentTurn,'18',firstState);assert.match(firstState.currentText,/finance department/);assert.equal(firstState.source,true,firstState);assert.equal(firstState.sourceVisible,true,firstState);

  const strike=await page.evaluate(()=>{
    const row=E('turns').querySelector('[data-id="6"]');
    return [getComputedStyle(row.querySelector('.curation-transcript-sentence')).textDecorationLine,
      getComputedStyle(row.querySelector('.translation')).textDecorationLine];
  });
  assert.deepEqual(strike,['line-through','none']);
  await page.locator('#transcript-translate').click();
  const translated=await page.evaluate(()=>({
    shown:document.querySelector('#trans').classList.contains('show-translation'),
    pressed:document.querySelector('#transcript-translate').getAttribute('aria-pressed'),
    translations:document.querySelectorAll('#turns>.speech>.curation-transcript-copy>.translation').length,
    structured:[...document.querySelectorAll('#turns>.speech')].every(line=>line.querySelector(':scope>.speaker')&&line.querySelector(':scope>.curation-transcript-copy')),
    visibleTranslations:[...document.querySelectorAll('#turns>.speech .translation')].filter(node=>getComputedStyle(node).display!=='none').length,
    sample:document.querySelector('#turns>.speech .translation')?.textContent
  }));
  assert.equal(translated.shown,true);assert.equal(translated.pressed,'true');assert.equal(translated.translations,76);assert.equal(translated.visibleTranslations,76);assert.equal(translated.structured,true);assert.match(translated.sample,/多謝/);
  await page.evaluate(()=>language.click());
  assert.equal(await page.locator('#turns>.speech>.curation-transcript-copy>.translation').count(),76);
  await page.locator('#transcript-translate').click();

  const endpoint=await page.evaluate(()=>{audio.playbackRate=1;return podcastCueMetaV7[0].end});
  await page.locator('#play').click();await page.waitForTimeout(250);
  const resumed=await page.evaluate(()=>({time:audio.currentTime,cueIndex,done,follow:document.querySelector('#transcript-follow').getAttribute('aria-pressed')}));
  assert.equal(resumed.cueIndex,1,resumed);assert.equal(resumed.done,false,resumed);assert.equal(resumed.follow,'true');assert(resumed.time>=endpoint-.03,resumed);assert(resumed.time<endpoint+3,resumed);
  await page.locator('#play').click();

  await page.evaluate(()=>{podcastController23.replay(1,false);const middle=(podcastCueMetaV7[1].playbackStart+podcastCueMetaV7[1].sourceStart)/2;podcastController23.seek(middle);podcastController23.persist()});
  const beforeReload=await page.evaluate(()=>({snapshot:podcastController23.snapshot(),note:document.querySelector('.native-reader-host').shadowRoot.querySelector('#notes-live-study-cook').value}));
  assert.equal(beforeReload.snapshot.j,1);assert.equal(beforeReload.snapshot.done,false);assert.equal(beforeReload.snapshot.completedThrough,0);
  await page.reload();await page.locator('.curation-player[data-podcast-architecture="v7-continuous-single-owner"]').waitFor();
  const afterReload=await page.evaluate(()=>({snapshot:podcastController23.snapshot(),note:document.querySelector('.native-reader-host').shadowRoot.querySelector('#notes-live-study-cook').value}));
  assert.equal(afterReload.snapshot.j,1);assert.equal(afterReload.snapshot.done,false);assert.equal(afterReload.snapshot.completedThrough,0);assert(Math.abs(afterReload.snapshot.time-beforeReload.snapshot.time)<.2,{beforeReload,afterReload});assert.match(afterReload.note,/10 episodes/);

  await page.locator('[data-chapter=categorize]').click();await page.locator('[data-chapter=podcast]').click();
  const afterReturn=await page.evaluate(()=>({snapshot:podcastController23.snapshot(),note:document.querySelector('.native-reader-host').shadowRoot.querySelector('#notes-live-study-cook').value}));
  assert.equal(afterReturn.snapshot.j,1);assert.equal(afterReturn.snapshot.completedThrough,0);assert.match(afterReturn.note,/10 episodes/);

  await page.evaluate(()=>{window.podcastCueTransactions23.length=0;podcastController23.replay(0,false)});
  const ledger=[];
  for(let index=0;index<17;index++){
    const transaction=await playCue(page,index);ledger.push(transaction);
    const expected=await page.evaluate(index=>({text:podcastCueMetaV7[index].text,destination:'notes-'+podcastCueMetaV7[index].field,end:podcastCueMetaV7[index].end,start:podcastCueMetaV7[index].playbackStart}),index);
    assert.equal(transaction.text,expected.text);assert.equal(transaction.destination,expected.destination);
    assert(Math.abs(transaction.audioTime-expected.end)<.08,{transaction,expected});assert.equal(transaction.playbackStart,expected.start);
    if(index===15){
      assert.deepEqual(await page.evaluate(()=>({cue:cueIndex+1,paused:audio.paused,confirmed:podcastController23.snapshot().heardIds.length})),{cue:16,paused:true,confirmed:16});
      await page.evaluate(()=>podcastController23.replay(16,false));
      const cue17Disclosure=await page.evaluate(()=>{
        const section=document.querySelector('.native-reader-host').shadowRoot.querySelector('[data-notes-section="viewers-choice"]');
        return {cue:cueIndex+1,open:section.open,label:section.querySelector('summary').textContent};
      });
      assert.deepEqual(cue17Disclosure,{cue:17,open:false,label:'顯示相關錄音內容'});
    }
  }
  assert.equal(new Set(ledger.map(entry=>entry.cueId)).size,17);
  const values=await page.evaluate(()=>Object.fromEntries([...document.querySelector('.native-reader-host').shadowRoot.querySelectorAll('.note-sheet textarea')].map(field=>[field.id,field.value])));
  assert.match(values['notes-live-study-cook'],/10 episodes/);assert.equal(values['notes-filming-schedule'],'Filming postponed until October');
  assert.match(values['notes-food-kinds'],/Main dishes[\s\S]*Desserts/);assert.match(values['notes-william-video'],/Flood[\s\S]*Social media training/);
  assert.match(values['notes-golden-sun'],/Burnt toast[\s\S]*Fire safety training/);assert.match(values['notes-viewers-choice'],/Viewer’s Choice[\s\S]*Fully live/);
  await page.evaluate(()=>{
    safePodcastWriteV4('cur23-reader-note:3-2',[
      'Filming postponed until October','Filming postponed until ',
      'Filming postponed ','Filming ','My own note about July'
    ].join('\n'));
  });
  await page.reload();
  const schedule=page.locator('#notes-filming-schedule');
  await schedule.waitFor();
  assert.equal(await schedule.inputValue(),'Filming postponed until October\nMy own note about July');
  if(evidenceDir){fs.mkdirSync(evidenceDir,{recursive:true});fs.writeFileSync(path.join(evidenceDir,'2023-b2-v7-cue-transactions.json'),JSON.stringify(ledger,null,2));await page.screenshot({path:path.join(evidenceDir,'2023-b2-podcast-v7-chromium.png'),fullPage:true});}
}
async function auditAtomicSourceUnits(page){
  const gaps=await page.evaluate(()=>{
    const norm=text=>text.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
    const failures=[];
    for(let p=5;p<=10;p++){
      const doc=new DOMParser().parseFromString(nativePages23[p-1],'text/html');
      doc.querySelectorAll('.translation,details,header,textarea').forEach(n=>n.remove());
      const source=norm(doc.body.textContent),units=rows.filter(r=>r.stage===3&&r.p===p);let cursor=0;
      for(const unit of units){
        if(!unit.sourceUnitId||!unit.translation||!unit.status||unit.t<1||unit.t>6||unit.prompts?.length!==4)failures.push({page:p,id:unit.sourceUnitId,invalid:true});
        if(unit.kind==='visual'){
          if(!unit.visualSelector||!doc.querySelector(unit.visualSelector))failures.push({page:p,id:unit.sourceUnitId,visual:unit.visualSelector});
          continue;
        }
        const needle=norm(unit.excerpt),at=source.indexOf(needle,cursor);
        if(at<0)failures.push({page:p,id:unit.sourceUnitId,excerpt:unit.excerpt,cursor});
        else cursor=at+needle.length;
      }
    }
    return failures;
  });
  assert.deepEqual(gaps,[],'Every authority text/visual unit must resolve in source order');
  const reviewed=await page.evaluate(()=>sourceUnits23.map(r=>({id:r.id,p:r.p,q:r.q,excerpt:r.excerpt,kind:r.kind,componentIds:r.componentIds,relatedVisualSelectors:r.relatedVisualSelectors})));
  assert.equal(reviewed.length,220,'The Golden Manual v8.2 whole-source Stage 4 inventory must remain complete');
  assert.equal(new Set(reviewed.map(r=>r.id)).size,reviewed.length);
  assert.deepEqual([5,6,7,8,9,10].map(p=>reviewed.filter(r=>r.p===p).length),[28,21,46,27,47,51]);
  assert.equal(reviewed.flatMap(r=>r.relatedVisualSelectors).length,14);assert.equal(reviewed.filter(r=>r.kind==='text').length,220);assert.equal(new Set(reviewed.flatMap(r=>r.componentIds)).size,428);
  assert.equal(reviewed.find(r=>r.id==='p5-u2').q,'Puddle Starts a Flood!');
  assert.equal(reviewed.find(r=>r.id==='p5-u7').excerpt,'Viewers expressed shock on Monday at the disasters that befell celebrity chef William Puddle in the Teen NetChef TV test kitchen.');
  assert(reviewed.find(r=>r.id==='p10-u50').relatedVisualSelectors.includes('.chef-reviews'));
  await page.evaluate(()=>jump23(rows.findIndex(r=>r.stage===3)));
  const seen=[],trips=[],visits={};
  for(let n=0;n<reviewed.length+30;n++){
    if(await page.locator('#pop[open]').count())await page.locator('#pop button').first().click();
    const state=await page.evaluate(()=>({index:i,routing,stage:rows[i].stage,mode:rows[i].mode,
      target:rows[i].mode==='back'?rows[i].from:rows[i].target,minutes:native.querySelectorAll('.ev-review .ev-speech').length,
      id:rows[i].sourceUnitId,q:rows[i].q,excerpt:rows[i].excerpt,kind:rows[i].kind,phase:routePhase(),marked:[...native.querySelectorAll('mark.target')].map(n=>n.textContent).join(''),visual:!!native.querySelector('.curation-visual-target.target'),quote:$s('#curation-quote').textContent,prompts:$s('#curation-explanation').querySelectorAll('.curation-authority-analysis dt').length,status:$s('#curation-explanation').querySelector('.curation-answer-status')?.textContent||'',last:rows[i].stage===3&&rows[i+1]?.stage===4}));
    if(state.stage!==3)break;
    if(n%50===0)console.log('Stage 4 · '+(n+1)+' / 247');
    visits[state.mode]=(visits[state.mode]||0)+1;
    if(state.mode==='recall')assert(state.minutes>0,'Confirmed cue missing its transcript');
    if(state.mode==='compare'||state.mode==='back'){
      trips.push(state.mode);
      const source=reviewed.find(x=>x.id===state.target);
      assert.equal(state.marked,source.excerpt,state.target);
    }
    if(state.mode==='read'){
      assert.equal(state.quote,state.kind==='visual'?'視覺單位 · '+state.q:state.excerpt,state.id);
      if(state.kind==='visual')assert.equal(state.visual,true,state.id);else assert.equal(state.marked,state.excerpt,state.id);
      assert.equal(state.prompts,4,state.id);assert.match(state.status,/^作答決定：/,state.id);
      if(seen.at(-1)!==state.id)seen.push(state.id);
    }
    if(state.last){await page.locator('#curation-next').click();await page.waitForFunction(()=>rows[i].stage===4);assert.equal(await page.locator('#curation-next').isEnabled(),true);break;}
    await page.locator('#curation-next').click();
    await page.waitForFunction(before=>i!==before.index||routePhase()!==before.phase||routing!==before.routing||diag.open,state,{timeout:5000});
  }
  assert.deepEqual(seen,reviewed.map(r=>r.id),'Every atomic source unit must be visited separately through Next');
  assert.equal(await page.locator('[data-chapter=writing]').isEnabled(),true);
  assert.deepEqual(visits,{read:220,compare:8,back:8,recall:10,audit:1});
  assert.deepEqual(trips,Array(8).fill(['compare','back']).flat());
  assert.equal(await page.locator('[data-claim]').count(),45);
  assert.equal(await page.locator('.curation-model-essay').count(),3);
  assert.equal(await page.locator('.curation-essay-unit.is-current').isVisible(),true);
}
async function auditOtherContracts(page){
  await auditAtomicSourceUnits(page);
  const uncovered=await page.evaluate(()=>{
    const units=rows.filter(row=>row.stage===3 && row.leaf===7 && row.a?.trim() && row.t>=1 && row.t<=6);
    const source=new DOMParser().parseFromString(nativePages23[6],'text/html');
    const bubbles=[...source.querySelectorAll('.chef-bubble [lang="en"]')];
    if(!bubbles.length)throw Error('Missing original page 7 dialogue');
    return bubbles.map(bubble=>bubble.textContent.trim()).filter(turn=>{
      const covered=new Set();
      for(const unit of units){
        const quote=unit.q.replace(/^(Archie|William):\s*/,''), start=turn.indexOf(quote);
        if(start>=0)for(let j=start;j<start+quote.length;j++)covered.add(j);
      }
      return [...turn].some((character,index)=>/[a-z0-9]/i.test(character)&&!covered.has(index));
    });
  });
  assert.deepEqual(uncovered,[],'Every page 7 dialogue passage needs classified and explained reading steps');

  const result=await page.evaluate(()=>{
    const contact=sourceUnits23.find(row=>row.excerpt.startsWith('Neither Puddle, nor the director'));
    const rumour=sourceUnits23.find(row=>row.excerpt.startsWith('With rumours of a new show'));
    return {contactType:contact?.t,contactStatus:contact?.status,rumourType:rumour?.t,rumourStatus:rumour?.status,writingDisabled:$s('[data-chapter=writing]').disabled,modelVisible:!!native.querySelector('.curation-essay-unit.is-current')?.getClientRects().length};
  });
  assert.equal(result.contactType,5);assert.equal(result.rumourType,6);assert.equal(result.writingDisabled,false);assert.equal(result.modelVisible,true);
  assert(result.contactStatus&&result.rumourStatus,result);
}
async function chromiumRun(){
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({reducedMotion:'no-preference'}),errors=[];page.on('pageerror',error=>errors.push(error.message));
    page.setDefaultTimeout(90000);await auditEntryLaunch(page);await fresh(page);await auditCumulativeStageEntry(page);await fresh(page);await auditBoss(page);await enterPodcast(page);await waitForAudio(page);await auditInitialPodcast(page);await auditSentenceAlignment(page);await auditListeningJourney(page);
    console.log('Chromium · All 17 listening stops and saved notes passed');
    await auditOtherContracts(page);
    console.log('Chromium · All 247 evidence steps and writing handoff passed');
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
async function firefoxRun(){
  const browser=await firefox.launch();
  try{
    const page=await browser.newPage({reducedMotion:'no-preference'}),errors=[];page.on('pageerror',error=>errors.push(error.message));
    await fresh(page);await enterPodcast(page);await waitForAudio(page);await auditInitialPodcast(page);
    await page.evaluate(()=>window.podcastCueTransactions23.length=0);const first=await playCue(page,0);
    assert.equal(first.text,'10 episodes');assert.equal(await page.locator('#transcript-follow').getAttribute('aria-pressed'),'true');
    if(evidenceDir){fs.mkdirSync(evidenceDir,{recursive:true});await page.screenshot({path:path.join(evidenceDir,'2023-b2-podcast-v7-firefox.png'),fullPage:true});}
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
async function webkitRun(){
  const browser=await webkit.launch();
  try{
    const page=await browser.newPage({reducedMotion:'no-preference'}),errors=[];page.on('pageerror',error=>errors.push(error.message));
    await fresh(page);await enterPodcast(page);await waitForAudio(page);await auditInitialPodcast(page);
    const before=await page.evaluate(()=>audio.currentTime);await page.locator('#play').click();await page.waitForTimeout(1500);
    const playback=await page.evaluate(()=>({time:audio.currentTime,paused:audio.paused,muted:audio.muted,volume:audio.volume,connected:audio.isConnected}));
    assert.equal(playback.paused,false,playback);assert.equal(playback.muted,false,playback);assert.equal(playback.connected,true,playback);assert(playback.volume>=.99,playback);assert(playback.time>before+.5,playback);
    await page.locator('#play').click();assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
(async()=>{
  await chromiumRun();
  await firefoxRun();console.log('Firefox playback passed');
  await webkitRun();console.log('WebKit playback passed');
})().catch(error=>{console.error(error);process.exitCode=1});
