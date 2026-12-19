// Use the intervals between rendered frames, never a device model or UA.
// The controller cannot change canvas dimensions, MSAA or the user's setting.
export function governor(){
  let tier=0,total=0,n=0,severe=0,bad=0,fast=0,last=null
  return {
    get tier(){return tier},
    pause(){last=null;total=n=severe=bad=fast=0},
    sample(now,still=false){
      const dt=last==null?0:now-last
      last=now
      if(dt<=0||dt>1500){total=n=severe=bad=fast=0;return}
      total+=dt;n++
      severe=dt>56?severe+1:0
      if(severe>=4){tier=2;fast=0}
      if(total<800||n<4)return
      const ms=total/n,fps=Math.round(1000/ms)
      bad=ms>26?bad+1:0
      fast=ms<19&&!still?fast+1:0
      if(ms>39||bad>=4)tier=2
      else if(bad>=2)tier=Math.max(1,tier)
      // Recover slowly. A few quick frames after looking at the floor
      // shouldn't undo the improvement when the player turns back.
      if(fast>=15&&tier){tier--;bad=fast=0}
      n=total=0
      return fps
    }
  }
}

export function frameMeter(){
  const button=document.createElement('button')
  button.id='showRate'
  button.className='slider'
  button.type='button'
  button.setAttribute('role','switch')
  button.setAttribute('aria-checked','false')
  button.innerHTML='<span>Show frame rate<small>Check smoothness and resolution as you play.</small></span><i aria-hidden="true"></i>'
  document.getElementById('modes').after(button)
  const badge=document.createElement('div')
  badge.id='frameRate'
  badge.hidden=true
  document.getElementById('tour').append(badge)
  badge.textContent='Measuring…'
  button.onclick=()=>{
    badge.hidden=!badge.hidden
    button.setAttribute('aria-checked',String(!badge.hidden))
  }
  return (fps,tier,canvas)=>{
    if(!fps||badge.hidden)return
    badge.textContent=fps+' fps  ·  '+canvas.width+' × '+canvas.height+(tier?'  ·  Auto':'')
  }
}
