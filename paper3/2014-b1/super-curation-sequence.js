// Pure derivation. Browser and documentation use the same stable IDs, while
// tests independently check them against the original worksheet and teacher ZIP.
window.buildB1ReadingPlan = function buildB1ReadingPlan({facts,models,routes,podcast}) {
  const data=[], writing=[], all=new Map(), positions=new Map();
  const factMap=new Map(facts.map(f=>[f.id,f]));
  const cueMap=new Map(podcast.cues.map(c=>[c.id,c]));
  const need=(ok,msg)=>{if (!ok) throw Error('2014 B1 · '+msg);};
  const step=(list,record)=>{
    need(!all.has(record.id),record.id);
    record.stage=list===data?'data':'writing';
    record.index=list.length;
    all.set(record.id,record);
    list.push(record);
  };
  for (const doc of routes.order) {
    const run=facts.filter(f=>f.source===doc.source);
    need(run.length,doc.source);
    for (const f of run) {
      need(!positions.has(f.id) && f.analysis.length===4 && f.analysis.every(Boolean),f.id);
      positions.set(f.id,data.length);
      step(data,{id:'2014-data-'+f.id,kind:'fact',doc,ref:f.id,first:f===run[0],last:f===run.at(-1),
        title:f.label.split('／').at(-1) || f.quote});
      for (const pair of routes.comparisons.filter(p=>p.after===f.id)) {
        need(positions.get(pair.target)<positions.get(f.id),pair.target);
        const key=pair.after+'-to-'+pair.target;
        step(data,{id:'2014-visit-'+key,kind:'visit',doc,pair,ref:pair.target,title:pair.title});
        step(data,{id:'2014-return-'+key,kind:'return',doc,pair,ref:f.id,title:'返回 · '+pair.title});
      }
    }
    for (const note of routes.notes.filter(n=>n.after===doc.source)) {
      step(data,{id:'2014-notes-'+doc.phase+'-'+note.field,kind:'note',doc,note,title:note.title});
    }
  }
  need(positions.size===facts.length && factMap.size===facts.length,'Incomplete reading sequence');
  step(data,{id:'2014-data-audit',kind:'audit',title:'核對三項任務的證據'});
  const bank=routes.bank.map(entry=>{
    const at=typeof entry.at==='number'?podcast.cues[entry.at-1].id:entry.at;
    const ids=[at,...entry.also];
    need(ids.every(id=>positions.has(id)||cueMap.has(id)),entry.id);
    const updates=entry.updates.map(([key,text])=>({index:positions.get(key),key,text}));
    need(updates.every(u=>ids.includes(u.key)&&Number.isInteger(u.index)),at);
    return {...entry,at,ids,updates,start:positions.get(at)??-1};
  });
  const stamps=[];
  for (const doc of routes.order) {
    for (const [id,task,why] of routes.stamps[doc.source]) {
      need(factMap.get(id)?.source===doc.source,id);
      stamps.push({id,source:doc.source,task,why,index:positions.get(id)});
    }
  }
  const leads={};
  for (const unit of models) {
    const base={unit,task:unit.task};
    const title='Task '+unit.task+' · '+unit.text;
    leads[unit.task]??=writing.length;
    step(writing,{...base,id:'2014-model-'+unit.id,kind:'model',title});
    for (const link of unit.refs) {
      const key=unit.id+'-via-'+link.id;
      step(writing,{...base,id:'2014-check-'+key,kind:'check',link,ref:link.id,title:'核對原文 · '+title});
      step(writing,{...base,id:'2014-resume-'+key,kind:'resume',link,ref:link.id,title:'回到範文 · '+title});
    }
  }
  function visibleBank(limit) {
    return bank.filter(entry=>entry.start<=limit).map(entry=>{
      const update=entry.updates.findLast(u=>u.index<=limit);
      const ids=entry.ids.filter(id=>(positions.get(id)??-1)<=limit);
      return {id:entry.id,task:entry.task,ids,origin:entry.at,text:update?.text||entry.text,
        primary:update?.key||entry.at,updated:!!update};
    });
  }
  return {data,writing,all,positions,factMap,cueMap,leads,stamps,bank,visibleBank};
};
