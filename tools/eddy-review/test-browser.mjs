import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
const library=fs.readFileSync(process.env.EDDY_SUPABASE_JS||'../supabase-client.js')
assert.equal(createHash('sha384').update(library).digest('base64'),'M65KxMm/JqBppck6onbmAgPVMBHrmPCf1L17Q+71EcvI9/VVI8j5cqoxQf6lj6h2')
const base=process.env.EDDY_TEST_URL||'http://127.0.0.1:8946'
assert.equal(new URL(base).hostname,'127.0.0.1')
const browser=await chromium.launch({args:['--disable-webgl']})
const index=JSON.parse(gunzipSync(fs.readFileSync('workers/edmund-eddy-review-bank/public/bank/catalog.bin'))).sources
const stamp=new Date().toISOString()
const user={role:'student',id:crypto.randomUUID(),name:'Test A',session_token:crypto.randomUUID(),access:{'business-english':true}}
const second={...user,id:crypto.randomUUID(),name:'Test B',session_token:crypto.randomUUID()}
const owner=t=>t===user.session_token?user:t===second.session_token?second:null
const sessions=new Map(),calls=new Set(),requests=[],pageErrors=[]
const answer=(module,question)=>({kind:'answer',module,question,at:stamp,correct:true,choice:'answer'})
const data=JSON.parse(gunzipSync(fs.readFileSync('workers/edmund-eddy-review-bank/public/bank/'+Object.values(index.flash)[0].part+'.bin')))
const unit=Object.keys(index.flash)[0]
const deck=data['flash/'+unit].items
let offline=false
function rpc(name,p,headers) {
  calls.add(name)
  const student=owner(p.p_token)
  if(name==='flashcard_student_login')return [user,second].filter(x=>x.name===p.p_name&&p.p_password==='test-only')
  if(name==='flashcard_student_session_profile')return student?[student]:[]
  if(name==='schedule_student_get_week')return {entries:[],metrics:{weekGoals:10,weekCompleted:4},capacities:{}}
  if(name==='eddy_review_sync'){
    if(offline)return undefined
    if(!student)throw Error('bad identity')
    let items=sessions.get(student.id)||[]
    for(const event of p.p_events){
      assert.deepEqual(Object.keys(event).sort(),['at','id','item','ok','run','source','variant'])
      if(!items.some(x=>x.id===event.id))items.push({...event,seq:items.length+1})
    }
    sessions.set(student.id,items)
    return items.filter(e=>e.seq>p.p_after)
  }
  if(name==='flashcard_student_get_state_v2')return [{key:'edmundFlashcardAttempts',value:[{studentName:user.name,deckId:unit,cardOutcomes:deck.slice(0,6).map(([front,meaning],i)=>({front,meaning,index:i,status:'green',answeredAt:Date.now()}))}]}]
  if(name==='common_expression_student_snapshot')return {states:[],questionActivity:[{lessonId:'common-expression-01',questionId:'ce01-q01',completedAt:stamp}]}
  if(name==='synonyms_important_list')return Number(p.offset)>0?[]:[{question_key:'1-1',attempts:1,last_correct:false,updated_at:stamp}]
  if(name==='polysemy_lab_modules_sync')return {events:[answer('show','depict-1')]}
  if(name==='natural_english_modules_sync')return {events:[answer('scoop','spot'),answer('advanced-native-001','advanced-native-001-v1-audio')]}
  if(name==='eddy_review_writing')return [{unit:'writing',id:'fragment/1',original:'We discussed about the exam.',model:'We discussed the exam yesterday afternoon.',at:stamp}]
  return []
}
const page=await browser.newPage({viewport:{width:1280,height:900},serviceWorkers:'block'})
page.setDefaultTimeout(6500)
page.on('pageerror',e=>{console.log('page error',e.message);pageErrors.push(e.message)})
page.on('response',r=>{if(r.status()>=400&&r.url().includes('8946')&&/\.m?js(?:\?|$)/.test(r.url()))console.log('missing',r.url().split('/').at(-1))})
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url()),h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST,GET,OPTIONS'}
  if(url.origin===base)return route.continue()
  if(req.method()==='OPTIONS')return route.fulfill({status:200,headers:h,body:''})
  if(url.host==='cdn.jsdelivr.net'&&url.pathname.endsWith('/supabase.js'))return route.fulfill({headers:h,contentType:'text/javascript',body:library})
  if(url.pathname==='/auth/v1/signup'){
    const uid=crypto.randomUUID()
    return route.fulfill({headers:h,json:{access_token:'mock.token.only',refresh_token:'mock',expires_in:3600,token_type:'bearer',user:{id:uid,role:'authenticated'}}})
  }
  if(url.pathname.startsWith('/auth/v1/'))return route.fulfill({headers:h,json:{}})
  if(url.pathname.startsWith('/rest/v1/rpc/')){
    const p={...req.postDataJSON(),...Object.fromEntries(url.searchParams)}
    const name=url.pathname.split('/').pop()
    if(name==='flashcard_student_get_state_v2')assert.equal(p.key,'eq.edmundFlashcardAttempts')
    const json=rpc(name,p,req.headers())
    return route.fulfill({headers:h,status:json===undefined?404:200,json:json??{code:'PGRST202',message:'service unavailable'}})
  }
  if(url.pathname==='/v1/attempts'){
    assert.ok(owner(req.headers().authorization.slice(7)))
    const [source,lid]=url.hostname.includes('idiom')?['idioms','idiom-01']:url.hostname.includes('proverb')?['proverbs','proverb-01']:['sentence','ss1']
    const num=Number(url.searchParams.get('page'));requests.push([source,num])
    return route.fulfill({headers:h,json:{attempts:[{id:source+num,lessonId:lid,updatedAt:stamp,result:{correctIds:[lid+'-q0'+num]}}],hasMore:num===1}})
  }
  return route.fulfill({status:404,headers:h,body:''})
})
const click=a=>page.locator('[data-action="'+a+'"]').click()
try{
  // A genuine schedule render with a simulated authenticated account, no external service calls.
  await page.addInitScript(({user})=>{
    if(location.pathname==='/schedule-system.html'&&!sessionStorage.getItem('initialized')){
      const {id,role,name,session_token:token}=user
      sessionStorage.setItem('initialized','1')
      sessionStorage.setItem('edmund-universal-student-session-v1',JSON.stringify({id,role,name,token}))
      sessionStorage.setItem('edmund-schedule-session-v1',JSON.stringify({id,role,name,studentToken:token}))
    }
  },{user})
  await page.goto(base+'/schedule-system.html?week=2026-12-21')
  const entry=page.locator('[data-eddy-review]')
  await entry.waitFor({state:'visible'})
  assert.equal(await entry.getAttribute('href'),'eddy-review.html?week=2026-12-21')
  await page.waitForTimeout(600)
  for(let k=0;k<4;k++){
    const popup=page.locator('button.eddy-first-question-dismiss:visible').first()
    if(!await popup.count())break
    await popup.click();await page.waitForTimeout(300)
  }
  if(process.env.EDDY_SNAP)await entry.screenshot({path:'../entry.jpg'})
  await entry.click()
  await page.waitForURL(/eddy-review\.html/)
  await page.locator('[data-action=begin]').waitFor()
  console.log('linked',await page.locator('.subtitle').innerText(),[...calls].join(' '))
  assert.match(await page.locator('.subtitle').innerText(),/10 個/)
  assert.equal(requests.length,6)
  assert.equal(await page.locator('#profile').innerText(),user.name)
  assert.equal(await page.locator('#back').getAttribute('href'),base+'/schedule-system.html?week=2026-12-21')
  await click('begin')
  const topics=new Set()
  for(let i=0;i<10;i++){
    await page.locator('[data-pick="0"]').waitFor()
    topics.add(await page.locator('.pill').innerText())
    await page.keyboard.press('1')
    assert.equal(await page.locator('.answer.right').count(),1)
    await click('next')
  }
  await page.waitForSelector('.result')
  assert.equal(topics.size,10)
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('已同步'))
  assert.equal(sessions.get(user.id).length,10)
  await click('home');await click('choose');await click('all')
  await page.locator('[data-source=writing]').click();await click('apply')
  await click('begin');await page.waitForSelector('.prompt')
  assert.match(await page.locator('.pill').innerText(),/Writing Advice/)
  offline=true
  await page.keyboard.press('A')
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('等待同步'))
  offline=false
  await page.reload();await page.waitForSelector('[data-action=begin]')
  assert.equal(sessions.get(user.id).length,11)
  await page.click('#stats')
  assert.equal(await page.locator('.grid3 b').first().innerText(),'11')
  await page.keyboard.press('Escape')
  await page.click('#profile');await click('logout')
  await page.fill('[name=name]',second.name);await page.fill('[name=password]','test-only')
  await page.click('#login button[type=submit]')
  await page.waitForSelector('[data-action=begin]')
  await page.click('#stats')
  assert.equal(await page.locator('.grid3 b').first().innerText(),'0')
  assert.equal(sessions.get(second.id).length,0)
  assert.deepEqual(pageErrors,[])
  console.log('Browser integration passed · all ten subjects, read pagination, login, mixed round, retry sync, account isolation.')
} catch(e){
  console.log('Location',page.url(),'page', (await page.locator('body').innerText()).slice(0,440),'calls',[...calls])
  throw e
}finally{await browser.close()}
