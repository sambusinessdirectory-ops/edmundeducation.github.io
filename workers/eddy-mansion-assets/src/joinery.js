import * as T from 'three'
import {here,local,emit,box,face,cyl,ball,line,frame,arc,solid,source,halo} from './model.js'
import {pi,tau,abs,sin,cos,both,walnut,oak,dark,ebony,wood,iron,gold,bronze,cream,ivory,sand,stone,black,green,tan,port,leather,linen,honey,flame,opal,
seed,object,shape,surface,turned,hoop,bead,strand,moulding,flower,ceilingRose} from './fittings.js'
const bronzed='ad84543',timber='7849331'
export function book(x,y,z,length=.337,w=.228,h=.065,cover='42312511',angle=.124,decorate=false){
 here(x,y,z,angle,()=>{
   box(0,h*.5,.004,length*.969,h*.895,w*.946,'e2c99d10')
   for(const u of [.04,.964])box(0,h*u,0,length,h*.103,w,cover)
   box(0,h*.5,-w*.462,length,h,.025,cover)
   if(decorate)local(0,h+.001,0,-pi/2,-pi/2,0,()=>face(0,0,0,w*.984,length*.984,'ffffff16'))
   for(let i of [-.36,-.241,.26,.36])box(i*length,h*.5,-w*.51,.007,h+.003,.004,bronze)
 })
}
function horizontalStack(x,y,z,w,rand){
  let h=0
  for(let i=0;i<3;i++){
    const d=.046+rand()*.019
    book(x,y+h,z,w*(1-i*.067),.209,d,['61322a11','313c3111','895d3111'][i],(rand()-.5)*.146)
    h+=d+.005
  }
}
function books(x1,x2,y,z,height,d,rand,index){
 const volumes=[0,9,41,14,20,7,36,55,37,31,23,3,11,19,27,50]
 let x=x1,shelfHeight=1
 if(index%9===5&&x2-x1>.698){
   horizontalStack(x+.178,y,z-d*.5,.31,rand)
   x+=.36
 }
 let color=0,remaining=0
 while(x<x2-.05){
   if(remaining<=0){
     remaining=rand()<.63?1:Math.ceil(rand()*7)
     shelfHeight=.65+.325*rand()
     color=Math.floor(rand()*64)
   }
   let w=Math.min(x2-x-.006,.042+rand()*.062)
   if(w<.026)break
   let h=height*(shelfHeight-rand()*.022),depth=d*(.896+rand()*.101)
   let front=z+rand()*.024-.012
   let id=color
   const tint=rand()<.45?'fbf2dc':rand()<.5?'c6c6c2':'ead2aa'
   if(index%17===3)id=volumes[Math.floor(rand()*volumes.length)]
   const lean=rand()<.106&&x2-x>.24?-.187:0
   const off=lean?Math.abs(lean)*h+.004:0
   local(x+w*.5,y+.001,front,0,0,lean,()=>{
     box(0,h*.5,-depth*.5,w-.001,h,depth,['492d221','46251e1','37301f1'][id%3])
     // Gilded spines use a printed atlas with a different binding per volume.
     face(0,h*.5,.00083,w+.0004,h,tint+(40+id))
     if(y<1.79&&height>.25)face(0,h+.00041,-depth*.539,w*.739,depth*.841,'d6bb900',true)
   })
   x+=w+.003+off;remaining--
 }
}
// Bookcases share a 19th-century cabinet profile. The low plinth variant
// lets the hidden hinged leaves and spiral stacks use the same proportions.
export function casework(x,z,w,h=3.566,d=.385,opt={}){
 const {base=.69,collision=true,highlights=false,seedValue=193,plain=false,empty=-1}=opt
 const rand=seed(seedValue),bays=Math.max(1,Math.round(w/1.035)),span=(w-.095)/bays
 const rows=Math.max(1,Math.round((h-base-.186)/.372)),s=(h-base-.17)/rows
 here(x,0,z,0,()=>{
   if(collision)solid(0,d/2,w,d+.055)
   box(0,h/2,0,w,h,.06,ebony)
   for(let b=0;b<=bays;b++){
     const xx=span*(b-bays*.5)
     box(xx,h*.5,d*.5,.071,h,d+.03,wood)
     if(!plain){
       box(xx,h*.486,d+.037,.087,h*.939,.054,walnut)
       for(let i of both)box(xx+.029*i,h*.548,d+.067,.008,h*.761,.016,bronzed)
       for(let y of [.109,base-.068,h-.197])box(xx,y,d+.034,.128,.101,.133,oak)
     }
     if(b===bays)break
     const mid=xx+span*.5,width=span-.092
     if(base>.299){
       box(mid,base*.502,d-.042,width,base-.119,.109,walnut)
       frame(mid,base*.543,d+.021,width-.088,base-.232,.036,.035,oak)
       frame(mid,base*.543,d+.035,width-.153,base-.298,.014,.023,bronze)
       for(let i of both){
         bead(mid+i*.048,base*.68,d+.044,.019,bronze)
       }
       hoop(mid,base*.64,d+.057,.043,.039,.009,gold,false,14)
     }
     for(let j=0;j<rows;j++){
       let y=base+j*s
       if(j+b*rows===empty)continue
       if(!plain&&j===2&&(b+seedValue)%5===0){
          horizontalStack(mid-.199,y+.029,d*.552,.294,rand)
          turned(mid+.154,y+.029,d*.516,.074,s*.681,bronze,'urn')
          cyl(mid+.154,y+s*.68,d*.516,.073,.026,gold)
       }else books(mid-width/2+.003,mid+width/2-.004,y+.029,d*.916,s-.052,d*.785,rand,b*rows+j+seedValue)
     }
   }
   for(let j=0;j<=rows;j++){
     let y=base+s*j
     box(0,y,d*.5,w,.044,d+.016,walnut)
     box(0,y+.004,d+.021,w-.014,.049,.053,wood)
     if(!plain)box(0,y+.012,d+.05,w-.031,.008,.004,bronzed)
   }
   for(let [y,hh,e,k] of [[.064,.128,.128,dark],[.141,.025,.092,bronze],[base-.03,.046,.137,oak],[h-.127,.086,.113,walnut],[h-.059,.035,.162,gold],[h,.081,.19,wood],[h+.067,.052,.235,oak]]){
     box(0,y,d*.486,w+.027,hh,d+e,k)
   }
   if(!plain){
     for(let j=.076;j<w-.056;j+=.102)box(j-w/2,h-.126,d+.078,.057,.068,.049,timber)
   }
   if(highlights){
     const count=w>4.25?3:w>2.13?2:1
     for(let a=0;a<count;a++){
       const u=w*((a+.5)/count-.5)
       for(let i of both){
         const px=u+i*.136
         strand([[px,h-.146,d+.1],[px,h-.092,d+.249],[px,h-.168,d+.374],[px,h-.238,d+.41]],.011,gold,9)
       }
       line([u-.312,h-.236,d+.402],[u+.312,h-.236,d+.402],.039,bronze)
       box(u,h-.266,d+.409,.589,.016,.029,honey)
       source(u,h-.365,d+.448,1.087,0,.183)
     }
   }
 })
}
export function deskLamp(x,y,z,rot,greenGlass=true){
 here(x,y,z,rot,()=>{
   turned(0,0,0,.173,.068,bronze,'base',24)
   cyl(0,.071,0,.082,.025,gold)
   cyl(0,.248,0,.024,.36,bronze)
   for(let yy of [.106,.314,.342])cyl(0,yy,0,.038,.018,gold)
   bead(0,.419,0,.051,gold)
   for(let s of both){
     strand([[0,.414,0],[.19*s,.443,0],[.23*s,.579,.04],[.23*s,.612,.17]],.013,gold,10)
     bead(.224*s,.611,.17,.037,bronze)
   }
   const shade=greenGlass?'2051330':gold
   const fn=(a,b)=>{
     const t=(b-.5)*3.43
     return [(a-.5)*.422,.575+cos(t)*.126,.17+sin(t)*.137]
   }
   shape(surface(5,20,fn,true),shade)
   for(let side of both){
     const g=new T.CircleGeometry(.127,20,0,pi)
     g.rotateY(side*pi*.5)
     emit(g,.212*side,.57,.17,1,1,1.077,shade)
   }
   box(0,.561,.17,.411,.012,.27,flame)
   for(let sign of both)line([-.21,.563,.17+sign*.136],[.21,.563,.17+sign*.136],.009,bronze)
   for(let j=0;j<14;j++)bead(.127,.547-j*.014,.183,.006,gold,1,5)
   bead(.127,.346,.183,.014,bronze,1.781)
   source(0,.422,.211,.735,0,.102)
   halo(0,.505,.185,.381,.183)
 })
}
export function writingTools(x,y,z){
 here(x,y,z,.136,()=>{
   box(0,.012,0,.196,.024,.125,black)
   box(0,.026,0,.177,.004,.104,bronze)
   cyl(.044,.059,0,.043,.063,ebony,1,10)
   cyl(.044,.093,0,.031,.016,gold)
   line([.044,.072,0],[.185,.372,-.062],.006,ebony)
   line([.149,.295,-.046],[.185,.372,-.062],.007,gold)
   line([-.076,.03,-.038],[-.154,.248,.059],.007,wood)
   line([-.154,.248,.059],[-.168,.287,.073],.008,bronze)
 })
}
export function lightFixture(x,y,z,scale,h,library=true){
  cyl(x,(y+h)/2,z,.017,h-y,gold)
  ceilingRose(x,h,z,scale*.878)
  for(let a=h-.28;a>y+.862*scale;a-=.117)hoop(x,a,z,.03,.077,.009,bronze, false,12)
  local(x,y,z,0,0,0,()=>{
    bead(0,.068,0,.093,gold,1.277)
    turned(0,.079,0,.222,.817,bronze,'baluster',24)
    for(let yy of [.232,.358,.711,.896])cyl(0,yy,0,.17,.032,gold,1,24)
    for(let j=0;j<8;j++)here(0,0,0,j*pi/4,()=>{
      const r=library?.841:.793
      strand([[.051,.448,0],[.273,.231,0],[.53,.166,0],[.748,.25,0],[r,.435,0]],.024,gold,16)
      strand([[.38,.209,0],[.533,.411,0],[.63,.401,0],[.606,.304,0]],.012,bronze,11)
      turned(r,.372,0,.094,.118,gold,'urn',12)
      cyl(r,.495,0,.061,.11,bronze)
      bead(r,.622,0,.074,flame,1.343)
      const bottom=.178,top=.106
      cyl(r,.681,0,bottom,.274,library?'ffda93137':'d9b16f137',top/bottom,48)
      for(let [y,rr] of [[.539,bottom],[.824,top]])cyl(r,y,0,rr+.004,.019,bronze,1,24)
      for(let i=0;i<12;i++){
        const t=i*tau/12
        line([r+bottom*cos(t),.54,bottom*sin(t)],[r+top*cos(t),.823,top*sin(t)],.0034,'e5c6919')
      }
      halo(r,.677,0,.728,.231)
    })
    source(0,.604,0,library?5.8:3.336,0,.722)
  },scale)
}
