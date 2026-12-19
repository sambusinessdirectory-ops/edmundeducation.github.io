import * as T from 'three'
import {baked} from './resources.js'

// Static faces get a dedicated rectangle. Small turned and carved pieces
// sample the same bake per vertex so that curved trim needs no UV seams.
const config={
  master:{width:2432,density:49}, guest:{width:2048,density:48},
  cards:{width:2176,density:46}, bar:{width:2304,density:46},
  music:{width:2176,density:44}, garden:{width:2048,density:44},
  west:{width:1664,density:42}, east:{width:1664,density:42},
  hall:   {width:2560,density:34},
  library:{width:2304,density:48},
  study:  {width:2048,density:54},
  stair:  {width:1536,density:32}
}
export const isHeritage=id=>!!config[id]
export const layouts={}
const pending=new Map()
export function bindBake(id){
 const info=pending.get(id),map=baked[id]
 if(!info)return true
 if(!map)return false
 if(map.image.width!==info.width||map.image.height!==info.height)throw Error('Lighting geometry mismatch in '+id)
 for(const m of info.meshes){
   const mat=m.userData.materials?.[0]||m.material
   mat.uniforms.hasLightmap.value=true
   mat.uniforms.lightmap.value=map
 }
 pending.delete(id)
 return true
}
export function layout(scene,strict=false){
 for(const id in config){
  const meshes=scene.children.filter(m=>m.name===id)
  if(!meshes.length)continue
  const {width,density}=config[id],rects=[]
  let nv=0,nt=0
  const list=[]
  for(const mesh of meshes){
    const a=mesh.geometry.attributes
    const links=new Float32Array(2*a.position.count)
    mesh.geometry.setAttribute('lightCoord',new T.BufferAttribute(links,2))
    mesh.userData.base=nv
    for(const [first,count] of mesh.userData.rects){
      for(let i=first;i<first+count;i+=4){
        const t=a.style.array[4*i+3]
        if(t===8||t===9||t===13)continue
        const v=new T.Vector3().fromBufferAttribute(a.position,i)
        const dist=j=>v.distanceTo(new T.Vector3().fromBufferAttribute(a.position,j))
        const u=dist(i+1),d=dist(i+2)
        if(u*d<.067||Math.min(u,d)<.062)continue
        const size=t===4?density*1.35:density
        const w=Math.ceil(size*u)+1,h=Math.ceil(size*d)+1
        rects.push({w,h,links,i,origin:nv+i})
      }
    }
    nv+=a.position.count;nt+=mesh.geometry.index.count/3
    list.push(links)
  }
  rects.sort((a,b)=>b.h-a.h||b.w-a.w)
  const pad=2
  let y=0,x=0,row=0
  for(const rect of rects){
    const {w,h,links,i}=rect
    if(w+2*pad>width)throw Error('Chart too wide')
    if(x+w+2*pad>width){x=0;y+=row;row=0}
    rect.left=x+pad;rect.top=y+pad
    for(let t=0;t<4;t++){
      links[2*(i+t)]=rect.left+.5+(t%2)*(w-1)
      links[2*(i+t)+1]=rect.top+.5+(t>>1)*(h-1)
    }
    x+=w+2*pad;row=Math.max(row,h+2*pad)
  }
  const packed=[],start=(y+row)*width
  let i=0
  for(const links of list)for(let j=0;j<links.length;j+=2){
    if(!links[j]){
      const p=start+packed.length
      links[j]=-(p%width+.5);links[j+1]=Math.floor(p/width)+.5
      packed.push(i)
    }
    i++
  }
  const height=Math.ceil((start+packed.length)/width)
  for(const links of list)for(let j=0;j<links.length;j+=2){
    links[j]/=width;links[j+1]/=height
  }
  pending.set(id,{width,height,meshes})
  if(!bindBake(id)&&strict)throw Error('Missing lighting for '+id)
  // The large baking work arrays are only needed by the authoring tools.
  if(typeof window!=='undefined')continue
  layouts[id]={meshes,rects,packed,width,height,nv,nt,start,lamps:meshes[0].userData.sources}
 }
}
