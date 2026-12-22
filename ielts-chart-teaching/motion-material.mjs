// Authoring checkout. The Pages build replaces this entry point only after
// all current sources have verified, immutable Cloudflare copies.
export const groups=[['bar',8],['line',9],['pie',6],['process',9],['map',10],['table',11],['mixed',7]];
export const sources={};
let serial=0;
for(const [type,count] of groups){
 for(let i=1;i<=count;i++){
  const id='T1-'+String(++serial).padStart(3,'0');
  sources[id]=type==='pie'?(i===5?['motion-story.mjs','pie-five-text.mjs']:['pie-'+i+'.mjs','pie-'+i+'-text.mjs']):[type+'-'+i+'.mjs'];
 }
}
export async function loadMaterial(id) {
 if(!Object.hasOwn(sources,id))throw Error('Unknown lesson');
 const [file,text]=sources[id];
 const data=await import('./'+file);
 if(id==='T1-022'){
  const {steps,chapters}=data;
  return {steps,chapters,...await import('./'+text)};
 }
 return text?data.specification:{...data};
}
