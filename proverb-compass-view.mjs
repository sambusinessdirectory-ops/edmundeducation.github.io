import {stagesFor,escapeHtml as e,shuffled,evaluate,highlightedOptions} from './proverb-curation-core.mjs?v=20261229-1';
import {createPlayback} from './proverb-playback.mjs?v=20261229-1';
// Keep the first line of a long card visible below the existing sticky header.
export function scrollToProverbQuestion(card,behavior='instant') {
 if(!card)return;
 const header=document.querySelector('header.edmund-system-header');
 const bounds=header?.getBoundingClientRect();
 const actions=header?.querySelector('.header-actions')?.getBoundingClientRect();
 const clearance=bounds ? Math.max(bounds.height,(actions?.bottom||0)-bounds.top)+16 : 20;
 window.scrollTo({top:Math.max(0,window.scrollY+card.getBoundingClientRect().top-clearance),behavior});
}
// Native lesson view; the portal owns authentication, navigation, and persistence.
export function mountProverbCompass({container,lesson,page,selections,bookmarks,onSave=()=>{},onAnswer=()=>{},onBookmark=()=>{},onNavigate=()=>{},onRetry=()=>{},reviewMode=false,resolveClip}){
 const stages=stagesFor(lesson), playback=createPlayback(globalThis,resolveClip);
 container.innerHTML='<div class="proverb-compass"></div>';
 const content=container.firstElementChild, $=s=>content.querySelector(s), controller=new AbortController();
 let recorder=null,stream=null,recordingHost=null,recordingURL='',mediaGeneration=0;
 const save=()=>onSave();
const pair=x=>`<div class="pair"><p lang="zh-Hant">${e(x.zh)}</p><small lang="en">${e(x.en)}</small></div>`;
const label=(zh,en)=>`<span class="label">${e(zh)}<small lang="en">${e(en)}</small></span>`;
const note=(zh,en,x,cls='')=>`<section class="note ${cls}">${label(zh,en)}${pair(x)}</section>`;
const link=(stage)=>`#proverb-stage-${stage}`;
function tools(id){return `<div class="audio-tools" data-audio-host="${e(id)}"><button type="button" data-speak="${e(id)}">▶ 播放英文</button><button type="button" data-record="${e(id)}">● 錄音練習</button><span class="audio-status" role="status"></span></div>`;}
function nav(){const i=stages.findIndex(s=>s[0]===page);return `<nav class="page-nav" aria-label="上下步驟">${i?`<a href="${link(stages[i-1][0])}">← ${stages[i-1][1]}</a>`:'<span></span>'}${i<stages.length-1?`<a href="${link(stages[i+1][0])}">${stages[i+1][1]} →</a>`:`<a href="${link(1)}">重看指南 ↑</a>`}</nav>`;}
function heading(){const s=stages.find(s=>s[0]===page);return `<header class="page-head"><span class="eyebrow">${e(lesson.titleEn)}</span><h2 lang="zh-Hant">${s[1]}<small lang="en">${s[2]}</small></h2><p>${e(lesson.titleZh)}</p></header>`;}
function guideDecision(){const c=lesson.guide.choices[page],id=`${lesson.id}:guide:${page}`,opts=shuffled(c.options,id);return `<section class="decision" data-decision="${e(id)}">${label('作個判斷','YOUR CALL')}<h3 lang="zh-Hant">${e(c.prompt.zh)}<small lang="en">${e(c.prompt.en)}</small></h3><div class="options">${optionsHtml(id,opts,true)}</div><div class="feedback" aria-live="polite">${feedback(id,opts)}</div></section>`;}
function optionsHtml(id,opts,bilingual=false){const selected=selections[id],complete=opts[selected]?.correct===true,hilites=highlightedOptions(opts.map(o=>o.text||o.en));return opts.map((o,i)=>`<button type="button" class="option ${selected===i?(complete?'is-right':'is-wrong'):''}" data-choice="${e(id)}" data-index="${i}" aria-pressed="${selected===i}" ${complete?'disabled':''}><span class="letter">${String.fromCharCode(65+i)}</span><span>${bilingual?`<strong lang="zh-Hant">${e(o.zh)}</strong><small lang="en">${e(o.en)}</small>`:`<span lang="en">${hilites[i]}</span>`}</span></button>`).join('');}
function feedback(id,opts){const result=evaluate(opts,selections[id]);if(!result)return '';if(!result.correct)return `<strong>再想想。</strong> ${e(result.reasons[0])} 請再選一次。`;return `<strong>✓ 答對。逐項對照：</strong><ul>${opts.map((o,i)=>`<li><b>${String.fromCharCode(65+i)}${o.correct?' ✓':''}：</b>${e(o.reasonZh)}</li>`).join('')}</ul>`;}
function correct(q){return shuffled(q.options,q.id)[selections[q.id]]?.correct===true;}
const scored=lesson.scoredCount??50, total=lesson.items.length, extra=total-scored;
function counts(){return {original:lesson.items.slice(0,scored).filter(correct).length,extra:lesson.items.slice(scored).filter(correct).length};}
function progressHtml(){const c=counts();return `<p><strong>${c.original+c.extra} / ${total} 題完成</strong> · 計分題 ${c.original}/${scored}${extra?` · 延伸題 ${c.extra}/${extra}`:''}</p><progress value="${c.original+c.extra}" max="${total}" aria-label="本課練習完成進度"></progress>`;}
function question(q){const opts=shuffled(q.options,q.id);return `<article class="question" id="${e(q.id)}" data-question="${e(q.id)}" data-question-id="${e(q.id)}"><div class="question-top"><span class="eyebrow">QUESTION ${String(q.number).padStart(2,'0')}${q.theme?' · 延伸練習':''}</span><button class="star" type="button" data-bookmark="${e(q.id)}" aria-pressed="${Boolean(bookmarks[q.id])}" aria-label="標記第 ${q.number} 題">${bookmarks[q.id]?'★ 已標記':'☆ 標記'}</button></div><div class="scene"><p class="zh" lang="zh-Hant">${e(q.promptZh)}</p><p class="en" lang="en">${e(q.promptEn)}</p></div>${tools(q.id)}<p class="instruction">哪一句保留情境的意思，也準確用上本課諺語？</p><div class="options">${optionsHtml(q.id,opts)}</div><div class="feedback ${correct(q)?'success':''}" aria-live="polite">${feedback(q.id,opts)}</div><p class="question-id">${e(q.id)}</p></article>`;}
function render(){stopMedia();const g=lesson.guide;let body='';
 if(page===1)body=note('意思','MEANING',g.meaning)+note('實際用法','HEAR IT IN USE',g.model,'model')+tools('model')+`<div class="two">${note('畫面記憶','MENTAL PICTURE',g.picture)}${note('別用錯','USE WITH CARE',g.boundary)}</div>`;
 else if(page===7)body=`<section class="note">${label('使用前，問自己','BEFORE YOU USE IT')}<ol class="checks">${g.checks.map(x=>`<li>${pair(x)}</li>`).join('')}</ol></section>${note('跟讀練習','READ ALOUD',g.readAloud,'model')}${tools('readAloud')}<p class="review-note">先聽，再讀出英文並錄音。錄音權限失敗仍可繼續做題；錄音不會上傳，換頁時會移除。</p>${note('接着試用','PRACTISE',{zh:`下一頁一次列出全部 ${total} 題。可以先選五題，不必依次完成。`,en:`All ${total} items are on the next page. Try any five first; there is no required order.`})}`;
 else if(page===8)body=`<p class="review-note">每題四個英文選項。答錯只顯示該選項的原因，可原地再試；答對後才顯示四項分析。</p><div class="progress">${progressHtml()}</div><p class="review-note">${reviewMode?'試閱進度只保留至本頁關閉或重新載入，不會寫入學生成績。':extra?`原有 ${scored} 題同步至學生成績；${extra} 題延伸練習保留在此帳戶的這部裝置。舊版成績保留，新版進度另按完成題目顯示。`:`本課 ${scored} 題同步至學生成績。`}</p><details><summary>跳至題目（全部 ${total} 題）</summary><div class="jump">${lesson.items.map(q=>`<a href="#${q.id}" data-jump="${q.id}" class="${correct(q)?'done':''}">${q.number}</a>`).join('')}</div></details>`;
 else body=(page===3?`<div class="two">${note('自然場合','WHERE IT FITS',g.where)}${note('語氣提示','TONE',g.tone)}</div>`:'')+(page===6?note('使用界線','USE WITH CARE',g.boundary):'')+guideDecision();
 content.innerHTML=`<article class="page">${heading()}${body}<p data-compass-save-status class="review-note" role="status"></p>${nav()}</article>${page===8?lesson.items.map(question).join(''):''}`;for(const fb of content.querySelectorAll('.decision .feedback'))if(fb.innerHTML.includes('✓'))fb.classList.add('success');
}
function sourceFor(id){if(['model','readAloud'].includes(id))return lesson.guide[id].en;return lesson.items.find(q=>q.id===id)?.promptEn||'';}
function hostFor(id){return [...content.querySelectorAll('[data-audio-host]')].find(h=>h.dataset.audioHost===id);}
function stopMedia(){mediaGeneration++;playback.stop();if(recordingHost?.isConnected){recordingHost.querySelector('[data-record]').textContent='● 錄音練習';recordingHost.querySelector('.audio-status').textContent='';recordingHost.querySelector('audio')?.remove();}if(recorder&&recorder.state!=='inactive')recorder.stop();stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;recordingHost=null;if(recordingURL){URL.revokeObjectURL(recordingURL);recordingURL='';}}
async function record(id){const host=hostFor(id),status=host?.querySelector('.audio-status');if(!host)return;if(recorder?.state==='recording'&&recordingHost===host){recorder.stop();return;}stopMedia();const generation=mediaGeneration;try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('unsupported');const acquired=await navigator.mediaDevices.getUserMedia({audio:true});if(generation!==mediaGeneration||!host.isConnected){acquired.getTracks().forEach(t=>t.stop());return;}stream=acquired;recordingHost=host;const chunks=[];const rec=new MediaRecorder(stream);recorder=rec;let timer;rec.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data);};rec.onstop=()=>{clearTimeout(timer);acquired.getTracks().forEach(t=>t.stop());if(generation!==mediaGeneration||!host.isConnected)return;recordingURL=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));host.querySelector('audio')?.remove();const audio=document.createElement('audio');audio.controls=true;audio.src=recordingURL;audio.setAttribute('aria-label','播放我的錄音');host.append(audio);host.querySelector('[data-record]').textContent='● 重新錄音';status.textContent='錄音已完成，只供本頁播放。';};rec.onerror=()=>{stopMedia();if(host.isConnected){status.textContent='錄音未完成。你仍可繼續練習。';host.querySelector('[data-record]').textContent='● 再試錄音';}};rec.start();host.querySelector('[data-record]').textContent='■ 停止錄音';status.textContent='錄音中…按停止完成（最長 90 秒）。';timer=setTimeout(()=>{if(rec.state==='recording')rec.stop();},90000);}catch{if(generation===mediaGeneration&&host.isConnected){status.textContent='無法使用麥克風。可在瀏覽器允許錄音後再試，或直接繼續練習。';host.querySelector('[data-record]').textContent='● 再試錄音';}}}
content.addEventListener('click',event=>{
 const next=event.target.closest('[href^="#proverb-stage-"]');if(next){event.preventDefault();onNavigate(Number(next.getAttribute('href').split('-').at(-1)));return;} const retry=event.target.closest('[data-retry-save]');if(retry){onRetry();return;} const jump=event.target.closest('[data-jump]');if(jump){event.preventDefault();scrollToProverbQuestion(content.querySelector(`[id="${CSS.escape(jump.dataset.jump)}"]`));return;}
 const star=event.target.closest('[data-bookmark]');if(star){const id=star.dataset.bookmark;bookmarks[id]=!bookmarks[id];star.setAttribute('aria-pressed',String(bookmarks[id]));star.textContent=bookmarks[id]?'★ 已標記':'☆ 標記';save();onBookmark(id);return;}
 const play=event.target.closest('[data-speak]');
 if(play){
  const id=play.dataset.speak,status=hostFor(id)?.querySelector('.audio-status');
  if(!status)return;
  if(recorder?.state==='recording'){recordingHost.querySelector('.audio-status').textContent='請先停止錄音，再播放英文。';return;}
  recordingHost?.querySelector('audio')?.pause();
  playback.play({clip:lesson.kokoro?.[id],text:sourceFor(id),status});
  return;
 }
 const recordButton=event.target.closest('[data-record]');if(recordButton){record(recordButton.dataset.record);return;}
 const button=event.target.closest('[data-choice]');if(!button||button.disabled)return;const id=button.dataset.choice,index=Number(button.dataset.index);const q=lesson.items.find(q=>q.id===id),guide=!q;const opts=shuffled(guide?lesson.guide.choices[page].options:q.options,id);if(!opts[index])return;selections[id]=index;save();const card=button.closest(guide?'.decision':'.question');const complete=opts[index].correct===true;
 // Update only this card's state; preserve its audio, focus, and page position.
 card.querySelectorAll('[data-choice]').forEach((b,i)=>{b.classList.toggle('is-right',complete&&i===index);b.classList.toggle('is-wrong',!complete&&i===index);b.setAttribute('aria-pressed',String(i===index));b.disabled=complete;});const fb=card.querySelector('.feedback');fb.innerHTML=feedback(id,opts);fb.classList.toggle('success',complete);if(page===8){$('.progress').innerHTML=progressHtml();const jumpLink=content.querySelector(`[data-jump="${CSS.escape(id)}"]`);jumpLink?.classList.toggle('done',complete);}onAnswer({id,index,option:opts[index],guide});
},{signal:controller.signal});

render();
return {
 destroy(){controller.abort();stopMedia();},
 status(message,retry=false){const node=$('[data-compass-save-status]');if(node){node.textContent=message;if(retry){const button=document.createElement('button');button.type='button';button.dataset.retrySave='';button.textContent='重試儲存';node.append(' ',button);}}}
};
}
