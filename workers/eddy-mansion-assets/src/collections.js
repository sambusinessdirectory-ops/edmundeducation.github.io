import {seat,vessel} from './model.js'
import {chair,cushion} from './upholstery.js'
import * as T from 'three'
import {start,flush,here,local,emit,box,face,cyl,ball,line,frame,arc,solid,source,halo,room,panels,lintel,windowPane} from './model.js'
import {pi,tau,abs,sin,cos,both,walnut,oak,dark,ebony,wood,iron,gold,bronze,cream,ivory,sand,stone,black,green,tan,port,leather,linen,honey,flame,opal,
seed,object,shape,surface,turned,hoop,bead,strand,moulding,flower,picture,candle,bracket,curtain,ceilingRose} from './fittings.js'
import {book,casework,deskLamp,writingTools,lightFixture} from './joinery.js'
import {H,low,mid,back,front,sx,sz,a0,a1,block} from './plan.js'
const oxblood='652b2411',sienna='ac664311',umber='6441251',ivoryPaper='f3e1b810'
function globe(x,z){
  solid(x,z,1.07,1.056)
  here(x,0,z,0,()=>{
    for(let j=0;j<3;j++)here(0,0,0,tau*j/3,()=>{
      turned(.457,.033,0,.083,.966,walnut,'baluster')
      cyl(.457,.089,0,.076,.079,bronze)
      line([.437,.269,0],[0,.299,0],.042,walnut)
    })
    bead(0,.289,0,.112,bronze)
    hoop(0,1.013,0,.494,.494,.041,walnut,true,42)
    hoop(0,1.059,0,.491,.491,.008,bronze,true,48)
    local(0,1.054,0,-.043,-.391,-.394,()=>{
      cyl(0,0,0,.013,1.069,gold)
      for(const i of both)bead(0,i*.505,0,.029,bronze)
      hoop(0,0,0,.445,.445,.022,gold,false,46)
      for(let i=0;i<36;i++){
        let t=i*tau/36
        line([.436*cos(t),.436*sin(t),.019],[.455*cos(t),.455*sin(t),.019],.0036,ebony)
      }
      emit(new T.SphereGeometry(1,48,32),0,0,0,.414,.414,.414,'fae7bd34')
    })
  })
}
function ladder(){
  here(-18.243,0,1.921,pi/2,()=>{
    line([-3.177,3.296,.059],[1.285,3.296,.059],.024,bronze)
    for(const s of both){
      const x=s*.306
      line([x,.104,.813],[x,3.507,.073],.036,walnut,true)
      line([x,.404,.999],[x,2.325,.58],.019,gold)
      for(let y of [.404,2.323])line([x,y,.905-y*.218],[x,y,1.087-y*.218],.014,bronze)
      hoop(x,3.293,.127,.071,.071,.019,gold)
      local(x,.102,.821,0,0,pi/2,()=>cyl(0,0,0,.074,.066,bronze,1,13))
    }
    for(let j=1;j<=11;j++){
      const y=.286*j
      box(0,y,.851-y*.218,.587,.045,.122,oak)
      box(0,y+.012,.91-y*.218,.581,.027,.011,bronze)
    }
    solid(0,.556,.745,1.064)
  })
}
function folio(x,y,z,rotation){
  here(x,y,z,rotation,()=>{
    // Folding walnut book cradle with an open engraved volume.
    box(0,.037,0,.791,.058,.331,walnut)
    for(let i of both){
      line([i*.246,.044,-.155],[i*.246,.279,-.143],.021,bronze)
      line([i*.246,.046,.104],[i*.246,.236,-.104],.022,bronze)
    }
    local(0,.226,0,.574,0,0,()=>{
      box(0,0,0,.923,.047,.622,wood)
      box(0,.059,.294,.926,.114,.054,walnut)
      box(0,.026,0,.872,.031,.538,oxblood)
      for(const j of both){
        local(j*.214,.069,0,0,0,.062*j,()=>{
          box(0,0,0,.426,.069,.509,ivoryPaper)
          for(let k=-1;k<=1;k++)box(0,.014*k,.256,.421,.0014,.003,sand)
        })
      }
      shape(surface(32,4,(u,v)=>{
        const t=abs(2*u-1)
        return [(u-.5)*.854,.092+.049*Math.pow(t,.442)+.014*sin(t*pi),(.5-v)*.508]
      }),'ffffff35')
      line([0,.086,.267],[.014,.056,.38],.007,port,true)
    })
  })
}
function longTable(){
 const x=-13.491,z=4.452
 here(x,0,z,0,()=>{
   solid(0,0,3.691,1.494)
   for(const s of both){
     here(s*1.33,0,0,0,()=>{
       box(0,.127,0,.452,.161,1.302,wood)
       box(0,.209,0,.465,.043,1.28,walnut)
       for(const j of both){
         cyl(0,.042,j*.498,.155,.077,bronze,1,12)
         turned(0,.219,j*.328,.154,.481,walnut,'baluster',14)
         cyl(0,.389,j*.328,.097,.029,gold)
       }
       box(0,.678,0,.454,.079,1.238,dark)
       box(0,.705,0,.606,.104,1.343,walnut)
     })
     box(0,.678,.61*s,3.356,.141,.087,walnut)
     for(let i=-2;i<=2;i++){
       frame(i*.641,.673,s*.657,.533,.087,.012,.019,bronze)
       bead(i*.641,.671,s*.688,.023,gold)
     }
   }
   line([-1.321,.294,0],[1.321,.294,0],.061,walnut,true)
   for(let [y,w,h,d,k] of [[.746,3.558,.082,1.38,dark],[.784,3.638,.038,1.452,bronze],[.824,3.697,.063,1.494,walnut],[.863,3.592,.016,1.408,oak]])
     box(0,y,0,w,h,d,k)
   local(0,.874,0,-pi/2,0,0,()=>{
     face(0,0,0,3.288,1.136,'63443511')
     frame(0,0,.001,3.299,1.149,.008,.005,gold)
     frame(0,0,.002,3.246,1.094,.004,.004,gold)
     for(const a of both)for(const b of both)flower(a*1.548,b*.478,.004,.047,bronze)
   })
   folio(-.049,.883,.101,0)
   for(const s of both)deskLamp(s*1.37,.879,-.205,-s*.325)
   book(-1.126,.88,.312,.47,.305,.063,oxblood,-.167)
   book(-1.179,.952,.277,.409,.274,.064,green,.124,true)
   book(1.049,.875,.345,.451,.263,.043,walnut,-.042)
   book(1.061,.922,.339,.394,.283,.066,ebony,.069)
   book(1.087,.997,.342,.39,.27,.057,oxblood,.215,true)
   writingTools(.776,.883,-.206)
   for(let j=0;j<5;j++)line([-1.051,.905+j*.017,-.26+j*.044],[-.569,.905+j*.017,-.32+j*.044],.037,ivoryPaper)
 })
 for(let j of both)for(let i=-1;i<=1;i++){
   const moved=i===0&&j===1
   if(moved)continue
   chair(x+i*1.073,z+j*1.23, (j===1?pi:0)+i*.087,i===0?leather:'82644811')
 }
 // One pulled-back reading chair leaves an open approach to the book stand.
 chair(-16.041,z+.119,-pi*.5+.079,'73433411',true)
}
function libraryTrim(){
 const x=-13.8,z=4.5
 for(let j=0;j<4;j++){
   const dx=1.425+j*2.342
   box(-18.8+dx,4.077,z,.137,.188,8.692,walnut)
   box(-18.8+dx,3.978,z,.049,.018,8.694,bronze)
 }
 for(let j=0;j<4;j++){
   let dz=1.017+j*2.321
   box(x,4.081,dz,9.6,.186,.151,walnut)
   box(x,3.974,dz,9.6,.021,.053,bronze)
 }
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   local(x- .062+i*2.342,4.154,z+j*2.321,-pi/2,0,0,()=>{
     frame(0,0,0,2.062,2.041,.039,.052,sand)
     frame(0,0,0,1.926,1.899,.028,.052,bronze)
     local(0,0,.019,pi,0,0,()=>{
       face(0,0,0,1.893,1.857,'fff9e9110')
       flower(0,0,.016,.106,bronze)
     })
   })
 }
 for(const [x,z,r,w] of [[-18.8,4.5,pi/2,9],[-8.8,4.5,-pi/2,9],[-13.8,9,pi,10],[-13.8,0,0,10]])here(x,0,z,r,()=>{
   for(let [y,h,d,k] of [[3.697,.103,.227,wood],[3.771,.035,.271,bronze],[3.869,.127,.319,walnut],[3.972,.073,.383,dark],[4.032,.066,.461,bronze],[4.115,.102,.532,walnut]])box(0,y,d*.52,w,h,d,k)
   for(let i=-w/2+.076;i<w/2;i+=.138)box(i,3.877,.337,.065,.088,.053,oak)
 })
}
function hiddenPortal(y,wide=false){
 // The disguised leaf is parked open, inside the room and outside the path.
 const span=1.686
 here(-18.558,y,7.386,-pi/2,()=>{
   cyl(0,1.401,0,.047,2.755,bronze)
   for(let h of [.27,1.328,2.528])cyl(0,h,0,.064,.224,gold)
 })
 here(-17.731,y,7.718,pi+.225,()=>{
   casework(0,0,span,2.427,.274,{plain:false,highlights:false,base:.497,seedValue:wide?661:114})
   box(0,1.189,-.067,span,2.402,.116,walnut)
   for(let i of both){
     frame(.393*i,1.247,-.137,.672,2.044,.051,.038,oak)
     frame(.393*i,1.247,-.163,.596,1.966,.016,.022,bronze)
     for(let j=0;j<3;j++)box(.841*i,.297+j*.926,.124,.035,.081,.369,gold)
   }
   line([-.71,.897,.372],[-.71,1.186,.372],.021,gold)
   for(let h of [.897,1.186])line([-.71,h,.241],[-.71,h,.372],.016,bronze)
 })
}
export function library(){
 start('library')
 room('library','73513a1','low')
 libraryTrim()
 lightFixture(-13.5,2.354,4.458,1.197,4.165)
 // North stacks flank the card room. The high west run carries the brass ladder rail.
 for(let j of both){
   casework(-13.8+j*3.19,.145,3.172,3.57,.364,{highlights:true,seedValue:423+j})
   bracket(-13.8+j*1.418,1.991,.267,1,.862)
 }
 here(-18.8,0,2.873,pi/2,()=>{
   casework(0,.119,4.981,3.607,.372,{highlights:true,seedValue:26})
 })
 here(-18.8,0,6.5,pi/2,()=>{
   casework(-1.753,.154,1.192,3.597,.348,{seedValue:51})
   here(0,3.054,0,0,()=>casework(0,.189,2.254,.532,.283,{plain:true,base:.092,collision:false,seedValue:51}))
 })
 hiddenPortal(0)
 ladder()
 globe(-16.47,1.429)
 for(let j of both){
   here(-13.8+j*3.074,0,9,pi,()=>{
     windowPane(2.458,.654,2.567,1.231,.18)
     curtain(0,.361,2.81,3.703,.043,'65402d12',.606)
   })
   here(-8.8,0,j===1?7.227:1.076,-pi/2,()=>{
     picture(0,2.07,.177,j===1?1.609:1.432,j===1?1.205:1.067,j===1?4:5)
   })
 }
 here(-13.8,0,9,pi,()=>{
   object('vintage_grandfather_clock_01',0,.012,.582,2.83)
   solid(0,.535,.889,.594)
   for(let j of both)bracket(j*1.044,2.039,.221,2,.905)
 })
 here(-14.02,0,4.481,0,()=>{
   face(0,.014,0,6.324,4.795,'f4dfca26',true)
   for(const j of both)for(let i=0;i<117;i++){
     const u=i*.04-2.324
     box(j*3.192,.009,u,.094,.006,.018,'b39b6c10')
   }
 })
 longTable()
 source(-10.472,2.878,3.937,1.922,2)
 source(-14.199,2.042,7.162,.739,3)
 flush()
}

export function spiral(){
 start('stair',[-22.8,-18.8,4,9],0,8.62)
 box(sx,8.686,sz,4,.139,5,walnut)
 box(sx,-.104,sz,4,.171,5,'edd3b55')
 const count=26,dt=(a1-a0)/count,rise=H/count
 const at=(t,y,r)=>[sx+r*cos(t),y,sz+r*sin(t)]
 const step=new T.Shape([new T.Vector2(.352,-.04),new T.Vector2(1.85,-.187),new T.Vector2(1.85,.187),new T.Vector2(.352,.04)])
 const tread=new T.ExtrudeGeometry(step,{depth:.11,bevelEnabled:false})
 tread.rotateX(-pi/2)
 for(let j=0;j<count;j++){
   const t=a0+dt*j,y=rise*(j+1)
   here(sx,y,sz,-t-dt/2,()=>{
     emit(tread,0,-.11,0,1,1,1,walnut)
     emit(tread,0,.004,0,.967,.046,.912,'6e2b2212')
   })
   // Golden nosing and a pair of turned supports at every tread.
   line(at(t,y+.004,.486),at(t,y+.004,1.824),.014,bronze)
   line(at(t,y-.109,.489),at(t+dt,y+rise-.109,.489),.064,wood)
   line(at(t,y-.142,1.773),at(t+dt,y+rise-.142,1.773),.064,wood,true)
   if(j%3===0){line(at(t,y-.063,.624),at(t,y-.063,1.593),.014,honey);source(...at(t,y-.156,1.324),.298,0,.138)}
   for(let r of [.54,1.774]){
     const [x,yy,z]=at(t,y,r)
     line([x,y-.091,z],[x,y+.882,z],.022,iron)
     for(let h of [.041,.712,.779])cyl(x,y+h,z,.039,.04,gold,1,9)
     turned(x,y+.089,z,.034,.614,bronze,'baluster',8)
     for(const [h,rad,k] of [[.126,.021,iron],[.774,.023,bronze],[.882,.049,walnut]])line(at(t,y+h,r),at(t+dt,y+h+rise,r),rad,k)
   }
 }
 for(let l of [0,H]){
   const wedge=new T.Shape([new T.Vector2(0,0),new T.Vector2(2,-2*Math.tan(a0)),new T.Vector2(2,2*Math.tan(a0))])
   const base=new T.ExtrudeGeometry(wedge,{depth:.143,bevelEnabled:false})
   base.rotateX(-pi/2)
   emit(base,sx,l-.143,sz,1,1,1,'e6d1b32')
   for(const i of both)line([sx+.46,l+.014,sz+i*.29],[sx+1.848,l+.014,sz+i*1.286],.017,bronze)
   here(-18.8,l,sz,-pi/2,()=>{
     const h=l===0?H:4.12
     panels(-2.5,-.89,h,wood,dark)
     panels(.89,2.5,h,wood,dark)
     lintel(1.78,h)
   })
   source(sx+1.36,l+1.774,sz,1.628,2)
 }
 // A continuous dark fluted central column and a ceiling lantern over the curved run.
 cyl(sx,4.29,sz,.458,8.58,wood,1,48)
 for(let i=0;i<28;i++)here(sx,0,sz,i*tau/28,()=>cyl(.459,4.31,0,.019,8.617,i%4?walnut:bronze,1,6))
 for(let i=0;i<14;i++)cyl(sx,i*.65+.113,sz,.487,.034,bronze,1,32)
 cyl(sx,8.554,sz,1.866,.146,bronze,1,48)
 cyl(sx,8.439,sz,1.709,.083,'fdf0c29',1,48)
 for(let j=0;j<16;j++){
   const angle=tau*j/16
   line([sx,8.391,sz],at(angle,8.391,1.782),.025,wood)
 }
 for(let r of [.61,1.104,1.701])hoop(sx,8.394,sz,r,r,.034,gold,true,48)
 source(sx,8.163,sz,4.253,2)
 let n=60
 for(const [x,z,r,w] of [[sx-2,sz,pi/2,4.834],[sx,4,0,3.512],[sx,9,pi,3.512]])here(x,0,z,r,()=>{
   box(0,4.304,0,w+.521,8.62,.131,walnut)
   for(let i=0;i<3;i++)here(0,.026+i*2.774,0,0,()=>{
     casework(0,.038,w,2.66,.202,{plain:true,base:.189,seedValue:n++,collision:false})
     box(0,2.561,.318,w-.154,.033,.053,honey)
     source(0,2.033,.696,1.694,0,.394)
   })
 })
 flush()
}

function crestChair(x,z,rotation){
 here(x,0,z,rotation,()=>{
   seat('desk chair',0,.608,.098)
   solid(0,0,.962,.821)
   // Five brass casters and a hydraulic spindle beneath a tall leather swivel.
   for(let i=0;i<5;i++)here(0,0,0,i*tau/5,()=>{
     strand([[.015,.197,0],[.221,.162,0],[.403,.116,0],[.407,.082,0]],.032,bronze,8)
     bead(.409,.061,0,.057,ebony)
   })
   cyl(0,.244,0,.072,.354,ebony)
   cyl(0,.332,0,.094,.049,gold)
   cushion(0,.431,0,.852,.154,.782,.061,'66352411')
   cushion(0,.529,.033,.837,.167,.767,.076,tan)
   const patch=(u,t)=>{
     const f=2*u-1,grow=1+.091*sin(t*4.6)+.172*Math.pow(t,4)
     const y=.526+t*.935+.043*Math.cos(pi*f)*Math.pow(t,4)
     const p=sin(f*3*pi+t*pi*4.5)*sin(f*3*pi-t*pi*4.5)
     const z=-.34+.139*f*f-t*.104+.023*p
     return [f*.405*grow,y,z]
   }
   shape(surface(39,46,patch),tan)
   shape(surface(21,14,(u,v)=>{
     const [x,y,z]=patch(u,v);return[x,y+.003,z-.112]
   },true),'6d352111')
   for(const t of [0,1]){
     const path=Array.from({length:16},(_,i)=>{
       const [x,y,z]=patch(i/15,t);return[x,y,z-.057]
     })
     strand(path,.072,tan,26,9)
   }
   for(const s of both){
     const pts=Array.from({length:15},(_,j)=>{
       const [x,y,z]=patch(s===1?1:0,j/14);return[x,y,z-.057]
     })
     strand(pts,.083,tan,23,10)
     for(let i=0;i<27;i++){
       const [x,y,z]=patch(s===1?.992:.008,i/27)
       bead(x,y,z+.037,.0118,gold,1,5)
     }
     const x=s*.452
     for(let z of [-.183,.258])turned(x,.456,z,.048,.346,bronze,'spindle')
     strand([[x,.924,-.247],[x,.81,.02],[x,.792,.241],[x,.756,.302]],.071,tan,16,10)
     bead(x,.748,.304,.065,tan)
     bead(x,.743,.358,.022,bronze)
   }
   for(let j=0;j<6;j++)for(let i=0;i<5;i++){
     const [x,y,z]=patch(.138+i*.168+.068*(j%2),.135+j*.144)
     bead(x,y,z+.012,.016,leather,1,7)
   }
 })
}
function executiveDesk(){
 const x=-15.8,z=4.391
 here(x,0,z,0,()=>{
   solid(0,0,2.87,1.263)
   for(const s of both){
     const x=s*1.025
     // Two drawer pedestals with raised fields, fluted corners and recessed brass feet.
     box(x,.419,0,.629,.653,1.093,dark)
     for(const [y,w,h,d,k] of [[.042,.625,.073,1.127,bronze],[.097,.677,.045,1.163,gold],[.149,.663,.066,1.151,walnut],[.726,.636,.096,1.123,oak]])box(x,y,0,w,h,d,k)
     for(let j=0;j<3;j++){
       const cy=.264+j*.187
       box(x,cy,-.565,.518,.174,.043,walnut)
       frame(x,cy,-.589,.484,.147,.009,.012,bronze)
       for(let t of both)bead(x+t*.078,cy,-.614,.019,gold)
       strand([[x-.076,cy,-.619],[x-.059,cy-.035,-.627],[x+.06,cy-.035,-.627],[x+.076,cy,-.619]],.008,gold,9)
     }
     box(x,.442,.556,.538,.521,.037,walnut)
     frame(x,.444,.58,.485,.448,.036,.033,oak)
     frame(x,.444,.59,.414,.381,.013,.019,bronze)
     for(let i of both){
       const u=x+i*.289
       cyl(u,.439,.543,.037,.487,oak,1,12)
       for(let h of [.209,.261,.663])cyl(u,h,.543,.048,.027,gold)
     }
     for(let i=0;i<3;i++)here(x+s*.33,0,(i-1)*.348,s*pi*.5,()=>frame(0,.447,0,.298,.458,.022,.018,oak))
   }
   box(0,.511,.349,1.418,.508,.087,wood)
   frame(0,.515,.402,1.294,.374,.021,.029,bronze)
   frame(0,.515,.402,1.216,.304,.011,.022,oak)
   for(let [y,w,h,d,k] of [[.757,2.736,.106,1.152,wood],[.808,2.806,.042,1.198,bronze],[.853,2.888,.073,1.276,walnut],[.892,2.829,.019,1.221,oak],[.901,2.777,.014,1.197,walnut]])
     box(0,y,0,w,h,d,k)
   local(0,.91,0,-pi/2,0,0,()=>{
     frame(0,0,.001,2.609,1.026,.009,.004,gold)
     face(0,0,.005,1.325,.808,'4d291b11')
     frame(0,0,.007,1.238,.758,.008,.005,bronze)
   })
   object('marble_bust_01',-.984,.916,.112,.746,.386)
   deskLamp(1.002,.919,.102,pi+.324,false)
   book(-.397,.92,.098,.321,.263,.031,oxblood,.11,true)
   face(.073,.922,-.084,.235,.317,'fff9f215',true)
   line([.241,.936,-.243],[.294,.932,-.051],.009,ebony)
   line([.294,.932,-.051],[.301,.932,-.026],.009,gold)
   writingTools(.395,.925,.225)
   // A fluted tumbler on a coaster.
   cyl(.847,.926,-.234,.094,.014,leather)
   vessel('Tumbler',.847,.929,-.234)
   cyl(.847,.979,-.234,.049,.099,'d4a57713',1.1,12)
   hoop(.847,1.032,-.234,.057,.057,.004,gold,true,18)
   vessel()
   for(let j=0;j<4;j++)box(-.776,.928+j*.015,-.357,.27,.015,.199,j===3?leather:ivoryPaper,-.085)
 })
 crestChair(x,3.23,.116)
 for(let j of both)chair(x+1.025*j,5.712,pi+j*.304,'57312a11',true)
}
function officeWindows(){
 here(-15.8,0,1.5,0,()=>{
   windowPane(3.46,.591,2.773,.756,.233)
   for(let i=0;i<25;i++){
     const y=.677+i*.116
     const w=y<=2.773?3.417:3.41*Math.sqrt(1-Math.pow((y-2.773)/.756,2))
     local(0,y,.416,-.307,0,0,()=>box(0,0,0,w,.021,.11,ebony))
   }
   for(let i of both){
     box(i*.996,1.956,.469,.021,2.59,.011,wood)
     box(i*.311,1.988,.473,.022,2.777,.015,wood)
   }
   curtain(0,.622,3.966,3.514,.041,'85715c12',.943)
   for(let j of both)bracket(j*2.611,1.996,.188,1,.816)
 })
}
function officeCeiling(){
  here(-15.8,0,5.25,0,()=>{
    for(const [x,z,r,w] of [[0,-3.75,0,6],[0,3.75,pi,6],[-3,0,pi/2,7.5],[3,0,-pi/2,7.5]])here(x,0,z,r,()=>{
      for(const [y,h,d,k] of [[3.451,.041,.137,'41452c0'],[3.511,.019,.168,bronze],[3.582,.082,.239,'3035230'],[3.647,.05,.291,'6161420'],[3.663,.024,.316,honey]])box(0,y,d*.5,w,h,d,k)
      for(let j of both)source(j*w*.278,3.804,.362,1.747,2,.646)
    })
    local(0,3.83,0,pi/2,0,0,()=>{
      frame(0,0,0,4.861,6.38,.054,.063,cream)
      frame(0,0,0,4.618,6.137,.016,.048,bronze)
      for(let i of both)for(let j of both){
        local(i*1.923,j*2.704,0,0,0,i*j*pi*.25,()=>{
          flower(0,0,.031,.186,cream,12)
          hoop(0,0,.023,.211,.211,.013,sand)
          bead(0,0,.062,.036,gold)
        })
      }
    })
    // Brass tiers with linen shades echo the smaller private office reference.
    here(0,2.386,-.678,0,()=>{
      cyl(0,.744,0,.016,1.487,bronze)
      ceilingRose(0,1.475,0,.761)
      for(let yy of [.236,.724])cyl(0,yy,0,.103,.066,gold,.73,20)
      for(let [a,r,y] of [[0,.845,.198],[.831,.434,.629]]){
        for(let i=0;i<4;i++)here(0,y,0,a+i*pi/2,()=>{
          line([0,0,0],[r,0,0],.016,bronze)
          cyl(r,.163,0,.015,.323,gold)
          cyl(r,.311,0,.181,.217,'ffdf9a137',.58,48)
          for(let [f,d] of [[.211,.188],[.426,.109]])cyl(r,f,0,d,.021,bronze,1,24)
          bead(r,.434,0,.027,gold,1.644)
          halo(r,.314,0,.665,.258)
        })
      }
      source(0,.581,0,3.907,0,.571)
    })
  })
}
export function study(){
 start('study',[-18.8,-12.8,1.5,9],H,3.87)
 here(0,H,0,0,()=>{
   room('study','52553d0','office')
   officeCeiling()
   officeWindows()
   here(-18.8,0,3.676,pi/2,()=>{
     casework(0,.156,3.408,3.304,.389,{highlights:true,seedValue:113})
     casework(-4.549,.161,1.093,3.263,.321,{base:.569,seedValue:46})
   })
   hiddenPortal(0,true)
   here(-12.8,0,3.617,-pi/2,()=>{
     picture(-.682,2.086,.175,1.578,1.101,0)
     picture(.797,2.098,.175,.978,.836,5)
     bracket(1.593,1.896,.194,1,.771)
   })
   here(-15.8,0,9,pi,()=>{
     for(const j of both)casework(j*1.993,.15,1.638,3.347,.332,{highlights:true,seedValue:27+j})
     box(0,.492,.357,2.319,.978,.454,wood)
     box(0,.995,.357,2.334,.083,.529,black)
     for(let i=-1;i<=1;i++)moulding(.726*i,.527,.59,.618,.636,gold)
     object('mantel_clock_01',0,1.037,.371,.279)
     picture(0,2.287,.176,1.739,1.286,4)
     solid(0,.346,2.353,.625)
     for(let i of both){
       turned(.814*i,1.04,.396,.087,.315,gold)
       candle(.814*i,1.345,.396,.021,.141)
     }
   })
   face(-15.783,.009,5.059,3.984,5.788,'ffc5b327',true)
   executiveDesk()
   source(-15.824,2.236,3.044,1.028,3)
 })
 flush()
}
