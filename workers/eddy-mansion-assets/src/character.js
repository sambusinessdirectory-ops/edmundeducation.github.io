import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readBinary,readJSON} from './vault.js'
import {dress,player} from './collection.js'
const profiles={
 Eddy:{},
 Phoebe:{},
 Noir:{default:2,open:1,options:['The Captain','The Cool Protector','The Natural Athlete','The Gentleman','The Trackside Ace','The Quiet Guardian']},
 Celeste:{default:2,open:3,options:['The Gentle Lady','Quiet Reassurance','The Serene Companion','The Thoughtful Mentor','The Graceful Confidante','The Welcoming Guardian']},
 Elsie:{default:7,open:2,options:['Come Join Me','Little Miss Sunshine','Can’t Wait!','The Social Butterfly','Hey There!','I’ve Got an Idea!','The Delighted Learner']}
}
const scale=1.09

export async function buildCharacter(pack,name,signal){
  const profile={rest:{0:{}},options:[],default:0,open:0,...profiles[name],...pack.cast[name]}
  const [bytes,poses]=await Promise.all([readBinary(profile.model,signal),profile.poses&&readJSON(profile.poses,signal)])
  if(poses)profile.rest=poses
  signal?.throwIfAborted()
  const {scene:rig,animations}=await new GLTFLoader().parseAsync(bytes,'')
  const body=new T.Group()
  body.name=name;body.add(rig);body.scale.setScalar(scale)

  const mixer=new T.AnimationMixer(rig),actions={}
  for(const clip of animations){
    const act=mixer.clipAction(clip).play()
    act.setEffectiveWeight(clip.name==='Idle'?1:0)
    actions[clip.name]=act
  }
  const {Idle,Walk,Run}=actions
  if(!Idle||!Walk||!Run)throw new Error(name+' animation library incomplete')
  const hooves=[]
  const lit=new Set()
  rig.traverse(o=>{
    if(o.isSkinnedMesh){
      o.frustumCulled=false
      o.material.side=/Sapphire|Amber eyes|Amethyst|lash|brow|Brows|lid|[Ss]mile|Royal satin|^Ivory/.test(o.material.name)?T.DoubleSide:T.FrontSide
      o.material.roughness=Math.max(.58,o.material.roughness)
      if(o.material.map)o.material.map.anisotropy=4
      const m=o.material
      if(!lit.has(m)){
        lit.add(m)
        if(/Chestnut/.test(m.name))m.roughness=.82
        if(/Charcoal/.test(m.name)){m.roughness=.73;m.color.multiplyScalar(1.14)}
        if(/Ink and graphite/.test(m.name)){m.roughness=.57;m.color.multiplyScalar(1.16)}
        if(/Polished silver/.test(m.name)){m.roughness=.31;m.metalness=.48}
        if(/silk/.test(m.name))m.roughness=.63
        if(/Royal satin/.test(m.name))m.roughness=.41
      }
    }
    if(o.isBone&&o.name.startsWith('Hoof'))hooves.push(o)
  })
  const clothing=dress(pack,body,rig,profile,signal)
  const gestures=player(actions,rig)
  // Keep the idle gestures on the same ten-second clock,
  // so a change of outfit never restarts a blink or interrupts a gesture.
  const stances=Object.entries(profile.rest).map(([k,bones])=>{
    const id=Number(k)
    const pose={id,action:Idle,share:id===clothing.idlePose?1:0}
    if(id!==profile.default){
      let matches=0
      const tracks=Idle.getClip().tracks.map(t=>{
        const [key,kind]=t.name.split('.')
        if(kind!=='quaternion'||!bones[key])return t
        matches++
        const points=bones[key]
        return new T.QuaternionKeyframeTrack(t.name,points.map((v,i)=>i/6),points.flat())
      })
      if(matches!==Object.keys(bones).length)throw new Error('Missing pose joints for '+name)
      pose.action=mixer.clipAction(new T.AnimationClip('Rest '+k,10,tracks)).play().setEffectiveWeight(0)
    }
    return pose
  })
  function dispose(){
    gestures.reset();mixer.stopAllAction();mixer.uncacheRoot(rig);clothing.release()
    const resources=new Set()
    body.traverse(o=>{
      if(!o.isMesh)return
      resources.add(o.geometry)
      if(o.skeleton)resources.add(o.skeleton)
      const m=o.material
      if(m){
        resources.add(m)
        for(const v of Object.values(m))if(v?.isTexture)resources.add(v)
      }
    })
    for(const a of resources){a.dispose();if(a.isTexture)a.image?.close?.()}
  }
  if(signal?.aborted){dispose();signal.throwIfAborted()}
  return {profile,body,gestures,clothing,hooves,mixer,actions,Idle,Walk,Run,stances,dispose}
}

export function lighting(scene){
  const sky=new T.HemisphereLight(),key=new T.DirectionalLight(),rim=new T.DirectionalLight(),edge=new T.DirectionalLight(0xe9eeff,1.2)
  key.position.set(-3,5,4);rim.position.set(1,2,-4);edge.position.set(3,1.8,-1.4)
  scene.add(sky,key,rim,edge)
  function light(name){
    const [top,bottom,ambient,front,power,back,glow]=
      name==='Eddy'?[0xfff6ec,0xffd2ae,1.72,0xfff3df,1.95,0xffe2ba,1.22]:
      name==='Phoebe'?[0xfff9f1,0xffe1bd,1.84,0xfff3e0,1.96,0xffe2c8,1.17]:
      name==='Noir'?[0xfffbf7,0xdcdffc,2.07,0xfff7ed,2.11,0xffefe6,2.23]:
      [0xfffbf7,0xdcdffc,1.80,0xfff7ed,1.83,0xffefe6,1.75]
    sky.color.set(top);sky.groundColor.set(bottom);sky.intensity=ambient
    key.color.set(front);key.intensity=power;rim.color.set(back);rim.intensity=glow
    edge.intensity=name==='Eddy'||name==='Phoebe'?0:1.2
  }
  return light
}
