import {areaAt,H,mid,back,front} from './plan.js'

// Capture the projected axes of actual rug and runner planes as the rooms are built.
// Room geometry is batched and culled later, so a visible-only raycast would miss some rugs.
const mats=[]
export function registerMat(center,right,end,room){
 const u=right.sub(center),v=end.sub(center)
 mats.push({center,room,u:u.divideScalar(u.lengthSq()),v:v.divideScalar(v.lengthSq())})
}
export function surface(x,y,z){
 const room=areaAt({x,y,z})
 const onFlight=z>back&&z<front&&Math.abs(x)<6.04&&(Math.abs(x)<2.1||Math.abs(x)>3.03)
 for(const {center:c,u,v,room:r} of mats){
  if(Math.abs(c.y-y)>(onFlight?.36:.12))continue
  const dx=x-c.x,dz=z-c.z
  if(Math.abs(dx*u.x+dz*u.z)<=1.002 && Math.abs(dx*v.x+dz*v.z)<=1.002)
    return r==='hall'&&onFlight?'runner':'rug'
 }
 if(onFlight||room==='stair'&&y>.03&&y<H-.03||room==='music'&&y<-.01&&x<11.97)return 'stair'
 if(room==='garden')return 'tile'
 if(room==='hall'||room==='steps'&&y<=mid+.1)return 'marble'
 return 'timber'
}

// One phase unit spans two hoof contacts. The run has a longer flight phase.
export function contact(prev,phase,pace){
 const offset=.246+.082*pace
 const index=Math.floor((phase-offset)*2)
 if(index===Math.floor((prev-offset)*2))return null
 return index%2===0?'L':'R'
}
