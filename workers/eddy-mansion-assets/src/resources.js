import {prints} from './patterns.js'
import {gunzipSync} from 'three/addons/libs/fflate.module.js'
import * as T from 'three'
export const objects={}, maps={}, baked={}
export function parseObjects(meshes,buffer){
  for(const [k,{ix,offset,vcount,count,aspect}] of Object.entries(meshes)){
    const src=new Int16Array(buffer,offset,8*vcount)
    const g=new T.BufferGeometry()
    for(const [name,start,length,q] of [['position',0,3,16000],['normal',3,3,32760],['uv',6,2,30000]]){
      const data=new Float32Array(vcount*length)
      for(let j=0;j<vcount;j++)for(let b=0;b<length;b++)data[j*length+b]=src[j*8+start+b]/q
      g.setAttribute(name,new T.BufferAttribute(data,length))
    }
    g.setIndex(new T.BufferAttribute(new Uint16Array(buffer,offset+16*vcount,count),1))
    g.userData.sculpture=true
    objects[k]={g,finish:'ffffff'+(29+ix),aspect}
  }
}
function surface(w,h=w){
  const c=document.createElement('canvas');c.width=w;c.height=h
  return c.getContext('2d')
}
// Authored textures are immutable. A WebGL context loss already reloads
// the scene from verified packs. Release the decoded image or canvas as
// soon as its final mip chain is resident instead of retaining both copies.
function afterUpload(t){
  const image=t.image
  t.onUpdate=null
  t.image=null
  if(image instanceof HTMLCanvasElement)image.width=image.height=1
  else if(image instanceof HTMLImageElement)image.removeAttribute('src')
}
function texture(image,wrap=false){
  const t=new T.Texture(image)
  if(wrap)t.wrapS=t.wrapT=T.RepeatWrapping
  if(typeof window!=='undefined')t.onUpdate=afterUpload
  t.anisotropy=8
  t.needsUpdate=true
  return t
}
function circle(g,x,y,r,fill=true){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2)
  if(fill)g.fill();else g.stroke()
}
function stamp(g,x,y,r,lobes=8){
  g.save();g.translate(x,y)
  for(let i=0;i<lobes;i++){
    g.rotate(Math.PI*2/lobes)
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-r*.34,r*.5,0,r);g.quadraticCurveTo(r*.34,r*.55,0,0);g.fill()
  }
  g.restore()
}
function world(g,land){
  g.fillStyle='#a99366';g.fillRect(0,0,1024,1024)
  g.fillStyle='#716a40';g.strokeStyle='#473620';g.lineWidth=1.8
  for(const f of land.features){
    const {type,coordinates}=f.geometry
    for(const poly of type==='Polygon'?[coordinates]:coordinates){
      g.beginPath()
      for(const ring of poly){
        ring.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*1024/360+512,512-y*1024/180))
        g.closePath()
      }
      g.fill('evenodd');g.stroke()
    }
  }
  g.strokeStyle='#3c271c86';g.lineWidth=1
  for(let j=0;j<=36;j++){
    g.beginPath();g.moveTo(1024*j/36,0);g.lineTo(1024*j/36,1024);g.stroke()
    if(j%2===0){g.beginPath();g.moveTo(0,1024*j/36);g.lineTo(1024,1024*j/36);g.stroke()}
  }
  g.font='italic 15px Georgia';g.fillStyle='#352719';g.textAlign='center'
  for(let [text,x,y] of [['PACIFIC',912,556],['ATLANTIC',395,411],['AFRICA',571,461],['ASIA',765,291],['EUROPE',561,218],['INDIAN OCEAN',722,634],['AMERICA',217,287]])g.fillText(text,x,y)
}
function folio(g,source){
  g.fillStyle='#f0dbaf';g.fillRect(0,0,1024,1024)
  g.textAlign='center';g.fillStyle='#4c301d';g.strokeStyle='#765030';g.lineWidth=2
  for(let x of [256,768]){
    g.strokeRect(x-220,45,440,933);g.strokeRect(x-213,53,426,917)
    g.font='italic 20px Georgia'
    g.fillText('The Ashcombe Collection',x,90)
    for(let y of [117,905])g.fillRect(x-185,y,370,2)
    stamp(g,x,939,16)
  }
  g.font='41px Georgia';g.fillText('ARCADIA',256,198)
  g.font='17px Georgia';g.fillText('P L A T E    X V I',256,235)
  g.drawImage(source,74,305,364,277)
  g.strokeRect(69,300,374,287)
  g.font='italic 19px Georgia';g.fillText('A pastoral study in light and shade',256,629)
  g.font='60px Georgia';g.fillText('II.',768,225)
  const copy='At the turn of the path we saw the bridge. Beyond it the slopes ran softly to the river and the last daylight touched the high roofs of the town. I opened the small book I had carried all this way and began, in the margin of an older account, a survey of the valley. A faint line of trees marked the way home. By noon the next day a wind had risen and every field on the opposite shore was a different shade of silver. I made a second drawing in sepia and laid it by the window to dry. What I remember most is the quiet of that room, and the gold reflections on the ceiling.'.split(' ')
  g.font='21px Georgia';g.textAlign='left'
  let j=0
  for(const [x,sy] of [[589,282],[79,701]])for(let yy=sy;yy<880;yy+=29){
    let str=''
    while(j<copy.length&&g.measureText(str+' '+copy[j]).width<352)str+=' '+copy[j++]
    g.fillText(str,x,yy)
  }
  const grd=g.createLinearGradient(467,0,557,0)
  grd.addColorStop(0,'#29120500');grd.addColorStop(.5,'#2912058b');grd.addColorStop(1,'#29120500')
  g.fillStyle=grd;g.fillRect(467,0,90,1024)
}
function makeArt(img,land){
  const g=surface(4096)
  for(let i=0;i<16;i++){
    g.save();g.translate(i%4*1024,3072-1024*Math.floor(i/4))
    if(i<14){
      const src=i<9?img['art'+i]:img['object'+(i-9)]
      const inset=i>=6&&i<9?.046:0
      g.drawImage(src,src.width*inset,src.height*inset,src.width*(1-2*inset),src.height*(1-2*inset),0,0,1024,1024)
    }else if(i===14)world(g,land)
    else folio(g,img.art4)
    g.restore()
  }
  return texture(g.canvas)
}
const titles=['HOMER','PLUTARCH','THE ILIAD','MILTON','DANTE','ESSAYS','ARCADIA','HERODOTUS','BYRON','ODYSSEY','HAMLET','VIRGIL','SENECA','THE TEMPEST','HORACE','CICERO','HISTORY','ANNALES','ROMA','POEMS','VERONA','GARDENS','JOURNALS','LETTERS','THE ALPS','VENICE','GOETHE','COMEDIES','PLATO','LIVY','OVID','CANTOS','EURIPIDES','PASTORALS','LUCRETIUS','AENEID','PRINCIPIA','Tacitus','KEATS','AUSTEN','TENNYSON','LECTURES','BLAKE','ELIOT','RUSKIN','DICKENS','DUMAS','HUGO','ARCHIVES','SOPHOCLES','MILTON','LONDON','ROME','LIVRES','ATHENS','PARIS','MUSEUM','NEWTON','ÆSOP','THEATRE','ARISTOTLE','VOYAGES','KEPLER','SHIPS']
function books(){
  const g=surface(2048)
  let seed=1717;const r=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296)
  for(let j=0;j<64;j++){
    g.save();g.translate(j%16*128,Math.floor(j/16)*512)
    const col=['#673126','#354335','#8c643b','#49302b','#333c47','#7a4532','#7b3625','#352721','#4a3931','#264037','#946845','#544734'][j%12]
    g.fillStyle=col;g.fillRect(0,0,128,512)
    for(let i=0;i<2850;i++){
      g.fillStyle=i%2?'#e3b06e17':'#160e0923';g.fillRect(r()*128,r()*512,r()*5,r()*2)
    }
    const gold=j%4===0?'#deb775':'#c18f51'
    g.fillStyle=gold;g.strokeStyle=gold;g.lineWidth=1.4
    if(j%3===0){
      g.strokeRect(10,15,108,478)
      for(let y of [73,419]){stamp(g,64,y,32,8);circle(g,64,y,39,false)}
    }
    for(let y of [24,127,222,348,482]){
      g.fillStyle=gold;g.fillRect(5,y-3,118,1.5);g.fillRect(5,y+3,118,2.5)
      g.fillStyle='#11080599';g.fillRect(5,y+6,118,3)
    }
    g.fillStyle=['#291c16','#2c2420','#1f302b','#5c281d'][j%4];g.fillRect(6,135,116,79)
    g.fillStyle='#ffe4a3'
    g.textAlign='center';g.font='bold 18px Georgia';g.fillText(titles[j],64,170,106)
    g.font='14px Georgia';g.fillText(['I','II','III','IV','V','VI'][j%6],64,200)
    if(j%2){
      stamp(g,64,283,36,8)
      circle(g,64,283,44,false)
    }else{
      g.font='30px Georgia';g.fillText('A',64,284)
      stamp(g,64,315,12)
    }
    const m=g.createLinearGradient(0,0,128,0)
    ;['#120701da','#140a053b','#f8d49a33','#180f0600','#180a03c3'].forEach((c,i)=>m.addColorStop([0,.09,.33,.7,1][i],c))
    g.fillStyle=m;g.fillRect(0,0,128,512);g.restore()
  }
  return texture(g.canvas)
}
function ornament(){
  const g=surface(2048)
  // Wilton runner. The side borders run unbroken over the treads and risers.
  g.fillStyle='#73212a';g.fillRect(0,0,1024,1024)
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){
    g.fillStyle='#862f30';stamp(g,x*128,y*128,43)
    g.fillStyle='#9f4636';stamp(g,x*128+64,y*128+64,11,4)
  }
  for(const sign of [1,-1]){
    g.save();g.translate(sign===1?0:1024,0);g.scale(sign,1)
    for(const [x,w,c] of [[0,21,'#391d1a'],[10,4,'#cf9b56'],[19,6,'#e8be76'],[33,78,'#322529'],[39,3,'#99743c'],[104,4,'#b37b46'],[119,5,'#e0b46d'],[133,3,'#a86b38']]){
      g.fillStyle=c;g.fillRect(x,0,w,1024)
    }
    for(let i=0;i<16;i++){
      let y=i*64+32
      g.fillStyle='#b78948';stamp(g,72,y,30,8)
      g.fillStyle='#eac58d';stamp(g,72,y,14,4)
      g.fillStyle='#b78948';stamp(g,74,y+32,7,4)
    }
    g.restore()
  }
  g.save();g.translate(1024,0)
  g.fillStyle='#e7d8b6';g.fillRect(0,0,1024,1024)
  g.strokeStyle='#a4895f';g.strokeRect(66,58,892,908)
  g.fillStyle='#7c492b';g.textAlign='center'
  g.font='68px Georgia';g.fillText('Ashcombe House',512,184)
  g.font='26px Georgia';g.fillText('O F F I C E    O F    T H E    E S T A T E',512,251)
  g.font='italic 32px Georgia';g.fillText('November 23rd, 1891',644,359)
  g.textAlign='left';g.font='italic 39px Georgia'
  ;['My dear friend,','The collection has arrived safely.','I have set aside the books you asked','for in the West Library, next to the','old staircase. Come by before dusk.','Yours,    A.'].forEach((s,i)=>g.fillText(s,153,449+i*66,723))
  g.restore()
  g.save();g.translate(0,1024)
  g.fillStyle='#343e36';g.fillRect(0,0,1024,1024)
  g.strokeStyle=g.fillStyle='#b19256'
  for(const d of [24,47,83,96]){g.lineWidth=d===47?7:2;g.strokeRect(d,d,1024-2*d,1024-2*d)}
  for(let i=0;i<4;i++){
    stamp(g,159,159,53,8);circle(g,159,159,61,false)
    g.translate(1024,0);g.rotate(Math.PI/2)
  }
  g.textAlign='center';g.font='79px Georgia';g.fillText('ARCADIA',512,355)
  stamp(g,512,558,135,16);circle(g,512,558,158,false)
  g.font='36px Georgia';g.fillText('M D C C C L X X',512,842)
  g.restore()
  // Furniture marquetry, repeating at the edges.
  g.save();g.translate(1024,1024)
  g.fillStyle='#54482e';g.fillRect(0,0,1024,1024)
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){
    g.fillStyle='#826742';stamp(g,64+x*128,64+y*128,54,4)
    g.fillStyle='#b28e57';stamp(g,64+x*128,64+y*128,27,8)
  }
  g.restore()
  return texture(g.canvas)
}
export function attachBlocks(name,{width,height},buffer,upload){
  const data=gunzipSync(new Uint8Array(buffer))
  if(data.length!==Math.ceil(width/5)*Math.ceil(height/5)*16)throw Error('Lighting block count')
  const t=new T.CompressedTexture([{width,height,data}],width,height,T.RGBA_ASTC_5x5_Format)
  t.minFilter=t.magFilter=T.LinearFilter
  t.onUpdate=()=>{t.mipmaps[0].data=null;t.onUpdate=null}
  t.needsUpdate=true
  try{upload(t)}catch(error){t.dispose();throw error}
  baked[name]=t
}
export function attachImage(name,image){
  const t=texture(image)
  t.flipY=false;t.generateMipmaps=false;t.anisotropy=1;t.minFilter=t.magFilter=T.LinearFilter
  baked[name]=t
}
const breathe=()=>new Promise(r=>setTimeout(r,0))
export async function prepareTextures(img,land,upload){
  const commit=async(key,value)=>{
    maps[key]=value
    if(upload)upload(value)
    await breathe()
  }
  for(const n of ['walnut','patina','hide','parquet','meadow','rugWeave','vintageRunner'])
    await commit(n+'Map',texture(img[n],true))
  // Finish one at a time. Two 4096² canvases would otherwise coexist
  // with all of the decoded artwork and the GPU copies during loading.
  await commit('art',makeArt(img,land))
  await commit('libraryMap',books())
  await commit('ornament',ornament())
  await commit('printMap',texture(prints(surface)))
  await commit('detailMap',texture(prints(surface,true)))
}
