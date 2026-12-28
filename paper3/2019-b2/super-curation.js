(()=>{
  'use strict';
  const sourceData=window.EDMUND_2019_B2_SOURCE_UNITS;
  const curriculum=window.EDMUND_2019_B2_LESSONS;
  const originalListening=window.EDMUND_2019_B2_LISTENING;
  if(!curriculum||!originalListening)return;
  // Keep the original 107 bookmark addresses. Short missing turns expand
  // within their neighbouring group without shifting any later cue number.
  const cueName=i=>'C'+String(i+1).padStart(3,'0');
  const listeningData={...originalListening,cues:originalListening.cues.map((cue,i)=>{
    const c=cueName(i),row={...cue,...curriculum.voice.cues[c],index:i,id:cue.id};
    const extras=curriculum.voice.opening.filter(part=>part.after===c&&c!=='C009'||c==='C010'&&part.after==='C009');
    if(extras.length){
      const parts=[{...row},...extras].sort((a,b)=>a.start-b.start);
      row.parts=parts;row.start=parts[0].start;row.end=parts.at(-1).end;
      row.text=parts.map(p=>p.text).join(' ');row.speaker='Mira Ray · Ringo Chow';
      row.translation=parts.map(p=>p.translation).filter(Boolean).join(' ');
    }
    return row;
  })};
  function transcriptHTML(cue){
    return cue.parts?cue.parts.map(p=>`<span class="speech-line"><b>${escape(p.speaker)}</b> ${escape(p.text)}</span>`).join(''):escape(cue.text);
  }
  listeningData.lastEnd=listeningData.cues.at(-1).end;
  window.EDMUND_2019_B2_LISTENING=Object.freeze(listeningData);

  const modelData=window.EDMUND_2019_B2_MODELS;
  const modelGuides=window.EDMUND_2019_B2_MODEL_GUIDES;
  if(!sourceData||!listeningData||!modelData||!modelGuides||!document.querySelector('#reader')||document.querySelector('#super-curation'))return;
  const VERSION='2019-b2-super-curation-v12';
  const STORAGE='edmund-paper3-2019-b2-curation-v12';
  const LEGACY_STORAGE_V10='edmund-paper3-2019-b2-curation-v10';
  const LEGACY_STORAGE_V9='edmund-paper3-2019-b2-curation-v9';
  const LEGACY_STORAGE_V8='edmund-paper3-2019-b2-curation-v8';
  const LEGACY_STORAGE_V7='edmund-paper3-2019-b2-curation-v7';
  const LEGACY_STORAGE_V6='edmund-paper3-2019-b2-curation-v6';
  const LEGACY_STORAGE_V5='edmund-paper3-2019-b2-curation-v5';
  const LEGACY_STORAGE_V4='edmund-paper3-2019-b2-curation-v4';
  const LEGACY_STORAGE_V3='edmund-paper3-2019-b2-curation-v3';
  const LEGACY_STORAGE_V2='edmund-paper3-2019-b2-curation-v2';
  const LEGACY_STORAGE='edmund-paper3-2019-b2-curation-v1';
  const DECISIONS=['獨立寫入','合併寫入','只保留結論','只控制語氣／格式','只用來判斷證據狀態','只作指路','不寫入答案'];
  const BANKABLE=new Set(['獨立寫入','合併寫入','只保留結論']);
  const STAGE_ORDER=['contracts','categorize','listen','evidence','writing'];
  const stagePosition=tab=>STAGE_ORDER.indexOf(tab);
  const units=sourceData.units;
  const unitById=new Map(units.map(unit=>[unit.id,unit]));
  // The canonical analysis keeps stable unit IDs. Six fact lines and six source
  // titles carry cross-reference page metadata rather than their physical Data
  // File location, so Stage 4 corrects routing metadata without changing any
  // authored curation content.
  const LEGACY_EVIDENCE_PAGE_OVERRIDES=new Map([
    ['2019-B2-U0152',6],
    ['2019-B2-U0275',10],
    ['2019-B2-U0278',10],
    ['2019-B2-U0290',10],
    ['2019-B2-U0291',10],
    ['2019-B2-U0292',10]
  ]);
  const EVIDENCE_PAGE_OVERRIDES=new Map([
    ...LEGACY_EVIDENCE_PAGE_OVERRIDES,
    ['2019-B2-U0090',5],
    ['2019-B2-U0141',6],
    ['2019-B2-U0172',7],
    ['2019-B2-U0208',8],
    ['2019-B2-U0263',9],
    ['2019-B2-U0274',10]
  ]);
  const sourcePage=unit=>EVIDENCE_PAGE_OVERRIDES.get(unit?.id)||unit?.page;
  const legacySourcePage=unit=>LEGACY_EVIDENCE_PAGE_OVERRIDES.get(unit?.id)||unit?.page;
  // v9 and earlier used physical page order. Keep that exact array solely for
  // index-based save migration; the v10 teaching route below is independently
  // derived from the 2019 Stage 1-3 knowledge state.
  const legacyEvidenceUnits=units.filter(unit=>legacySourcePage(unit)>=4&&legacySourcePage(unit)<=11).sort((a,b)=>legacySourcePage(a)-legacySourcePage(b)||a.ordinal-b.ordinal);
  // Reading follows physical sentences. Keep all original fact-line IDs as annotations.
  const full=u=>'2019-B2-'+u,short=id=>String(id).replace(/^2019-B2-/,'');
  const letter=t=>({8:'A',9:'B',10:'C'})[t];
  const {print,voice,writing,legacy}=curriculum;
  const stepForCode=new Map(),printByCode=new Map(),evidenceUnits=[];
  function addReading(item){
    item.index=evidenceUnits.length;
    evidenceUnits.push(item);
    for(const id of item.ids){
      if(!stepForCode.has(id))stepForCode.set(id,item);
      if(item.kind==='source'){
        if(!printByCode.has(id))printByCode.set(id,[]);
        printByCode.get(id).push(item);
      }
    }
  }
  for(const doc of ['minutes','site','rules','interview','forum','chat']){
    for(const record of print.filter(r=>r.doc===doc))addReading({...record,kind:'source'});
    if(doc==='rules'||doc==='chat')for(const r of voice.reviews.filter(r=>r.task===(doc==='rules'?8:10))){
      const step={...r,kind:'podcast-review',page:3,tasks:[r.task],excerpt:r.note,label:r.title};
      addReading(step);
      for(const u of r.useIds)stepForCode.set(u,step);
    }
  }
  addReading({kind:'audit',id:'2019-stage4-final-evidence-audit',page:11,tasks:[],ids:[],label:'取證總結',excerpt:'核對文件、錄音與證據庫'});
  const sourceEvidenceUnits=evidenceUnits.filter(unit=>unit.kind==='source');
  const evidenceIds=new Set(evidenceUnits.map(unit=>unit.id));
  const evidenceIndexById=new Map(evidenceUnits.map((unit,index)=>[unit.id,index]));
  const metalScene=stepForCode.get('U0282').index;
  const historicalRead=new Map(legacy.read.map(id=>{
    const entry=id.startsWith('2019-B2-')?stepForCode.get(short(id)):evidenceUnits.find(s=>s.noteId&&id.endsWith(s.noteId)||s.id===id);
    return [id,entry?.id];
  }));
  const bankIndex=new Map(),factGroups=new Map();
  for(const row of writing.bank){
    const record={...row,step:row.decisionAt?evidenceUnits[evidenceIndexById.get(row.decisionAt)]:stepForCode.get(row.id)};
    bankIndex.set(row.task+'/'+row.id,record);
    if(row.kind!=='fact')continue;
    if(!record.step)throw Error('Missing evidence origin '+row.id);
    const gk=row.task+'/'+row.key;
    if(!factGroups.has(gk))factGroups.set(gk,{task:row.task,key:row.key,text:row.text,rows:[]});
    const group=factGroups.get(gk);
    group.rows.push(record);
    record.group=group;
  }
  const groups=[...factGroups.values()];
  for(const group of groups){
    group.rows.sort((a,b)=>a.step.index-b.step.index);
    group.origin=group.rows[0].step;
  }
  groups.sort((a,b)=>a.origin.index-b.origin.index);
  const admits=step=>groups.filter(g=>g.origin===step);
  const bankTasks=step=>[...new Set(admits(step).map(x=>x.task))];
  const readingFor=id=>evidenceUnits[evidenceIndexById.get(id)];
  const ANALYSIS_FIELDS=[['says','這句在說甚麼'],['use','這句有甚麼用'],['reason','為何作這個決定'],['treatment','答案怎樣處理']];
  const missingStage4Analysis=evidenceUnits.filter(x=>x.kind!=='audit').flatMap(unit=>ANALYSIS_FIELDS.filter(([key])=>!unit.prompts?.[key]?.trim()).map(([k])=>unit.id+':'+k));
  const writingSteps=[], writingTeachingUnits={8:[],9:[],10:[]},writingTaskBounds={},writeById=new Map();
  const historicalWrite=new Map();
  function addWriting(item,n){
    item.index=writingSteps.length;
    writingSteps.push(item);writeById.set(item.id,item);
    historicalWrite.set(legacy.write[n-1],item.id);
  }
  for(const task of [8,9,10]){
    const first=writingSteps.length,list=writingTeachingUnits[task];
    for(const m of writing.models.filter(x=>x.task===task)){
      const entry={...m,kind:'model',modelKind:m.kind,modelOrdinal:list.length+1};
      list.push(entry);
      addWriting(entry,m.oldStep);
      for(const [i,u] of m.uses.entries()){
        const ref=bankIndex.get(task+'/'+u.id);
        const shared={task,teachingId:entry.id,modelOrdinal:entry.modelOrdinal,sourceId:full(u.id),use:u,sourceIndex:i,ref};
        for(const [kind,delta] of [['source',0],['return',1]]){
          addWriting({...shared,kind,id:entry.id+'-'+kind+'-'+u.id},u.oldStep+delta);
        }
      }
    }
    writingTaskBounds[task]={first,last:writingSteps.length-1};
  }
  const teachingOf=step=>step.kind==='model'?step:writeById.get(step.teachingId);
  const writingStepIds=new Set(writeById.keys());
  // Map retired labels forward as positions only. They confer no credit.
  const cursorMap=new Map(historicalWrite);
  for(const [i,id] of legacy.write.entries())if(!cursorMap.has(id)){
    const task=Number(id.split('-')[1]);
    cursorMap.set(id,writingTeachingUnits[task].find(m=>m.oldStep>i+1)?.id||writingTeachingUnits[task].at(-1).id);
  }
  const defaultWritingPositions=()=>Object.fromEntries([8,9,10].map(t=>[t,writingTaskBounds[t].first]));
  const validStringArray=a=>Array.isArray(a)?[...new Set(a.filter(s=>typeof s==='string'))]:[];
  function rebuildBank(s){
    const earned=new Set(s.evidenceCompleted);
    s.bank=Object.fromEntries([8,9,10].map(t=>[t,groups.filter(g=>g.task===t&&earned.has(g.origin.id)).map(g=>full(g.key))]));
  }
  function setPointers(s){
    s.writingId=writingSteps[s.writingIndex].id;
    s.writingCursors=Object.fromEntries([8,9,10].map(t=>[t,writingSteps[s.writingPositions[t]].id]));
    s.unitId=evidenceUnits[s.evidenceIndex].id;
  }
  function restoreRoutes(saved,s){
    const isOld=saved.version!==VERSION,missing=[];
    const readId=id=>evidenceIds.has(id)?id:historicalRead.get(id);
    const writeId=id=>isOld?cursorMap.get(id):id;
    const id=saved.unitId||(isOld?(/v1[01]$/.test(saved.version)?legacy.read[saved.evidenceIndex]:legacyEvidenceUnits[saved.evidenceIndex]?.id):evidenceUnits[saved.evidenceIndex]?.id);
    s.unitId=readId(id)||evidenceUnits[0].id;
    if(id&&!readId(id))missing.push(String(id));
    s.evidenceIndex=evidenceIndexById.get(s.unitId);
    const oldDone=new Set(validStringArray(saved.evidenceCompleted));
    s.reviewedAudio=validStringArray(saved.reviewedAudio).filter(id=>readingFor(id)?.kind==='podcast-review');
    s.playedCues=Array.isArray(saved.playedCues)?[...new Set(saved.playedCues.filter(i=>Number.isInteger(i)&&i>=0&&i<listeningData.cueCount))]:[];
    s.listenTime=Number.isFinite(saved.listenTime)?Math.max(0,Math.min(listeningData.lastEnd,saved.listenTime)):null;
    s.evidenceCompleted=evidenceUnits.filter(item=>isOld?
      item.kind==='source'&&item.ids.length===1&&printByCode.get(item.ids[0])?.length===1&&oldDone.has(full(item.ids[0])):
      oldDone.has(item.id)).map(r=>r.id);
    rebuildBank(s);
    s.writingTask=[8,9,10].includes(Number(saved.writingTask))?Number(saved.writingTask):8;
    for(const t of [8,9,10]){
      const active=t===s.writingTask;
      const pos=active?(saved.writingIndex??saved.writingPositions?.[t]):saved.writingPositions?.[t];
      const oldID=(active&&saved.writingId)||saved.writingCursors?.[t]||(isOld?legacy.write[pos]:writingSteps[pos]?.id);
      const dest=writeById.get(writeId(oldID));
      if(oldID&&dest?.task!==t)missing.push(String(oldID));
      s.writingPositions[t]=dest?.task===t?dest.index:writingTaskBounds[t].first;
    }
    s.writingIndex=s.writingPositions[s.writingTask];
    setPointers(s);
    s.writingCompleted=validStringArray(saved.writingCompleted).map(id=>isOld?historicalWrite.get(id):id).filter(id=>writingStepIds.has(id));
    s.useEvents=validStringArray(isOld?s.writingCompleted:saved.useEvents).filter(id=>writeById.get(id)?.kind==='source');
    s.bookmarks=[...new Set(validStringArray(saved.bookmarks).map(k=>{
      const [kind,val]=k.split(':');
      if(kind==='evidence'||kind==='writing'){
        const dest=kind==='evidence'?readId(val):writeId(val);
        if(kind==='evidence'?evidenceIds.has(dest):writingStepIds.has(dest))return kind+':'+dest;
        missing.push(k);return null;
      }
      return ['categorize','listen','contracts'].includes(kind)&&val?k:null;
    }).filter(Boolean))];
    s.recovery=[...new Set([...validStringArray(saved.recovery),...missing])];
    s.migrated=isOld||!!saved.migrated;
    s.completedTabs=s.completedTabs.filter(t=>t==='evidence'?s.evidenceCompleted.length===evidenceUnits.length:t==='writing'?s.writingCompleted.length===writingSteps.length:true);
  }

  const normalizeEvidence=value=>String(value||'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLocaleLowerCase();
  const EVIDENCE_ROUTES=new Map([
    ['2019-B2-U0062',{page:6,task:8,label:'委員會會議紀錄',selector:'#page-6 .meeting-minutes'}],
    ['2019-B2-U0063',{page:7,task:8,label:'Alia 的實地考察筆記',selector:'#page-7 .site-notes'}],
    ['2019-B2-U0064',{page:3,task:8,label:'視像會議聆聽筆記',selector:'#page-3 .conference-notes'}],
    ['2019-B2-U0070',{page:8,task:9,label:'Isabel Luna 訪問',selector:'#page-8 .interview'}],
    ['2019-B2-U0071',{page:5,task:9,label:'FilmTalk Forum',selector:'#page-5 .forum-document'}],
    ['2019-B2-U0077',{page:5,task:10,label:'FilmTalk Forum',selector:'#page-5 .forum-document'}],
    ['2019-B2-U0078',{page:10,task:10,label:'Committee WhatsApp 群組',selector:'#page-10 .group-chat'}],
    ['2019-B2-U0079',{page:3,task:10,label:'視像會議聆聽筆記',selector:'#page-3 .conference-notes'}],
    ['2019-B2-U0182',{page:7,task:8,label:'舞台平面圖',selector:'#page-7 .stage-plan'}]
  ]);
  const NOTE_IDS=new Set(['poster','deadline','brighthouse','prize','cinema-home','film-budget']);
  const LEGACY_GENERATED_NOTE_REPLACEMENTS=new Map([
    ['Isabel still attending in a wheelchair;\nramp to stage required;\nat least 10 ushers;\nnoodles/outside-food permission is essential.','Isabel will still attend the screening in a wheelchair;\nwheelchair access and a ramp to the stage are required;\n3D headsets must be distributed quickly to avoid delays;\nat least 10 ushers are needed;\nnoodles will be given out during the metal noodles scene as a key fun element;\npermission to bring in outside food is essential.'],
    ['Studios focus resources on blockbusters for bigger profits;\nhuge marketing campaigns leave low-budget filmmakers unable to compete.','Big studios focus more resources on expensive blockbusters;\nsuccessful blockbusters can make bigger profits;\nstudios launch enormous multi-million-dollar advertising and marketing campaigns;\nsmall low-budget filmmakers cannot compete.']
  ]);
  const LISTEN_GUIDE_TARGETS=[28,34,70,80,93,101,102];
  const LISTEN_GUIDE_COUNT=LISTEN_GUIDE_TARGETS.length;
  const LISTEN_STEP_COUNT=LISTEN_GUIDE_COUNT+listeningData.cueCount;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
  const escape=value=>String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const wordCount=value=>(String(value||'').trim().match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)||[]).length;
  const formatTime=seconds=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
  const formatGeneratedContentPoints=value=>String(value||'').replace(/;[^\S\r\n]+/g,';\n');
  function generatedBlockIndex(value,line){
    const text=String(value||''),block=String(line||'');if(!block)return -1;
    let index=text.indexOf(block);
    while(index>=0){const end=index+block.length;if((index===0||text[index-1]==='\n')&&(end===text.length||text[end]==='\n'))return index;index=text.indexOf(block,index+1);}
    return -1;
  }
  const hasExactGeneratedBlock=(value,line)=>generatedBlockIndex(value,line)>=0;
  function replaceExactGeneratedBlock(value,line,replacement=''){
    const text=String(value||''),index=generatedBlockIndex(text,line);if(index<0)return text;
    let before=text.slice(0,index),after=text.slice(index+String(line).length);
    if(replacement)return `${before}${replacement}${after}`;
    if(before.endsWith('\n'))before=before.slice(0,-1);else if(after.startsWith('\n'))after=after.slice(1);
    return `${before}${after}`;
  }
  const categoryPageDefinitions=[
    {page:5,title:'FilmTalk Forum 完整討論',initial:'Boss letter 同時把 FilmTalk Forum 指向 Task 9 的電影內容和 Task 10 的電影業討論；一開始就標 Task 9 + Task 10。',revision:'前半段的主題與 metal-noodles 觀眾反應支援 Task 9；後半段的 Netflix 與共同觀影爭論支援 Task 10，所以保留 B + C。',tasks:[9,10],initialTasks:[9,10]},
    {page:6,title:'委員會會議紀錄',initial:'Boss letter 指向會議紀錄處理 Brighthouse 場地報告，先標 Task 8。',revision:'台口尺寸、輪椅上台需要、預算取向和場地疑慮都要和 site visit、政府規例及錄音核對；這頁只支援 Task 8。',tasks:[8],initialTasks:[8]},
    {page:7,title:'Brighthouse 實地考察筆記',initial:'Boss letter 指向 Alia 的 site visit notes，先標 Task 8。',revision:'把舞台、無障礙、出口、外來食物、清潔及人手逐項和場地要求、政府規例及錄音核對；裝潢和氣味不會自動成為反對理由。',tasks:[8],initialTasks:[8]},
    {page:8,title:'Isabel Luna 完整訪問（上）',initial:'Boss letter 指向 Isabel Luna 訪問，為 Task 9 尋找 theme、plot 和 stand-out scene；先標 Task 9。',revision:'保留 corporation 控制視野、Sammi 摘下 lenses 後看見真實世界和 metal-noodles 轉折；演員戴 contact lenses 的拍攝困難不是 plot。',tasks:[9],initialTasks:[9]},
    {page:9,title:'訪問（下）與戲院規例',initial:'這頁有兩種文件：低成本電影訪問指向 Task 10；戲院規例指向 Task 8。兩個標記要分別放在各自的文件標題。',revision:'訪問提供低成本導演與大片公司的相互需要，只標 Task 10／C；規例用來核對清潔、升降機及出口，只標 Task 8／A。Category III 規例不適用於已列為 IIA 的電影。',tasks:[10,8],initialTasks:[8,10],stampTargets:[{id:'page9-interview',selector:'#page-9 .recreated-page.interview>h2:first-of-type',tasks:[10]},{id:'page9-regulations',selector:'#page-9 .recreated-page.interview>h2:nth-of-type(2)',tasks:[8]}]},
    {page:10,title:'Committee WhatsApp（上）',initial:'Boss letter 把 WhatsApp group 指向 Task 10，先標 Task 10。',revision:'低成本電影與 VR 的討論支援 Task 10；metal-noodles scene 的觀眾反應亦可補 Task 9，所以讀後追加 Task 9。',tasks:[10,9],initialTasks:[10]},
    {page:11,title:'Committee WhatsApp（下）',initial:'這是 WhatsApp 討論的續頁，仍先標 Task 10。',revision:'cheap technology、獨立創作自由與 blockbusters 避險的對比支援 Task 10；Nico 的 speech 提示確認用途。',tasks:[10],initialTasks:[10]},
    {page:3,title:'聆聽筆記表',initial:'先看筆記表欄目。Brighthouse Cinema 指向 Task 8；Introductory Speech 兩欄指向 Task 10；Short Video Competition 和 Prize Giving Ceremony 是這三篇作文的干擾。',revision:'錄音核對後，把場地需要寫進 Task 8，把觀影習慣和低成本電影論點寫進 Task 10。Task 9 不使用聆聽筆記。',tasks:[8,10],initialTasks:[]}
  ];
  const categoryNoteDefinitions=[
    {id:'short-video',selector:'#page-3 .notes-form-body h3:nth-of-type(1)',title:'短片比賽欄目',kind:'noise',help:'這欄要按錄音完成筆記，但不提供 Task 8、9 或 10 的作文內容。'},
    {id:'poster',selector:'#page-3 .notes-form-body label:nth-of-type(1)',title:'海報欄',kind:'noise',help:'海報 URL 和 QR code 要記在聆聽筆記；三篇 B2 作文不取證。'},
    {id:'deadline',selector:'#page-3 .notes-form-body label:nth-of-type(2)',title:'截止日期欄',kind:'noise',help:'延期日期屬短片比賽筆記；三篇 B2 作文不採用。'},
    {id:'brighthouse',selector:'#page-3 .notes-form-body h3:nth-of-type(2)',title:'Brighthouse Cinema 欄目',kind:'task',task:8,help:'輪椅上台、人手和外來食物要求支援 Task 8；聽到確認後才逐項寫下。'},
    {id:'prize',selector:'#page-3 .notes-form-body h3:nth-of-type(3)',title:'頒獎禮欄目',kind:'noise',help:'頒獎禮場地、日期和時間要完成筆記，但不屬三篇 B2 作文。'},
    {id:'speech',selector:'#page-3 .notes-form-body h3:nth-of-type(4)',title:'電影業現況引言演說欄目',kind:'task',task:10,help:'這個總欄目指向 Task 10；下兩欄分別整理兩組對比。'},
    {id:'cinema-home',selector:'#page-3 .notes-form-body label:nth-of-type(3)',title:'戲院與家中觀影欄',kind:'task',task:10,help:'home VR 與戲院共同體驗的比較支援 Task 10。'},
    {id:'film-budget',selector:'#page-3 .notes-form-body label:nth-of-type(4)',title:'大片與低成本電影欄',kind:'task',task:10,help:'資源、利潤、宣傳競爭與新導演來源的對比支援 Task 10。'}
  ];
  const categorySteps=[
    ...categoryPageDefinitions.map(entry=>({id:`category-page-${entry.page}`,kind:'page',page:entry.page,title:entry.title,entry,target:$(`#page-${entry.page} .recreated-page>h2:first-of-type`)})),
    ...categoryNoteDefinitions.map(entry=>({id:`category-note-${entry.id}`,kind:'note',page:3,title:`聆聽筆記表 · ${entry.title}`,entry,target:$(entry.selector)}))
  ].map((step,index)=>({...step,index}));
  const categoryStepIds=new Set(categorySteps.map(step=>step.id));
  const categoryPageStepIds=new Set(categorySteps.filter(step=>step.kind==='page').map(step=>step.id));
  const defaultState=()=>({version:VERSION,playedCues:[],reviewedAudio:[],listenTime:null,useEvents:[],recovery:[],tab:'contracts',contractIndex:0,categoryIndex:0,categoryCompleted:[],listenIndex:0,listenCompleted:[],evidenceIndex:0,evidenceCompleted:[],unitId:evidenceUnits[0].id,bank:{8:[],9:[],10:[]},notes:{},generatedNotes:{},noteRevealed:[],heardCues:[],categories:{},categoryRevealed:[],bookmarks:[],completedTabs:[],writingTask:8,writingIndex:writingTaskBounds[8].first,writingPositions:defaultWritingPositions(),writingCompleted:[],plans:{8:'',9:'',10:''},drafts:{8:'',9:'',10:''},questionDraft:'',playbackRate:1,transcriptOpen:true,spotlight:false,windowLayout:{transcript:null,preview:null},returnRoute:null});
  function sanitizeState(saved){
    const fresh=defaultState();if(!saved||typeof saved!=='object')return fresh;
    const validIds=new Set(units.map(unit=>unit.id));const validCue=index=>Number.isInteger(index)&&index>=0&&index<listeningData.cueCount;
    const stage2Compatible=[VERSION,'2019-b2-super-curation-v11','2019-b2-super-curation-v10','2019-b2-super-curation-v9','2019-b2-super-curation-v7','2019-b2-super-curation-v6','2019-b2-super-curation-v5'].includes(saved.version);
    const stage3Compatible=[VERSION,'2019-b2-super-curation-v11','2019-b2-super-curation-v10','2019-b2-super-curation-v9','2019-b2-super-curation-v7','2019-b2-super-curation-v6'].includes(saved.version);
    const stage4Compatible=[VERSION,'2019-b2-super-curation-v11','2019-b2-super-curation-v10','2019-b2-super-curation-v9','2019-b2-super-curation-v8','2019-b2-super-curation-v7'].includes(saved.version);
    const stage5Compatible=[VERSION,'2019-b2-super-curation-v11','2019-b2-super-curation-v10','2019-b2-super-curation-v9','2019-b2-super-curation-v8'].includes(saved.version);
    const clean={...fresh,version:VERSION};
    clean.tab=['contracts','categorize','listen','evidence','writing'].includes(saved.tab)?saved.tab:'contracts';
    clean.contractIndex=Number.isInteger(saved.contractIndex)?Math.max(0,Math.min(26,saved.contractIndex)):0;
    clean.categoryIndex=stage2Compatible&&Number.isInteger(saved.categoryIndex)?Math.max(0,Math.min(categorySteps.length-1,saved.categoryIndex)):0;
    clean.categoryCompleted=[...new Set(stage2Compatible&&Array.isArray(saved.categoryCompleted)?saved.categoryCompleted.filter(id=>categoryStepIds.has(id)):[])];
    clean.listenIndex=stage3Compatible&&Number.isInteger(saved.listenIndex)?Math.max(0,Math.min(LISTEN_STEP_COUNT-1,saved.listenIndex)):0;
    clean.listenCompleted=[...new Set(stage3Compatible&&Array.isArray(saved.listenCompleted)?saved.listenCompleted.filter(id=>typeof id==='string'&&(/^(guide|transcript)-/.test(id))):[])];
    clean.notes=saved.notes&&typeof saved.notes==='object'?{...saved.notes}:{};
    clean.generatedNotes={};if(saved.generatedNotes&&typeof saved.generatedNotes==='object')for(const [id,value] of Object.entries(saved.generatedNotes))if(NOTE_IDS.has(id)&&typeof value==='string'){
      const previous=value,formatted=formatGeneratedContentPoints(previous),canonical=saved.version!==VERSION&&voice.notes[id]&&LEGACY_GENERATED_NOTE_REPLACEMENTS.has(formatted)?voice.notes[id].join('\n'):LEGACY_GENERATED_NOTE_REPLACEMENTS.get(formatted)||formatted;clean.generatedNotes[id]=canonical;
      if(previous!==canonical&&typeof clean.notes[id]==='string'&&hasExactGeneratedBlock(clean.notes[id],previous))clean.notes[id]=replaceExactGeneratedBlock(clean.notes[id],previous,canonical);
      else if(formatted!==canonical&&typeof clean.notes[id]==='string'&&hasExactGeneratedBlock(clean.notes[id],formatted))clean.notes[id]=replaceExactGeneratedBlock(clean.notes[id],formatted,canonical);
    }
    clean.noteRevealed=[...new Set(Array.isArray(saved.noteRevealed)?saved.noteRevealed.filter(id=>NOTE_IDS.has(id)):[])];
    clean.heardCues=[...new Set(Array.isArray(saved.heardCues)?saved.heardCues.filter(validCue):[])].sort((a,b)=>a-b);
    clean.categories={};if(saved.categories&&typeof saved.categories==='object')for(const [id,value] of Object.entries(saved.categories))if(categoryPageStepIds.has(id)&&Array.isArray(value))clean.categories[id]=[...new Set(value.map(Number).filter(task=>[8,9,10].includes(task)))];
    clean.categoryRevealed=[...new Set(stage2Compatible&&Array.isArray(saved.categoryRevealed)?saved.categoryRevealed.filter(id=>validIds.has(id)):[])];
    clean.completedTabs=[...new Set(Array.isArray(saved.completedTabs)?saved.completedTabs.filter(tab=>['contracts','categorize','listen','evidence','writing'].includes(tab)):[])];
    if(!Number.isInteger(saved.contractIndex))clean.completedTabs=clean.completedTabs.filter(tab=>tab!=='contracts');
    if(!stage2Compatible)clean.completedTabs=clean.completedTabs.filter(tab=>tab!=='categorize');
    if(!stage3Compatible){clean.completedTabs=clean.completedTabs.filter(tab=>tab!=='listen');if(['listen','evidence','writing'].includes(clean.tab))clean.tab='listen';}
    if(!stage4Compatible){clean.completedTabs=clean.completedTabs.filter(tab=>!['evidence','writing'].includes(tab));if(['evidence','writing'].includes(clean.tab))clean.tab='evidence';}
    if(!stage5Compatible)clean.completedTabs=clean.completedTabs.filter(tab=>tab!=='writing');
    restoreRoutes(saved,clean);
    clean.plans={...fresh.plans,...(saved.plans||{})};clean.drafts={...fresh.drafts,...(saved.drafts||{})};
    clean.questionDraft=typeof saved.questionDraft==='string'?saved.questionDraft.slice(0,5000):'';
    clean.playbackRate=[.5,.75,1,1.25,1.5,1.75,2].includes(Number(saved.playbackRate))?Number(saved.playbackRate):1;
    clean.spotlight=stage3Compatible?Boolean(saved.spotlight):false;
    clean.transcriptOpen=stage3Compatible?Boolean(saved.transcriptOpen):true;clean.windowLayout=saved.windowLayout&&typeof saved.windowLayout==='object'?{...fresh.windowLayout,...saved.windowLayout}:{...fresh.windowLayout};
    // A return route is only meaningful inside the current page session. Persisting it
    // leaves a refreshed or second tab stranded away from the active native source.
    clean.returnRoute=null;
    return clean;
  }
  function loadEnvelope(){
    try{const stored=JSON.parse(localStorage.getItem(STORAGE)||'null');if(stored?.version===VERSION&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem('edmund-paper3-2019-b2-curation-v11')||'null');if(stored?.version==='2019-b2-super-curation-v11'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V10)||'null');if(stored?.version==='2019-b2-super-curation-v10'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V9)||'null');if(stored?.version==='2019-b2-super-curation-v9'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V8)||'null');if(stored?.version==='2019-b2-super-curation-v8'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V7)||'null');if(stored?.version==='2019-b2-super-curation-v7'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V6)||'null');if(stored?.version==='2019-b2-super-curation-v6'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V5)||'null');if(stored?.version==='2019-b2-super-curation-v5'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V4)||'null');if(stored?.version==='2019-b2-super-curation-v4'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V3)||'null');if(stored?.version==='2019-b2-super-curation-v3'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const stored=JSON.parse(localStorage.getItem(LEGACY_STORAGE_V2)||'null');if(stored?.version==='2019-b2-super-curation-v2'&&stored.slots&&typeof stored.slots==='object'){const activeSlot=/^[1-5]$/.test(String(stored.activeSlot))?String(stored.activeSlot):'1';const slots={};for(let index=1;index<=5;index+=1)if(stored.slots[index])slots[index]=sanitizeState(stored.slots[index]);return {activeSlot,slots};}}catch{}
    try{const legacy=JSON.parse(localStorage.getItem(LEGACY_STORAGE)||'null');if(legacy?.version==='2019-b2-super-curation-v1')return {activeSlot:'1',slots:{1:sanitizeState(legacy)}};}catch{}
    return {activeSlot:'1',slots:{}};
  }
  const envelope=loadEnvelope();let activeSlot=envelope.activeSlot;let slots=envelope.slots;let state=sanitizeState(slots[activeSlot]);
  const save=()=>{state.version=VERSION;setPointers(state);state.updatedAt=new Date().toISOString();slots[activeSlot]=sanitizeState(state);const status=$('#gm-save-status');try{localStorage.setItem(STORAGE,JSON.stringify({version:VERSION,activeSlot,slots}));if(status)status.textContent=`Slot ${activeSlot} · 已自動儲存在這部裝置`;}catch(error){if(status)status.textContent='本機儲存失敗；目前工作階段仍可使用，請匯出存檔。';announce('Local save failed; current session remains usable and export is available.');}};
  const announce=message=>{const live=$('#gm-live');if(live)live.textContent=message;};
  const afterMotion=(node,eventName,timeout,callback)=>{let settled=false;const finish=()=>{if(settled)return;settled=true;clearTimeout(timer);node?.removeEventListener(eventName,finish);callback();};const timer=setTimeout(finish,reduceMotion?0:timeout);node?.addEventListener(eventName,finish,{once:true});return finish;};
  const viewportBox=()=>({left:visualViewport?.offsetLeft||0,top:visualViewport?.offsetTop||0,width:visualViewport?.width||innerWidth,height:visualViewport?.height||innerHeight});
  let spotlightFrame=0,spotlightUntil=0,routeGhostUnit=null,noteTyping=null,previewInkTimer=0,currentNativeTarget=null,lastEvidenceNativePage=null;

  function spotlightTarget(){return state.spotlight&&!state.returnRoute?currentNativeTarget:null;}
  function placeSpotlight(){const wrap=$('.gm-spotlight');const target=spotlightTarget();if(!wrap||!target){if(wrap)wrap.hidden=true;return;}const rect=target.getBoundingClientRect(),pad=9,view=viewportBox(),viewRight=view.left+view.width,viewBottom=view.top+view.height;wrap.hidden=false;const top=Math.max(view.top,rect.top-pad),left=Math.max(view.left,rect.left-pad),right=Math.min(viewRight,rect.right+pad),bottom=Math.min(viewBottom,rect.bottom+pad);Object.assign($('[data-mask="top"]',wrap).style,{left:`${view.left}px`,top:`${view.top}px`,width:`${view.width}px`,height:`${Math.max(0,top-view.top)}px`});Object.assign($('[data-mask="right"]',wrap).style,{left:`${right}px`,top:`${top}px`,width:`${Math.max(0,viewRight-right)}px`,height:`${Math.max(0,bottom-top)}px`});Object.assign($('[data-mask="bottom"]',wrap).style,{left:`${view.left}px`,top:`${bottom}px`,width:`${view.width}px`,height:`${Math.max(0,viewBottom-bottom)}px`});Object.assign($('[data-mask="left"]',wrap).style,{left:`${view.left}px`,top:`${top}px`,width:`${Math.max(0,left-view.left)}px`,height:`${Math.max(0,bottom-top)}px`});target.classList.add('gm-active-target');}
  function trackSpotlight(){cancelAnimationFrame(spotlightFrame);$$('.gm-active-target').forEach(node=>node.classList.remove('gm-active-target'));placeSpotlight();spotlightUntil=performance.now()+(reduceMotion?0:900);const follow=now=>{placeSpotlight();if(now<spotlightUntil)spotlightFrame=requestAnimationFrame(follow);};if(!reduceMotion)spotlightFrame=requestAnimationFrame(follow);}
  function suspendSpotlight(){cancelAnimationFrame(spotlightFrame);const wrap=$('.gm-spotlight');if(wrap)wrap.hidden=true;$$('.gm-active-target').forEach(node=>node.classList.remove('gm-active-target'));}
  function animateArrival(panel){if(!panel)return;panel.classList.remove('gm-arriving');void panel.offsetWidth;panel.classList.add('gm-arriving');afterMotion(panel,'animationend',550,()=>panel.classList.remove('gm-arriving'));}
  function scrollInstant(target,block='start'){if(!target)return;const root=document.documentElement,previous=root.style.scrollBehavior;root.style.scrollBehavior='auto';target.scrollIntoView({behavior:'auto',block});root.style.scrollBehavior=previous;}
  function nativePageAsset(page){const original=$(`#page-${page} .reference-scan img`);return original?.currentSrc||original?.src||new URL(`assets/page-${String(page).padStart(2,'0')}.webp`,document.baseURI).href;}
  const exactTargetOverlay=null;
  function removeExactTargetOverlay(){}

  function setNativeTarget(target,{scroll=true}={}){
    if(exactTargetOverlay&&target!==exactTargetOverlay)removeExactTargetOverlay();
    $$('.gm-native-current').forEach(node=>node.classList.remove('gm-native-current'));
    currentNativeTarget=target||null;
    if(!currentNativeTarget)return;
    currentNativeTarget.classList.add('gm-native-current');
    if(scroll&&!currentNativeTarget.closest('.gm-floating-window')){const expected=currentNativeTarget;let remaining=6;const align=()=>{if(currentNativeTarget!==expected||remaining--<=0)return;const rect=expected.getBoundingClientRect(),offset=state.tab==='listen'&&innerWidth>1099?264:innerWidth<=1099?150:174;if(Math.abs(rect.top-offset)<=2)return;const root=document.documentElement,previous=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo({top:Math.max(0,window.scrollY+rect.top-offset),behavior:'auto'});root.style.scrollBehavior=previous;requestAnimationFrame(align);};align();}
  }
  function syncNativeSource({scroll=true}={}){
    if(state.returnRoute)return;
    let target=null;
    if(state.tab==='contracts')target=contractNativeTarget(contractSteps[state.contractIndex]);
    else if(state.tab==='categorize')target=currentCategoryStep()?.target||$(`#page-${currentCategoryStep()?.page} .native-document`);
    else if(state.tab==='evidence'){focusReading(scroll);return;}
    else if(state.tab==='listen'){const step=currentListeningStep();if(step?.kind==='guide'&&step.noteId)target=$(`[data-curation-note="${step.noteId}"]`);else if(step?.kind==='transcript'&&!$('#gm-transcript-window')?.hidden)target=$(`[data-floating-cue="${step.cue}"]`);target=target||nativeNoteSheet||$('#page-3 .native-document');}
    else if(state.tab==='writing'){focusModel(scroll);return;}
    setNativeTarget(target,{scroll});
  }
  const tasks={
    8:{name:'Task 8 · Report',genre:'Formal report',audience:'Inter-School Visual Media Society committee',purpose:'Persuade the committee not to choose Brighthouse Cinema.',words:'around 180',sources:'B2 Data File + listening notes',page:12,prohibition:'Use verified incompatibilities. Do not turn compliant facts into faults.'},
    9:{name:'Task 9 · Programme text',genre:'Festival programme copy',audience:'Visual Media Festival audience',purpose:'Explain the theme, outline the plot and promote the stand-out scene.',words:'around 120',sources:'B2 Data File',page:15,prohibition:'Do not repeat pre-filled metadata or convert production anecdotes into plot.'},
    10:{name:'Task 10 · Introductory speech',genre:'Spoken introduction',audience:'Post-screening discussion audience',purpose:'Open a balanced discussion on home/cinema viewing and blockbusters/low-budget films.',words:'around 200',sources:'B2 Data File + listening notes',page:17,prohibition:'Present both sides; do not turn forum hyperbole into certain fact.'}
  };
  const contractBossSteps=[
    {id:'boss-to',selector:'#page-4 .email-headers>div:nth-child(1)',excerpt:'To: Nico Lin',translation:'收件人：Nico Lin。',title:'先辨認寫作者身份',typeNumber:5,decision:'只控制身份／情境',analysis:'你是 Nico Lin。這個身份控制三項工作的共同情境，但不是任何一篇答案要抄寫的內容。',annotations:[{phrase:'Nico Lin',kind:'context'}]},
    {id:'boss-from',selector:'#page-4 .email-headers>div:nth-child(2)',excerpt:'From: Ringo Chow',translation:'寄件人：Ringo Chow。',title:'辨認任務發出者',typeNumber:5,decision:'只控制身份／情境',analysis:'Ringo Chow 發出三項工作。寄件者資料用來理解指示來源，不寫進答案。',annotations:[{phrase:'Ringo Chow',kind:'context'}]},
    {id:'boss-subject',selector:'#page-4 .email-headers>div:nth-child(3)',excerpt:'Subject: Things to do',translation:'主旨：要做的事情。',title:'辨認這是一封任務電郵',typeNumber:5,decision:'只作指路',sourceIds:['2019-B2-U0044'],annotations:[{phrase:'Things to do',kind:'hint'}]},
    {id:'boss-sent',selector:'#page-4 .email-headers>div:nth-child(4)',excerpt:'Sent: Sat 6 April 2019 9:02AM',translation:'寄出時間：2019 年 4 月 6 日星期六上午 9:02。',title:'鎖定資料先後',typeNumber:5,decision:'只用來判斷證據狀態',sourceIds:['2019-B2-U0045'],annotations:[{phrase:'Sat 6 April 2019 9:02AM',kind:'context'}]},
    {id:'boss-salutation',text:'Hi Nico',excerpt:'Hi Nico',translation:'Nico，你好：',title:'電郵稱呼不是答案內容',typeNumber:6,decision:'不寫入答案',sourceIds:['2019-B2-U0046'],annotations:[{phrase:'Hi Nico',kind:'reject'}]},
    {id:'boss-context',text:'We need to make sure we are on schedule',excerpt:'We need to make sure we are on schedule in our preparations for the screening of ‘The Electronic Durian’.',translation:'我們要確保《The Electronic Durian》放映會的籌備工作按進度進行。',title:'共同背景，不等於任務內容',typeNumber:4,decision:'不寫入答案',sourceIds:['2019-B2-U0057'],annotations:[{phrase:'on schedule',kind:'context'},{phrase:'screening of ‘The Electronic Durian’',kind:'context'}]},
    {id:'boss-task8',text:'First, write a brief report',excerpt:'First, write a brief report on the Brighthouse Cinema in Sha Tak for the next Inter-School Visual Media Society committee meeting.',translation:'首先，請為下次校際視像媒體學會委員會會議撰寫一份關於沙達 Brighthouse Cinema 的簡短報告。',title:'Task 8：先鎖定文體、主題與讀者',task:8,typeNumber:1,decision:'只控制語氣／格式',sourceIds:['2019-B2-U0058','2019-B2-U0059','2019-B2-U0060'],annotations:[{phrase:'write a brief report',task:8},{phrase:'Brighthouse Cinema in Sha Tak',task:8},{phrase:'next Inter-School Visual Media Society committee meeting',task:8}]},
    {id:'boss-task8-purpose',text:'We need to persuade the committee',excerpt:'We need to persuade the committee not to take this venue.',translation:'我們需要說服委員會不要選用這個場地。',title:'Task 8：記錄核心寫作目的',task:8,typeNumber:1,decision:'合併寫入',sourceIds:['2019-B2-U0061'],annotations:[{phrase:'persuade the committee not to take this venue',task:8,point:1}]},
    {id:'boss-task8-sources',text:'You can start by having a look at the minutes',excerpt:'You can start by having a look at the minutes from the committee meeting and Alia’s site visit notes as well as the notes you took from the video conference I had with Mira.',translation:'你可以參考委員會會議紀錄、Alia 的實地考察筆記，以及你在我與 Mira 的視像會議中所作的筆記。',title:'Task 8：辨認三條來源路線',task:8,typeNumber:5,decision:'只作指路',sourceIds:['2019-B2-U0062','2019-B2-U0063','2019-B2-U0064'],annotations:[{phrase:'minutes from the committee meeting',task:8,kind:'hint'},{phrase:'Alia’s site visit notes',task:8,kind:'hint'},{phrase:'notes you took from the video conference I had with Mira',task:8,kind:'hint'}]},
    {id:'boss-task9',text:'Second, write the text',excerpt:'Second, write the text for the Visual Media Festival programme for the ‘The Electronic Durian’.',translation:'第二，為視像媒體節的《The Electronic Durian》場刊撰寫文字。',title:'Task 9：鎖定節目冊文體與電影',task:9,typeNumber:2,decision:'只控制語氣／格式',sourceIds:['2019-B2-U0065','2019-B2-U0066'],annotations:[{phrase:'write the text',task:9},{phrase:'Visual Media Festival programme',task:9},{phrase:'‘The Electronic Durian’',task:9}]},
    {id:'boss-task9-theme-plot',text:'Include the main theme',excerpt:'Include the main theme of the film and an outline of the plot.',translation:'包括電影的主題和劇情概要。',title:'Task 9：逐項記錄指定內容',task:9,typeNumber:2,decision:'合併寫入',sourceIds:['2019-B2-U0067','2019-B2-U0068'],annotations:[{phrase:'main theme of the film',task:9,point:1},{phrase:'an outline of the plot',task:9,point:2}]},
    {id:'boss-task9-scene',text:'Don’t forget to mention',excerpt:'Don’t forget to mention that ‘stand-out scene’.',translation:'別忘了提及那個「最出色的場景」。',title:'Task 9：第三項內容不可漏寫',task:9,typeNumber:2,decision:'合併寫入',sourceIds:['2019-B2-U0069'],annotations:[{phrase:'‘stand-out scene’',task:9,point:3}]},
    {id:'boss-task9-sources',text:'You can start by looking at the interview',excerpt:'You can start by looking at the interview with Isabel Luna and the FilmTalk Forum to help you.',translation:'你可以參考 Isabel Luna 的訪問和 FilmTalk 論壇。',title:'Task 9：辨認兩條來源路線',task:9,typeNumber:5,decision:'只作指路',sourceIds:['2019-B2-U0070','2019-B2-U0071'],annotations:[{phrase:'interview with Isabel Luna',task:9,kind:'hint'},{phrase:'FilmTalk Forum',task:9,kind:'hint'}]},
    {id:'boss-task10',text:'Finally, you will be giving',excerpt:'Finally, you will be giving the introductory speech before the discussion, which will take place on the stage at the cinema after the screening of ‘The Electronic Durian’.',translation:'最後，你會在《The Electronic Durian》放映後、於戲院舞台上的討論開始前致開場辭。',title:'Task 10：鎖定演說文體、場合與時機',task:10,typeNumber:3,decision:'只控制語氣／格式',sourceIds:['2019-B2-U0072','2019-B2-U0073','2019-B2-U0074'],annotations:[{phrase:'introductory speech',task:10},{phrase:'before the discussion',task:10},{phrase:'on the stage at the cinema',task:10},{phrase:'after the screening of ‘The Electronic Durian’',task:10}]},
    {id:'boss-task10-theme',text:'The theme for the discussion',excerpt:'The theme for the discussion is the Current State of Cinema.',translation:'討論主題是「電影業現況」。',title:'Task 10：記錄討論總主題',task:10,typeNumber:3,decision:'合併寫入',sourceIds:['2019-B2-U0075'],annotations:[{phrase:'Current State of Cinema',task:10,point:1}]},
    {id:'boss-task10-full',text:'I want to see your speech',excerpt:'I want to see your speech written out in full.',translation:'我想看到你完整寫好的講稿。',title:'Task 10：提交完整講稿',task:10,typeNumber:5,decision:'只控制語氣／格式',sourceIds:['2019-B2-U0076'],annotations:[{phrase:'speech written out in full',task:10}]},
    {id:'boss-task10-sources',text:'Start by looking at the FilmTalk Forum',excerpt:'Start by looking at the FilmTalk Forum, our WhatsApp group as well as the notes you took from the video conference I had with Mira.',translation:'請先參考 FilmTalk 論壇、我們的 WhatsApp 群組，以及你在我與 Mira 的視像會議中所作的筆記。',title:'Task 10：辨認三條來源路線',task:10,typeNumber:5,decision:'只作指路',sourceIds:['2019-B2-U0077','2019-B2-U0078','2019-B2-U0079'],annotations:[{phrase:'FilmTalk Forum',task:10,kind:'hint'},{phrase:'our WhatsApp group',task:10,kind:'hint'},{phrase:'notes you took from the video conference I had with Mira',task:10,kind:'hint'}]},
    {id:'boss-followup',text:'I’ll try and catch up',excerpt:'I’ll try and catch up with you at school next week if I have time.',translation:'如果有時間，我下星期會在學校找你談談。',title:'可能的後續聯絡不是證據',typeNumber:6,decision:'不寫入答案',sourceIds:['2019-B2-U0080'],annotations:[{phrase:'I’ll try and catch up with you at school next week if I have time',kind:'reject'}]},
    {id:'boss-signature',text:'Mr Chow',excerpt:'Mr Chow',translation:'Chow 先生',title:'電郵署名不是答案內容',typeNumber:6,decision:'不寫入答案',sourceIds:['2019-B2-U0081'],annotations:[{phrase:'Mr Chow',kind:'reject'}]}
  ];
  const contractRoutes={
    'boss-task8-sources':[
      {id:'route-task8-minutes',sourceId:'2019-B2-U0062',task:8,page:6,selector:'#page-6 .meeting-minutes',label:'委員會會議紀錄',note:'先確認場地要求、原來的選址理由和委員會分歧；此步只加 Task 8 來源標記。'},
      {id:'route-task8-site',sourceId:'2019-B2-U0063',task:8,page:7,selector:'#page-7 .site-notes',label:'Alia 的實地考察筆記',note:'先確認 Brighthouse 的實際設施與衛生紀錄；內容取證留到後面的逐句分類。'},
      {id:'route-task8-notes',sourceId:'2019-B2-U0064',task:8,page:3,selector:'#page-3 .conference-notes',label:'視像會議聆聽筆記',note:'Task 8 還需要錄音中的輪椅、工作人手和 noodles 活動資料。下一步返回 Ringo 電郵。'}
    ],
    'boss-task9-sources':[
      {id:'route-task9-interview',sourceId:'2019-B2-U0070',task:9,page:8,selector:'#page-8 .interview',label:'Isabel Luna 訪問',note:'這份訪問是 Task 9 的情節主幹來源；此步只辨認文件，不提前抽取內容點。'},
      {id:'route-task9-forum',sourceId:'2019-B2-U0071',task:9,page:5,selector:'#page-5 .forum-document',label:'FilmTalk Forum',note:'論壇可補充主題和 stand-out scene 的觀眾反應。下一步返回 Ringo 電郵。'}
    ],
    'boss-task10-sources':[
      {id:'route-task10-forum',sourceId:'2019-B2-U0077',task:10,page:5,selector:'#page-5 .forum-document',label:'FilmTalk Forum',note:'Task 10 以論壇中的相反看法建立討論，而不是把留言當成確定事實。'},
      {id:'route-task10-chat',sourceId:'2019-B2-U0078',task:10,page:10,selector:'#page-10 .group-chat',label:'Committee WhatsApp 群組',note:'群組對話補充低成本電影的創新自由與觀眾反應；此步只加 Task 10 標記。'},
      {id:'route-task10-notes',sourceId:'2019-B2-U0079',task:10,page:3,selector:'#page-3 .conference-notes',label:'視像會議聆聽筆記',note:'錄音筆記補充 home viewing、blockbusters 與 low-budget films。下一步返回 Ringo 電郵。'}
    ]
  };
  const contractSteps=[];
  for(const boss of contractBossSteps){contractSteps.push({...boss,kind:'boss',page:4});for(const route of contractRoutes[boss.id]||[])contractSteps.push({...route,kind:'route',originId:boss.id,excerpt:boss.excerpt,translation:boss.translation,typeNumber:5,decision:'只作指路'});}
  const contractStepById=new Map(contractSteps.map((step,index)=>[step.id,{step,index}]));
  const noteDefinitions=[
    {id:'poster',label:'Short Video Competition · Poster',cue:28,check:'Correct URL: www.isvms.hk; QR code at the bottom-left corner.'},
    {id:'deadline',label:'Short Video Competition · Deadline',cue:34,check:'Extended deadline: 13 May.'},
    {id:'brighthouse',label:'Brighthouse Cinema',cue:70,check:'Isabel will still attend the screening in a wheelchair; wheelchair access and a ramp to the stage are required; 3D headsets must be distributed quickly to avoid delays; at least 10 ushers are needed; noodles will be given out during the metal noodles scene as a key fun element; permission to bring in outside food is essential.'},
    {id:'prize',label:'Prize Giving Ceremony',cue:80,check:'Cultural Plaza, Central; Saturday 22 June; 7:30 p.m.'},
    {id:'cinema-home',label:'Speech · cinema vs home',cue:93,check:'Home VR can provide the same 360-degree experience from the sofa; there is no need to go to the cinema.'},
    {id:'film-budget',label:'Speech · blockbusters vs low-budget films',cue:101,check:'Big studios focus more resources on expensive blockbusters; successful blockbusters can make bigger profits; studios launch enormous multi-million-dollar advertising and marketing campaigns; small low-budget filmmakers cannot compete.'}
  ];
  for(const note of noteDefinitions)if(voice.notes[note.id])note.check=voice.notes[note.id].join('\n');
  const nativeNoteSheet=$('#page-3 .conference-notes');
  const nativeNoteAnchor=document.createComment('2019 B2 native note sheet mount point');
  if(nativeNoteSheet)nativeNoteSheet.parentNode.insertBefore(nativeNoteAnchor,nativeNoteSheet);
  const categoryTaskLetter={8:'A',9:'B',10:'C'};
  function currentCategoryStep(){state.categoryIndex=Math.max(0,Math.min(categorySteps.length-1,state.categoryIndex));return categorySteps[state.categoryIndex];}
  function categoryCutoff(){const active=stagePosition(state.tab),target=stagePosition('categorize');return active<target?-1:active>target?categorySteps.length-1:state.categoryIndex;}
  function wrapCategoryNoiseText(target){
    if(!target||$('.gm-category-note-strike',target))return;
    const nodes=[];const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);let node;
    while((node=walker.nextNode()))if(node.textContent.trim()&&!node.parentElement.closest('textarea'))nodes.push(node);
    for(const textNode of nodes){const span=document.createElement('span');span.className='gm-category-note-strike';textNode.parentNode.insertBefore(span,textNode);span.append(textNode);}
  }
  function prepareCategoryTargets(){
    for(const step of categorySteps){
      if(!step.target)continue;
      step.target.dataset.categoryStep=step.id;
      if(step.kind==='page'){
        const page=step.target.closest('.recreated-page');if(!page)continue;
        page.classList.add('gm-category-page');const stampTargets=step.entry.stampTargets||[{id:step.id,target:step.target,tasks:step.entry.tasks}];step.stampGroups=[];
        for(const spec of stampTargets){const target=spec.target||$(spec.selector);if(!target)continue;target.classList.add('gm-category-source-heading');target.dataset.categoryStampOwner=step.id;let holder=$(`[data-category-stamp-group="${spec.id}"]`,target);
          if(!holder){holder=document.createElement('span');holder.className='gm-category-page-stamps';holder.dataset.categoryStampGroup=spec.id;holder.setAttribute('aria-label','這份來源的任務標記');target.prepend(holder);}
          step.stampGroups.push({holder,target,tasks:spec.tasks});}
      }else{
        step.target.classList.add('gm-category-note-target');if(step.entry.kind==='task')step.target.classList.add('gm-category-note-task',`gm-category-note-task-${step.entry.task}`);else step.target.classList.add('gm-category-note-noise');
        step.target.dataset.categoryLetter=step.entry.task?categoryTaskLetter[step.entry.task]:'×';
        step.target.setAttribute('aria-label',`${step.target.textContent.trim()} · ${step.entry.kind==='task'?`分類：Task ${step.entry.task}`:'Type 6：不供三篇作文取證'}`);
        if(step.entry.kind==='noise')wrapCategoryNoiseText(step.target);
      }
    }
  }
  function selectedCategoryTasks(step){return Object.hasOwn(state.categories,step.id)?state.categories[step.id]:step.entry.initialTasks;}
  function displayedCategoryTasks(step){
    if(stagePosition(state.tab)<=1)return selectedCategoryTasks(step);
    if(step.page===10&&state.tab!=='writing'&&(state.tab!=='evidence'||state.evidenceIndex<metalScene))return [10];
    return step.entry.tasks;
  }
  function syncCategoryMarks(animate=null){
    const cutoff=categoryCutoff();
    for(const step of categorySteps){
      const reached=step.index<=cutoff;
      if(step.kind==='page'){
        const selected=reached?displayedCategoryTasks(step):[];
        for(const group of step.stampGroups||[]){const owned=selected.filter(task=>group.tasks.includes(task)),signature=owned.join(','),{holder,target}=group;
          if(holder.dataset.tasks!==signature){holder.dataset.tasks=signature;holder.replaceChildren();for(const task of owned){const stamp=document.createElement('span');stamp.className=`gm-category-page-stamp task${task}`;stamp.textContent=categoryTaskLetter[task];stamp.dataset.task=String(task);stamp.setAttribute('role','img');stamp.setAttribute('aria-label',`來源分類：Task ${task}`);if(animate?.page===step.page&&animate.task===task)stamp.classList.add('is-new');holder.append(stamp);}}
          target.classList.toggle('has-category-stamps',owned.length>0);}
      }else step.target?.classList.toggle('is-revealed',reached);
    }
    const animated=$('.gm-category-page-stamp.is-new');if(animated)afterMotion(animated,'animationend',760,()=>animated.classList.remove('is-new'));
  }
// The checked print inventory follows the actual DOM. Anonymous text spans keep the
// original emphasis, translations and sentence boundaries, even across inline nodes.
// Targets stay attached on resize; no nearest-match search or absolute-position clone.
function installPrintAnchors(root, records) {
  const out = new Map(records.map(rec => [rec.id, []]));
  if (records.length !== out.size) throw new Error('Duplicate 2019 print step');
  const compact = text => text.replace(/\s/g, '');
  const precise = (el, ids) => {
    if (ids.length) el.dataset.printIds = ids.join(' ');
    return el;
  };
  function assign(el, rec, visual) {
    el.dataset.printId = rec.id;
    if (visual) el.dataset.printVisual = visual;
    out.get(rec.id).push(el);
  }
  const pageRoots = new Map();
  const findPage = n => root.querySelector('#page-' + n + ' .native-document');
  const prior = root.querySelectorAll('.native-document [data-print-id]');
  if (prior.length) {
    prior.forEach(el => out.get(el.dataset.printId)?.push(el));
    if ([...out.values()].every(group => group.length)) return out;
    throw new Error('Incomplete existing 2019 print anchors');
  }
  // Stage 4 uses a logical document order, distinct from the physical order on DF9.
  for (const n of [5,6,7,8,9,10,11]) {
    const page = findPage(n);
    if (!page) throw new Error('Missing 2019 Data File ' + n);
    pageRoots.set(n, page);
    const rows = records.filter(item => item.page === n).sort((a,b) => a.order - b.order);
    const ack = rows.find(item => item.category === 'acknowledgement');
    if (ack && !page.querySelector('.source-acknowledgement')) {
      const p = document.createElement('p');
      p.className = 'source-acknowledgement';
      p.lang = 'en';
      const title = 'HKDSE Question Papers', [start, end] = ack.excerpt.split(title);
      const em = document.createElement('em');
      em.textContent = title;
      p.append(start, em, end);
      page.querySelector('.end-note').after(p);
    }
    // Derive the complete page reading text and prove identity before wrapping.
    // Compact offsets count UTF-16 units, so an emoji is never split in half.
    const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let allText = '', node;
    while ((node = walker.nextNode())) {
      if (!node.data.trim() || node.parentElement.closest('.translation,.native-label,.reference-scan,.native-document [lang="zh-Hant"],.gm-category-page-stamp')) continue;
      const chars = [];
      for (let i=0; i<node.length; i++) if (!/\s/.test(node.data[i])) chars.push(i);
      nodes.push({node, chars, start:allText.length, end:allText.length+chars.length});
      allText += compact(node.data);
    }
    const slices = [];
    let cursor = 0;
    for (const rec of rows) {
      const text = compact(rec.excerpt), end = cursor + text.length;
      if (!text || allText.slice(cursor,end) !== text) throw new Error('2019 source changed at ' + rec.id);
      if (rec.visual && !page.querySelector(rec.visual)) throw new Error('Missing 2019 visual ' + rec.id);
      slices.push({rec,start:cursor,end});
      cursor = end;
    }
    if (cursor !== allText.length) throw new Error('Unmapped 2019 text on DF ' + n);
    pageRoots.set(n,{page,nodes,slices});
  }
  for (const {page,nodes,slices} of pageRoots.values()) {
    for (const {node,chars,start,end} of nodes) {
      const fragment = document.createDocumentFragment();
      let pos = 0;
      for (const row of slices) {
        if (row.end <= start || row.start >= end) continue;
        const rec = row.rec;
        const lo = Math.max(start,row.start), hi = Math.min(end,row.end);
        const left = chars[lo-start], right = chars[hi-start-1]+1;
        const svgText = node.parentElement.closest('svg text');
        if (svgText) {
          if (lo !== start || hi !== end) throw new Error('Split visual ' + rec.id);
          assign(precise(svgText,rec.ids),rec,'dimension');
          continue;
        }
        const span = document.createElement('span');
        if (node.parentElement.closest('.forum-post header,.forum-footer')) {
          Object.assign(span.style,{display:'inline',font:'inherit',margin:'0',color:'inherit',float:'none'});
        }
        assign(span,rec);
        if (left>pos) fragment.append(node.data.slice(pos,left));
        if (!rec.anchors?.length) {
          span.textContent = node.data.slice(left,right);
          precise(span,rec.ids);
        } else {
          // A sentence may support several different claims. Only its cited
          // clause gets evidence-use ink; the outer target is for reading focus.
          let at = left;
          for (const [a,b,id] of rec.anchors) {
            const i = Math.max(lo,row.start+a), j = Math.min(hi,row.start+b);
            if (i>=j) continue;
            const x = chars[i-start], y = chars[j-start-1]+1;
            if (x>at) span.append(node.data.slice(at,x));
            const mark = precise(document.createElement('span'),[id]);
            mark.textContent = node.data.slice(x,y);
            span.appendChild(mark);
            at = y;
          }
          if (at<right) span.append(node.data.slice(at,right));
        }
        fragment.appendChild(span);
        pos = right;
      }
      if (pos>0) {
        if (pos<node.length) fragment.append(node.data.slice(pos));
        node.replaceWith(fragment);
      }
    }
    for (const {rec} of slices) if (rec.visual) {
      const visual = page.querySelector(rec.visual);
      assign(precise(visual,rec.ids),rec,rec.id === 'P07.14' ? 'stairs' : (visual.matches('img') ? 'photo' : 'arrow'));
    }
  }
  for (const rec of records) {
    const targets = out.get(rec.id);
    if (!targets.length || compact(targets.map(el=>el.textContent).join('')) !== compact(rec.excerpt)) {
      throw new Error('Incorrect native target ' + rec.id);
    }
  }
  return out;
}

  const anchored=installPrintAnchors($('#reader'),sourceEvidenceUnits);
  prepareCategoryTargets();
  const shell=document.createElement('section');
  shell.id='super-curation';shell.className='gm-shell';shell.setAttribute('aria-labelledby','gm-title');
  shell.innerHTML=`
    <nav class="gm-tabs" role="tablist" aria-label="Super Curation 五個階段">
      <button class="gm-tab" role="tab" data-tab="contracts" aria-controls="gm-contracts"><span class="gm-stage-dot">1</span><span class="gm-stage-label">任務指示</span><small class="gm-stage-count"></small></button>
      <button class="gm-tab" role="tab" data-tab="categorize" aria-controls="gm-categorize"><span class="gm-stage-dot">2</span><span class="gm-stage-label">資料分類</span><small class="gm-stage-count"></small></button>
      <button class="gm-tab" role="tab" data-tab="listen" aria-controls="gm-listen"><span class="gm-stage-dot">3</span><span class="gm-stage-label">聆聽錄音</span><small class="gm-stage-count"></small></button>
      <button class="gm-tab" role="tab" data-tab="evidence" aria-controls="gm-evidence"><span class="gm-stage-dot">4</span><span class="gm-stage-label">逐句取證</span><small class="gm-stage-count"></small></button>
      <button class="gm-tab" role="tab" data-tab="writing" aria-controls="gm-writing"><span class="gm-stage-dot">5</span><span class="gm-stage-label">三篇寫作</span><small class="gm-stage-count"></small></button>
    </nav>
    <aside class="gm-dock" aria-label="Super Curation 指導卡">
      <div class="gm-dock-top"><span>SUPER CURATION · 2019 B2</span><button type="button" id="gm-close-curation" aria-label="離開 Curation">×</button></div>
      <div class="gm-controller" aria-label="Super Curation controller">
        <div class="gm-controller-nav"><button class="gm-btn" id="gm-prev-step">← 上一步</button><button class="gm-btn" id="gm-help" aria-haspopup="dialog" aria-controls="gm-help-dialog">需要更多協助</button><button class="gm-btn primary" id="gm-next-step">下一步 →</button></div>
        <div class="gm-controller-state"><strong id="gm-step-status">Chapter 1</strong><p class="gm-cumulative-status" id="gm-cumulative-status" hidden></p><div class="gm-annotation-key" aria-label="原卷標記顏色說明"><span class="task8">青色：Task A／8 可用內容</span><span class="task9">黃色：Task B／9 可用內容</span><span class="task10">粉紅：Task C／10 可用內容</span><span class="context">綠色：背景／來源路線</span><span class="reject">紅線：不寫入</span></div><button class="gm-btn" id="gm-spotlight-toggle" aria-pressed="false">Spotlight：關</button><button class="gm-icon-btn" id="gm-bookmark" aria-pressed="false" aria-label="將目前位置加入書籤">☆</button><label>書籤 <select id="gm-bookmark-jump" aria-label="跳至書籤"><option value="">選擇書籤</option></select></label></div>
      </div>
      <div class="gm-dock-body">
        <section class="gm-panel" id="gm-contracts" role="tabpanel" data-panel="contracts"></section>
        <section class="gm-panel" id="gm-categorize" role="tabpanel" data-panel="categorize" hidden></section>
        <section class="gm-panel" id="gm-listen" role="tabpanel" data-panel="listen" hidden></section>
        <section class="gm-panel" id="gm-evidence" role="tabpanel" data-panel="evidence" hidden></section>
        <section class="gm-panel" id="gm-writing" role="tabpanel" data-panel="writing" hidden></section>
      </div>
      <details class="gm-save"><summary>遊戲存檔 · 自動儲存 / 匯出 / 匯入</summary><div class="gm-save-grid"><label>遊戲存檔 <select id="gm-slot" aria-label="選擇存檔格">${[1,2,3,4,5].map(index=>`<option value="${index}">Slot ${index}</option>`).join('')}</select></label><button class="gm-btn" id="gm-save-now">儲存</button><button class="gm-btn" id="gm-export">匯出存檔</button><label class="gm-btn gm-import">匯入存檔<input id="gm-import" type="file" accept="application/json,.json"></label></div><small id="gm-save-status" role="status"></small></details>
    </aside>
    <aside class="gm-evidence-rail" aria-label="三項寫作證據庫"><h2>三項寫作證據庫</h2><p>紅線＝範文已使用；Type 6 紅線才表示不採用。</p><div id="gm-rail-groups"></div></aside>
    <button class="gm-return-route" id="gm-return-route" hidden>↩ 返回 Super Curation</button>
    <div class="gm-spotlight" aria-hidden="true" hidden><i data-mask="top"></i><i data-mask="right"></i><i data-mask="bottom"></i><i data-mask="left"></i></div>
    <aside class="gm-floating-window gm-transcript-window" id="gm-transcript-window" hidden aria-label="浮動錄音稿"><div class="gm-window-head"><strong>完整錄音稿 · 107 cues</strong><button class="gm-window-toggle" data-toggle-translation aria-pressed="false">中文對照</button><span>拖曳移動 · 四角調整大小</span><button class="gm-window-close" data-close-window="transcript" aria-label="關閉浮動錄音稿">×</button></div><div class="gm-window-body"></div><span class="gm-resize-handle nw" data-resize="nw"></span><span class="gm-resize-handle ne" data-resize="ne"></span><span class="gm-resize-handle sw" data-resize="sw"></span><span class="gm-resize-handle se" data-resize="se"></span></aside>
    <aside class="gm-floating-window gm-model-preview" id="gm-model-preview" hidden aria-label="範文來源預覽"><div class="gm-window-head"><strong>Model → original source</strong><span>拖曳移動 · 四角調整大小</span><button class="gm-window-close" data-close-window="preview" aria-label="關閉來源預覽">×</button></div><div class="gm-window-body"></div><span class="gm-resize-handle nw" data-resize="nw"></span><span class="gm-resize-handle ne" data-resize="ne"></span><span class="gm-resize-handle sw" data-resize="sw"></span><span class="gm-resize-handle se" data-resize="se"></span></aside>
    <dialog id="gm-help-dialog" class="gm-help-dialog"><form method="dialog"><button class="gm-window-close" value="close" aria-label="關閉協助">×</button><p class="gm-kicker">Contextual help</p><h3>需要更多協助</h3><div id="gm-help-content"></div><label><strong>我的問題（只保留在本機存檔）</strong><textarea id="gm-question-draft" rows="5" maxlength="5000"></textarea></label><div class="gm-btn-row"><button class="gm-btn primary" value="close">保留問題並返回</button></div></form></dialog>
    <p id="gm-live" class="gm-live" aria-live="polite"></p>`;
  $('.hero').insertAdjacentElement('afterend',shell);
  const writingPractice=document.createElement('section');
  writingPractice.id='gm-writing-practice';writingPractice.className='gm-writing-practice';writingPractice.hidden=true;writingPractice.setAttribute('aria-label','2019 B2 PP writing practice');
  $('#reader').append(writingPractice);
  const launch=document.createElement('button');launch.type='button';launch.id='gm-curation-toggle';launch.className='curation-launch';launch.textContent='✦ 離開 Curation';$('.toolbar')?.append(launch);
  document.body.classList.add('gm-curation-active');document.documentElement.classList.add('gm-curation-active-root');
  let curationOpen=true;
  function setCurationOpen(value){if(!value){stopReview();closeModelPreview();cancelFlight();}curationOpen=Boolean(value);shell.hidden=!curationOpen;syncProjectedListeningNotes();if(curationOpen&&state.tab==='writing'&&currentWritingStep().kind==='source')renderWriting();document.body.classList.toggle('gm-curation-active',curationOpen);document.documentElement.classList.toggle('gm-curation-active-root',curationOpen);launch.textContent=curationOpen?'✦ 離開 Curation':'✦ Super Curation';launch.setAttribute('aria-pressed',String(curationOpen));if(curationOpen)requestAnimationFrame(()=>{syncNativeSource({scroll:true});trackSpotlight();});else{suspendSpotlight();removeExactTargetOverlay();}}
  const footer=$('body>footer');if(footer)footer.textContent='來源：2019 Paper 3.pdf、原裝 Part B 錄音、canonical fact-line analysis 及 length-controlled model set。19 頁已逐頁核對；中文只作學習輔助，英文原卷為準。';
  $('#gm-slot').value=activeSlot;
  const cueTranslations=new Map(),cueTeaching=new Map();
  for(const unit of units){
    const link=voice.links[short(unit.id)];
    const index=link?Math.max(9,parseInt(link.cue.slice(1),10)-1):unit.audioCue?.index;
    if(!Number.isInteger(index))continue;
    const teaching=cueTeaching.get(index)||[];
    teaching.push({id:unit.id,decision:unit.decision,tasks:unit.tasks,typeNumber:unit.typeNumber});
    cueTeaching.set(index,teaching);
    if(unit.translation){
      const list=cueTranslations.get(index)||[];
      if(!list.includes(unit.translation))list.push(unit.translation);
      cueTranslations.set(index,list);
    }
  }
  for(const c of listeningData.cues)if(c.translation)cueTranslations.set(c.index,[c.translation]);

  const transcriptTranslationFallbacks=new Map([
    [0,'請翻到資料檔第 2 頁。'],
    [1,'你將聽到一段視像會議錄音，內容是校際視像媒體學會主席 Myra Ray 女士與 Ringo Chow 之間的討論。'],
    [2,'請在適當的標題下記下筆記。'],
    [3,'播放錄音前，你有五分鐘閱讀答題簿和資料檔，以熟習情境和各項任務。'],
    [4,'請按照答題簿上的指示及錄音內容完成各項任務。'],
    [5,'所需資料均載於答題簿、資料檔和錄音之中。'],
    [6,'聆聽時，你可在資料檔第 3 頁記下筆記。'],
    [7,'你現在有五分鐘熟習答題簿和資料檔。'],
    [8,'錄音即將開始。請翻到資料檔第 3 頁。'],
    [12,'哦。'],
    [15,'真的嗎？'],
    [18,'對。'],
    [23,'好。'],
    [25,'你說甚麼？'],
    [26,'她有在海報上加上二維碼嗎？'],
    [35,'好。'],
    [37,'對。'],
    [40,'好，我們談下一項：Bright House Cinema。'],
    [47,'我是指輪椅通行方面。'],
    [56,'對，對。'],
    [77,'等一下，讓我記下來。你剛才說哪一天？'],
    [80,'好，七時三十分。'],
    [88,'是嗎？'],
    [98,'對，我知道。'],
    [100,'對，我知道。'],
    [103,'本卷的聆聽部分到此結束。'],
    [104,'你現在有一小時十五分鐘完成 B1 部或 B2 部的書面任務。'],
    [105,'時間結束時會有廣播通知。'],
    [106,'現在請除下耳機，並關掉收音機。']
  ]);
  for(const [cueIndex,translation] of transcriptTranslationFallbacks)if(!cueTranslations.has(cueIndex))cueTranslations.set(cueIndex,[translation]);
  const transcriptSections=new Map([[0,'Instructions'],[9,'Short Video Competition'],[40,'Brighthouse Cinema'],[71,'Prize Giving Ceremony'],[81,'Cinema and home viewing'],[94,'Blockbusters and low-budget films'],[103,'Closing instructions']]);
  const listeningGuideSpecs=[
    {id:'guide-poster',cue:28,noteId:'poster',title:'短片比賽海報',lead:'聽出修正後的網址，並確認 QR code 的位置。',taskLabel:'Type 6 · 完成筆記，不供三篇作文取證'},
    {id:'guide-deadline',cue:34,noteId:'deadline',title:'短片比賽截止日期',lead:'辨認延期後的最終日期，而不是原來的日期。',taskLabel:'Type 6 · 完成筆記，不供三篇作文取證'},
    {id:'guide-brighthouse',cue:70,noteId:'brighthouse',title:'Brighthouse Cinema',lead:'把輪椅上台、人手和 noodles 活動的必要條件合併進同一欄。',taskLabel:'Task 8 · 錄音證據'},
    {id:'guide-prize',cue:80,noteId:'prize',title:'頒獎禮資料',lead:'核對場地、日期和時間；這些資料只完成筆記表。',taskLabel:'Type 6 · 完成筆記，不供三篇作文取證'},
    {id:'guide-cinema-home',cue:93,noteId:'cinema-home',title:'戲院與家中觀影',lead:'只記錄錄音對 home VR 的說法；Data File 的相反觀點留待 Stage 4。',taskLabel:'Task 10 · 錄音證據'},
    {id:'guide-film-budget',cue:101,noteId:'film-budget',title:'大片與低成本電影',lead:'只記錄錄音中的資源、利潤和宣傳競爭；不要提前加入其他來源。',taskLabel:'Task 10 · 錄音證據'},
    {id:'guide-content-end',cue:102,noteId:null,title:'錄音內容終點',lead:'聽到「I’ll pass on your message」後，內容筆記已完成；下一段開始逐句核對完整錄音稿。',taskLabel:'內容終點 · 後續行政對話仍會逐句核對'}
  ];
  const listeningGuideSteps=listeningGuideSpecs.map((spec,index)=>({...spec,kind:'guide',index,from:index===0?listeningData.cues[9].start:listeningData.cues[listeningGuideSpecs[index-1].cue].end,end:listeningData.cues[spec.cue].end}));
  const listeningTranscriptSteps=listeningData.cues.map((cue,cueIndex)=>{const teaching=cueTeaching.get(cueIndex)||[],tasks=[...new Set(teaching.flatMap(item=>item.tasks))];return {id:`transcript-${cueIndex}`,kind:'transcript',index:LISTEN_GUIDE_COUNT+cueIndex,cue:cueIndex,title:`逐句錄音稿 · Cue ${cueIndex+1}`,lead:cue.text,tasks,rejected:teaching.length>0&&teaching.every(item=>item.decision==='不寫入答案'),teaching};});
  const listeningSteps=[...listeningGuideSteps,...listeningTranscriptSteps];
  function currentListeningStep(){state.listenIndex=Math.max(0,Math.min(listeningSteps.length-1,state.listenIndex));return listeningSteps[state.listenIndex];}
  function currentWritingStep(){state.writingIndex=Math.max(0,Math.min(writingSteps.length-1,Number(state.writingIndex)||0));const step=writingSteps[state.writingIndex];if(step&&step.task!==Number(state.writingTask)){state.writingTask=step.task;state.writingPositions[step.task]=step.index;}return step;}
  function bookmarkKey(){if(state.tab==='categorize')return `categorize:${currentCategoryStep()?.id}`;if(state.tab==='evidence')return `evidence:${state.unitId}`;if(state.tab==='listen')return `listen:${currentListeningStep()?.id}`;if(state.tab==='writing')return `writing:${currentWritingStep()?.id}`;return `contracts:${state.contractIndex}`;}
  function bookmarkLabel(key){const [kind,value]=key.split(':');if(kind==='categorize'){const step=categorySteps.find(item=>item.id===value);return `分類 · ${step?.title||'已儲存位置'}`;}if(kind==='evidence'){const index=evidenceIndexById.get(value),step=index==null?null:evidenceUnits[index];return `取證 · ${index==null?'已儲存位置':`${index+1}/${evidenceUnits.length} · ${evidenceStepLabel(step)}`}`;}if(kind==='listen'){const step=listeningSteps.find(item=>item.id===value);return `聆聽 · ${step?.index+1||1}/${LISTEN_STEP_COUNT} · ${step?.title||'已儲存位置'}`;}if(kind==='writing'){const step=writingSteps.find(item=>item.id===value);return `寫作 · ${step?`${step.index+1}/${writingSteps.length} · Task ${step.task} · ${writingStepLabel(step)}`:`Task ${value}`}`;}if(kind==='contracts')return `任務指示 · ${Number(value)+1}/${contractSteps.length}`;return '任務指示';}
  function updateBookmarks(){const select=$('#gm-bookmark-jump');if(!select)return;select.innerHTML='<option value="">選擇書籤</option>'+state.bookmarks.filter(key=>matches(bookmarkLabel(key),bookmarkSearch.value)).map(key=>`<option value="${escape(key)}">${escape(bookmarkLabel(key))}</option>`).join('');const saved=state.bookmarks.includes(bookmarkKey());$('#gm-bookmark').setAttribute('aria-pressed',String(saved));$('#gm-bookmark').textContent=saved?'★':'☆';}
  function updateController(){
    const status=$('#gm-step-status');if(!status)return;
    const chapterIndex=stagePosition(state.tab)+1;let detail='';
    if(state.tab==='contracts')detail=`${state.contractIndex+1}/${contractSteps.length} · ${contractSteps[state.contractIndex]?.id||'boss email'}`;
    else if(state.tab==='categorize'){const step=currentCategoryStep();detail=`${state.categoryIndex+1}/${categorySteps.length} · ${step?.title||'資料分類'}`;}
    else if(state.tab==='evidence'){const panel=currentExplorerPanel();const item=panel?currentUnit(panel):{list:[],index:0};detail=item.unit?`${item.index+1}/${item.list.length} · ${evidenceStepLabel(item.unit)}`:'準備取證';}
    else if(state.tab==='listen'){const step=currentListeningStep();detail=`${state.listenIndex+1}/${LISTEN_STEP_COUNT} · ${step?.title||'聆聽錄音'}`;}
    else if(state.tab==='writing'){const step=currentWritingStep();detail=`${step.index+1}/${writingSteps.length} · Task ${step.task} · ${step.kind==='prep'?step.title:step.kind==='model'?`範文第 ${step.modelOrdinal} 項`:step.kind==='source'?'核對原文':'返回範文'}`;}
    else detail='task instructions';
    status.textContent=`Chapter ${chapterIndex}/5 · ${detail}`;const cumulative=$('#gm-cumulative-status');if(cumulative){cumulative.hidden=true;cumulative.textContent='';}updateBookmarks();shell.style.setProperty('--gm-stage-progress',`${(chapterIndex-1)*20}%`);
    $$('.gm-tab').forEach((button,index)=>{const complete=state.completedTabs.includes(button.dataset.tab),active=index===chapterIndex-1;button.classList.toggle('is-complete',complete);button.dataset.stageState=complete?'完成':active?'目前':'未到';button.setAttribute('aria-label',`${button.querySelector('.gm-stage-label')?.textContent||button.textContent.trim()} · ${button.dataset.stageState}`);const dot=$('.gm-stage-dot',button),count=$('.gm-stage-count',button);if(dot)dot.textContent=complete?'✓':String(index+1);if(count)count.textContent=complete?'完成':active?(state.tab==='contracts'?`${state.contractIndex+1}/${contractSteps.length}`:state.tab==='categorize'||state.tab==='evidence'?detail.split(' · ')[0]:state.tab==='listen'?`${state.listenIndex+1}/${LISTEN_STEP_COUNT}`:state.tab==='writing'?`${state.writingIndex+1}/${writingSteps.length}`:''):'';});
    const next=$('#gm-next-step');if(next&&state.tab==='contracts')next.textContent=state.contractIndex===contractSteps.length-1?'完成 Stage 1 →':'下一步 →';else if(next&&state.tab==='categorize')next.textContent=state.categoryIndex===categorySteps.length-1?'完成本章 ✓':'下一步 →';else if(next&&state.tab==='listen'){const step=currentListeningStep(),done=state.listenCompleted.includes(step.id);next.textContent=step.kind==='guide'&&!done?'播放至停頓點 →':state.listenIndex===LISTEN_STEP_COUNT-1?'完成 Stage 3 →':step.kind==='guide'&&state.listenIndex===LISTEN_GUIDE_COUNT-1?'開始逐句核對 →':'下一步 →';}else if(next&&state.tab==='evidence')next.textContent=state.evidenceIndex===evidenceUnits.length-1?'完成本章 ✓':'下一步 →';else if(next&&state.tab==='writing')next.textContent=state.writingIndex===writingSteps.length-1?'完成 Stage 5 ✓':'下一步 →';else if(next)next.textContent='下一步 →';
    const spotlight=$('#gm-spotlight-toggle');if(spotlight){spotlight.setAttribute('aria-pressed',String(state.spotlight));spotlight.textContent=`Spotlight：${state.spotlight?'開':'關'}`;}
    $('#gm-return-route').hidden=!state.returnRoute;const saveStatus=$('#gm-save-status');if(saveStatus&&!saveStatus.textContent.trim())saveStatus.textContent=`Slot ${activeSlot} · 已自動儲存在這部裝置`;
    updateRouteControls();
  }
  function applyWindowLayout(element,key){const layout=state.windowLayout?.[key];if(!layout)return;for(const property of ['left','top','width','height'])if(Number.isFinite(layout[property]))element.style[property]=`${layout[property]}px`;element.style.right='auto';}
  function storeWindowLayout(element,key){const rect=element.getBoundingClientRect();state.windowLayout[key]={left:Math.round(rect.left),top:Math.round(rect.top),width:Math.round(rect.width),height:Math.round(rect.height)};save();}
  function clampWindow(element){if(element.hidden)return;const rect=element.getBoundingClientRect(),view=windowBox(element);const width=Math.min(rect.width,view.width-8),height=Math.min(rect.height,view.height-8);const left=Math.max(view.left+4,Math.min(rect.left,view.left+view.width-width-4)),top=Math.max(view.top+4,Math.min(rect.top,view.top+view.height-height-4));Object.assign(element.style,{left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`,right:'auto'});}
  function bindFloatingWindow(element,key){
    let operation=null;const head=$('.gm-window-head',element);
    element.addEventListener('pointerdown',event=>{const corner=event.target.dataset.resize;if((!corner&&!event.target.closest('.gm-window-head'))||event.target.closest('button,input,select,textarea'))return;event.preventDefault();const rect=element.getBoundingClientRect();operation={pointer:event.pointerId,corner,move:!corner,x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height};element.setPointerCapture(event.pointerId);});
    element.addEventListener('pointermove',event=>{if(!operation)return;const dx=event.clientX-operation.x,dy=event.clientY-operation.y,view=windowBox(element);let {left,top,width,height}=operation;if(operation.move){left+=dx;top+=dy;}else{if(operation.corner.includes('w')){left+=dx;width-=dx;}else width+=dx;if(operation.corner.includes('n')){top+=dy;height-=dy;}else height+=dy;const minWidth=Math.min(320,view.width-8),minHeight=Math.min(210,view.height-8);if(width<minWidth){if(operation.corner.includes('w'))left-=minWidth-width;width=minWidth;}if(height<minHeight){if(operation.corner.includes('n'))top-=minHeight-height;height=minHeight;}}width=Math.min(width,view.width-8);height=Math.min(height,view.height-8);left=Math.max(view.left+4,Math.min(left,view.left+view.width-width-4));top=Math.max(view.top+4,Math.min(top,view.top+view.height-height-4));Object.assign(element.style,{left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`,right:'auto'});});
    const finish=()=>{if(!operation)return;operation=null;storeWindowLayout(element,key);};element.addEventListener('pointerup',finish);element.addEventListener('lostpointercapture',finish);head?.setAttribute('title','拖曳移動；四角可調整大小');applyWindowLayout(element,key);
  }
  function renderTranscriptWindow(){
    const windowNode=$('#gm-transcript-window'),body=$('.gm-window-body',windowNode);body.innerHTML=listeningTranscriptSteps.map(step=>{const cue=listeningData.cues[step.cue],taskClasses=step.tasks.map(task=>`task${task}`).join(' ');return `${transcriptSections.has(cue.index)?`<h3 class="gm-transcript-section">${escape(transcriptSections.get(cue.index))}</h3>`:''}<section class="gm-floating-cue ${taskClasses} ${step.rejected?'has-rejection':''}" data-floating-cue="${cue.index}" data-listen-step="${step.id}"><h4><span>${formatTime(cue.start)}–${formatTime(cue.end)}</span><span>${escape(cue.speaker)}</span></h4><p lang="en"><span>${transcriptHTML(cue)}</span></p>${cueTranslations.has(cue.index)?`<p class="gm-floating-translation" lang="zh-Hant">${escape(cueTranslations.get(cue.index).join('／'))}</p>`:''}${step.teaching.length?`<div class="gm-floating-status">${step.teaching.slice(0,3).map(item=>`<span>${escape(item.decision)}${item.tasks.length?` · Task ${item.tasks.join(' / Task ')}`:''}</span>`).join('')}</div>`:''}</section>`;}).join('');
  }
  function syncListeningMarks({scrollCurrent=false}={}){const step=currentListeningStep(),projectAll=stagePosition(state.tab)>stagePosition('listen');$$('.gm-floating-cue').forEach(section=>{const cue=Number(section.dataset.floatingCue),savedReviewed=state.listenCompleted.includes(`transcript-${cue}`),savedHeard=state.heardCues.includes(cue);section.classList.toggle('is-step-current',state.tab==='listen'&&step?.kind==='transcript'&&step.cue===cue);section.classList.toggle('is-reviewed',projectAll||savedReviewed);section.classList.toggle('is-heard',projectAll||savedHeard);section.classList.toggle('is-projected',projectAll&&!savedReviewed);});if(scrollCurrent&&state.tab==='listen'&&step?.kind==='transcript'){const target=$(`[data-floating-cue="${step.cue}"]`),body=target?.closest('.gm-window-body');if(target&&body)body.scrollTo({top:Math.max(0,target.offsetTop-body.offsetTop-72),behavior:'auto'});}shell.dataset.listenKind=step?.kind||'';shell.dataset.listenIndex=String(state.listenIndex);}
  function openTranscriptWindow(){const windowNode=$('#gm-transcript-window');windowNode.hidden=false;state.transcriptOpen=true;applyWindowLayout(windowNode,'transcript');clampWindow(windowNode);syncListeningMarks({scrollCurrent:true});save();updateAudioState($('#gm-audio'));}
  function closeTranscriptWindow(){state.transcriptOpen=false;$('#gm-transcript-window').hidden=true;save();}
  const preview=$('#gm-model-preview');
  let previewOpener=null;
  function windowBox(el){
    const v=viewportBox();
    if(el!==preview)return v;
    const bounds=paper.getBoundingClientRect();
    const top=Math.max(v.top,bounds.top);
    return {left:Math.max(v.left,bounds.left),top,width:Math.min(v.width,bounds.width),height:Math.max(120,Math.min(v.top+v.height,bounds.bottom)-top)};
  }
  function closeModelPreview(){
    stopReview();
    clearTimeout(previewInkTimer);
    const focused=preview.contains(document.activeElement);
    preview.hidden=true;delete preview.dataset.sourceId;
    $('.gm-window-body',preview).replaceChildren();
    if(focused)(previewOpener?.isConnected?previewOpener:$('#gm-next-step')).focus({preventScroll:true});
    previewOpener=null;
    if(state.tab==='writing'&&!writingPractice.hidden)focusModel(false);else if(state.tab==='evidence'&&currentNativeTarget&&!currentNativeTarget.isConnected)focusReading(false);
  }
  // Instructions must stay attached to the original email or note heading,
  // even if a pre-existing task highlight spans part of the quotation.
  const directions={
    U0020:'for the discussion on the current state of cinema',
    U0061:'We need to persuade the committee not to take this venue.',
    U0067:'Include the main theme of the film',U0068:'an outline of the plot',
    U0069:'Don’t forget to mention that ‘stand-out scene’.',
    U0073:'will take place on the stage at the cinema',
    U0075:'The theme for the discussion is the Current State of Cinema.',
    U0076:'I want to see your speech written out in full.',
    U0077:'Start by looking at the FilmTalk Forum',U0078:'our WhatsApp group',
    U0088:'Going to the cinema vs watching films at home',U0089:'Blockbusters vs low-budget films'
  };
  function markDirection(copy,id){
    const phrase=directions[id];
    if(!phrase)return [];
    const node=$$('p[lang="en"],label',copy).find(n=>n.textContent.includes(phrase));
    if(!node)return [];
    const begin=node.textContent.indexOf(phrase),end=begin+phrase.length;
    const walk=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),parts=[];
    let x,p=0;
    while((x=walk.nextNode())){
      const q=p+x.length;
      if(p<end&&q>begin)parts.push([x,Math.max(0,begin-p),Math.min(q,end)-p]);
      p=q;
    }
    return parts.map(([text,start,end])=>{
      const range=new Range();range.setStart(text,start);range.setEnd(text,end);
      const span=document.createElement('span');range.surroundContents(span);return span;
    });
  }
  function clonePaper(ref,uses){
    const id=ref.id,page=ref.step?.page||unitById.get(full(id)).page;
    const article=$('#page-'+page);
    const original=$('.native-document',article)||article;
    const copy=original.cloneNode(true);
    copy.classList.add('original-copy');
    $$('input,textarea,button,.gm-native-evidence,.reference-scan,.gm-contract-route-badges,.gm-page-badges',copy).forEach(n=>n.remove());
    // SVG arrow markers must not point across the two documents.
    for(const n of [copy,...$$('*',copy)]){
      if(n.id)n.id='copy-'+n.id;
      for(const attr of ['marker-end','marker-start','marker-mid'])if(n.hasAttribute(attr))n.setAttribute(attr,n.getAttribute(attr).replace('url(#','url(#copy-'));
      n.removeAttribute('tabindex');n.removeAttribute('role');n.removeAttribute('data-read');
      n.classList.remove('gm-native-current','focus-copy');
    }
    const selected=code=>$$('[data-print-ids~="'+code+'"]',copy);
    for(const code of uses)for(const n of selected(code))n.classList.add('navy-use');
    const nodes=ref.step?selected(id):markDirection(copy,id);
    for(const el of nodes){
      el.dataset.previewInk=full(id);el.classList.add('focus-copy');
    }
    return copy;
  }
  function openReference(ref,step=null){
    if(!ref)return;
    closeModelPreview();toggleBank(false);
    const id=ref.id,r=ref.step,body=$('.gm-window-body',preview);
    previewOpener=document.activeElement;
    preview.dataset.sourceId=full(id);
    const used=new Set(writingEvents().filter(e=>e.ref.group&&e.task===ref.task).map(e=>e.use.id));
    $('.gm-window-head strong',preview).textContent=sourceLocation(ref)+' · '+kindTitle[ref.kind];
    const detail=step?step.use.note:ref.note;
    body.innerHTML=`<section class="explain-use"><b>${step?escape(step.use.target):'自行查閱 · 不改變進度'}</b><p>${escape(detail)}</p></section><div class="preview-context"></div>`;
    const context=$('.preview-context',body);
    if(r?.kind==='podcast-review')context.innerHTML=recordingContent(r,id,used);
    else context.append(clonePaper(ref,used));
    const target=$('[data-preview-ink]',context);
    preview.hidden=false;
    for(const k of ['top','left','width','height','right'])preview.style.removeProperty(k);
    const v=windowBox(preview);
    const width=Math.min(v.width-10,700),height=Math.min(v.height-12,Math.max(350,Math.min(innerHeight*.68,680)));
    Object.assign(preview.style,{width:width+'px',height:height+'px',left:(v.left+(v.width-width)/2)+'px',top:(v.top+(v.height-height)/2)+'px',right:'auto'});
    if(innerWidth>900)applyWindowLayout(preview,'preview');
    clampWindow(preview);
    const align=()=>{
      if(preview.hidden||!target?.isConnected)return;
      reveal(target,context,true);
    };
    align();requestAnimationFrame(align);
    for(const img of $$('img',context))if(!img.complete)img.addEventListener('load',align,{once:true});
    if(target)setNativeTarget(target,{scroll:false});
    if(!step)$('[data-close-window]',preview).focus({preventScroll:true});
  }

  bindFloatingWindow($('#gm-transcript-window'),'transcript');bindFloatingWindow($('#gm-model-preview'),'preview');renderTranscriptWindow();
  const handleViewportChange=()=>{clampWindow($('#gm-transcript-window'));clampWindow($('#gm-model-preview'));trackSpotlight();requestAnimationFrame(()=>{if(inLesson())syncNativeSource({scroll:true});});};addEventListener('resize',handleViewportChange);visualViewport?.addEventListener('resize',handleViewportChange);
  function restoreNativeNoteSheet(){if(nativeNoteSheet&&nativeNoteAnchor.parentNode&&nativeNoteSheet.parentNode!==nativeNoteAnchor.parentNode)nativeNoteAnchor.parentNode.insertBefore(nativeNoteSheet,nativeNoteAnchor.nextSibling);}
  function removeExactGeneratedLine(value,line){return replaceExactGeneratedBlock(value,line);}
  function setNoteTransactionActive(active){const next=$('#gm-next-step');if(next){next.disabled=active;next.setAttribute('aria-busy',String(active));}shell.classList.toggle('is-note-typing',active);}
  function cancelNoteTyping({restore=false,reason='Learner input cancelled generated typing; the current edit was preserved.'}={}){if(!noteTyping)return;const current=noteTyping;clearInterval(current.timer);if(restore){current.field.value=current.before;state.notes[current.id]=current.before;}else state.notes[current.id]=current.field.value;current.field.classList.remove('gm-note-writing');noteTyping=null;setNoteTransactionActive(false);save();const audio=$('#gm-audio');if(audio)updateAudioState(audio);announce(reason);}
  function completeGeneratedNote(id,field,before,line){const prefix=before?before+'\n':'';field.value=`${prefix}${line}`;state.notes[id]=field.value;state.generatedNotes[id]=line;if(!state.noteRevealed.includes(id))state.noteRevealed.push(id);field.classList.remove('gm-note-writing');noteTyping=null;setNoteTransactionActive(false);save();updateAudioState($('#gm-audio'));announce(`${id} suggested line completed in the authentic note field.`);}
  function typeSuggestedNote(id){const note=noteDefinitions.find(item=>item.id===id),field=$(`[data-curation-note="${id}"]`);if(state.tab!=='listen'||!note||!field||!state.heardCues.includes(note.cue))return;if(noteTyping)cancelNoteTyping();const line=formatGeneratedContentPoints(note.check);if(hasExactGeneratedBlock(field.value,line)){state.generatedNotes[id]=line;if(!state.noteRevealed.includes(id))state.noteRevealed.push(id);save();updateAudioState($('#gm-audio'));announce(`${id} already contains the exact generated line; replay did not duplicate it.`);return;}const before=field.value;field.classList.add('gm-note-writing');field.focus({preventScroll:true});field.setSelectionRange(field.value.length,field.value.length);setNoteTransactionActive(true);const reveal=$(`[data-reveal-note="${id}"]`);if(reveal){reveal.disabled=true;reveal.textContent='正在寫入…';}if(reduceMotion){completeGeneratedNote(id,field,before,line);return;}let count=0;noteTyping={id,field,before,line,timer:null};noteTyping.timer=setInterval(()=>{if(!noteTyping||noteTyping.id!==id)return;count=Math.min(line.length,count+2);const prefix=before?before+'\n':'';field.value=`${prefix}${line.slice(0,count)}`;field.setSelectionRange(field.value.length,field.value.length);field.scrollTop=field.scrollHeight;state.notes[id]=field.value;if(count>=line.length){clearInterval(noteTyping.timer);completeGeneratedNote(id,field,before,line);}},28);}
  function prepareNativeNoteSheet(){
    if(!nativeNoteSheet)return;
    for(const note of noteDefinitions){const field=$(`[data-note="3-${note.id}"]`,nativeNoteSheet);if(!field)continue;if(!('curationManual' in field.dataset))field.dataset.curationManual=field.value;field.id=`gm-native-note-${note.id}`;field.dataset.curationNote=note.id;field.value=state.notes[note.id]||'';
      const label=field.closest('label')||field.previousElementSibling;const labelId=`gm-native-note-label-${note.id}`;if(label){label.id=labelId;field.setAttribute('aria-labelledby',labelId);}else field.setAttribute('aria-label',note.label);
      let panel=$(`[data-note-card="${note.id}"]`,nativeNoteSheet);if(!panel){panel=document.createElement('div');panel.className='gm-native-evidence';panel.dataset.noteCard=note.id;panel.innerHTML=`<small>Evidence gate: 完成 cue ${note.cue+1}</small><button class="gm-btn" data-reveal-note="${note.id}" disabled>寫入建議筆記</button><div class="gm-note-check">${escape(formatGeneratedContentPoints(note.check))}</div>`;field.insertAdjacentElement('afterend',panel);}
      if(!field.dataset.gmBound){field.dataset.gmBound='1';field.addEventListener('input',event=>{if(!curationOpen){field.dataset.curationManual=field.value;return;}if(noteTyping?.id===note.id&&event.isTrusted)cancelNoteTyping();state.notes[note.id]=field.value;save();});field.addEventListener('focus',()=>shell.classList.add('is-native-note-focused'));field.addEventListener('blur',()=>shell.classList.remove('is-native-note-focused'));}
    }
  }
  function listeningNotesProjected(){return false;}
  function syncProjectedListeningNotes(){
    for(const {id} of noteDefinitions){
      const field=$('[data-curation-note="'+id+'"]');
      if(!field||noteTyping?.id===id)continue;
      field.value=curationOpen?(state.notes[id]||''):(field.dataset.curationManual||'');
      field.readOnly=state.tab!=='listen'&&curationOpen;
    }
  }
  function mountNativeNoteSheet(){if(!nativeNoteSheet)return;prepareNativeNoteSheet();restoreNativeNoteSheet();nativeNoteSheet.hidden=false;syncProjectedListeningNotes();const host=$('#gm-native-note-host');if(host)host.innerHTML='<p class="gm-native-host-note">筆記直接寫在中央原卷第 3 頁；此處不再複製 worksheet。</p>';}
  function contractBossNode(step){
    if(!step||step.kind==='route')return null;
    if(step.selector)return $(step.selector);
    return $$('#page-4 .email-content p[lang="en"]').find(node=>node.textContent.includes(step.text));
  }
  function contractNativeTarget(step){
    if(!step)return $('#page-4 .email-document');
    if(step.kind==='route')return $(step.selector)||$(`#page-${step.page} .native-document`)||$(`#page-${step.page}`);
    return $(`.gm-contract-mark[data-contract-step="${step.id}"]`)||contractBossNode(step)||$('#page-4 .email-document');
  }
  function wrapContractPhrase(root,annotation,step){
    if(!root||!annotation?.phrase||$(`[data-contract-mark="${step.id}:${annotation.phrase}"]`,root))return;
    const phrase=annotation.phrase,haystack=root.textContent.toLocaleLowerCase(),start=haystack.indexOf(phrase.toLocaleLowerCase());if(start<0)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement?.closest('.translation')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    const nodes=[];let node,offset=0;while((node=walker.nextNode())){nodes.push({node,start:offset,end:offset+node.length});offset+=node.length;}
    const first=nodes.find(item=>item.end>start),last=nodes.find(item=>item.end>=start+phrase.length);if(!first||!last)return;
    const range=document.createRange();range.setStart(first.node,start-first.start);range.setEnd(last.node,start+phrase.length-last.start);
    const mark=document.createElement('mark');const task=annotation.task||step.task||0;mark.className=`gm-contract-mark ${task?`gm-source-mark-t${task}`:''} ${annotation.kind==='hint'?'is-hint':''} ${annotation.kind==='context'?'is-context':''} ${annotation.kind==='reject'?'is-rejected':''} ${annotation.point?'has-point':''}`;mark.dataset.contractMark=`${step.id}:${annotation.phrase}`;mark.dataset.contractStep=step.id;if(task)mark.dataset.contractTask=String(task);if(annotation.point)mark.dataset.point=String(annotation.point);const annotationIndex=(step.annotations||[]).indexOf(annotation),sourceId=step.sourceIds?.[annotationIndex]||step.sourceIds?.[0];if(sourceId){mark.dataset.sourceId=sourceId;mark.dataset.unit=sourceId;}
    try{mark.append(range.extractContents());range.insertNode(mark);}catch{}
  }
  function prepareContractSource(){
    for(const step of contractBossSteps){const node=contractBossNode(step);if(!node)continue;node.classList.add('gm-contract-paragraph');if(!node.dataset.contractLine)node.dataset.contractLine=step.id;if(step.task&&!node.dataset.contractTaskLabel)node.dataset.contractTaskLabel=`Task ${step.task}`;for(const annotation of step.annotations||[])wrapContractPhrase(node,annotation,step);}
    for(const step of contractSteps.filter(item=>item.kind==='route')){const target=contractNativeTarget(step);if(!target)continue;target.classList.add('gm-contract-route-target');let badges=$(':scope > .gm-contract-route-badges',target);if(!badges){badges=document.createElement('span');badges.className='gm-contract-route-badges';target.prepend(badges);}if(!$(`[data-contract-route-badge="${step.id}"]`,badges)){const badge=document.createElement('span');badge.className=`gm-contract-route-badge task${step.task}`;badge.dataset.contractRouteBadge=step.id;badge.textContent=`Task ${step.task}`;badges.append(badge);}}
  }
  function updateContractNativeMarks(){
    prepareContractSource();const projected=stagePosition(state.tab)>stagePosition('contracts'),current=projected?contractSteps.length-1:state.contractIndex;
    $$('.gm-contract-mark').forEach(mark=>{const item=contractStepById.get(mark.dataset.contractStep);mark.classList.toggle('is-revealed',Boolean(item&&item.index<=current));mark.classList.toggle('is-current',Boolean(!projected&&item&&item.index===current));mark.classList.toggle('is-projected',Boolean(projected&&item));});
    const currentBoss=!projected&&contractSteps[current]?.kind==='boss'?contractBossNode(contractSteps[current]):null;
    $$('.gm-contract-paragraph').forEach(node=>{const item=contractStepById.get(node.dataset.contractLine);node.classList.toggle('is-contract-revealed',Boolean(item&&item.index<=current));node.classList.toggle('is-contract-current',node===currentBoss);});
    $$('.gm-contract-route-badge').forEach(badge=>{const item=contractStepById.get(badge.dataset.contractRouteBadge);badge.classList.toggle('is-revealed',Boolean(item&&item.index<=current));badge.classList.toggle('is-current',Boolean(!projected&&item&&item.index===current));});
  }
  function contractRecordsHtml(step){
    const records=(step.sourceIds||[]).map(id=>unitById.get(id)).filter(Boolean);if(!records.length)return `<div class="gm-contract-analysis"><strong>分析</strong><p>${escape(step.analysis||'這項資料只控制閱讀情境，不會直接成為答案內容。')}</p></div>`;
    return `<div class="gm-contract-analysis"><strong>Line-by-line record</strong>${records.map(unit=>`<article><span>Type ${unit.typeNumber} · ${escape(unit.decision)}</span><p>${escape(unit.prompts.says)}</p></article>`).join('')}</div>`;
  }
  function renderContracts(){
    state.contractIndex=Math.max(0,Math.min(contractSteps.length-1,state.contractIndex));const step=contractSteps[state.contractIndex],progress=Math.round((state.contractIndex+1)/contractSteps.length*100),taskLabel=step.task?`Task ${step.task}`:'Route / context';updateContractNativeMarks();
    const body=step.kind==='route'?`<div class="gm-contract-route-note"><strong>到原卷第 ${step.page} 頁辨認來源</strong><p>${escape(step.note)}</p><small>這一站不抽取 evidence；按「下一步」會自動回到 Ringo 電郵的下一句。</small></div>`:contractRecordsHtml(step);
    $('#gm-contracts').innerHTML=`<div class="gm-card gm-contract-card" data-contract-kind="${step.kind}" data-contract-id="${step.id}"><div class="gm-contract-progress"><strong>${state.contractIndex+1} / ${contractSteps.length}</strong><span><i style="width:${progress}%"></i></span><small>${progress}%</small></div><p class="gm-kicker">Chapter 1 · ${step.kind==='route'?'source route':'Ringo boss email'} · ${taskLabel}</p><div class="gm-contract-tags"><span class="${step.task?`task${step.task}`:''}">${taskLabel}</span><span>Type ${step.typeNumber}</span><span>${escape(step.decision)}</span></div><h3>${escape(step.kind==='route'?`${taskLabel}：前往${step.label}`:step.title)}</h3><blockquote class="gm-contract-excerpt">${escape(step.excerpt)}</blockquote><p class="gm-translation" lang="zh-Hant">${escape(step.translation||'')}</p>${body}<p class="gm-contract-rule">${step.kind==='route'?'Source route：只加任務標記，內容點留待逐句分類。':'按原文順序讀取：先辨認文體、讀者、指定內容與來源提示，再決定 Type 和 answer decision。'}</p></div>`;
  }
  function currentExplorerPanel(){return $("#gm-evidence");}
  const paper=$('#reader'),dock=$('.gm-dock-body'),rail=$('.gm-evidence-rail');
  const recordingPanel=document.createElement('section');
  recordingPanel.className='decision-sheet';recordingPanel.hidden=true;paper.append(recordingPanel);
  const inLesson=()=>curationOpen&&['evidence','writing'].includes(state.tab);
  const hasPlayed=r=>state.reviewedAudio.includes(r.id)||r.turns.every(t=>state.playedCues.includes(parseInt(t.cue.slice(1),10)-1));
  const locator=r=>r.kind==='podcast-review'?`Podcast · ${formatTime(r.start)}–${formatTime(r.end)}`:r.kind==='audit'?'逐句取證':`DF${r.page} · ${r.id}`;
  const evidenceStepLabel=r=>`${locator(r)} · ${r.label}`;
  const statusAudio=r=>state.reviewedAudio.includes(r.id)?'本段已核聽':hasPlayed(r)?'已在第 3 章聽過':'尚待核聽';
  const playbackBtn=r=>`<button class="gm-btn replay-clip" type="button" data-review-play="${r.id}">▶ 聽原聲 · ${formatTime(r.start)}</button> <span data-review-status="${r.id}" role="status">${statusAudio(r)}</span>`;
  let reviewPlay=null,observedFrom=Infinity,restoringAudio=false,restoreToken=0;
  function stopReview(completed=false){
    if(!reviewPlay)return;
    const {audio,point,rate,review,button,bank}=reviewPlay;
    reviewPlay=null;restoringAudio=true;const token=++restoreToken;
    audio.pause();audio.playbackRate=rate;
    lastAudioTime=point;audio.currentTime=point;
    const reset=()=>{if(token===restoreToken)restoringAudio=false;};
    audio.addEventListener('seeked',reset,{once:true});setTimeout(reset,350);
    button.textContent='▶ 聽原聲 · '+formatTime(review.start);
    if(completed&&bank&&!state.reviewedAudio.includes(review.id)){state.reviewedAudio.push(review.id);save();}
    for(const node of $$('[data-review-status]'))node.textContent=statusAudio(readingFor(node.dataset.reviewStatus));
    if(completed&&bank&&state.tab==='evidence'){
      $('#decision-outcome').textContent=outcome(review);
      updateController();announce('已聽完整段。核對後按下一步。');
    }
  }
  function checkReview(audio){
    const job=reviewPlay;
    if(!job||audio.seeking||audio.paused)return;
    const now=audio.currentTime;
    if(now<job.start-.12||now>job.last+1.6)job.valid=false;
    job.last=now;
    if(now>=job.end-.01){
      const part=job.review.spans[++job.part];
      if(!part){stopReview(job.valid);return;}
      job.start=job.last=part.start;
      job.end=part.end;
      audio.currentTime=part.start;
    }
  }
  function replayReview(button){
    const same=reviewPlay?.button===button;stopReview();
    if(same)return;
    const review=readingFor(button.dataset.reviewPlay),audio=$('#gm-audio');
    const {start,end}=review.spans[0];
    const job={part:0,audio,review,button,bank:state.tab==='evidence'&&state.unitId===review.id,point:state.listenTime??lastAudioTime,rate:audio.playbackRate,valid:true,start,end,last:start};
    reviewPlay=job;button.textContent='■ 停止重聽';
    const fail=()=>{
      if(reviewPlay!==job)return;
      stopReview();for(const el of $$('[data-review-status]'))el.textContent='未能播放，請檢查連線後重試。';
    };
    const follow=()=>{
      if(reviewPlay!==job)return;
      checkReview(audio);
      if(reviewPlay===job)requestAnimationFrame(follow);
    };
    try{
      audio.currentTime=start;audio.playbackRate=state.playbackRate;
      audio.play().then(follow,fail);
    }catch{fail();}
  }
  function recordingContent(r,reference=null,uses=new Set()){
    const heading=noteDefinitions.find(n=>n.id===r.noteId).label;
    const notes=state.notes[r.noteId]||'',gen=state.generatedNotes[r.noteId]||'';
    const personal=gen?removeExactGeneratedLine(notes,gen):notes;
    const transcript=r.turns.map(t=>{
      const current=t.ids.includes(reference),used=t.ids.some(id=>uses.has(id));
      return `<div class="talk-row"><b>${escape(t.speaker)} · ${formatTime(t.start)}</b><span lang="en" data-turn="${t.ids.join(' ')}" class="${current?'focus-copy':''} ${used?'navy-use':''}" ${current?'data-preview-ink="'+full(reference)+'"':''}>${escape(t.text)}</span></div>`;
    }).join('');
    const marked=reference&&uses.has(reference);
    const generated=gen&&hasExactGeneratedBlock(notes,gen)&&gen.split('\n').includes(r.note);
    return `<section class="record-detail"><p class="topic">${escape(heading)} · ${r.id}</p><h2>${escape(r.title)}</h2>
      <div class="clip-bar">${playbackBtn(r)}</div>${transcript}
      <section class="reference-line"><b>${generated?'第 3 章建議筆記':'示範筆記 · 沒有改動你的筆記'}</b>
      <p lang="en" class="${generated?'gm-note-mirror':''} ${marked&&generated?'navy-use':''}">${escape(r.note)}</p></section>
      <details class="personal"><summary>我的筆記 · ${personal.trim()?'查看原文':'未有獨立筆記'}</summary><p>${escape(personal||'可在第 3 章記下自己的說法。')}</p></details></section>`;
  }
  const fieldsHTML=(unit,fields=ANALYSIS_FIELDS)=>fields.map(([key,title],i)=>`<section class="teaching-field" data-analysis-field="${key}"><h4>0${i+1}　${title}</h4><p>${escape(unit.prompts[key])}</p></section>`).join('');
  function outcome(unit){
    if(unit.kind==='podcast-review'&&!hasPlayed(unit))return '先聽原聲再核對。未聽完可先前往下一步，本項會保留為待辦。';
    const rows=admits(unit);
    if(!rows.length)return unit.reject?'剔除 · 不收入證據庫':'只作理解、指引或補充 · 不另計一點';
    return '核對後收入 '+[...new Set(rows.map(g=>'Task '+g.task))].join('、')+' · '+rows.map(g=>g.text).join(' / ');
  }
  function showAudit(){
    const total=sourceEvidenceUnits.length,done=new Set(state.evidenceCompleted);
    const gaps=evidenceUnits.slice(0,-1).filter(u=>!done.has(u.id));
    const printed=sourceEvidenceUnits.filter(u=>done.has(u.id)).length;
    const spoken=voice.reviews.filter(u=>done.has(u.id)).length;
    const counts=`原卷 ${printed} / ${total}　錄音 ${spoken} / ${voice.reviews.length}`;
    recordingPanel.innerHTML=`<p class="topic">2019 B2　/　04</p><h2>${gaps.length?'還有 '+gaps.length+' 項待核對':'所有資料已核對'}</h2><p>${counts}</p>
      ${[8,9,10].map(t=>`<p>Task ${t}　已收入 ${state.bank[t].length} / ${groups.filter(g=>g.task===t).length} 項資料</p>`).join('')}
      ${gaps.map(u=>`<button class="gap" data-at="${u.index}">${u.index+1} · ${escape(evidenceStepLabel(u))}　${escape(u.excerpt)}</button>`).join('')}`;
    return `<h3>取證總結</h3><p>${counts}</p><p>${gaps.length?'按下一步返回第一個未完成項目。也可以從上方預覽第 5 章，進度會分開保存。':'按下一步完成本章，進入三篇寫作。'}</p>`;
  }
  function comparisonHTML(unit){
    const links=unit.printedIds.map(id=>[id,stepForCode.get(id)]).filter(([,source])=>source?.index<unit.index);
    return links.length?`<aside class="compare"><h3>與已讀資料比對</h3>${links.map(([id,u])=>`<button type="button" data-compare="${id}"><b>${locator(u)}</b> ${escape(u.excerpt)}</button>`).join('')}</aside>`:'';
  }
  function renderEvidence(){
    const panel=$('#gm-evidence'),unit=currentUnit().unit;
    recordingPanel.hidden=unit.kind==='source';
    $$('.paper-page',paper).forEach(p=>p.classList.toggle('paper-here',unit.kind==='source'&&p.id==='page-'+unit.page));
    const audio=unit.kind==='podcast-review';
    if(audio)recordingPanel.innerHTML=recordingContent(unit)+comparisonHTML(unit);
    const original=unit.ids.map(u=>unitById.get(full(u))).filter(Boolean);
    const note=original.length?`<details class="archive"><summary>查閱原有批註 · ${original.length}</summary><small>教師備查，部分批註包括稍後才會讀到的資料。</small>${original.map(u=>`<article><b>${short(u.id)} · ${escape(u.excerpt)}</b>${ANALYSIS_FIELDS.map(([k,title])=>`<p><b>${title}</b>　${escape(u.prompts[k])}</p>`).join('')}</article>`).join('')}</details>`:'';
    const core=unit.kind==='audit'?showAudit():`<div class="gm-unit" data-reading="${unit.id}"><div class="meta-line">${taskPills(unit)}<span>類型 ${unit.typeNumber}</span>${unit.category?'':' · 錄音'}</div>
      <h3>${escape(unit.label)}</h3><blockquote lang="en">${escape(unit.excerpt)}</blockquote>
      <strong>${escape(unit.decision)}</strong>${unit.ids.includes('U0182')?'<button class="gm-btn" data-plan>查看本頁舞台平面圖</button>':''}
      ${fieldsHTML(unit)}<p id="decision-outcome">${escape(outcome(unit))}</p>${note}</div>`;
    mountCard(panel,core);
    if(unit.kind!=='source')paper.scrollTop=0;
    syncCategoryMarks();refreshNativeMarks();
  }
  function goEvidenceIndex(index){
    leaveStep();state.evidenceIndex=Math.max(0,Math.min(index,evidenceUnits.length-1));
    const {unit}=currentUnit();
    renderEvidence();renderEvidenceRail();save();updateController();focusReading(true);
    announce(evidenceStepLabel(unit)+' '+unit.excerpt);
  }
  function refreshNativeMarks(){
    const reading=state.tab==='evidence',cutoff=reading?state.evidenceIndex:state.tab==='writing'?Infinity:-1;
    for(const u of sourceEvidenceUnits){
      const reached=u.index<=cutoff,here=reading&&u.index===cutoff;
      const rejected=u.rejectAt?cutoff>=evidenceIndexById.get(u.rejectAt):!!u.reject;
      for(const target of anchored.get(u.id)){
        target.setAttribute('data-ink',reached?String(u.typeNumber):'');
        target.classList.toggle('focus-copy',here);
        target.classList.toggle('paper-strike',reached&&rejected);
        if(target===anchored.get(u.id)[0]){
          if(reading){target.tabIndex=0;target.setAttribute('role','button');target.setAttribute('aria-label',u.excerpt);}
          else{target.removeAttribute('tabindex');target.removeAttribute('role');}
        }
      }
      for(const code of u.redParts||[])for(const n of $$('[data-print-ids~="'+code+'"]',paper))n.classList.toggle('paper-strike',reached);
    }
  }
  function focusReading(scroll){
    const {unit}=currentUnit();
    const el=unit.kind==='source'?anchored.get(unit.id)[0]:$('h2',recordingPanel);
    setNativeTarget(el,{scroll:false});
    if(scroll)reveal(el,paper);
    trackSpotlight();
  }

  function currentUnit(){state.evidenceIndex=Math.max(0,Math.min(evidenceUnits.length-1,Number(state.evidenceIndex)||0));state.unitId=evidenceUnits[state.evidenceIndex].id;return {list:evidenceUnits,index:state.evidenceIndex,unit:evidenceUnits[state.evidenceIndex]};}
  function taskPills(unit){return unit.tasks.length?unit.tasks.map(task=>`<span class="gm-pill task${task}">Task ${task}</span>`).join(''):'<span class="gm-pill">Route / context</span>';}
  const writingEvents=()=>state.tab!=='writing'?[]:state.useEvents.map(id=>writeById.get(id)).filter(s=>s&&s.index<=state.writingPositions[s.task]);
  const kindTitle={fact:'寫作證據',instruction:'任務要求',context:'判斷依據',excluded:'不採用'};
  function renderEvidenceRail(){
    if(!inLesson())return;
    const isWriting=state.tab==='writing',step=isWriting?currentWritingStep():null;
    const used=new Set(writingEvents().map(s=>s.ref.group).filter(Boolean));
    const active=step?.kind==='source'?step.ref:null;
    const oldY=rail.scrollTop;
    const seen=groups.filter(g=>isWriting||g.origin.index<state.evidenceIndex&&state.bank[g.task].includes(full(g.key)));
    const rows=[8,9,10].map(t=>{
      const facts=seen.filter(g=>g.task===t);
      const entries=facts.map(g=>{
        const earned=state.bank[t].includes(full(g.key)),current=g===active?.group;
        const row=current?active:g.rows[0],ref=row.step;
        const label=locator(ref);
        const status=used.has(g)?'範文已用':earned?'已收入':'範文示例';
        return `<button class="gm-rail-item ${used.has(g)?'is-consumed':''} ${current?'is-current':''}" data-bank-id="${g.key}" data-bank-task="${t}" data-open-unit="${full(row.id)}">
          <strong>${escape(label)} · ${status}</strong><span class="gm-rail-ink" lang="en">${escape(g.text)}</span></button>`;
      }).join('');
      const other=isWriting?writing.bank.filter(r=>r.task===t&&r.kind!=='fact'):[];
      const excluded=other.length?`<details class="side-notes" ${active?.task===t&&!active.group?'open':''}><summary>指示與取捨 · 不計入證據</summary>
        ${other.map(r=>`<button class="other-row ${active?.id===r.id?'is-current':''}" data-open-unit="${full(r.id)}" data-bank-task="${t}"><b>${kindTitle[r.kind]}</b> ${escape(r.text)}</button>`).join('')}</details>`:'';
      return `<section class="gm-rail-task task${t}"><h3>Task ${letter(t)} · ${t}　${facts.length}</h3>${entries||'<p>核對後在此收錄</p>'}${excluded}</section>`;
    }).join('');
    rail.innerHTML=`<h2>${isWriting?'範文取證':'我的證據庫'}</h2><p>${isWriting?'紅線標示範文已用的資料。「示例」表示尚未在第 4 章收錄。':'按下一步確認取證。點選資料可返回原句。'}</p><div id="gm-rail-groups">${rows}</div>`;
    rail.scrollTop=oldY;
    reveal($('.is-current',rail),rail);
  }
  let flight=null;
  function cancelFlight(){
    if(!flight)return;
    flight.cancelled=true;flight.cancel();flight=null;
    $('#gm-next-step').disabled=false;
  }
  async function fly(unit,newRows){
    if(!newRows.length||reduceMotion||!Element.prototype.animate)return;
    const from=currentNativeTarget?.getBoundingClientRect();
    const to=($('.gm-rail-task.task'+newRows[0].task+' h3',rail)||rail).getBoundingClientRect();
    const fallback=$('[data-toggle-bank]').getBoundingClientRect();
    const destination=to.width&&to.bottom<innerHeight&&to.top>0?to:fallback.width?fallback:rail.getBoundingClientRect();
    if(!from||!destination.width)return;
    const card=document.createElement('div');card.className='quote-flight';
    card.textContent=newRows.map(g=>g.text).join(' · ');document.body.append(card);
    const anim=card.animate([{transform:`translate(${from.left}px,${from.top}px)`},{transform:`translate(${destination.left}px,${destination.top}px) scale(.4)`,opacity:.2}],{duration:460,easing:'cubic-bezier(.2,.75,.25,1)'});
    const token=flight={cancel:()=>anim.cancel(),cancelled:false};
    $('#gm-next-step').disabled=true;
    await Promise.race([anim.finished.catch(()=>{}),new Promise(resolve=>setTimeout(resolve,700))]);
    card.remove();
    if(flight===token){flight=null;$('#gm-next-step').disabled=false;}
    return token.cancelled;
  }
  async function nextReading(){
    if(flight)return;
    const {unit,index}=currentUnit();
    if(unit.kind==='audit'){
      const missing=evidenceUnits.slice(0,-1).find(u=>!state.evidenceCompleted.includes(u.id));
      if(missing){goEvidenceIndex(missing.index);return;}
    }
    const available=unit.kind!=='podcast-review'||hasPlayed(unit);
    const rows=available?admits(unit).filter(g=>!state.bank[g.task].includes(full(g.key))):[];
    if(rows.length&&await fly(unit,rows))return;
    if(state.tab!=='evidence'||state.unitId!==unit.id)return;
    if(available&&!state.evidenceCompleted.includes(unit.id))state.evidenceCompleted.push(unit.id);
    rebuildBank(state);
    if(index===evidenceUnits.length-1){completeTab('evidence');setTab('writing');return;}
    goEvidenceIndex(index+1);
    if(rows.length){
      const row=$('[data-bank-id="'+rows.at(-1).key+'"]',rail);
      reveal(row,rail);
      announce('已收入 '+rows.map(g=>g.text).join('、')+'。'+evidenceStepLabel(currentUnit().unit));
    }
    if(!available)announce('上段尚未核聽，未計作已完成。');
  }

  let playbackCue=null,playbackGuide=null,lastAudioTime=0,audioStopLock=false;
  function listeningJumpOptions(){return `<optgroup label="引導停頓">${listeningGuideSteps.map(step=>`<option value="${step.index}" ${step.index===state.listenIndex?'selected':''}>${step.index+1}. ${escape(step.title)}</option>`).join('')}</optgroup><optgroup label="逐句錄音稿">${listeningTranscriptSteps.map(step=>`<option value="${step.index}" ${step.index===state.listenIndex?'selected':''}>${step.index+1}. Cue ${step.cue+1} · ${escape(listeningData.cues[step.cue].speaker)}</option>`).join('')}</optgroup>`;}
  function listeningTeachingHtml(step){
    if(step.kind==='guide'){const cue=listeningData.cues[step.cue],done=state.listenCompleted.includes(step.id),note=step.noteId?noteDefinitions.find(item=>item.id===step.noteId):null;return `<p class="gm-listen-source">${formatTime(step.from)}–${formatTime(step.end)} · ${escape(cue.speaker)}</p><h3>${escape(step.title)}</h3><p class="gm-listen-lead">${escape(step.lead)}</p><blockquote class="gm-listen-quote">${escape(cue.text)}</blockquote><div class="gm-listen-decision ${note&&['brighthouse','cinema-home','film-budget'].includes(note.id)?'is-task':'is-noise'}"><strong>${escape(step.taskLabel)}</strong><span>${done?'已完整播放至指定句末；可以前往下一步。':'按「播放至停頓點」，系統會由上一個答案終點連續播放並在這句句末停止。'}</span></div>${note?`<p class="gm-listen-field">寫入原卷欄位：<strong>${escape(note.label)}</strong></p>`:'<p class="gm-listen-field"><strong>內容筆記完成。</strong> 下一步開始逐句核對整份錄音稿。</p>'}`;}
    const cue=listeningData.cues[step.cue],labels=step.teaching.length?step.teaching.slice(0,3).map(item=>`<li>${escape(item.id)} · Type ${item.typeNumber} · ${escape(item.decision)}${item.tasks.length?` · Task ${item.tasks.join('/')}`:''}</li>`).join(''):'<li>未映射為作文證據；仍屬完整錄音稿的一部分。</li>',taskPills=step.tasks.map(task=>`<span class="gm-pill task${task}">Task ${task}</span>`).join('');return `<p class="gm-listen-source">${formatTime(cue.start)}–${formatTime(cue.end)} · ${escape(cue.speaker)} · Cue ${cue.index+1}/107</p><h3>${escape(step.title)}</h3><blockquote class="gm-listen-quote ${step.rejected?'is-rejected':''}">${transcriptHTML(cue)}</blockquote>${cueTranslations.has(step.cue)?`<p class="gm-listen-translation" lang="zh-Hant">${escape(cueTranslations.get(step.cue).join('／'))}</p>`:''}<div class="gm-listen-pills">${taskPills||'<span class="gm-pill">Route / context / noise</span>'}</div><ul class="gm-listen-map">${labels}</ul><p class="gm-listen-rule">逐句確認這句的任務歸屬和 answer decision；紅線只在 canonical decision 為「不寫入答案」時出現。</p>`;
  }
  function renderListeningStep({scrollTranscript=false}={}){const step=currentListeningStep(),card=$('[data-listening-card]');if(card)card.innerHTML=`<div class="gm-listen-progress"><strong>${step.index+1} / ${LISTEN_STEP_COUNT}</strong><span><i style="width:${(step.index+1)/LISTEN_STEP_COUNT*100}%"></i></span><small>${LISTEN_GUIDE_COUNT} guided + ${listeningData.cueCount} transcript</small></div><label class="gm-listen-jump">跳至 Stage 3 步驟<select data-listening-jump>${listeningJumpOptions()}</select></label><article class="gm-card gm-listen-card" tabindex="-1"><p class="gm-kicker">Chapter 3 · ${step.kind==='guide'?'guided answer stop':'sentence-by-sentence transcript review'}</p>${listeningTeachingHtml(step)}</article>`;const jump=$('[data-listening-jump]');jump?.addEventListener('change',event=>goListeningStep(Number(event.target.value),{focusTranscript:true}));syncListeningMarks({scrollCurrent:scrollTranscript});updateController();syncNativeSource({scroll:true});requestAnimationFrame(trackSpotlight);}
  function goListeningStep(index,{focusTranscript=false}={}){if(noteTyping)cancelNoteTyping();const audio=$('#gm-audio');audio?.pause();playbackCue=null;playbackGuide=null;state.listenIndex=Math.max(0,Math.min(LISTEN_STEP_COUNT-1,index));const step=currentListeningStep(),time=step.kind==='guide'?step.from:listeningData.cues[step.cue].start;if(audio){audio.currentTime=time;state.listenTime=lastAudioTime=time;updateAudioState(audio);}save();renderListeningStep({scrollTranscript:focusTranscript});announce(`Stage 3 step ${state.listenIndex+1} of ${LISTEN_STEP_COUNT}: ${step.title}.`);}
  function renderListening(){
    restoreNativeNoteSheet();
    $('#gm-listen').innerHTML=`<div class="gm-listening-player-bar"><audio id="gm-audio" preload="metadata" crossorigin="anonymous" src="${escape(listeningData.audioUrl)}"></audio><div class="gm-player" aria-label="Authentic recording controls"><button class="gm-icon-btn" data-audio-play aria-label="播放目前步驟">▶</button><button class="gm-btn" data-toggle-pins aria-pressed="false">停頓點</button><label class="gm-player-timeline"><span class="gm-live">錄音進度</span><input type="range" data-audio-seek min="0" max="${listeningData.lastEnd}" step="0.1" value="0"><span class="gm-cue-pins" hidden>${listeningData.cues.map(cue=>`<button type="button" data-pin-cue="${cue.index}" style="--pin:${cue.start/listeningData.lastEnd*100}%" aria-label="Cue ${cue.index+1} · ${formatTime(cue.start)}"></button>`).join('')}</span></label><output class="gm-player-time">0:00 / ${formatTime(listeningData.lastEnd)}</output><label>速度 <select data-audio-rate aria-label="播放速度">${[.5,.75,1,1.25,1.5,1.75,2].map(rate=>`<option value="${rate}" ${rate===state.playbackRate?'selected':''}>${rate}×</option>`).join('')}</select></label><button class="gm-btn" data-open-transcript>完整錄音稿</button></div><div class="gm-now"><strong>Current audio</strong><p>錄音尚未開始。</p></div></div><div data-listening-card></div><div id="gm-native-note-host" class="gm-native-host-note">筆記直接寫在中央原卷第 3 頁；此處不複製 worksheet。</div>`;
    mountNativeNoteSheet();
    const audio=$('#gm-audio');playbackCue=null;playbackGuide=null;const step=currentListeningStep(),initialTime=state.listenTime??(step.kind==='guide'?step.from:listeningData.cues[step.cue].start);lastAudioTime=initialTime;audio.currentTime=initialTime;audio.playbackRate=state.playbackRate;
    for(const event of ['timeupdate','seeking','seeked','loadedmetadata','ended','play','pause'])audio.addEventListener(event,eventObject=>handleAudioEvent(eventObject,audio));
    $$('[data-pin-cue]').forEach(button=>button.addEventListener('click',()=>playCue(Number(button.dataset.pinCue))));
    $('[data-audio-play]').addEventListener('click',()=>{if(!audio.paused){audio.pause();return;}const activeStep=currentListeningStep();if(activeStep.kind==='guide')playListeningGuide(activeStep);else playCue(activeStep.cue);});
    $('[data-audio-seek]').addEventListener('input',event=>{const target=Number(event.target.value),from=lastAudioTime;try{audio.currentTime=target;}catch{}if(target<from-.12)projectListeningBackward(target);else if(target>from+.12)projectListeningForward(from,target);lastAudioTime=target;updateAudioState(audio);});
    $('[data-audio-rate]').addEventListener('change',event=>{state.playbackRate=Number(event.target.value);audio.playbackRate=state.playbackRate;save();});
    $('[data-toggle-pins]').addEventListener('click',event=>{const pins=$('.gm-cue-pins');pins.hidden=!pins.hidden;event.currentTarget.setAttribute('aria-pressed',String(!pins.hidden));event.currentTarget.textContent=pins.hidden?'顯示停頓點':'隱藏停頓點';});
    $('[data-open-transcript]').addEventListener('click',openTranscriptWindow);
    renderListeningStep();if(state.tab==='listen'&&state.transcriptOpen)openTranscriptWindow();else $('#gm-transcript-window').hidden=true;
    updateAudioState(audio);
  }
  function playListeningGuide(step){const audio=$('#gm-audio');if(!audio||step.kind!=='guide')return;playbackCue=null;playbackGuide=step;audioStopLock=false;const resume=audio.currentTime>step.from&&audio.currentTime<step.end-.15?audio.currentTime:step.from;audio.currentTime=resume;lastAudioTime=resume;updateAudioState(audio);audio.play().catch(()=>{playbackGuide=null;announce('錄音未能播放；請再按一次播放。');});announce(`Playing guided range to cue ${step.cue+1}: ${step.title}.`);}
  function playCue(index){const audio=$('#gm-audio'),cue=listeningData.cues[index];if(!audio||!cue)return;playbackGuide=null;playbackCue=index;audioStopLock=false;audio.currentTime=cue.start;state.listenTime=lastAudioTime=cue.start;updateAudioState(audio);audio.play().catch(()=>{playbackCue=null;announce('錄音未能播放；請再按一次播放。');});announce(`Playing cue ${cue.index+1}: ${cue.text}`);}
  function markHeardRange(from,end){for(const cue of listeningData.cues)if(cue.end>from-.06&&cue.end<=end+.06&&!state.heardCues.includes(cue.index))state.heardCues.push(cue.index);state.heardCues.sort((a,b)=>a-b);}
  function projectGeneratedNotesAt(time){
    let changed=false;
    for(const note of noteDefinitions){
      const cue=listeningData.cues[note.cue];
      if(!cue||cue.end>time+.06||!state.heardCues.includes(note.cue))continue;
      const field=$(`[data-curation-note="${note.id}"]`);if(!field)continue;
      const line=formatGeneratedContentPoints(note.check);
      if(!hasExactGeneratedBlock(field.value,line)){
        const prefix=field.value?field.value+'\n':'';
        field.value=`${prefix}${line}`;
        changed=true;
      }
      if(state.notes[note.id]!==field.value||state.generatedNotes[note.id]!==line||!state.noteRevealed.includes(note.id))changed=true;
      state.notes[note.id]=field.value;
      state.generatedNotes[note.id]=line;
      if(!state.noteRevealed.includes(note.id))state.noteRevealed.push(note.id);
    }
    return changed;
  }
  function projectListeningForward(from,time){
    if(noteTyping)cancelNoteTyping({restore:true,reason:'快轉已改用目前時間重建筆記。'});
    markHeardRange(from,time);
    const completedGuides=listeningGuideSteps.filter(step=>step.end<=time+.06);
    for(const step of completedGuides)if(!state.listenCompleted.includes(step.id))state.listenCompleted.push(step.id);
    projectGeneratedNotesAt(time);
    const active=Math.max(0,activeCueIndex(time)),current=currentListeningStep();
    if(current?.kind==='transcript')state.listenIndex=LISTEN_GUIDE_COUNT+active;
    else if(completedGuides.length)state.listenIndex=completedGuides.at(-1).index;
    playbackCue=null;playbackGuide=null;save();renderListeningStep({scrollTranscript:current?.kind==='transcript'});
    announce(`已快轉至 ${formatTime(time)}；所有已越過的錄音內容和筆記已按時間顯示。`);
  }
  function projectListeningBackward(time){
    if(noteTyping)cancelNoteTyping({restore:true,reason:'倒帶取消未完成的生成筆記。'});
    const active=Math.max(0,activeCueIndex(time));
    state.heardCues=state.heardCues.filter(index=>listeningData.cues[index].end<=time+.05);
    for(const note of noteDefinitions){
      if(state.heardCues.includes(note.cue))continue;
      const generated=state.generatedNotes[note.id];
      if(generated){
        state.notes[note.id]=removeExactGeneratedLine(state.notes[note.id],generated);
        const field=$(`[data-curation-note="${note.id}"]`);if(field)field.value=state.notes[note.id];
        delete state.generatedNotes[note.id];
      }
    }
    state.noteRevealed=state.noteRevealed.filter(id=>{const note=noteDefinitions.find(item=>item.id===id);return note&&state.heardCues.includes(note.cue);});
    state.listenCompleted=state.listenCompleted.filter(id=>{const step=listeningSteps.find(item=>item.id===id);return step?.kind==='guide'?step.end<=time+.05:step?.cue<=active;});
    if(currentListeningStep()?.kind==='transcript')state.listenIndex=LISTEN_GUIDE_COUNT+active;
    else{
      const firstIncomplete=listeningGuideSteps.findIndex(step=>step.end>time+.05);
      if(firstIncomplete>=0)state.listenIndex=Math.min(state.listenIndex,firstIncomplete);
    }
    playbackCue=null;playbackGuide=null;save();renderListeningStep({scrollTranscript:true});
    announce('已倒帶；之後的 guided stop、錄音稿步驟、生成筆記及 audio-evidence state 已重建，獨立手寫內容保留。');
  }
  function handleAudioEvent(event,audio){
    if(audio!==$('#gm-audio'))return;
    if(reviewPlay){checkReview(audio);return;}
    if(state.tab!=='listen'||restoringAudio)return;
    // A dragged seek may project an example note. Only continuous listening
    // or an actual completed review is eligible for spoken evidence.
    if(event.type==='seeking')observedFrom=audio.currentTime;
    if(event.type==='play')observedFrom=audio.currentTime;
    if(!audio.paused&&event.type==='timeupdate'&&Math.abs(audio.currentTime-lastAudioTime)<1.5){
      for(const c of listeningData.cues)if(c.start>=observedFrom-.08&&c.end<=audio.currentTime+.015&&!state.playedCues.includes(c.index))state.playedCues.push(c.index);
    }
    state.listenTime=audio.currentTime;
    if(event.type==='pause'||event.type==='seeked')save();

    if(event.type==='seeking'){
      if(audio.currentTime<lastAudioTime-.12)projectListeningBackward(audio.currentTime);
      else if(audio.currentTime>lastAudioTime+.12)projectListeningForward(lastAudioTime,audio.currentTime);
    }
    if(playbackGuide&&!audioStopLock&&audio.currentTime>=playbackGuide.end){audioStopLock=true;const completed=playbackGuide;audio.pause();audio.currentTime=completed.end;markHeardRange(completed.from,completed.end);if(observedFrom<=completed.from+.15)for(const c of listeningData.cues)if(c.start>=completed.from-.06&&c.end<=completed.end+.06&&!state.playedCues.includes(c.index))state.playedCues.push(c.index);if(!state.listenCompleted.includes(completed.id))state.listenCompleted.push(completed.id);playbackGuide=null;save();renderListeningStep();announce(`Guided stop ${completed.index+1} completed at ${formatTime(completed.end)}.`);if(completed.noteId)setTimeout(()=>typeSuggestedNote(completed.noteId),0);audioStopLock=false;}
    if(playbackCue!==null&&!audioStopLock){const completedIndex=playbackCue,cue=listeningData.cues[completedIndex];if(audio.currentTime>=cue.end){audioStopLock=true;audio.pause();audio.currentTime=cue.end;if(observedFrom<=cue.start+.15&&!state.playedCues.includes(cue.index))state.playedCues.push(cue.index);if(!state.heardCues.includes(completedIndex))state.heardCues.push(completedIndex);state.heardCues.sort((a,b)=>a-b);playbackCue=null;save();announce(`Cue ${cue.index+1} completed and stopped at ${formatTime(cue.end)}.`);const note=noteDefinitions.find(item=>item.cue===completedIndex);if(note)setTimeout(()=>typeSuggestedNote(note.id),0);audioStopLock=false;}}
    if(event.type==='ended'){for(const cue of listeningData.cues)if(cue.end<=audio.currentTime+.05&&!state.heardCues.includes(cue.index))state.heardCues.push(cue.index);state.heardCues.sort((a,b)=>a-b);save();}
    lastAudioTime=audio.currentTime;updateAudioState(audio);
  }
  function activeCueIndex(time){let result=-1;for(const cue of listeningData.cues){if(cue.start<=time)result=cue.index;else break;}return result;}
  function updateAudioState(audio){
    const active=activeCueIndex(audio.currentTime);const cue=listeningData.cues[active];
    const now=$('.gm-now p');if(now)now.textContent=cue?`${formatTime(cue.start)} · ${cue.speaker}: ${cue.text}`:'錄音尚未開始。';
    const projectAll=listeningNotesProjected();
    for(const note of noteDefinitions){const card=$(`[data-note-card="${note.id}"]`);if(!card)continue;const heard=projectAll||state.heardCues.includes(note.cue),generated=projectAll||Boolean(state.generatedNotes[note.id]);card.classList.toggle('is-heard',heard);card.classList.toggle('is-revealed',projectAll||(heard&&state.noteRevealed.includes(note.id)));card.classList.toggle('is-projected',projectAll&&!state.generatedNotes[note.id]);const label=$('small',card);if(label)label.textContent=projectAll?'Stage 3 完整筆記':`完成錄音位置 ${note.cue+1} 後可寫入`;const reveal=$(`[data-reveal-note="${note.id}"]`);if(!reveal)continue;reveal.hidden=generated;reveal.disabled=!heard||noteTyping?.id===note.id;reveal.textContent=noteTyping?.id===note.id?'正在寫入…':'寫入建議筆記';}
    const play=$('[data-audio-play]');if(play){play.textContent=audio.paused?'▶':'❚❚';play.setAttribute('aria-label',audio.paused?'播放目前 cue':'暫停錄音');}
    const seek=$('[data-audio-seek]');if(seek){seek.max=String(Number.isFinite(audio.duration)?audio.duration:listeningData.lastEnd);seek.value=String(Math.min(audio.currentTime,Number(seek.max)));}
    const time=$('.gm-player-time');if(time)time.textContent=`${formatTime(audio.currentTime)} / ${formatTime(audio.duration||listeningData.lastEnd)}`;
    $$('[data-pin-cue]').forEach((pin,index)=>pin.classList.toggle('is-heard',state.heardCues.includes(index)));
    $$('.gm-floating-cue').forEach((section,index)=>{section.classList.toggle('is-active',index===active);section.classList.toggle('is-heard',state.heardCues.includes(index));});syncListeningMarks();
    shell.dataset.activeCue=String(active);
    updateController();
  }
  function renderCategorize(){
    const panel=$('#gm-categorize'),step=currentCategoryStep(),completed=state.categoryCompleted.length,progress=Math.round(completed/categorySteps.length*100);
    if(!step)return;
    const jump=`<label class="gm-category-jump">跳至步驟 <select data-category-jump aria-label="跳至資料分類步驟">${categorySteps.map(item=>`<option value="${item.index}" ${item.index===step.index?'selected':''}>${item.index+1} / ${categorySteps.length} · ${escape(item.title)}</option>`).join('')}</select></label>`;
    let teaching='';
    if(step.kind==='page'){
      const selected=selectedCategoryTasks(step);
      teaching=`<p class="gm-category-lead">${escape(step.entry.initial)}</p><p>先作暫定標記；讀到新的決定後再修正。分類是會更新的工作假設。</p><button class="gm-btn gm-category-revision-toggle" data-category-revision aria-expanded="false">顯示讀後修正</button><p class="gm-category-revision" hidden><strong>讀後分類：${step.entry.tasks.map(task=>`Task ${task}`).join(' + ')}</strong><br>${escape(step.entry.revision)}</p><fieldset class="gm-category-page-choices"><legend>你會先標哪個任務？</legend>${[8,9,10].map(task=>`<label><input type="checkbox" data-category-page-task="${task}" ${selected.includes(task)?'checked':''}> Task ${task}</label>`).join('')}</fieldset>`;
    }else{
      const task=step.entry.task;
      teaching=`<p class="gm-category-lead">${escape(step.entry.help)}</p><div class="gm-category-note-decision ${step.entry.kind==='noise'?'is-noise':`task${task}`}"><strong>${step.entry.kind==='noise'?'Type 6 · 不供三篇作文取證':`Task ${task}`}</strong><span>${step.entry.kind==='noise'?'紅線只表示這欄不進三篇 B2 作文；聆聽筆記仍要完成。':`這一步才在筆記表加 ${categoryTaskLetter[task]}／Task ${task} 標記。`}</span></div>`;
    }
    panel.innerHTML=`<div class="gm-category-progress"><strong>${step.index+1} / ${categorySteps.length}</strong><span><i style="width:${progress}%"></i></span><small>${completed} 已完成</small></div>${jump}<article class="gm-card gm-category-card" tabindex="-1" data-category-kind="${step.kind}" data-category-id="${step.id}"><p class="gm-kicker">Chapter 2 · classify before extraction</p><p class="gm-category-source">Data File 第 ${step.page} 頁${step.kind==='note'?' · 聆聽筆記表欄目':' · 文件標題'}</p><h3>${escape(step.title)}</h3>${teaching}<p class="gm-category-rule">這一章只建立來源路線，不抽取 evidence；逐句內容留待 Stage 4。</p></article>`;
    syncCategoryMarks();updateController();syncNativeSource({scroll:true});requestAnimationFrame(trackSpotlight);
  }
  // Partition at every boundary. Fact colour and grammar are independent,
  // including the places where a phrase has both roles.
  function markSentence(m,reached,use){
    const raw=m.text,ranges=[];
    const add=(text,kind,offset,description)=>{
      const start=offset??raw.indexOf(text);
      if(start>=0)ranges.push({start,end:start+text.length,kind,description});
    };
    for(const name of m.italics||[])add(name,'film');
    if(reached){
      for(const fact of m.facts)add(fact,'fact-colour');
      for(const p of m.phrases)add(p.text,'gm-model-structure',p.start,p.explanation);
      if(use)add(use.target,'target-chunk');
    }
    const edges=[...new Set([0,raw.length,...ranges.flatMap(r=>[r.start,r.end])])].sort((a,b)=>a-b);
    return edges.slice(1).map((b,i)=>{
      const a=edges[i],active=ranges.filter(r=>r.start<=a&&b<=r.end),text=escape(raw.slice(a,b));
      const def=active.find(r=>r.description);
      return active.length?`<span class="${active.map(r=>r.kind).join(' ')}"${def?' title="'+escape(def.description)+'"':''}>${text}</span>`:text;
    }).join('');
  }
  function writingStepLabel(s){
    const m=teachingOf(s);
    return s.kind==='model'?`範文 · ${m.text}`:s.kind==='source'?`核對 ${s.use.id} · ${s.use.target}`:`返回 · ${s.use.target}`;
  }
  function sourceLocation(ref){
    if(ref.step)return locator(ref.step);
    const page=unitById.get(full(ref.id)).page;
    return page===17?'答題簿 · 17':page===4?'DF4 · 委託電郵':'DF3 · 筆記標題';
  }
  function renderWriting(){
    const step=currentWritingStep(),current=teachingOf(step),task=current.task;
    const paragraphs=new Map();
    for(const m of writingTeachingUnits[task]){
      const isCurrent=m===current;
      const text=markSentence(m,m.index<=step.index,isCurrent?step.use:null);
      if(!paragraphs.has(m.paragraph))paragraphs.set(m.paragraph,[]);
      paragraphs.get(m.paragraph).push(`<span role="button" tabindex="0" data-writing-unit="${m.id}" class="model-line ${isCurrent?'is-current':''}" ${isCurrent?'aria-current="step"':''}>${text}</span>`);
    }
    const scroll=paper.scrollTop;
    writingPractice.dataset.task=task;
    writingPractice.innerHTML=`<header class="model-meta">Task ${letter(task)} · ${task}　/　${['Report','Programme','Speech'][task-8]}
      <button type="button" class="gm-btn" data-native-page="${tasks[task].page}">原卷答題簿 ↗</button></header>
      <article class="model-page" lang="en">${[...paragraphs].map(([p,lines])=>{
        const isHeading=writingTeachingUnits[task].some(m=>m.paragraph===p&&m.modelKind==='heading');
        const tag=isHeading?(p===1?'h2':'h3'):'p';
        return `<${tag}>${lines.join(' ')}</${tag}>`;
      }).join('')}</article>`;
    paper.scrollTop=scroll;
    const use=step.use,ref=step.ref;
    const visit=use?`<section class="transform-note">
      <b>${step.kind==='return'?'回到範文':'核對原文'} · ${escape(use.role)}</b>
      <p lang="en">${escape(use.target)}</p>${escape(use.note)}
      <button class="gm-btn" data-inspect="${step.id}">${escape(sourceLocation(ref))}　↗</button></section>`:'';
    const names=['原註解','形式與語意','教學設計','語境與效果','句子公式'];
    const hints=current.phrases.map(p=>`<div class="chunk"><b lang="en">${escape(p.text)}</b> ${escape(p.explanation)}</div>`).join('');
    const fields=current.fields.map((value,i)=>`<section class="teaching-field gm-analysis-row"><h4>0${i+1}　${names[i]}</h4><p>${escape(value)}</p>${i===1?hints:''}${i===0&&current.bridge?`<p class="why">${escape(current.bridge)}</p>`:''}</section>`).join('');
    const card=`<div class="gm-writing-step" data-step-kind="${step.kind}">${visit}
      <blockquote lang="en">${markSentence(current,true,use)}</blockquote>${fields}
      ${state.drafts[task]||state.plans[task]?`<details class="personal"><summary>查看以往儲存的文字</summary><p>${escape(state.plans[task])}</p><p>${escape(state.drafts[task])}</p></details>`:''}</div>`;
    mountCard($('#gm-writing'),card);
    if(step.kind==='source'){
      if(!state.useEvents.includes(step.id))state.useEvents.push(step.id);
    }
    renderEvidenceRail();focusModel(true);
    if(step.kind==='source')openReference(ref,step);
  }
  function focusModel(scroll){
    const active=$('.model-line.is-current',writingPractice);
    const focus=stepIsPreview()?$('.focus-copy',$('#gm-model-preview')):null;
    setNativeTarget(focus||active,{scroll:false});
    if(scroll&&active)reveal(active,paper);
    trackSpotlight();
  }
  function stepIsPreview(){return !$('#gm-model-preview').hidden;}
  function goWritingIndex(n,{shortcut=false}={}){
    leaveStep();
    const step=writingSteps[n];if(!step)return;
    if(!shortcut&&n<state.writingIndex){
      for(const t of [8,9,10])if(t>step.task)state.writingPositions[t]=writingTaskBounds[t].first;
    }
    state.writingTask=step.task;
    state.writingIndex=state.writingPositions[step.task]=step.index;
    renderWriting();updateController();save();announce(writingStepLabel(step));
  }
  function setWritingTask(task){
    if(!writingTaskBounds[task])return;
    const n=state.writingPositions[task];
    if(state.tab==='writing')goWritingIndex(n,{shortcut:true});
    else{state.writingIndex=n;state.writingTask=Number(task);}
  }
  function nextWriting(){
    const step=currentWritingStep();
    if(!state.writingCompleted.includes(step.id))state.writingCompleted.push(step.id);
    if(step.index<writingSteps.length-1){goWritingIndex(step.index+1);return;}
    const gap=writingSteps.find(s=>!state.writingCompleted.includes(s.id));
    if(gap){goWritingIndex(gap.index);announce('已返回待核對項目 '+(gap.index+1));return;}
    completeTab('writing');updateController();
    $('#gm-writing').insertAdjacentHTML('afterbegin','<div class="finished"><b>三篇範文已完成</b>　<button data-loop class="gm-btn">從第 1 章重溫</button></div>');
    $('#gm-next-step').textContent='重溫第 1 章';
    dock.scrollTop=0;
    announce('已完成三篇寫作。');
  }

  const inDock=$('.gm-controller-state');
  const bookmarkSearch=document.createElement('input');
  bookmarkSearch.type='search';bookmarkSearch.placeholder='搜尋書籤';bookmarkSearch.setAttribute('aria-label','搜尋書籤');
  $('#gm-bookmark-jump').parentElement.prepend(bookmarkSearch);
  bookmarkSearch.oninput=updateBookmarks;
  const switches=document.createElement('div');switches.className='route-switch';
  switches.innerHTML='<button type="button" data-lesson-tools>書籤及設定</button><button type="button" data-toggle-bank aria-expanded="false">證據庫</button><button type="button" data-switch-view>放大原文</button><button type="button" data-lang>英／中</button>';
  inDock.before(switches);
  const filterState={evidence:{q:'',audio:false},writing:{q:'',audio:false}};
  const matches=(s,q)=>q.trim().toLowerCase().split(/\s+/).every(t=>s.toLowerCase().includes(t));
  const searchText=r=>r.kind==='model'||r.kind==='return'||r.kind==='source'&&r.ref?
    [r.index+1,r.id,'Task '+r.task,writingStepLabel(r),teachingOf(r).text,r.ref&&sourceLocation(r.ref),r.ref?.text].join(' '):
    [r.index+1,r.id,r.ids.join(' '),evidenceStepLabel(r),r.excerpt,...(r.turns||[]).map(t=>t.text)].join(' ');
  function filterOptions(){
    if(!inLesson())return;
    const reading=state.tab==='evidence',f=filterState[state.tab];
    const panel=$('#gm-'+state.tab),select=$('.route-select',panel);
    if(!select)return;
    let count=0;
    for(const opt of select.options){
      if(!opt.value)continue;
      const item=(reading?evidenceUnits:writingSteps)[opt.value];
      const show=(!f.audio||item.kind==='podcast-review')&&matches(searchText(item),f.q);
      opt.hidden=!show;opt.disabled=!show;
      if(show)count++;
    }
    const index=reading?state.evidenceIndex:state.writingIndex;
    select.value=select.options[index+1].hidden?'':String(index);
    select.options[0].textContent=count?'符合 '+count+' 項 · 選擇步驟':'沒有符合的步驟';
    $('.n-results',panel).textContent=f.q||f.audio?'符合 '+count+' 項':'';
  }
  function mountCard(panel,html){
    const reading=panel.id==='gm-evidence',f=filterState[reading?'evidence':'writing'];
    const list=reading?evidenceUnits:writingSteps,at=reading?state.evidenceIndex:state.writingIndex;
    if(!$('.route-select',panel)){
      const options=list.map(item=>`<option data-unit-id="${item.id}" value="${item.index}">${item.index+1} · ${escape(reading?evidenceStepLabel(item)+' · '+item.excerpt:writingStepLabel(item))}</option>`).join('');
      panel.innerHTML=`<div class="selectors"><button type="button" class="find-step" aria-expanded="false">搜尋及跳至步驟</button><div class="search-tools">
        <div class="positions">${[8,9,10].map(t=>`<button class="task${t}" data-${reading?'evidence':'writing'}-task="${t}">Task ${t}</button>`).join('')}${reading?'<button data-audio-only aria-pressed="false">只看 Podcast</button>':''}</div>
        <div class="search-row"><input type="search" aria-label="搜尋步驟" placeholder="搜尋原句、編號、頁碼"><span role="status" class="n-results"></span></div>
        <select class="route-select" aria-label="跳至第 ${reading?4:5} 章步驟" data-${reading?'evidence':'writing'}-jump><option value="" disabled>選擇步驟</option>${options}</select></div></div><div class="route-card"></div>`;
      $('.find-step',panel).onclick=e=>{
        const showing=panel.classList.toggle('finding');
        e.target.setAttribute('aria-expanded',String(showing));
      };
      $('input[type=search]',panel).oninput=e=>{f.q=e.target.value;filterOptions();};
      if(reading)$('[data-audio-only]',panel).onclick=e=>{f.audio=!f.audio;e.target.setAttribute('aria-pressed',String(f.audio));filterOptions();};
    }
    $('.route-card',panel).innerHTML=html;
    $('.find-step',panel).textContent='跳至步驟 · '+(at+1)+' / '+list.length+'　⌕ 搜尋';
    $$('.positions button:not([data-audio-only])',panel).forEach((button,i)=>{
      const active=reading?list[at].tasks.includes(i+8):list[at].task===i+8;
      button.classList.toggle('selected-task',active);
    });
    filterOptions();dock.scrollTop=0;
  }
  function updateRouteControls(){
    const on=['evidence','writing'].includes(state.tab),ev=state.tab==='evidence';
    const n=ev?state.evidenceIndex:state.writingIndex,done=ev?state.evidenceCompleted:state.writingCompleted;
    $('#gm-prev-step').disabled=on&&n===0;
    if(!on)return;
    const status=$('#gm-step-status'),next=$('#gm-next-step');
    const unit=ev?currentUnit().unit:currentWritingStep();
    status.textContent=`${ev?'取證':'寫作'} ${n+1}/${ev?evidenceUnits.length:writingSteps.length} · ${ev?locator(unit):'Task '+unit.task+' · '+({model:'範文',source:'核對',return:'返回'})[unit.kind]} · 已完成 ${done.length}${done.includes(unit.id)?' ✓':''}`;
    if(ev&&unit.kind==='audit')next.textContent=done.length<evidenceUnits.length-1?'補回未讀 →':'完成取證 →';
    if(ev&&unit.kind==='podcast-review'&&!hasPlayed(unit))next.textContent='稍後核聽 →';
    if(!ev&&unit.kind==='source')next.textContent='返回範文 →';
    if(!ev&&unit.index===writingSteps.length-1&&done.length<writingSteps.length-1)next.textContent='補回未讀 →';
  }
  function reveal(node,container,center=false){
    if(!node||!container||!node.getClientRects().length)return;
    const a=node.getBoundingClientRect(),b=container.getBoundingClientRect(),pad=18;
    if(center||a.top<b.top+pad||a.bottom>b.bottom-pad){
      const y=container.scrollTop+a.top-b.top-Math.max(pad,(b.height-a.height)*.36);
      container.scrollTo({top:Math.max(0,y),behavior:'instant'});
    }
  }
  function toggleBank(on){
    if(on)closeModelPreview();
    shell.classList.toggle('show-bank',on);$('[data-toggle-bank]').setAttribute('aria-expanded',String(on));
    if(on)reveal($('.is-current',rail),rail);
  }
  function leaveStep(){
    cancelFlight();stopReview();closeModelPreview();toggleBank(false);
    shell.classList.remove('lesson-tools');$('.gm-save').open=false;
    $$('.finished',shell).forEach(el=>el.remove());
  }
  function setView(large){
    document.body.classList.toggle('large-paper',large);
    $('[data-switch-view]').textContent=large?'顯示教學':'放大原文';
  }
  function renderAll(){
    leaveStep();renderContracts();renderCategorize();renderListening();
    $('#gm-slot').value=activeSlot;$('#gm-question-draft').value=state.questionDraft;
    setTab(state.tab,false);updateBookmarks();
  }
  function setTab(tab,focus=true){
    leaveStep();setView(false);document.body.classList.remove('view-qab');
    if(!STAGE_ORDER.includes(tab))tab='contracts';
    const audio=$('#gm-audio');
    if(state.tab==='listen'&&tab!=='listen'){
      if(!restoringAudio)state.listenTime=audio.currentTime;
      audio.pause();playbackCue=playbackGuide=null;
    }
    if(noteTyping)cancelNoteTyping({restore:true});
    state.tab=tab;state.returnRoute=null;document.body.dataset.gmCurationTab=tab;
    document.body.classList.toggle('study-route',['evidence','writing'].includes(tab));
    $$('.gm-tab').forEach(btn=>{const on=btn.dataset.tab===tab;btn.setAttribute('aria-selected',String(on));btn.tabIndex=on?0:-1;});
    $$('.gm-panel').forEach(p=>p.hidden=p.dataset.panel!==tab);
    writingPractice.hidden=tab!=='writing';recordingPanel.hidden=true;
    restoreNativeNoteSheet();syncProjectedListeningNotes();
    if(tab!=='listen')$('#gm-transcript-window').hidden=true;
    else{mountNativeNoteSheet();if(state.transcriptOpen)openTranscriptWindow();}
    updateContractNativeMarks();syncCategoryMarks();syncListeningMarks();refreshNativeMarks();
    if(tab==='evidence'){renderEvidence();renderEvidenceRail();}
    else if(tab==='writing')renderWriting();
    else renderEvidenceRail();
    if(focus)$('.gm-tab[data-tab="'+tab+'"]').focus({preventScroll:true});
    if(tab==='listen')updateAudioState(audio);
    save();updateController();syncNativeSource({scroll:true});
    requestAnimationFrame(()=>{if(state.tab===tab){syncNativeSource({scroll:true});trackSpotlight();}});
    announce($('#gm-step-status').textContent);
  }

  function jumpPage(page,openScan=false){
    state.returnRoute={tab:state.tab,unitId:state.unitId,evidenceIndex:state.evidenceIndex,writingTask:state.writingTask,label:state.tab==='writing'?`Task ${state.writingTask} writing`:state.tab};save();
    leaveStep();document.body.classList.add('view-qab');suspendSpotlight();
    if(page===3)restoreNativeNoteSheet();
    $$('.gm-page-target').forEach(node=>node.classList.remove('gm-page-target'));
    const target=$(`#page-${page}`);if(!target)return;
    target.classList.add('gm-page-target');
    if(openScan){const details=$('.reference-scan',target);if(details)details.open=true;}
    paper.scrollTop=0;updateController();announce(`Original page ${page} · use the fixed return control to resume.`);
  }
  function visitSourceRoute(unit){const route=EVIDENCE_ROUTES.get(unit.id);if(!route)return;state.returnRoute={tab:state.tab,unitId:unit.id,evidenceIndex:state.evidenceIndex,writingTask:state.writingTask,label:'source route',sourceRoute:true,page:route.page};save();suspendSpotlight();restoreNativeNoteSheet();const target=$(route.selector)||$(`#page-${route.page}`);if(!target){state.returnRoute=null;save();announce('The source destination is unavailable; the route clue remains visible for manual navigation.');return;}$$('.gm-page-target').forEach(node=>node.classList.remove('gm-page-target'));target.classList.add('gm-page-target');scrollInstant(target);updateController();announce(`Opened Data File page ${route.page} · ${route.label}.`);}
  function returnToCuration(){const route=state.returnRoute;if(!route)return;document.body.classList.remove('view-qab');state.returnRoute=null;if(Number.isInteger(route.evidenceIndex))state.evidenceIndex=Math.max(0,Math.min(evidenceUnits.length-1,route.evidenceIndex));if(route.unitId&&evidenceIds.has(route.unitId))state.unitId=route.unitId;if([8,9,10].includes(Number(route.writingTask)))state.writingTask=Number(route.writingTask);routeGhostUnit=route.sourceRoute?route.unitId:null;setTab(route.tab||'contracts',false);save();requestAnimationFrame(()=>syncNativeSource({scroll:true}));updateController();announce('Returned to the saved Super Curation step.');}
  function addPageBadges(){
    for(let page=1;page<=19;page+=1){const header=$(`#page-${page}>header`);if(!header||$('.gm-page-badges',header))continue;const pageUnits=units.filter(unit=>sourcePage(unit)===page);const taskSet=new Set(pageUnits.flatMap(unit=>unit.tasks));const wrap=document.createElement('span');wrap.className='gm-page-badges';wrap.innerHTML=`<span class="gm-page-badge">${pageUnits.length} units</span>${[8,9,10].filter(task=>taskSet.has(task)).map(task=>`<span class="gm-page-badge t${task}">T${task}</span>`).join('')}`;header.append(wrap);}
  }
  function contextHelp(){
    const s=state.tab==='writing'?currentWritingStep():null;
    const r=state.tab==='evidence'?currentUnit().unit:null;
    const line=s?[teachingOf(s).text,s.use?.note].filter(Boolean).join(' '):r?.excerpt;
    return (line?'<blockquote>'+escape(line)+'</blockquote>':'')+
      (state.migrated?'<p>已轉移舊存檔。舊批次涵蓋的細項及新加入的判斷要逐項核對。</p>':'')+
      (state.recovery.length?'<p>未能對應 '+escape(state.recovery.join(' / '))+'</p>':'')+
      '<p>問題只作本機草稿，沒有傳送給老師。</p>';
  }
  function reviewLoop(){
    state.contractIndex=0;setTab('contracts');
  }
  function selectSource(e){
    if(!inLesson()||state.returnRoute||e.target.closest('input,button,textarea,select,summary,a'))return;
    const src=e.target.closest('[data-print-id]'),model=e.target.closest('[data-writing-unit]');
    if(src&&state.tab==='evidence')goEvidenceIndex(evidenceIndexById.get(src.dataset.printId));
    if(model&&state.tab==='writing')goWritingIndex(writeById.get(model.dataset.writingUnit).index);
  }
  paper.addEventListener('click',selectSource);
  paper.addEventListener('keydown',event=>{
    if([' ','Enter'].includes(event.key)&&event.target.matches('[data-print-id],[data-writing-unit]')){
      event.preventDefault();selectSource(event);(state.tab==='writing'?$('.model-line.is-current',paper):event.target)?.focus({preventScroll:true});
    }
  });
  document.addEventListener('click',event=>{
    const b=event.target.closest('button');
    if(!b||!inLesson()||!b.closest('#reader,#super-curation'))return;
    if(b.hasAttribute('data-bank-task')){
      const row=bankIndex.get(b.dataset.bankTask+'/'+short(b.dataset.openUnit));
      if(state.tab==='writing')openReference(row);else goEvidenceIndex(row.step.index);
    }
    if(b.dataset.compare){
      const id=b.dataset.compare,step=stepForCode.get(id);
      openReference({id,step,kind:'context',note:'將紙本資料與剛才的錄音比對。關閉此視窗即可回到原來的判斷。'});
    }
    if(b.dataset.inspect)openReference(writeById.get(b.dataset.inspect).ref);
    if(b.hasAttribute('data-lesson-tools'))shell.classList.toggle('lesson-tools');
    if(b.hasAttribute('data-toggle-bank'))toggleBank(!shell.classList.contains('show-bank'));
    if(b.hasAttribute('data-switch-view')){setView(!document.body.classList.contains('large-paper'));syncNativeSource({scroll:true});}
    if(b.hasAttribute('data-lang')){$('#toggle-zh').checked=!$('#toggle-zh').checked;document.body.classList.toggle('hide-zh',!$('#toggle-zh').checked);syncNativeSource({scroll:true});}
    if(b.hasAttribute('data-loop'))reviewLoop();
    if(b.dataset.reviewPlay)replayReview(b);
    if(b.dataset.at)goEvidenceIndex(+b.dataset.at);
    if(b.hasAttribute('data-plan')){
      if(b.dataset.return){
        paper.scrollTop=Number(b.dataset.return);delete b.dataset.return;
        b.textContent='查看本頁舞台平面圖';focusReading(false);
      }else{
        b.dataset.return=paper.scrollTop;b.textContent='↩ 返回提示句';
        const plan=$('#page-7 .stage-plan');setNativeTarget(plan,{scroll:false});reveal(plan,paper,true);trackSpotlight();
      }
    }
  });
  preview.addEventListener('keydown',event=>{
    if(!event.altKey||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();event.stopPropagation();
    const delta=['ArrowLeft','ArrowUp'].includes(event.key)?-12:12;
    const horiz=event.key==='ArrowLeft'||event.key==='ArrowRight';
    const prop=event.shiftKey?(horiz?'width':'height'):(horiz?'left':'top');
    preview.style[prop]=(preview.getBoundingClientRect()[prop]+delta)+'px';
    clampWindow(preview);storeWindowLayout(preview,'preview');
  });
  window.addEventListener('pagehide',()=>{
    if(!reviewPlay&&state.tab==='listen')state.listenTime=$('#gm-audio').currentTime;
    save();
  });

  function completeTab(tab){if(!state.completedTabs.includes(tab))state.completedTabs.push(tab);save();}
  async function controllerNext(){if(state.tab==='writing'&&$('.finished',shell)){reviewLoop();return;}
    if(state.tab==='contracts'){if(state.contractIndex<contractSteps.length-1){state.contractIndex+=1;save();renderContracts();updateController();syncNativeSource({scroll:true});trackSpotlight();announce(`Stage 1 unit ${state.contractIndex+1} of ${contractSteps.length}.`);return;}completeTab('contracts');setTab('categorize');return;}
    if(state.tab==='categorize'){const step=currentCategoryStep();if(step&&!state.categoryCompleted.includes(step.id))state.categoryCompleted.push(step.id);if(state.categoryIndex<categorySteps.length-1){state.categoryIndex+=1;save();renderCategorize();announce(`Stage 2 unit ${state.categoryIndex+1} of ${categorySteps.length}.`);return;}completeTab('categorize');setTab('listen');return;}
    if(state.tab==='evidence'){await nextReading();return;}
    if(state.tab==='listen'){const step=currentListeningStep();if(noteTyping)return;if(step.kind==='guide'&&!state.listenCompleted.includes(step.id)){playListeningGuide(step);return;}if(step.kind==='transcript'&&!state.listenCompleted.includes(step.id))state.listenCompleted.push(step.id);if(state.listenIndex<LISTEN_STEP_COUNT-1){goListeningStep(state.listenIndex+1,{focusTranscript:true});return;}const missing=listeningSteps.find(item=>!state.listenCompleted.includes(item.id));if(missing){save();goListeningStep(missing.index,{focusTranscript:true});announce(`Stage 3 still has an incomplete step: ${missing.index+1}/${LISTEN_STEP_COUNT}.`);return;}completeTab('listen');save();setTab('evidence');return;}
    if(state.tab==='writing')nextWriting();
  }
  function controllerPrev(){
    if(state.tab==='contracts'){if(state.contractIndex>0){state.contractIndex-=1;save();renderContracts();updateController();syncNativeSource({scroll:true});trackSpotlight();announce(`Stage 1 unit ${state.contractIndex+1} of ${contractSteps.length}.`);}return;}
    if(state.tab==='categorize'){if(state.categoryIndex>0){state.categoryIndex-=1;save();renderCategorize();announce(`Stage 2 unit ${state.categoryIndex+1} of ${categorySteps.length}.`);return;}setTab('contracts');return;}
    if(state.tab==='evidence'&&state.evidenceIndex>0)goEvidenceIndex(state.evidenceIndex-1);
    if(state.tab==='listen'){if(state.listenIndex>0){goListeningStep(state.listenIndex-1,{focusTranscript:true});return;}setTab('categorize');return;}
    if(state.tab==='writing'&&state.writingIndex>0)goWritingIndex(state.writingIndex-1);
  }
  function navigateBookmark(key){if(!key)return;const [kind,value]=key.split(':');if(kind==='categorize'){const index=categorySteps.findIndex(step=>step.id===value);if(index>=0)state.categoryIndex=index;setTab('categorize');renderCategorize();}
    else if(kind==='evidence'){const index=evidenceIndexById.get(value);if(index!=null)state.evidenceIndex=index;state.unitId=evidenceUnits[state.evidenceIndex].id;setTab('evidence');renderEvidence();}
    else if(kind==='listen'){const index=listeningSteps.findIndex(step=>step.id===value);if(index>=0)state.listenIndex=index;setTab('listen');goListeningStep(state.listenIndex,{focusTranscript:true});}
    else if(kind==='writing'){const step=writingSteps.find(item=>item.id===value);if(step){state.writingTask=step.task;state.writingIndex=step.index;state.writingPositions[step.task]=step.index;}else if([8,9,10].includes(Number(value)))setWritingTask(Number(value));setTab('writing');}else if(kind==='contracts'){state.contractIndex=Math.max(0,Math.min(contractSteps.length-1,Number(value)||0));renderContracts();setTab('contracts');}else setTab('contracts');save();}
  function openHelp(){const help={contracts:'依 Ringo 電郵的原文順序閱讀 27 個單位：19 個 boss-email 單位加八次即時來源探訪。顏色只標示任務或來源；圈號才是指定內容點；Type 6 紅線表示不寫入答案。',categorize:'依文件標題先做 8 個 page-level 暫定分類，再逐項判讀聆聽筆記表的 8 個欄目。跨任務頁會在「讀後修正」追加標記；這一章不提前抽取句子。',listen:'先完成 7 個 guided answer stops：連續播放會在指定句末自動停止，並把純錄音證據寫進原卷欄位。之後按原序逐句核對 107 個 transcript cues。跳步不冒充已聽或已完成；倒帶會重建之後的錄音狀態。',evidence:`按閱讀次序核對 ${sourceEvidenceUnits.length} 項原卷內容及 16 項錄音判斷。未聽的段落可在本頁播放，不會改變第 3 章的進度。完成核對後，按下一步收入證據庫。`,writing:`完整 Model essay 進入 Stage 5 即時顯示；可用步驟下拉表直接前往 ${writingSteps.length} 個固定步驟。句式分析依「原註解、形式與語意、教學設計、語境與效果、句子公式」五欄顯示；來源探訪和返回仍保留。`};$('#gm-help-content').innerHTML=`<p>${help[state.tab]}</p><p><strong>目前位置：</strong> ${escape($('#gm-step-status').textContent)}</p>${contextHelp()}`;$('#gm-question-draft').value=state.questionDraft;const dialog=$('#gm-help-dialog');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
  function switchSlot(next){stopReview();$('#gm-audio')?.pause();save();activeSlot=String(next);state=sanitizeState(slots[activeSlot]);renderAll();$('#gm-save-status').textContent=`Slot ${activeSlot} · 已切換並自動儲存`;announce(`Switched to save slot ${activeSlot}.`);}
  function exportSlot(){save();const payload={format:'edmund-paper3-curation-save',version:VERSION,year:2019,level:'B2',slot:activeSlot,createdAt:new Date().toISOString(),state:sanitizeState(state)};const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));const anchor=document.createElement('a');anchor.href=url;anchor.download=`paper3-2019-b2-curation-slot-${activeSlot}.json`;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  async function importSlot(file){
    try{
      if(!file||file.size>1024*1024)throw Error('存檔缺失或超過 1 MB');
      const p=JSON.parse(await file.text()),s=p?.state;
      if(p?.format!=='edmund-paper3-curation-save'||![VERSION,'2019-b2-super-curation-v11','2019-b2-super-curation-v10'].includes(p.version)||p.year!==2019||p.level!=='B2'||s?.version!==p.version||!STAGE_ORDER.includes(s.tab)||!Number.isInteger(s.evidenceIndex)||!Number.isInteger(s.writingIndex))throw Error('請選擇 2019 B2 v10、v11 或 v12 的完整存檔。');
      for(const key of ['notes','generatedNotes','plans','drafts'])if(!s[key]||Array.isArray(s[key])||typeof s[key]!=='object'||Object.values(s[key]).some(v=>typeof v!=='string'))throw Error('存檔的文字欄有誤，已保留原來進度。');
      const ready=sanitizeState(s);
      stopReview();cancelFlight();$('#gm-audio')?.pause();
      state=ready;save();renderAll();
      $('#gm-save-status').textContent=`已匯入存檔 ${activeSlot}${state.recovery.length?'，請在說明查看未能對應的位置。':''}`;
    }catch(error){$('#gm-save-status').textContent=`匯入失敗 · ${error.message}`;}
  }

  launch.addEventListener('click',()=>setCurationOpen(!curationOpen));$('#gm-close-curation').addEventListener('click',()=>setCurationOpen(false));
  $('#gm-prev-step').addEventListener('click',controllerPrev);$('#gm-next-step').addEventListener('click',controllerNext);$('#gm-help').addEventListener('click',openHelp);
  $('#gm-spotlight-toggle').addEventListener('click',()=>{state.spotlight=!state.spotlight;save();updateController();trackSpotlight();announce(`Spotlight ${state.spotlight?'enabled':'disabled'}; active outlines and evidence marks are unchanged.`);});
  $('#gm-bookmark').addEventListener('click',()=>{const key=bookmarkKey(),index=state.bookmarks.indexOf(key);if(index>=0)state.bookmarks.splice(index,1);else state.bookmarks.push(key);save();updateBookmarks();announce(index>=0?'Bookmark removed.':'Bookmark saved.');});
  $('#gm-bookmark-jump').addEventListener('change',event=>{navigateBookmark(event.target.value);event.target.value='';});
  $('#gm-slot').addEventListener('change',event=>switchSlot(event.target.value));$('#gm-save-now').addEventListener('click',save);$('#gm-export').addEventListener('click',exportSlot);
  $('#gm-import').addEventListener('change',async event=>{const file=event.target.files?.[0];await importSlot(file);event.target.value='';});
  $('#gm-question-draft').addEventListener('input',event=>{state.questionDraft=event.target.value;save();});$('#gm-return-route').addEventListener('click',returnToCuration);
  shell.addEventListener('click',event=>{
    const tab=event.target.closest('[data-tab]');if(tab){setTab(tab.dataset.tab);return;}
    const tabTarget=event.target.closest('[data-tab-target]');if(tabTarget){setTab(tabTarget.dataset.tabTarget);return;}
    const categoryRevision=event.target.closest('[data-category-revision]');if(categoryRevision){const revision=$('.gm-category-revision',$('#gm-categorize')),expanded=categoryRevision.getAttribute('aria-expanded')!=='true';categoryRevision.setAttribute('aria-expanded',String(expanded));categoryRevision.textContent=expanded?'隱藏讀後修正':'顯示讀後修正';if(revision)revision.hidden=!expanded;return;}
    const categoryPageTask=event.target.closest('[data-category-page-task]');if(categoryPageTask){const step=currentCategoryStep();if(step?.kind!=='page')return;const task=Number(categoryPageTask.dataset.categoryPageTask),selected=new Set(selectedCategoryTasks(step));categoryPageTask.checked?selected.add(task):selected.delete(task);state.categories[step.id]=[...selected].sort((a,b)=>a-b);save();syncCategoryMarks(categoryPageTask.checked?{page:step.page,task}:null);announce(`第 ${step.page} 頁暫定分類更新為 ${state.categories[step.id].length?state.categories[step.id].map(value=>`Task ${value}`).join(' + '):'未分類'}。`);return;}
    const start=event.target.closest('[data-start-task]');if(start){setWritingTask(start.dataset.startTask);setTab('writing');return;}
    const native=event.target.closest('[data-native-page]');if(native){jumpPage(Number(native.dataset.nativePage));return;}
    const evidenceTask=event.target.closest('[data-evidence-task]');if(evidenceTask){const task=Number(evidenceTask.dataset.evidenceTask),index=evidenceUnits.findIndex(unit=>unit.tasks.includes(task));if(index>=0)goEvidenceIndex(index);return;}
    const seek=event.target.closest('[data-seek-unit]');if(seek){setTab('listen');playCue(Number(seek.dataset.seekUnit));return;}
    const reveal=event.target.closest('[data-reveal-note]');if(reveal&&!reveal.disabled){typeSuggestedNote(reveal.dataset.revealNote);return;}
    const routeVisit=event.target.closest('[data-route-visit]');if(routeVisit){const unit=unitById.get(routeVisit.dataset.routeVisit);if(unit)visitSourceRoute(unit);return;}
    const writingTask=event.target.closest('[data-writing-task]');if(writingTask){setWritingTask(writingTask.dataset.writingTask);return;}
    const copy=event.target.closest('[data-copy-qab]');if(copy){const task=Number(copy.dataset.copyQab);const target=$(`#answer-${tasks[task].page}`);if(target){target.value=state.drafts[task];target.dispatchEvent(new Event('input',{bubbles:true}));jumpPage(tasks[task].page);announce(`Task ${task} draft copied to Question-Answer Book page`);}return;}
    const closeWindow=event.target.closest('[data-close-window]');if(closeWindow){closeWindow.dataset.closeWindow==='transcript'?closeTranscriptWindow():closeModelPreview();return;}
    const translationToggle=event.target.closest('[data-toggle-translation]');if(translationToggle){const windowNode=$('#gm-transcript-window'),show=windowNode.classList.toggle('show-translation');translationToggle.setAttribute('aria-pressed',String(show));translationToggle.textContent=show?'隱藏中文':'中文對照';return;}
    if(event.target.closest('#gm-reset')){if(confirm(`只重設 2019 B2 Super Curation Slot ${activeSlot} 的進度、筆記、證據庫和草稿？其他 slots 與原卷 reader 不受影響。`)){stopReview();$('#gm-audio')?.pause();slots[activeSlot]=defaultState();state=sanitizeState(slots[activeSlot]);save();renderAll();announce(`Super Curation Slot ${activeSlot} reset`);}return;}
  });
  writingPractice.addEventListener('click',event=>{
    const task=event.target.closest('[data-writing-task]');if(task){setWritingTask(task.dataset.writingTask);return;}
    const copy=event.target.closest('[data-copy-qab]');if(copy){const number=Number(copy.dataset.copyQab),target=$(`#answer-${tasks[number].page}`);if(target){target.value=state.drafts[number];target.dispatchEvent(new Event('input',{bubbles:true}));jumpPage(tasks[number].page);announce(`Task ${number} draft copied to Question-Answer Book page.`);}return;}
    const native=event.target.closest('[data-native-page]');if(native)jumpPage(Number(native.dataset.nativePage));
  });
  shell.addEventListener('change',event=>{const categoryJump=event.target.closest('[data-category-jump]');if(categoryJump){state.categoryIndex=Math.max(0,Math.min(categorySteps.length-1,Number(categoryJump.value)||0));save();renderCategorize();announce(`Jumped to Stage 2 unit ${state.categoryIndex+1} of ${categorySteps.length}.`);return;}const evidenceJump=event.target.closest('[data-evidence-jump]');if(evidenceJump){goEvidenceIndex(Number(evidenceJump.value));announce(`Jumped to Stage 4 unit ${state.evidenceIndex+1} of ${evidenceUnits.length}; skipped units remain incomplete.`);return;}const writingJump=event.target.closest('[data-writing-jump]');if(writingJump){goWritingIndex(Number(writingJump.value));announce(`Jumped to Stage 5 unit ${state.writingIndex+1} of ${writingSteps.length}; skipped units remain incomplete and the complete model remains visible.`);}});
  shell.addEventListener('keydown',event=>{
    const activeTab=event.target.closest?.('.gm-tab');
    if(activeTab&&['ArrowRight','ArrowLeft','Home','End'].includes(event.key)){
      event.preventDefault();const tabs=$$('.gm-tab');let index=tabs.indexOf(activeTab);
      if(event.key==='ArrowRight')index=(index+1)%tabs.length;
      if(event.key==='ArrowLeft')index=(index-1+tabs.length)%tabs.length;
      if(event.key==='Home')index=0;if(event.key==='End')index=tabs.length-1;
      setTab(tabs[index].dataset.tab);return;
    }
    if(event.target.matches('textarea,input,audio,select,[contenteditable]'))return;
    if(event.key==='ArrowRight'&&state.tab==='categorize'){event.preventDefault();controllerNext();}
    if(event.key==='ArrowLeft'&&state.tab==='categorize'){event.preventDefault();controllerPrev();}
    if(event.key==='ArrowRight'&&state.tab==='listen'){event.preventDefault();controllerNext();}
    if(event.key==='ArrowLeft'&&state.tab==='listen'){event.preventDefault();controllerPrev();}
    if(event.key==='ArrowRight'&&state.tab==='evidence'){event.preventDefault();controllerNext();}
    if(event.key==='ArrowLeft'&&state.tab==='evidence'){event.preventDefault();controllerPrev();}
    if(event.key==='ArrowRight'&&state.tab==='writing'){event.preventDefault();controllerNext();}
    if(event.key==='ArrowLeft'&&state.tab==='writing'){event.preventDefault();controllerPrev();}
  });
  document.addEventListener('keydown',event=>{if(event.key!=='Escape')return;if($('#gm-help-dialog').open)return;if(shell.classList.contains('show-bank')){toggleBank(false);return;}const preview=$('#gm-model-preview'),transcript=$('#gm-transcript-window'),dialog=$('#gm-help-dialog');if(preview&&!preview.hidden){closeModelPreview();event.preventDefault();return;}if(transcript&&!transcript.hidden){closeTranscriptWindow();event.preventDefault();return;}if(dialog?.open){dialog.close();event.preventDefault();}});
  const missingModelSources=[];
  for(const [task,model] of Object.entries(modelData.tasks))for(const section of model.sections)for(const sentence of section.sentences)for(const id of sentence.sources)if(!unitById.has(id))missingModelSources.push({task,sentence:sentence.text,id});
  const nativeMarks=anchored.size,persistentNativeMarks=nativeMarks;
  renderAll();
  // Explicit links open a review once. Normal reloads retain the saved position.
  const landing=new URL(location.href),at=landing.searchParams.get('lesson');
  if(evidenceIds.has(at)||writeById.has(at)){
    if(evidenceIds.has(at)){
      state.evidenceIndex=evidenceIndexById.get(at);state.unitId=at;setTab('evidence',false);
    }else{
      const step=writeById.get(at);
      state.writingTask=step.task;state.writingIndex=state.writingPositions[step.task]=step.index;
      setTab('writing',false);
    }
    landing.searchParams.delete('lesson');
    try{history.replaceState(history.state,'',landing.href);}catch{}
  }
  window.EDMUND_2019_B2_CURATION_DIAGNOSTICS=Object.freeze({version:VERSION,contractStepCount:contractSteps.length,contractBossCount:contractBossSteps.length,contractRouteCount:contractSteps.filter(step=>step.kind==='route').length,categoryStepCount:categorySteps.length,categoryPageCount:categorySteps.filter(step=>step.kind==='page').length,categoryNoteCount:categorySteps.filter(step=>step.kind==='note').length,listeningStepCount:listeningSteps.length,listeningGuideCount:listeningGuideSteps.length,listeningTranscriptCount:listeningTranscriptSteps.length,evidenceStepCount:evidenceUnits.length,evidenceSourceUnitCount:sourceEvidenceUnits.length,evidencePodcastReviewCount:evidenceUnits.filter(unit=>unit.kind==='podcast-review').length,evidenceAuditCount:evidenceUnits.filter(unit=>unit.kind==='audit').length,evidenceIds:evidenceUnits.map(unit=>unit.id),evidenceSteps:evidenceUnits.map(unit=>({id:unit.id,ids:unit.ids,kind:unit.kind,noteId:unit.noteId||null,page:sourcePage(unit)})),evidenceFirstId:evidenceUnits[0].id,evidenceLastId:evidenceUnits.at(-1).id,evidencePageCounts:Object.fromEntries([...new Set(sourceEvidenceUnits.map(sourcePage))].map(page=>[page,sourceEvidenceUnits.filter(unit=>sourcePage(unit)===page).length])),evidenceStepPageCounts:Object.fromEntries([...new Set(evidenceUnits.map(sourcePage))].map(page=>[page,evidenceUnits.filter(unit=>sourcePage(unit)===page).length])),evidenceBankableCounts:Object.fromEntries([8,9,10].map(task=>[task,groups.filter(g=>g.task===task).length])),missingStage4Analysis,writingStepCount:writingSteps.length,writingPrepCount:writingSteps.filter(step=>step.kind==='prep').length,writingTeachingCount:writingSteps.filter(step=>step.kind==='model').length,writingSourceCount:writingSteps.filter(step=>step.kind==='source').length,writingReturnCount:writingSteps.filter(step=>step.kind==='return').length,writingTaskCounts:Object.fromEntries([8,9,10].map(task=>[task,writingSteps.filter(step=>step.task===task).length])),writingTeachingCounts:Object.fromEntries([8,9,10].map(task=>[task,writingTeachingUnits[task].length])),writingSteps:writingSteps.map(step=>({id:step.id,index:step.index,task:step.task,kind:step.kind,sourceId:step.sourceId||null,teachingId:step.teachingId||null})),unitCount:units.length,decisionCount:DECISIONS.length,cueCount:listeningData.cueCount,audioOwnerCount:$$('#gm-audio').length,nativeMarks,persistentNativeMarks,nativeTaskParagraphs:$$('.gm-source-paragraph,.gm-contract-paragraph').length,saveSlotCount:5,missingModelSources,getState:()=>JSON.parse(JSON.stringify(state)),getEnvelope:()=>JSON.parse(JSON.stringify({version:VERSION,activeSlot,slots}))});
})();
