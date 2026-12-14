import * as T from 'three'

let seed=81729
export const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
// Periodic interpolated noise. Packed grain, plaster, marble and linen channels.
function grain(){
  const lut=Float32Array.from({length:256*256},()=>rand()-.5)
  function noise(u,v,s,t=s){
    let x=u*s,y=v*t,i=Math.floor(x),j=Math.floor(y)
    x-=i;y-=j;x=x*x*(3-2*x);y=y*y*(3-2*y)
    const a=i&(s-1)&255,b=(i+1)&(s-1)&255,c=(j&(t-1)&255)<<8,d=((j+1)&(t-1)&255)<<8
    return (lut[a+c]*(1-x)+lut[b+c]*x)*(1-y)+(lut[a+d]*(1-x)+lut[b+d]*x)*y
  }
  const n=512, bytes=new Uint8Array(n*n*4)
  for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++){
    let u=i/n,v=j/n,bend=noise(u,v,4,2)*.038+.004*noise(u,v,16,8)
    const w=u+bend,a=noise(w,v,32,2),f=noise(w+0.02*a,v,128,4)
    let silk=noise(u,v,4)+noise(u,v,8)*.51+noise(u,v,16)*.29+noise(u,v,32)*.16+noise(u,v,64)*.08+noise(u,v,128)*.045+noise(u,v,256)*.023
    let v1=Math.abs(silk+.23*Math.sin(6.28*(u+v)))
    bytes[k++]=Math.min(255,Math.max(0,141+67*a+79*f+57*noise(w,v,256,16)+32*noise(u,v,8,2)+14*Math.sin(w*603.19+12*a)+20*(rand()-.5)))
    bytes[k++]=132+48*silk+41*(rand()-.5)
    bytes[k++]=Math.max(0,144+68*silk-44*Math.exp(-v1*24)-55*Math.exp(-v1*160)+9*rand())
    bytes[k++]=255
  }
  const texture=new T.DataTexture(bytes,n,n)
  texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.generateMipmaps=true;texture.minFilter=T.LinearMipMapLinearFilter;texture.magFilter=T.LinearFilter;texture.needsUpdate=true
  return texture
}
export function textures(){return {grain:grain()}}
