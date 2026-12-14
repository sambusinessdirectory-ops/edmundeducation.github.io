// Dimensions in metres. North is -Z. Coordinates in plan data are [west, east, north, south].
export const H=4.5, mid=H/2, back=-2.9, front=1.05, low=-.63
export const sx=-20.8,sz=6.5, a0=.62, a1=2*Math.PI-a0
export const areas={
  hall:[-6,6,-6,9], west:[-8.8,-6,-5,9], east:[6,8.8,-5,9],
  library:[-18.8,-8.8,0,9], cards:[-18.8,-8.8,-7,0],
  music:[8.8,18.8,0,9], bar:[8.8,18.8,-8.5,0], garden:[8.8,18.8,-11.2,-8.5],
  stair:[-22.8,-18.8,4,9],
  master:[-12.8,-6,-3.5,9], study:[-18.8,-12.8,1.5,9], guest:[6,13.5,1,9]
}
// x,z and normal axis of shared walls, opening width, storey
export const doors=[
  [-6,3.8,'x',3.85,0],[6,3.8,'x',3.85,0],
  [-8.8,3.8,'x',3.45,0],[8.8,3.8,'x',3.45,0],
  [-8.8,-2.9,'x',2.15,0],[8.8,-2.9,'x',2.15,0],
  [-13.8,0,'z',2.45,0],[13.8,0,'z',3.6,0],[13.8,-8.5,'z',6.8,0],
  [-18.8,6.5,'x',1.78,0],[-18.8,6.5,'x',1.78,1],
  [-12.8,6.5,'x',1.7,1],[-6,4,'x',2.25,1],[6,4,'x',2.25,1]
]
export const places=[
  // id, name, floor, initial position and yaw/pitch, plan label position
  ['hall','Grand Hall',0,0,7.91,0,.108,0,4],
  ['west','West Passage',0,-7.4,7.6,0,.035,-7.4,1],
  ['library','Grand Library',0,-10.04,1.584,2.198,-.022,-13.8,4.1],
  ['stair','Hidden Stair',0,-18.35,6.5,1.54,.1,-20.8,6.5],
  ['cards','Card Room',0,-10.277,-1.159,.869,-.024,-13.8,-3.5],
  ['east','East Passage',0,7.4,-4.1,Math.PI,.025,7.4,1],
  ['music','Sunken Lounge',0,9.45,4.6,-1.57,-.09,13.8,4.5],
  ['bar','Private Bar',0,9.9,-2.15,-1.18,.04,13.8,-4.4],
  ['garden','Conservatory',0,13.8,-8.861,0,.036,13.8,-11.5],
  ['gallery','Upper Gallery',1,-4.5,5.98,-.62,.01,0,7.7],
  ['master','Principal Suite',1,-7.048,6.544,.654,.075,-9.4,2.7],
  ['study','Private Study',1,-14.312,7.871,.394,-.033,-15.8,5.25],
  ['guest','Guest Suite',1,6.86,3.18,-2.12,.01,9.75,5]
]
export const obstacles=[]
export function block(x,z,w,d,y=0){
  obstacles.push([x-w/2,x+w/2,z-d/2,z+d/2,y])
}
const within=(x,z,b,r=0)=>x>=b[0]+r&&x<=b[1]-r&&z>=b[2]+r&&z<=b[3]-r
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const lower=['west','east','library','cards','music','bar','garden'], upper=['master','study','guest']
export const pit=[11,16.6,1.8,7.2]
export function height(x,z,y){
  const r=.27, level=y>mid?1:0, ax=Math.abs(x)
  // The two stairways are continuous slopes under the tread geometry.
  if(within(x,z,areas.stair,r)){
    const dx=x-sx,dz=z-sz,t=(Math.atan2(dz,dx)+Math.PI*2)%(Math.PI*2)
    const radius=Math.hypot(dx,dz)
    if(radius<.73) return
    if(t>=a0&&t<=a1) return radius<1.658?H*(t-a0)/(a1-a0):undefined
    if(radius>1.7&&dx<1.52) return
    return level*H
  }
  if(ax<=6-r&&z>=-6+r&&z<=9-r){
    if(z<=back-r) return mid
    if(ax<=2.08-r&&z<=front) return mid*clamp((front-z)/(front-back),0,1)
    if(ax>=3.05+r && z<=front) return mid+mid*clamp((z-back)/(front-back),0,1)
    if(z<front || (z<front+r && ax>2.08-r && ax<3.05+r)) return
    if(level && z<6.5+r && ax<3.05+r) return
    return level*H
  }
  for(const [cx,cz,dir,w,f] of doors){
    if(f!==level)continue
    const dx=Math.abs(x-cx),dz=Math.abs(z-cz)
    if((dir==='x'?dx:dz)<.32&&(dir==='x'?dz:dx)<w/2-r-.06)return H*f
  }
  if(!level&&z<=-11.2+r&&Math.hypot(x-13.8,Math.min(0,z+11.2))<=5-r)return 0
  for(const k of level?upper:lower){
    if(!within(x,z,areas[k],r))continue
    if(k==='music'&&within(x,z,pit)){
      return low*clamp((x-11)/.96,0,1)
    }
    return H*level
  }
}
export function travel(p,dx,dz){
  // Small substeps also keep collisions reliable after a dropped frame.
  let steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.055))
  function attempt(x,z){
    const y=height(x,z,p.y)
    if(!Number.isFinite(y)||Math.abs(y-p.y)>.13)return false
    for(const b of obstacles){
      if(Math.abs(b[4]-y)>1.1)continue
      if(x>b[0]-.22&&x<b[1]+.22&&z>b[2]-.22&&z<b[3]+.22)return false
    }
    Object.assign(p,{x,z,y})
    return true
  }
  dx/=steps; dz/=steps
  for(let j=0;j<steps;j++){
    if(!attempt(p.x+dx,p.z+dz)){
      if(dx)attempt(p.x+dx,p.z)
      if(dz)attempt(p.x,p.z+dz)
    }
  }
}
export function areaAt({x,z,y}){
  if(x>10&&x<17&&z< -8.25)return 'garden'
  if(within(x,z,areas.stair)||x<-18.3&&Math.abs(z-6.5)<.75)return 'stair'
  for(const id of y>mid?upper:lower)if(within(x,z,areas[id]))return id
  if(z<-11.2)return 'garden'
  if(z<1.06&&y>0)return 'steps'
  return y>mid?'gallery':'hall'
}
