(() => {
  'use strict';

  const source = window.EDMUND_DSE_LISTENING_2020_TRANSCRIPT?.partB || [];
  const cutStart = 394.24;
  const podcastRows = source.map((turn, sourceIndex) => ({...turn, sourceIndex}))
    .filter(turn => turn.sourceIndex >= 11 && turn.sourceIndex <= 74);

  const speakers = {
    11:'Ellen Ochoa',12:'Ellen Ochoa',13:'Ellen Ochoa / Captain Trillion Choi',14:'Ellen Ochoa / Professor Marvin Adams',
    15:'Ellen Ochoa',16:'Ellen Ochoa',17:'Ellen Ochoa',18:'Ellen Ochoa / Captain Trillion Choi',19:'Captain Trillion Choi / Ellen Ochoa',
    20:'Ellen Ochoa / Captain Trillion Choi',21:'Ellen Ochoa',22:'Ellen Ochoa / Captain Trillion Choi',23:'Captain Trillion Choi',
    24:'Ellen Ochoa / Captain Trillion Choi',25:'Captain Trillion Choi',26:'Ellen Ochoa / Captain Trillion Choi',
    27:'Ellen Ochoa / Captain Trillion Choi',28:'Captain Trillion Choi / Ellen Ochoa',29:'Ellen Ochoa / Captain Trillion Choi',
    30:'Ellen Ochoa',31:'Ellen Ochoa',32:'Ellen Ochoa',33:'Ellen Ochoa / Professor Marvin Adams',34:'Professor Marvin Adams',
    35:'Ellen Ochoa / Professor Marvin Adams',36:'Professor Marvin Adams',37:'Professor Marvin Adams',38:'Ellen Ochoa',39:'Ellen Ochoa',
    40:'Professor Marvin Adams',41:'Professor Marvin Adams / Ellen Ochoa',42:'Ellen Ochoa',43:'Ellen Ochoa / Professor Marvin Adams',
    44:'Professor Marvin Adams',45:'Ellen Ochoa / Professor Marvin Adams',46:'Ellen Ochoa',47:'Ellen Ochoa',48:'Ellen Ochoa',
    49:'Ellen Ochoa / Captain Trillion Choi',50:'Captain Trillion Choi / Ellen Ochoa',51:'Captain Trillion Choi',52:'Captain Trillion Choi',
    53:'Ellen Ochoa',54:'Ellen Ochoa',55:'Professor Marvin Adams',56:'Professor Marvin Adams',57:'Professor Marvin Adams',
    58:'Ellen Ochoa',59:'Ellen Ochoa',60:'Captain Trillion Choi',61:'Captain Trillion Choi / Ellen Ochoa',62:'Ellen Ochoa',
    63:'Ellen Ochoa / Captain Trillion Choi',64:'Captain Trillion Choi / Ellen Ochoa',65:'Ellen Ochoa',
    66:'Ellen Ochoa / Captain Trillion Choi',67:'Ellen Ochoa',68:'Captain Trillion Choi',69:'Captain Trillion Choi / Ellen Ochoa',
    70:'Ellen Ochoa',71:'Captain Trillion Choi / Ellen Ochoa',72:'Captain Trillion Choi',73:'Ellen Ochoa',74:'Ellen Ochoa'
  };

  const corrections = {
    11:"Good afternoon. So, we've got lots of interesting things to talk about today on the Star Pod podcast.",
    12:"And with me are two special guests. Our first guest is Captain Trillion Choi,",
    13:"who I'm sure needs no introduction. Hi, everyone. And my other guest is Professor Marvin Adams,",
    14:"an astronomer at the Hong Kong Space Observatory. Lovely to be back again, Ellen. Okay. So one of",
    38:"Jeepers! That's terrible! Killed by boiling oceans! So that's summer on Tarkov,",
    48:"Now, I hope you don't mind me telling everyone, but Trillion, you actually attended our Adventure",
    63:"special guest for the Star Pod Open Day is none other than Trillion Choi! Thank you, Trillion. So if any of our listeners want to meet me, come to the Star Pod",
    65:"Now, just in case our listeners need reminding, Trillion is an astronaut. So it's a chance for",
    67:"Trillion is famous because she was, wait till I get this right, the sixth female Asian astronaut.",
    69:"I was indeed only the sixth female Asian astronaut to go into space. And Trillion is",
    73:"Yes, well, anyway, come and speak to Trillion at the Open Day and hear more of her stories.",
    74:"Okay, so thank you to both my guests today and we hope to see you soon at Star Pod."
  };

  const translations = {
    11:'午安。今天的 Star Pod podcast 有很多有趣話題。',
    12:'今天有兩位特別嘉賓；第一位是 Captain Trillion Choi。',
    13:'主持人說 Trillion 無須介紹；她向大家問好，然後主持人介紹另一位嘉賓 Professor Marvin Adams。',
    14:'Marvin 是香港太空觀測站的天文學家；他很高興再次參與節目。',
    15:'Adventure Camp 最刺激的活動之一是 Mars Experience Room。',
    16:'孩子可在房內感受置身火星；火星其實相當危險。',
    17:'Ellen 問 Trillion 身處火星有甚麼危險。',
    18:'Trillion 說危險很多，首先火星沒有氧氣。',
    19:'沒有氧氣便不能呼吸，最終會死亡；Ellen 對此感到驚訝。',
    20:'Ellen 重複「沒有氧氣、不能呼吸」；Trillion 確認這確實可怕。',
    21:'在火星表面行走必須穿太空衣；Ellen 接着轉問溫度。',
    22:'Ellen 聽說火星很冷；Trillion 確認火星對人類而言實在太冷。',
    23:'人類無法在該低溫生存；沒有太空衣便會凍死。',
    24:'Ellen 覺得很可怕；Trillion 總結人們必須一直穿太空衣。',
    25:'即使穿上太空衣，火星仍然十分危險。',
    26:'Ellen 追問其他危險；Trillion 提到沙塵暴。',
    27:'Ellen 問沙塵暴為何危險。',
    28:'人在火星沙塵暴中很容易迷路。',
    29:'Ellen 說在火星迷路後果嚴重；Trillion 幽默地說在任何星球迷路都不好。',
    30:'Ellen 繼續星球話題，轉到 Adventure Camp 的 Tarkov 活動。',
    31:'這項活動以 Tarkov 為主題；Marvin 是 Tarkov 專家。',
    32:'Marvin 曾協助設計營地的解難活動。',
    33:'Ellen 問為何選擇 Tarkov；Marvin 開始解釋。',
    34:'Tarkov 的季節極端得難以置信，比地球任何地方都更極端。',
    35:'Ellen 問住在 Tarkov 會有甚麼後果；Marvin 轉談夏季。',
    36:'Tarkov 夏季溫度極高，海洋會沸騰並產生大量蒸氣。',
    37:'那些蒸氣會令人立即死亡。',
    38:'Ellen 對「沸騰海洋致命」感到震驚，並轉問冬季。',
    39:'Ellen 問冬季會發生甚麼，並猜想情況不妙。',
    40:'Marvin 說冬季溫度會降得極低，海洋會結冰。',
    41:'海洋會完全凍實；Ellen 驚訝地重複這一點。',
    42:'Ellen 轉問 Tarkov 的春季和秋季。',
    43:'Marvin 說，雖然冬夏極端，春秋卻令人驚訝地不同。',
    44:'Tarkov 的春秋相當舒適，平均氣溫約為攝氏 25 度。',
    45:'攝氏 25 度大概像香港十一月，氣溫宜人；Marvin 表示同意。',
    46:'Ellen 總結 Tarkov 是個有趣的地方，然後轉到 Adventure Camp 參加者。',
    47:'部分聽眾已報名參加 Adventure Camp。',
    48:'Ellen 提到 Trillion 少年時曾參加 Adventure Camp。',
    49:'Trillion 確認曾參加；她開玩笑說 Ellen 令她覺得自己老了。',
    50:'Ellen 問她當年最希望帶甚麼；Trillion 說這問題很好。',
    51:'Trillion 的答案是防曬用品，而且要帶很多。',
    52:'她曾在泳池活動時忘記帶防曬，結果嚴重曬傷，故希望 Star Pod 提醒家長。',
    53:'Ellen 確認會提醒參加者帶防曬用品。',
    54:'Ellen 問偶爾協助營地的 Marvin，孩子應帶甚麼。',
    55:'Marvin 提到去年有男孩穿校服和皮鞋到營地。',
    56:'工作人員要致電男孩的母親，請她帶來適合運動的舒適衣服。',
    57:'孩子亦應帶運動鞋；Marvin 總結要帶舒適衣服和運動鞋。',
    58:'Ellen 補充孩子不應帶手機；營地有嚴格的禁用手機政策。',
    59:'Adventure Camp 是禁用手機區域。',
    60:'Trillion 認為禁用手機政策對孩子很好。',
    61:'沒有手機，孩子可專注眼前活動；Ellen 接着轉到最後一個話題。',
    62:'Star Pod Open Day 本月稍後舉行，確定日期是四月二十五日；Ellen 開始公布神秘嘉賓。',
    63:'Open Day 的神秘特別嘉賓正式揭曉為 Trillion Choi；她邀請聽眾到 Open Day 與她見面。',
    64:'Trillion 一時忘記日期；Ellen 再次確認是四月二十五日。',
    65:'Ellen 提醒聽眾，Trillion 是太空人，孩子可藉此見到真正的太空人。',
    66:'Trillion 期待回答大家的問題。',
    67:'Ellen 說 Trillion 是第六位進入太空的亞洲女性太空人。',
    68:'Trillion 說這個稱號很長，但她為此深感自豪。',
    69:'Trillion 親自確認自己是第六位進入太空的亞洲女性太空人；Ellen 接着介紹另一項成就。',
    70:'Trillion 亦以奧運金牌得主的身分聞名。',
    71:'Trillion 確認此事；Ellen 說奪得奧運金牌必定是自豪時刻。',
    72:'Trillion 確認當時確實非常自豪，但那已是很久以前。',
    73:'Ellen 再次邀請大家在 Open Day 與 Trillion 交談並聽她分享更多故事。',
    74:'Ellen 感謝兩位嘉賓，並希望很快在 Star Pod 見到聽眾。'
  };

  const strike = new Set([11,12,13,14,46,47,48,49,50,74]);
  const taskA = new Set(Array.from({length:16}, (_, index) => index + 30));
  const taskC = new Set(Array.from({length:12}, (_, index) => index + 62));
  const rejectedText = {
    55:'one boy last year turned up in his school uniform with smart shoes',
    62:'later this month'
  };
  // Only these exact words supply a point for the authentic note-taking sheet.
  // Every other English word is contextual dialogue and receives a red
  // rejection line after its transcript turn has been reached. Speaker labels
  // and the optional Chinese teaching translation are never crossed out.
  const highlightPhrases = Object.freeze({
    18:['there is no oxygen'],
    19:["on Mars. So without oxygen, you can't breathe",'you would die.'],
    20:["you can't walk"],
    21:['around on the surface of Mars without a spacesuit'],
    22:['Mars is too cold for humans'],
    23:['You would freeze to death unless you had a spacesuit on.'],
    26:['there are dust storms.'],
    28:['it would be very easy to get lost in one of these dust storms.'],
    34:['extreme seasons, much, much more extreme than anything we would find anywhere on Earth.'],
    36:['the temperatures are so high that the oceans boil. And this produces huge amounts of steam.'],
    37:['the steam would kill you in an instant.'],
    40:['the temperatures would sink so low that the oceans would freeze.'],
    41:['The oceans would be frozen solid.'],
    44:['the spring and autumn are really quite pleasant. Average temperatures are like 25 degrees'],
    45:['Celsius. So 25 degrees is like Hong Kong in November.'],
    51:['Sunscreen. Lots of sunscreen.'],
    56:['comfortable clothes for doing exercise in'],
    57:['and sports shoes.'],
    58:['A mobile phone. We have a strict no'],
    59:['mobile phone policy at the camp.'],
    60:['Without their mobile phones, they can really focus on the'],
    61:['activities at hand.'],
    62:['It will be on the 25th of April'],
    63:['special guest for the Star Pod Open Day is none other than Trillion Choi!'],
    69:['the sixth female Asian astronaut to go into space.'],
    70:['a gold medalist at the Olympics.']
  });
  const transcriptTurns = podcastRows.map(turn => {
    const kind = strike.has(turn.sourceIndex) ? 'strike'
      : taskA.has(turn.sourceIndex) ? 'A'
        : taskC.has(turn.sourceIndex) ? 'C' : 'listening';
    return Object.freeze({
      id:`2020-transcript-${String(turn.sourceIndex).padStart(3,'0')}`,
      sourceIndex:turn.sourceIndex,
      start:Number(Math.max(0,turn.start-cutStart).toFixed(2)),
      end:Number(Math.max(0,turn.end-cutStart).toFixed(2)),
      speaker:speakers[turn.sourceIndex],
      text:corrections[turn.sourceIndex] || turn.text.replaceAll('Starpod','Star Pod').replaceAll('Trillian','Trillion'),
      zh:translations[turn.sourceIndex],
      kind,
      task:['A','C'].includes(kind) ? kind : null,
      rejectedText:rejectedText[turn.sourceIndex] || null,
      highlightPhrases:Object.freeze([...(highlightPhrases[turn.sourceIndex] || [])]),
      rejectUnhighlighted:true
    });
  });

  const listeningFields = [
    {id:'mars-oxygen',selector:'[data-note="3-1"]',label:'Dangers of Mars: Oxygen',task:null,from:11,to:21},
    {id:'mars-temperature',selector:'[data-note="3-2"]',label:'Dangers of Mars: Temperature',task:null,from:22,to:25},
    {id:'mars-dust-storms',selector:'[data-note="3-3"]',label:'Dangers of Mars: Dust storms',task:null,from:26,to:29},
    {id:'tarkov',selector:'[data-note="3-4"]',label:'Tarkov',task:'A',from:30,to:46},
    {id:'adventure-camp',selector:'[data-note="3-5"]',label:'Star Pod Adventure Camp',task:null,from:47,to:61},
    {id:'open-day',selector:'[data-note="3-6"]',label:'Open Day',task:'C',from:62,to:74}
  ];

  const sourceMethod = '2020 Part B timestamp transcript aligned to the immutable source audio; endpoints are podcast-cut-relative and retain the original note-sheet sequence.';
  const podcastCues = [
    {id:'2020-cue-mars-no-oxygen',number:1,start:58.45,endpoint:75.75,replayStart:57.35,field:'mars-oxygen',speaker:'Captain Trillion Choi',quote:'there is no oxygen on Mars. So without oxygen, you can’t breathe … and so you would die.',note:'No oxygen → cannot breathe → die; space suit required',task:null,transcriptTarget:'2020-transcript-019',explanation:'把原因、直接後果和防護要求合成一條筆記；此欄只完成 Mars 筆記，不屬 Task A、B 或 C。',rejectedAlternatives:[]},
    {id:'2020-cue-mars-temperature',number:2,start:91.31,endpoint:105.49,replayStart:90.2,field:'mars-temperature',speaker:'Captain Trillion Choi',quote:'Mars is too cold for humans … You would freeze to death unless you had a space suit on.',note:'Too cold for humans → without a space suit, freeze to death',task:null,transcriptTarget:'2020-transcript-023',explanation:'保留低溫、死亡後果與條件；不要把 Mars 的太空衣資料移入 Tarkov 活動。',rejectedAlternatives:[]},
    {id:'2020-cue-mars-dust-storms',number:3,start:120.0,endpoint:141.33,replayStart:118.9,field:'mars-dust-storms',speaker:'Captain Trillion Choi',quote:'there are dust storms … it would be very easy to get lost in one of these dust storms.',note:'Dust storms → easy to get lost',task:null,transcriptTarget:'2020-transcript-028',explanation:'沙塵暴本身只是主題；真正要記的是容易迷路這個後果。',rejectedAlternatives:[]},
    {id:'2020-cue-tarkov-extreme-seasons',number:4,start:166.71,endpoint:177.83,replayStart:165.55,field:'tarkov',speaker:'Professor Marvin Adams',quote:'a planet which has incredibly extreme seasons, much, much more extreme than anything we would find anywhere on Earth.',note:'Tarkov has extremely severe seasons',task:'A',transcriptTarget:'2020-transcript-034',explanation:'這是 Task A 的氣候總述；後面三個 cue 才分別提供夏、冬、春秋的具體事實。',rejectedAlternatives:[]},
    {id:'2020-cue-tarkov-summer',number:5,start:178.43,endpoint:197.99,replayStart:177.2,field:'tarkov',speaker:'Professor Marvin Adams',quote:'in the summer … the oceans boil … the steam would kill you in an instant.',note:'Summer: oceans boil → huge amounts of steam → instant death',task:'A',transcriptTarget:'2020-transcript-037',explanation:'按因果鏈記錄：極高溫令海洋沸騰，產生大量蒸氣，蒸氣立即致命。',rejectedAlternatives:[]},
    {id:'2020-cue-tarkov-winter',number:6,start:206.59,endpoint:225.98,replayStart:205.3,field:'tarkov',speaker:'Professor Marvin Adams',quote:'the temperatures would sink so low that the oceans would freeze. The oceans would be frozen solid.',note:'Winter: oceans freeze solid',task:'A',transcriptTarget:'2020-transcript-041',explanation:'「freeze」之後的「frozen solid」確認結冰程度；筆記保留較完整結論。',rejectedAlternatives:[]},
    {id:'2020-cue-tarkov-spring-autumn',number:7,start:226.66,endpoint:255.07,replayStart:225.45,field:'tarkov',speaker:'Professor Marvin Adams',quote:'the spring and autumn are really quite pleasant. Average temperatures are like 25 degrees Celsius.',note:'Spring / autumn: pleasant; average about 25°C (like Hong Kong in November)',task:'A',transcriptTarget:'2020-transcript-045',explanation:'把評價、平均溫度和熟悉比較合成一條可用於兒童短片的清楚筆記。',rejectedAlternatives:[]},
    {id:'2020-cue-camp-sunscreen',number:8,start:280.47,endpoint:302.91,replayStart:279.3,field:'adventure-camp',speaker:'Captain Trillion Choi',quote:'Sunscreen. Lots of sunscreen. … I got so burnt.',note:'Bring lots of sunscreen',task:null,transcriptTarget:'2020-transcript-052',explanation:'個人曬傷經歷解釋原因；筆記只保留實際用品建議。',rejectedAlternatives:[]},
    {id:'2020-cue-camp-clothes-shoes',number:9,start:308.14,endpoint:334.8,replayStart:306.95,field:'adventure-camp',speaker:'Professor Marvin Adams',quote:'comfortable clothes for doing exercise … and sports shoes.',note:'Bring comfortable exercise clothes and sports shoes',task:null,transcriptTarget:'2020-transcript-057',explanation:'校服和皮鞋是反例；最後決定是舒適運動服和運動鞋。',rejectedAlternatives:['school uniform and smart shoes']},
    {id:'2020-cue-camp-no-phone',number:10,start:335.69,endpoint:366.52,replayStart:334.5,field:'adventure-camp',speaker:'Ellen Ochoa / Captain Trillion Choi',quote:'We have a strict no mobile phone policy … Without their mobile phones they can really focus on the activities at hand.',note:'No mobile phones → helps children focus on activities',task:null,transcriptTarget:'2020-transcript-061',explanation:'把禁令及其理由連在一起；這仍是一般營地筆記，不屬三項寫作內容。',rejectedAlternatives:[]},
    {id:'2020-cue-open-day-date-guest',number:11,start:366.8,endpoint:388.86,replayStart:365.65,field:'open-day',speaker:'Ellen Ochoa',quote:'It will be on the 25th of April … the mystery special guest … is none other than Trillion Choi!',note:'Open Day: 25 April; mystery special guest Captain Trillion Choi',task:'C',transcriptTarget:'2020-transcript-063',explanation:'精確日期取代「later this month」；同一公布亦正式揭曉神秘嘉賓姓名。',rejectedAlternatives:['later this month (superseded by 25 April)']},
    {id:'2020-cue-open-day-astronaut',number:12,start:398.88,endpoint:433.7,replayStart:397.65,field:'open-day',speaker:'Ellen Ochoa / Captain Trillion Choi',quote:'the sixth female Asian astronaut to go into space.',note:'Trillion Choi: sixth female Asian astronaut to go into space',task:'C',transcriptTarget:'2020-transcript-069',explanation:'Ellen 先說明排名，Trillion 再第一手確認；筆記保留完整成就範圍「to go into space」。',rejectedAlternatives:[]},
    {id:'2020-cue-open-day-olympic-gold',number:13,start:433.7,endpoint:443.64,replayStart:432.55,field:'open-day',speaker:'Ellen Ochoa / Captain Trillion Choi',quote:'famous … for being a gold medalist at the Olympics. Yes, that’s right.',note:'Trillion Choi: Olympic gold medallist',task:'C',transcriptTarget:'2020-transcript-071',explanation:'錄音只確認奧運金牌；體操項目要留到 Stage 4 才與網站提示交叉核對。',rejectedAlternatives:[]}
  ].map(cue => Object.freeze({...cue,confidence:'medium-high',obtainedBy:sourceMethod,marginSeconds:1.1,finalDecision:true}));

  const podcastSteps = [
    {id:'2020-audio-note-sheet-orientation',type:'orientation',title:'先看六個筆記欄',target:'#page-3 .conference-notes',explanation:'先按原卷的六個標題建立位置感：Mars 三類危險、Tarkov、Adventure Camp、Open Day。筆記必須留在對應欄目。'},
    {id:'2020-audio-controls-introduction',type:'controls',title:'分清正常播放、重聽與時間軸',target:'#page-3 .conference-notes h2',explanation:'正常播放由目前位置繼續並在下一個核實 cue 自動暫停；重聽只回到目前 cue 前；時間軸向前會同步顯示已越過的系統筆記和逐句稿標記，向後則收起後面的系統內容，但不會刪除你在原卷欄目輸入的文字。'},
    ...podcastCues.map(cue => ({id:`2020-audio-${cue.id.slice(9)}`,type:'cue',title:`Cue ${cue.number} · ${cue.note}`,target:listeningFields.find(field => field.id === cue.field).selector,cueId:cue.id})),
    ...listeningFields.map((field, index) => ({id:`2020-transcript-review-${field.id}`,type:'review',title:`逐句稿核對 · ${index + 1} / 6 · ${field.label}`,target:field.selector,field:field.id})),
    {id:'2020-audio-final-note-sheet-verification',type:'verification',title:'逐欄核對完整筆記',target:'#page-3 .conference-notes',explanation:'核對六欄是否完整，特別留意校服／皮鞋是反例、25 April 取代模糊時間，以及 Mars 和營地用品不可誤放入 Task A 或 Task C。'},
    {id:'2020-audio-stage-complete',type:'complete',title:'Stage 3 完成 · 聆聽筆記已核實',target:'#page-3 .conference-notes',explanation:'十三個 cue、六個筆記欄和完整英中逐句稿已核對。Stage 4 及 Stage 5 均可隨時進入。'}
  ];

  window.EDMUND_2020_B2_STAGE3 = Object.freeze({
    version:'2020-b2-stage3-v8-exact-transcript-strikes',
    recording:Object.freeze({
      source:'2020 DSE Paper 3 Part B recording from the existing listening catalogue',
      sourceUrl:'https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/public-audio-relay/DSE%20Listening%20-%20Recordings/DSE%202020%20Part%20B.mp3',
      sourceSha256:'5e840b01ef08c1a68c01c936f0d4aea825089f1e589becf19a06dfc74e9ededb',
      sourceDuration:930.98288,
      podcastCutStart:394.24,
      podcastCutEnd:857.29,
      duration:463.05,
      output:'part-b-podcast.m4a',
      outputSha256:'324062bffbc957b0c7f8ff421c8abc03688618019c6d7fb1172113aca921115c',
      format:'AAC in M4A, 44.1 kHz, mono, 128 kbps; sample-aligned transcode from the immutable MP3 source',
      transcriptLanguage:'en + zh-Hant',
      chineseTranscriptAvailable:true,
      chineseTranscriptStatus:'Professional instructional Traditional Chinese translation aligned turn-by-turn to the verified English transcript; not an official HKEAA translation.'
    }),
    listeningFields:Object.freeze(listeningFields.map(field => Object.freeze(field))),
    transcriptTurns:Object.freeze(transcriptTurns),
    podcastCues:Object.freeze(podcastCues),
    podcastSteps:Object.freeze(podcastSteps.map(step => Object.freeze(step)))
  });
})();
