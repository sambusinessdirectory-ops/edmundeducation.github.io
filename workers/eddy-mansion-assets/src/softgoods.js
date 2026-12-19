import * as T from 'three'
import {seat} from './model.js'
import {here,local,emit,box,face,cyl,line,solid} from './model.js'
import {pi,tau,abs,sin,cos,both,seed,shape,surface,turned,bead,hoop,strand,flower,wood,walnut,oak,dark,bronze,gold,stone,cream,ivory,leather} from './fittings.js'
import {cushion} from './upholstery.js'

export const cotton='fcf6eb136',pearl='fffcf3136',silk='eedbb9136',pistachio='95967212'
const clamp=x=>Math.max(0,Math.min(x,1)),square=x=>x*x
const unit=(a,b,f)=>a+(b-a)*f
export function cloth(w,h,fn,k,L,D,reverse=false){
 const g=surface(w,h,fn,reverse)
 const a=g.attributes.uv
 for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*L,a.getY(i)*D)
 shape(g,k)
}
function hem(fn,k,r=.004,n=52){
 strand(Array.from({length:n+1},(_,i)=>fn(i/n)),r,k,n,5)
}
// A sewn bag has a softly pinched perimeter. Both shells taper to one shared
// seam. Short creases start at the piping and fade on the plump centre.
export function pillow(x,y,z,w,h,d,ax,ay,az,k,cord=silk,variant=0,flange=false){
 local(x,y,z,ax,ay,az,()=>{
  const fn=(u,v,s=1,f=0)=>{
    let X=u*2-1,Y=v*2-1
    const ax=abs(X),ay=abs(Y),rx=1-ax,ry=1-ay
    const t=Math.max(0,(1-X*X)*(1-Y*Y)),b=Math.pow(t,.429)
    const a=variant+2.89
    const folds=.53*((sin(31*X+Y*a+Y*Y)*.011+sin(59*X-2.1*Y+a)*.006)*Math.exp(-ry*8)
         +(sin(21*Y-X*a)*.011+sin(46*Y+X*3)*.005)*Math.exp(-rx*7))
    let p=X*w*(.47+.038*Y*Y)+X*f+folds*ax*.61
    let q=Y*h*(.48+.034*X*X)+Y*f+folds*ay*.818
    let r=s*d*.5*b+folds*(1+1.7*b)+.008*sin(X*4+Y*3+a)+.005*cos(Y*7-X*4+a)
    const darts=square(Math.max(0,cos(19*X+sin(5*Y+a)+a)))*ry*Math.exp(-ry*9)
            +square(Math.max(0,cos(14*Y+sin(6*X)+a)))*rx*Math.exp(-rx*9)
    r+=s*(.012*b*cos(X*4+Y*3)-.259*darts)-.024*(X*X-.36)*cos(Y*2)
    return [p,q,r]
  }
  for(let s of both)cloth(46,30,(u,t)=>fn(u,t,s),k,w,h,s<0)
  for(let i=0;i<4;i++){
    const edge=(t,f=0)=>i===0?fn(t,0,0,f):i===1?fn(1,t,0,f):i===2?fn(1-t,1,0,f):fn(0,1-t,0,f)
    hem(t=>edge(t),cord,.0045,31)
    if(flange){
      for(const b of both)shape(surface(34,3,(u,v)=>edge(u,v*.037),b<0),cotton)
      hem(t=>edge(t,.037),cord,.0034,31)
      hem(t=>edge(t,.019),silk,.0023,29)
    }
  }
 })
}
// The side turn is parameterised by arc length. On each side the material
// runs across the top, around a quarter-circle, then down the vertical drop.
function drape(x,w,drop,r){
 const d=abs(x)-w+r,q=clamp(d/(r*pi*.5))*pi*.5
 const a=Math.max(0,d-r*pi*.5)
 return [d<0?x:Math.sign(x)*(w-r+r*sin(q)),r*(1-cos(q))+a,a/drop,q]
}
function blanket(spec){
 const {width:w,height:y,from:a,to:b,fall:f,radius:r,colour:k,seed:j,back=0,throwOver=false}=spec
 const W=w+f+r*(pi*.5-1),D=b-a+back+(back?r*(pi*.5-1):0)
 const fn=(u,v)=>{
   let xx=W*(2*u-1),zz=(1-v)*D
   const [x,dy,s,q]=drape(xx,w,f,r)
   const [z,fy,e,angle]=back?drape(zz,b-a,back,r):[zz,0,0,0]
   const side=clamp(s),end=clamp(e)
   const edgeFade=clamp((abs(xx)-.9)*2.1)
   const waves=.017*sin(6.2*xx+1.11*zz+j)+.009*sin(8.1*zz+5.5*xx)+.008*cos(18*xx+5.1*zz+j)
     +.004*sin(22*zz-29*xx+j)
   const edge=sin(19*zz+.7*sin(14*zz)+2*side+j)+.47*sin(37*zz-2*side+xx)+.23*cos(73*zz+2*side)
   const pleat=sin(18*xx+3.1*end)+.51*cos(36*xx+end)
   const ridge=.012*edge*edgeFade+.014*pleat*clamp(zz-(b-a)+.47)
   const curl=.013*cos(8.2*xx+j)+.012*cos(13*xx+3.9*j)
   const ripple=.64*waves*(1-.44*side)+ridge*.53
   let X=x+Math.sign(x)*sin(q)*(.018+side*(.042+.026*edge)+.016*edge*edgeFade)
   let Y=y-Math.max(dy,fy)-.19*Math.min(dy,fy)+ripple+.019*side*edge+.017*end*pleat
   let Z=a+z+sin(angle)*(.031+end*(.046+.026*pleat))+.043*sin(2*xx+j)*v+curl
   // Unroll the overhang radially around each corner so the sheets clear the posts.
   const A=abs(xx)-w+r,F=zz-(b-a)+r
   if(back&&A>0&&F>0){
     const L=Math.hypot(A,F),turn=Math.min(pi/2,L/r),hang=Math.max(0,L-r*pi/2)
     const gather=sin(51*Math.atan2(A,F)+hang*4.3)
     const bloat=r*sin(turn)+.019*sin(turn)+hang*(.064+.034*gather)
     X=Math.sign(x)*(w-r+bloat*A/L)
     Z=b-r+bloat*F/L+curl*.53
     Y=y-r*(1-cos(turn))-hang*(1-.17*A*F/(L*L)*2.7)+ripple
   }
   if(throwOver){
     Y+=.006*cos(14*xx-7*zz)+.006*sin(9*zz-j)+.018*side*sin(5*zz)
     Z+=.03*xx-.035*side
   }
   return [X,Y,Z]
 }
 const res=throwOver?48:back?89:24
 cloth(118,res,fn,k,W*2,D)
 if(!back){
   // Fold the free edges over a rounded layer of filling.
   for(let i of both){
     const roll=(u,v)=>{
       const dist=(1-cos(v*pi))*.016
       let [x,y,z]=fn(u,i<0?1:0)
       const onTop=clamp((w-.014-abs(x))/.153)
       return [x-Math.sign(x)*(1-onTop)*dist,y-onTop*dist,z+i*.01*sin(v*pi)]
     }
     cloth(116,5,roll,k,W*2,.035,i<0)
   }
 }
 // Mitred edges and piping. A second skin gives the hem thickness at eye level.
 for(let i=0;i<4;i++){
   const edge=(t,f=0)=>i===0?fn(t,f):i===1?fn(t,1-f):i===2?fn(f,t):fn(1-f,t)
   const n=i<2?107:res
   const trim=throwOver?'a48955136':silk
   hem(t=>edge(t),throwOver?'7b704a136':cotton,throwOver?.011:.013,n)
   if(i<2||throwOver)hem(t=>edge(t,.017),trim,.0039,n)
   if(i<2)hem(t=>edge(t,.031),trim,.0027,n)
   if(throwOver&&i>=2){
     const rand=seed(i+12)
     for(let m=0;m<=68;m++){
       let [x,y,z]=edge(m/68)
       const h=.076+.028*rand(),p=.014*rand()-.006
       line([x,y,z],[x+p,y-h,z+.013*rand()],.0045,m%4===0?'ac9b76136':silk)
     }
   }
 }
}
export function madeBed(guest){
 const colour=guest?'c0a47a12':pistachio
 solid(0,1.629,2.852,2.957)
 for(let i of both)for(let z of [.41,2.774]){
   turned(i*1.183,.013,z,.103,.31,walnut,'baluster')
   cyl(i*1.183,.05,z,.081,.05,bronze)
 }
 cushion(0,.301,1.619,2.55,.271,2.626,.059,wood)
 cushion(0,.595,1.615,2.508,.373,2.625,.105,cotton)
 for(let i of both){
   const skirt=(u,v)=>[i*(1.279+.028*sin(60*u)+.017*cos(117*u)+.046*(1-v)),.135+.49*v+.018*cos(25*u),.33+2.589*u]
   cloth(91,9,skirt,'e2ceab117',2.589,.49,i>0)
 }
 cushion(0,.742,1.615,2.504,.127,2.56,.074,cotton)
 blanket({width:1.308,height:.891,from:.331,to:2.931,fall:.536,back:.524,radius:.098,colour:cotton,seed:1.23})
 blanket({width:1.339,height:.963,from:1.084,to:2.998,fall:.56,back:.563,radius:.158,colour:guest?'fffcf0117':pearl,seed:2.8})
 blanket({width:1.358,height:.998,from:1.154,to:1.513,fall:.48,radius:.134,colour:guest?pearl:'fffdf3117',seed:3.31})
 blanket({width:1.388,height:1.016,from:2.102,to:2.791,fall:.731,radius:.164,colour:guest?'fff6eb109':'ffffff108',seed:3.2,throwOver:true})
 for(let i of both){
   pillow(i*.631,1.219,.631,1.123,.687,.404,-.313,-i*.117,i*.022,pearl,cotton,6+i,true)
   pillow(i*.624,1.154,.888,1.086,.61,.341,-.348,i*.077,-i*.046,cotton,silk,3+i,true)
   pillow(i*.428,1.203,1.125,.654,.587,.304,-.274,-i*.184,i*.053,guest?'fff9ed116':'ffffff107',guest?'586868136':'978253136',7+i)
 }
 pillow(0,1.12,1.32,.731,.312,.233,-.211,.027,-.026,colour,'b9a474136',7)
 for(let j=-2;j<=2;j++)bead(j*.126,1.146,1.433,.011,bronze)
}
// A diamond-quilted face with actual depressions at the tuft buttons.
export function tuft(x,y,z,w,h,k,nx,ny,depth=.053,backTilt=0){
 const fn=(u,v)=>{
   const a=u*nx,b=v*ny
   const t=sin(pi*(a+b))*sin(pi*(a-b)),val=.5+.5*t
   const q=.25*val+.75*Math.pow(val,.54)
   return [x+(u-.5)*w,y+(v-.5)*h,z+depth*q-backTilt*(v-.5)]
 }
 cloth(nx*10,ny*12,fn,k,w,h)
 for(let i=0;i<nx*2+1;i++)for(let j=0;j<ny*2+1;j++){
   if((i+j)%2!==1||!i||!j||i===nx*2||j===ny*2||i%2)continue
   const p=fn(i/(2*nx),j/(2*ny));bead(p[0],p[1],p[2]+depth*.179,.014,k,1,9)
 }
}
export function bench(x,z,w,k){
 here(x,0,z,0,()=>{
   seat('bench',0,.578,.018,0,w)
   solid(0,0,w,.613)
   for(let i of [-1,0,1])for(let j of both){
     const X=i*(w/2-.087),Z=j*.229
     turned(X,.026,Z,.068,.363,wood,'baluster',14)
     for(const y of [.043,.125,.32])cyl(X,y,Z,y===.125?.05:.061,.024,bronze)
   }
   cushion(0,.36,0,w-.03,.123,.554,.034,walnut)
   cushion(0,.41,0,w,.033,.568,.01,bronze)
   cushion(0,.475,0,w,.13,.626,.055,k)
   for(let j of both){
     line([-.463*w,.488,j*.311],[.463*w,.488,j*.311],.005,silk)
     for(let i=0;i<=29;i++)bead((i/29-.5)*(w-.171),.365,j*.277,.009,bronze,1,6)
   }
   // Pressed diamonds taper into the welt, leaving room below each button.
   const top=(u,v)=>{
     const a=u*8,b=v*2,pattern=.5+.5*sin(pi*(a+b))*sin(pi*(a-b))
     const inward=Math.min(1,Math.min(u,1-u)*30,Math.min(v,1-v)*11)
     const height=.532+inward*(.024+.045*Math.pow(Math.max(0,pattern),.62))
     return [(u-.5)*(w-.072),height,(.5-v)*.555]
   }
   cloth(96,32,top,k,w,.55)
   for(let j=0;j<2;j++)for(let i=1;i<8;i++){
     let [x,y,z]=top(i/8,(j+.5)/2)
     bead(x,y+.01,z,.013,gold,1.072,8)
   }
   for(let i of both){
     line([-.5*w+.054,.544,i*.277],[.5*w-.054,.544,i*.277],.008,silk)
   }
 })
}


// Three-piece settee with a swept, rolled back, piped loose cushions and
// pleated scroll arms. The low version nests down inside the conversation pit.
export function settee(x,z,yaw,w,k,low=false){
 here(x,0,z,yaw,()=>{
   const B=low?.804:1.105,D=low?.88:.953,arm=low?.133:.216
   seat('sofa',0,.532,.135,0,w)
   solid(0,0,w-.06,D-.035)
   const rand=seed(142)
   for(let sign of both)for(let i of both){
     const X=sign*(w/2-.147),Z=i*(D/2-.115)
     turned(X,.016,Z,.076,.231,dark,'baluster',12)
     cyl(X,.032,Z,.054,.039,bronze)
   }
   cushion(0,.25,0,w-.084,.261,D-.04,.069,k)
   cushion(0,.346,0,w-.033,.106,D-.019,.038,k)
   for(let a of [.222,.295])line([-.47*w,a,D*.5-.014],[.47*w,a,D*.5-.014],.0065,dark)
   const count=Math.round(w/.88),span=(w-2*arm+.043)/count
   const height=B-.348
   local(0,(B+.31)/2,-D*.388,-.121,0,0,()=>{
     cushion(0,0,-.012,w-.132,height+.111,.21,.096,k)
     if(!low)tuft(0,0,.083,w-.236,height,k,count*3,3,.079)
     const cord=(u,t=0)=>[(u-.5)*(w-.225),height/2+.018+.037*cos(u*tau)-t,.001]
     hem(u=>cord(u),k,.095,36)
     hem(u=>[...cord(u,.006).slice(0,2),.096],k,.007,29)
   })
   for(let i=0;i<count;i++){
     const X=(i-(count-1)/2)*span
     cushion(X,.433,.088,span-.009,.204,D-.162,.081,k)
     for(const sign of both){
       const pts=[]
       for(let j=0;j<=4;j++)for(let m=0;m<=5;m++){
         const c=pi/2*(j+m/5),s=pi/2*(j+.5)
         pts.push([X+Math.sign(cos(s))*(span/2-.088)+.077*cos(c),.435+sign*.044,.088+Math.sign(sin(s))*(D/2-.17)+.087*sin(c)])
       }
       strand(pts.slice(0,24),.005,k,31)
     }
     if(low)pillow(X,.644,-.24,span-.022,.448,.21,-.191,.042*rand(),.026*rand(),k,k,i)
   }
   for(let i of both){
     const X=i*(w/2-arm/2)
     cushion(X,.479,.029,arm+.044,.485,D-.079,.089,k)
     const path=(t)=>[X+i*(.037*sin(pi*t)+.011),B+.017-(B-.738)*Math.pow(t,.363)-.045*sin(pi*t),-.417+t*(D-.073)]
     const arr=Array.from({length:19},(_,i)=>path(i/18))
     strand(arr,arm*.663,k,27,15)
     for(let j of [0,18]){
       const [px,py,pz]=arr[j]
       bead(px,py,pz,arm*.66,k,1,14)
       const rad=arm*.566
       hoop(px,py,pz+(j?1:-1)*arm*.352,rad,rad,.007,k)
       if(j&&!low)for(let l=0;l<19;l++){
         let t=l*tau/19
         bead(px+rad*cos(t),py+rad*sin(t),pz+arm*.364,.008,bronze,1,5)
       }
     }
     if(!low)for(let j=0;j<=11;j++)bead(X+i*.056,.288+.028*j,D*.447+.028,.009,bronze,1,6)
     if(!low||w<4){
       pillow(i*(w*.5-(low?.44:.559)),low?.739:.804,-.038,.54,.55,.249,-.35,-i*.633,-i*.117,low?'e8d1b3109':'ffffff107',silk,i+2)
       if(!low)pillow(i*(w*.5-.834),.737,.086,.471,.461,.216,-.35,-i*.271,-i*.114,'aaa17b12',silk,i+4)
     }
   }
 })
}
