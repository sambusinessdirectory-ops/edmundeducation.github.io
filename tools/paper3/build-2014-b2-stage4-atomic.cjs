#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {chromium} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const root = path.resolve(__dirname, '../..');
const runtimePath = path.join(root, 'paper3/2014-b2/super-curation-stage4-data.js');
const stage3Path = path.join(root, 'paper3/2014-b2/super-curation-stage3-data.js');
const indexPath = path.join(root, 'paper3/2014-b2/index.html');
const inventoryPath = path.join(root, 'docs/paper3/2014-b2-stage4-source-inventory.md');

const source = fs.readFileSync(runtimePath, 'utf8');
const sandbox = {window:{}};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const previous = sandbox.window.EDMUND_2014_B2_CURATION_STAGE4;
const stage3Sandbox = {window:{EDMUND_DSE_LISTENING_2014_TRANSCRIPT:{partB:Array.from({length:86},(_,index)=>({start:index,end:index+1,text:''}))}}};
vm.createContext(stage3Sandbox);
vm.runInContext(fs.readFileSync(stage3Path, 'utf8'), stage3Sandbox);
const stage3 = stage3Sandbox.window.EDMUND_2014_B2_CURATION_STAGE3;
const evidence = previous.evidence || previous.records;
const evidenceById = new Map(evidence.map(item => [item.id, item]));
const inventoryById = new Map(previous.inventory.map(item => [item.id, item]));
const excludedBoilerplateEvidenceIds = new Set([
  'p11-neelay-email-010',
  'p11-neelay-email-011',
  'p11-neelay-email-012'
]);

const roots = [
  ['p04-online-today', 4, '#page-4 .virtual-pet-chart'],
  ['p05-course-ad', 5, '#page-5 .course-ad'],
  ['p05-gamer', 5, '#page-5 .gamer-article'],
  ['p06-student-podcast', 6, '#page-6 .exotic-podcast'],
  ['p07-virtual-jungle', 7, '#page-7 .academic-extract'],
  ['p07-hk-times', 7, '#page-7 .newspaper-sheet'],
  ['p08-elderly-news', 8, '#page-8 .exotic-elderly > article'],
  ['p09-squeers-letter', 9, '#page-9 .letter-sheet'],
  ['p09-telegraph', 9, '#page-9 .newspaper-sheet'],
  ['p10-annual-report', 10, '#page-10 .annual-sheet'],
  ['p11-neelay-email', 11, '#page-11 .email-window']
];

const canonical = value => String(value || '').normalize('NFKC').toLocaleLowerCase()
  .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—−]/g, '-')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
const tokens = value => new Set(canonical(value).split(' ').filter(Boolean));
const overlap = (left, right) => {
  const a = canonical(left), b = canonical(right);
  if (!a || !b) return 0;
  if (a.includes(b)) return .76 + Math.min(.24, b.length / a.length * .24);
  if (b.includes(a)) return .80 + Math.min(.20, a.length / b.length * .20);
  const aa=tokens(a), bb=tokens(b), both=[...aa].filter(item=>bb.has(item)).length;
  return both / Math.max(1, new Set([...aa,...bb]).size);
};
const unique = values => [...new Set(values.filter(Boolean))];
const typeLabels = {
  1:'Task A 可用事實', 2:'Task B 可用事實', 3:'Task C 可用事實',
  4:'證據限定／語境', 5:'來源指路／結構', 6:'完整來源單位不取材'
};
const kindLabels = {
  'source-heading':'來源標題', subheading:'小標題', sentence:'完整句子', caption:'圖表標題', field:'圖表欄位',
  attribution:'說話者資料', metadata:'來源資料'
};

async function extractUnits() {
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage();
    const html = fs.readFileSync(indexPath, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    await page.setContent(html, {waitUntil:'domcontentloaded'});
    return await page.evaluate((roots) => {
      const clean = value => String(value || '').replace(/\s+/g, ' ').trim();
      const segmenter = new Intl.Segmenter('en', {granularity:'sentence'});
      const sentenceUnits = text => {
        const raw=[...segmenter.segment(clean(text))].map(item=>clean(item.segment)).filter(Boolean), merged=[];
        for (const part of raw) {
          const previous=merged.at(-1);
          const abbreviationTail=previous&&/(?:\b(?:Mr|Mrs|Ms|Dr|Prof|St|e\.g|i\.e)|\b[A-Z])\.$/u.test(previous);
          const quotedAttribution=previous&&/[.!?][’'”"]$/u.test(previous)&&/^(?:said|says|asked|replied|explained)\b/u.test(part);
          if(previous&&(abbreviationTail||quotedAttribution))merged[merged.length-1]=`${previous} ${part}`;else merged.push(part);
        }
        return merged;
      };
      const cssPath = element => {
        const parts=[];let node=element;
        while(node&&node.nodeType===1){if(node.id){parts.unshift(`#${CSS.escape(node.id)}`);break;}const tag=node.tagName.toLowerCase(),peers=node.parentElement?[...node.parentElement.children].filter(item=>item.tagName===node.tagName):[];parts.unshift(peers.length>1?`${tag}:nth-of-type(${peers.indexOf(node)+1})`:tag);node=node.parentElement;}
        return parts.join(' > ');
      };
      const output=[];
      for(const [sourceId,pageNumber,selector] of roots){
        const root=document.querySelector(selector);if(!root)throw new Error(`Missing ${selector}`);
        const preceding=[...root.parentElement.children].slice(0,[...root.parentElement.children].indexOf(root)).reverse();
        const heading=root.matches('section')?root.querySelector(':scope > h2'):preceding.find(node=>node.matches('h2'));
        output.push({sourceId,page:pageNumber,kind:'source-heading',quote:clean(heading.textContent),targetSelector:cssPath(heading),targetKind:'text'});
        const candidates=[...root.querySelectorAll('h3, .email-headers > div, p[lang="en"], p:not([lang]), li, figcaption, cite')]
          .filter(node=>!node.closest('.translation'))
          .filter(node=>!node.matches('p:not([lang])')||(!node.closest('.bilingual')&&!node.querySelector('p')))
          .filter(node=>!node.matches('li')||!node.querySelector('li'));
        for(const node of candidates){
          let kind=node.matches('h3')?'subheading':node.matches('.email-headers > div')?'metadata':node.matches('figcaption')?'caption':node.matches('cite')?'attribution':node.matches('li')?'field':node.classList.contains('end-note')?'interface-label':node.matches('p:not([lang])')&&node.querySelector('br')?'metadata':'sentence';
          const parts=kind==='sentence'?sentenceUnits(node.innerText):kind==='metadata'&&node.querySelector('br')?node.innerText.split(/\n+/).map(clean).filter(Boolean):[clean(node.innerText)];
          for(const quote of parts)if(quote){const reviewedKind=/^\([^,]+,\s*\d+[,)]/u.test(quote)?'attribution':kind;output.push({sourceId,page:pageNumber,kind:reviewedKind,quote,targetSelector:cssPath(node),targetKind:'text'});}
        }
      }
      return output;
    }, roots);
  } finally { await browser.close(); }
}

function findUnit(units, sourceId, test) {
  const found=units.findIndex(unit=>unit.sourceId===sourceId&&test(unit));
  if(found<0)throw new Error(`Missing reviewed unit for ${sourceId}`);
  return found;
}

(async()=>{
  const units=await extractUnits();
  if(units.length!==163)throw new Error(`Expected 163 learner-relevant source units; got ${units.length}`);
  const bySource=new Map(roots.map(([id])=>[id,units.map((unit,index)=>({unit,index})).filter(item=>item.unit.sourceId===id)]));
  const recordMappings={};
  for(const record of evidence){
    const candidates=bySource.get(record.sourceId), matched=new Set();
    const phrases=[...(record.matchSegments||[]),record.excerpt];
    for(const phrase of phrases){const ranked=candidates.map(item=>({index:item.index,score:overlap(phrase,item.unit.quote)})).sort((a,b)=>b.score-a.score);if(ranked[0]?.score>=.54)matched.add(ranked[0].index);}
    const excerpt=canonical(record.excerpt);
    for(const {unit,index} of candidates){const quote=canonical(unit.quote);if(quote.split(' ').length>=2&&excerpt.includes(quote))matched.add(index);}
    recordMappings[record.id]=[...matched].sort((a,b)=>a-b);
  }
  const assign=(id,indices)=>{recordMappings[id]=unique(indices).sort((a,b)=>a-b);};
  const find=(sourceId,contains,kind)=>findUnit(units,sourceId,unit=>(!kind||unit.kind===kind)&&unit.quote.includes(contains));
  assign('p04-online-today-001',[find('p04-online-today','Virtual Pet Users by Age','caption')]);
  assign('p04-online-today-002',['Under 18','18–29','30–65','Over 65'].map(text=>find('p04-online-today',text,'field')));
  assign('p05-course-ad-017',[find('p05-course-ad','I’ve got a placement'),find('p05-course-ad','I wasn’t sure')]);
  assign('p09-telegraph-012',[find('p09-telegraph','Article from the Hong Kong Telegraph','source-heading')]);
  for(const id of ['007','008','009','010','011','012','024','025'])assign(`p10-annual-report-${id}`,[find('p10-annual-report','Figure 1: Cases Handled','caption')]);
  assign('p10-annual-report-023',[find('p10-annual-report','Excerpt from Kowloon','source-heading')]);
  for(const id of excludedBoilerplateEvidenceIds)assign(id,[]);
  assign('p11-neelay-email-014',[find('p11-neelay-email','Email from Neelay','source-heading')]);
  assign('p11-neelay-email-015',[find('p11-neelay-email','Kowloon Exotic Pets Hospital for volunteering'),find('p11-neelay-email','Agriculture, Fisheries and Conservation Department','metadata')]);
  const missing=evidence.filter(record=>!excludedBoilerplateEvidenceIds.has(record.id)&&!recordMappings[record.id]?.length);
  if(missing.length)throw new Error(`Unmapped historical records: ${missing.map(item=>item.id).join(', ')}`);

  const specialTarget={
    'p04-online-today-002':find('p04-online-today','Over 65','field'),
    'p05-gamer-005':find('p05-gamer','I’ve got two horses'),
    'p06-student-podcast-006':find('p06-student-podcast','What is a veterinary nurse?'),
    'p06-student-podcast-014':find('p06-student-podcast','I’ve not done that.'),
    'p06-student-podcast-022':find('p06-student-podcast','Make sure you go to bed'),
    'p07-hk-times-002':find('p07-hk-times','Have you been for a walk'),
    'p09-squeers-letter-001':find('p09-squeers-letter','March 23'),
    'p09-squeers-letter-014':find('p09-squeers-letter','Yours faithfully')
  };
  const analysisTarget={}, evidenceUnitMap={};
  for(const record of evidence){
    const mapped=recordMappings[record.id];
    if(!mapped.length)continue;
    const best=specialTarget[record.id]??mapped.map(index=>({index,score:Math.max(overlap(record.excerpt,units[index].quote),...(record.matchSegments||[]).map(text=>overlap(text,units[index].quote)))})).sort((a,b)=>b.score-a.score)[0].index;
    analysisTarget[record.id]=best;
    if(record.bankEligible)evidenceUnitMap[record.id]=best;
  }
  const linkedByUnit=units.map(()=>[]), analysisByUnit=units.map(()=>[]), bankByUnit=units.map(()=>[]);
  for(const record of evidence){
    const mapped=recordMappings[record.id];
    if(!mapped.length)continue;
    for(const index of mapped)linkedByUnit[index].push(record.id);
    analysisByUnit[analysisTarget[record.id]].push(record);
    if(record.bankEligible)bankByUnit[evidenceUnitMap[record.id]].push(record);
  }
  const inferType=(unit,records)=>{
    const types=records.map(record=>record.type);
    for(const type of [1,2,3,5,4,6])if(types.includes(type))return type;
    if(['source-heading','subheading'].includes(unit.kind)||unit.quote.endsWith('?'))return 5;
    if(['metadata','attribution','caption','field'].includes(unit.kind))return 4;
    if(/^(?:Dear\b|Yours faithfully|Best regards|Thanks\b|Okay\.?$|Great\.?$|Congratulations\b)/i.test(unit.quote))return 6;
    return 4;
  };
  const meaningFor=(unit,records)=>unique(records.map(record=>Object.values(record.analysis)[0])).join('；')||`${kindLabels[unit.kind]}按原卷位置獨立保留；本步只處理「${unit.quote}」。`;
  const useFor=(unit,records)=>unique(records.map(record=>Object.values(record.analysis)[1])).join('；')||(['source-heading','subheading'].includes(unit.kind)?'用來確認目前來源或段落，不單獨建立作文事實。':unit.quote.endsWith('?')?'這個問題引導下一個答案；問題本身不當作已證實事實。':'保留原文語境與閱讀次序；沒有直接內容點便不收入證據庫。');
  const whyFor=(unit,records,type)=>unique(records.map(record=>Object.values(record.analysis)[2])).join('；')||`按完整來源單位判定為類型 ${type}（${typeLabels[type]}）；不得因相鄰單位分類相同而合併。`;
  const runtimeUnits=units.map((unit,index)=>{
    const ordinal=units.slice(0,index+1).filter(item=>item.sourceId===unit.sourceId).length;
    const id=`${unit.sourceId}-u${String(ordinal).padStart(3,'0')}`;
    const records=analysisByUnit[index], bank=bankByUnit[index], type=inferType(unit,records), task=type<=3?'ABC'[type-1]:null;
    const outcome=bank.length?`收入 Task ${task} 證據庫：${bank.map(record=>record.heading).join('；')}`:'不加入證據庫；此單位只保留來源結構、語境、限制或不取材內容。';
    const handling=unique(records.map(record=>Object.values(record.analysis)[3])).join('；');
    return {...unit,id,ordinal,sourceOrder:inventoryById.get(unit.sourceId).order,heading:`${kindLabels[unit.kind]} · ${unit.quote}`,excerpt:unit.quote,translation:unique(records.map(record=>record.translation)).join('；')||`（編輯補充）${kindLabels[unit.kind]}；請以原卷英文為準。`,type,typeText:`${type} ${typeLabels[type]}`,task,decision:outcome,bankEligible:bank.length>0,evidenceIds:bank.map(record=>record.id),legacyRecordIds:linkedByUnit[index],legacySafeRecordIds:linkedByUnit[index].filter(recordId=>recordMappings[recordId].length===1),analysis:{'這個來源單位在說甚麼':meaningFor(unit,records),'這個來源單位有甚麼用':useFor(unit,records),'為甚麼採用這個主要分類':whyFor(unit,records,type),'證據庫結果':handling?`${outcome} ${handling}`:outcome},editorial:records.length===0,matchSegments:unit.targetKind==='scan-only'?[]:[unit.quote]};
  });
  const unitIdByIndex=runtimeUnits.map(unit=>unit.id);
  const legacyPositionMap=Object.fromEntries(evidence.filter(record=>recordMappings[record.id].length).map(record=>[record.id,unitIdByIndex[recordMappings[record.id][0]]]));
  for(const removedStepId of [...excludedBoilerplateEvidenceIds,'p11-neelay-email-u015','p11-neelay-email-u016','p11-neelay-email-u017','p11-neelay-email-u018','p11-neelay-email-u019'])legacyPositionMap[removedStepId]='p11-neelay-email-u014';
  const evidenceToUnit=Object.fromEntries(Object.entries(evidenceUnitMap).map(([id,index])=>[id,unitIdByIndex[index]]));
  const unitsFor=sourceId=>runtimeUnits.filter(unit=>unit.sourceId===sourceId);
  const routeOrderedUnits=[
    // Task A follows Kerry's explicit direction: check the completed Pet Club
    // notes first, then read the two remaining veterinary-nurse sources.
    ...unitsFor('p05-course-ad'),
    ...unitsFor('p06-student-podcast'),
    // Task B starts with the book Kerry names, then reconciles the other
    // virtual-pet sources without changing order inside any source.
    ...unitsFor('p07-virtual-jungle'),
    ...unitsFor('p04-online-today'),
    ...unitsFor('p05-gamer'),
    ...unitsFor('p08-elderly-news'),
    // Task C starts with Squeers's complaint. Supporting sources follow in
    // the same rebuttal order established by the complaint and its pointers.
    ...unitsFor('p09-squeers-letter'),
    ...unitsFor('p09-telegraph'),
    ...unitsFor('p07-hk-times'),
    ...unitsFor('p10-annual-report'),
    ...unitsFor('p11-neelay-email')
  ];
  if(routeOrderedUnits.length!==runtimeUnits.length||new Set(routeOrderedUnits.map(unit=>unit.id)).size!==runtimeUnits.length)throw new Error('Boss-route reorder lost or duplicated a reviewed source unit');
  const routeStep=({id,action,task,page,sourceId,targetSelector,sourcePage,heading,excerpt,translation,routeFrom,routeTo})=>({
    id,action,task,page,sourceId,targetSelector,targetKind:'node',sourcePage,heading,excerpt,translation,
    kind:`route-${action}`,type:5,typeText:'5 來源指路／返回',decision:'不加入證據庫；按 Boss 指示或來源指路完成查核後返回主線。',
    bankEligible:false,evidenceIds:[],legacyRecordIds:[],legacySafeRecordIds:[],manualRoute:true,routeFrom,routeTo,
    analysis:{
      '這個來源步驟在說甚麼':translation,
      '這個來源步驟有甚麼用':action==='return'?'返回原來閱讀位置，保留來源內的句子次序。':'把來源指示變成可見的下一步，不讓學生自行猜測應到哪裡。',
      '為甚麼採用這個主要分類':'這是 Type 5 來源路線，不是可直接抄入作文的內容點。',
      '證據庫結果':'不加入證據庫；完成路線後才繼續逐句判讀。'
    },editorial:false,matchSegments:[]
  });
  const podcastReviewIds=[
    'p3-cue-12-like-animals','p3-cue-13-communication','p3-cue-14-handle-animals','p3-cue-15-clinical-duties',
    'p3-cue-16-no-release','p3-cue-17-return-shop','p3-cue-18-contact-hospital','p3-cue-19-orphan-programme','p3-cue-20-ten-years'
  ];
  const podcastCueById=new Map(stage3.cues.map(cue=>[cue.id,cue]));
  const podcastReviewSteps=podcastReviewIds.map(cueId=>{
    const cue=podcastCueById.get(cueId);
    if(!cue||!cue.task||cue.classification!=='task-evidence')throw new Error(`Invalid Stage 4 Podcast review cue: ${cueId}`);
    const type={A:1,B:2,C:3}[cue.task];
    return {
      id:`review-${cue.id}`,action:'review',task:cue.task,page:3,sourceId:null,
      targetSelector:`#page-3 textarea[data-note="${cue.field}"]`,targetKind:'node',
      sourcePage:`Data File · 第 3 頁 · Pet Club podcast 筆記 · ${stage3.fields[cue.field]}`,
      heading:`Podcast 筆記重讀 · ${cue.title}`,excerpt:cue.note,quote:cue.note,
      translation:`重讀 Stage 3 已寫入的筆記：「${cue.note}」。${cue.explanation}`,
      kind:'podcast-review',type,typeText:`${type} ${typeLabels[type]}`,
      decision:`收入 Task ${cue.task} 證據庫：${cue.note}`,
      bankEligible:true,evidenceIds:[cue.id],legacyRecordIds:[],legacySafeRecordIds:[],
      manualRoute:true,podcastReview:true,podcastCueId:cue.id,field:cue.field,
      analysis:{
        '這個 Podcast 筆記在說甚麼':cue.explanation,
        '這個 Podcast 筆記有甚麼用':cue.task==='A'?'提供獸醫護士的專業素質或工作技能，供 Task A 資訊頁取材。':'提供負責任飼養、棄養處理或醫院免費服務的證據，供 Task C 回應批評。',
        '為甚麼採用這個主要分類':`這是 Stage 3 已核實並寫入原卷筆記欄的 Task ${cue.task} 內容點；Stage 4 必須逐點重讀後才交給 Stage 5。`,
        '證據庫結果':`收入 Task ${cue.task} 證據庫，並保留穩定來源 ID ${cue.id} 供 Stage 5 精確返回錄音原句。`
      },editorial:false,matchSegments:[]
    };
  });
  const routeSteps=[
    ...podcastReviewSteps,
    routeStep({id:'route-squeers-money-visit',action:'visit',task:'C',page:9,sourceId:'p09-telegraph',targetSelector:'#page-9 .newspaper-sheet',sourcePage:'Data File · 第 9 頁 · Orphan Pet Finds Hope',heading:'查核來源 · 免費 Orphan Programme',excerpt:'前往同頁的 Hong Kong Telegraph 報道，查核醫院並非只為賺錢。',translation:'Squeers 指控醫院只關心金錢；先到 Orphan Programme 報道定位免費服務來源，再返回他的來信。',routeFrom:'p09-squeers-letter-u006',routeTo:'p09-telegraph-u001'}),
    routeStep({id:'route-squeers-money-return',action:'return',task:'C',page:9,sourceId:'p09-squeers-letter',targetSelector:'#page-9 .letter-sheet',sourcePage:'Data File · 第 9 頁 · Letter in the Kowloon Herald',heading:'返回主線 · Squeers 的來信',excerpt:'返回 Squeers 的來信，繼續讀下一項指控。',translation:'已定位免費服務來源；現在回到 Squeers 的原句位置，繼續按來信次序閱讀。',routeFrom:'route-squeers-money-visit',routeTo:'p09-squeers-letter-u007'}),
    routeStep({id:'route-squeers-gar-visit',action:'visit',task:'C',page:7,sourceId:'p07-hk-times',targetSelector:'#page-7 .newspaper-sheet',sourcePage:'Data File · 第 7 頁 · Foreign fish fall foul of the law',heading:'跟明示來源 · Hong Kong Times alligator gar 報道',excerpt:'Just look at the recent Hong Kong Times story about the alligator gars.',translation:'Squeers 明確叫讀者查看 Hong Kong Times 的 alligator gar 報道；下一步定位該報道，再返回原來來信。',routeFrom:'p09-squeers-letter-u011',routeTo:'p07-hk-times-u001'}),
    routeStep({id:'route-squeers-gar-return',action:'return',task:'C',page:9,sourceId:'p09-squeers-letter',targetSelector:'#page-9 .letter-sheet',sourcePage:'Data File · 第 9 頁 · Letter in the Kowloon Herald',heading:'返回主線 · Squeers 的來信',excerpt:'返回來信，繼續讀疾病與公眾安全指控。',translation:'已定位 alligator gar 報道；現在回到 Squeers 的下一句，保持來信原有次序。',routeFrom:'route-squeers-gar-visit',routeTo:'p09-squeers-letter-u012'}),
    routeStep({id:'route-squeers-disease-visit',action:'visit',task:'C',page:11,sourceId:'p11-neelay-email',targetSelector:'#page-11 .email-window',sourcePage:'Data File · 第 11 頁 · Email from Neelay Shah to Kerry Lam',heading:'查核較後來源 · AFCD 疾病風險界線',excerpt:'前往 Neelay Shah 的電郵，查核疾病率低的條件。',translation:'Squeers 提出疾病與公眾安全指控；Neelay 的較後電郵提供有條件的權威資料，先定位來源再返回。',routeFrom:'p09-squeers-letter-u012',routeTo:'p11-neelay-email-u001'}),
    routeStep({id:'route-squeers-disease-return',action:'return',task:'C',page:9,sourceId:'p09-squeers-letter',targetSelector:'#page-9 .letter-sheet',sourcePage:'Data File · 第 9 頁 · Letter in the Kowloon Herald',heading:'返回主線 · 完成 Squeers 的來信',excerpt:'返回來信，讀完結語與署名。',translation:'已定位疾病反駁來源；回到 Squeers 的來信完成餘下來源單位。',routeFrom:'route-squeers-disease-visit',routeTo:'p09-squeers-letter-u013'})
  ];
  const routeStepById=new Map(routeSteps.map(step=>[step.id,step]));
  const sequence=[];
  sequence.push(...podcastReviewSteps.filter(step=>step.task==='A').map(step=>step.id));
  for(const unit of routeOrderedUnits){
    sequence.push(unit.id);
    if(unit.id==='p09-squeers-letter-u006')sequence.push('route-squeers-money-visit','route-squeers-money-return');
    if(unit.id==='p09-squeers-letter-u011')sequence.push('route-squeers-gar-visit','route-squeers-gar-return');
    if(unit.id==='p09-squeers-letter-u012')sequence.push('route-squeers-disease-visit','route-squeers-disease-return');
    if(unit.id==='p09-squeers-letter-u015')sequence.push(...podcastReviewSteps.filter(step=>step.task==='C').map(step=>step.id));
  }
  const sequenceItems=sequence.map(id=>routeStepById.get(id)||routeOrderedUnits.find(unit=>unit.id===id));
  if(sequenceItems.some(item=>!item))throw new Error('Boss-route sequence contains an unknown step');
  const learnerEvidence=evidence.filter(record=>!excludedBoilerplateEvidenceIds.has(record.id));
  const learnerRecordMappings=Object.fromEntries(Object.entries(recordMappings).filter(([id])=>!excludedBoilerplateEvidenceIds.has(id)).map(([id,indices])=>[id,indices.map(index=>unitIdByIndex[index])]));
  const runtime={version:'2014-b2-super-curation-stage4-v5-podcast-review-v8.2',architecture:'boss-directed-source-unit-atomic-v8.2-163-plus-9-podcast-reviews-plus-6-routes',manualRequirements:['V8-SRC-01','V8-SRC-02','V8-SRC-03'],sourcePath:previous.sourcePath,sourceHash:previous.sourceHash,inventory:previous.inventory,journey:Object.freeze({sourceOrder:['p03-pet-club-notes','p05-course-ad','p06-student-podcast','p07-virtual-jungle','p04-online-today','p05-gamer','p08-elderly-news','p09-squeers-letter','p03-pet-club-notes','p09-telegraph','p07-hk-times','p10-annual-report','p11-neelay-email'],bossStarts:{A:'review-p3-cue-12-like-animals',B:'p07-virtual-jungle-u001',C:'p09-squeers-letter-u001'}}),counts:{sources:previous.inventory.length+1,units:routeOrderedUnits.length,routeSteps:routeSteps.length,podcastReviewSteps:podcastReviewSteps.length,totalSteps:sequence.length,evidenceRecords:learnerEvidence.length,auditEvidenceRecords:evidence.length,mappedEvidenceRecords:learnerEvidence.length,excludedBoilerplateEvidenceRecords:excludedBoilerplateEvidenceIds.size,types:Object.fromEntries([1,2,3,4,5,6].map(type=>[type,routeOrderedUnits.filter(unit=>unit.type===type).length+podcastReviewSteps.filter(step=>step.type===type).length])),tasks:Object.fromEntries('ABC'.split('').map(task=>[task,routeOrderedUnits.filter(unit=>unit.task===task).length+podcastReviewSteps.filter(step=>step.task===task).length])),bankEligibleEvidence:evidence.filter(record=>record.bankEligible).length+podcastReviewSteps.length},records:routeOrderedUnits,routeSteps,sequence,podcastReviews:podcastReviewSteps,evidence:learnerEvidence,recordMappings:learnerRecordMappings,excludedBoilerplateEvidenceIds:[...excludedBoilerplateEvidenceIds],legacyPositionMap,evidenceUnitMap:evidenceToUnit};
  fs.writeFileSync(runtimePath, `(() => {\n  'use strict';\n  window.EDMUND_2014_B2_CURATION_STAGE4 = Object.freeze(${JSON.stringify(runtime,null,2)});\n})();\n`);
  const rows=sequenceItems.map((unit,index)=>`| ${index+1} | \`${unit.id}\` | ${unit.page} | ${unit.kind} | ${unit.type} | ${unit.task||'—'} | ${(unit.evidenceIds||[]).length} | ${String(unit.quote||unit.excerpt).replace(/\|/g,'\\|')} |`);
  const sourceRows=previous.inventory.map(source=>{const owned=runtimeUnits.filter(unit=>unit.sourceId===source.id);return `| ${source.order} | ${source.page} | \`${source.id}\` | ${source.title.replace(/\|/g,'\\|')} | ${owned.length} |`;});
  const doc=`# 2014 B2 Stage 4 reviewed atomic source inventory\n\nAuthority: Golden Manual V8.2, requirements V8-SRC-01, V8-SRC-02 and V8-SRC-03, plus the direct 1–2 December 2026 learner-scope corrections. Source boundaries were extracted independently from the reconstructed original Data File. The learner journey follows Kerry's three explicit Boss Letter starting directions while preserving the printed/grammatical order inside every selected source. Historical Fact Line cards remain a separate evidence layer; they do not define learner-step boundaries.\n\n## Release contract\n\n- Learner-relevant native source units: **${runtimeUnits.length}**.\n- Explicit Podcast review and Boss/source visit-and-return steps: **${routeSteps.length}**.\n- Individual writing-relevant Podcast review steps: **${podcastReviewSteps.length}**.\n- Total Stage 4 learner steps: **${sequence.length}**.\n- Historical Fact Line evidence records retained for audit: **${evidence.length}**.\n- Historical publication-boilerplate records deliberately excluded from the learner path: **${excludedBoilerplateEvidenceIds.size}**.\n- Task A starts by reviewing four completed Pet Club Podcast evidence points; Task B starts with *Inside the Virtual Jungle*; Task C starts with Squeers's letter and then reviews five relevant Podcast points before its supporting rebuttal sources.\n- Every learner-relevant source sentence, standalone headline, subheading, source field and attribution has exactly one learner step.\n- Exam-production boilerplate is not a learner step: the last-page notice, acknowledgement notice, paper code, printed page number and provider watermark remain only in the faithful original facsimile.\n- Every native learner unit and Podcast review has one exact point, one primary type, a unit-specific explanation and an explicit bank outcome.\n- Existing learner-relevant Fact Line IDs and Podcast cue IDs remain stable for Stage 5 evidence and save migration.\n\n## Boss-directed source journey\n\n1. Task A: four individual Pet Club note points → course advertisement → student veterinary-nurse podcast.\n2. Task B: *Inside the Virtual Jungle* → Online Today chart → *The Gamer* → *Elderly News*.\n3. Task C: Squeers letter → five individual Pet Club advice/service points → Orphan Programme report → Hong Kong Times alligator-gar report → annual report → Neelay Shah email.\n4. The money, alligator-gar and disease pointers each have a visible visit step followed by a visible return step.\n\n## Source register\n\n| Printed order | Page | Source ID | Source | Units |\n|---:|---:|---|---|---:|\n${sourceRows.join('\n')}\n\n## Complete learner sequence\n\n| # | Stable unit ID | Page | Kind | Primary type | Task | Bank facts | Exact source wording |\n|---:|---|---:|---|---:|---|---:|---|\n${rows.join('\n')}\n`;
  fs.writeFileSync(inventoryPath,doc);
  console.log(JSON.stringify({runtimePath,inventoryPath,units:runtimeUnits.length,routes:routeSteps.length,totalSteps:sequence.length,evidence:evidence.length,counts:runtime.counts},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
