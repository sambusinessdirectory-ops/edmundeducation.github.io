import {AnimationMixer,LoopOnce,DirectionalLight,HemisphereLight,OrthographicCamera,Scene,
  SRGBColorSpace,Vector3,WebGLRenderer} from '../vendor/three/three.module.js'
import {GLTFLoader} from '../vendor/three/loaders/GLTFLoader.js'
import {MeshoptDecoder} from '../schedule-character-level/wardrobe-v1/meshopt-decoder.mjs'
export async function mountEddy(host){
  const src=globalThis.EDDY_PREVIEW?.glb||'https://edmund-public-media.edmundeducation.workers.dev/schedule-character-level/wardrobe-v1/upright-eddy-v2.glb'
  let buffer
  if(src.startsWith('data:')){
    const base64=src.slice(src.indexOf(',')+1)
    buffer=(Uint8Array.fromBase64?Uint8Array.fromBase64(base64):Uint8Array.from(atob(base64),x=>x.charCodeAt(0))).buffer
  }else{
    const response=await fetch(src)
    if(!response.ok)throw Error('model')
    buffer=await response.arrayBuffer()
  }
  const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(buffer,'')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const renderer=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  renderer.outputColorSpace=SRGBColorSpace
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  const scene=new Scene(),body=gltf.scene, mixer=new AnimationMixer(body)
  const target=new Vector3(.049,.765,-.11)
  const camera=new OrthographicCamera(-1,1,1,-1,.01,12)
  const yaw=.44
  camera.position.set(Math.sin(yaw),.078,Math.cos(yaw)).multiplyScalar(4).add(target)
  camera.lookAt(target)
  const key=new DirectionalLight(0xffeee3,2.3),rim=new DirectionalLight(0xffdeb8,1.3)
  key.position.set(-2,4,3);rim.position.set(2,2,-3)
  body.traverse(o=>{o.frustumCulled=false})
  scene.add(body,key,rim,new HemisphereLight(0xfff4e6,0xd6c7cc,1.65))
  const actions=Object.fromEntries(gltf.animations.map(a=>[a.name,mixer.clipAction(a)]))
  const idle=actions.Idle
  idle?.play()
  let active=null,previous=0,frame
  function render(){renderer.render(scene,camera)}
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    renderer.setSize(w,h,false)
    const height=Math.max(1.85,1.38*h/w)
    camera.top=height/2;camera.bottom=-height/2
    camera.left=-w/h*height/2;camera.right=-camera.left
    camera.updateProjectionMatrix()
    render()
  }
  mixer.addEventListener('finished',({action})=>{
    if(action!==active)return
    action.fadeOut(.18);idle.reset().fadeIn(.18).play();active=null
  })
  const react=event=>{
    if(reduced.matches||active||!idle)return
    const a=event==='win'?actions.VictoryJump:actions.HypeCheer
    if(!a)return
    active=a;a.reset().setLoop(LoopOnce,1);a.clampWhenFinished=true
    idle.fadeOut(.16);a.fadeIn(.16).play()
  }
  function tick(now){
    if(document.hidden||reduced.matches)return
    if(now-previous>=32){
      mixer.update(Math.min(.06,(now-previous)/1000))
      previous=now;render()
    }
    frame=requestAnimationFrame(tick)
  }
  function start(){
    cancelAnimationFrame(frame)
    if(reduced.matches){mixer.stopAllAction();active=null;idle?.reset().play();mixer.update(0);render()}
    else if(!document.hidden)frame=requestAnimationFrame(tick)
  }
  renderer.domElement.setAttribute('aria-hidden','true')
  host.append(renderer.domElement)
  const observer=new ResizeObserver(resize);observer.observe(host)
  resize();host.classList.add('is-3d')
  renderer.domElement.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);host.classList.remove('is-3d')})
  renderer.domElement.addEventListener('webglcontextrestored',()=>{resize();host.classList.add('is-3d');start()})
  document.addEventListener('visibilitychange',start)
  reduced.addEventListener('change',start)
  start()
  return react
}
