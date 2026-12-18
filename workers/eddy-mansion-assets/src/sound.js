import {recall,remember} from './settings.js'
import {surface} from './footing.js'

// Each step has a brief scuff, a hollow hoof impact and a softer second edge.
// [low resonance, middle, bright overtone, decay, noise, edge, peak level]
export const timbres={
 marble:[343,872,2010,.043,.21,.54,.034],
 timber:[183,396,1070,.053,.27,.21,.031],
 rug:[142,291,612,.027,.95,.04,.016],
 tile:[464,1125,2760,.034,.26,.46,.029],
 stair:[209,549,1338,.060,.32,.32,.031],
 runner:[169,367,823,.041,.64,.11,.021]
}
export function imprint(material,variation,sampleRate){
 const [low,mid,high,fall,scrape,edge,peak]=timbres[material]
 const data=new Float32Array(Math.ceil(.32*sampleRate))
 let n=variation*337+49
 const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)*2-1
 const speed=1+random()*.056,volume=1+random()*.08
 const gap=.008+.005*random(),tau=2*Math.PI
 let max=0,dust=0,bass=0
 for(let i=0;i<data.length;i++){
  const t=i*speed/sampleRate,s=t-gap
  const attack=1-Math.exp(-t*2400)
  dust+=(random()-dust)*Math.min(1,high*6/sampleRate)
  bass+=(dust-bass)*Math.min(1,low*6/sampleRate)
  const body=Math.sin(tau*low*t)*Math.exp(-t/fall)
  const knock=Math.sin(tau*mid*t)*Math.exp(-t*1.85/fall)
  const tick=Math.sin(tau*high*t)*Math.exp(-t*3.4/fall)
  const echo=s<0?0:(1-Math.exp(-s*2700))*Math.exp(-s*2/fall)*Math.sin(tau*mid*.86*s)
  const contact=(dust-bass)*scrape*Math.exp(-t*1.22/fall)
  data[i]=attack*(.52*body+.36*knock+edge*(tick+.49*echo)+contact)*Math.min(1,(data.length-i)/260)
  max=Math.max(max,Math.abs(data[i]))
 }
 for(let i=0;i<data.length;i++)data[i]*=volume*peak/max
 return data
}
export function footsteps(toggle){
 let muted=!!recall('muted'),ctx,bus,last=-1,advance=0,number=0
 const buffers=new Map()
 function sync(){
  toggle.setAttribute('aria-pressed',String(muted))
  toggle.title=muted?'Enable footsteps (U)':'Mute footsteps (U)'
  toggle.setAttribute('aria-label',toggle.title)
  if(bus)bus.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.006)
 }
 function unlock(){
  if(muted)return
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
    bus=ctx.createGain();bus.connect(ctx.destination);sync()
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }catch{toggle.disabled=true;toggle.title='Sound unavailable'}
 }
 addEventListener('pointerdown',unlock,{capture:true})
 addEventListener('pointerup',unlock,{capture:true})
 addEventListener('keydown',e=>{if(!e.repeat)unlock()},{capture:true})
 toggle.onclick=()=>{muted=!muted;remember('muted',muted);sync();unlock()}
 sync()
 function step(x,y,z,pace){
  if(muted||!ctx||ctx.state!=='running'||document.hidden||ctx.currentTime-last<.12)return
  const mat=surface(x,y,z),variant=number++%6,id=mat+variant
  if(!buffers.has(id)){
    const wave=imprint(mat,variant,ctx.sampleRate)
    const b=ctx.createBuffer(1,wave.length,ctx.sampleRate);b.copyToChannel(wave,0)
    buffers.set(id,b)
  }
  const src=ctx.createBufferSource(),level=ctx.createGain()
  src.buffer=buffers.get(id);src.playbackRate.value=1+.08*pace
  level.gain.value=.92+.15*pace
  src.connect(level).connect(bus);src.onended=()=>{src.disconnect();level.disconnect()}
  src.start();last=ctx.currentTime
 }
 return {step,firstPerson(p,d,run){
   if(d<.0001)return
   advance+=d/(run?1.12:.81)
   if(advance>=1){advance%=1;step(p.x,p.y,p.z,run?1:0)}
 }}
}
