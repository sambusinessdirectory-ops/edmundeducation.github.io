import {areas,doors,H} from './plan.js'

// Test the cone in world space as well as its screen rectangle. Oblique
// doorways otherwise expose a lot of geometry in the corners of the rectangle.
function cone(eye,axis,plane,a,lo,hi,b,bottom,top){
  const offset=plane-eye[axis],length=Math.abs(offset)
  if(length<.44)return null
  const sign=Math.sign(offset)
  const l=(lo-eye[a])/length,r=(hi-eye[a])/length
  const u=(bottom-eye[b])/length,v=(top-eye[b])/length
  return box=>{
    const near=sign*((sign>0?box.min:box.max)[axis]-eye[axis])
    const far=sign*((sign>0?box.max:box.min)[axis]-eye[axis])
    return far>=-.05&&
      box.max[a]-eye[a]>=l*(l>0?near:far)&&
      box.min[a]-eye[a]<=r*(r<0?near:far)&&
      box.max[b]-eye[b]>=u*(u>0?near:far)&&
      box.min[b]-eye[b]<=v*(v<0?near:far)
  }
}
export function doorway(eye,index){
  const [x,z,axis,w,f]=doors[index]
  const wall=axis==='x'?x:z,centre=axis==='x'?z:x
  const half=w*.5+.075
  const high=f*H+(w>3?3.67:3.18)
  let low=f*H-.14
  // Looking up from downstairs, the gallery slab blocks the foot of each
  // upper door. Raise the lower bound only where the slab spans every ray.
  if(index>=12&&eye.y<H-.25&&eye.z>1.25&&eye.z<8.85&&Math.abs(eye.x)<13){
    const side=Math.sign(x),run=Math.abs(x-eye.x),edge=3.12-side*eye.x
    if(edge>.2&&run>edge)low=Math.max(low,eye.y+(H-.09-eye.y)*run/edge-.04)
  }
  return cone(eye,axis,wall,axis==='x'?'z':'x',centre-half,centre+half,'y',low,high)
}
export function marble(eye){
  const [l,r,b,t]=areas.hall
  return cone(eye,'y',0,'x',l-.53,r+.53,'z',b-.53,t+.53)
}
export function inView(info,box){
  if(!info?.volume.intersectsBox(box))return false
  if(info.floor&&!info.floor(box))return false
  for(const route of info.routes){
    let ok=true
    for(let i=0;i<route.length;i++)if(!route[i](box)){ok=false;break}
    if(ok)return true
  }
  return false
}
