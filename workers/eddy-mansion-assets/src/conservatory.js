import * as T from 'three'
import {seat} from './model.js'
import {here,local,box,face,cyl,line,frame,emit,start,solid,flush,source,halo,windowPane,panels,lintel,arc,column} from './model.js'
import {pi,tau,sin,cos,both,seed,shape,surface,turned,bead,hoop,strand,flower,moulding,object,picture,bracket,cream,stone,ivory,sand,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {lustre,disk,ceilingPrint,overhead} from './decor.js'
import {tea} from './tableware.js'
import {bouquet} from './reception.js'
import {cushion} from './upholstery.js'
const green='3a53430',copper='9167403',cane='9860391',reed='c491521',oiled='6c39221'
const x=13.8,z=-11.2,N=13

// The midrib, camber and taper are continuous across a blade. A turned-down
// tip and independent twist keep the plants legible from both sides.
function leaf(x,y,z,yaw,rise,len,w,fold,k,detail=false){
 here(x,y,z,yaw,()=>{
   const pt=(u,v)=>{
     const a=u*2-1,t=pi*v
     const breadth=w*Math.pow(Math.max(0,sin(t)),.731)*(.863+.177*v)
     let d=sin(v*fold)*.071*len,flute=.012*cos(30*v+fold)*a*a
     let dip=fold*.117*v*v
     const h=a*breadth*sin(fold*v)*.443+Math.abs(a)*.223*breadth+flute
     return [d+a*breadth,len*(rise*v+sin(t)*.218-dip)+h,len*v*(1-rise*.379)+a*.045*sin(t)]
   }
   for(let rev of [false,true])shape(surface(4,detail?9:6,pt,rev),k)
   if(detail)strand(Array.from({length:8},(_,j)=>pt(.5,j/7)),.0039,'98a7570',8,4)
 })
}
function fern(x,y,z,angle,length,rise,colour){
 here(x,y,z,angle,()=>{
   const stem=t=>[.062*sin(t*3.01),rise*t+.247*sin(t*pi),length*t]
   strand(Array.from({length:9},(_,j)=>stem(j/8)),.0065,'7380430',10,5)
   for(let i=0;i<11;i++){
     const t=(i+.99)/12.54,[a,b,c]=stem(t),size=.181*length*(.52+.78*sin(t*pi))
     for(let s of both){
       const blade=(u,v)=>[a+s*size*v,b+.08*sin(v*2+t)-.115*v*v,c+.096*v+.035*(u-.5)*sin(v*pi)]
       const g=surface(1,3,blade)
       const idx=g.index
       const rev=Array.from(idx.array).reverse()
       g.setIndex([...idx.array,...rev])
       shape(g,colour)
     }
   }
 })
}
function flora(index){
 const rand=seed(index*310+553),palette=['b9cf9b114','638469114','b7ce71114','b0b975114','76996f114','90b560114']
 const height=index===6?.59:.578+rand()*.716+(index%3===0?.31:0)
 for(let stem=0;stem<4;stem++){
   let X=(rand()-.5)*.792,Z=rand()*.309,Y=(stem===1?1:.228+.54*rand())*height
   const spine=[[0,0,0],[X*.25,.24*Y,Z*.5],[X*.52,Y*.756,Z*.87],[X,Y,Z]]
   strand(spine,.017,'4153340',7,5)
   for(let j=0;j<7;j++){
     let t=j/9+.332,a=j*2.4+index+rand()*.24
     const L=(.482+rand()*.333)*(stem===1?1:.71),W=(.15+rand()*.17)*L
     leaf(X*t,Y*t,Z*t,a,.209+rand()*.891,L,W,.608+rand()*2.253,palette[Math.floor(rand()*palette.length)],stem===1)
   }
 }
 // Trailing plants spill unevenly across the planter's marble edge.
 for(let j=0;j<9;j++){
   let a=(rand()-.5)*2.671
   leaf(a*.301,.11+rand()*.222,.191,a,-.199,.348+rand()*.36,.084,rand()*3.141,palette[j%4])
 }
 if(index!==6){
   for(let i=0;i<3;i++)fern((i-1)*.223,.202,.081,(i-1)*.768+.104*rand(),.65+rand()*.282,-.157+rand()*.473,i%2?'7290470':'5169380')
 }
 if(index===2||index===9||index===11){
   const h=1.723+rand()*.23
   strand([[.008,0,0],[.102,.479,0],[.075,1.041,0],[-.087,h,0]],.022,'6255331',12)
   for(let j=0;j<8;j++)fern(-.08,h,0,(j-4)*.55,.773+rand()*.253,rand()*.981-.307,j%2?'536c390':'425b330')
 }
 if(index%3===2){
   for(let j=0;j<3;j++){
     let h=.397+rand()*.423,a=rand()*.541-.263
     strand([[0,0,0],[a*.69,h*.783,.255],[a,h,.356]],.007,'4c5b2a0',6,4)
     for(let n=0;n<6;n++)local(a,h,.351,-.63,0,tau*n/6,()=>{
       bead(0,.052,0,.032,j===1?'fff2ca12':'c0535212',1.946,7)
     })
     bead(a,h,.386,.034,'c68b3912')
   }
 }
}
function bay(index){
 const angle=(index+.5)*pi/N,w=2*5*Math.sin(pi/(2*N)),R=5*Math.cos(pi/(2*N))
 here(R*cos(angle),0,-R*sin(angle),angle-pi/2,()=>{
   box(0,.374,0,w+.093,.756,.18,stone)
   box(0,2.359,-.102,w+.071,3.575,.087,'fafbfc8')
   box(0,4.488,-.015,w+.043,.932,.244,cream)
   windowPane(w-.111,.723,3.544,.532,.041,false,2)
   for(let i of both){
     box(i*(w/2-.028),2.393,.159,.078,3.395,.125,green)
     cyl(i*(w/2-.027),2.396,.226,.011,3.319,bronze,1,9)
   }
   for(let j=0;j<5;j++){
     let a=(j-2)*.201
     line([a-.09,3.414,.201],[a,3.292,.201],.009,bronze)
     line([a+.09,3.414,.201],[a,3.292,.201],.009,bronze)
     hoop(a,3.387,.211,.046,.068,.007,green,false,12)
   }
   box(0,3.279,.183,w,.023,.047,green)
   for(let [y,h,d,k] of [[4.132,.093,.145,gold],[4.206,.033,.19,green],[4.437,.388,.11,sand],[4.681,.166,.237,green],[4.791,.053,.25,bronze],[4.917,.229,.149,cream]]){
     box(0,y,.166,w+.097,h,d,k)
   }
   face(0,4.428,.237,w+.039,.302,'ffffff111')
   for(let a of both)flower(a*.512,4.428,.267,.066,bronze,7)
   const w2=w*.884
   solid(0,.578,w2,.878)
   for(let [y,h,wd,d,k] of [[.094,.189,.02,.808,sand],[.241,.249,0,.803,stone],[.389,.069,.016,.91,bronze],[.466,.108,.05,.913,stone]]){
     box(0,y,.477,w2+wd,h,d,k)
   }
   box(0,.49,.498,w2-.054,.115,.708,dark)
   frame(0,.253,.899,w2-.111,.198,.022,.026,bronze)
   flower(0,.261,.922,.091,bronze,7)
   here(0,.53,.564,0,()=>flora(index))
   if(index%2===0)source(0,2.714,.72,3.338,1,.912)
 })
}
function plinth(){
 here(0,0,-3.675,0,()=>{
   solid(0,0,1.009,.889)
   box(0,.121,0,.944,.247,.843,stone)
   box(0,.282,0,.861,.112,.787,ivory)
   turned(0,.306,0,.413,.928,stone,[[1,0],[.963,.071],[.77,.127],[.827,.166],[.754,.239],[.749,.806],[.847,.884],[.857,.932],[1,1]],48)
   for(let i=0;i<22;i++){
     const t=i*tau/22
     cyl(.307*cos(t),.794,.307*sin(t),.028,.581,ivory,1,9)
   }
   for(let y of [.223,.464,1.124,1.254])hoop(0,y,0,y<.4||y>1.2?.39:.342,y<.4||y>1.2?.39:.342,.012,gold,true,44)
   cyl(0,1.294,0,.456,.116,stone,1,44)
   object('marble_bust_01',0,1.344,0,1.274,-.05)
   source(0,2.302,1.175,1.648,2)
 })
}
// Bentwood tea chairs with a laced oval panel, bound cane legs and curved arms.
function bentwood(x,z,angle){
 here(x,0,z,angle,()=>{
   seat('tea chair',0,.54,.06)
   solid(0,0,.606,.61)
   for(let i of both)for(let j of both){
     strand([[.293*i,.029,j*.293],[.249*i,.147,j*.24],[.223*i,.338,j*.216],[.219*i,.473,j*.227]],.026,oiled,12,7)
     cyl(i*.293,.037,j*.293,.027,.05,bronze,1,10)
     for(let n=0;n<4;n++)hoop(.225*i,.343+n*.013,j*.22,.027,.027,.004,reed,true,10)
   }
   hoop(0,.263,0,.317,.317,.017,cane,true,36)
   for(let i of both){
     strand([[.245*i,.44,-.255],[.289*i,.682,-.293],[.247*i,1.027,-.321],[0,1.159,-.332]],.025,cane,18,8)
     strand([[.253*i,.429,.205],[.326*i,.686,.211],[.348*i,.74,-.075],[.271*i,.859,-.281]],.023,cane,21,8)
     here(.284*i,.558,.134,pi*.5,()=>hoop(0,0,0,.101,.129,.014,cane,false,22))
   }
   local(0,.874,-.298,-.126,0,0,()=>{
     for(let [r,h,t,k] of [[.262,.308,.021,oiled],[.209,.25,.011,cane],[.183,.214,.009,reed]])hoop(0,0,0,r,h,t,k,false,32)
     for(let j=0;j<22;j++){
       let a=j*tau/22
       strand([[.209*cos(a),.25*sin(a),0],[.238*cos(a+.059),.282*sin(a+.059),-.014],[.262*cos(a+.125),.308*sin(a+.125),0]],.009,cane,6,5)
     }
     for(let i=-9;i<=9;i++)for(let s of both){
       const c=i/10,r=Math.sqrt(1-c*c)
       const at=t=>[.183*(t*r-c*s)*.707,.214*(c+t*r*s)*.707,.003*s]
       line(at(-1),at(1),.0045,cane)
     }
     flower(0,.272,.015,.066,bronze)
   })
   cyl(0,.44,0,.329,.075,oiled,1,42)
   turned(0,.467,0,.33,.079,'d4bb81117',[[.83,0],[.99,.19],[1,.568],[.92,.894],[.746,.979],[0,1]],40)
   hoop(0,.495,0,.331,.331,.008,cane,true,40)
 })
}
function breakfast(){
 here(0,0,-.638,0,()=>{
   solid(0,0,1.32,1.328)
   for(let j=0;j<4;j++)here(0,0,0,pi*.25+j*pi/2,()=>{
     strand([[.473,.024,0],[.399,.131,0],[.198,.299,0],[.168,.508,0],[.414,.728,0]],.031,oiled,21,8)
     strand([[.178,.369,0],[.337,.439,0],[.327,.57,0],[.281,.527,0]],.018,cane,14,6)
     bead(.47,.043,0,.043,bronze)

   })
   for(let j of [0,1,2,3]){
     let t=(j+.5)*pi/2
     bentwood(1.454*sin(t),1.454*cos(t),t+pi)
   }
   hoop(0,.36,0,.219,.22,.025,cane,true,32)
   turned(0,.25,0,.081,.474,cane,'baluster')
   cyl(0,.711,0,.666,.071,wood,1.073,56)
   cyl(0,.757,0,.76,.036,bronze,1,64)
   cyl(0,.789,0,.765,.032,stone,1,72)
   face(0,.806,0,1.529,1.529,'fef5e7141',true)
   for(let r of [.724,.661])hoop(0,.805,0,r,r,.006,gold,true,72)
   tea(0,.81,0)
 })
}


function fanVault(){
 const pos=(a,r)=>[r*cos(a),4.638+1.319*cos(.31416*r),-r*sin(a)]
 for(let i=0;i<N;i++){
   const fn=(u,v)=>pos(pi*(i+u)/N,.299+4.71*v)
   shape(surface(12,31,fn),i%2?'fff3cf110':'fffbea118')
 }
 for(let i=0;i<=N;i++){
   let a=pi*i/N
   const rib=Array.from({length:23},(_,j)=>pos(a,.189+j*4.816/22))
   strand(rib,.058,cream,32,9)
   strand(rib.map(p=>[p[0],p[1]-.056,p[2]]),.012,gold,34,6)
 }
 for(const r of [1.111,2.875,4.447]){
   const rib=Array.from({length:54},(_,j)=>pos(pi*j/53,r))
   strand(rib,.048,ivory,58)
   strand(rib.map(p=>[p[0],p[1]-.046,p[2]]),.009,gold,61)
 }
 // A glazed half dome ends against a carved entablature over the entrance.
 box(0,5.475,.041,10.029,1.319,.123,'d8c19b0')
 box(0,4.91,1.35,10.059,.14,2.727,cream)
 for(let y of [4.701,4.776,4.816])box(0,y,.152,9.971,.058,.302,y===4.776?gold:wood)
 for(let i=-2;i<=2;i++){
   ceilingPrint(i*1.912,4.817,1.382,1.851,1.994,'ffffff110')
   overhead(i*1.912,4.742,1.382,1.911,2.05,.071,.113,stone)
 }
 box(0,4.728,2.426,9.952,.096,.114,gold)
 cyl(0,5.899,0,.416,.134,cream,1,42)
 lustre(0,5.887,0,3.031,1.023,'crystal',8)
 source(0,3.801,-1.284,3.71,3)
}
export function garden(){
 start('garden',[8.8,18.8,-16.2,-8.5],0,6.18)
 here(x,0,z,0,()=>{
   box(0,-.089,-1.142,10.031,.169,7.7,stone)
   face(0,.004,-1.166,10,7.654,'ffffff115',true)
   for(let j=0;j<N;j++)bay(j)
   for(const i of both){
     here(-i*5,0,1.35,i*pi/2,()=>{
       panels(-1.35,1.35,4.919,cream,cream,'plain')
       windowPane(2.092,.69,3.362,.807,.162,false,3)
       source(0,2.424,.967,2.785,1,.836)
       box(0,4.399,.212,2.689,.356,.204,green)
       face(0,4.399,.318,2.664,.27,'ffffff111')
     })
     column(3.803*i,0,2.095,4.796,.218)
     box(4.211*i,2.402,2.631,1.622,4.907,.149,cream)
     here(4.497*i,0,2.573,pi,()=>bracket(0,2.191,.079,1,.838))
     solid(i*4.276,.736,.828,.867)
     here(i*4.276,0,.736,0,()=>{
       turned(0,.019,0,.419,.98,stone,'planter',32)
       hoop(0,.983,0,.407,.407,.022,bronze,true,40)
       cyl(0,.917,0,.339,.064,dark,1,26)
       here(0,.917,0,i>0?-1.328:1.328,()=>flora(i*51+5))
     })
   }
   here(0,0,2.7,pi,()=>lintel(6.8,4.834,true,true))
   fanVault()
   plinth()
   breakfast()
   source(0,1.822,1.678,1.656,2)
   for(let i of both)source(i*2.79,1.621,-1.384,2.997,3)
 })
 flush()
}
