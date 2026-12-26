import {e,icon,marked} from './view.mjs?v=2';
import {object} from './artwork.mjs?v=2';
import {extract,annotate,inked,land,sourceLink,stamped,quotation} from './evidence.mjs?v=1';

// Each stop refers back to a zero-based step in the long walkthrough. Its source,
// paragraph, translation and answer come from the same verified course and paper.
const plans={
 22:['讀者定位',[4,'誰最需要這篇指南？',3]],
 23:['網站導航',[5,'想看一堂示範，該按哪一項？',1],[10,'想多讀一點資料，該去哪裏？',1],[15,'帶了食材回家，怎樣找煮法？',1]],
 24:['圖文核對',[3,'圈出第一段沒提及的兩個動作',1,2]],
 25:['範圍測試',[2,'換走 every，守則仍適用於每個人嗎？',2]],
 26:['原字填空',[3,'哪個名詞包含我們和身邊的植物？',4],[9,'哪個字能直接接在 look 後面？',4]],
 27:['風險分類',[2,'哪一條守則直接保護採集者的健康？',5]],
 28:['寫作目的',[4,'三個部分合起來，作者想做甚麼？',1]],
 29:['核實陳述',[3,'有沒有證據說她已有多年經驗？',9],[12,'沿着 taught，找出誰教誰',10],[18,'題目怎樣概括這次早餐？',10],[24,'加拿大是哪件事的地點？',10]],
 30:['改寫句子',[3,'把原句移到 can 後面，要剪走甚麼？',10]],
 31:['比較方向',[2,'空格要形容哪一邊的植物？',11]],
 32:['同義替換',[3,'prestigious 在這裏形容哪類餐廳？',12],[8,'sector 可換走哪一個名詞？',12],[12,'well-liked 在句中可換走哪個字？',12]],
 33:['因果推斷',[2,'怎樣從原因讀懂 rich pickings？',13]],
 34:['尋找例證',[3,'找出兩項能證明植物種類多的資料',13,2]],
 35:['人物摘要',[4,'哪組人的經歷對應哪個空格？',14,4]],
 36:['段落配對',[7,'哪個標題找不到相應的段落？',9]],
 37:['指代追蹤',[3,'沿着 it，找回 the species 指甚麼',17]],
 38:['事件次序',[3,'Wright 怎樣把一個難題變成事業？',17,4]],
 39:['拆解長句',[2,'拿走插入語，還原 a privilege 的主語',19]],
 40:['轉折與深意',[3,'哪一個詞把話題轉到更深一層？',19]],
 41:['觀點標記',[3,'找出兩段中等同 from my perspective 的短語',19,2]],
 42:['辨認聲音',[9,'哪句評論符合漁護署的職責？',8],[18,'Huang 希望保留甚麼？',14],[28,'廚師親口評論的是甚麼？',12],[35,'哪句話概括 Wright 的人生轉折？',17]],
};
export function fieldScenes(ctx){
  const [section,...steps]=plans[ctx.q.number];
  return steps.map(([detail,title,p,count=1],i)=>{
    const from=ctx.scenes[detail];
    return {mode:'field',section,title,p,count,i,detail,page:from.page,focus:from.p===p?from.focus:[]};
  });
}
function line(en,zh=''){
  return `<div class="copy"><div lang="en">${en}</div>${zh?`<div class="zh">${e(zh)}</div>`:''}</div>`;
}
const strip=(html,cls='')=>`<div class="stripline ${cls}">${html}</div>`;
const cell=(tag,html)=>`<div class="fc"><small>${e(tag)}</small>${html}</div>`;
const split=(art,work,cls='')=>`<div class="split ${cls}"><div class="display">${art}</div><div class="work">${work}</div></div>`;
const motion=(html,at=0,cue='enter')=>`<span data-cue="${cue}" data-at="${at}">${html}</span>`;
const match=(str,term,show)=>show?marked(str,[term],false).replace('<mark ','<mark data-cue="ink" '):e(str);
const letter=i=>String.fromCharCode(i+65);
const tabs=(values,i,answers,done)=>strip(values.map((v,j)=>`<span class="round ${j===i?'here':''}">${e(v)}${j<i||j===i&&done?`<b>${e(answers[j])}</b>`:''}</span>`).join(''),'checklist');
const plain=value=>value.replace(/^\([iv]+\)\s*/,'');
const tag=(str)=>`<div class="label">${e(str)}</div>`;
const reveal=(text)=>`<button type="button" class="unfold" data-field="-1">${e(text)} ${icon('next')}</button>`;

export function fieldContent(ctx,s,pick){
  const {q,tr,scenes}=ctx, n=q.number, {i}=s;
  const answers=scenes.find(x=>x.mode==='result').arg.split(';');
  const show=!!pick;
  const session={
    ctx,q,tr,i,s,show,pick,answers,index:pick?.[0],
    read:(...args)=>extract(ctx,show,...args),
    options:q.options?.map(o=>o.label.replace(/^[A-E]\. /,'')),
    item:scenes.find(step=>step.mode==='part'&&step.index===i),
    option(j,html,right,cls='',off=false){
      const chosen=show&&pick.includes(j);
      const status=show&&right?'hit':chosen?'miss':'';
      return `<button type="button" class="target ${status} ${cls}" data-field="${j}" ${off||show?'disabled':''} ${show?'':'aria-pressed="false"'} ${status?'data-cue="stamp"':''}>
      ${html}${status?icon(status==='hit'?'ok':'close')+'<span class="sr">'+(status==='hit'?'參考答案':'再想一想')+'</span>':''}</button>`;
    }
  };
  const [canvas,action,reason,answer]=boards[n](session);
  const prompt=s.count>1?`<b class="counter" aria-live="polite">0 / ${s.count}</b>`:'';
  const result=answer??(answers.length===1?answers[0]:answers[i]);
  const review=show?`<div class="reason" role="status" data-cue="proof">
      ${result?`<strong class="${result.length>68?'sentence':''}">${e(result)}</strong>`:''}
      <span>${e(reason)}</span><button type="button" class="review-proof" data-action="show-proof" aria-label="重播推理">${icon('replay')}重播推理</button></div>`:
    `<div class="mission">${icon('pin')}${prompt}${e(action)}</div>`;
  return `<section class="field f${n} ${show?'solved':'open'}"><div class="canvas">${canvas}</div>${review}</section>`;
}
const panel=(html,cls='')=>`<div class="leaflet ${cls}">${html}</div>`;
const underline=(str,marks,show)=>annotate(str,marks,(v,m)=>show?inked(v,m):v);
const card=(v,j)=>`<b class="alpha">${letter(j)}</b> <span>${e(v)}</span>`;
const gap=(v='')=>`<span class="slot">${v||'______'}</span>`;
const cue=(html,at,cls='')=>`<div class="${cls}" data-at="${at}" data-cue="write">${html}</div>`;
const boards={
 22({show,q,option,options,index,read}){
   const notes=['dislike 說的是態度。留意 start 和 begin，作者在教人從哪個階段入手？','作者先解釋採集，再教人怎樣起步。這兩條線索都指向初學者。','start 和 begin 都指向起步。Never 限制的是 solo，一個人去採集。','expert 是同行的導師。who can teach you 中的 you 才是作者教導的讀者。'];
   const evidence=panel(
     read(1,1,[['Foraging is',110,'gold','definition']],{compact:true})+
     read(3,0,[['start',460,'gold','start']],{at:180,compact:true})+
     read(3,1,[['begin',770,'gold','begin'],['a local expert',1100,'blue'],['teach you',1360,'mint']],{bare:true,at:240,compact:true}),'notebook');
   const reading=line(e(q.prompt.split('\n')[0]))+
     `<div class="stem">People who…</div>`+
     options.map((text,j)=>option(j,card(text,j),j===1)).join('');
   const proof=show?strip(land('definition','先解釋定義',560)+motion('→',970)+land('start','再教人起步',1160)+motion('→',1500)+land('begin','初學者',1790),'reason-path'):'';
   return [split(evidence,reading,'opening')+proof,'先讀定義和第一條守則。想想讀者已懂多少，再選一項。',notes[index]||notes[1]];
 },
 23({show,option,ctx,i,item}){
   const words=['watch','read','cook'], ids=[2,1,3];
   const menu=quotation(ctx,1,0).en.split(' | ');
   const done=[5,...ids.slice(0,i)];
   const bar=menu.map((v,j)=>option(j,e(v),j===ids[i],done.includes(j)?'spent':'',done.includes(j))).join('');
   const example=`<div class="sitebar"><i></i><i></i><i></i> <span>Foraging in Hong Kong</span></div>`;
   const task=`<div class="webcopy">${object(['book','glass','pot'][i])}${line(match(item.en,words[i],true),item.zh)}</div>`;
   return [`<div class="browser">${example}<div class="menu" data-source="1.0">${bar}</div>${task}</div>`+
    tabs(['例 · meet',...words],i+1,['Join Us',...ids.map(j=>menu[j])],show),
    '試按網頁選單。Join Us 已用過，每個名稱只可用一次。',[
      'lesson 交代內容，watch 指出要看影片。照抄選單上的複數 Videos。',
      'read more 要找題材資料。About Us 介紹團體，Foraging Info 才提供採集資訊。',
      'cook 指向食材的煮法。把選單原字 Recipes 抄進空格。'][i]];
 },
 24({show,option,q,read}){
   const labels=['collecting','eating','chopping','watering','identifying'];
   const picks=labels.map((word,j)=>option(j,`<span class="photo"><img style="left:${-100*j}%" src="${e(q.figures[0].src)}" alt="Picture ${letter(j)}"></span>
     <b>${letter(j)}${show?` · <span>${word}</span>`:''}</b>`,j===2||j===3,'photo-btn')).join('');
   const actions=read(1,1,[['identifying',60],['collecting',490],['eating',920]],{cls:'wide-quote'});
   return [actions+strip(picks,'pictures'),'點兩幅圖。先找有對應動詞的圖，留下另外兩幅。','E 用放大鏡辨認、A 採摘、B 進食。餘下 C 劈木、D 澆水，第一段都沒提及。'];
 },
 25({show,option,options,index,read}){
   const notes=['one 只指定一人。','your 說明所屬，沒有交代人數。','','many 要配複數 foragers，而且仍可有人例外。'];
   const test=`<div class="edit">${gap(show?land('each','each',770):'_____')} forager <span class="tail">should follow</span></div>`;
   const coverage=Array.from({length:6},(_,j)=>`<div class="person-token" data-cue="pin" data-at="${show?990+125*j:j*80}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="12" r="8"/><path d="M5 38q0-17 15-17t15 17z"/></svg>${show?icon('ok'):j+1}</div>`).join('');
   return [read(2,0,[['every',50,'gold','each'],['forager',430,'blue']],{cls:'wide-quote'})+
     strip(coverage,'coverage')+test+strip(options.map((t,j)=>option(j,e(t),j===2)).join('')),
     '選一個能接單數 forager，又讓守則適用於所有人的字。',(notes[index]||'')+'each 逐一包括每個人，後面保留單數 forager。'];
 },
 26({show,option,answers,i,read,q}){
   const terms=['around','herbs','ecosystem','part'];
   const token=(html,[v])=>{
     const j=terms.indexOf(v);
     if(j<0)return show?inked(html,[v,100,'blue']):html;
     return option(j,html,j===[2,0][i],'inline');
   };
   const source=read(4,0,[['around'],['herbs']],{token})+read(4,1,[['ecosystem'],['part']],{token,bare:true});
   const sentence=e(q.context).replace(/\((i+)\) _+/g,(_,part)=>{
     const j=part.length-1;
     return gap(i>j||i===j&&show?e(plain(answers[j])):'('+part+') ___');
   });
   const link=i?['around you','look around']:['of which you are a part','we all belong to'];
   return [split(panel(source),tag('One word per gap')+line(sentence)+
     (show?cue(e(link[0])+'　↔　'+e(link[1]),930,'pair-note'):''),'blanks'),
    ['點原文中可接在 the 後面、表示整體的字。','點出一個表示方向的字，放到 look 後面。'][i],
    ['把 we all belong to 對回 of which you are a part。part 是其中一部分，ecosystem 才是整體。','原文 around you 交代四周。題目限填一字，放到 look 後只取 around。'][i]];
 },
 27({option,show,read,index}){
   const rows=[
     [6,1,'illegal','法律責任','違法採摘是法律問題。'],
     [5,0,'poisonous plants','採集者的健康',''],
     [7,2,'time to recover','植物的生長','恢復生長的是植物。']
   ];
   const passages=rows.map(([p,k,t,cn],j)=>panel(
     read(p,k,[[t,160+j*280,j===1?'gold':'blue']],{compact:true})+
     option(j,show?cn:'選第 '+p+' 段',j===1,'risk'))).join('');
   return [strip(passages,'risks')+(show?cue(read(5,1,[],{bare:true,compact:true}),1040,'rule-line'):''),
     '比較三條守則。找出直接保護採集者身體的一條，再讀同段下一句。',
     (rows[index]?.[4]||'')+'poisonous 點出中毒風險。把下一句的禁令寫成建議，保留辨認植物和確認安全兩個條件。',''];
 },
 28({show,options,option,ctx,read}){
   const headers=[[1,1,'01','解釋活動','Foraging is'],[2,0,'02–07','提供守則','rules'],[8,0,'08','說明法例','illegal']];
   const parts=headers.map(([p,k,id,zh,term],j)=>{
     const title=ctx.article.paragraphs[p-1].label.split(' - ')[1];
     const excerpt=[{end:'eating plants'},{},{start:'it is illegal',end:'uproot any plant'}][j];
     return `<div data-at="${j*190}" data-cue="slide">${sourceLink(p,term,'¶ '+id)}<strong>${e(title)}</strong>
       ${read(p,k,[[term,180+j*400]],{...excerpt,bare:true,compact:true})}${show?stamped(zh,400+j*400):''}</div>`;
   });
   return [`<div class="spine">${parts.join('')}</div>`+strip(options.map((word,j)=>option(j,e(word),j===1)).join('')),
     '讀三個小標題和各自的開首，選一個能涵蓋全文的寫作目的。','定義、做法和法例都在提供資訊。感嘆號加強提醒，單靠它無法判斷全文在批評誰。'];
 },
 29({i,show,item,option,read}){
   const keys=['T','F','T','NG'];
   const notes=[
    '她童年已開始採集，現在是有經驗的採集者。把兩個時間點連起來，就能推斷 many years。',
    '題目把兩人的角色調轉了。原文中 her father 是 taught 的主語，her 指 Huang。',
    '把 foraged ingredients 換回採來的 blueberries，再核對班戟的用途 for breakfast。',
    'Canada 只交代她童年學習的地點。兩段都沒提及她在哪裏開始授課，無法證實或推翻這個說法。'
   ];
   const claim=['many years','Huang taught her dad','foraged ingredients','started teaching foraging in Canada'][i];
   const words=[
     [['started',220],['a child',530,'mint','young']],
     [['her father',200,'mint','who'],['taught',650],['her how',990,'blue','whom']],
     [['picked blueberries',180,'gold','food'],['made pancakes for breakfast',720,'mint','use']],
     [['interest in foraging',170,'blue'],['a child in Canada',620,'gold','where']]
   ][i];
   const passage=(i===0?read(9,0,[['experienced',940,'gold','now']],{compact:true}):'')+
     read(10,i===2?1:0,words,i===2?{end:'for breakfast'}:{compact:i===0});
   const bridge=[
     land('young','童年開始',790)+'<div class="timepath"></div>'+land('now','現在已有經驗',1280),
     land('who','Father',510)+`<div class="teach">taught<span data-cue="turn" data-at="760">⟶</span></div>`+land('whom','Huang',1190),
     land('food','採摘藍莓',570)+motion('→',950)+land('use','早餐班戟',1140),
     land('where','童年學習 · Canada',910)+stamped('開始授課 · 地點未交代',1450,'unknown')
   ][i];
   const relation=show?bridge:i===1?'<b>Father</b><div class="teach">taught<span>⟵</span></div><b>Huang</b>':'';
   const task=tag('Statement  /  '+['I','II','III','IV'][i])+line(underline(item.en,[[claim,0,'blue']],true),item.zh)+
     (relation?`<div class="relation-view">${i===1?tag(show?'原文方向':'題目方向'):''}<div>${relation}</div></div>`:'')+
     strip(['T','F','NG'].map((k,j)=>option(j,k+' · '+['相符','相反','未交代'][j],k===keys[i])).join(''),'verdict');
   return [split(panel(passage),task,'claims')+tabs(['i','ii','iii','iv'],i,keys,show),
     ['在第 1、2 段各找一個時間線索。兩者合起來能否支持 many years？','先讀陳述，再看原文中 taught 前後的人。','從食材追到用途，核對 breakfast。','把學習和授課分開。哪件事有地點證據？'][i],notes[i]];
 },
 30({show,option,read,q}){
   const original=read(10,4,[['happens',160,'gold'],['naturally',520,'mint'],['hunters and gatherers',950,'blue']],{cls:'wide-quote'});
   const gap=`<span class="uncut">${option(0,'happen',false,'piece')}${option(1,'s',true,'piece ending')}</span> ${option(2,'naturally',false,'piece')}`;
   const sentence=e(q.prompt.split('\n').slice(1).join(' ')).replace('can ______',`<i>can</i> ${gap}`);
   return [original+`<div class="edit">${sentence}</div>`,
     '讀空格前的 can，點一下要剪走的部分。保留原文的動作和方式。','can 後接動詞原形，happens 要去掉詞尾 s。naturally 留下，交代方式。'];
 },
 31({show,option,read,q,index}){
   const adjectives=['bigger','sweeter','faster-growing'];
   const original=read(11,2,[['commercial farming',420,'blue','farm'],
     ...adjectives.map((word,j)=>[word,940+j*330,'gold','adj'+j]),
     ['vegetables',820,'mint'],['their roots have shortened',2160,'rust']],{cls:'focus-sentence'});
   const stem=q.prompt.slice(q.prompt.indexOf('Compared with'));
   const answer=adjectives.map((word,j)=>(j===2?'and ':'')+land('adj'+j,e(word),1280+j*330)).join(', ');
   const task=underline(stem,[['store-bought plants',30,'blue','subject']],show).replace('______',gap(show?answer:'__________'));
   const subject=strip(option(0,'Foraged plants',false)+option(1,'Store-bought plants',true),'subjects');
   const alignment=show?`<div class="mapping">${land('subject',option(1,'store-bought plants',true,'mapped'),340)}${motion('↔',650)}${land('farm','commercial farming',740)}</div>`:subject;
   return [split(panel(original),tag('Question  /  31')+line(task)+alignment,'comparison'),
     '暫時遮住 Compared with 開頭的部分。選出 are 前面的主語，再找原文中形容這組植物的字。',
     (index===0?'foraged plants 是比較基準。':'')+'三個比較級都形容 vegetables，移到 are 後便可。but 後的 their roots have shortened 已有主語和謂語，不能直接接在 are 後。',''];
 },
 32({i,show,option,answers,read}){
   const before=['','the food and beverage ','workshops … are particularly '],after=[' restaurants','',' by chefs'];
   const words=answers.map(plain),replacement=['prestigious','sector','well-liked'];
   const surrounding=['restaurants','food and beverage','by chefs'][i];
   const original=read(12,i===1?1:0,[[surrounding,140,'blue'],[words[i],570,'gold','replace']],{cls:'wide-quote'});
   const target=show?land('replace',e(words[i]),990):replacement[i];
   return [original+`<div class="change">${before[i]}${gap(target)}${after[i]}</div>`+
     strip(words.map((w,j)=>option(j,e(w),i===j)).join('')),
     '試把題目給的字代入原文。選出被換走的原字。',[
       '兩個字都放在 restaurants 前，描述餐廳的定位。保留 high-end 中間的連字號。',
       'food and beverage 交代行業類別。題目限寫一字，只取中心名詞 industry。',
       '保留 workshops 和 by chefs。兩個詞都表示工作坊受廚師歡迎。'][i]];
 },
 33({show,option,options,read}){
   const support=read(13,0,[['because of',80,'blue'],['high biodiversity',490,'gold','cause'],['rich pickings',1160,'mint','effect']],{cls:'wide-quote'});
   const link=show?`<div class="cause">${land('effect','可採的植物種類多',1430)}<span class="bridge">因為<span data-cue="trace" data-at="860">⟵</span></span>${land('cause','物種多樣',710)}</div>`:'';
   return [support+link+strip(options.map((w,j)=>option(j,card(w,j),j===0)).join(''),'four'),
     '找出表示原因的連接詞。哪個選項能由這個原因推出來？','biodiversity 解釋了為甚麼有這麼多選擇。只談藥用植物會漏掉可供食用的種類。'];
 },
 34({read,show,option}){
   const fragments=['the subtropical zone','both tropical plants and plants that grow in colder climates','a wide range of medicinal plants','24 flavours'];
   const entry=(k,j)=>read(13,k,fragments.slice(j,j+(k===1?2:1)).map(v=>[v]),{
     compact:true,bare:k!==1,at:120*(k-1),
     token:(html,[v])=>{
       const id=fragments.indexOf(v);
       return option(id,html,id===1||id===2,'inline');
     }
   });
   const table=panel(entry(1,0)+entry(2,2)+entry(3,3),'examples');
   const parts=['不同氣候的植物','多種藥用植物'].map((name,j)=>cell('Example 0'+(j+1),
     show?cue((j?'a wide range of':'both … and')+'<small>'+name+'</small>',320+j*550,'example-pair'):'______')).join('');
   return [split(table,parts,'two-proofs'),'在原文選兩段能直接證明植物種類多的字句。','both … and 並列兩種氣候的植物，a wide range 交代藥用植物種類多。只寫地理位置或茶名，仍未說明種類。',''];
 },
 35({show,answers,q,read,option,pick}){
   const groups=[
     [0,0,[['long hours',120,'gold','w0'],['foraging',600,'mint','w1']]],
     [2,2,[['local knowledge',1160,'gold','w2']]],
     [4,3,[['connection',1750,'gold','w3']]]
   ];
   const distractors=['lifestyle','edible wild plants','culture'];
   const [names,summary]=q.tables[0].rows;
   const html=groups.map(([sentence,first,terms],j)=>{
     let k=first;
     const original=read(14,sentence,[...terms,[distractors[j]]],{compact:true,at:j*200,
       token:(html,m,idx)=>{
         const correct=idx<terms.length;
         return option(correct?first+idx:4+j,show&&correct?inked(html,m):html,correct,'inline');
       },...[{}, {},{start:'re-establishing',end:'our culture'}][j]});
     const text=e(summary[j].text).replace(/_{3,}/g,()=>{
       const a=k++;
       return gap(show?land('w'+a,e(plain(answers[a])),420+a*550):'___');
     });
     return cell(names[j].text.replace(/:$/,''),original+icon('down')+line(text));
   }).join('');
   const trap=['spend 後接時間長度，lifestyle 沒交代多久。','看 possess 後的名詞。野生植物是知識的內容。','restore 的對象是人與環境的連繫。'].find((_,j)=>pick?.includes(4+j));
   return [strip(html,'people'),'點四處原字。首欄找工時和活動，再找長者擁有甚麼、Huang 想恢復甚麼。',trap||'工時長令市民無暇採集。長者仍有本地知識，Huang 希望重建人與環境的連繫。',''];
 },
 36({q,show,answers,option,ctx}){
   const clues=[
    [0,'an experienced Hong Kong forager','人物簡介'],
    [0,'her father took her on outings and taught her','父親傳授'],
    [4,"healthier to eat wild plants than store-bought vegetables",'比較健康效益'],
    [1,'interest from the food and beverage industry','業界有興趣'],
    [1,'The territory lies in the subtropical zone','地理位置'],
    [2,'elderly villagers who still possess local knowledge','長者的知識']
   ];
   const keys=answers.map(a=>a.split(' ')[1]);
   const left=clues.map(([r,l,cn],j)=>{
     const src=quotation(ctx,9+j,r,l,l);
     return `<button type="button" class="index-entry ${!j?'spent':''}" data-passage="${9+j}" data-terms="${e(src.en)}" data-source="${9+j}.${r}"><b>¶${j+1}</b><span>${e(src.en)}${show?stamped(cn,j*380):''}</span>${icon('next')}</button>`;
   }).join('');
   const right=q.parts.map(({label},j)=>option(j,`<b>${show?keys[j]:'?'}</b><span>${e(label.replace(/^\(.+?\) /,''))}</span>`,keys[j]==='X','heading-card')).join('');
   return [`<div class="directory">${cell('Text 3 · 原文摘句',left)}${cell('標題 · 哪個配不上？',right)}</div>`,
    '第 1 段已用作例子。點摘句可讀全段，找出每段的主旨，再點多出的標題。','Text 3 第 1 段介紹 Huang，餘下五段各有主題。採集的定義在 Text 2，這裏沒有段落可配。',''];
 },
 37({option,read,show}){
   const first=read(17,1,[['a mushroom']],{token:html=>option(0,html,true,'inline'),compact:true});
   const last=read(17,2,[['it',630,'mint','it'],['a book'],['the species',90,'gold','species']],{
     bare:true,compact:true,token:(html,m,j)=>j===1?option(1,html,false,'inline'):show?inked(html,m):html
   });
   const trace=show?strip(object('mushroom')+motion('a mushroom',1250,'slide')+motion('←',970)+land('it','it',840)+motion('←',490)+land('species','the species',240),'pronouns'):'';
   return [panel(first+last,'tale')+trace,'點選 the species 指向的名詞。Wright 把甚麼帶回家辨認？',
     '從 identify 往前追。書是查資料的工具，it 指他遇到的蘑菇，the species 指那種蘑菇。'];
 },
 38({option,show,pick,read}){
   const beats=[['mushroom','A puzzle','couldn’t name a mushroom'],['book','A book','identified the species'],['clock','Ever since','kept learning'],['glass','A career','classes, trips, guidebooks']];
   const cards=(show?[0,1,2,3]:[1,3,0,2]).map(j=>{
     const [art,title,caption]=beats[j];
     const slot=show?j+1:'?';
     return option(j,`<b class="order">${slot}</b>${object(art)}<strong>${title}</strong><small>${caption}</small>`,pick?.[0]===-1||pick?.[j]===j,'event');
   });
   const evidence=panel(["didn't know",'So','ever since','started teaching'].map((v,j)=>
     read(17,j+1,[[v,j*440+70,'gold','when'+j]],{bare:j>0,compact:true,at:j*80})).join(''),'chronology');
   return [evidence+strip(cards.join(''),'timecards'),'依事情發生的先後點選四張卡。再按同一張可撤銷。',
    'So 把難題和解法連起來。ever since 說明興趣一直延續，最後交代他怎樣把興趣變成工作。'];
 },
 39({show,option,read}){
   const source=read(19,2,[['A connection to nature',1060,'mint','subject'],[', in my eyes,'],['that',630,'blue'],['a privilege',260,'gold','privilege']],{
     cls:'wide-quote',end:'a privilege',token:(t,m,j)=>j===1?option(0,t,true,'asideword'):show?inked(t,m):t
   });
   return [source+(show?strip(land('subject','A connection to nature',1360)+motion('is',1650)+land('privilege','a privilege.',1800),'skeleton'):''),
      '點一下兩個逗號夾着的觀點用語，再從 that 往句首讀。','先還原 that is a privilege，再問甚麼東西很特別。句首的 connection 才是受評價的事物。',''];
 },
 40({show,read,option,q}){
   const question=line(underline(q.prompt,[['less obvious',70,'blue']],true));
   const pivot=read(19,0,[['go out',170,'blue'],['engage',220,'blue'],['but',510,'gold'],['more',850,'gold']],{
     token:(t,m,j)=>option(j,show?inked(t,m):t,j===2,'inline')
   });
   const after=show?cue(read(19,1,[['freedom and release',1470,'mint','free'],['from modern day life',1710,'gold']],{bare:true,compact:true}),1090)+
     cue(read(19,2,[['A connection to nature',2060,'mint','nature']],{bare:true,end:'very special'}),1790):'';
   const response=show?cue(tag('Less obvious  /  深一層')+
     `<div class="beyond">${land('free','從現代生活中抽離',1940)}${motion('+',2260)}${land('nature','與大自然連繫',2460)}</div>`,1160):
     reveal('沿轉折讀下去');
   return [split(panel(pivot+after,'pivot'),question+response,'turning-point'),
     '點出引入轉折的連接詞，再讀後面兩句。哪些感受未必看得見？',
     'but 引出轉折，more 提醒你要讀下去。說清楚從甚麼生活抽離，再補上與甚麼建立連繫。'];
 },
 41({option,show,answers,read}){
   const sentences=[
     [19,2,'that','in my eyes','a privilege'],
     [21,0,'which','for me','the most important']
   ];
   const passages=sentences.map(([p,k,start,view,desc],j)=>read(p,k,[[view],[desc]],{
     start,end:desc,at:j*200,token:(html,m,i)=>option(j*2+i,show&&!i?motion('from my perspective',j*520+180,'drop'):html,!i,'inline')
   })).join('');
   return [tag('from my perspective')+panel(passages,'perspective'),
     '每行各點一個交代「誰持這看法」的片語。兩行都試換一次。','兩個逗號之間的片語都可換成 from my perspective。保留逗號後面的評價。',answers.join('　')];
 },
 42({q,i,show,answers,option,read}){
   const speakers=['AFCD','Wanda Huang','Uwe Opocensky','John Wright'];
   const keys=answers.map(t=>t.at(-1));
   const [p,r,term,focus,meaning,why]=[
     [8,0,'AFCD','without express permission','許可與法例','漁護署說明許可要求。B 談請教懂行的人，出自新手指引，沒有署名為漁護署的說法。'],
     [14,4,'Huang says','our culture','文化傳承','Huang 想重建人與文化的連繫。E 的 heritage 呼應她珍惜的傳統。'],
     [12,2,'Uwe Opocensky','the taste is much deeper','味道','廚師說食材味道更濃。C 的 delicious 呼應他的味覺評價。'],
     [17,0,'first','mushrooms','人生轉折','由辨認蘑菇到教學和寫書，Wright 的興趣變成了事業。餘下 B 說要向專家請教，沒有配對。']
   ][i];
   const voices=panel(tag(speakers[i])+read(p,r,[[term,90,'blue'],[focus,550,'gold','voice']],{compact:i===0||i===3})+
     (i===3?read(17,4,[['started teaching',920,'mint']],{bare:true,compact:true}):'')+
     (show?land('voice',meaning,1050,'sense'):''));
   const matches=q.figures.slice().sort((a,b)=>a.alt.localeCompare(b.alt)).map(({alt},j)=>{
     const used=keys.slice(0,i).includes(alt[0]);
     return option(j,card(alt.slice(3),j),keys[i]===letter(j),used?'spent':'',used);
   }).join('');
   return [split(voices,matches,'voices')+tabs(['AFCD','Huang','Uwe','Wright'],i,keys,show),
     '讀引文，找出說話者最重視的事。選一句意思最接近的評論，每個字母只用一次。',why];
 }
};
