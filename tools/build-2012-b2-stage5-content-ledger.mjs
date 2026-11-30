#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root=process.cwd();
const sourcePath=process.argv[2]||'/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2012_B2_Fact_Line_Deep_Analysis.md';
const outputPath=process.argv[3]||path.join(root,'docs/paper3/2012_B2_PART5_CONTENT_LEDGER.json');
const text=fs.readFileSync(sourcePath,'utf8').replace(/\r\n/g,'\n');
const coverageIndex=text.indexOf('\n# Coverage appendix');
const analysis=coverageIndex>=0?text.slice(0,coverageIndex):text;
const lines=analysis.split('\n');
const slug=value=>value.normalize('NFKD').replace(/[“”‘’]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,68)||'visual-unit';
const pick=(block,label)=>block.match(new RegExp(`\\*\\*${label}：\\*\\*\\s*([^\\n]+)`))?.[1]?.trim()||null;
const units=[];
let sourceHeading='Preamble';
let unitSourceHeading='Preamble';
let start=-1;
let title='';

function emit(end){
  if(start<0)return;
  const block=lines.slice(start,end).join('\n').trimEnd();
  const type=pick(block,'類型');
  const typeNumber=Number(type?.match(/^([1-6])/)?.[1]||0)||null;
  const taskAssociation=typeNumber===1?'A':typeNumber===2?'B':typeNumber===3?'C':null;
  const pageMatch=unitSourceHeading.match(/(?:page|pages)\s+(\d+)/i);
  const sourceKind=unitSourceHeading.startsWith('Question-Answer')?'question-answer-book':unitSourceHeading.startsWith('Part B recording')?'podcast-transcript':'data-file';
  const index=units.length+1;
  units.push({
    id:`2012-analysis-${String(index).padStart(3,'0')}-${slug(title)}`,
    order:index,sourceHeading:unitSourceHeading,sourceKind,printedPage:pageMatch?Number(pageMatch[1]):null,
    title,excerpt:pick(block,'Excerpt')||pick(block,'Visual observation'),
    chinese:pick(block,'中文翻譯')||pick(block,'中文說明'),type,typeNumber,
    answerDecision:pick(block,'作答決定'),taskAssociation,
    stage5Disposition:taskAssociation?'candidate-content-reviewed':'instruction-semantic-or-rejected-reviewed',
    rawBlock:block
  });
}

for(let i=0;i<lines.length;i++){
  const line=lines[i];
  if(/^# (?!#)/.test(line)){emit(i);start=-1;title='';sourceHeading=line.slice(2).trim();continue;}
  if(line.startsWith('### ')){
    emit(i);
    start=i;
    title=line.slice(4).trim();
    unitSourceHeading=sourceHeading;
  }
}
emit(lines.length);

const typeCounts={};
for(const unit of units)typeCounts[String(unit.typeNumber||'untyped')]=(typeCounts[String(unit.typeNumber||'untyped')]||0)+1;
const ledger={
  schema:'2012-b2-stage5-content-ledger-v1',generatedAt:new Date().toISOString(),
  source:{path:sourcePath,sha256:crypto.createHash('sha256').update(text).digest('hex'),status:'UNCERTIFIED source analysis; canonical models are separately authorised'},
  preservation:{unitCount:units.length,typeCounts,rawBlocksPreserved:true,scope:'Every ### fact-line/visual/transcript unit before the Coverage appendix; source wording and all analysis bullets are retained verbatim in rawBlock.'},
  taskContracts:lines.slice(lines.indexOf('## Task contracts'),lines.indexOf('---')).join('\n'),
  units
};
if(units.length!==239)throw new Error(`Expected 239 analysis units, found ${units.length}. No ledger was written.`);
fs.mkdirSync(path.dirname(outputPath),{recursive:true});
fs.writeFileSync(outputPath,`${JSON.stringify(ledger,null,2)}\n`);
console.log(JSON.stringify({outputPath,unitCount:units.length,typeCounts,sha256:ledger.source.sha256},null,2));
