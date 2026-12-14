import * as T from 'three'
import {here,local,box,face,cyl,line,frame,emit,start,room,solid,flush,windowPane,source,halo} from './model.js'
import {H,areas} from './plan.js'
import {pi,tau,sin,cos,both,shape,surface,turned,bead,hoop,strand,flower,moulding,object,picture,curtain,bracket,cream,stone,ivory,sand,black,iron,gold,bronze,walnut,wood,oak,dark,ebony,opal,flame,honey,crystal} from './fittings.js'
import {endTable,barrel,lustre,drawers,readingLamp,fire,ceilingPrint,cornice,overhead,tray,disk} from './decor.js'
import {cushion,chair} from './upholstery.js'
import {book,casework} from './joinery.js'
import {bouquet} from './reception.js'
import {hand,stack,tumbler,trayBar} from './tableware.js'

const felt='ffffff112',oxblood='6c2c2311',rail='431e1b11',sea='2937350'
function wheel(){
 const rand=[3,5,3,7,4,6,4]
 // A turned column sits on a low lobed plinth. The rail, veneer, fillets and
 // cup rims are separate pieces so highlights follow the joinery.
 solid(0,0,2.263,2.263)
 cyl(0,.079,0,.707,.109,dark,1,72)
 turned(0,.044,0,.876,.694,walnut,[[1,0],[.995,.043],[.911,.073],[.91,.108],[.69,.127],[.505,.179],[.257,.244],[.277,.339],[.422,.455],[.403,.51],[.287,.56],[.209,.636],[.239,.756],[.693,.88],[.836,.895],[.837,1]],72)
 for(let [r,y,h] of [[.859,.068,.023],[.668,.126,.012],[.227,.226,.028],[.332,.381,.019],[.207,.548,.031],[.71,.669,.019]]){
   cyl(0,y,0,r,h,bronze,1,72)
 }
 for(let j=0;j<24;j++)here(0,0,0,tau*j/24,()=>{
   strand([[.182,.521,0],[.236,.434,0],[.369,.361,0],[.326,.301,0],[.221,.255,0]],.014,oak,10)
 })
 cyl(0,.678,0,1.291,.131,wood,1.071,96)
 cyl(0,.706,0,1.388,.024,bronze,1,112)
 cyl(0,.774,0,1.421,.105,walnut,1.009,112)
 cyl(0,.827,0,1.452,.043,gold,1,112)
 cyl(0,.859,0,1.445,.047,walnut,1,112)
 cyl(0,.867,0,1.225,.049,'5e151712',1,128)
 face(0,.892,0,2.442,2.442,felt,true)
 for(let r of [1.308,1.427,1.215])hoop(0,.884,0,r,r,.006,gold,true,136)
 turned(0,.832,0,1,.138,rail,[[1.447,0],[1.49,.077],[1.522,.36],[1.52,.74],[1.501,.91],[1.467,1],[1.391,.93],[1.362,.741],[1.348,.391],[1.35,.24]],144)
 for(let [r,y,k] of [[1.489,.963,bronze],[1.52,.915,oxblood],[1.382,.947,oxblood]])hoop(0,y,0,r,r,.004,k,true,128)
 for(let j=0;j<7;j++){
   const angle=tau*(j+.42)/7
   chair(1.976*sin(angle),1.976*cos(angle),pi+angle,oxblood)
   here(0,0,0,angle,()=>{
     cyl(.263,.886,1.245,.073,.011,bronze,1,30)
     disk(.263,.8925,1.245,.061,black,36)
     hoop(.263,.895,1.245,.063,.063,.004,gold,true)
     if(j===2||j===6||j===4)tumbler(.263,.894,1.245,.577)
     for(let i=0;i<3;i++)stack(-.221+.096*i,.893,.898+(i===1?-.04:0),rand[(j+i)%7],(j+i)%4)
     hand(.121,.893,.795,pi+.11*sin(angle),[[6,2],[0,3],[4,7],[3,6],[7,5],[2,1],[5,0]][j])
     for(let i=0;i<2;i++)stack(-.062+i*.073,.894,.58+.058*i,1+(i+j)%2,j%4)
     for(let i=0;i<10;i++)bead((i-4.5)*.093,.765,Math.sqrt(1.429**2-((i-4.5)*.093)**2),.01,bronze,1,6)
   })
 }
}
export function games(){
 const x=-13.181,z=-3.662
 start('cards')
 room('cards',sea,'damask',{customCeiling:true})
 face(x,.014,z,5.982,5.704,'fff4db26',true)
 cornice(-13.8,4.18,-3.5,10,7,false)
 tray(-13.8,4.18,-3.5,8.242,5.154,'c9ae84110',false)
 for(let i of both){
   box(-13.8+i*2.48,4.069,-3.5,.117,.139,4.856,walnut)
   box(-13.8+i*2.48,4.003,-3.5,.031,.023,4.856,bronze)
   for(let t of both){
     const xx=-13.8+i*3.185,zz=-3.5+t*1.156
     ceilingPrint(xx,4.127,zz,1.196,2.178,'dbc9ad110')
     overhead(xx,4.109,zz,1.234,2.199,.045,.057,bronze)
   }
 }
 here(x,0,z,0,wheel)
 lustre(x,4.091,z,2.127,1.13,'silk',8)
 fire(-18.8,-3.516,pi/2,'club')
 for(let i of both){
   casework(-13.8+3.266*i,-6.814,2.607,3.491,.411,{seedValue:78+i*13,highlights:true})
   bracket(-13.8+i*1.676,1.931,-6.787,2,.81)
   here(-18.8,0,-3.537+i*2.156,pi/2,()=>bracket(0,2.266,.222,2,.927))
 }
 picture(-13.8,2.241,-6.813,2.558,1.736,0)
 drawers(-13.8,-6.445,2.515,.686,.989,black,3)
 trayBar(-14.343,.998,-6.411)
 object('marble_bust_01',-13.176,1.003,-6.441,.494,-.449)
 here(-8.8,0,-5.36,-pi/2,()=>{
   picture(0,2.224,.232,1.863,1.292,4)
   drawers(0,.514,1.81,.609,.89)
   readingLamp(.543,.9,.477,.975,true)
   book(-.467,.893,.562,.396,.25,.081,wood,.064,true)
 })
 here(-8.8,0,-.893,-pi/2,()=>bracket(0,1.875,.176,2,.843))
 here(-10.772,0,0,pi,()=>{
    picture(0,2.248,.211,2.074,1.363,5)
    source(0,1.771,.762,.783,2)
 })
 here(-16.879,0,0,pi,()=>{
   picture(0,2.297,.202,1.992,1.494,2)
   for(let i of both)bracket(1.363*i,1.961,.202,1,.776)
 })
 for(let a of both)for(let b of both){
   source(-13.68+a*2.575,3.019,z+b*1.754,1.312,2)
 }
 source(-12.401,2.496,-1.422,1.852,3)
 source(-10.183,1.963,-3.076,1.319,3)
 source(-15.812,1.596,-3.819,1.221,2)
 flush()
}
export function passage(id,x){
 const west=x<0
 start(id)
 room(id,walnut,'full',{customCeiling:true})
 barrel(x,-4.954,2.633,13.887,3.523,.631,5,false)
 for(const z of [-2.009,3.414,7.363])lustre(x,4.095,z,2.813,.627,'passage',5)
 for(const z of [-.192,6.577])for(let j of both){
   here(x-j*1.4,0,z,j*pi/2,()=>bracket(0,1.977,.17,2,.816))
 }
 here(x,0,9,pi,()=>{
   picture(0,2.252,.189,1.83,1.298,west?5:4)
   drawers(0,.471,1.673,.537,.879,stone)
   if(west)bouquet(0,.883,.491,.443,true)
   else object('horse_statue_01',0,.889,.504,.384,0,'8f623e3')
   for(let i of both){
     turned(i*.661,.901,.445,.055,.261,bronze)
     bead(i*.661,1.212,.445,.041,flame,2.293)
     halo(i*.661,1.237,.445,.436,.272)
   }
 })
 here(x,0,-5,0,()=>windowPane(1.808,.74,2.772,.898,.201))
 const sign=west?-1:1
 here(x-1.4*sign,0,-2.622,sign*pi/2,()=>{
   picture(0,2.234,.207,2.292,1.437,west?3:0)
 })
 for(let i=0;i<3;i++){
   let z=-2.418+i*4.383
   face(x,.011,z,1.615,4.39,'ffffff14',true)
   source(x,1.916,z,1.523,3)
 }
 flush()
}
