import * as T from 'three'

// A static background is valid only for one lens and one eye point. Keep its
// depth so a moving resident still passes behind the balusters and furniture.
// All textures stay on the GPU. No pixel readback or extra multisample buffer.
export function backdrop(scene,mirror=false){
  const view=new T.Matrix4(),projection=new T.Matrix4()
  let depth,colour,width=0,height=0,frames=0,last=-1,disabled=false
  const image=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{colour:{value:null},surface:{value:null}},
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
      uniform sampler2D colour;
      uniform highp sampler2D surface;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        gl_FragColor=texelFetch(colour,p,0);
        gl_FragDepth=texelFetch(surface,p,0).x;
      }`,
    depthFunc:T.AlwaysDepth,depthWrite:true,blending:T.NoBlending
  }))
  image.visible=false;image.frustumCulled=false;image.renderOrder=-1000
  scene.add(image)
  function reset(){
    if(!mirror)colour?.dispose()
    depth?.dispose()
    colour=depth=null
    image.material.uniforms.colour.value=image.material.uniforms.surface.value=null
    frames=0
  }
  function same(a,b){
    for(let i=0;i<16;i++)if(Math.abs(a.elements[i]-b.elements[i])>1e-6)return false
    return true
  }
  // 0 draws the normal scene, 1 records architecture, 2 reuses it.
  function check(allowed,camera,w,h,revision){
    if(disabled||!allowed||w*h>3950000){
      if(depth)reset()
      frames=0
      return 0
    }
    if(width!==w||height!==h){reset();width=w;height=h}
    if(last!==revision||!same(view,camera.matrixWorld)||!same(projection,camera.projectionMatrix)){
      view.copy(camera.matrixWorld);projection.copy(camera.projectionMatrix)
      last=revision;frames=0
      return 0
    }
    if(++frames<5)return 0
    if(frames>5&&depth)return 2
    return 1
  }
  function record(renderer,camera,solid){
    const dst=renderer.getRenderTarget()
    try{
      if(!depth){
        depth=new T.WebGLRenderTarget(width,height,{
          format:mirror?T.RGBAFormat:T.RedFormat,
          depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType)
        })
        colour=mirror?depth.texture:new T.FramebufferTexture(width,height)
        // The opaque canvas has no alpha channel. RGB8 accepts both RGB
        // and RGBA sources on WebGL 2 implementations.
        if(!mirror){colour.format=T.RGBFormat;colour.internalFormat='RGB8'}
        image.material.uniforms.colour.value=colour
        image.material.uniforms.surface.value=depth.depthTexture
      }
      renderer.setRenderTarget(depth)
      const gl=renderer.getContext()
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
        disabled=true;return false
      }
      if(mirror)renderer.render(scene,camera)
      else{
        // Store just depth in a single-sample target. Copy the colour from
        // the normal four-sample canvas so fine rails keep their smooth edges.
        solid(true)
        try{renderer.render(scene,camera)}finally{solid(false)}
        renderer.setRenderTarget(dst)
        renderer.render(scene,camera)
        renderer.copyFramebufferToTexture(colour)
        if(gl.getError()!==gl.NO_ERROR){disabled=true;return false}
      }
      return true
    }catch{
      disabled=true
      return false
    }finally{
      renderer.setRenderTarget(dst)
      if(disabled)reset()
    }
  }
  return {check,record,image,reset}
}
