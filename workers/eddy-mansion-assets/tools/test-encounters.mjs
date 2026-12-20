// Isolated in-memory fixture for real rigs and keyboard / touch routing.
// Neither the test hook nor the preview origin is included in the release.
import {readFileSync as read,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {startBrowser} from './browser.mjs'
import {names} from '../src/tales/deck.js'
mkdirSync('checks',{recursive:true})
const fixture='http://127.0.0.1:8096/'
const readText=p=>read(p,'utf8')
const code=await build({entryPoints:['src/app.js'],minify:true,bundle:true,write:false,format:'iife',define:{REFERENCE_RENDER:'false',MANSION_MEDIA:'{}'},plugins:[{name:'instrument',setup(b){
 b.onLoad({filter:/\/app\.js$/},a=>({contents:readText(a.path).replace(" available=true"," globalThis.review={game,pose,camera,life:game.life,actionsUI,release,mark:()=>dirty=true};available=true")}))
}}]})
const html=readText('src/shell.html').replace('<!--controls-->','<style>'+readText('src/interface.css')+readText('src/living.css')+'</style>').replace('<!--bundle-->','<script defer src="/mansion.js"></script>')
const browser=await startBrowser(),errors=[]
try{
 const page=await browser.newPage({viewport:{width:1120,height:740},hasTouch:true})
 page.on('console',m=>{if(m.type()==='error')console.log('console',m.text().slice(0,230))})
 page.on('requestfailed',r=>console.log(r.url().slice(0,68),r.failure()))
 page.on('pageerror',err=>{console.log(err.message);errors.push(err.message)})
 await page.route('**/*',route=>{
   const u=new URL(route.request().url())
   if(u.href===fixture)return route.fulfill({body:html,contentType:'text/html'})
   if(u.pathname==='/mansion.js')return route.fulfill({body:code.outputFiles[0].text,contentType:'text/javascript'})
   if(u.pathname==='/grand-hall.webp')return route.fulfill({path:'art/grand-hall.webp'})
   if(/^\/(web|v1)\/[a-f0-9]{64}\.[a-z0-9]+$/.test(u.pathname))return route.fulfill({path:'public'+u.pathname,headers:{'access-control-allow-origin':'*'}})
   return route.fulfill({status:204})
 })
 await page.addInitScript(()=>{localStorage.setItem('family.v1.wander','false')})
 await page.goto(fixture,{waitUntil:'domcontentloaded'})
 const shot=name=>page.screenshot({path:'checks/'+name+'.jpg',quality:94})
 const wait=n=>page.waitForTimeout(n)
 await page.waitForSelector('#world[data-complete], #notice:not([hidden])',{timeout:58000,state:'attached'})
 if(await page.locator('#notice').isVisible())throw Error(await page.locator('#notice').innerText())
 console.log('scene ready')
 await wait(800)
 const setup=async(npc,player)=>page.evaluate(async({npc,player})=>{
   const {life,game,pose,mark}=review
   if(life.current.name!==player)await game.choose(player)
   Object.assign(pose,{x:-.79,y:0,z:4.32,pitch:.09,yaw:0})
   let n=0
   for(const r of life.everyone){
     if(r===life.current)continue
     r.rest=null;r.wait=25;r.spin=-1.13;r.route=[];r.goal=null
     Object.assign(r.p,r.name===npc?{x:.85,y:0,z:3.74}:{x:2.6+n++*.8,z:6.5,y:0})
   }
   game.reset(pose);life.current.spin=1.97
   mark()
 },{npc,player})
 const open=page.locator('#friendTalk[open]')
 const press=k=>page.keyboard.press(k)

 for(const [i,npc] of ['Phoebe','Eddy','Noir','Elsie','Celeste'].entries()){
    let player=npc==='Eddy'?'Phoebe':'Eddy'
    await setup(npc,player)
    const button=page.locator('[data-use="talk-'+npc+'"]')
    await button.waitFor({timeout:7800}).catch(async err=>{
      console.log('state',await page.evaluate(n=>{
        const {life,pose,game}=review,r=life.actors.get(n)
        return {current:life.current.name,pose,person:r.p,visible:r.holder.visible,heard:game.canHear(life.current.p,r.p),loaded:!!r.model,status:r.err,near:document.querySelector('#interact').textContent,reason:document.querySelector('#reason').innerText,c:document.body.className}
      },npc))
      await shot('missed');throw err
    })
    await page.waitForFunction(n=>!npcLine.hidden&&npcLine.dataset.friend===n&&npcLine.dataset.kind==='greet',npc,{timeout:15500})
    await wait(375)
    const sample=await page.evaluate(n=>{
       const actor=review.life.actors.get(n),lids=[]
       actor.model.body.traverse(o=>{for(const [k,j] of Object.entries(o.morphTargetDictionary||{}))if(/^Blink\.(100|L|R)$/.test(k))lids.push([k,o.morphTargetInfluences[j]])})
       return [actor.helloEyes,lids.length,Math.min(...lids.map(o=>o[1])),performance.now()-actor.helloAt]
    },npc)
    console.log('Lid sample',npc,sample)
    assert.equal(sample[0],1);assert.ok(sample[1]>0&&sample[2]>.96)
    await shot('hello-'+npc)
    if(i===0&&!process.env.QUICK){
      await page.locator('#npcLine').waitFor({state:'hidden',timeout:4500})
      const [duration,blink]=await page.evaluate(()=>{const r=review.life.actors.get('Phoebe');return [performance.now()-r.helloAt,r.helloEyes]})
      console.log('greeting and blink reset',duration,blink)
      assert.ok(duration>=2900&&duration<3900);assert.equal(blink,0)
      await page.locator('#npcLine[data-kind=think]').waitFor({timeout:17000})
      await shot('thought')
      const center=await page.evaluate(n=>{
        const {life,camera}=review
        const p=life.actors.get(n).model.body.getObjectByName('Head').matrixWorld
        const v=camera.position.clone().setFromMatrixPosition(p).project(camera)
        return [(v.x+1)*innerWidth*.5,(1-v.y)*innerHeight*.5]
      },npc)
      await page.touchscreen.tap(...center)
    }else if(i%2)await button.tap()
    else await press('e')
    await open.waitFor({timeout:3500});await wait(1000)
    await shot('story-'+npc)
    const before=await page.evaluate(()=>[review.pose.x,review.pose.z])
    await press('w')
    assert.equal(await page.locator('#talkWho').innerText(),npc)
    for(let turn=0;turn<4;turn++){
      let choices=await page.locator('.answers button').count()
      if(choices===2)break
      assert.equal(choices,3)
      await press(String(1+(i+turn)%3))
    }
    await page.locator('.farewell').waitFor({timeout:1000})
    assert.deepEqual(await page.evaluate(()=>[review.pose.x,review.pose.z]),before)
    assert.equal(await page.evaluate(()=>review.life.current.name),player)
    await press('1')
    assert.equal(await page.locator('.answers button').count(),3)
    await press('Escape')
    await wait(280)
    assert.equal(await open.count(),0)
    assert.ok(await page.evaluate(()=>review.life.everyone.every(a=>!a.partner)))
    if(i===0&&!process.env.QUICK){
       const input=page.locator('#speech input')
       await input.fill('專屬測試文字ABC');await press('e');await press('Enter')
       assert.equal(await open.count(),0)
       assert.equal(await page.evaluate(()=>JSON.stringify(localStorage).includes('專屬測試文字ABC')),false)
    }
    await page.evaluate(()=>{for(const a of review.life.everyone)if(a!==review.life.current)a.p.z=7.8;review.mark()})
    await wait(300)
    assert.equal(await page.locator('#interact [data-use^="talk-"]').count(),0)
 }
 console.log('All five portraits, proximity, timing, choice, re-open, exit and speech checks passed')
 await page.evaluate(()=>{document.querySelector('#smallTalk').click()})
 await setup('Phoebe','Eddy')
 await wait(450)
 const friend=page.locator('[data-use="talk-Phoebe"]')
 assert.ok(await friend.isVisible())
 assert.equal(await page.locator('#npcLine').isVisible(),false)
 await page.evaluate(()=>{const r=review.life.actors.get('Phoebe');r.p.y=4.5})
 await wait(320);assert.equal(await friend.count(),0)
 await page.evaluate(()=>{const r=review.life.actors.get('Phoebe');r.p.y=0;review.life.toggle('company',false)})
 await wait(320);assert.equal(await friend.count(),0)
 await page.evaluate(()=>{review.life.toggle('company',true)})
 await setup('Phoebe','Eddy')
 await page.evaluate(()=>{
   const {game,life,pose,mark}=review
   Object.assign(pose,{x:-10.52,y:0,z:3.24});game.reset(pose)
   Object.assign(life.actors.get('Phoebe').p,{x:-11.78,y:0,z:3.00})
   mark()
 })
 await friend.waitFor({timeout:9000})
 await press('q')
 await page.locator('#nearby[open]').waitFor({timeout:2000})
 const list=await page.locator('#nearby [data-choice]').allInnerTexts()
 console.log('book and resident',list)
 assert.ok(list.some(s=>s.includes('聊天'))&&list.some(s=>s.includes('study book')))
 await press('Escape')
 await page.evaluate(()=>{
   const {life,pose,game,mark}=review
   const r=life.actors.get('Phoebe'),s=life.points.find(s=>s.bed&&s.entry)
   Object.assign(r.p,s.entry)
   r.rest={seat:s,mount:1,sleep:1,goal:'sleep',time:10}
   Object.assign(pose,r.p);game.reset(pose)
   mark()
 })
 await wait(1000);assert.equal(await friend.count(),0)
 assert.deepEqual(errors,[])
 console.log('Muted, hidden, other floor, book coexistence, sleep passed')
}finally{await browser.close()}
