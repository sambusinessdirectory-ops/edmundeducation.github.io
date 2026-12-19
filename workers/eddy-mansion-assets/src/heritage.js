// All finishes read the same baked diffuse lighting. Specular light and
// view-dependent reflections are evaluated separately while navigating.
export const vs=`
#ifdef DRINKS
attribute float goblet;
uniform float taken[96];
#endif
attribute vec4 style;
attribute vec4 circuit;
uniform float dimmer[48];
uniform vec3 roomPower;
varying vec3 power;
#ifdef CURTAINS
attribute vec4 fold;
uniform float drawn[16];
#endif
attribute vec2 lightCoord;
uniform sampler2D lightmap;
uniform bool hasLightmap;
varying vec3 P,N,C,L;
varying vec2 U,Q;
flat varying float K;
void main(){
 P=position;N=normal;C=style.rgb;U=uv;Q=lightCoord;K=style.w*255.;
 float f=dimmer[int(circuit.x)];
 float fill=mix(f,dimmer[int(circuit.y)],circuit.z/255.);
 float brightness=mix(roomPower.x,roomPower.y,smoothstep(3.9,5.,position.y));
 power=vec3(f,brightness*(1.-(1.-fill)*circuit.w*.52/255.),0.);
 #ifdef CURTAINS
 if(fold.w>0.){
   power.z=drawn[int(fold.w)-1];
   P+=fold.xyz*power.z;
   P.y+=.025*sin(3.141593*power.z)*sin(6.*P.y+4.*P.x);
 }
 #endif
 L=vec3(0.);
 if(lightCoord.x<0.&&hasLightmap)L=texelFetch(lightmap,ivec2(abs(lightCoord)*vec2(textureSize(lightmap,0))),0).rgb*2.;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 #ifdef DRINKS
 if(goblet>.5&&taken[int(goblet)]>.5)gl_Position=vec4(3.,3.,3.,1.);
 #endif
}`
export const fs=`
uniform sampler2D grain,mirror,art,libraryMap,ornament,lightmap,walnutMap,patinaMap,hideMap,parquetMap,meadowMap;
varying vec3 power;
uniform vec4 clusters[20];
uniform vec2 levels,screen;
uniform bool shiny,hasLightmap,hasProbe;
uniform samplerCube roomProbe;
uniform sampler2D rugWeaveMap,vintageRunnerMap,printMap,detailMap;
varying vec3 P,N,C,L;
varying vec2 U,Q;
flat varying float K;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float line(float d,float w){return 1.-smoothstep(w,w+max(fwidth(d),.001),abs(d));}
float fifth(float x){return x*x*x*x*x;}
vec3 roomLight(vec3 ray,float mip){
  return hasProbe?textureLod(roomProbe,ray,mip).rgb:vec3(.447,.369,.278);
}
vec3 aces(vec3 c){
  return min(c,.676)+.324*(1.-exp(-max(c-.676,vec3(0.))*3.0864));
}
vec2 cell(vec2 uv,float i,vec2 size,float pad){
  vec2 q=vec2(mod(i,size.x),floor(i/size.x));
  return (q+vec2(pad)+(1.-2.*pad)*clamp(uv,0.,1.))/size;
}
vec3 floorStone(vec2 st,vec3 tex){
   vec2 p=st*mat2(.7071,.7071,-.7071,.7071)/.94;
   vec2 d=abs(fract(p)-.5);
   float piece=mod(floor(p.x)+floor(p.y),2.);
   vec3 light=vec3(.936,.893,.815),dark=vec3(.206,.185,.169),red=vec3(.446,.232,.155);
   vec3 band=vec3(.835,.647,.32);
   float seam=line(.5-max(d.x,d.y),.002);
   vec3 stone=mix(light,dark,piece)*(1.-.43*seam);
   float m=min(5.54-abs(st.x),min(st.y-.824,8.53-st.y));
   if(m<.43)stone=dark;
   if(m>.12&&m<.305)stone=red;
   stone=mix(stone,band,max(line(m-.065,.019),max(line(m-.362,.014),line(m-.306,.009))));
   vec2 a=st-vec2(0,4.42);
   float r=length(a),t=atan(a.y,a.x);
   // A cut-stone mariner's compass with inlaid rings and a fine brass border.
   if(r<1.78){
     stone=dark;
     if(r<1.63)stone=light;
     if(r<1.585)stone=red;
     if(r<1.407)stone=dark;
     if(r<1.325)stone=light;
     float staves=abs(fract(t*7.639437+.50)-.5);
     if(r>1.425&&r<1.567&&staves+5.5*abs(r-1.496)<.357)stone=light;
     float a1=mod(t, .78539816)-.39269908;
     float a2=mod(t+.39269908,.78539816)-.39269908;
     if(r*(cos(a1)+2.18*abs(sin(a1)))<1.03)stone=a1>0.?red:band;
     if(r*(cos(a2)+3.94*abs(sin(a2)))<1.306)stone=a2>0.?dark:vec3(.585,.427,.28);
     if(r<.297)stone=red;
     if(r<.208)stone=dark;
     if(r<.131)stone=band;
     stone=mix(stone,band,max(max(line(r-1.704,.022),line(r-1.366,.014)),max(line(r-.294,.012),line(r-.199,.014))));
   }
   float vein=texture2D(grain,st*.29+.16*piece).b;
   return stone*(.66+.49*vein+.122*tex.z);
}
// Four visible-source highlights per vector. Keep all the lit fixtures,
// and skip the power operation if the entire group faces away.
vec2 highlights(vec4 a,vec4 b,vec4 c,vec4 strength,float pad,float exponent,vec3 ray,vec3 normal){
  if(strength.x<=0.)return vec2(0.);
  vec4 x=a-P.x,y=b-P.y,z=c-P.z;
  vec4 d=x*x+y*y+z*z;
  vec4 f=strength/(d+pad);
  vec4 inv=inversesqrt(max(d,vec4(.000001)));
  vec4 hot=(x*ray.x+y*ray.y+z*ray.z)*inv;
  float spec=0.;
  if(any(greaterThan(hot,vec4(0.))))
    spec=dot(f,pow(clamp(hot,0.,1.),vec4(exponent)));
  if(hasLightmap)return vec2(spec,0.);
  vec4 source=clamp((x*normal.x+y*normal.y+z*normal.z)*inv,0.,1.);
  return vec2(spec,dot(f,pad<1. ? .137+.51*source : .24+.614*source));
}
vec3 glazing(vec3 v,vec3 n,vec3 tex){
  vec3 ray=normalize(-v+.003*(tex.rgg-.5));
  vec2 p=vec2(atan(ray.z,ray.x)*.15915494+.281,asin(clamp(ray.y,-1.,1.))*.309+.518);
  vec3 sky=texture2D(meadowMap,p,1.05).rgb;
  sky=mix(sky,vec3(dot(sky,vec3(.299,.587,.114))),.43);
  sky=mix(sky,vec3(.886,.912,.946),.30+.39*sat(ray.y+.15));
  sky=aces(sky*1.32+.052);
  return mix(sky,vec3(.96,.838,.69),.09+.19*fifth(1.-abs(dot(v,n))));
}
void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P),R=reflect(-v,n);
  if(power.z>.001)n=normalize(mix(n,normalize(cross(dFdx(P),dFdy(P))),.86*power.z));
  vec3 shade=mix(vec3(.65,.79,1.02),vec3(1.),power.y)*power.y;
  #ifdef MARBLE
  const int k=4;
  #else
  int k=int(K+.5);
  #endif
  float nv=sat(dot(n,v)),edge=fifth(1.-nv);
  vec2 tu=abs(n.y)>.62?P.xz:vec2(abs(n.x)>abs(n.z)?P.z:P.x,P.y);
  vec3 tex=texture2D(grain,tu*.66).rgb;
  if(k==8){gl_FragColor=vec4(glazing(v,n,tex),1.);return;}
  if(k==9){gl_FragColor=vec4(C*(.99+.035*tex.y)*mix(.14*shade,vec3(1.),power.x),1.);return;}
  vec3 base=C;
  float gloss=.043,hard=42.;
  if(k==0||k==17)base*=.903+.174*tex.g;
  if(k==1){
    vec3 wood=texture2D(walnutMap,U.yx).rgb;
    vec3 trace=texture2D(patinaMap,U.xy).rgb;
    base*=vec3(.94,.92,.946)*(.028+wood.r*1.13+trace.r*.52+tex.x*.249);
    gloss=.269;hard=46.;
  }
  if(k==2){
    base*=.677+.514*tex.b+.073*texture2D(grain,tu*.188).b;
    gloss=.29;hard=61.;
  }
  if(k==3){base*=.78+.32*tex.g;gloss=.823;hard=43.;}
  if(k==4){base=floorStone(P.xz,tex);gloss=.315;hard=84.;}
  if(k==5){
    base*=texture2D(parquetMap,P.xz*.299).rgb*vec3(.94,.914,.87);
    gloss=.346;hard=37.;
  }
  if(k==6||k==10||k==11||k==12){
    vec3 fibre=texture2D(hideMap,tu*1.32).rgb;
    base*=.473+fibre.r*1.11+tex.g*.232;
    if(k==11){gloss=.319;hard=17.;}
    else if(k==12){gloss=.083;hard=11.;base+=edge*vec3(.083,.056,.035);}
  }
  if(k==13){
    vec3 facet=normalize(cross(dFdx(P),dFdy(P)));
    vec3 r=reflect(-v,facet);
    float glint=.5+.5*sin(13.*r.y+13.*r.x+3.*sin(14.*r.z));
    vec3 c=mix(vec3(.24,.206,.113),vec3(.856,.759,.556),glint);
    if(hasProbe)c=mix(c,roomLight(r,.2)*1.14,.56);
    c=mix(c,vec3(1.,.993,.961),pow(glint,3.));
    gl_FragColor=vec4(c*C*shade,1.);return;
  }
  if(k==14||k==15||k==16||k==18){
    float idx=k==14?2.:k==15?3.:k==16?0.:1.;
    base*=texture2D(ornament,cell(U,idx,vec2(2),.002)).rgb;
    if(k==14)base*=.872+.216*tex.g;
    if(k==16)gloss=.154;
    if(k==18)base*=.929+.18*tex.g;
  }
  if(k>=20&&k<36){
    vec2 uv=U;
    if(k>=26&&k<=28){
      if(k==26)base*=texture2D(rugWeaveMap,.034+.932*vec2(U.y,1.-U.x)).rgb;
      else{
        if(k==28)uv=vec2(U.y,1.-U.x);
        base*=texture2D(vintageRunnerMap,vec2(.082,.034)+uv*vec2(.839,.926)).rgb;
      }
      base*=1.124*(.754+.453*tex.g);gloss=.022;
    }else base*=texture2D(art,cell(uv,float(k-20),vec2(4),.0018)).rgb;
    if(k>=20&&k<26){base*=1.116;gloss=.13;}
    if(k>=29){gloss=.189;hard=28.;}
  }
  if(k>=40&&k<104){
    float j=float(k-40);
    base*=texture2D(libraryMap,cell(U,mod(j,16.)+(3.-floor(j/16.))*16.,vec2(16,4),.007)).rgb;
    gloss=.144;hard=28.;
  }
  #ifdef CUTOUT
  if((k==112||k==141||k==142)&&length(U-.5)>.5)discard;
  #endif
  if(k==141||k==142){
    if(k==141)base*=.71+.463*tex.b;
    else base*=.19+texture2D(walnutMap,tu*.44).rgb*.957+.316*tex.g;
    gloss=.237;hard=47.;
  }
  if(k>=104&&k<120){
    vec2 uv=U;
    if(k==115)uv=vec2(P.x-13.8,-P.z-12.2)/7.214+.5;
    if(k<=106)uv=tu*vec2(k==106?1.36:1.18,1.);
    if(k==107||k==109||k==116)uv*=1.37;
    if(k==108)uv*=1.227;
    if(k==117)uv*=2.13;
    bool tile=k<=109||k==117||k==116||k==111;
    vec2 coord=cell(tile?fract(uv):uv,float(k-104),vec2(4.),.00586);
    if(k==115&&length(uv-.5)>.499)base*=vec3(.825,.739,.618);
    else base*=textureGrad(printMap,coord,dFdx(uv)*.247,dFdy(uv)*.247).rgb;
    base*=.905+.187*tex.g;
    if(k<=106){base+=edge*vec3(.033,.026,.018);gloss=.092;}
    if(k==112)base*=.79+.30*tex.g+.156*tex.r;
    if(k==113){gloss=.372;hard=61.;}
    if(k==114){gloss=.206;hard=28.;}
    if(k==115){
       vec2 mosaic=abs(fract(P.xz*52.)-.5);
       base*=1.-.3*line(.5-max(mosaic.x,mosaic.y),.037);
       gloss=.214;
    }
  }
  if(k>=120&&k<=135){
    base*=texture2D(detailMap,cell(U,float(k-120),vec2(4.),.012)).rgb;
    gloss=.103;
  }
  if(k==136||k==140||(k>=107&&k<=109)||k==116||k==117||k==112){
    // The textile weave follows the cloth, including when it turns over an edge.
    vec2 q=U*vec2(507.,601.);
    vec2 a=cos(q*6.28318)*exp(-fwidth(q)*2.);
    base*=(1.+.073*a.x+.054*a.y)*(.873+.207*tex.g+.084*tex.r);
    gloss=.047;hard=13.;
    if(k!=112)base+=edge*vec3(.084,.074,.052);
  }
  if(k==137){
    float f=1.-abs(U.y-.458)*.58;
    float reed=.902+.098*sin(U.x*201.062);
    gl_FragColor=vec4(mix(.28*shade*C,mix(C*vec3(1.095,.928,.785)*f*reed,vec3(1.,.953,.785),.351*f),power.x),1.);
    return;
  }
  #ifdef CUTOUT
  if(k==139){
    if(power.x<.02)discard;
    float t=sat(U.y);
    float core=pow(nv,.93)*(.77+.39*texture2D(grain,vec2(P.x*3.54,P.y*1.28)).g);
    vec3 ember=mix(vec3(.59,.122,.021),C*1.16,core);
    vec3 fire=mix(ember,vec3(1.,.946,.62),core*(1.-smoothstep(.03,.8,t)));
    gl_FragColor=vec4(power.x*fire*(1.-.317*t*t),1.);return;
  }
  #endif
  if(k==138){gloss=.739;hard=93.;}
  vec3 diffuse=vec3(.55,.479,.438)+.13*n.y;
  if(hasLightmap)diffuse=Q.x<0.?L:texture2D(lightmap,Q).rgb*2.;
  vec2 warmLights=highlights(clusters[0],clusters[1],clusters[2],clusters[3],.943,hard*.62,R,n)
    +highlights(clusters[4],clusters[5],clusters[6],clusters[7],.943,hard*.62,R,n)
    +highlights(clusters[8],clusters[9],clusters[10],clusters[11],.943,hard*.62,R,n);
  vec2 windows=highlights(clusters[12],clusters[13],clusters[14],clusters[15],4.,hard*.21,R,n)
    +highlights(clusters[16],clusters[17],clusters[18],clusters[19],4.,hard*.21,R,n);
  vec3 spec=vec3(1.,.705,.369)*warmLights.x+vec3(.978,.981,1.)*windows.x;
  if(!hasLightmap)diffuse+=vec3(1.,.704,.384)*warmLights.y+vec3(.79,.875,.93)*windows.y;
  vec3 c=base*diffuse;
  if(k==138){
    vec3 env=roomLight(R,1.13);
    c=mix(c,env,.178+.552*edge);
    c+=pow(max(0.,dot(n,normalize(vec3(.585,.23,.8)))),86.)*.19;
  }else if(k==114){
    c=base*(diffuse*.898+.174)+.025*edge;
  }else if(k==3){
    vec3 env=roomLight(R,1.63);
    vec3 warm=vec3(1.0,.85,.659);
    float l=dot(env,vec3(.299,.587,.114));
    vec3 metal=mix(env*warm,base*l,.43);
    float grazing=.16*edge+.045*sat(R.y);
    c=base*(diffuse*.364+grazing)+metal*(.96+min(.38,diffuse.r*.246));
    c+=vec3(.129,.079,.047)*pow(max(0.,n.y),6.);
  }else if(k==1||k==2||k==5||k==11){
    vec3 env=roomLight(R,k==11?3.96:k==2?2.36:3.37);
    float sheen=k==1?.128:k==5?.117:k==2?.079:.087;
    c=mix(c,env*(.73+.214*min(1.,diffuse.r)),sheen+.186*edge);
  }
  c+=spec*(gloss*(.47+.83*edge)*min(1.4,diffuse.r*1.22));
  c=aces(c*vec3(1.032,1.044,1.069));
  c=max(vec3(.016,.012,.01),c*1.082-.052);
  c=mix(c,vec3(dot(c,vec3(.25,.67,.08))),.044);
  if(shiny){
    vec2 uv=gl_FragCoord.xy/screen;
    vec3 ref=texture2D(mirror,vec2(uv.x,1.-uv.y)+.0027*(tex.rg-.5),1.17).rgb;
    c=mix(c,ref*vec3(1.,.954,.899),.19+.395*pow(1.-nv,3.));
  }
  c=mix(c,vec3(.946,.814,.64),.005*max(0.,length(P-cameraPosition)-4.));
  gl_FragColor=vec4(c*shade,1.);
}`
