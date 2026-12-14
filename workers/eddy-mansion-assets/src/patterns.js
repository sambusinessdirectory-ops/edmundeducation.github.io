// Original repeating prints for the rooms. Units below are drawing units in a
// 1024-square engraving. Keep each motif continuous past the edge of a repeat.
const pi=Math.PI,tau=2*pi
export function prints(surface,small=false){
 const n=small?512:1024, pad=6,g=surface(n*4)
 function fill(c){g.fillStyle=c;g.fillRect(-45,-45,1114,1114)}
 function tile(j,c,fn){
   const x=(j%4)*n,y=(3-Math.floor(j/4))*n
   g.save();g.beginPath();g.rect(x,y,n,n);g.clip()
   g.translate(x+pad,y+pad);g.scale((n-2*pad)/1024,(n-2*pad)/1024)
   fill(c);g.lineCap=g.lineJoin='round';fn();g.restore()
 }
 function at(x,y,rot,s,t,fn){
   g.save();g.translate(x,y);g.rotate(rot);g.scale(s,t);fn();g.restore()
 }
 function path(d,c,w=0){
   let p=new Path2D(d)
   if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
   else{g.fillStyle=c;g.fill(p)}
 }
 function oval(x,y,r,h,c,w=0){
   g.beginPath();g.ellipse(x,y,r,h,0,0,tau)
   if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}
 }
 function disk(x,y,r,c,w=0){oval(x,y,r,r,c,w)}
 function text(t,x,y,font,c){g.fillStyle=c;g.textAlign='center';g.font=font;g.fillText(t,x,y)}
 function petal(r,c,s){
   at(0,0,0,r/100,r/100,()=>{
     path('M0 0 Q-32 -50 0 -100 Q36 -44 0 0',c)
     path('M0 -9 L0 -78',s,2)
   })
 }
 function rose(x,y,r,m,c,s){
   at(x,y,0,1,1,()=>{
     for(let i=0;i<m;i++){g.rotate(tau/m);petal(r,c,s)}
     disk(0,0,r*.203,s);disk(0,0,r*.123,c)
   })
 }
 // Palmettes with paired scrolls, berries and separated acanthus lobes.
 function scroll(x,y,s,c,f,b){
  at(x,y,0,s,s,()=>{
   for(let sign of [-1,1])at(0,0,0,sign,1,()=>{
     path('M0 205 C-1 140 35 102 115 70 C220 27 199 -77 142 -80 C76 -86 71 -11 111 -9 C136 -7 132 -37 118 -31',c,7)
     path('M3 129 C63 64 147 60 162 8 Q144 34 134 22 Q122 45 97 42 Q118 23 112 7 Q57 6 35 67 Q51 16 39 0 Q15 23 8 79 Q8 116 3 129',c)
     path('M5 124 Q33 72 77 50',f,3)
     path('M6 163 Q98 56 196 84 Q138 87 117 137 Q120 118 109 115 Q94 139 59 136 Q43 136 6 163',f)
     path('M1 -157 Q32 -192 35 -217 Q66 -179 19 -125 C54 -134 55 -178 98 -170 Q70 -159 71 -133 Q105 -160 130 -133 Q74 -136 37 -78 L11 -53 Q29 -96 1 -157',c)
     path('M25 -31 Q57 -94 95 -103 Q55 -101 42 -110 Q8 -79 25 -31',f)
     path('M38 183 C78 170 80 116 153 153 C123 154 138 168 106 176 Q124 185 132 199 Q106 185 82 190 Q66 197 38 183',c)
     disk(121,-28,12,f);disk(121,-28,4,b)
     for(let j=0;j<5;j++)disk(43+19*j,199+.174*j*j,5-j*.48,c)
     path('M140 53 Q214 66 212 -44 M24 -205 Q64 -168 143 -174',c,3)
     rose(150,-170,26,6,f,c)
   })
   rose(0,-22,57,9,f,b)
   rose(0,194,28,8,c,b)
   path('M0 -224 Q-19 -196 0 -158 Q19 -196 0 -224',f)
  })
 }
 function damask(c,f,b){
   for(let y=-1;y<6;y++)for(let x=-1;x<4;x++){
     let X=x*512+(y%2)*256,Y=y*256
     for(let j of [-1,1])at(X,Y,0,j,1,()=>{
       path('M0 -248 C25 -104 220 -194 256 0 C227 195 31 107 0 255',c,3)
       path('M0 -234 C25 -99 210 -180 245 0 C221 185 31 108 0 234',c,1.6)
       rose(207,0,25,7,c,b)
     })
     scroll(X,Y,.722,c,f,b)
   }
 }
 function vine(bg,leaf,tone,flower,pollen){
   for(let y=-1;y<5;y++)for(let x=-1;x<5;x++)at(x*256,y*256,0,1,1,()=>{
     path('M0 0 C89 3 102 168 256 256 M-6 113 C6 80 99 197 114 105 C139 -29 275 29 256 113',leaf,3)
     for(const [x,y,a,l] of [[53,32,.21,.64],[72,49,2.83,.68],[95,98,.35,.68],[185,29,1.122,.43],[145,164,2.93,.79],[171,197,-.19,.66],[111,126,-1.41,.6],[16,109,1.511,.67],[235,61,-.91,.48]]){
       at(x,y,a,l,l,()=>{
        path('M0 0 C-8 -28 -38 -27 -25 -62 L-29 -77 L-18 -74 Q-24 -100 0 -118 Q0 -96 28 -89 Q12 -84 23 -73 C41 -21 11 -39 0 0',leaf)
        path('M0 0 Q-2 -65 -1 -97 M0 -57 L14 -71 M0 -75 L-12 -88 M0 -42 L-17 -60 M0 -58 L-13 -73',tone,2)
       })
     }
     for(const [u,v,r] of [[0,0,48],[118,99,36],[203,149,28],[29,112,19]]){
       for(let i=0;i<6;i++)at(u,v,tau*i/6,1,1,()=>oval(0,-r*.54,r*.313,r*.512,flower))
       rose(u,v,r*.736,8,tone,flower);disk(u,v,r*.22,pollen)
     }
     for(let j=0;j<7;j++)disk(80+8*j,185+j*j*.7,4,pollen)
   })
 }
 if(small){
   const suits=['♠','♥','♦','♣'],gold='#ccaa67'
   for(let i=0;i<8;i++)tile(i,'#fff8e4',()=>{
     const c=i%4===0||i%4===3?'#172630':'#a0222b',s=suits[i%4],number=['A','A','9','4','J','7','3','K'][i]
     g.strokeStyle='#c4af8b';g.lineWidth=8;g.strokeRect(20,15,984,994)
     at(512,512,0,1.35,1,()=>{
       for(let j=0;j<2;j++)at(0,0,pi*j,1,1,()=>{
         text(number,-268,-333,'bold 156px Georgia',c)
         text(s,-268,-221,'146px serif',c)
       })
       if(i<2)text(s,0,151,'546px serif',c)
       else if(i===4||i===7){
         g.strokeStyle=c;g.lineWidth=8;g.strokeRect(-167,-320,334,640)
         for(let j=0;j<2;j++)at(0,0,pi*j,1,1,()=>{
           text(i===7?'♚':'♞',0,-95,'277px serif',c)
           rose(0,-48,62,8,gold,c)
         })
       }else{
         let a=+number
         for(let j=0;j<Math.floor(a/2);j++)for(let sign of [-1,1])text(s,134*sign,(j-(Math.floor(a/2)-1)/2)*207+69,'168px serif',c)
         if(a%2)text(s,0,64,'187px serif',c)
       }
     })
   })
   const spirits=['ASHCOMBE','LAUREL','MONTAIGNE','1891','CEDAR','VICTORIA','ARGENT','BELLE RIVE']
   for(let j=0;j<8;j++){
     const c=['#f0ddb2','#1e2724','#f5e4bd','#73332d','#e1c699','#164237','#e3d3b1','#f2ecd8'][j],ink=[1,3,5].includes(j)?'#f9e1a4':'#433022'
     tile(8+j,c,()=>{
       for(let i=0;i<3;i++){g.strokeStyle=i===1?ink:gold;let r=21+i*21;g.lineWidth=9-i*3;g.strokeRect(r,r,1024-2*r,1024-2*r)}
       scroll(512,262,.651,ink,gold,c)
       text(spirits[j],512,542,'bold 106px Georgia',ink)
       text('P R I V A T E    R E S E R V E',512,636,'40px Georgia',ink)
       text(['XII','1868','XXI','VIII','XV','1872','VIII','1885'][j],512,794,'100px Georgia',ink)
       text('E S T A T E     C E L L A R S',512,890,'33px Georgia',ink)
     })
   }
   return g.canvas
 }
 tile(0,'#243b39',()=>damask('#476057','#596453','#303f35'))
 tile(1,'#e4d4b3',()=>damask('#c5af86','#bfaa81','#e6d4b4'))
 tile(2,'#cfb787',()=>{
   for(let i=0;i<4;i++)at(i*256,0,0,1,1,()=>{
     for(let [x,w,c] of [[0,125,'#a88960'],[5,115,'#b89c71'],[17,91,'#ae9268'],[142,3,'#a28960'],[224,3,'#a28960']]){
       g.fillStyle=c;g.fillRect(x,-20,w,1064)
     }
     for(let j=0;j<=5;j++){scroll(62,j*256,.254,'#d0b77f','#d5c49b','#ad8a57');rose(184,j*256,22,6,'#b7a074','#cab48d')}
   })
 })
 tile(3,'#f1e3c2',()=>vine(0,'#818763','#c2bf87','#b67158','#80633f'))
 tile(4,'#ebdec3',()=>{
   g.globalAlpha=.70
   for(let d=0;d<2;d++)at(d*1024,0,d*pi/2,1,1,()=>{
     for(let i=0;i<4;i++)for(let [x,w,c] of [[4,4,'#644335'],[17,2,'#906034'],[55,58,'#969577'],[61,2,'#394033'],[72,2,'#635c42'],[79,9,'#3e4634'],[96,2,'#635c42'],[106,3,'#394033'],[151,5,'#a7704d'],[194,3,'#908461'],[202,12,'#b6a57d'],[219,2,'#817452']]){
       g.fillStyle=c;g.fillRect(x+i*256,-28,w,1080)
     }
   })
   g.globalAlpha=.08;g.strokeStyle='#4b3921';g.lineWidth=1.4
   for(let i=-1100;i<1100;i+=5){g.beginPath();g.moveTo(i,0);g.lineTo(i+1024,1024);g.stroke()}
 })
 tile(5,'#d7c3a1',()=>vine(0,'#785640','#8e8357','#8e4037','#d0b384'))
 tile(6,'#f8ebd5',()=>{
   function border(c,d){g.strokeStyle=c;g.lineWidth=5;g.strokeRect(d,d,1024-2*d,1024-2*d)}
   for(let d of [16,29,62,83])border(d===29?'#fef1da':'#d0bd9c',d)
   for(let a=0;a<2;a++)at(512+a*3,512+a*4,0,1,1,()=>{
     let c=a?'#fffae9':'#b3a07f'
     for(let j=0;j<4;j++){
       g.rotate(pi/2)
       at(0,-277,pi,1.34,.787,()=>scroll(0,0,1,c,c,'#ebdbbc'))
       rose(312,-312,96,8,c,'#e3d4bc')
     }
     for(let r of [101,127,137])disk(0,0,r,c,6)
     rose(0,0,102,12,c,'#ccbe9d')
   })
 })
 tile(7,'#37281e',()=>{
   for(let i=0;i<=8;i++){
     at(125+i*128,512,0,1,1,()=>path('M-57 -362 H63 V264 H-31 V-114 H12 V98 M-57 369 H92','#bb894c',15))
   }
 })
 tile(8,'#7e1a27',()=>{
   const gold='#eebe78',cream='#fae0a3'
   at(512,512,0,1,1,()=>{
     for(let r of [192,201,375,382,467,476,491])disk(0,0,r,gold,r===476?4:1.58)
     for(let j=0;j<7;j++){
       at(0,0,tau*j/7,1,1,()=>{
         path('M-138 399 Q0 344 138 399',gold,1.4)
         disk(0,416,31,gold,2);disk(0,416,24,gold,1.25)
         text(['♠','♦','♣','♥'][j%4],0,426,'31px serif',gold)
         for(let d of [-1,1]){rose(d*98,408,9,6,gold,cream);disk(d*66,400,2,cream)}
         rose(0,182,8,5,gold,gold)
       })
     }
     for(let j=0;j<64;j++)at(0,0,tau*j/64,1,1,()=>disk(0,-484,1.9,cream))
     scroll(0,0,.656,'#c48d56',gold,'#782031')
     disk(0,0,65,'#741e26');disk(0,0,65,gold,3)
     text('A',0,33,'italic 101px Georgia',cream)
     const title='A S H C O M B E'
     for(let j=0;j<title.length;j++)at(0,0,(j-7)*.125,1,1,()=>text(title[j],0,-152,'bold 23px Georgia',gold))
     text('M D C C C X C I',0,162,'15px Georgia',gold)
   })
 })
 tile(9,'#fff3d8',()=>{
   for(let i=0;i<=6;i++){scroll(i*171,520,.43,'#35657b','#787f68','#f4e3bf');rose(i*171+86,234,42,7,'#386178','#ecd8a8')}
   for(let y of [41,78,134,338,778,819,955,988]){g.fillStyle=y<80?'#bc904a':'#3e5665';g.fillRect(0,y,1024,13)}
 })
 tile(10,'#667732',()=>{
   let l=g.createLinearGradient(0,0,1024,0)
   ;['#9aab57','#778f49','#426631','#abb86e','#798d54','#9cac58'].forEach((c,i)=>l.addColorStop([0,.313,.498,.509,.768,1][i],c))
   g.fillStyle=l;g.fillRect(0,0,1024,1024)
   for(let i=0;i<21;i++)for(let s of [-1,1])at(512,65+i*47,0,s,1,()=>{
     path('M0 0 Q308 -21 528 -128','#47602e',5);path('M0 -4 Q308 -28 528 -131','#b0b965',2)
   })
 })
 tile(11,'#dfc8a7',()=>{
   const t='#693d2c',b='#43362d',c='#ba9161'
   at(512,512,0,1,1,()=>{
     for(let i=0;i<40;i++){
       g.rotate(tau/40)
       path('M-31 417 Q-13 431 5 423 Q33 412 22 393 Q15 382 4 390 Q-5 398 5 403 Q0 394 10 396 Q16 406 5 408 Q-11 411 -22 398 L-35 388 Q-26 407 -6 418 Z',t)
       rose(0,455,12,4,c,t)
       rose(0,338,12,4,b,t)
       disk(0,256,3,b)
     }
     for(const [r,w,s] of [[485,19,b],[468,3,t],[439,6,t],[431,2,t],[374,6,t],[364,3,c],[355,6,b],[312,3,c],[81,8,t],[123,7,c]])disk(0,0,r,s,w)
     rose(0,0,164,16,t,c)
   })
 })
 tile(12,'#f6e7c7',()=>vine(0,'#576b69','#b7baa0','#526779','#bf984a'))
 tile(13,'#f5efde',()=>{
   for(let i=-1;i<6;i++)for(let j=-1;j<6;j++)at(256*i,256*j,0,1,1,()=>{
    path('M0 0 L128 -128 L256 0 L128 128 Z','#d1c2a6',2)
    rose(128,0,58,8,'#e1d8bf','#fdfaf0');rose(0,0,21,8,'#dbcfb7','#fffdfa')
   })
 })
 tile(14,'#46665d',()=>{
   for(let j=0;j<4;j++)at(512,128+j*256,0,1.56,.49,()=>{
     scroll(0,0,1,'#c9aa6e','#a4874d','#426157')
     for(let i of [-1,1])rose(i*250,12,54,6,'#dbc798','#496c5f')
   })
   for(let x of [44,69,913,933,987]){g.fillStyle='#d9bb86';g.fillRect(x,0,15,1024)}
 })
 tile(15,'#ebe4cf',()=>{
   for(let j=0;j<12;j++)at(512,512,tau*j/12,1,1,()=>{path('M0 -400 V-467','#423327',7);text(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][j],0,-280,'91px Georgia','#3d3025')})
   disk(512,512,371,'#64503d',4);disk(512,512,457,'#46332a',5)
   text('A S H C O M B E',512,693,'28px Georgia','#6a462e')
 })
 return g.canvas
}
