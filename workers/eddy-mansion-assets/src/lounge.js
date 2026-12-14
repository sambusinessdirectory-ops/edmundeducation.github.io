import * as T from 'three'
import {here,local,box,face,cyl,line,frame,emit,start,room,solid,flush,windowPane,source,halo} from './model.js'
import {pit,low} from './plan.js'
import {pi,tau,sin,cos,both,seed,shape,surface,turned,bead,hoop,strand,flower,moulding,object,picture,curtain,bracket,cream,stone,ivory,sand,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {endTable,lustre,drawers,readingLamp,cornice,overhead,tray,disk,ceilingPrint} from './decor.js'
import {cushion} from './upholstery.js'
import {book,casework} from './joinery.js'
import {settee} from './softgoods.js'
import {bouquet} from './reception.js'
import {tumbler,decanter} from './tableware.js'

// Each pawn and court piece stands independently. The Staunton-style
// silhouettes fit a 94 mm square. Ivory opens with the king's pawn.
const knight=new T.Shape()
knight.moveTo(-.019,.033);knight.quadraticCurveTo(-.031,.076,-.013,.098)
knight.lineTo(-.008,.108);knight.lineTo(-.003,.097)
knight.bezierCurveTo(.017,.099,.018,.08,.037,.073);knight.lineTo(.036,.063)
knight.quadraticCurveTo(.015,.062,.008,.072);knight.lineTo(.007,.057);knight.lineTo(.021,.032)
knight.closePath()
const horse=new T.ExtrudeGeometry(knight,{depth:.021,bevelSize:.003,bevelThickness:.004,bevelSegments:2})
function piece(x,z,id,side){
 const k=side>0?'f2e3c02':'2617151',b=side>0?bronze:dark
 here(x,0,z,side*pi/2,()=>{
   const r=id?.034:.027,h=[.073,.114,.11,.121,.142,.158][id]
   turned(0,.001,0,r,h*.856,k,[[1,0],[1,.069],[.932,.126],[.694,.172],[.813,.215],[.653,.264],[.345,.384],[.259,.732],[.635,.797],[.656,.842],[.459,.889],[.55,1]],14)
   cyl(0,.006,0,r+.0009,.004,b,1,16)
   if(id===2)emit(horse,0,0,-.01,1,1,1,k)
   else if(id===1){
     cyl(0,h*.86,0,.026,.027,k,1,16)
     for(let i=0;i<5;i++)box(.021*sin(tau*i/5),h*.999,.021*cos(tau*i/5),.016,.019,.009,k,tau*i/5)
   }else{
     bead(0,h*.894,0,r*.569,k,id===3?1.631:1,11)
     if(id>=4){
       cyl(0,h*.874,0,r*.781,.018,k,1.198,16)
       if(id===5){
         box(0,h*1.102,0,.009,.044,.009,k);box(0,h*1.132,0,.01,.01,.032,k)
       }else for(let j=0;j<7;j++)bead(.025*sin(tau*j/7),h*.974,.025*cos(tau*j/7),.006,k)
     }
     if(id)bead(0,h*1.051,0,.008,k)
   }
 })
}
export function chessTable(){
 const size=.094
 solid(.224,0,1.683,1.139)
 for(let i of both)for(let j of both){
   box(.227+i*.681,.192,j*.389,.167,.345,.164,ebony)
   box(.227+i*.681,.044,j*.389,.172,.048,.17,bronze)
 }
 cushion(.227,.328,0,1.571,.168,1.021,.027,walnut)
 cushion(.227,.398,0,1.606,.041,1.066,.012,bronze)
 cushion(.227,.428,0,1.683,.067,1.139,.023,dark)
 overhead(.227,.462,0,1.57,1.054,.007,.006,bronze)
 here(.227,.461,0,pi/2,()=>{
   box(0,.026,0,.921,.057,.921,ebony)
   overhead(0,.056,0,.894,.889,.019,.013,walnut)
   overhead(0,.056,0,.808,.808,.006,.008,gold)
   for(let i=0;i<8;i++)for(let j=0;j<8;j++)box((i-3.5)*size,.056,(j-3.5)*size,size-.0003,.007,size-.0003,(i+j)%2?wood:stone)
   here(0,.057,0,0,()=>{
     for(let side of both)for(let i=0;i<8;i++){
       const moved=side===1?i===4:i===2
       piece((i-3.5)*size,(moved?.5:2.5)*size*side,0,side)
       const knight=side===1&&i===6
       piece((i-(knight?4.5:3.5))*size,(knight?1.5:3.5)*size*side,[1,2,3,4,5,3,2,1][i],side)
     }
   })
 })
 for(let i of both){
   disk(.228+i*.638,.463,.311*i,.112,'5d2b1911',26)
   tumbler(.228+i*.638,.466,.311*i,.497)
 }
 book(.851,.469,-.168,.299,.21,.036,'67432711',1.316,true)
}
function conversation(){
 const [x,X,z,Z]=pit
 for(let [a,b,c,d] of [[8.8,x,0,9],[X,18.8,0,9],[x,X,0,z],[x,X,Z,9]]){
   box((a+b)/2,low/2,(c+d)/2,b-a,-low,d-c,'edd5ba5')
 }
 box(13.8,low-.059,4.5,5.6,.118,5.4,wood)
 for(let i=0;i<3;i++){
   let xx=11.16+i*.32,h=-.21*i
   box(xx,h-.119,4.5,.319,.231,2.061,wood)
   box(xx,h-.023,4.5,.335,.052,2.066,walnut)
   box(xx+.146,h+.003,4.5,.021,.006,2.071,bronze)
   box(xx+.164,h-.066,4.5,.012,.014,1.916,'f1b3689')
 }
 for(let i of both){
   box(11.47,low/2,4.5+i*1.875,.94,-low,1.653,walnut)
   solid(11.47,4.5+i*1.875,.94,1.653)
   box(13.8,.001,4.5+i*2.72,5.717,.017,.184,walnut)
   box(13.8,.012,4.5+i*2.762,5.731,.009,.021,bronze)
   box(11.977,-.287,4.5+i*1.876,.107,.627,1.585,dark)
   source(11.495,.076,4.5+i*.869,.37,2)
 }
 box(16.642,.006,4.5,.184,.018,5.602,walnut)
 box(16.695,.017,4.5,.018,.009,5.623,bronze)
 here(13.8,low,4.5,0,()=>{
   face(.26,.007,0,3.94,3.356,'e4d7bf26',true)
   const mink='78513d11'
   for(let i of both)settee(.064,i*2.199,i>0?pi:0,3.411,mink,true)
   settee(2.268,0,-pi/2,5.177,mink,true)
   chessTable()
 })
}
// Counterweighted floor lamp with a continuous cantilever over one corner.
function arcLamp(){
 here(17.136,0,6.613,-.385,()=>{
   solid(0,0,.587,.473)
   cushion(0,.217,0,.472,.412,.335,.019,stone)
   line([0,.332,0],[0,1.424,0],.031,bronze)
   strand([[0,1.271,0],[-.062,1.867,0],[-.535,2.461,0],[-1.217,2.671,0],[-1.987,2.504,0],[-2.318,2.258,0]],.019,bronze,44,10)
   here(-2.318,2.004,0,0,()=>{
     turned(0,0,0,.291,.241,bronze,[[1,0],[1,.166],[.942,.39],[.813,.684],[.548,.894],[.249,.994],[0,1]],42)
     hoop(0,.023,0,.287,.287,.014,gold,true,46)
     bead(0,.011,0,.232,flame,.469,24)
     source(0,-.088,0,1.223,0,.319)
     halo(0,-.101,0,.849,.22)
   })
 })
}
export function lounge(){
 start('music')
 room('music','774e331','low',{customCeiling:true})
 conversation()
 cornice(13.8,4.18,4.5,10,9,false)
 // An uninterrupted timber perimeter steps back to a warm lit fabric panel.
 box(13.8,4.113,4.5,9.631,.112,8.59,walnut)
 for(let i=0;i<56;i++)box(13.8,4.055,.396+i*.149,9.415,.007,.006,wood)
 tray(13.8,4.023,4.5,6.722,6.226,'f2e4c60',true)
 overhead(13.8,3.949,4.5,5.665,5.173,.061,.096,ivory)
 overhead(13.8,3.933,4.5,5.559,5.076,.02,.042,bronze)
 for(let i of both){
   here(18.8,0,4.5+i*3.062,-pi/2,()=>windowPane(1.952,.536,2.709,.977,.226))
   here(13.8+i*2.707,0,9,pi,()=>{
     windowPane(3.11,.605,2.709,1.122,.226)
     curtain(0,.437,3.147,3.674,.112,'9d7e5a12',.426)
   })
   bracket(13.8+2.582*i,1.82,.201)
   for(let j of both){
     const x=13.8+i*3.98,z=4.5+j*3.523
     cyl(x,4.042,z,.077,.041,bronze,1,26)
     cyl(x,4.015,z,.056,.018,flame,1,22)
     source(x,3.854,z,.933,0,.113)
   }
 }
 here(18.8,0,4.5,-pi/2,()=>{
   casework(0,.151,3.673,.991,.342,{base:.187,seedValue:169,plain:true})
   picture(0,2.348,.253,3.123,1.779,2,true)
   for(let i of both)readingLamp(1.403*i,1.107,.394,.786,true)
   object('horse_statue_01',.589,1.105,.36,.339,0,'9161313')
   book(-.61,1.105,.391,.386,.225,.044,walnut,.033,true)
 })
 here(8.8,0,7.28,pi/2,()=>{
   picture(0,2.171,.186,2.29,1.397,4)
   drawers(0,.441,1.957,.568,.852,black)
   bouquet(0,.861,.486,.563)
 })
 here(8.8,0,.916,pi/2,()=>picture(0,2.196,.183,1.024,1.295,5))
 arcLamp()
 source(13.8,3.539,4.5,4.116,0,1.488)
 source(13.8,1.629,3.279,1.896,3)
 source(10.016,2.117,4.343,1.657,2)
 source(13.8,1.597,.563,1.055,2)
 flush()
}
