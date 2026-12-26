import {courses} from '../../eddy-review/history.mjs'
import {examples} from '../../eddy-review/sample.mjs'
import {deal,flashVariants,writingVariants,norm} from '../../eddy-review/questions.mjs'
import {highlights} from '../../eddy-review/insights.mjs'
import {unpack} from '../../eddy-review/decode.mjs'
const {total,parts,index}=window.LIBRARY
const $=id=>document.getElementById(id)
const escape=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fmt=n=>n.toLocaleString('en-US')
const rows=index.map((o,i)=>({...o,i,search:norm(o.title+' '+o.u)}))
const writing=examples.map(([original,model,comment],i)=>({original,model,comment,id:'example-'+i}))
const flags=new Map(),cache=new Map()
const subject=$('subject'),search=$('search'),list=$('lessons'),dialog=$('dialog'),card=$('card')
let visible=[],current=null,itemNumber=0,variant=0,question=null,forms=[],ticket=0,itemId,done=false
async function load(part){
  if(!cache.has(part)){
    const compressed=Uint8Array.from(atob(parts[part]),x=>x.charCodeAt(0))
    cache.set(part,unpack(compressed))
    if(cache.size>6)cache.delete(cache.keys().next().value)
  }
  return cache.get(part)
}
async function read(row,i){
  const {s,u,part}=row
  if(s==='writing')return [writing[i].id,writingVariants(writing[i],writing)]
  const lesson=(await load(part))[s+'/'+u]
  if(s==='flash'){
    const pool=lesson.items.slice(0,100).map(([front,meaning])=>({front,meaning}))
    const [front,meaning,example,details]=lesson.items[i]
    return ['card-'+(i+1),flashVariants({front,meaning,example,details},pool,u+'/'+i)]
  }
  const id=Object.keys(lesson.items)[i]
  return [id,lesson.items[id]]
}
function locate(row,scroll){
  const old=list.querySelector('[aria-pressed=true]')
  if(old)old.setAttribute('aria-pressed','false')
  const target=list.querySelector('[data-row="'+row.i+'"]')
  if(!target)return
  target.setAttribute('aria-pressed','true')
  if(scroll)list.scrollTop+=target.getBoundingClientRect().top-list.getBoundingClientRect().top-20
}
function filter(){
  const terms=norm(search.value).split(' ').filter(Boolean)
  visible=rows.filter(x=>x.s===subject.value&&terms.every(t=>x.search.includes(t)))
  const hits=visible.reduce((n,x)=>n+x.count,0)
  $('matches').textContent=fmt(visible.length)+' 個課題 · '+fmt(hits)+' 題'
  list.innerHTML=visible.map(r=>`<button data-row="${r.i}" aria-pressed="${r===current}"><span>${escape(r.title)}</span><small>${escape(r.u.length<=16?r.u+' · ':'')}${r.count} 題</small></button>`).join('')||'<p class="desc">沒有相符課題，請試試其他關鍵字。</p>'
  $('random').disabled=!hits
  list.scrollTop=0
}
function disable(value){
  for(const id of ['number','prev','next','reveal','mark'])$(id).disabled=value
}
function address(){return JSON.stringify([current.s,current.u,itemId,variant])}
function badge(){
  $('counter').textContent=flags.size
  const flagged=flags.has(address())
  $('mark').classList.toggle('active',flagged)
  $('mark').textContent=flagged?'⚑　已標記 · 編輯':'⚑　標記待覆核'
}
function render(v){
  variant=v;done=false
  question=deal(forms[v])
  const q=question
  $('variants').innerHTML=forms.map((_,i)=>`<button data-variant="${i}" aria-pressed="${i===v}">題型 ${i+1}</button>`).join('')
  $('itemId').textContent=itemId
  card.innerHTML=`<p id="task">${escape(q.task)}</p><h3>${highlights(q.prompt,q.highlight,escape)}</h3>
    ${q.cue?'<p class="cue">'+escape(q.cue)+'</p>':''}
    ${q.hint?'<details><summary>顯示提示</summary>'+escape(q.hint)+'</details>':''}
    <div class="picks">${q.choices.map((c,i)=>`<button data-pick="${i}"><b>${String.fromCharCode(65+i)}</b><span>${escape(c)}</span></button>`).join('')}</div>`
  $('reveal').textContent='查看答案'
  disable(false);badge()
}
async function open(row,i=0,v=0,scroll=true){
  if(!row)return
  if(row.s!==subject.value||!visible.includes(row)){
    subject.value=row.s;search.value='';filter()
  }
  const stamp=++ticket
  current=row;itemNumber=Math.max(0,Math.min(Math.trunc(i)||0,row.count-1))
  disable(true);question=null;forms=[]
  locate(row,scroll)
  $('lessonName').textContent=row.title
  $('subjectName').textContent=courses[row.s][1]+' · '+courses[row.s][0]
  $('unit').textContent=row.u
  $('count').textContent='/ '+row.count
  $('number').value=itemNumber+1;$('number').max=row.count
  $('variants').innerHTML='';$('itemId').textContent=''
  card.textContent='載入中…'
  try{
    const [id,list]=await read(row,itemNumber)
    if(ticket!==stamp)return
    forms=list;itemId=id
    render(v===-1?Math.floor(Math.random()*forms.length):Math.min(v,forms.length-1))
  }catch(e){
    if(ticket!==stamp)return
    console.error('Lesson error',row.s,row.u,e.message)
    card.textContent='題目未能開啟。請使用支援 gzip 解壓縮的新版本瀏覽器。'
  }
}
function reveal(pick=null){
  if(!question||done)return
  const q=question
  done=true
  for(const [i,b] of card.querySelectorAll('.picks button').entries()){
    b.disabled=true
    if(i===q.correct||i===pick){
      b.classList.add(i===q.correct?'yes':'no')
      b.insertAdjacentHTML('beforeend',i===q.correct?'<strong>✓</strong>':'<strong>✕</strong>')
    }
  }
  const reasons=[...new Set([q.reasons[pick],q.reasons[q.correct],q.explain].filter(Boolean))]
  card.insertAdjacentHTML('beforeend',`<div class="rationale"><strong>${pick===q.correct?'答對了！':'正確答案 · '+String.fromCharCode(65+q.correct)}</strong>${reasons.map(t=>'<p>'+escape(t)+'</p>').join('')}</div>`)
  $('reveal').textContent='重新作答'
}
function step(d){
  if(!current||!question)return
  const i=itemNumber+d
  if(i>=0&&i<current.count){void open(current,i,0,false);return}
  const j=visible.indexOf(current)
  const row=visible.length?visible[(j+d+visible.length)%visible.length]:current
  void open(row,d<0?row.count-1:0)
}
function random(){
  let n=Math.floor(Math.random()*visible.reduce((sum,x)=>sum+x.count,0))
  for(const row of visible){
    if(n<row.count){void open(row,n,-1);return}
    n-=row.count
  }
}
function popup(title,markup){
  $('details').innerHTML='<h2>'+escape(title)+'</h2>'+markup
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
function mark(){
  if(!question)return
  const key=address(),old=flags.get(key)
  popup('標記待覆核',`<p>${escape(question.prompt)}</p><textarea id="note" maxlength="1600" rows="4" placeholder="例如有兩個選項都合理，或題目需要更多上下文。" aria-label="覆核備註">${escape(old?.note)}</textarea><div class="row">${old?'<button id="unflag">取消標記</button>':'<span></span>'}<button id="save" class="primary">儲存標記</button></div>`)
  if(old)$('unflag').onclick=()=>{flags.delete(key);dialog.close();badge()}
  $('note').focus()
  $('save').onclick=()=>{
    const q=forms[variant]
    flags.set(key,{source:current.s,unit:current.u,title:current.title,item:itemId,position:itemNumber+1,variant:variant+1,
      task:q.task,prompt:q.prompt,context:q.cue||'',key:q.choices[0],choices:q.choices,note:$('note').value.trim()})
    dialog.close();badge()
  }
}
function report(){
  const flagged=[...flags.values()]
  popup('待覆核 · '+flags.size,`<p class="desc">${flags.size?'匯出檔案包含課題、題目、答案及你的備註。關閉視窗前請儲存。':'遇上有疑問的題目，可按「標記待覆核」並加入備註。'}</p>
    <div class="choices"><button class="primary" id="export" ${flags.size?'':'disabled'}>匯出覆核清單</button><button id="import">載入清單</button><input type="file" id="file" accept="application/json,.json" hidden></div>
    <p id="info" role="status" class="desc"></p>${flagged.map((x,i)=>`<button class="reported" data-view="${i}"><small>${escape(x.title)} · ${x.position} · 題型 ${x.variant}</small>${escape(x.prompt)}<br>${escape(x.note)}</button>`).join('')}`)
  for(const b of dialog.querySelectorAll('[data-view]'))b.onclick=()=>{
    const r=flagged[Number(b.dataset.view)]
    dialog.close();void open(rows.find(x=>x.s===r.source&&x.u===r.unit),r.position-1,r.variant-1)
  }
  $('export').onclick=()=>{
    const body=JSON.stringify({format:'eddy-editorial-1',items:flagged},null,2)
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([body],{type:'application/json'}))
    a.download='Eddy-Review-'+new Date().toISOString().slice(0,10)+'.json'
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
  }
  $('import').onclick=()=>$('file').click()
  $('file').onchange=async e=>{
    const file=e.target.files[0]
    if(!file)return
    const info=$('info')
    try{
      if(file.size>5000000)throw Error()
      const doc=JSON.parse(await file.text())
      if(doc.format!=='eddy-editorial-1'||!Array.isArray(doc.items)||doc.items.length>2500)throw Error()
      let failed=0
      const add=new Map()
      for(const x of doc.items){
        const row=rows.find(r=>r.s===x?.source&&r.u===x.unit)
        if(!row||!Number.isInteger(x.position)||x.position>row.count||x.position<1||!Number.isInteger(x.variant)||x.variant<1){failed++;continue}
        const [id,items]=await read(row,x.position-1),q=items[x.variant-1]
        if(id!==x.item||!q||q.prompt!==x.prompt||q.choices[0]!==x.key){failed++;continue}
        add.set(JSON.stringify([row.s,row.u,id,x.variant-1]),{source:row.s,unit:row.u,title:row.title,item:id,position:x.position,variant:x.variant,task:q.task,prompt:q.prompt,context:q.cue||'',key:q.choices[0],choices:q.choices,note:String(x.note||'').slice(0,1600)})
      }
      for(const [k,v] of add)if(!flags.has(k))flags.set(k,v)
      badge()
      if(!dialog.open||!info.isConnected)return
      report();$('info').textContent='已核對 '+add.size+' 筆 · 未能配對 '+failed+' 筆'
    }catch{info.textContent='未能讀取此覆核清單。'}
  }
}
subject.innerHTML=Object.entries(courses).map(([key,[en,zh]])=>`<option value="${key}">${zh} · ${en}</option>`).join('')
$('size').textContent=fmt(total)+' 道原題 · '+fmt(rows.length-1)+' 個課題'
subject.onchange=()=>{search.value='';filter();void open(visible[0])}
search.oninput=()=>{filter();if(visible.length&&!visible.includes(current))void open(visible[0])}
list.onclick=e=>{const b=e.target.closest('[data-row]');if(b)void open(rows[Number(b.dataset.row)],0,0,false)}
$('variants').onclick=e=>{const b=e.target.closest('[data-variant]');if(b&&question)render(Number(b.dataset.variant))}
$('number').onchange=e=>void open(current,Number(e.target.value)-1,0,false)
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1)
$('random').onclick=random
$('reveal').onclick=()=>done?render(variant):reveal()
card.onclick=e=>{const b=e.target.closest('[data-pick]');if(b)reveal(Number(b.dataset.pick))}
$('mark').onclick=mark;$('reports').onclick=report;$('close').onclick=()=>dialog.close()
document.addEventListener('keydown',e=>{
  if(dialog.open||e.metaKey||e.ctrlKey||e.altKey||e.repeat||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
  if(e.key==='ArrowRight')step(1)
  if(e.key==='ArrowLeft')step(-1)
  if(/^[1-4]$/.test(e.key)&&Number(e.key)<=question?.choices.length)reveal(Number(e.key)-1)
})
subject.value='idioms'
filter();void open(visible[0])
