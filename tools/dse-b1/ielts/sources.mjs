import {readFileSync} from 'node:fs';
const read=path=>JSON.parse(readFileSync(path,'utf8'));
export const catalogue=read('reading-comprehension-catalogue.json').articles;
export function sources(r){
 const id=r.analysisId;
 const paper='reading-comprehension-data/'+r.id+'.json';
 const solution=(id.startsWith('analysis-')?'reading-comprehension-data/':id.startsWith('p')?'ielts-reading-analysis-data/':'reading-comprehension-data/analysis-')+id+'.json';
 return {article:read(paper),analysis:read(solution),paper,solution};
}
