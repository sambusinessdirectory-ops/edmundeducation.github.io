/* Stable reading and writing steps. Printed locators survive the 2023 upgrade.
   A review has its own position and never writes to the listening controller. */
const lesson23 = (() => {
  'use strict';
  const {models:essays,claims,reviews,decisions,overrides,uses}=guideData23;
  const sources=new Map(atomicRows23.map(r=>[r.id,r]));
  const old=rows.filter(r=>r.stage===4);
  const oldKeys=new Map(old.map(row=>[row,key23(row)]));
  const route=[];
  const trips=[
    ['p6-u21','p8-u21','誰負責送遞？','第 8 格只叫你查證。到全體員工電郵找載有送遞公司和方法的更新，回到分鏡後先保留線索，讀到電郵才收錄。'],
    ['p7-u38','p8-u20','嘉賓已答應了嗎？','留意 if。聊天只提出條件，核對電郵的 confirmed，分清「有意參加」和「已確認」。讀到電郵時再更新證據。'],
    ['p7-u43','p6-u10','投票方式更新','聊天已確定觀眾可用 Teen NetChef TV app 免費投票。劃去分鏡的舊熱線，保留觀眾投票這個環節。',true],
    ['p8-u20','p6-u5','誰和 William 一起主持？','電郵確認 Mary Steward 會參與。取代每星期不同的神秘嘉賓，保留固定主持 William。',true,'one mystery guest each week'],
    ['p9-u1','p8-u15','先找出甄選準則','課程頁列出多個選擇。回到員工電郵，找出食物衞生課程對導師的資格要求，再按這項條件篩選。'],
    ['p10-u6','p9-u16','資格有變','參加者指出導師已失去 HAB 認可。正在申請的另一項資格並不符合公司要求，不能推薦這門課。',true],
    ['p10-u26','p9-u29','工作環境不符','戶外生火的技巧未必切合室內廚房的工作。用參加者回應核對課程內容，另選適合日常工作環境的課程。',true],
    ['p10-u30','p9-u6','對象不符','公司需要全體員工都適用的訓練。評語指出這門課只適合管理層，因此排除。',true]
  ];
  for (const row of atomicRows23) {
    if(overrides[row.id])Object.assign(row,overrides[row.id]);
    row.a=row.prompts.map(p=>p.label+'　'+p.text).join('\n');
    row.mode='read';
    route.push(row);
    const trip=trips.find(t=>t[0]===row.id);
    if(trip){
      const [origin,target,title,why,reject,quote]=trip,dest=sources.get(target);
      const shared={stage:3,origin:'editorial',from:origin,target,title,why,reject,quote,t:0,p:0};
      route.push({...shared,lessonId:origin+'-compare',mode:'compare',q:dest.q,leaf:dest.p,a:why});
      route.push({...shared,lessonId:origin+'-return',mode:'back',q:row.q,leaf:row.p,a:row.a});
    }
    for(const review of reviews.filter(x=>x.after===row.id)){
      route.push({stage:3,lessonId:'recall-'+review.id,mode:'recall',review,leaf:3,p:0,t:0,
        q:'會議回看 · Task '+'ABC'[review.task-8]+' · '+review.id.slice(-2),a:'把聽過的話與書面證據對照。'});
    }
  }
  route.push({stage:3,mode:'audit',lessonId:'evidence-audit',p:0,t:0,leaf:10,q:'三篇寫作 · 核對證據',a:'哪些資料已核實？哪些仍要聆聽或查證？'});
  const writing=[],aliases=new Map();
  for(const essay of essays){
    const t=essay.task-7,letter='ABC'[t-1];
    const prior=old.filter(row=>row.pattern&&row.t===t);
    const lines=[];
    for(const [index,unit] of essay.units.entries()){
      const row={mode:'model',lessonId:'model-'+unit.id,stage:4,t,p:[11,14,16][t-1],unit,ordinal:index+1,q:unit.text,a:unit.explain};
      const legacy=prior[Number(unit.id.slice(1))-1];
      if(legacy){row.legacyKeys=[oldKeys.get(legacy)];aliases.set(oldKeys.get(legacy),row.lessonId)}
      writing.push(row);
      if(unit.role!=='production'){
        if(lines.length && lines.at(-1).para===unit.para)lines.at(-1).line+=' '+unit.text;
        else lines.push({para:unit.para,line:(unit.role==='subject'?'Subject: ':'')+unit.text});
      }
      unit.refs.forEach((ref,j)=>{
        const linked={...row,ref,refNumber:j+1};
        delete linked.legacyKeys;
        for(const mode of ['visit','resume']){
          const item={...linked,mode,lessonId:row.lessonId+'-'+mode+'-'+ref};
          if (legacy) {
            // A previous visit can resume only if the same evidence is still linked.
            const matches=(legacy.used||[]).flatMap((k,n)=>{
              const fact=facts[k];
              if(!fact || fact[1]===20)return [];
              const norm=x=>atomicNormalize23(String(x));
              const same=ref.startsWith('cue-')?fact[1]===19&&norm(unit.spans[ref].quote).includes(norm(fact[2])):
                sources.get(ref)?.p===fact[1]&&norm(sources.get(ref).q).includes(norm(fact[2]));
              return same?[oldKeys.get(legacy)+'|writing:'+(2*n+(mode==='visit'?1:2))]:[];
            });
            item.legacyKeys=matches;
            for(const k of matches)aliases.set(k,item.lessonId);
          }
          writing.push(item);
        }
      });
    }
    for(const r of old.filter(r=>r.t===t&&!r.pattern))aliases.set(oldKeys.get(r),'model-'+essay.units[0].id);
    models[t-1]=lines.map(v=>v.line).join('\n\n');
  }
  const canonical=key=>aliases.get(key)||aliases.get(String(key).replace(/\|writing:\d+$/,''))||key;
  rows.splice(atomicStart23,rows.length-atomicStart23,...route,...writing);
  const byId=new Map(rows.map((r,j)=>[key23(r),j]));
  const at=key=>byId.get(canonical(key))??entry23(canonical(key));
  const cursor=savedEntry23||priorAtomicKey23;
  let restored=at(cursor);
  const slot=read23Record('cur23-writing-step');
  if(slot.key===cursor && slot.offset>0)restored=at(cursor+'|writing:'+slot.offset);
  i=restored>=0?restored:0;
  E('jump23').replaceChildren(...rows.map((r,j)=>new Option((j+1)+' · '+(r.q||r.a).slice(0,48),j)));
  const oldRender=render;
  render=function(){
    const r=rows[i];
    if(r.stage<3){oldRender();return}
    if(active&&window.podcastController23)podcastController23.persist();
    active=false;audio.pause();panel.hidden=scriptWindow.hidden=true;
    E('refs').replaceChildren();E('bank').replaceChildren();E('draft').hidden=true;
    E('prev').disabled=false;E('next').disabled=false;E('next').textContent='下一步 →';
    E('q').textContent=r.q;E('a').textContent=r.a;E('meta').textContent=names[r.stage];
    E('jump23').value=String(i);stage.value=String(r.stage);
    visitIndex=0;routing=false;
    readerStore23.setItem('cur23-stable',key23(r));readerStore23.removeItem('cur23-writing-step');
  };
  const label=ref=>ref.startsWith('cue-')?'會議 '+ref.slice(-2):'資料檔第 '+sources.get(ref)?.p+' 頁';
  const heard=ref=>window.podcastController23?.reached?.(ref)===true;
  const rowOf=r=>r.mode==='read'?r:r.mode==='back'?sources.get(r.from):null;
  const clause=token=>{
    const [,tn,sn]=token.split(':');const turn=transcript[+tn],sentence=turn?.sentences[+sn];
    return sentence?{sentence:sentence.text,speaker:sentence.speaker||turn.speaker,turn:+tn,part:+sn}:null;
  };
  const rejected=through=>rows.slice(atomicStart23,through+1).filter(r=>r.mode==='compare'&&r.reject).map(r=>({id:r.target,quote:r.quote||sources.get(r.target).q}));
  if(rows[i].stage>=3)render();
  return {sources,route,writing,essays,claims,reviews,decisions,uses,trips,at,canonical,label,heard,rowOf,clause,rejected};
})();
