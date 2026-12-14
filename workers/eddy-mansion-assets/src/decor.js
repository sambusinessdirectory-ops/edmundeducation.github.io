import * as T from 'three'
import {here,local,point,emit,box,face,cyl,line,solid,frame,arc,source,halo} from './model.js'
import {pi,tau,sin,cos,both,seed,shape,surface,turned,bead,hoop,strand,flower,moulding,ceilingRose,object,picture,candle,bracket,cream,stone,ivory,sand,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {cushion} from './upholstery.js'
import {book} from './joinery.js'

const alabaster='fff7ea0',plaster='f4e5d10',putty='d3be9f0',gilt='b997603'
export function disk(x,y,z,r,k,segments=56){
 const g=new T.CircleGeometry(r,segments);g.rotateX(-pi/2);emit(g,x,y,z,1,1,1,k)
}
export function ceilingPrint(x,y,z,w,d,k){
 local(x,y,z,pi/2,0,0,()=>face(0,0,0,w,d,k))
}
export function overhead(x,y,z,w,d,r,h,k){
 for(let i of both){
   box(x+i*(w-r)/2,y,z,r,h,d,k)
   box(x,y,z+i*(d-r)/2,w-2*r,h,r,k)
 }
}
export function cornice(x,y,z,w,d,light=true){
 const a=light?plaster:wood,b=light?putty:oak
 for(const [inset,r,h,l,k] of [[.048,.103,.066,.285,b],[.061,.144,.046,.231,a],[.12,.102,.036,.194,gilt],[.08,.281,.132,.107,a],[.324,.082,.053,.082,b],[.393,.043,.043,.049,a],[.477,.011,.013,.009,gold]]){
   overhead(x,y-l,z,w-2*inset,d-2*inset,r,h,k)
 }
 for(let axis=0;axis<=1;axis++)for(const i of both){
   const span=(axis?d:w)-.593,n=Math.round(span/.143)
   here(x+(axis?i*w/2:0),y-.178,z+(axis?0:i*d/2),axis?pi/2:0,()=>{
     for(let j=0;j<n;j++)box(span*((j+.5)/n-.5),0,(axis?-1:1)*i*.225,.064,.097,.101,a)
   })
 }
}
export function tray(x,y,z,w,d,hue='f5e8ce0',lit=true){
 for(const [r,b,c,k] of [[.203,.088,.195,wood],[.157,.062,.252,oak],[.091,.063,.294,gold],[.056,.112,.246,walnut],[.023,.074,.185,bronze],[-.01,.071,.115,dark]]){
   overhead(x,y-c,z,w+r*2,d+r*2,b,b,k)
 }
 box(x,y-.017,z,w-.064,.055,d-.064,hue)
 overhead(x,y-.103,z,w-.207,d-.207,.046,.056,lit?'ffdb949':ivory)
 overhead(x,y-.068,z,w-.424,d-.424,.03,.041,sand)
 overhead(x,y-.052,z,w-.512,d-.512,.013,.018,gold)
 if(lit)for(let s of both){
   source(x+s*w*.37,y-.314,z,1.71,2)
   source(x,y-.29,z+s*d*.37,1.83,2)
 }
}
export function barrel(x,z,width,len,spring,rise,count,luxury){
 const R=width*.5,D=len/count
 const pos=(u,v,d=0)=>[x-(R-d)*cos(pi*u),spring+(rise-d)*sin(pi*u),z+v]
 // A single smooth soffit underlies the panels. No facets meet at the crown.
 shape(surface(96,Math.ceil(len*11),(u,v)=>pos(u,v*len)),plaster)
 const n=luxury?5:3
 for(let b=0;b<count;b++){
   const a=b*D
   for(let i=0;i<n;i++){
     const left=i/n+.008,right=(i+1)/n-.008
     const mat=luxury?'fffbf4110':'fff9e8110'
     const start=a+.108,depth=D-.216
     const square=(u,v)=>pos(left+u*(right-left),start+v*depth,.009)
     shape(surface(19,14,square),mat)
     const u=(i+.5)/n,v=a+D/2
     const [xx,yy,zz]=pos(u,v,.014)
     // Cast flowers and a string of brass bosses sit proud of the frieze.
     const roll=Math.atan2(rise*cos(pi*u),R*sin(pi*u))
     local(xx,yy,zz,0,0,roll,()=>local(0,0,0,pi/2,0,0,()=>{
       const r=luxury?(i===2?.162:.119):.078
       hoop(0,0,.014,r*1.32,r*1.25,.013,ivory,false,22)
       flower(0,0,.024,r,alabaster,luxury?10:7)
       bead(0,0,.05,.027,gilt)
     }))
   }
   if(luxury){
     // Axial ribs run across the raised plaster panels and curl back on each side.
     for(let s of both)for(let t of both){
       const pts=[]
       for(let i=0;i<=21;i++){
         let f=i/21
         pts.push(pos(.5+s*(.101+f*.281),a+D*(.5+t*(.491-.254*f-.196*f*f)),.027))
       }
       strand(pts,.022,ivory,25)
       const p=pts[21]
       bead(...p,.048,ivory,1.27,9)
     }
   }
 }
 for(let i=1;i<n;i++){
   const u=i/n
   for(const [q,d,r,k] of [[0,.034,.055,alabaster],[-.007,.052,.011,putty],[.007,.052,.011,putty]]){
     const pts=Array.from({length:40},(_,j)=>pos(u+q,j*len/39,d))
     strand(pts,r,k,43,8)
   }
 }
 for(let b=0;b<=count;b++){
   const v=b*D
   for(const [o,d,r,k] of [[0,.062,.073,alabaster],[.083,.063,.025,putty],[-.083,.063,.025,putty],[0,.137,.009,cream]]){
     if(v+o<0||v+o>len)continue
     arc(x,spring,z+v+o,R-d,rise-d,r,k)
   }
   for(let i=1;i<n;i++){
     const p=pos(i/n,v,.132)
     bead(...p,.063,plaster,1,9)
     bead(p[0],p[1]-.029,p[2],.042,gilt)
   }
 }
 for(let i of both){
   for(let [off,a,b,c,k] of [[0,.065,.182,.156,walnut],[.108,.021,.039,.09,gold],[.06,.153,.091,.238,cream],[.159,.202,.039,.039,sand],[.025,-.088,.058,.221,oak]]){
     box(x+i*(R-off),spring+a,z+len/2,c,b,len,k)
   }
 }
}
// A real pleated double-sided silk shade with rolled seams, an open lower rim,
// spider, diffuser and visible lamp. The light can be seen from below.
export function shade(x,y,z,r,h,k='ffde9f137',pleats=32){
 const neck=.567,rr=t=>r*(1-(1-neck)*t)
 const fn=(u,v)=>{
   const t=u*tau,R=rr(v)*(1+.026*cos(pleats*t))
   return [x+R*sin(t),y+v*h,z+R*cos(t)]
 }
 for(let b of [true,false])shape(surface(pleats*2,3,fn,b),b?'ffebba137':k)
 for(let a of [0,1]){
   hoop(x,y+a*h,z,rr(a)*1.028,rr(a)*1.028,.008,bronze,true,44)
   const v=a?.948:.054
   hoop(x,y+v*h,z,rr(v)*1.024,rr(v)*1.024,.0035,gold,true,44)
 }
 for(let j=0;j<3;j++)here(x,y,z,tau*j/3,()=>line([0,h*.65,0],[0,h,r*neck],.004,bronze))
 bead(x,y+.36*h,z,.331*r,opal,1.54,14)
 cyl(x,y+.062*h,z,r*.131,h*.583,bronze,1,14)
 halo(x,y+.38*h,z,r*4.35,.3)
}
export function readingLamp(x,y,z,scale=1,green=false){
 local(x,y,z,0,0,0,()=>{
   turned(0,0,0,.177,.058,bronze,'base',32)
   cyl(0,.071,0,.089,.035,gold)
   turned(0,.08,0,.125,.289,green?'576348138':'ffffff113','urn',36)
   cyl(0,.391,0,.039,.12,bronze)
   for(let a of [.112,.346,.429])hoop(0,a,0,a<.36?.081:.057,a<.36?.081:.057,.008,gold,true)
   shade(0,.413,0,.248,.34)
   bead(0,.787,0,.027,bronze,1.5,10)
   cyl(0,.736,0,.011,.085,bronze,1,12)
   source(0,.556,0,1.352,0,.151)
 },scale)
}
export function lustre(x,top,z,base,s,kind='silk',count=8){
 const crystalTier=kind==='crystal',small=kind==='passage'
 ceilingRose(x,top,z,small?.518:.88*s)
 const len=top-.137-base-1.016*s,n=Math.max(1,Math.round(len/.086))
 cyl(x,base+1.011*s+len*.5,z,.009,len+.066,bronze)
 for(let i=0;i<n;i++)here(x,top-.146-(i+.5)*len/n,z,pi*i*.5,()=>hoop(0,0,0,.034,len/n*.66,.01,bronze,false,12))
 local(x,base,z,0,0,0,()=>{
   turned(0,.075,0,.187,.963,bronze,'baluster',32)
   bead(0,.181,0,.155,gold,1.099,20)
   bead(0,.034,0,.048,crystalTier?crystal:bronze,1.534,10)
   for(let [r,y,h] of [[.054,.089,.029],[.16,.249,.038],[.197,.379,.023],[.103,.713,.021],[.167,1.03,.037]])cyl(0,y,0,r,h,gold,.903,32)
   for(let j=0;j<count;j++)here(0,0,0,tau*j/count,()=>{
     const r=small?.625:crystalTier?.804:.854
     strand([[.094,.47,0],[.27,.316,0],[.463,.24,0],[r-.059,.291,0],[r,.489,0]],.023,gold,26,9)
     strand([[.196,.383,0],[.291,.481,0],[.421,.595,0],[.574,.537,0],[.509,.468,0],[.498,.507,0]],.013,bronze,23)
     strand([[.379,.267,0],[.502,.165,0],[.627,.202,0],[.588,.246,0]],.011,gold,14)
     strand([[.074,.844,0],[.227,.831,0],[.291,.673,0],[.263,.438,0]],.017,gold,15)
     bead(.498,.507,0,.022,gold)
     turned(r,.403,0,.101,.118,bronze,'urn',18)
     cyl(r,.519,0,.104,.019,gold,1,24)
     bead(r,.415,0,.037,bronze,1.138,11)
     if(crystalTier)candle(r,.532,0,.033,.225)
     else shade(r,.627,0,small?.155:.173,.271,kind==='dark'?'c49c77137':'ffdd9c137',20)
     if(!crystalTier)cyl(r,.566,0,.039,.1,bronze)
     if(!small){
       const a=tau/count
       const drop=crystalTier?.274:.169
       for(let i=0;i<15;i++){
         let t=i/15,u=t*a,R=r-.027
         bead(R*cos(u),.426-4*drop*t*(1-t),-R*sin(u),.018,crystalTier?crystal:gold,1,5)
       }
       for(let [a,b] of [[r,.395],[.326,.3]]){
         hoop(a,b-.031,0,.019,.037,.004,gold,false,10)
         bead(a,b-.123,0,.037,crystal,2.145,6)
       }
     }
   })
   source(0,.781,0,small?1.67:crystalTier?4.16:4.52,0,.716)
   source(0,.325,0,small?.641:1.37,2)
 },s)
}

export function endTable(x,z,r,h,k=walnut,stoneTop=false){
 here(x,0,z,0,()=>{
   solid(0,0,r*1.651,r*1.651)
   turned(0,.023,0,r*.587,h-.073,k,[[.927,0],[1,.027],[.958,.078],[.742,.121],[.491,.159],[.288,.238],[.25,.303],[.429,.419],[.44,.49],[.311,.561],[.198,.612],[.173,.721],[.22,.77],[.477,.89],[.794,.937],[.82,1]],32)
   for(let [y,b] of [[.055,.593],[.225,.173],[.571,.168],[.771,.147]])cyl(0,h*y+.024,0,r*b,.022,bronze)
   cyl(0,h-.094,0,r*.884,.094,k,1.045,48)
   cyl(0,h-.056,0,r*.971,.022,bronze,1,48)
   cyl(0,h-.026,0,r,.052,stoneTop?stone:k,1,56)
   face(0,h+.0006,0,2*r,2*r,stoneTop?'fff9ec141':'865d3a142',true)
   hoop(0,h+.001,0,r*.932,r*.932,.0045,bronze,true,56)
 })
}
export function drawers(x,z,w,d,h,top=walnut,drawerCount=2){
 here(x,0,z,0,()=>{
   solid(0,0,w,d)
   for(let s of both)for(let a of both){
     let X=(w/2-.083)*s,Z=(d/2-.08)*a
     turned(X,.016,Z,.057,.218,dark,'baluster')
     cyl(X,.045,Z,.044,.037,bronze)
   }
   cushion(0,h*.5+.073,0,w-.069,h-.237,d-.077,.027,wood)
   for(let [y,hh,e,k] of [[.18,.048,-.017,oak],[.213,.015,-.024,bronze],[h-.067,.046,-.026,walnut],[h-.056,.014,0,gold],[h-.026,.052,.024,top]])cushion(0,y,0,w+e,hh,d+e,.014,k)
   const height=(h-.342)/drawerCount
   for(let i=0;i<drawerCount;i++){
     let Y=h-.113-height*(i+.5)
     box(0,Y,d/2-.021,w-.148,height-.016,.047,walnut)
     frame(0,Y,d/2+.004,w-.195,height-.053,.011,.022,oak)
     for(let s of both){
       const u=s*w*.24
       bead(u,Y+.006,d/2+.022,.019,gold)
       hoop(u,Y-.018,d/2+.034,.041,.03,.0056,bronze,false,14)
     }
     box(0,Y,d/2+.012,.026,.035,.008,bronze)
   }
   for(let s of both){
     box(s*(w/2-.063),h/2+.064,d/2-.029,.059,h-.315,.066,oak)
     box(s*(w/2-.063),h/2+.064,d/2+.011,.012,h-.381,.011,bronze)
   }
 })
}
export function fire(x,z,rot,style='wood'){
 const marble=style==='marble',a=marble?stone:walnut,b=marble?sand:wood
 here(x,0,z,rot,()=>{
   solid(0,.526,2.632,1.031)
   box(0,.068,.569,2.698,.136,1.012,black)
   box(0,.128,.569,2.568,.054,.959,stone)
   box(0,1.82,.203,2.96,3.64,.225,b)
   box(0,.789,.35,2.206,1.317,.099,'1813112')
   const brick=seed(815)
   for(let j=0;j<12;j++)for(let i=0;i<7;i++){
     const X=(i-3+(j%2?.19:-.19))*.238
     box(X,.227+j*.086,.408,.23,.079,.022,['37201c2','43241b2','3927232'][Math.floor(brick()*3)])
   }
   for(let sign of both){
     box(.889*sign,.781,.515,.126,1.261,.393,black)
     box(1.071*sign,.799,.492,.321,1.318,.373,b)
     for(let j of [-1,1]){
       const xx=sign*1.072+j*.078
       turned(xx,.206,.706,.078,1.125,a,'baluster',19)
       for(let y of [.259,.369,1.147,1.268])cyl(xx,y,.706,.084,.038,bronze,1,18)
     }
     for(let y of [.234,1.349])box(sign*1.077,y,.571,.424,.176,.547,a)
     flower(sign*1.077,1.341,.854,.09,bronze)
     box(.815*sign,.752,.705,.039,1.159,.056,bronze)
     for(let i of [0,1]){
       let xx=sign*(.472+i*.179)
       turned(xx,.156,.756,.051,.32,bronze)
       bead(xx,.471,.756,.039,gold)
     }
   }
   box(0,1.231,.531,1.638,.132,.415,black)
   for(let [y,w,h,d,k] of [[1.273,2.57,.073,.474,b],[1.369,2.511,.148,.411,a],[1.463,2.642,.058,.506,b],[1.512,2.736,.046,.53,bronze],[1.569,2.792,.081,.584,a]]){
     box(0,y,.544,w,h,d,k)
   }
   for(let j=-6;j<=6;j++)flower(.133*j,1.367,.768,.058,j%2?b:bronze,6)
   box(0,.219,.601,1.562,.112,.493,iron)
   for(let j=-6;j<=6;j++){
     const X=.108*j
     line([X,.237,.783],[X,.429,.85],.013,bronze)
     line([X,.273,.44],[X,.23,.792],.022,iron)
   }
   const rand=seed(818)
   for(let j=0;j<6;j++){
     const X=(j-2.5)*.204,Y=.279+rand()*.066
     line([X-.16,Y,.478],[X+.183,Y+.067,.744],.076,'35201b1')
     for(let i=0;i<2;i++){
       line([X-.094,Y+.057,.517+i*.028],[X+.163,Y+.099,.741+i*.014],.006,'e555169')
     }
   }
   for(let j=0;j<24;j++){
     const X=(rand()-.5)*1.239,Z=.513+rand()*.193,h=.154+rand()**1.38*.391+(1-Math.abs(X))*.121
     const k=['ff9930139','ffb438139','ffda80139','ff8223139'][j%4]
     const drift=rand()*.126-.063
     shape(surface(10,19,(u,v)=>{
       const r=.057*(1-v)*(.907+sin(pi*v))*(1+.104*cos(u*5*pi+j+v*15))
       const tx=X+sin(tau*u)*r+drift*v+.046*sin(v*8+j)+.012*sin(15*v+j*3)
       return [tx,.321+h*v,Z+r*cos(tau*u)+.02*sin(j+v*9.12)]
     }),k)
   }
   for(let j=0;j<44;j++){
     let a=rand()
     bead((rand()-.5)*1.251,.266+rand()*.087,.755,.023+.042*a,a>.5?'9d34199':a>.231?'ff8b209':'2f20181',.672,6)
   }
   for(let j=0;j<3;j++)line([-.53+j*.304,.345,.766],[-.192+j*.317,.407,.768],.047,'37251d1')
   line([-.712,.408,.845],[.71,.408,.845],.024,iron)
   source(0,.511,.804,1.646,0,.356);halo(0,.517,.856,.98,.341)
   moulding(0,2.561,.351,2.724,1.81,bronze)
   picture(0,2.577,.422,2.189,1.352,style==='club'?3:marble?0:1)
   for(let s of both){
     turned(s*1.132,1.621,.693,.097,.308,bronze,'baluster')
     candle(s*1.132,1.921,.693,.036,.19)
     if(style!=='club')bracket(s*1.907,2.058,.162,2,.913)
   }
   if(style!=='club')object('mantel_clock_01',0,1.621,.724,.314)
   else object('horse_statue_01',0,1.621,.721,.334,0,'ab7d4e3')
 })
}
