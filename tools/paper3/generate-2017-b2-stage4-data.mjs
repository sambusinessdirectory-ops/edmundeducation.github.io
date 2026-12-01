#!/usr/bin/env node

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const analysisPath = path.join(root, 'docs/paper3/sources/2017_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis.md');
const outputPath = path.join(root, 'paper3/2017-b2/super-curation-stage4-data.js');
const markdown = fs.readFileSync(analysisPath, 'utf8');
const sha256 = crypto.createHash('sha256').update(markdown).digest('hex');

const normalize = value => String(value || '').normalize('NFKC').toLocaleLowerCase()
  .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—−]/g, '-')
  .replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
const slug = value => normalize(value).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 58) || 'visual-unit';
const stripMarkdown = value => String(value || '').replace(/\*+/g, '').replace(/^in the section\s+/i, '').trim();
const field = (body, labels) => {
  for (const label of labels) {
    const line = body.find(item => item.startsWith(`**${label}：**`));
    if (line) return line.slice(`**${label}：**`.length).trim();
  }
  return '';
};

const sourceInventory = [
  {id:'df-cover',page:1,printedPage:1,dom:'#page-1 .exam-cover',title:'2017 DSE Paper 3 Part B2 Data File cover',type:'exam cover and instructions',writer:'Hong Kong Examinations and Assessment Authority',audience:'Part B2 candidates',date:'2017 examination',order:1,provisionalTasks:[],revisedTasks:[],chronology:'administrative front matter',obsolete:false},
  {id:'df-situation',page:2,printedPage:2,dom:'#page-2 .situation-box',title:'Part B Situation',type:'situation and source instructions',writer:'exam authority',audience:'candidate as Gehry Zhang',date:'2017 examination',order:2,provisionalTasks:['A','B','C'],revisedTasks:['A','B','C'],chronology:'read before all sources',obsolete:false},
  {id:'df-contents',page:2,printedPage:2,dom:'#page-2 .contents-box',title:'Data File contents',type:'contents list',writer:'exam authority',audience:'candidate',date:'2017 examination',order:3,provisionalTasks:[],revisedTasks:[],chronology:'routes to pages 3-11',obsolete:false},
  {id:'df-listening-sheet',page:3,printedPage:3,dom:'#page-3 .conference-notes',title:'Business Matters listening note-taking sheet',type:'note-taking sheet',writer:'exam authority',audience:'candidate',date:'2017 examination',order:4,provisionalTasks:['A','B'],revisedTasks:['A','B'],chronology:'completed during Stage 3 before close reading',obsolete:false},
  {id:'df-norman-instructions',page:4,printedPage:4,dom:'#page-4 .email-window',title:'Email from Norman Kwok to Gehry Zhang, 8 April',type:'work instruction email',writer:'Norman Kwok',audience:'Gehry Zhang',date:'8 April 2017, 9:05 AM',order:5,provisionalTasks:['A','B','C'],revisedTasks:['A','B','C'],chronology:'latest task instruction after the 7 April meeting',obsolete:false},
  {id:'df-flora-extract',page:4,printedPage:4,dom:'#page-4 .nature-book',title:'Extract from Flora and Fauna of South China',type:'reference-book extract',writer:'J. R. Hartley',audience:'general reader',date:'undated extract; reports 2017 plans',order:6,stage4Order:10,routePhase:'B',entryAuthority:'Boss Letter orchids/butterflies route; Stage 2 Task B',provisionalTasks:['B'],revisedTasks:['B'],chronology:'50% protected-area statement predates the recording commitment of 70%',obsolete:true},
  {id:'df-concept-email',page:5,printedPage:5,dom:'#page-5 .email-window',title:'Email from Norman Kwok to Activities and Engineering Teams, 2 March',type:'instruction email',writer:'Norman Kwok',audience:'Mari Nakamura, Ripple Wu and Alison Lo; copied to Gehry Zhang',date:'2 March 2017, 11:35 AM',order:7,stage4Order:1,routePhase:'A',entryAuthority:'Stage 2 Task A; chronological start of the staff-comments chain',provisionalTasks:['A'],revisedTasks:['A'],chronology:'requests comments before the 31 March deadline',obsolete:false},
  {id:'df-concept-plan',page:5,printedPage:5,dom:'#page-5 .mall-concept',title:'Golden Flower Adventure Mall Initial Concept Plan',type:'labelled concept illustration',writer:'Manu Architects',audience:'DPP teams',date:'presented 2 March 2017',order:8,stage4Order:2,routePhase:'A',entryAuthority:'Boss Letter Task A subject; Stage 2 Task A',provisionalTasks:['A'],revisedTasks:['A'],chronology:'initial baseline; later staff evidence changes features',obsolete:true},
  {id:'df-mariana-profile',page:5,printedPage:5,dom:'#page-5 .plinypedia',title:'PlinyPedia entry for Mariana Tse',type:'online profile',writer:'PlinyPedia contributors',audience:'general public',date:'current to 2017',order:9,stage4Order:12,routePhase:'C',entryAuthority:'Boss Letter PlinyPedia route; Stage 2 Task C',provisionalTasks:['C'],revisedTasks:['C'],chronology:'read after the 7 April invitation decision so interests can be matched to confirmed duties',obsolete:false},
  {id:'df-mari-email',page:6,printedPage:6,dom:'#page-6 .email-window',title:'Email from Mari Nakamura to Gehry Zhang, 28 March',type:'staff recommendation email',writer:'Mari Nakamura',audience:'Gehry Zhang',date:'28 March 2017, 4:37 PM',order:10,stage4Order:3,routePhase:'A',entryAuthority:'Boss Letter staff-comments route; Stage 2 Task A',provisionalTasks:['A'],revisedTasks:['A'],chronology:'first dated staff response',obsolete:false},
  {id:'df-ripple-email',page:7,printedPage:7,dom:'#page-7 .email-window',title:'Email from Ripple Wu to Gehry Zhang, 29 March',type:'staff recommendation email',writer:'Ripple Wu',audience:'Gehry Zhang',date:'29 March 2017, 3:18 PM',order:11,stage4Order:4,routePhase:'A',entryAuthority:'Boss Letter staff-comments route; Stage 2 Task A',provisionalTasks:['A'],revisedTasks:['A'],chronology:'follows Mari and adds development ideas',obsolete:false},
  {id:'df-norman-query',page:8,printedPage:8,dom:'#page-8 .nested-mail:nth-of-type(2)',title:'Norman Kwok to Alison Lo, 5 April 1:14 PM',type:'earlier query email',writer:'Norman Kwok',audience:'Alison Lo',date:'5 April 2017, 1:14 PM',order:12,stage4Order:5,routePhase:'A',entryAuthority:'Stage 2 Task A; earliest message in the engineering thread',provisionalTasks:['A'],revisedTasks:['A'],chronology:'earlier question; superseded by Alison reply',obsolete:true},
  {id:'df-alison-reply',page:8,printedPage:8,dom:'#page-8 .nested-mail:nth-of-type(1)',title:'Alison Lo to Norman Kwok, 5 April 1:56 PM',type:'engineering reply email',writer:'Alison Lo',audience:'Norman Kwok',date:'5 April 2017, 1:56 PM',order:13,stage4Order:6,routePhase:'A',entryAuthority:'Stage 2 Task A; direct reply to Norman',provisionalTasks:['A'],revisedTasks:['A'],chronology:'later reply that resolves the earlier question and updates waterfall height',obsolete:false},
  {id:'df-forwarding-email',page:8,printedPage:8,dom:'#page-8 .email-content',title:'Email from Norman Kwok to Gehry Zhang, 6 April',type:'forwarding email',writer:'Norman Kwok',audience:'Gehry Zhang',date:'6 April 2017, 11:12 AM',order:14,stage4Order:7,routePhase:'A',entryAuthority:'Stage 2 Task A; forwarding wrapper after the nested exchange',provisionalTasks:['A'],revisedTasks:['A'],chronology:'forwards the 5 April engineering exchange after the radio challenge',obsolete:false},
  {id:'df-skype-chat',page:9,printedPage:9,dom:'#page-9 .peak-chat',title:'Skype chat between Ripple Wu and Gehry Zhang, 6 April',type:'instant-message conversation',writer:'Ripple Wu and Gehry Zhang',audience:'each other',date:'6 April 2017, 10:07-11:03 PM',order:15,stage4Order:8,routePhase:'A',entryAuthority:'Boss Letter staff-comments route; Stage 2 Task A',provisionalTasks:['A'],revisedTasks:['A'],chronology:'later than staff emails; confirms additional recommendations',obsolete:false},
  {id:'df-real-estate-article',page:10,printedPage:10,dom:'#page-10 .peak-news',title:'Article from Hong Kong Real Estate Monthly',type:'magazine article with award table and chart',writer:'Hong Kong Real Estate Monthly',audience:'general public',date:'2017; reports 2016 award and spending since 2000',order:16,stage4Order:9,routePhase:'B',entryAuthority:'Boss Letter recent-achievements route; Stage 2 Task B',provisionalTasks:['B'],revisedTasks:['B','C'],chronology:'enters as Task B; overseas coral support adds Task C only when reached',obsolete:false},
  {id:'df-team-minutes',page:11,printedPage:11,dom:'#page-11 .meeting-sheet',title:'Minutes from Golden Flower Adventure Mall team meeting',type:'meeting minutes, table and decisions',writer:'Gehry Zhang as secretary',audience:'DPP team',date:'7 April 2017, 8:00-8:40 AM',order:17,stage4Order:11,routePhase:'C',entryAuthority:'Boss Letter team-meeting route; Stage 2 Task C',provisionalTasks:['C'],revisedTasks:['C'],chronology:'final decisions precede Norman task email of 8 April',obsolete:false}
];

const h2Sources = new Map([
  ['Situation',['df-situation']],
  ['Listening note-taking sheet',['df-listening-sheet']],
  ['Email from Norman Kwok to Gehry Zhang, 8 April',['df-norman-instructions']],
  ['Extract from *Flora and Fauna of South China*',['df-flora-extract']],
  ["Norman's email to Activities and Engineering Teams, 2 March",['df-concept-email']],
  ['Visual source: Golden Flower Adventure Mall Initial Concept Plan',['df-concept-plan']],
  ['PlinyPedia entry for Mariana Tse',['df-mariana-profile']],
  ["Mari Nakamura's email, 28 March",['df-mari-email']],
  ["Ripple Wu's email, 29 March",['df-ripple-email']],
  ["Alison Lo's engineering email and Norman's forwarding note",['df-forwarding-email','df-alison-reply','df-norman-query']],
  ['Skype chat between Ripple Wu and Gehry Zhang, 6 April',['df-skype-chat']],
  ['*Hong Kong Real Estate Monthly* article',['df-real-estate-article']],
  ['Minutes from Golden Flower Adventure Mall team meeting',['df-team-minutes']],
  ['Norman’s 8 April email and book extract',['df-norman-instructions','df-flora-extract']],
  ['Norman’s 2 March email and Mariana Tse profile',['df-concept-email','df-mariana-profile']],
  ['Mari, Ripple and Alison source-history units',['df-mari-email','df-ripple-email','df-forwarding-email','df-alison-reply','df-norman-query']],
  ['Skype source-history units',['df-skype-chat']],
  ['Article, chart and award-table source units',['df-real-estate-article']],
  ['Meeting-minutes routing and administrative units',['df-team-minutes']]
]);

const lines = markdown.split(/\r?\n/);
const parsed = [];
let h1 = '', h2 = '', current = null;
for (let index = 0; index < lines.length; index += 1) {
  const line = lines[index];
  if (line.startsWith('# ')) { h1 = line.slice(2); continue; }
  if (line.startsWith('## ')) { h2 = line.slice(3); continue; }
  if (line.startsWith('### ')) {
    if (current) parsed.push(current);
    current = {h1,h2,heading:line.slice(4),line:index + 1,body:[]};
  } else if (current) current.body.push(line);
}
if (current) parsed.push(current);

const scopeFor = h1Value => h1Value.startsWith('Question-Answer Book') ? 'qab'
  : h1Value.startsWith('Data File') ? 'data'
    : h1Value.startsWith('Recording') ? 'recording' : null;
const scoped = parsed.filter(record => scopeFor(record.h1));
const duplicateSlugs = new Map();
const records = scoped.map((record, index) => {
  const typeText = field(record.body,['類型']);
  const type = Number(typeText.match(/^([1-6])/)?.[1] || 0);
  const quote = stripMarkdown(field(record.body,['Excerpt','Visual observation']) || record.heading.replace(/^Visual(?:\/table)? element:\s*/i,''));
  const translation = stripMarkdown(field(record.body,['中文翻譯','中文說明']));
  const decision = stripMarkdown(field(record.body,['作答決定']));
  const analysis = record.body.filter(item => /^- \*\*.+：\*\*/.test(item)).map(item => {
    const match = item.match(/^- \*\*(.+?)：\*\*\s*(.*)$/);
    return {label:match?.[1] || '分析',text:match?.[2] || item};
  });
  const key = slug(quote || record.heading);
  const occurrence = (duplicateSlugs.get(key) || 0) + 1;
  duplicateSlugs.set(key,occurrence);
  const id = `2017-fact-${String(index + 1).padStart(3,'0')}-${key}${occurrence > 1 ? `-${occurrence}` : ''}`;
  const scope = scopeFor(record.h1);
  const sourceCandidates = scope === 'data' ? (h2Sources.get(record.h2) || []) : [];
  const taskSet = new Set();
  if (type >= 1 && type <= 3) taskSet.add('ABC'[type - 1]);
  const searchable = `${typeText}\n${decision}\n${analysis.map(item => item.text).join('\n')}`;
  if (/Task\s*(?:8|A)\b/i.test(searchable)) taskSet.add('A');
  if (/Task\s*(?:9|B)\b/i.test(searchable)) taskSet.add('B');
  if (/Task\s*(?:10|C)\b/i.test(searchable)) taskSet.add('C');
  const provisional = /暫定|較早|初步|尚未|未確認|提議|候選|舊|先前|原定|原方案/.test(searchable);
  const updatesLater = /更新|後文|稍後|後來|較新|最新|最後|其後|錄音|會議紀錄|回覆/.test(searchable);
  const replacesEarlier = /取代|改為|改成|不再|取消|刪除|淘汰|更正|否定|拒絕|被更新|由.+至|從.+降/.test(searchable);
  const addToBank = type >= 1 && type <= 3 && /^(?:獨立寫入|合併寫入|只保留結論)$/.test(decision);
  const requiresParaphrase = /改寫|轉述|不可照抄|不要照抄|概括|摘要|壓縮|改成正式/.test(searchable);
  return {
    id,ordinal:index + 1,scope,sourceCandidates,line:record.line,section:record.h2,
    heading:stripMarkdown(record.heading),quote,normalizedPhrase:normalize(quote),translation,
    type,typeLabel:typeText,decision,tasks:[...taskSet],analysis,
    provisional,updatesLater,replacesEarlier,addToBank,distraction:type === 6,requiresParaphrase,
    support:type >= 1 && type <= 3 ? 'content' : type === 4 ? 'semantic-tone-purpose' : type === 5 ? 'instruction-update-decision' : 'noise-distraction',
    originStage4StepId:null,domTarget:null,readerPage:null,printedPage:null,routeTo:null,returnTo:null
  };
});

if (records.length !== 424) throw new Error(`Expected 424 analysis units, found ${records.length}`);
const dataRecords = records.filter(record => record.scope === 'data');
if (dataRecords.length !== 278) throw new Error(`Expected 278 Data File analysis units, found ${dataRecords.length}`);

const editorialRecords = [
  ['df-cover','ENGLISH LANGUAGE PAPER 3','試卷封面標題只識別卷別；不寫入 Tasks A、B、C。'],
  ['df-cover','PART B2','確認選答部分；這是考試行政標示。'],
  ['df-cover','DATA FILE','確認以下頁面是資料檔，不是答案冊。'],
  ['df-cover','GENERAL INSTRUCTIONS','這是一般指示入口；實際作答資料在後頁。'],
  ['df-cover','Refer to the General Instructions on Page 1 of the Question-Answer Book for Part A.','只作考試流程指路，不成為三項答案內容。'],
  ['df-cover','INSTRUCTIONS FOR PART B2','這是 B2 行政指示入口。'],
  ['df-cover','The Question-Answer Book for Part B2 is inserted into this Data File.','只說明實體試卷編排。'],
  ['df-cover','For Part B, attempt EITHER those tasks in Part B1 (Tasks 5 – 7) OR those in Part B2 (Tasks 8 – 10).','確認只選一個分部作答；不寫入答案。'],
  ['df-cover','You are advised to use a pen for Part B.','作答工具提示，不是內容證據。'],
  ['df-cover','The Data Files will NOT be collected at the end of the examination. Do NOT write your answers in the Data Files.','考試行政及答案位置提示。'],
  ['df-cover','Hand in only ONE Question-Answer Book for Part B, either B1 or B2, and tie it with the Question-Answer Book for Part A.','交卷程序，不寫入答案。'],
  ['df-contents','Contents','以下清單建立實際資料閱讀路線。'],
  ['df-contents','Listening note-taking sheet for the radio panel show Business Matters','路線到第 3 頁；Stage 3 已完成該筆記。'],
  ['df-contents','Email from Norman Kwok to Gehry Zhang, 8 April','路線到第 4 頁正式工作指示。'],
  ['df-contents','Extract from Flora and Fauna of South China by J.R. Hartley','路線到第 4 頁物種背景。'],
  ['df-contents','Email from Norman Kwok to Activities and Engineering Teams, 2 March','路線到第 5 頁概念圖意見徵集。'],
  ['df-contents','PlinyPedia entry for Mariana Tse','路線到第 5 頁主禮嘉賓資料。'],
  ['df-contents','Email from Mari Nakamura to Gehry Zhang, 28 March','路線到第 6 頁第一封員工意見。'],
  ['df-contents','Email from Ripple Wu to Gehry Zhang, 29 March','路線到第 7 頁後續員工意見。'],
  ['df-contents','Email from Norman Kwok to Gehry Zhang, 6 April','路線到第 8 頁轉寄工程電郵。'],
  ['df-contents','Skype chat between Ripple Wu and Gehry Zhang, 6 April','路線到第 9 頁較晚的設計建議。'],
  ['df-contents','Article from Hong Kong Real Estate Monthly','路線到第 10 頁成就、捐款、獎項及圖表。'],
  ['df-contents','Minutes from Golden Flower Adventure Mall team meeting','路線到第 11 頁最後開幕禮決定。']
].map(([sourceId,quote,explanation],index) => ({
  id:`2017-editorial-${String(index + 1).padStart(3,'0')}-${slug(quote)}`,scope:'data',sourceCandidates:[sourceId],line:null,
  section:'Independent source inventory repair',heading:quote,quote,normalizedPhrase:normalize(quote),translation:'',type:sourceId === 'df-contents' ? 5 : 6,
  typeLabel:sourceId === 'df-contents' ? '5 提示／閱讀路線' : '6 考試行政／不寫入答案',decision:sourceId === 'df-contents' ? '只作指路' : '不寫入答案',tasks:[],
  analysis:[{label:'這個原卷單位有甚麼用',text:explanation},{label:'證據庫結果',text:'不加入 Tasks A、B、C 證據庫。'}],
  provisional:false,updatesLater:false,replacesEarlier:false,addToBank:false,distraction:sourceId !== 'df-contents',requiresParaphrase:false,
  support:sourceId === 'df-contents' ? 'instruction-update-decision' : 'noise-distraction',originStage4StepId:null,domTarget:null,readerPage:null,printedPage:null,routeTo:null,returnTo:null,editorial:true
}));

const routes = [
  {id:'2017-route-instructions-to-staff-comments',origin:'df-norman-instructions',trigger:/staff to send their comments|received these already/i,destination:'df-mari-email',reason:'Norman 指定員工意見為 Task A 的來源；先定位第一封員工回覆，再回到工作電郵。'},
  {id:'2017-route-instructions-to-plinypedia',origin:'df-norman-instructions',trigger:/PlinyPedia entry/i,destination:'df-mariana-profile',reason:'Norman 明確要求查看 Mariana 的興趣和信念；定位後返回原句。'},
  {id:'2017-route-alison-to-ripple-claim',origin:'df-alison-reply',trigger:/reducing the waterfall from 45 to 30 metres/i,destination:'df-ripple-email',reason:'Alison 的較新工程修正回應 Ripple 較早引用的英國先例；回看已讀的舊說法後返回 45→30 米的確定資料。'},
  {id:'2017-route-forwarded-email-to-listening',origin:'df-norman-query',trigger:/Business Matters/i,destination:'df-listening-sheet',reason:'轉寄電郵提到錄音質疑；回到已完成的 Stage 3 商場筆記核對雲霧和停電，再返回電郵。'},
  {id:'2017-route-profile-to-minutes-decision',origin:'df-mariana-profile',trigger:/PlinyPedia entry for Mariana Tse|Mariana Tse/i,destination:'df-team-minutes',reason:'人物資料要配合已讀的正式邀請決定；回看會議確定的 Mariana 選擇和主禮角色，再返回 profile。'},
  {id:'2017-route-minutes-to-coral-donation',origin:'df-team-minutes',trigger:/donation to the charity|charity of Ms Tse/i,destination:'df-real-estate-article',reason:'捐款建議可與 DPP 的大堡礁保育支援互相呼應；核對後返回會議紀錄。'}
].map(route => ({...route,trigger:route.trigger.source}));

const reviews = [
  {id:'2017-review-stage3-task-a-mall',afterSource:'df-skype-chat',phase:'A',field:'3-3',selector:'#notes-heading-2017-mall',title:'Task A 閱讀線完成 · 回看商場聆聽筆記',reason:'八個 Task A 來源已完整讀完；只投影 Stage 3 已聽到並保存的商場筆記，不重播或重寫。'},
  {id:'2017-review-stage3-task-b-island',afterSource:'df-flora-extract',phase:'B',field:'3-4',selector:'#notes-heading-2017-island',title:'Task B 閱讀線完成 · 回看島嶼保育筆記',reason:'Task B 文章及物種書摘已完整讀完；核對 50% 舊資料與錄音 70% 最後承諾及其他保育措施。'}
];

const payload = {
  version:'2017-b2-stage4-v2',
  analysisSource:{path:'docs/paper3/sources/2017_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis.md',sha256,declaredUnits:424,parsedUnits:records.length,dataFileUnits:dataRecords.length,qabUnits:records.filter(record=>record.scope==='qab').length,recordingUnits:records.filter(record=>record.scope==='recording').length},
  evidenceTypes:{1:'Task A usable content',2:'Task B usable content',3:'Task C usable content',4:'Semantic relevance, tone, purpose or relationship',5:'Instruction, update, correction or decision-changing clue',6:'Noise, distraction, rejected suggestion or unusable material'},
  sources:sourceInventory,
  analysisRecords:records,
  dataRecords,
  editorialRecords,
  routes,
  reviews
};

const source = `(() => {\n  'use strict';\n  window.EDMUND_2017_B2_SUPER_CURATION_PART4 = ${JSON.stringify(payload,null,2)};\n})();\n`;
fs.writeFileSync(outputPath,source);
console.log(JSON.stringify({output:path.relative(root,outputPath),sha256,analysisUnits:records.length,dataUnits:dataRecords.length,editorialUnits:editorialRecords.length,sources:sourceInventory.length},null,2));
