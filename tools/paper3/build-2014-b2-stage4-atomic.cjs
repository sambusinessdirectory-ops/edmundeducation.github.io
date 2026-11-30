#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {chromium} = require('/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');

const root = path.resolve(__dirname, '../..');
const runtimePath = path.join(root, 'paper3/2014-b2/super-curation-stage4-data.js');
const indexPath = path.join(root, 'paper3/2014-b2/index.html');
const inventoryPath = path.join(root, 'docs/paper3/2014-b2-stage4-source-inventory.md');

const source = fs.readFileSync(runtimePath, 'utf8');
const sandbox = {window:{}};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const previous = sandbox.window.EDMUND_2014_B2_CURATION_STAGE4;
const evidence = previous.evidence || previous.records;
const evidenceById = new Map(evidence.map(item => [item.id, item]));
const inventoryById = new Map(previous.inventory.map(item => [item.id, item]));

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
  attribution:'說話者資料', metadata:'來源資料', 'interface-label':'卷末標示', 'publication-note':'出版聲明',
  'publication-code':'試卷編號', 'page-number':'頁碼', 'provider-watermark':'提供者標記'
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
        if(sourceId==='p11-neelay-email'){
          const endNote=document.querySelector('#page-11 .end-note');
          output.push({sourceId,page:pageNumber,kind:'interface-label',quote:clean(endNote.textContent),targetSelector:cssPath(endNote),targetKind:'text'});
          output.push({sourceId,page:pageNumber,kind:'publication-note',quote:'Sources of materials used in this paper will be acknowledged in the Examination Report and Question Papers published by the Hong Kong Examinations and Assessment Authority at a later stage.',targetSelector:'#page-11 .reference-scan',targetKind:'scan-only'});
          output.push({sourceId,page:pageNumber,kind:'publication-code',quote:'2014-DSE-ENG LANG 3-B2-DF-11',targetSelector:'#page-11 .reference-scan',targetKind:'scan-only'});
          output.push({sourceId,page:pageNumber,kind:'page-number',quote:'11',targetSelector:'#page-11 .reference-scan',targetKind:'scan-only'});
          output.push({sourceId,page:pageNumber,kind:'provider-watermark',quote:'Provided by dse.life',targetSelector:'#page-11 .reference-scan',targetKind:'scan-only'});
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
  if(units.length!==168)throw new Error(`Expected 168 reviewed source units; got ${units.length}`);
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
  assign('p11-neelay-email-010',[find('p11-neelay-email','THIS IS THE LAST PAGE','interface-label')]);
  assign('p11-neelay-email-011',[find('p11-neelay-email','Sources of materials','publication-note')]);
  assign('p11-neelay-email-012',[find('p11-neelay-email','2014-DSE','publication-code'),find('p11-neelay-email','11','page-number'),find('p11-neelay-email','Provided by','provider-watermark')]);
  assign('p11-neelay-email-014',[find('p11-neelay-email','Email from Neelay','source-heading')]);
  assign('p11-neelay-email-015',[find('p11-neelay-email','Kowloon Exotic Pets Hospital for volunteering'),find('p11-neelay-email','Agriculture, Fisheries and Conservation Department','metadata')]);
  const missing=evidence.filter(record=>!recordMappings[record.id]?.length);
  if(missing.length)throw new Error(`Unmapped historical records: ${missing.map(item=>item.id).join(', ')}`);

  const specialTarget={
    'p04-online-today-002':find('p04-online-today','Over 65','field'),
    'p05-gamer-005':find('p05-gamer','I’ve got two horses'),
    'p06-student-podcast-006':find('p06-student-podcast','What is a veterinary nurse?'),
    'p06-student-podcast-014':find('p06-student-podcast','I’ve not done that.'),
    'p06-student-podcast-022':find('p06-student-podcast','Make sure you go to bed'),
    'p07-hk-times-002':find('p07-hk-times','Have you been for a walk'),
    'p09-squeers-letter-001':find('p09-squeers-letter','March 23'),
    'p09-squeers-letter-014':find('p09-squeers-letter','Yours faithfully'),
    'p11-neelay-email-012':find('p11-neelay-email','2014-DSE','publication-code')
  };
  const analysisTarget={}, evidenceUnitMap={};
  for(const record of evidence){
    const mapped=recordMappings[record.id];
    const best=specialTarget[record.id]??mapped.map(index=>({index,score:Math.max(overlap(record.excerpt,units[index].quote),...(record.matchSegments||[]).map(text=>overlap(text,units[index].quote)))})).sort((a,b)=>b.score-a.score)[0].index;
    analysisTarget[record.id]=best;
    if(record.bankEligible)evidenceUnitMap[record.id]=best;
  }
  const linkedByUnit=units.map(()=>[]), analysisByUnit=units.map(()=>[]), bankByUnit=units.map(()=>[]);
  for(const record of evidence){for(const index of recordMappings[record.id])linkedByUnit[index].push(record.id);analysisByUnit[analysisTarget[record.id]].push(record);if(record.bankEligible)bankByUnit[evidenceUnitMap[record.id]].push(record);}
  const inferType=(unit,records)=>{
    const types=records.map(record=>record.type);
    for(const type of [1,2,3,5,4,6])if(types.includes(type))return type;
    if(['source-heading','subheading'].includes(unit.kind)||unit.quote.endsWith('?'))return 5;
    if(['metadata','attribution','caption','field'].includes(unit.kind))return 4;
    if(['interface-label','publication-note','publication-code','page-number','provider-watermark'].includes(unit.kind))return 6;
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
  const legacyPositionMap=Object.fromEntries(evidence.map(record=>[record.id,unitIdByIndex[recordMappings[record.id][0]]]));
  const evidenceToUnit=Object.fromEntries(Object.entries(evidenceUnitMap).map(([id,index])=>[id,unitIdByIndex[index]]));
  const runtime={version:'2014-b2-super-curation-stage4-v2-atomic-v8.2',architecture:'source-unit-atomic-v8.2-168',manualRequirements:['V8-SRC-01','V8-SRC-02','V8-SRC-03'],sourcePath:previous.sourcePath,sourceHash:previous.sourceHash,inventory:previous.inventory,counts:{sources:previous.inventory.length,units:runtimeUnits.length,evidenceRecords:evidence.length,types:Object.fromEntries([1,2,3,4,5,6].map(type=>[type,runtimeUnits.filter(unit=>unit.type===type).length])),tasks:Object.fromEntries('ABC'.split('').map(task=>[task,runtimeUnits.filter(unit=>unit.task===task).length])),bankEligibleEvidence:evidence.filter(record=>record.bankEligible).length},records:runtimeUnits,evidence,recordMappings:Object.fromEntries(Object.entries(recordMappings).map(([id,indices])=>[id,indices.map(index=>unitIdByIndex[index])])),legacyPositionMap,evidenceUnitMap:evidenceToUnit};
  fs.writeFileSync(runtimePath, `(() => {\n  'use strict';\n  window.EDMUND_2014_B2_CURATION_STAGE4 = Object.freeze(${JSON.stringify(runtime,null,2)});\n})();\n`);
  const rows=runtimeUnits.map((unit,index)=>`| ${index+1} | \`${unit.id}\` | ${unit.page} | ${unit.kind} | ${unit.type} | ${unit.task||'—'} | ${unit.evidenceIds.length} | ${String(unit.quote).replace(/\|/g,'\\|')} |`);
  const sourceRows=previous.inventory.map(source=>{const owned=runtimeUnits.filter(unit=>unit.sourceId===source.id);return `| ${source.order} | ${source.page} | \`${source.id}\` | ${source.title.replace(/\|/g,'\\|')} | ${owned.length} |`;});
  const doc=`# 2014 B2 Stage 4 reviewed atomic source inventory\n\nAuthority: Golden Manual V8.2, requirements V8-SRC-01, V8-SRC-02 and V8-SRC-03. The inventory was extracted independently from the reconstructed original Data File in printed reading order. Historical Fact Line cards remain a separate evidence layer; they do not define learner-step boundaries.\n\n## Release contract\n\n- Reviewed source units: **${runtimeUnits.length}**.\n- Historical Fact Line evidence records retained: **${evidence.length}**.\n- Every source sentence, standalone headline, subheading, source field, attribution and retained publication label has exactly one learner step.\n- Every learner step has one exact quote, one primary type, a unit-specific explanation and an explicit bank outcome.\n- Existing Fact Line IDs resolve to the containing source unit for Stage 5 evidence and save migration.\n\n## Source register\n\n| Order | Page | Source ID | Source | Units |\n|---:|---:|---|---|---:|\n${sourceRows.join('\n')}\n\n## Complete reviewed sequence\n\n| # | Stable unit ID | Page | Kind | Primary type | Task | Bank facts | Exact source wording |\n|---:|---|---:|---|---:|---|---:|---|\n${rows.join('\n')}\n`;
  fs.writeFileSync(inventoryPath,doc);
  console.log(JSON.stringify({runtimePath,inventoryPath,units:runtimeUnits.length,evidence:evidence.length,counts:runtime.counts},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
