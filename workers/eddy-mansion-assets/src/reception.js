import {bench} from './softgoods.js'
import * as T from 'three'
import {start,flush,emit,here,local,box,face,cyl,ball,line,frame,arc,solid,windowPane,panels,lintel,source,halo} from './model.js'
import {pi,tau,abs,sin,cos,both,walnut,oak,dark,ebony,wood,iron,gold,bronze,cream,ivory,sand,stone,black,green,tan,port,leather,linen,honey,flame,opal,crystal,
seed,object,shape,surface,turned,hoop,bead,strand,moulding,flower,picture,candle,bracket,curtain,ceilingRose} from './fittings.js'
import {areas,H,back,front,mid} from './plan.js'
const rich='431d151',umber='6540251',limestone='d7c2a22',champagne='e6be793',botticino='faebd52'
const pear=new T.OctahedronGeometry(1,0)
const diamond=new T.IcosahedronGeometry(1,0)
function drop(x,y,z,r,dy=2.39){
  emit(pear,x,y,z,r,r*dy,r,crystal)
  bead(x,y+r*(dy+.28),z,r*.381,gold,1)
}
function garland(p0,p1,dip,count=9,width=.027){
 const pts=[]
 for(let i=0;i<=count;i++){
   const f=i/count,px=(1-f)*p0[0]+p1[0]*f,py=(1-f)*p0[1]+p1[1]*f-dip*4*f*(1-f),pz=(1-f)*p0[2]+p1[2]*f
   emit(diamond,px,py,pz,width,width*1.22,width,crystal)
   pts.push([px,py,pz])
 }
 for(let i=1;i<pts.length;i++)line(pts[i-1],pts[i],.0067,bronze)
}
function lustre(){
 here(0,4.169,-.772,0,()=>{
  const h=4.831
  ceilingRose(0,h,0,1.278)
  for(let j=0;j<12;j++){
    here(0,h-.286-j*.107,0,j*pi/2,()=>hoop(0,0,0,.039,.079,.011,bronze,false,13))
  }
  cyl(0,1.962,0,.032,3.236,bronze)
  turned(0,2.97,0,.197,.437,gold,'baluster',24)
  for(let j=0;j<3;j++){
    let y=.662+j*.708
    bead(0,y,0,.166-j*.022,crystal,1.42,10)
    turned(0,y+.156,0,.19,.414,gold,'baluster',18)
    cyl(0,y+.084,0,.237-j*.032,.045,bronze,1.21,24)
  }
  turned(0,.201,0,.415,.384,bronze,'urn',24)
  drop(0,.107,0,.076,1.822)
  // Three branching tiers with swags, hand-turned cups, prisms and candles.
  for(const [idx,radius,y,count] of [[0,1.129,.822,14],[1,.86,1.535,10],[2,.556,2.224,7]]){
    for(let j=0;j<count;j++){
      const a=(j+idx*.45)*tau/count
      here(0,y,0,a,()=>{
        const r=radius
        strand([[.103,.16,0],[r*.34,.175,0],[r*.599,-.069,0],[r*.76,-.097,0],[r*.968,.024,0],[r,.236,0]],.026,gold,13)
        strand([[r*.422,.094,0],[r*.591,.219,0],[r*.739,.234,0],[r*.808,.117,0],[r*.715,.093,0]],.014,bronze,11)
        turned(r,.128,0,.12,.123,gold,'urn',12)
        cyl(r,.259,0,.111,.019,champagne,1,16)
        candle(r,.274,0,.029,idx===0?.233:.205)
        for(let i=0;i<3;i++){
          let x=r*(.588+i*.176),y=-.138-.111*(i%2)
          line([x,i===2?.018:-.064,0],[x,y,0],.006,bronze)
          drop(x,y-.083,0,.043)
        }
        garland([r,.192,0],[r*cos(tau/count),.192,-r*sin(tau/count)],.176,8,.023)
        if(j%2===0||idx===2)garland([r*.938,.135,0],[.112,idx===2?1.066:1.253,0],.224,16,.0315)
      })
    }
  }
  for(let i=0;i<14;i++)here(0,.593,0,i*tau/14,()=>garland([.14,-.459,0],[.377,.016,0],.086,7,.032))
  source(0,1.257,0,7.45,0,1.074)
  source(0,2.411,0,3.94,0,.753)
 })
}
function newel(x,y,z,lamp=false){
 here(x,y,z,0,()=>{
   box(0,.121,0,.211,.245,.211,ebony)
   for(let [a,d,r,k] of [[.045,.044,.243,bronze],[.224,.033,.235,oak],[.274,.029,.184,gold],[.896,.045,.201,bronze],[.952,.057,.224,walnut],[1.003,.024,.193,gold]])box(0,a,0,r,d,r,k)
   turned(0,.238,0,.112,.643,rich,'baluster',14)
   for(let y of [.337,.647,.754])cyl(0,y,0,.088,.023,bronze,1,14)
   if(lamp){
     turned(0,1.011,0,.113,.267,gold,'baluster')
     cyl(0,1.263,0,.171,.042,gold,.85,22)
     bead(0,1.423,0,.147,'ffe2a59',1.206,17)
     turned(0,1.557,0,.109,.089,bronze,'base',18)
     bead(0,1.658,0,.033,gold,1.53)
     for(let i=0;i<4;i++)here(0,0,0,i*pi/2,()=>strand([[.09,1.264,0],[.138,1.34,0],[.147,1.458,0],[.089,1.571,0]],.009,bronze,8))
     halo(0,1.418,0,.76,.476);source(0,1.434,0,.64,0,.145)
   }else{
     bead(0,1.107,0,.078,gold,1.159,11)
   }
 })
}
function balustrade(x,y,z,X,Y,Z,panels,foot=false){
 const run=Math.hypot(X-x,Z-z),dy=Y-y,pitch=run/panels
 here(x,y,z,Math.atan2(z-Z,X-x),()=>{
   const at=(u,h)=>[u*run,u*dy+h,0]
   for(const [h,d,k] of [[.121,.024,iron],[.879,.031,iron],[.923,.025,bronze],[.977,.058,rich]])
    line(at(0,h),at(1,h),d,k,h<.968)
   for(let i=0;i<=panels;i++){
     const t=i/panels
     if(i===0||i===panels){newel(...at(t,0),foot&&i===0);continue}
     line(at(t,-.011),at(t,.917),.023,iron,true)
     for(let hh of [.128,.184,.813,.879])cyl(...at(t,hh),.039,.041,bronze,1,8)
     turned(...at(t,.23),.034,.543,iron,'spindle',8)
   }
   // Pitch-correct C-scrolls follow the stringer on the flights and flatten on the gallery.
   for(let j=0;j<panels;j++){
     const to=(a,h)=>at((j+.5+a)/panels,h)
     for(let dir of both){
       const path=(a,h)=>to(a*dir,h)
       const a=[[0,.151],[.29,.246],[.355,.37],[.26,.432],[.156,.401],[.19,.339]]
       for(let mirror of [false,true]){
         const arr=a.map(([u,h])=>path(u,mirror?1.012-h:h))
         strand(arr,.0146,iron,10,5)
         bead(...arr[arr.length-1],.026,bronze,1.29,5)
       }
       strand([path(0,.184),path(.132,.356),path(.326,.506),path(.132,.652),path(0,.831)],.015,iron,9,5)
     }
     const c=to(0,.508)
     hoop(...c,.064,.083,.012,bronze,false,12)
     bead(...c,.029,gold,1.51,6)
   }
 })
}
function flight(x1,x2,first){
 const count=13,w=x2-x1,c=(x1+x2)*.5,f=first?0:mid,begin=first?front:back,end=first?back:front,step=(end-begin)/count,dir=Math.sign(step),rise=mid/count,rw=w*(first?.684:.704)
 for(let i=0;i<count;i++){
   const top=f+(i+1)*rise,cz=begin+(i+.5)*step,tip=begin+i*step
   box(c,top/2-.028,cz,w,top-.056,abs(step)+.002,wood)
   box(c,top-rise*.5,tip-.008*dir,w-.02,rise,.02,limestone)
   box(c,top-.032,cz,w+.014,.064,abs(step)+.068,botticino)
   box(c,top-.059,tip-dir*.031,w-.01,.018,.038,sand)
   // Separate tread and riser for crisp woven edges, with a brass rod at the inner corner.
   box(c,top+.005,cz,rw,.012,abs(step)+.061,port)
   face(c,top+.012,cz,rw,abs(step)+.067,'ffffff14',true)
   here(c,top-rise*.5,tip-dir*.036,first?0:pi,()=>face(0,.004,0,rw,rise+.009,'f2e4df14'))
   for(const j of both){
     box(c+j*rw*.5,top-rise*.5,tip-dir*.009,.011,rise,.067,port)
     box(c+j*rw*.5,top+.01,cz,.016,.013,abs(step)+.068,'c395573')
     bead(c+j*(rw*.5+.041),top+.036,tip+step*.802,.032,bronze,1,7)
   }
   line([c-rw*.5-.051,top+.036,tip+step*.802],[c+rw*.5+.051,top+.036,tip+step*.802],.017,gold)
 }
 for(const dx of [x1+.107,x2-.107])balustrade(dx,f+.099,begin,dx,f+mid+.083,end,8,first)

}
function classicalColumn(x,z){
  solid(x,z,.882,.882)
  here(x,0,z,0,()=>{
    box(0,.296,0,.756,.592,.756,stone)
    for(let a of [0,1,2,3])here(0,0,0,a*pi/2,()=>{
      frame(0,.316,.384,.624,.31,.022,.014,sand)
      frame(0,.316,.387,.56,.249,.011,.019,bronze)
      flower(0,.318,.39,.096,sand)
    })
    for(let [y,w,h,k] of [[.048,.898,.096,limestone],[.115,.816,.05,cream],[.531,.83,.052,stone],[.602,.898,.092,ivory],[3.946,.827,.108,stone],[4.045,.966,.115,cream]])
      box(0,y,0,w,h,w,k)
    turned(0,.636,0,.407,.242,stone,'base',32)
    for(let [y,r,h,k] of [[.707,.391,.042,sand],[.792,.335,.059,cream],[.858,.326,.029,gold],[3.56,.296,.029,gold],[3.626,.312,.091,stone],[3.823,.397,.114,cream],[3.908,.419,.051,sand]])cyl(0,y,0,r,h,k,1,40)
    // Sculpt the flutes into the shaft, keeping a continuous surface.
    shape(surface(144,10,(u,v)=>{
      const a=u*tau,r=.309-.028*v-.018*Math.pow(Math.abs(sin(a*9)),.72)
      return [r*sin(a),.858+2.738*v,r*cos(a)]
    }),ivory)
    for(let i=0;i<16;i++)here(0,3.627,0,tau*i/16,()=>{
      local(.304,.107,0,0,0,-.59,()=>emit(pear,0,0,0,.055,.149,.063,stone))
      bead(.344,.156,0,.028,bronze)
    })
    for(let j of [0,1,2,3])here(0,0,0,pi*j/2,()=>{
      for(const i of both){
        hoop(.314*i,3.827,.345,.083,.083,.019,sand,false,16)
        bead(.314*i,3.827,.342,.04,bronze)
      }
    })
  })
}

export function bouquet(x,y,z,height=1,white=false){
 const rand=seed(7916+Math.round(Math.abs(z*53)))
 local(x,y,z,0,0,0,()=>{
   if(white)object('antique_ceramic_vase_01',0,0,0,.69)
   else{
     turned(0,0,0,.291,.582,bronze,'planter',24)
     for(let [a,r] of [[.027,.185],[.181,.107],[.542,.267],[.582,.291]])cyl(0,a,0,r,.022,gold,1,24)
     cyl(0,.546,0,.235,.036,ebony)
   }
   for(let i=0;i<49;i++){
     const t=i*2.39996,len=rand()*.368+.263,x=cos(t)*len,z=sin(t)*len,y=.671+rand()*.43
     const pts=[[0,.525,0],[x*.45,y*.31+.481,z*.45],[x*.767,y,z*.767],[x,y-.107,z]]
     strand(pts,.006,'3f48230',5,4)
     for(let m=0;m<3;m++){
       const a=t+(m-1)*.85
       local(x*(.62+.16*m),y-.032*m,z*(.62+.16*m),-.84*(m-1)+rand()*.57,pi/2-a,.42,()=>{
         emit(diamond,0,0,.08,.066,.023,.157,['3641240','6263310','7c81380','414a250'][(i+m)%4])
       })
     }
   }
   for(let i=0;i<27;i++){
     const a=i*2.39996,t=Math.sqrt((i+.3)/27),x=.459*t*cos(a),z=.459*t*sin(a),y=.977+.391*(1-t*t)+rand()*.142
     line([0,.56,0],[x,y,z],.006,'4451240')
     const colour=i%8===1?'97393912':i%5===1?'e9c49b12':'fff3d712'
     local(x,y,z,-.83+.59*t,pi*.5-a,0,()=>{
       for(let j=0;j<6;j++){
         const angle=j*pi/3
         local(.057*cos(angle),.057*sin(angle),0,0,-.46,angle,()=>emit(diamond,0,0,0,.057,.053,.041,colour))
       }
       bead(0,0,.032,.045,'ffe2ac12',.957,7)
     })
   }
 },height)
}
function consoleUnit(sign){
  const x=sign*4.802
  here(x,0,1.114,0,()=>{
    box(0,1.985,-.05,2.31,3.976,.078,wood)
    moulding(0,2.503,0,1.96,2.667,bronze)
    moulding(0,.59,0,1.88,.69,bronze)
    box(0,.109,.029,2.151,.222,.124,dark)
    box(0,1.039,.036,2.152,.087,.103,walnut)
    picture(0,2.448,.117,1.579,1.497,sign<0?0:3)
    // Paired serpentine console cabinets with veined marble, banding and brass pulls.
    box(0,.496,.383,1.616,.628,.568,rich)
    for(const i of both)for(const j of both)turned(i*.702,.024,.383+.202*j,.085,.204,bronze,'baluster')
    for(const [y,w,h,d,k] of [[.193,1.695,.075,.614,walnut],[.236,1.63,.021,.582,gold],[.811,1.644,.069,.612,walnut],[.858,1.721,.024,.664,bronze],[.918,1.769,.098,.694,black]])box(0,y,.383,w,h,d,k)
    for(const i of both){
      box(i*.383,.513,.678,.741,.416,.038,walnut)
      frame(i*.381,.513,.705,.674,.341,.02,.015,bronze)
      hoop(i*.128,.527,.77,.046,.046,.009,gold)
      bead(i*.128,.57,.761,.019,gold)
    }
    solid(0,.381,1.676,.714)
    if(sign<0)object('mantel_clock_01',0,.969,.403,.321)
    else object('horse_statue_01',0,.969,.424,.473,0,'8454353')
    for(let j of both){
      turned(.641*j,.97,.394,.113,.221,bronze,'spindle',12)
      candle(.641*j,1.172,.394,.021,.136)
    }
    source(0,1.439,.603,.532,0,.259)
  })
}
function cornice(){
  box(0,9.095,1.5,12,.19,15,cream)
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
    const x=-4.165+i*2.777,z=-4.18+j*2.84
    here(x,8.977,z,0,()=>{
      for(let a of both){
        for(const [inset,d,y,k] of [[1.29,.108,-.039,limestone],[1.203,.074,-.039,ivory],[1.136,.025,-.048,gold]]){
          box(a*inset,y,0,d,.094,inset*2+.076,k)
          box(0,y,a*(inset+.025),inset*2,.094,d,k)
        }
      }
      if(!(i>0&&i<3&&j===1)){
        cyl(0,-.012,0,.296,.058,ivory,1,20)
        hoop(0,-.046,0,.305,.305,.012,bronze,true)
        local(0,-.064,0,pi/2,0,0,()=>flower(0,0,0,.222,sand))
      }
    })
  }
  for(let i=0;i<5;i++){
    const x=-5.553+2.777*i
    box(x,8.873,1.5,.187,.258,14.51,ivory)
    box(x,8.739,1.5,.073,.021,14.51,bronze)
  }
  for(let i=0;i<6;i++){
    const z=-5.6+2.84*i
    box(0,8.871,z,11.51,.259,.21,ivory)
    box(0,8.737,z,11.51,.021,.077,bronze)
  }
  for(const [x,z,r,len] of [[-6,1.5,pi/2,15],[6,1.5,-pi/2,15],[0,-6,0,12],[0,9,pi,12]])here(x,0,z,r,()=>{
    for(const [y,h,d,k] of [[8.387,.039,.318,gold],[8.481,.164,.343,stone],[8.617,.108,.496,cream],[8.72,.097,.604,sand],[8.78,.089,.709,ivory]])box(0,y,.04+d/2,len,h,d,k)
    for(let i=-len*.5+.15;i<len*.5;i+=.193)box(i,8.508,.416,.106,.127,.118,cream)
  })
}
function upperJoinery(){
 for(const side of both){
   const x=side*4.525
   box(x,H-.19,5.025,2.95,.348,7.95,stone)
   box(x,H-.021,5.025,2.95,.042,7.95,'edc8b35')
   box(x,H-.09,.98,2.95,.23,.17,oak)
   for(let [y,depth,h,k] of [[4.079,.243,.075,oak],[4.139,.254,.031,bronze],[4.205,.267,.104,dark],[4.267,.279,.033,gold],[4.34,.29,.126,wood],[4.435,.339,.077,walnut],[4.494,.369,.035,gold]]){
     box(side*3.081,y,3.851,depth,h,5.639,k)
     box(side*4.47,y,1.123,3.062,h,depth,k)
   }
   for(let i=0;i<31;i++)box(side*2.926,4.207,1.183+i*.178,.079,.101,.112,walnut)
   for(let z of [1.391,6.494])classicalColumn(side*3.36,z)
   balustrade(side*3.118,H,1.043,side*3.118,H,6.628,10)
   {
     // Plaster panels on the undersides of the gallery.
     for(let z of [2.49,5.04,7.591])local(side*4.624,4.119,z,pi/2,0,0,()=>{
       frame(0,0,0,2.178,2.309,.071,.063,sand)
       frame(0,0,.016,2.001,2.12,.025,.063,bronze)
     })
   }
 }
 box(0,4.31,7.75,6.1,.338,2.5,stone)
 box(0,H-.021,7.75,6.1,.042,2.5,'edc8b35')
 for(const [y,d,h,k] of [[4.123,.222,.136,walnut],[4.221,.244,.053,bronze],[4.34,.261,.17,wood],[4.44,.28,.08,oak],[4.487,.294,.021,gold]])box(0,y,6.55,6.15,h,d,k)
 for(let i=0;i<34;i++)box(-2.937+.178*i,4.143,6.419,.11,.104,.09,oak)
 balustrade(-3.119,H,6.628,3.119,H,6.628,12)
 for(const i of [-1,0,1])local(i*1.95,4.117,7.744,pi/2,0,0,()=>{
   frame(0,0,0,1.852,2.053,.072,.071,sand)
   frame(0,0,.016,1.675,1.872,.024,.063,bronze)
 })
}
function entryDoors(){
 here(0,0,9,pi,()=>{
   panels(-6,6,4.189,walnut,wood)
   box(0,1.655,.172,3.67,3.316,.197,ebony)
   for(const j of both){
     let x=j*.811
     box(x,1.578,.285,1.599,3.163,.105,rich)
     for(const [y,h] of [[.601,.946],[2.133,1.828]]){
       moulding(x,y,.353,1.334,h,gold)
       frame(x,y,.392,1.11,h-.223,.029,.06,bronze)
       if(y>1){
         box(x,y,.352,.972,1.441,.029,walnut)
         hoop(x,y,.384,.399,.618,.019,bronze)
         hoop(x,y,.383,.367,.567,.012,gold)
         flower(x,y,.387,.238,gold,14)
       }
     }
     const u=.182*j
     box(u,1.29,.392,.136,.59,.036,bronze)
     for(let y of [1.135,1.433])line([u,y,.399],[u,y,.52],.024,gold)
     cyl(u,1.286,.52,.03,.346,gold)
     box(j*1.791,1.643,.291,.208,3.31,.203,wood)
     box(j*1.791,1.643,.392,.058,3.31,.039,bronze)
     bracket(j*2.237,1.978,.244,3,1.139)
     // Cabinets face the doors at the ends of the entrance gallery.
     picture(j*4.279,2.365,.191,1.772,1.313,j<0?2:1)
     cabinetBench(j*4.28,.639)
   }
   for(let y of [3.211,3.303,3.427]){
     box(0,y,.288,4.073,.115,.265,y===3.303?bronze:oak)
   }
   for(let i=-11;i<=11;i++)box(.164*i,3.346,.452,.095,.1,.055,wood)
   flower(0,3.692,.193,.172,gold,12)
   here(0,H,0,0,()=>{
     panels(-6,6,4.5,cream,cream,'plaster')
     picture(0,2.043,.163,3.79,2.252,1)
     for(let i of both){
       bracket(i*2.418,2,.215)
       here(i*4.306,0,.12,0,()=>windowPane(1.74,.603,2.763,.87,.066,false,3))
     }
     cabinetBench(0,.681,2.899)
   })
 })
}
function cabinetBench(x,z,w=1.963){
  bench(x,z,w,'58392c11')
}
function landing(){
  // Three fanlights set above a marble dado. Light reaches the treads through the actual bars.
  here(0,0,-6,0,()=>{
    panels(-6,6,9,cream,cream,'plaster')
    for(const j of [-1,0,1])here(j*3.55,0,.168,0,()=>{
      const w=j?2.37:3.06,h=j?6.08:6.54,r=w/2
      windowPane(w,2.64,h,r,.055,true,4)
      arc(0,h,.206,r+.212,r+.212,.058,stone)
      arc(0,h,.231,r+.257,r+.257,.017,bronze)
      arc(0,h,.195,r-.116,r-.116,.012,bronze)
      for(const i of both){
        box(i*(r+.197),(h+2.64)*.5,.182,.088,h-2.64,.141,limestone)
        box(i*(r+.244),(h+2.64)*.5,.232,.024,h-2.64,.059,bronze)
        box(i*(r+.134),h,.189,.382,.162,.283,stone)
      }
      box(0,h+r+.143,.213,.224,.336,.209,botticino)
      flower(0,h+r+.15,.339,.092,bronze)
      box(0,2.402,.164,w+.484,.306,.206,limestone)
      frame(0,2.396,.286,w+.129,.177,.038,.04,cream)
    })
    for(const i of both){
      box(i*1.919,5.508,.177,.159,6.274,.276,limestone)
      bracket(i*1.919,4.163,.423,2,.826)
      for(const sign of both){
        line([i*3.55+.112*sign,7.984,.171],[i*3.55+.882*sign,7.984,.171],.013,bronze)
        bead(i*3.55+.91*sign,7.984,.171,.029,gold)
      }
      flower(i*3.55,7.984,.177,.112,bronze)
    }
  })
  box(0,mid*.5,-4.45,12,mid,3.1,stone)
  for(const j of both)face(2.721*j,mid+.013,-4.311,5.425,2.384,'ffc4a928',true)
  for(const i of both){
    here(i*5.16,mid,-5.044,0,()=>{
      solid(0,0,.648,.648)
      box(0,.397,0,.521,.794,.521,black)
      for(const y of [.056,.784])box(0,y,0,.687,.112,.687,stone)
      for(const y of [.149,.703])box(0,y,0,.572,.031,.572,bronze)
      bouquet(0,.843,0,.838,true)
    })
  }
}
export function hall(){
 start('hall',areas.hall,0,9)
 face(0,0,1.5,12,15,'ffffff4',true);flush(true)
 lustre()
 landing()
 for(let j of both){
   here(-j*6,0,0,j*pi/2,()=>{
     // The gallery floor seals the wall over the passage. Over the open
     // stair, join the two storeys directly with a matching oak entablature.
     const center=j*2.475
     box(center,4.369,.054,7.071,.301,.114,wood)
     for(let [y,h,d,k] of [[4.238,.048,.181,oak],[4.278,.021,.203,bronze],[4.361,.128,.153,walnut],[4.451,.047,.196,oak],[4.491,.025,.222,gold]]){
       box(center,y,d/2,7.03,h,d,k)
     }
     const u=-3.8*j
     panels(j===1?-9:-6,u-1.925,4.24,walnut,wood)
     panels(u+1.925,j===1?6:9,4.24,walnut,wood)
     here(u,0,0,0,()=>lintel(3.85,4.24,true,false))
     here(0,H,0,0,()=>{
       const d=-j*4
       panels(j===1?-9:-6,d-1.125,4.5,cream,cream,'plaster')
       panels(d+1.125,j===1?6:9,4.5,cream,cream,'plaster')
       here(d,0,0,0,()=>lintel(2.25,4.5,false,true))
       picture(j*1.624,1.96,.174,2.64,1.879,j<0?2:0)
       bracket(-j*1.948,1.942,.18)
       bracket(j*4.24,1.772,.19)
     })
     for(let z of [1.615,6.163])bracket(-z*j,1.898,.184,2,.91)
   })
   const x=j*2.565
   box(x,1.125,-.93,.963,2.25,3.95,wood)
   box(x,2.198,-.93,1,.043,3.986,gold)
   box(x,2.268,-.93,1,.112,4.035,stone)
   moulding(x,1.184,1.068,.77,1.885,gold)
   bracket(x,1.487,1.137,1,.869)
   bouquet(x,2.329,.468,.985)
   consoleUnit(j)
   source(j*4.118,2.687,3.84,1.212,3)
 }
 flush()
 flight(-2.08,2.08,true)
 for(let j of both)flight(j>0?3.05:-6,j>0?6:-3.05,false)
 upperJoinery()
 cornice()
 entryDoors()
 source(0,3.235,4.806,2.933,2)
 source(0,4.045,-2.335,2.148,3)
 source(0,6.404,7.197,2.149,3)
 flush()
}
