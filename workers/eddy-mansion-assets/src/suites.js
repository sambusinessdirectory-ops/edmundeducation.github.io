import * as T from 'three'
import {seat} from './model.js'
import {here,local,box,face,cyl,line,frame,emit,start,room,solid,flush,windowPane,source} from './model.js'
import {H,areas} from './plan.js'
import {pi,tau,sin,cos,both,shape,surface,turned,bead,hoop,strand,flower,moulding,object,picture,curtain,bracket,cream,stone,ivory,sand,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {endTable,barrel,lustre,drawers,readingLamp,fire,ceilingPrint,cornice} from './decor.js'
import {madeBed,bench,tuft,settee,silk,cotton,pistachio,pillow} from './softgoods.js'
import {cushion,chair} from './upholstery.js'
import {book,casework} from './joinery.js'
import {bouquet} from './reception.js'

function headboard(guest){
 const lining=guest?'c3a88012':'a69a7312'
 const outline=t=>1.783+.388*Math.pow(Math.cos(t*pi/2),4)-.067*Math.sin(t*pi)**2+.053*t*t
 const profile=new T.Shape()
 profile.moveTo(-1.391,.186);profile.lineTo(-1.391,outline(-1))
 for(let j=1;j<=56;j++){
   let t=j/28-1
   profile.lineTo(1.391*t,outline(t))
 }
 profile.lineTo(1.391,.186);profile.closePath()
 const g=new T.ExtrudeGeometry(profile,{bevelThickness:.021,bevelSize:.026,depth:.136,bevelSegments:3})
 emit(g,0,0,.197,1,1,1,walnut)
 for(let [l,s,r,k] of [[0,.045,.056,wood],[.052,.04,.021,bronze],[.115,.051,.033,oak],[.152,.036,.009,gold]]){
   strand(Array.from({length:31},(_,i)=>[1.395*(i/15-1),outline(i/15-1)-l,.345+s]),r,k,42,9)
 }
 for(let i of both){
   const fn=(r,t)=>[i*(.371+r*t),1.888-.35*t+.09*sin(6.28*t),.38]
   strand([fn(.671,0),fn(.671,.26),fn(.671,.6),fn(.671,.869),[i*1.202,1.615,.38]],.019,oak,18)
   for(let j=0;j<19;j++){
     const t=(j+.5)/20
     bead(i*1.29*t,outline(t*.911)-.119,.433,.01,gold,1,6)
   }
 }
 flower(0,1.884,.416,.141,gold,12)
 cushion(0,1.116,.386,2.451,.99,.137,.065,lining)
 tuft(0,1.147,.438,2.36,.902,lining,9,4,.084)
 for(let [w,h,r,k,z] of [[2.554,1.084,.046,wood,.445],[2.471,1.011,.024,gold,.478],[2.393,.941,.017,silk,.497]])frame(0,1.151,z,w,h,r,.046,k)
 for(let i of both)for(let back of [true,false]){
   const x=i*(back?1.412:1.454),z=back?.354:3.091,h=back?2.072:1.054
   turned(x,.015,z,.093,h,wood,'baluster',24)
   if(!back){
     turned(x,.329,z,.081,.563,walnut,'spindle',20)
     cyl(x,.545,z,.044,.983,wood,1,20)
     for(let j=0;j<4;j++){
       let pts=Array.from({length:32},(_,i)=>[x+.045*cos(i*.471+j*pi/2),.451+i*.015,z+.045*sin(i*.471+j*pi/2)])
       strand(pts,.011,oak,42,5)
     }
   }
   for(let [t,b] of [[.032,.091],[.14,.094],[.367,.07],[.742,.078],[.943,.089],[1,.093]])cyl(x,h*t,z,b,.031,bronze,1,22)
   bead(x,h+.105,z,.089,wood,1.182,20)
   hoop(x,h+.098,z,.09,.09,.008,bronze,true)
   bead(x,h+.213,z,.035,gold,1.495,12)
   if(!back){
     line([i*1.232,.293,.348],[i*1.232,.293,3.07],.037,wood,true)
     line([x,.187,z],[0,.187,z],.056,wood,true)
   }
 }
}
function bed(x,z,r,guest){
 here(x,0,z,r,()=>{
   seat('bed',0,.982,1.951)
   headboard(guest)
   madeBed(guest)
   bench(0,3.589,2.09,guest?'977b5812':'88906b12')
   for(let i of both){
     const u=2.131*i
     drawers(u,.646,.945,.783,.808,guest?walnut:stone)
     readingLamp(u,.809,.522,1.21,guest)
     if(i===1){
       book(u-.088,.824,.846,.303,.173,.061,'48232b11',.131,true)
     }else{
       object('antique_ceramic_vase_01',u+.289,.822,.845,.227)
     }
   }
   picture(0,2.973,.22,2.263,1.14,guest?4:2,true)
   for(let i of both)picture(i*2.129,2.513,.222,.809,1.037,guest?i>0?3:5:i>0?4:5,false)
   source(0,2.675,2.471,1.076,2)
 })
}
function windows(cx,guest){
 here(cx,0,9,pi,()=>{
   const sep=guest?1.605:1.48,bottom=guest?.553:.468,spring=guest?2.628:3.039,rise=guest?1.106:1.199,w=guest?2.437:2.398
   for(let i of both)here(i*sep,0,0,0,()=>{
     windowPane(w,bottom,spring,rise,.228,true,4)
     curtain(0,.431,w+.039,guest?3.623:4.053,.135,guest?'95705412':'8a906f12',.391)
     for(let j of both){
       let p=j*(w*.5-.093)
       line([p,bottom,.395],[p,spring,.395],.009,gold)
     }
   })
   source(0,2.707,1.355,2.59,3)
 })
}
function principal(){
 start('master',areas.master,H,5.18)
 here(0,H,0,0,()=>{
   room('master',walnut,'silk',{customCeiling:true})
   face(-9.715,.016,2.735,5.224,6.494,'f5e7d026',true)
   barrel(-9.4,-3.45,6.594,12.4,3.537,1.603,6,true)
   lustre(-9.4,5.067,2.744,2.691,1.29,'crystal',10)
   for(let z of [-1.38,6.86]){
     source(-9.414,3.588,z,2.326,2)
     source(-9.415,2.668,z,1.923,3)
   }
   bed(-12.8,2.27,pi/2,false)
   fire(-9.43,-3.5,0)
   windows(-9.4,false)
   settee(-9.635,7.702,pi,2.863,'838b6412')
   for(let i of both)endTable(-9.629+i*1.964,7.594,.433,.674,walnut,true)
   bouquet(-11.597,.676,7.576,.51,true)
   book(-7.671,.68,7.609,.353,.238,.056,'6e261e11',.33)
   book(-7.678,.741,7.599,.339,.231,.057,'42503611',.24,true)
   here(-6,0,-.042,-pi/2,()=>{
     drawers(0,.543,2.421,.637,.932,stone,3)
     bouquet(-.751,.942,.476,.66,true)
     object('horse_statue_01',.658,.941,.513,.492,0,'8059373')
     book(.048,.937,.64,.395,.25,.062,wood,.121,true)
     picture(0,2.276,.214,2.331,1.49,3)
     for(let i of both)bracket(i*1.645,1.958,.174,2,.942)
     picture(2.173,2.294,.206,.801,1.068,5,false)
   })
   here(-6,0,6.832,-pi/2,()=>{
     moulding(0,2.203,.172,1.981,2.171)
     picture(0,2.202,.228,1.57,1.32,0)
   })
   here(-12.8,0,-1.738,pi/2,()=>{
     picture(0,2.252,.212,1.225,1.635,4)
   })
   source(-7.451,1.788,4.25,1.461,2)
   source(-11.784,2.088,6.22,1.951,2)
   source(-10.223,2.191,.868,.808,3)
 })
 flush()
}
function rafters(){
 const x=9.75,z=5
 for(let i of both){
   const slope=-i*Math.atan(.217)
   local(x,4.378,z,0,0,slope,()=>{
     box(1.891*i,.013,0,3.847,.062,8.106,'efe1c60')
     for(let n=0;n<4;n++){
       let t=(.846*n+.773)*i
       box(t,-.037,0,.037,.049,7.826,'c4a87c0')
     }
     for(let j=-2;j<=2;j++){
       const a=j*1.667
       box(1.913*i,-.131,a,3.879,.24,.175,walnut)
       box(1.913*i,-.255,a,3.879,.049,.132,wood)
       box(1.913*i,-.23,a,3.879,.014,.195,oak)
       for(let f of [-1,1])box(3.486*i,-.132,a+.096*f,.223,.238,.016,bronze)
     }
   })
   box(x+3.584*i,3.531,z,.201,.184,7.993,walnut)
   box(x+3.546*i,3.431,z,.171,.063,7.995,oak)
 }
 box(x,4.224,z,.323,.332,8.063,wood)
 box(x,4.057,z,.276,.056,8.064,oak)
 for(let j=-2;j<=2;j++)box(x,4.175,z+1.667*j,.429,.294,.197,walnut)
}
function guestRoom(){
 start('guest',areas.guest,H,4.41)
 here(0,H,0,0,()=>{
   room('guest','dcc6a20','rose',{customCeiling:true})
   rafters()
   face(10.302,.016,5.067,5.016,6.424,'e2cfad26',true)
   bed(13.5,5.01,-pi/2,true)
   fire(9.991,1,0,'marble')
   windows(9.72,true)
   lustre(9.75,4.091,5,2.294,.927,'silk',7)
   chair(7.205,7.385,2.284,'9c765412',true)
   endTable(7.883,6.385,.402,.651,walnut,true)
   bouquet(7.883,.655,6.385,.457,true)
   here(6,0,6.482,pi/2,()=>{
     picture(0,2.082,.219,1.64,1.23,1)
   })
   here(6,0,1.945,pi/2,()=>bracket(0,1.876,.171,2))
   source(8.03,2.01,4.28,1.83,2)
   source(10.792,3.113,7.622,1.77,3)
   source(10.282,2.25,3.031,1.384,3)
 })
 flush()
}
export function suites(){
 principal()
 guestRoom()
}
