// Each level selects vertices of the original surface. UVs, normals, lightmap
// coordinates, circuits, pleats and glass IDs therefore stay in the same atlas.
import * as T from 'three'
import {MeshoptSimplifier as reducer} from 'three/addons/libs/meshopt_simplifier.module.js'

const samples=new Map(),sculptures=new WeakMap()
let simplify=false
// Only five imported sculptures need the optional simplifier. When WebAssembly
// is unavailable the exact originals remain valid at every distance.
if(reducer.supported)reducer.ready.then(()=>{simplify=true},()=>{})

function rows(map,base,width,height,columns,rows){
  const select=(x,n,s)=>Math.round(Math.round(x*s/n)*n/s)
  for(let y=0;y<=height;y++){
    const j=base+select(y,height,rows)*(width+1)
    for(let x=0;x<=width;x++)map[base+y*(width+1)+x]=j+select(x,width,columns)
  }
}
// Reduce an entire closed ring together, including its duplicate UV seam.
// The two caps of a cylinder use their own rim vertices.
function cuts(g,far){
  const p=g.parameters||{},n=g.attributes.position.count
  const {widthSegments:w,heightSegments:h,radialSegments:r,tubularSegments:t,segments:s}=p
  const grid=g.userData.grid
  const choose=(n,min,ratio=far ? .32 : .58)=>Math.min(n,Math.max(min,Math.round(n*ratio)))
  let x,y,u,v,caps=false,sets=1
  switch(g.type){
    case 'SphereGeometry':
      x=w;y=h;u=choose(x,far?4:6);v=choose(y,far?3:4);break
    case 'TubeGeometry':
      x=r;y=t;u=choose(x,far?3:4);v=choose(y,far?4:6,far?.43:.7);break
    case 'TorusGeometry':
      x=t;y=r;u=choose(x,far?9:14,far?.4:.68);v=choose(y,far?3:4);break
    case 'LatheGeometry':
      x=p.points.length-1;y=s;u=x;v=choose(y,far?5:8);break
    case 'CylinderGeometry':
      if(h!==1)return
      x=r;y=h;u=choose(x,far?4:7,far?.4:.66);v=1;caps=true;break
    default:
      if(!grid)return
      ;[x,y,sets]=grid
      // Keep the width of moving pleats and sharp lampshade folds.
      u=x===68&&y===21?x:choose(x,far?4:7,far?.42:.72)
      v=choose(y,far?4:7,far?.4:.69)
  }
  if(x===u&&y===v)return
  const ix=g.index.array
  const id=[g.type,n,x,y,u,v,sets,ix.length,ix[0],ix[1],ix[2],+!!p.radiusTop].join()
  if(samples.has(id))return samples.get(id)
  const select=new Uint16Array(n)
  const stride=(x+1)*(y+1)
  for(let j=0;j<sets;j++)rows(select,j*stride,x,y,u,v)
  if(caps)for(let j=stride;j<n;j+=2*x+1){
    for(let i=0;i<x;i++)select[j+i]=j+i
    for(let i=0;i<=x;i++)select[j+x+i]=j+x+Math.round(Math.round(i*u/x)*x/u)
  }
  const out=[]
  for(let i=0;i<ix.length;i+=3){
    const a=select[ix[i]],b=select[ix[i+1]],c=select[ix[i+2]]
    if(a!==b&&a!==c&&b!==c)out.push(a,b,c)
  }
  if(!out.length||out.length>=ix.length)return
  const reduced=new Uint16Array(out)
  samples.set(id,reduced)
  return reduced
}

export function component(g,base,start,count,cutout){
  let mid,far
  if(g.index&&count>48){
    if(g.userData.sculpture&&simplify){
      if(!sculptures.has(g)){
        const reduce=(ratio,error)=>reducer.simplify(g.index.array,g.attributes.position.array,3,
          Math.floor(count*ratio/3)*3,error,['LockBorder'])[0]
        sculptures.set(g,[reduce(.32,.003),reduce(.10,.009)])
      }
      ;[mid,far]=sculptures.get(g)
    }else{
      mid=cuts(g,false);far=cuts(g,true)
    }
  }
  return {base,start,count,cutout,mid,far}
}

const tmp=new T.Vector3()
function bounds(part,xyz,fold,last,box){
  for(let i=part.base;i<last;i++){
    tmp.fromArray(xyz,i*3)
    box.expandByPoint(tmp)
    if(fold&&fold[i*4+3]){
      tmp.x+=fold[i*4];tmp.y+=fold[i*4+1];tmp.z+=fold[i*4+2]
      box.expandByPoint(tmp);box.min.y=Math.min(box.min.y,tmp.y-.026)
      box.max.y=Math.max(box.max.y,tmp.y+.026)
    }
  }
}

// Three immutable index spans share a single vertex buffer. Keep the collision
// mesh independent, so changing a draw group can never move a camera or hoof.
export function partition(mesh,parts,cutouts){
  const g=mesh.geometry,xyz=g.attributes.position.array,fold=g.attributes.fold?.array
  const full=g.index.array,ranges=[]
  // Sort nearby details together within each shader. This limits the number
  // of draw calls even when looking sideways through several open doors.
  let mid=0,far=0,start=0,range
  function spread(x){
    let i=Math.floor(x*.87)+32
    i=(i|(i<<8))&0x0000f00f
    i=(i|(i<<4))&0x000c30c3
    return (i|(i<<2))&0x00249249
  }
  for(let i=0;i<parts.length;i++){
    const p=parts[i]
    const box=p.box=new T.Box3()
    bounds(p,xyz,fold,parts[i+1]?.base??xyz.length/3,box)
    const {x,y,z}=box.getCenter(tmp)
    p.key=spread(x)+(spread(y)<<1)+(spread(z)<<2)+(p.cutout?0x1000000:0)
  }
  parts.sort((a,b)=>a.key-b.key)
  for(const p of parts){
    const material=+(cutouts&&!p.cutout)
    if(!range||range.key!==p.key){
      range={key:p.key,start,count:0,box:new T.Box3(),material,
        mid,far,midCount:0,farCount:0}
      ranges.push(range)
    }
    range.box.union(p.box)
    range.count+=p.count;start+=p.count
    const m=p.mid?.length??p.count,f=p.far?.length??p.count
    range.midCount+=m;range.farCount+=f;mid+=m;far+=f
  }
  const ids=new full.constructor(full.length+mid+far)
  function copy(at,p,indices){
    if(!indices){
      ids.set(full.subarray(p.start,p.start+p.count),at)
      return at+p.count
    }
    for(let i=0;i<indices.length;i++)ids[at++]=indices[i]+p.base
    return at
  }
  let i=0,j=full.length,k=j+mid
  for(const p of parts){
    i=copy(i,p,null)
    j=copy(j,p,p.mid)
    k=copy(k,p,p.far)
  }
  for(const r of ranges){
    r.mid+=full.length;r.far+=full.length+mid
    r.box.expandByScalar(.017)
  }
  mesh.userData.collision=full
  mesh.userData.originalCount=full.length
  mesh.userData.ranges=ranges
  g.setIndex(new T.BufferAttribute(ids,1))
  g.setDrawRange(0,full.length)
}

// The active character uses the untouched model. A distant friend or a
// reflection can reuse a smaller index list on the exact same rig. No extra
// textures, animation mixers or copies of the morph targets are needed.
const prepared=new WeakSet()
export function prepareRig(model){
  if(model.detail)return
  const detail=model.detail=[]
  model.body.children[0].traverseVisible(o=>{
    if(!o.isSkinnedMesh)return
    const g=o.geometry,mat=o.material
    if(!prepared.has(mat)){
      prepared.add(mat)
      const hook=mat.onBeforeCompile,key=mat.customProgramCacheKey()
      // Rigid parts have one bone weight. Do not sample four bone matrices
      // (sixteen texel fetches) for every vertex of the head and hooves.
      mat.onBeforeCompile=function(shader,renderer){
        hook.call(this,shader,renderer)
        shader.vertexShader=shader.vertexShader.replace('#include <skinbase_vertex>',`
          #ifdef USE_SKINNING
            mat4 boneMatX=getBoneMatrix(skinIndex.x);
            mat4 boneMatY=mat4(0.),boneMatZ=mat4(0.),boneMatW=mat4(0.);
            if(skinWeight.y!=0.)boneMatY=getBoneMatrix(skinIndex.y);
            if(skinWeight.z!=0.)boneMatZ=getBoneMatrix(skinIndex.z);
            if(skinWeight.w!=0.)boneMatW=getBoneMatrix(skinIndex.w);
          #endif`)
      }
      mat.customProgramCacheKey=()=>key+'-weighted'
    }
    if(!simplify||!g.index||g.groups.length||g.index.count<1200||o.name.startsWith('Effect_'))return
    if(g.userData.overview){detail.push(g);return}
    const face=/gaze|eye|lash|mouth|smile|teeth|brow|lid/i.test(mat.name)
    const src=g.index.array
    const [far]=reducer.simplify(src,g.attributes.position.array,3,
      Math.floor(src.length*(face?.39:.21)/3)*3,face?.003:.009,['LockBorder'])
    if(!far.length||far.length>=src.length*.9)return
    const both=new src.constructor(src.length+far.length)
    both.set(src);both.set(far,src.length)
    g.setIndex(new T.BufferAttribute(both,1))
    g.setDrawRange(0,src.length)
    g.userData.overview={full:src.length,far:far.length}
    detail.push(g)
  })
}
export function rigView(list,reduced){
  for(const g of list){
    const {full,far}=g.userData.overview
    g.setDrawRange(reduced?full:0,reduced?far:full)
  }
}
