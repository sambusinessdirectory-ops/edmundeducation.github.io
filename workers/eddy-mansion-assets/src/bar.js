import {seat} from './model.js'
import {here,local,box,face,cyl,line,frame,arc,emit,start,room,solid,flush,source,halo} from './model.js'
import {pi,tau,sin,cos,both,seed,shape,surface,turned,bead,hoop,strand,flower,moulding,object,picture,bracket,cream,stone,ivory,sand,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {endTable,lustre,drawers,readingLamp,cornice,overhead,tray,disk,ceilingPrint} from './decor.js'
import {cushion,chair} from './upholstery.js'
import {book,casework} from './joinery.js'
import {bouquet} from './reception.js'
import {wineGlass,bottle,glass,tumbler,decanter,trayBar} from './tableware.js'

function bottleWall(){
 const rand=seed(1799),span=2.181
 solid(0,.418,6.94,.85)
 box(0,1.846,.214,6.815,3.65,.159,ebony)
 for(let i of [-1,0,1])here(i*span,0,0,0,()=>{
   const W=2.019
   // Smoked mirror glass behind the brass rails and recessed shelf lights.
   box(0,2.071,.326,W,2.417,.061,'6f5d48138')
   for(let t of both){
     box(.672*t,2.04,.372,.015,2.356,.031,bronze)
     box(.941*t,1.957,.439,.044,2.101,.226,oak)
   }
   drawers(0,.521,2.097,.638,.936,black,2)
   for(let j=0;j<4;j++){
     const y=.989+j*.618
     box(0,y,.519,W,.067,.439,wood)
     box(0,y+.019,.756,W,.045,.039,oak)
     box(0,y+.043,.736,W,.017,.056,bronze)
     box(0,y+.57,.612,W-.126,.021,.03,'ffdd989')
     if(!i&&j===3)continue
     if(j<=2){
       source(0,y+.381,.804,.81,0,.2)
       source(0,y+.489,.579,.286,2)
     }
     const n=j===3?7:9
     for(let p=0;p<n;p++){
       let X=(p-(n-1)*.5)*1.796/n
       if(j===0&&!i){
         if(p===4)decanter(X,y+.058,.55)
         else if(p%2)wineGlass(X,y+.055,.562)
         else tumbler(X,y+.057,.534,0)
       }else if(i===-1&&j===1){
         wineGlass(X,y+.06,.573)
         if(p%2)wineGlass(X-.074,y+.548,.673,true)
       }else{
         if(rand()<.127&&p!==4)continue
         here(X,y+.053,.532+rand()*.105,(rand()-.5)*.762,()=>bottle(0,0,0,Math.floor(rand()*8),j===3?.836:.858+rand()*.298))
       }
     }
     line([-.955,y+.128,.727],[.955,y+.128,.727],.007,bronze)
     for(let s of [-1,0,1]){
       line([s*.921,y+.035,.727],[s*.921,y+.128,.727],.009,gold)
       bead(s*.921,y+.128,.727,.014,bronze)
     }
   }
   box(0,3.511,.565,2.101,.304,.586,wood)
   for(let [r,y,k] of [[.076,3.497,oak],[.027,3.403,gold],[.044,3.667,bronze],[.087,3.756,walnut]])box(0,y,.751,2.286,r,.304,k)
   for(let i=0;i<21;i++)box((i-10)*.098,3.599,.892,.043,.086,.059,oak)
   if(!i){
     arc(0,3.191,.72,.962,.405,.062,walnut)
     arc(0,3.182,.793,.942,.376,.012,bronze)
     box(0,3.103,.728,1.989,.362,.203,wood)
     for(let s of both)for(let j=0;j<4;j++)flower(s*(.467+.139*j),3.085,.853,.055,gold,6)
     local(0,3.197,.893,pi/2,0,0,()=>{
       cyl(0,0,0,.354,.111,walnut,1,50)
       disk(0,.058,0,.301,'ffffff119')
       hoop(0,.057,0,.334,.334,.024,bronze,true,56)
       line([0,.076,0],[-.148,.076,-.116],.009,ebony)
       line([0,.078,0],[.218,.078,-.101],.006,ebony)
       bead(0,.086,0,.021,bronze)
     })
   }
 })
 for(let j=0;j<4;j++){
   const X=(j-1.5)*span
   box(X,1.859,.544,.175,3.615,.612,wood)
   box(X,1.876,.832,.141,3.682,.126,walnut)
   for(let t=-2;t<=2;t++)cyl(X+t*.024,2.095,.896,.009,2.15,t%2?bronze:oak,1,8)
   for(let [y,w,h,k] of [[.099,.271,.188,dark],[.912,.247,.157,oak],[1.011,.24,.038,bronze],[3.143,.202,.034,bronze],[3.304,.247,.237,wood],[3.478,.302,.081,oak],[3.535,.284,.027,bronze]])box(X,y,.763,w,h,.445,k)
   flower(X,3.299,.989,.096,gold)
 }
}
function stool(x,z,k){
 here(x,0,z,0,()=>{
   seat('stool',0,.853,0,Math.PI)
   solid(0,0,.513,.512)
   for(let j=0;j<4;j++)here(0,0,0,pi*.25+j*pi/2,()=>{
     local(.253,.021,0,0,0,.109,()=>turned(0,0,0,.041,.698,wood,'baluster',11))
     cyl(.257,.03,0,.031,.054,bronze)
   })
   hoop(0,.273,0,.235,.235,.017,bronze,true,32)
   cyl(0,.676,0,.263,.113,walnut,1.137,36)
   cyl(0,.716,0,.304,.021,bronze,1,44)
   turned(0,.72,0,.317,.141,k,[[.831,0],[.941,.031],[1,.292],[1,.639],[.953,.869],[.78,.978],[0,1]],36)
   hoop(0,.788,0,.319,.319,.006,wood,true,48)
   for(let t=0;t<24;t++)bead(.318*cos(t*tau/24),.761,.318*sin(t*tau/24),.008,bronze,1,5)
 })
}
function barFurniture(){
 solid(0,2.28,6.436,1.072)
 box(0,.513,2.258,6.232,1.023,.746,walnut)
 for(let [y,w,h,d,k] of [[.087,6.394,.174,.896,dark],[.183,6.371,.029,.844,bronze],[.986,6.418,.106,.901,wood],[1.019,6.489,.042,1.037,bronze]]){
   cushion(0,y,2.257,w,h,d,.017,k)
 }
 cushion(0,1.102,2.258,6.596,.132,1.129,.033,black)
 cushion(0,1.111,2.258,6.606,.019,1.138,.008,bronze)
 face(0,1.169,2.254,6.437,1.022,'4937312',true)
 for(let a of both){
   line([-3.165,1.17,2.255+a*.416],[3.165,1.17,2.255+a*.416],.004,bronze)
   line([a*3.165,1.17,1.834],[a*3.165,1.17,2.69],.004,bronze)
   line([a*3.13,.314,2.928],[a*3.13,.057,2.928],.023,bronze)
   turned(a*3.13,.016,2.928,.057,.074,bronze,'base',16)
 }
 line([-3.13,.288,2.928],[3.13,.288,2.928],.027,gold)
 box(0,.979,2.704,6.279,.023,.047,'ffcc789')
 for(let j=-2;j<=2;j++){
   const u=j*1.231
   moulding(u,.577,2.646,1.129,.713,bronze)
   face(u,.577,2.651,.922,.514,'8a59401')
   for(let a of both)box(u+a*.593,.56,2.682,.059,.784,.081,oak)
   flower(u,.581,2.701,.113,bronze)
   line([u,.29,2.637],[u,.29,2.934],.022,bronze)
   stool(u,3.374,j%2?'612e2311':'42302511')
   if(!(j%2))source(u,.86,2.941,.539,0,.203)
 }
 trayBar(-1.324,1.173,2.205)
 for(let i=0;i<3;i++)wineGlass(.456+i*.219,1.172,2.141+.072*sin(i))
 for(let i=0;i<3;i++)bottle(2.543+i*.154,1.175,1.949,4+i,.9+i*.061)
 readingLamp(-2.814,1.176,2.239,1.076,true)
 readingLamp(2.083,1.176,2.139,.976,true)
 book(-.258,1.177,2.238,.383,.258,.045,'7a231911',.188,true)
}
function gamesCorner(){
 const x=11.629,z=-5.288
 face(x,.011,z,4.791,4.823,'d9baa126',true)
 endTable(x,z,.771,.607,walnut)
 for(let j=0;j<4;j++){
   let a=tau*(j+.5)/4
   chair(x+1.479*sin(a),z+1.479*cos(a),pi+a,j%2?'512b2011':'6c352211',true)
 }
 here(x,.609,z,.08,()=>{
   trayBar(-.267,0,-.207)
   book(.214,.007,.117,.459,.302,.049,'54332611',.024,false)
   book(.262,.059,.105,.314,.243,.044,'453e2911',.313,true)
   tumbler(-.329,.006,.266,.571)
   tumbler(.337,.006,-.312,.228)
 })
 lustre(x,4.099,z,2.293,.957,'dark',7)
}
export function bar(){
 start('bar')
 room('bar',wood,'stripe',{customCeiling:true})
 here(18.8,0,-4.272,-pi/2,()=>{
   bottleWall()
   barFurniture()
 })
 gamesCorner()
 cornice(13.8,4.18,-4.25,10,8.5,false)
 for(let i of [0,1]){
   const W=i?3.363:5.081,X=i?16.477:11.971
   tray(X,4.179,-4.25,W,6.974,'dbbe910',false)
   for(let j of [-1,0,1]){
     const z=-4.25+j*2.195
     ceilingPrint(X,4.122,z,W-.832,1.957,'fff7e2110')
     overhead(X,4.094,z,W-.767,2.018,.035,.056,gold)
   }
 }
 for(let z of [-5.922,-2.587])lustre(16.449,4.081,z,2.438,.82,'silk',6)
 here(8.8,0,-6.11,pi/2,()=>{
   picture(0,2.285,.209,2.034,1.476,5)
   for(let a of both)bracket(a*1.367,2.016,.191,2,.887)
 })
 here(8.8,0,-1.03,pi/2,()=>bracket(0,1.815,.188,2,.937))
 for(let a of both){
   const x=13.8+3.981*a
   here(x,0,-8.5,0,()=>bracket(0,2.153,.179,2,.928))
 }
 here(10.489,0,0,pi,()=>{
   picture(0,2.176,.206,1.946,1.164,4)
   for(let a of both)bracket(a*1.236,1.848,.181,1,.781)
 })
 here(17.076,0,0,pi,()=>picture(0,2.186,.19,1.929,1.241,3))
 source(14.153,2.127,-8.371,4.826,1,1.467)
 source(14.135,2.716,-.466,1.327,3)
 for(let i of both){
   source(13.792,3.251,-4.296+i*2.133,1.224,2)
   source(15.539,1.892,-4.145+i*1.471,1.462,2)
 }
 source(10.092,2.231,-3.424,1.41,3)
 flush()
}
