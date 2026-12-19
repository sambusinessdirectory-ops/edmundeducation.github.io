import * as T from 'three'
import {seat} from './model.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {here,local,emit,box,ball,line,cyl,solid} from './model.js'
import {walnut,wood,dark,leather,gold,bronze,turned,bead,flower,both,tau,sin,cos,shape,surface,strand} from './fittings.js'
const parts=new Map()
export function cushion(x,y,z,w,h,d,r,k){
  const code=[w,h,d,r].join(',')
  if(!parts.has(code))parts.set(code,new RoundedBoxGeometry(w,h,d,2,r))
  emit(parts.get(code),x,y,z,1,1,1,k)
}
// A stitched bead that follows the radiused corners of a boxed seat cushion.
function welt(w,d,y,z,r,trim){
  const pts=[]
  for(let i=0;i<4;i++){
    const x=(w*.5-r)*(i===0||i===3?1:-1),zz=(d*.5-r)*(i<2?1:-1)
    for(let j=0;j<=5;j++){
      const t=i*tau/4+j*tau/20
      pts.push([x+r*cos(t),y,z+zz+r*sin(t)])
    }
  }
  for(let i=0;i<pts.length;i++)line(pts[i],pts[(i+1)%pts.length],.0065,trim)
}
export function chair(x,z,yaw,k=leather,club=false){
 const w=club?.927:.624,d=club?.826:.599,h=club?1.213:1.167
 here(x,0,z,yaw,()=>{
   seat(club?'armchair':'chair',0,.544,club?.104:.06)
   solid(0,0,w,d)
   for(let a of both)for(let b of both){
     const xx=a*(w*.5-.063),zz=b*(d*.5-.06)
     turned(xx,.021,zz,club?.069:.051,club?.224:.345,walnut,'baluster',11)
     cyl(xx,.044,zz,.043,.041,bronze,1,10)
   }
   if(club){
     cushion(0,.287,0,w-.058,.219,d-.029,.052,k)
     welt(w-.05,d-.024,.273,0,.049,dark)
   }else{
     cushion(0,.346,0,w,.11,d,.019,walnut)
     for(let j=0;j<13;j++)bead((j/12-.5)*w*.887,.355,d*.5,.009,bronze,1,5)
   }
   const seatW=club?w-.178:w-.046,seatD=d-.067
   cushion(0,.464,.033,seatW,.17,seatD,.068,k)
   welt(seatW+.004,seatD+.005,.475,.033,.066,club?'44201b11':'64442f11')
   const back=(u,t,backside=false)=>{
     const a=2*u-1, c=Math.abs(a),shoulder=club?.087:.036
     let b=.365+t*(h-.365)+.042*(1-a*a)*t*t
     let zz=-d*.435-t*.092+a*a*(club?.138:.092)
     const xx=a*(w*.443+shoulder*sin(t*2.34)*.312)
     if(backside)return [xx,b,zz-.095-.031*(1-a*a)*sin(t*2.828)]
     if(club){
       const delta=sin((u-.14)*5.55*Math.PI+t*7.852)*sin((u-.14)*5.55*Math.PI-t*7.852)
       zz+=.041+.025*delta
     }else zz+=.016*(1-c)*sin(t*2.82)
     return [xx,b,zz]
   }
   shape(surface(club?36:14,club?26:12,back),k)
   shape(surface(16,12,(u,t)=>back(u,t,true),true),club?k:walnut)
   // Curved rear edges are closed and piped along the entire upholstery seam.
   for(let s of [0,1]){
     const pts=[],trim=[],backTrim=[]
     for(let i=0;i<13;i++){
       let a=back(s,i/12),b=back(s,i/12,true)
       pts.push([a[0],a[1],(a[2]+b[2])*.5])
       let c=back(.047+s*.906,i/12,true)
       trim.push([c[0],c[1],c[2]-.009])
       let e=back(.049+s*.902,i/12)
       backTrim.push([e[0],e[1],e[2]+.006])
     }
     strand(pts,club?.087:.051,club?k:walnut,19,10)
     strand(trim,.0077,dark,18)
     strand(backTrim,.0077,dark,18)
     for(let i=1;i<16;i++){
       const [x,y,z]=back(.068+s*.864,.092+i*.052)
       bead(x,y,z+.007,.0088,bronze,1,5)
       if(club){
         const p=back(.051+s*.898,.097+i*.05,true)
         bead(p[0],p[1],p[2]-.012,.0065,bronze,1,5)
       }
     }
   }
   for(let t of [0,1]){
     const rail=[],trim=[]
     for(let j=0;j<=16;j++){
       const [x,y,z]=back(j/16,t),p=back(j/16,t,true)
       rail.push([x,y,(z+p[2])*.5])
       trim.push([x,y-(t?.045:0),p[2]-.017])
     }
     strand(rail,club?.086:.059,club?k:wood,20,11)
     strand(trim,.008,club?dark:bronze,19)
     for(let i of [0,16]){
       const p=rail[i]
       bead(...p,club?.091:.062,club?k:walnut,1.048,10)
       if(t&&!club){
         turned(p[0],p[1],p[2],.052,.124,walnut,'baluster',12)
         bead(p[0],p[1]+.129,p[2],.025,gold,1.237)
       }
     }
   }
   if(club){
     for(let j=0;j<3;j++)for(let i=0;i<4;i++){
       const [x,y,z]=back(.235+i*.18-.079*(j%2),.305+j*.202)
       bead(x,y,z+.0018,.014,dark,1.025,7)
     }
     for(let s of both){
       const xx=s*w*.434
       cushion(xx,.478,.04,.147,.412,d*.896,.072,k)
       const path=[[xx,.94,-.322],[xx,.777,-.154],[xx,.711,.047],[xx,.694,.237],[xx,.674,.362]]
       strand(path,.104,k,17,12)
       bead(xx,.674,.364,.107,k,1,13)
       for(let i=0;i<12;i++){
         const t=i*tau/12
         bead(xx+.078*cos(t),.674+.077*sin(t),.441,.008,bronze,1.04,5)
       }
       for(let j=0;j<7;j++)bead(xx,.372+.033*j,.411,.0076,bronze,1.06,5)
     }
   }else{
     const top=back(.5,1)
     for(let s of both){
       strand([[0,top[1]+.134,top[2]-.053],[s*.106,top[1]+.091,top[2]-.05],[s*.185,top[1]+.052,top[2]-.031],[s*.238,top[1],top[2]]],.034,walnut,10)
     }
     flower(0,top[1]+.083,top[2]-.009,.069,bronze,8)
   }
 })
}
