import * as T from 'three'
import {vessel,here,local,emit,box,face,cyl,line,solid,frame,source,halo} from './model.js'
import {pi,tau,sin,cos,both,seed,shape,surface,turned,bead,hoop,strand,flower,object,cream,stone,ivory,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {cushion} from './upholstery.js'
import {disk} from './decor.js'

export const glass='91a19e138'
export function tumbler(x,y,z,amount=.5){
 here(x,y,z,0,()=>{
   vessel('Tumbler')
   const r=.048
   cyl(0,.008,0,.047,.016,glass,1,20)
   const part=amount*.067
   turned(0,.01+part,0,r,.096-part,glass,[[1+part*.61,0],[1.07,1],[1.017,1],[.945,0]],20)
   if(amount>0){
     cyl(0,.019+.031*amount,0,r*1.019,.064*amount,'b56723138',1.023,20)
     disk(0,.021+.062*amount,0,.047,'b97023138',20)
     for(let j=0;j<2;j++)local(-.013+.027*j,.019+.062*amount,.008*j,.247,.723*j,.296,()=>{
       box(0,0,0,.028,.023,.022,'efdbaa13')
     })
   }
   hoop(0,.107,0,.051,.051,.0018,crystal,true,20)
   for(let j=0;j<12;j++){
     const a=j*tau/12
     line([r*cos(a),.01,r*sin(a)],[r*1.045*cos(a+.14),.069,r*1.045*sin(a+.14)],.0019,j%2?glass:crystal)
   }
   vessel()
 })
}
export function decanter(x,y,z){
 here(x,y,z,0,()=>{
   turned(0,0,0,.096,.271,'ae6326138',[[0,0],[.89,0],[.98,.035],[1,.493],[.949,.613],[.523,.738],[.294,.821],[.272,.928],[.372,.955],[.373,1]],16)
   for(let j=0;j<16;j++){
     let a=tau*j/16
     line([.093*cos(a),.01,.093*sin(a)],[.096*cos(a+.127),.164,.096*sin(a+.127)],.0039,crystal)
   }
   for(let [h,r] of [[.012,.095],[.152,.096],[.186,.071],[.261,.037]])hoop(0,h,0,r,r,.005,crystal,true,24)
   bead(0,.307,0,.05,crystal,1.119,8)
 })
}
export function bottle(x,y,z,id=0,scale=1){
 const k=['34412e138','18312a138','4f2a19138','67281b138','442818138','2d3920138','543118138','202c23138'][id%8]
 local(x,y,z,0,0,0,()=>{
   const r=.061,h=.371
   const profile=id%2?[[0,0],[.866,0],[.912,.046],[.912,.536],[.846,.625],[.69,.675],[.392,.74],[.327,.81],[.339,.96],[.414,.96],[.414,1]]:[[0,0],[.85,0],[1,.029],[1,.603],[.9,.684],[.496,.74],[.343,.757],[.339,.951],[.431,.955],[.431,1]]
   turned(0,0,0,r,h,k,profile,16)
   const l=(id%2?.915:1.005)*r
   shape(surface(12,2,(u,v)=>[l*sin((u-.5)*2.71),.053+.134*v,l*cos((u-.5)*2.71)]),'ffffff'+(128+(id%8)))
   cyl(0,.354,0,.024,.064,[bronze,'842d2211','3522230',gold][id%4],1,14)
   cyl(0,.328,0,.025,.007,gold,1,14)
   cyl(0,.383,0,.027,.012,ebony,1,14)
 },scale)
}
export function wineGlass(x,y,z,flip=false){
 local(x,y+(flip?.203:0),z,flip?pi:0,0,0,()=>{
    vessel('Stem glass',0,0,0,flip)
    cyl(0,.003,0,.039,.006,glass,1,12)
    cyl(0,.059,0,.004,.114,crystal,1,9)
    turned(0,.095,0,.046,.108,glass,[[0,0],[.616,.092],[1,.34],[.97,.62],[.791,1],[.765,1],[.929,.56],[.954,.357],[.61,.127],[0,.06]],14)
    hoop(0,.203,0,.036,.036,.0015,crystal,true,16)
    vessel()
 })
}
export function trayBar(x,y,z){
 here(x,y,z,0,()=>{
   cyl(0,.01,0,.286,.017,bronze,1,36)
   hoop(0,.023,0,.274,.274,.008,gold,true,36)
   disk(0,.019,0,.259,black)
   decanter(0,.021,-.089)
   for(let s of both)tumbler(.131*s,.021,.079,s===1?.38:.59)
 })
}
export function hand(x,y,z,theta,cards){
 here(x,y,z,theta,()=>{
   for(let j=0;j<cards.length;j++){
     here((j-(cards.length-1)/2)*.066,.0022*j,0,(1-j)*.118,()=>{
       cushion(0,.001,0,.104,.002,.147,.00096,cream)
       face(0,.0021,0,.103,.146,'ffffff'+(120+cards[j]),true)
     })
   }
 })
}
export function stack(x,y,z,count,id){
 const r=.036
 here(x,y,z,0,()=>{
   const k=['a11f2611','14483711','27212011','32457211','d3a76a11'][id%5]
   cyl(0,count*.004,0,r,.008*count,k,1,20)
   for(let i=0;i<count;i++){
     const h=i*.008
     cyl(0,h+.00066,0,.0361,.00153,ebony,1,14)
     for(let j=0;j<6;j++){
       const a=tau*j/6+i*.193
       box(.035*sin(a),h+.004, .035*cos(a),.009,.006,.002,cream,a)
     }
   }
   hoop(0,count*.008+.001,0,.028,.028,.0016,cream,true,16)
   disk(0,count*.008+.0003,0,.019,bronze,16)
 })
}
export function tea(x,y,z){
 const glaze='fffdee113'
 here(x,y,z,.271,()=>{
   turned(0,.006,0,.156,.207,glaze,'urn',32)
   cyl(0,.209,0,.096,.014,gold,1,32)
   bead(0,.215,0,.097,ivory,.282,22);bead(0,.254,0,.021,bronze,1.244,12)
   hoop(-.161,.141,0,.075,.082,.014,ivory,false,26)
   strand([[.08,.091,0],[.17,.11,0],[.227,.201,0],[.273,.213,0]],.021,ivory,15,11)
   bead(.277,.215,0,.017,gold)
 })
 for(let i of both){
   here(x+i*.41,y,z+i*.161,i*1.097,()=>{
     turned(0,0,0,.143,.021,ivory,[[0,.28],[.596,0],[1,.71],[1,1],[.55,.46],[0,.42]],28)
     hoop(0,.022,0,.138,.138,.0026,bronze,true)
     vessel('Teacup',0,.017)
     turned(0,.017,0,.091,.096,glaze,[[.53,0],[.549,.07],[.851,.326],[.978,.647],[1,1],[.957,1],[.932,.658],[.766,.339],[0,.207]],24)
     hoop(0,.113,0,.09,.09,.003,gold,true)
     hoop(.096,.069,0,.03,.032,.005,ivory)
     face(0,.099,0,.158,.158,'873d11141',true)
     vessel()
     line([-.124,.029,.066],[-.041,.029,.122],.004,bronze)
     bead(-.116,.032,.069,.014,gold,.44)
   })
 }
}
