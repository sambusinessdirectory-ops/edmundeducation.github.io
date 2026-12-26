// A citation in a worked example always resolves to part of a real sentence.
// Numbers here are absolute B1 paragraph numbers and zero-based sentence IDs.
import {e,icon,contents} from './view.mjs?v=2';
import {label} from './course.mjs?v=1';
import {quotation} from './evidence.mjs?v=1';

const sources={
 menu:[1,0,'Home | Foraging Info | Videos | Recipes | About Us | Join Us'],
 join:[1,0,'Join Us'],videos:[1,0,'Videos'],info:[1,0,'Foraging Info'],recipes:[1,0,'Recipes'],
 definition:[1,1,'Foraging is identifying, collecting, and eating plants'],
 identify:[1,1,'identifying'],collect:[1,1,'collecting'],eat:[1,1,'eating'],
 each:[2,0,'every forager should follow'],rule:[2,0,'Here are some rules'],
 start:[3,0,'Never start solo.'],mentor:[3,1,'begin by partnering up with a local expert'],
 safe:[3,1,'keeping you safe'],eco:[4,1,'the ecosystem of which you are a part'],
 around:[4,0,'the herbs, bushes, and trees around you'],
 learn:[4,0,'Familiarise yourself'],toxic:[5,0,'identify the poisonous plants'],
 limit:[5,1,'DO NOT EAT ANYTHING YOU CANNOT POSITIVELY IDENTIFY AND KNOW TO BE SAFE'],
 species:[6,1,'illegal to pick endangered plant species'],recover:[7,2,'give the plants plenty of time to recover'],
 park:[8,0,'from within a country park area without express permission'],
 afcd:[8,0,'Conservation Department (AFCD) says it is illegal'],
 expert:[9,0,'Wanda Huang is an experienced Hong Kong forager'],
 childhood:[10,0,'started when she was a child in Canada'],
 father:[10,0,'her father took her on outings and taught her'],berries:[10,1,'We picked blueberries and made pancakes for breakfast'],
 farm:[10,3,'constantly ploughing the land and sowing seeds'],
 happen:[10,4,'Foraging happens naturally'],history:[10,4,'just like when humans were hunters and gatherers'],
 roots:[11,0,'long roots that penetrated deep into the soil'],
 nutrients:[11,1,'absorbed a wide range of nutrients and trace minerals'],
 adj:[11,2,'bigger, sweeter, and faster-growing vegetables'],short:[11,2,'their roots have shortened'],
 health:[11,4,"healthier to eat wild plants than store-bought vegetables"],
 chefs:[12,0,'welcomed by chefs from high-end restaurants'],industry:[12,1,'food and beverage industry'],
 interest:[12,1,"they're fascinated about what is edible"],flavour:[12,2,'the taste is much deeper'],
 variety:[13,0,'rich pickings for foragers because of its high biodiversity'],
 location:[13,1,'lies in the subtropical zone'],climate:[13,1,'both tropical plants and plants that grow in colder climates'],
 medicine:[13,2,'a wide range of medicinal plants'],tea:[13,3,'The local herbal tea, 24 flavours'],
 hours:[14,0,'work such long hours and simply do not have the time'],busy:[14,0,'incorporate foraging into their lifestyle'],
 elders:[14,2,'elderly villagers who still possess local knowledge'],
 loss:[14,1,"They've lost their connection with the environment."],
 value:[14,3,'most people do not see this knowledge as valuable'],
 heritage:[14,4,'re-establishing our connection to the environment and our culture'],
 mushroom:[17,1,"a mushroom and was annoyed that I didn't know what it was"],
 book:[17,2,'I took it home, bought a book, and managed to identify the species'],
 since:[17,3,"I've carried on ever since."],classes:[17,4,'I started teaching evening classes'],
 trips:[17,4,'now I lead mushroom picking trips'],guide:[17,4,'my ninth nature guidebook'],
 engage:[19,0,'go out and engage with the natural world'],pivot:[19,0,"but there's so much more to it"],
 free:[19,1,'freedom and release from modern day life'],
 privilege:[19,2,'A connection to nature is something very special that, in my eyes, is a privilege'],
 work:[19,2,'make a living from it'],eyes:[19,2,'that, in my eyes, is a privilege'],
 view:[21,0,'which, for me, are the most important']
};

// Only show these after the corresponding reading operation has been introduced.
// A preparatory step, prediction, exam instruction or synthesis keeps its own material.
const worked={
 22:{3:'definition rule park',8:'start',9:'start mentor',10:'each mentor'},
 23:{3:'join',7:'info videos',8:'menu',9:'videos',11:'info',12:'menu',13:'menu',14:'info',
     16:'recipes',17:'info recipes',18:'videos recipes',19:'menu',20:'recipes',21:'menu',23:'menu'},
 24:{5:'collect',6:'eat',7:'definition',8:'definition',9:'identify',10:'identify',12:'definition'},
 25:{3:'each',4:'each',5:'each',6:'each',7:'each'},
 26:{5:'eco',6:'around eco',7:'eco',11:'around',12:'around'},
 27:{1:'safe toxic recover',5:'toxic limit',7:'species recover',8:'park'},
 28:{4:'start learn toxic',6:'rule',7:'limit',8:'start rule'},
 29:{7:'childhood berries expert',9:'childhood expert',14:'father',16:'father',20:'berries',21:'berries',26:'childhood father',28:'childhood'},
 30:{5:'farm history',6:'happen',7:'happen',8:'happen history'},
 31:{4:'roots nutrients',5:'adj short',8:'adj'},
 32:{5:'chefs',6:'chefs',10:'industry',14:'chefs',15:'chefs interest'},
 33:{3:'variety',6:'flavour variety',7:'climate medicine',8:'variety'},
 34:{5:'location climate',9:'location tea'},
 35:{1:'busy elders heritage',6:'hours',9:'busy hours',13:'elders',17:'heritage',18:'loss heritage',19:'heritage'},
 36:{7:'expert father health',8:'industry location elders',14:'definition expert',20:'father elders',23:'roots nutrients health'},
 37:{5:'mushroom book',6:'book'},
 38:{7:'mushroom book since classes',8:'since classes',9:'book trips',10:'mushroom book',11:'since classes trips guide'},
 39:{3:'privilege',4:'privilege',5:'free privilege work',7:'privilege work'},
 40:{7:'engage pivot work',8:'free privilege'},
 41:{5:'eyes',9:'view',10:'eyes view'},
 42:{12:'afcd park',14:'mentor park',15:'afcd',16:'park',23:'value heritage',24:'childhood heritage',
     25:'park flavour',26:'heritage',31:'flavour',32:'heritage flavour',33:'flavour',37:'mushroom since classes',
     38:'book',39:'mushroom classes',40:'mushroom guide',42:'park heritage flavour mushroom'}
};
// Question parts with independent demonstrations. Q42's initial comments are
// explored in printed order. No unmatched speaker is assigned to comment B.
const splitAt={23:[5,10,15],26:[2,8],29:[2,10,17,23],32:[2,7,11],42:[8,17,27,34]};
export function studyAt(ctx,pos){
  const {q,scenes}=ctx,n=q.number,s=scenes[pos];
  const stop=Math.max(0,splitAt[n]?.findLastIndex(start=>start<=pos)??0);
  const evidence=(worked[n][pos]?.split(' ')||[]).map(code=>{
    const [p,i,phrase]=sources[code];
    const {en}=quotation(ctx,p,i,phrase,phrase);
    if(en!==phrase)throw Error('Check excerpt '+code);
    return {p,i,en};
  });
  return {stop,evidence,paragraphs:[...new Set(s.p?[s.p]:evidence.map(v=>v.p))]};
}

export function studyContent(ctx,s,pos,pick){
  const content=contents(ctx,s,pos,pick);
  const {evidence}=studyAt(ctx,pos);
  if(!evidence.length)return content;
  const source=evidence.map(({p,i,en})=>`<button type="button" class="reference-line" data-passage="${p}" data-terms="${e(en)}" data-source="${p}.${i}">
    <small>${e(label(p))}</small><span lang="en">${e(en)}</span>${icon('next')}</button>`).join('');
  return `<div class="work-through"><div class="source-strip">${source}</div><div class="application">${content}</div></div>`;
}
