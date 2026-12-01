(() => {
  'use strict';

  const fields = [
    {id:'performance', noteKey:'3-1', title:'Performance at Atlantic Plaza', zh:'Atlantic Plaza 演出', task:null},
    {id:'video', noteKey:'3-2', title:'Music Video (May 19)', zh:'5 月 19 日音樂錄影帶', task:'B'},
    {id:'interviews', noteKey:'3-3', title:'Rules about interviews with band', zh:'樂隊訪問規則', task:null},
    {id:'merchandise', noteKey:'3-4', title:'Merchandise / Souvenirs for Asian Tour', zh:'亞洲巡演周邊商品／紀念品', task:'A'}
  ];

  const transcript = [
    {id:'tr-001',start:0.05,end:3.79,speaker:'Malcolm',kind:'noise',en:'Now, is everyone online? Starsky?',zh:'大家都上線了嗎？Starsky？'},
    {id:'tr-002',start:4.45,end:5.95,speaker:'Starsky',kind:'noise',en:'Hi Malcolm. I’m here.',zh:'Malcolm，你好，我已上線。'},
    {id:'tr-003',start:6.73,end:10.01,speaker:'Malcolm',kind:'noise',en:'Hi Starsky. Eduardo? Eduardo?',zh:'Starsky，你好。Eduardo？Eduardo？'},
    {id:'tr-004',start:10.75,end:11.75,speaker:'Eduardo',kind:'noise',en:'I can hear you, Malcolm.',zh:'Malcolm，我聽到你。'},
    {id:'tr-005',start:12.47,end:15.41,speaker:'Malcolm',kind:'noise',en:'Ah good. I can see you now, Eduardo.',zh:'很好，我現在看見你了，Eduardo。'},
    {id:'tr-006',start:16.43,end:25.33,speaker:'Malcolm',kind:'hint',en:'Now, we are here to discuss Bubblegum’s visit to Hong Kong. Let’s start with the first two things then.',zh:'我們開會討論 Bubblegum 的訪港安排。先談首兩件事。'},
    {id:'tr-007',start:26.39,end:33.79,speaker:'Malcolm',kind:'listening',field:'performance',en:'Okay, so on the first day Bubblegum have their performance at Atlantic Plaza,',zh:'Bubblegum 首日會在 Atlantic Plaza 表演。'},
    {id:'tr-008',start:35.35,end:43.27,speaker:'Malcolm',kind:'B',field:'video',en:'and then on the 19th they are making a music video for the song “Around the World with You.”',zh:'其後在 19 日，他們會為歌曲《Around the World with You》拍攝音樂影片。'},
    {id:'tr-009',start:46.25,end:51.29,speaker:'Malcolm',kind:'hint',en:'Let’s start by talking about the performance at Atlantic Plaza.',zh:'先談 Atlantic Plaza 的表演。'},
    {id:'tr-010',start:52.49,end:61.43,speaker:'Malcolm',kind:'listening',field:'performance',en:'Now Starsky, I’ve put this down in my calendar for the 18th of May—on the Monday.',zh:'Starsky，我已在日曆記下 5 月 18 日星期一。'},
    {id:'tr-011',start:62.55,end:70.59,speaker:'Starsky',kind:'hint',en:'Okay, Atlantic Plaza, Monday, May… Did you say the 18th?',zh:'Atlantic Plaza、星期一、五月……你說的是 18 日嗎？'},
    {id:'tr-012',start:71.05,end:77.53,speaker:'Malcolm',kind:'listening',field:'performance',en:'Yes, that’s right—the 18th of May. Make sure you put that in the schedule.',zh:'對，是 5 月 18 日。務必把日期寫進行程表。'},
    {id:'tr-013',start:78.17,end:79.01,speaker:'Starsky',kind:'noise',en:'Yes, I will.',zh:'好的，我會照辦。'},
    {id:'tr-014',start:80.17,end:96.83,speaker:'Malcolm',kind:'listening',field:'performance',en:'Good. Now Starsky, it’s really important for the band to practise before the actual performance at Atlantic Plaza. So make sure you tell them in the schedule to practise their songs.',zh:'樂隊在 Atlantic Plaza 正式演出前練習非常重要；務必在行程表通知他們練習歌曲。'},
    {id:'tr-015',start:98.41,end:110.13,speaker:'Malcolm',kind:'listening',field:'performance',en:'Let’s see now—the performance is at 2:30 pm, so I want them to practise from 10 am until lunch time.',zh:'表演在下午 2 時 30 分舉行，所以我希望他們由上午 10 時練習至午膳時間。'},
    {id:'tr-016',start:110.77,end:120.93,speaker:'Starsky',kind:'listening',field:'performance',en:'Okay. I will tell them to practise their songs at 10 am at Atlantic Plaza and practise until it’s time for lunch.',zh:'我會通知他們上午 10 時在 Atlantic Plaza 練習歌曲，直至午膳時間。'},
    {id:'tr-017',start:122.59,end:135.21,speaker:'Malcolm',kind:'listening',field:'performance',status:'update',en:'And one more thing. I’ve changed my mind about the song list for Atlantic Plaza. Make sure the band sing their song “Look at Me” as the sixth and final song.',zh:'還有一件事：我改變了 Atlantic Plaza 歌單的安排。務必讓樂隊把《Look at Me》作為第六首兼最後一首歌。'},
    {id:'tr-018',start:136.17,end:141.11,speaker:'Malcolm',kind:'noise',en:'It’s a great song—“Look at me, look at me yeah, yeah…”',zh:'這首歌很棒——（Malcolm 短暫唱出歌曲片段）。'},
    {id:'tr-019',start:142.21,end:147.41,speaker:'Starsky',kind:'listening',field:'performance',en:'Okay. I’ll put “Look at Me” as the last song on the song list.',zh:'我會把《Look at Me》列作歌單最後一首。'},
    {id:'tr-020',start:148.47,end:157.11,speaker:'Malcolm',kind:'B',field:'video',en:'Right, Eduardo. Let’s discuss the pop video for the song “Around the World with You.” What’s your thoughts?',zh:'Eduardo，我們談談歌曲《Around the World with You》的音樂影片。你有甚麼想法？'},
    {id:'tr-021',start:158.43,end:163.65,speaker:'Eduardo',kind:'B',field:'video',en:'What I plan to do is to film Bubblegum at famous landmarks around the world.',zh:'我計劃在世界各地的著名地標拍攝 Bubblegum。'},
    {id:'tr-022',start:164.65,end:174.39,speaker:'Malcolm',kind:'B',field:'video',en:'I get it—“Around the World with You”—so that’s why you’re filming at these different places. Different landmarks around the world.',zh:'我明白了——《Around the World with You》——所以你會在世界各地不同地標拍攝。'},
    {id:'tr-023',start:174.39,end:177.69,speaker:'Eduardo',kind:'B',field:'video',en:'Yeah, so I’ve got New York organized.',zh:'對，紐約的安排我已辦妥。'},
    {id:'tr-024',start:179.23,end:183.91,speaker:'Malcolm',kind:'hint',en:'Good. What about Hong Kong? Have you thought about a location yet?',zh:'很好。香港方面呢？你想好拍攝地點了嗎？'},
    {id:'tr-025',start:184.47,end:187.99,speaker:'Eduardo',kind:'B',field:'video',en:'Yes. The Peak Sky Deck. It’ll be perfect.',zh:'想好了。The Peak Sky Deck 會非常合適。'},
    {id:'tr-026',start:188.53,end:188.97,speaker:'Malcolm',kind:'noise',en:'The what?',zh:'甚麼地方？'},
    {id:'tr-027',start:189.37,end:193.81,speaker:'Eduardo',kind:'B',field:'video',en:'The Peak Sky Deck. You know, the building on the Peak in Hong Kong.',zh:'The Peak Sky Deck，就是香港山頂那幢建築物。'},
    {id:'tr-028',start:194.63,end:212.85,speaker:'Malcolm',kind:'B',field:'video',en:'Oh yeah, I know. The Peak Sky Deck. It is a reasonably famous tourist place, I suppose—certainly in Hong Kong. By the way, what about noise levels? It might be an idea to keep things quiet.',zh:'我知道 The Peak Sky Deck；它至少在香港是頗有名的旅遊地點。噪音方面怎樣？或許應盡量保持安靜。'},
    {id:'tr-029',start:213.63,end:221.37,speaker:'Eduardo',kind:'B',field:'video',en:'No, it won’t be noisy. We’ll only use a small CD player. The band—they can just mime to the CD.',zh:'不會很嘈吵。我們只會使用一部小型 CD 播放器，樂隊只需配合 CD 對口形演出。'},
    {id:'tr-030',start:222.17,end:227.43,speaker:'Malcolm',kind:'noise',en:'Good. We don’t want to have all the millionaires on the Peak getting mad at us! Ha ha.',zh:'很好，我們可不想惹惱山頂上的富豪！（笑）'},
    {id:'tr-031',start:228.61,end:238.53,speaker:'Malcolm',kind:'listening',field:'interviews',en:'Now, Starsky, before I forget. Did I mention that a local Hong Kong school asked me if they could interview the band?',zh:'Starsky，在我忘記之前：我有沒有提過一所香港學校問可否訪問樂隊？'},
    {id:'tr-032',start:239.21,end:242.01,speaker:'Starsky',kind:'noise',en:'Yes. I remember you mentioning it.',zh:'有，我記得你提過。'},
    {id:'tr-033',start:242.69,end:257.57,speaker:'Malcolm',kind:'listening',field:'interviews',en:'Well, I’ve agreed to it. But we need to be careful that the publicity is good for us, so you need to tell this school—or anyone else who wants an interview—that we have certain rules.',zh:'我已答應訪問，但要確保宣傳對我們有利；你須告訴該校或其他訪問者，我們有若干規則。'},
    {id:'tr-034',start:258.17,end:261.87,speaker:'Starsky',kind:'listening',field:'interviews',en:'You mean no questions about boyfriends or girlfriends?',zh:'你是指不可問男朋友或女朋友的問題嗎？'},
    {id:'tr-035',start:262.99,end:288.11,speaker:'Malcolm',kind:'listening',field:'interviews',en:'Exactly—strictly no questions about the love lives of the band: boyfriends, girlfriends, whatever. And all interviews must take place in the hotel. We want to control the situation as much as possible. Hotel or nothing. I’ll send you the emails and other details to help you write the reply.',zh:'正是如此——嚴禁問樂隊成員的戀愛生活，包括男朋友、女朋友等。所有訪問必須在酒店進行，以便盡量控制情況；只可在酒店，否則免談。我會把電郵和其他資料寄給你，協助你撰寫回覆。'},
    {id:'tr-036',start:289.21,end:296.59,speaker:'Starsky',kind:'hint',en:'Oh, I wanted to ask—will we need to order up any merchandise and souvenirs for Bubblegum’s Asian tour?',zh:'我想問：Bubblegum 亞洲巡演是否需要訂購商品和紀念品？'},
    {id:'tr-037',start:297.41,end:317.89,speaker:'Malcolm',kind:'A',field:'merchandise',en:'That’s a good point, Starsky. I’ll email you about that later too. But it’s important to note that whatever souvenirs we do order, we will need at least 20,000 of each item, and they will need to be ready by the beginning of May.',zh:'這一點很好，我稍後也會電郵你。無論訂購哪種紀念品，每款至少需要 20,000 件，並須在五月初前準備妥當。'},
    {id:'tr-038',start:318.65,end:324.65,speaker:'Starsky',kind:'noise',en:'20,000. Wow. First week of May. That’s quite soon then.',zh:'20,000 件。嘩！五月第一個星期，時間相當緊迫。'},
    {id:'tr-039',start:325.33,end:332.65,speaker:'Malcolm',kind:'A',field:'merchandise',en:'Yeah. We’ve been looking at the Bubblegum MyFace page and the fans say they want clothes.',zh:'對。我們一直查看 Bubblegum 的 MyFace 頁面，歌迷表示想要服裝。'},
    {id:'tr-040',start:333.59,end:342.33,speaker:'Starsky',kind:'rejected',field:'merchandise',en:'Mm. Well, we can do a whole range of stuff like baseball caps, T-shirts, hoodies.',zh:'我們可製作一系列商品，例如棒球帽、T 恤和連帽衛衣。'},
    {id:'tr-041',start:342.75,end:349.07,speaker:'Malcolm',kind:'A',field:'merchandise',en:'No, no. Let’s keep it simple and just go for T-shirts. They’re always the best sellers.',zh:'不，不；保持簡單，只訂購 T 恤。T 恤一向最暢銷。'},
    {id:'tr-042',start:349.61,end:352.53,speaker:'Starsky',kind:'A',field:'merchandise',en:'Oh, OK. Only T-shirts then.',zh:'好的，那麼只訂 T 恤。'},
    {id:'tr-043',start:352.91,end:362.75,speaker:'Eduardo',kind:'provisional',field:'merchandise',en:'I was just thinking—you should sell those temporary tattoos. All the kids love them. You know, the ones you can print on your arms.',zh:'我剛想到，你們應出售臨時紋身貼；小孩很喜歡，就是可貼在手臂上的那種。'},
    {id:'tr-044',start:364.01,end:376.75,speaker:'Malcolm',kind:'rejected',field:'merchandise',en:'Oh those things. No no. Definitely not. I read in the newspaper that a lot of people have complained of skin allergies after using them. Some nasty chemicals in them.',zh:'那些東西？不，絕對不行。我在報章讀到很多人投訴使用後皮膚過敏，據說含有一些有害化學物質。'},
    {id:'tr-045',start:377.97,end:394.05,speaker:'Eduardo',kind:'A',field:'merchandise',status:'correction',en:'Nah, I read that as well. But that was only one small company making illegal copies. I’ve had a lot of dealings with a company called Ultimatum Products over the years. And they guarantee that their tattoos are safe. They can be trusted.',zh:'我也讀過，但問題只涉及一家製作非法仿製品的小公司。多年來我與 Ultimatum Products 有很多業務往來；他們保證其紋身貼安全，值得信賴。'},
    {id:'tr-046',start:394.97,end:401.13,speaker:'Malcolm',kind:'A',field:'merchandise',en:'OK, if you say we can trust this Ultimatum Products, we can go with them.',zh:'既然你說 Ultimatum Products 可信，我們便選用這家公司。'},
    {id:'tr-047',start:401.67,end:403.57,speaker:'Eduardo',kind:'A',field:'merchandise',en:'They do souvenir flags as well.',zh:'他們也製作紀念旗幟。'},
    {id:'tr-048',start:404.19,end:406.99,speaker:'Malcolm',kind:'provisional',field:'merchandise',en:'Oh, really? That might be quite interesting.',zh:'真的嗎？那可能頗有趣。'},
    {id:'tr-049',start:407.61,end:411.17,speaker:'Eduardo',kind:'A',field:'merchandise',en:'Yeah, we could have the Hong Kong flag with the band’s name on it.',zh:'我們可製作印有樂隊名稱的香港旗幟。'},
    {id:'tr-050',start:411.17,end:426.21,speaker:'Malcolm',kind:'A',field:'merchandise',en:'Excellent idea, Eduardo. The Bubblegum name on a Hong Kong flag will look great. And we can have a look at the suggestions fans made on the MyFace page. Give them what they want.',zh:'Eduardo，這個主意非常好。把 Bubblegum 名稱印在香港旗幟上會很好看。我們亦可查看歌迷在 MyFace 頁面的建議，給他們想要的東西。'},
    {id:'tr-051',start:426.79,end:428.53,speaker:'Eduardo',kind:'noise',en:'OK. I’ll have a look.',zh:'好的，我會查看。'},
    {id:'tr-052',start:429.33,end:438.93,speaker:'Malcolm',kind:'noise',en:'Right, well. I think that’s everything for now. I’ll be in touch soon, Starsky, so keep an eye on your inbox. Bye for now everyone.',zh:'我想暫時已討論完。我很快會再聯絡你，Starsky，請留意收件箱。大家再見。'},
    {id:'tr-053',start:438.93,end:440.73,speaker:'Starsky',kind:'noise',en:'OK. Bye Malcolm.',zh:'好的，再見 Malcolm。'},
    {id:'tr-054',start:441.51,end:442.17,speaker:'Eduardo',kind:'noise',en:'See you later Malcolm.',zh:'稍後見，Malcolm。'}
  ];

  const cueSpeakers = {
    'video-song':'Malcolm','performance-date':'Malcolm','performance-time':'Malcolm','performance-practice':'Malcolm','performance-song':'Malcolm',
    'video-concept':'Eduardo','video-location':'Eduardo','video-quiet':'Eduardo','interview-approved':'Malcolm','interview-love-lives':'Malcolm',
    'interview-hotel':'Malcolm','merchandise-quantity':'Malcolm','merchandise-deadline':'Malcolm','merchandise-shirts':'Malcolm',
    'merchandise-tattoos':'Malcolm','merchandise-flags':'Eduardo','merchandise-flag-design':'Malcolm','merchandise-myface':'Malcolm','end':'Eduardo'
  };
  const rejectedByCue = {
    'performance-date':['19 May belongs to the music-video branch, not the Atlantic Plaza performance.'],
    'performance-time':['10 am is the practice start, not the performance time.'],
    'performance-song':['The earlier song-list version is superseded by Malcolm’s changed decision.'],
    'merchandise-shirts':['baseball caps','hoodies'],
    'merchandise-tattoos':['Malcolm’s initial “Definitely not” refusal','the general newspaper allergy claim as a claim about all tattoos','products from an illegal-copy maker'],
    'merchandise-deadline':['19 May is the music-video date, not the merchandise deadline.']
  };
  const normal = value => String(value).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[^a-z0-9]+/g,' ').trim();

  // playbackStart is the previous endpoint: all intervals are continuous and no
  // answer excerpt is skipped. sourceStart/sourceEnd isolate the answer words.
  const cues = [
    {id:'video-song',sourceStart:35.33,sourceEnd:43.27,field:'video',task:'B',quote:'Around the World with You',note:'Song: “Around the World with You”',title:'先記錄影片歌曲',help:'19 May 的拍攝是《Around the World with You》音樂影片。'},
    {id:'performance-date',sourceStart:71.09,sourceEnd:77.53,field:'performance',quote:'the 18th of May',note:'Monday, 18 May',title:'確認表演日期',help:'18 May 屬 Atlantic Plaza 表演；19 May 才是音樂影片拍攝。'},
    {id:'performance-time',sourceStart:100.59,sourceEnd:103.49,field:'performance',quote:'the performance is at 2:30 pm',note:'Performance: 2:30 pm',title:'記下正式表演時間',help:'2:30 pm 是表演時間，不是練習開始時間。'},
    {id:'performance-practice',sourceStart:104.05,sourceEnd:110.13,field:'performance',quote:'practise from 10 am until lunch time',note:'Practice: 10 am until lunch time at Atlantic Plaza',title:'分清練習時段',help:'由上午 10 時練習至午膳；不要把它寫成 Peak 拍攝時間。'},
    {id:'performance-song',sourceStart:124.51,sourceEnd:135.21,field:'performance',quote:'Look at Me',note:'“Look at Me” — sixth and final song',title:'記下更新後的最後一首歌',help:'Malcolm 說自己已改變主意；《Look at Me》須作第六首兼最後一首歌。'},
    {id:'video-concept',sourceStart:157.97,sourceEnd:163.65,field:'video',task:'B',quote:'famous landmarks around the world',note:'Concept: famous landmarks around the world',title:'找出影片構思',help:'世界地標構思解釋為何 Peak Sky Deck 合適。'},
    {id:'video-location',sourceStart:183.91,sourceEnd:187.99,field:'video',task:'B',quote:'The Peak Sky Deck',note:'Hong Kong location: The Peak Sky Deck',title:'確認香港拍攝地點',help:'香港拍攝地點是 The Peak Sky Deck。'},
    {id:'video-quiet',sourceStart:212.83,sourceEnd:221.37,field:'video',task:'B',quote:'only use a small CD player',note:'Keep quiet: small CD player; band mime to the CD',title:'回應噪音疑慮',help:'不是現場高聲演奏；只用小型 CD 播放器，樂隊配合音樂對口形。'},
    {id:'interview-approved',sourceStart:241.75,sourceEnd:244.71,field:'interviews',quote:'I’ve agreed to it',note:'Local school interview approved',title:'確認學校訪問已獲同意',help:'這是已批准的訪問，但必須遵守其後規則。'},
    {id:'interview-love-lives',sourceStart:263.49,sourceEnd:270.17,field:'interviews',quote:'strictly no questions about the love lives',note:'No questions about love lives / boyfriends / girlfriends',title:'記下禁止提問範圍',help:'戀愛生活、男朋友及女朋友問題一律禁止。'},
    {id:'interview-hotel',sourceStart:272.03,sourceEnd:282.25,field:'interviews',quote:'all interviews must take place in the hotel',note:'All interviews in the hotel — hotel or nothing',title:'記下指定訪問地點',help:'所有訪問必須在酒店，以便控制情況。'},
    {id:'merchandise-quantity',sourceStart:303.63,sourceEnd:312.91,field:'merchandise',task:'A',quote:'at least 20,000 of each item',note:'At least 20,000 of each item',title:'記下每款最低數量',help:'at least 表示每款最低 20,000 件，不是合共 20,000 件。'},
    {id:'merchandise-deadline',sourceStart:312.91,sourceEnd:317.89,field:'merchandise',task:'A',quote:'ready by the beginning of May',note:'Ready by the beginning of May',title:'記下交貨期限',help:'須在五月初準備妥當；不要把 19 May 當成交貨期。'},
    {id:'merchandise-shirts',sourceStart:342.79,sourceEnd:349.07,field:'merchandise',task:'A',quote:'just go for T-shirts',note:'Clothing: T-shirts only (not caps or hoodies)',title:'服裝選擇被收窄',help:'棒球帽和 hoodies 是較早提案；Malcolm 最後決定只訂 T-shirts。'},
    {id:'merchandise-tattoos',sourceStart:395.13,sourceEnd:401.13,field:'merchandise',task:'A',quote:'we can go with them',note:'Temporary tattoos — approved only from trusted Ultimatum Products',title:'紋身貼由否決轉為有條件批准',help:'早期拒絕被較後決定取代；只可向有安全保證的 Ultimatum Products 採購。'},
    {id:'merchandise-flags',sourceStart:401.71,sourceEnd:403.57,field:'merchandise',task:'A',quote:'souvenir flags',note:'Souvenir flags',title:'加入紀念旗幟',help:'Ultimatum Products 亦能製作 souvenir flags。'},
    {id:'merchandise-flag-design',sourceStart:407.63,sourceEnd:418.07,field:'merchandise',task:'A',quote:'Bubblegum name on a Hong Kong flag',note:'Hong Kong flags with the name “Bubblegum”',title:'確認旗幟設計',help:'兩個必要元素：Hong Kong flag + Bubblegum 名稱。'},
    {id:'merchandise-myface',sourceStart:419.39,sourceEnd:426.21,field:'merchandise',task:'A',quote:'suggestions fans made on the MyFace page',note:'Use fans’ MyFace suggestions',title:'回到粉絲建議核對設計',help:'這是一條正式來源路線；具體產品和設計仍須回看 MyFace 投票及留言。'},
    {id:'end',sourceStart:441.51,sourceEnd:442.17,field:null,task:null,quote:'See you later Malcolm',note:null,title:'錄音完結 · 核對四欄筆記',help:'四個原裝筆記欄已按錄音順序完成。可用雙語逐字稿核對取證、更新與淘汰內容。'}
  ].map((cue,index,array) => {
    const playbackStart = index ? array[index-1].sourceEnd : 0;
    const target = transcript.find(entry => normal(entry.en).includes(normal(cue.quote)));
    return Object.freeze({
      ...cue,
      page:3,
      speaker:cueSpeakers[cue.id],
      start:cue.sourceStart,
      endpoint:cue.sourceEnd,
      replayStart:playbackStart,
      playbackStart,
      explanation:cue.help,
      rejectedAlternatives:Object.freeze([...(rejectedByCue[cue.id] || [])]),
      transcriptTarget:target?.id || null,
      confidence:'high'
    });
  });

  window.EDMUND_2015_B2_STAGE3 = Object.freeze({
    version:'2015-b2-stage3-v2',
    audio:'/paper3/2015-b2/2015-part-b-conference.mp3?v=20261123-96k',
    duration:443.115102,
    sourceFullRecording:'2015-part-b-source-96k.mp3',
    sourceCutStartSeconds:413.1125,
    sourceCutDurationSeconds:443.088,
    fields:Object.freeze(fields.map(Object.freeze)),
    transcript:Object.freeze(transcript.map(Object.freeze)),
    cues:Object.freeze(cues),
    provenance:Object.freeze({
      transcript:'Official 2015 DSE conference-call tapescript cross-checked against the supplied clause-by-clause analysis and the actual recording.',
      timing:'Existing cue alignment transferred by waveform-envelope correlation to the site-hosted 44.1 kHz source; endpoint phrases manually audited against the official tapescript.',
      audioSha256:'3546c604c4d838e576047aaedfaa24bda48743081a8b22847dc61418513dd0fa'
    })
  });
})();
