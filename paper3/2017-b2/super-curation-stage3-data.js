(() => {
  'use strict';

  const source = window.EDMUND_DSE_LISTENING_2017_TRANSCRIPT;
  if (!source?.partB?.length) return;

  const PROGRAMME_START = 413.21;
  const PROGRAMME_END = 878.57;
  const sourceRows = source.partB;
  const traditionalChineseByRow = Object.freeze({
    13:'各位聽眾，早上好，歡迎收聽《Business Matters》。我是 Charlie Meadows，',
    14:'今天由我擔任主持，代替正在享受應得休假的 Horace Brown。',
    15:'今天早上的嘉賓是來自 Dragon Peak Properties 的 Norman Kwok。',
    16:'Charlie，早上好。請容我再次感謝你邀請我上節目。',
    17:'能來到這裡實在太好了。我是你節目的忠實聽眾。',
    18:'今天與我們同場的，還有環保團體 Green Treasure 的 Ann Lam。',
    19:'早上好。',
    20:'最近我們聽到不少關於 Jade Islands 發展項目的有趣消息。',
    21:'Norman，也許你可以先為我們介紹一下這個項目。',
    22:'Charlie，Jade Islands 剛剛竣工，成績令人驚嘆。我們只用了四年時間',
    23:'便完成整個項目。你能想像嗎？只用四年便建成。我必須說，我為此非常自豪。',
    24:'只用了四年？真厲害。那裡現在有多少居民？',
    25:'Jade Islands 現有 6,000 名居民；容我補充，他們都是生活得非常愉快的居民，',
    26:'這是最近一項調查所得的結果。不過，Norman，也許他們並非全都那麼愉快。這 6,000 人當中，有些人',
    27:'確實曾投訴若干問題，對吧？我聽說過海灘和垃圾的問題。',
    28:'Ann，你是指海灘上的垃圾嗎？你知道，那並不是我們的責任。',
    29:'真的嗎？為甚麼垃圾不是你們的問題？',
    30:'大家都知道，香港的海灘一向有很多垃圾。',
    31:'但那些是下雨時由海上沖來的垃圾。',
    32:'Ann，你是環境專家。這說法屬實嗎？雨水真的會把大量垃圾沖進',
    33:'海裡嗎？很遺憾，這是真的。下雨時，垃圾會被沖進海裡，之後又會',
    34:'漂到海灘上。可惜，這是世界各地都很常見的問題。',
    35:'也許我們可以談下一個話題。Ann，你還有另一個問題想問 Norman，這次是關於他',
    36:'在 Golden Flower Island 興建新商場的計劃。好的，謝謝 Charlie。呃，Norman，傳媒報道是否屬實，',
    37:'你們計劃在 Golden Flower Adventure Mall 興建一道巨型瀑布？',
    38:'是的，我可以確認，Golden Flower Adventure Mall 將設有一系列',
    39:'供顧客享用的精彩設施和活動，其中包括一道 40 米高的瀑布。',
    40:'你能想像站在一道 40 米高瀑布的底部嗎？',
    41:'我得承認，聽起來的確很壯觀。不過，我想把時間帶回 2012 年，',
    42:'當時你們公司 DPP 正在英國興建一座類似的中心。你可否談談',
    43:'DPP 在英國 Dice 的 Highland Adventure Center 這個類似項目中遇到的問題？',
    44:'我不太清楚。也許我可以喚起你的記憶。英國的 Highland Adventure Center 就是那個',
    45:'你們興建了瀑布的項目，但後來發現瀑布令',
    46:'商場內形成雲霧。雲霧形成後，大家發現它會干擾',
    47:'電力供應，繼而造成停電。',
    48:'那麼，之後發生了甚麼事？',
    49:'等一下，你的意思是，英國那座歷奇中心',
    50:'因為瀑布的水在建築物內化成雲霧，',
    51:'所以導致停電？對，事情正是如此。我想知道，而且我相信普羅大眾',
    52:'也同樣想知道，Golden Flower Island Mall 會否發生同樣的事？',
    53:'Norman？',
    54:'Ann，謝謝你提出這一點。我想向各位聽眾保證，我們已從',
    55:'英國 Highland Adventure Center 發生的事情中汲取教訓，並會把這些',
    56:'經驗應用於 Golden Flower Adventure Mall，確保同類事件不會再次發生。',
    57:'好的，我想回到 Jade Islands。你認為 Jade Islands 是否適合',
    58:'父母養育子女？',
    59:'是的，Charlie，確實非常適合。那裡對兒童來說十分安全，我來解釋原因。',
    60:'Jade Islands 的地面沒有道路或鐵路。',
    61:'所有公路和鐵路連接都設於地下。這表示 Jade Islands 所有街道均',
    62:'供行人使用，完全沒有車輛。',
    63:'我之前不知道所有街道都已行人專用。既然道路上沒有車輛，',
    64:'孩子大概便可以在戶外玩耍。',
    65:'完全正確。街道行人專用，孩子便可安全地四處跑動和玩樂。',
    66:'Ann，你知道嗎，我想說我很尊重你們團體所做的工作，',
    67:'而 Dragon Peak 亦十分尊重大自然。',
    68:'好，既然說到這一點，也許我們可以回到 Golden Flower Island 的發展項目。',
    69:'Ann，我知道你還有一些關注事項想提出。',
    70:'是的。',
    71:'Ann，你要知道，Golden Flower Island 對我們來說是一個特別的地方，',
    72:'我們必須保護它，而且一定會保護它。',
    73:'Ann，我很喜歡花卉，尤其是蘭花；我們會保護島上的蘭花和',
    74:'蝴蝶。',
    75:'好的，Norman，也許你可以告訴聽眾你們已採取了哪些措施。',
    76:'首先，我們聘請了一家環境顧問公司，',
    77:'並會依照他們的建議行事。',
    78:'好的，那麼你可否舉一個顧問所提出的具體建議？',
    79:'他們首先建議把島上 50% 的範圍保留為',
    80:'受保護地區，並作自然公園之用。不過你知道嗎？我對團隊說，',
    81:'我說，50% 並不足夠。我們應盡量讓這座美麗島嶼維持原貌。',
    82:'因此我說，不要 50%，我們承諾把島上 70% 的範圍保留為自然公園。',
    83:'從那時起，我的團隊便以這個方案為準。',
    84:'好的，這聽起來相當令人鼓舞。',
    85:'是的，Charlie，既然作了承諾，就一定要履行。',
    86:'顧問給我們的另一個構思，是設置一道植被牆。',
    87:'一道蔬菜牆？哈哈。',
    88:'不是，我說的是植被牆，即由樹木和其他植物組成的牆。',
    89:'我們會利用這道天然屏障阻隔噪音和光污染。',
    90:'Charlie，你看起來有點困惑。',
    91:'不，嗯，是的。我正嘗試想像這道牆會設在哪裡。',
    92:'好，你可以先想像 Golden Flower Adventure Mall 的位置。',
    93:'無可避免地，商場會產生一定程度的噪音和光污染。',
    94:'植被牆將設於商場與自然公園之間，',
    95:'這樣蝴蝶便不會受到滋擾。',
    96:'沒錯，Ann，謝謝你。就是要讓蝴蝶不受滋擾。',
    97:'Ann，你知道還有甚麼嗎？我們諮詢的專家也建議不要設置車輛和道路。',
    98:'我們同意。島上不會有巴士、汽車或火車，',
    99:'只會有優美的步行徑，讓人們在 Golden Flower Island 上漫步。',
    100:'Norman，這也實在是好消息，令人十分放心。',
    101:'如果不想滋擾蝴蝶，不設車輛和道路確實非常重要。',
    102:'好了，今天的節目到此結束。',
    103:'謝謝各位收聽。',
    104:'也謝謝 Norman 和 Ann 今天來到節目。'
  });
  const speakerByRow = {
    13:'Charlie',14:'Charlie',15:'Charlie',16:'Norman',17:'Norman',18:'Charlie',19:'Ann',20:'Charlie',21:'Charlie',
    22:'Norman',23:'Norman',24:'Charlie',25:'Norman',26:'Norman → Ann',27:'Ann',28:'Norman',29:'Ann',30:'Norman',31:'Norman',
    32:'Charlie',33:'Charlie → Ann',34:'Ann',35:'Charlie',36:'Charlie → Ann',37:'Ann',38:'Norman',39:'Norman',40:'Norman',
    41:'Ann',42:'Ann',43:'Ann',44:'Norman → Ann',45:'Ann',46:'Ann',47:'Ann',48:'Charlie',49:'Charlie',50:'Charlie',
    51:'Charlie → Ann',52:'Ann',53:'Charlie',54:'Norman',55:'Norman',56:'Norman',57:'Charlie',58:'Charlie',59:'Norman',
    60:'Norman',61:'Norman',62:'Norman',63:'Charlie',64:'Charlie',65:'Norman',66:'Norman',67:'Norman',68:'Charlie',
    69:'Charlie',70:'Ann',71:'Norman',72:'Norman',73:'Norman',74:'Norman',75:'Charlie',76:'Norman',77:'Norman',
    78:'Charlie',79:'Norman',80:'Norman',81:'Norman',82:'Norman',83:'Norman',84:'Charlie',85:'Norman',86:'Norman',
    87:'Charlie',88:'Norman',89:'Norman',90:'Norman',91:'Charlie',92:'Norman',93:'Norman',94:'Norman',95:'Ann',
    96:'Norman',97:'Norman',98:'Norman',99:'Norman',100:'Ann',101:'Ann',102:'Charlie',103:'Charlie',104:'Charlie'
  };

  const rejectedRows = new Set([79,80,81,87]);
  const taskForRow = index => index >= 35 && index <= 56 ? 'A' : index >= 71 && index <= 101 ? 'B' : null;
  const roleForRow = index => rejectedRows.has(index) ? 'rejected' : taskForRow(index) ? 'task' : 'listening';
  const reviewNote = (index,row) => {
    if ([79,80,81].includes(index)) return '這裡仍是顧問提出的 50% 方案；必須繼續聽 Norman 的最後決定，不能先把 50% 當答案。';
    if (index === 87) return 'Charlie 把 vegetation 誤聽成 vegetables；下一句立即更正。筆記要保留「植被牆」，不是「蔬菜牆」。';
    if (index === 82 || index === 83) return 'Norman 明確否定 50%，最後承諾保留 70% 作自然公園；這才是可寫進筆記的最終數字。';
    if (index === 98 || index === 99) return '這是已採用安排：島上不設車輛和道路，只留步行徑。不要混入 Jade Islands 的地下道路方案。';
    if (taskForRow(index) === 'A') return '這句屬商場瀑布分支。先按錄音記下原方案與英國先例；詳細設計取捨留待 Stage 4 核對文件。';
    if (taskForRow(index) === 'B') return '這句屬 Golden Flower Island 保育分支。判斷是提議、澄清還是最後承諾，再決定能否寫入 Task B。';
    if (index <= 34) return '這句屬 Jade Islands 的聆聽筆記，不屬 Tasks A、B、C 的直接寫作證據；仍須放入正確筆記欄。';
    if (index >= 57 && index <= 65) return '這句補充 Jade Islands 的兒童安全與交通設計；只放在 Jade Islands facts 欄，不要搬到 Golden Flower Island。';
    return '這句負責節目銜接、提問或結尾。保留語境，但不要把提問本身誤當成已確認答案。';
  };

  const transcriptSegments = sourceRows.slice(13,105).map((row,offset) => {
    const sourceIndex = offset + 13;
    return Object.freeze({
      id:`2017-partb-segment-${String(sourceIndex).padStart(3,'0')}`,
      sourceIndex,
      start:row.start,
      end:row.end,
      speaker:speakerByRow[sourceIndex] || 'Speaker not separated in supplied alignment',
      text:row.text,
      zh:traditionalChineseByRow[sourceIndex],
      task:taskForRow(sourceIndex),
      role:roleForRow(sourceIndex),
      explanationZh:reviewNote(sourceIndex,row)
    });
  });

  const cueSpecs = [
    {
      id:'2017-cue-jade-completed-four-years', sourceStart:458.06, endpoint:472.64, replayStart:454.0,
      field:'3-1', speaker:'Norman', quote:'It’s taken us only four years to finish it.', note:'Completed in four years',
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-023',
      explanationZh:'four years 是 Jade Islands 的完工時間。把它放在 Facts 欄，不要誤放到 Golden Flower Adventure Mall。'
    },
    {
      id:'2017-cue-jade-population-survey', sourceStart:478.38, endpoint:492.36, replayStart:474.0,
      field:'3-1', speaker:'Norman', quote:'There are now 6,000 people on Jade Islands … according to a recent survey.', note:'6,000 residents; recent survey says they are very happy',
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-026',
      explanationZh:'6,000 是居民人數；very happy 是調查結果。兩點同屬 Jade Islands facts。'
    },
    {
      id:'2017-cue-jade-beach-litter', sourceStart:492.36, endpoint:503.82, replayStart:488.0,
      field:'3-2', speaker:'Ann / Norman', quote:'I heard about the beaches and litter.', note:'Problem: litter on the beaches',
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-028',
      explanationZh:'Ann 提出居民投訴，Norman 也確認所指是海灘垃圾；應轉到 Problems 欄。'
    },
    {
      id:'2017-cue-jade-litter-cause', sourceStart:512.65, endpoint:535.54, replayStart:509.0,
      field:'3-2', speaker:'Norman / Ann', quote:'When it rains, the litter washes into the sea and then later it ends up on the beaches.', note:'Cause: rain washes litter into the sea, then onto beaches',
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-034',
      explanationZh:'重點是因果鏈：下雨把垃圾沖進海，之後垃圾到達海灘。common problem around the world 只是背景。'
    },
    {
      id:'2017-cue-mall-waterfall-forty-metres', sourceStart:558.34, endpoint:575.67, replayStart:554.0,
      field:'3-3', speaker:'Norman', quote:'this will include a 40-meter waterfall', note:'Original plan: 40-metre waterfall',
      task:'A', finalDecision:false, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-040',
      explanationZh:'錄音確認的是原方案 40 米瀑布。這不是 Stage 4 的最終設計取捨；暫記 original plan，稍後再用文件核對。'
    },
    {
      id:'2017-cue-mall-uk-clouds-power-failure', sourceStart:604.21, endpoint:619.49, replayStart:600.0,
      field:'3-3', speaker:'Ann', quote:'the waterfall caused clouds to form … interfered with the electricity supply … caused a power failure', note:'UK precedent: waterfall caused indoor clouds, disrupted electricity and caused a power failure',
      task:'A', finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-047',
      explanationZh:'這是完整因果鏈：瀑布造成室內雲霧，雲霧干擾供電，最後停電。不要只記「有問題」而漏掉原因。'
    },
    {
      id:'2017-cue-mall-learned-prevention', sourceStart:647.84, endpoint:663.58, replayStart:644.0,
      field:'3-3', speaker:'Norman', quote:'we learned from what happened … so that it will not happen again', note:'DPP says it learnt from the UK project and will prevent a repeat',
      task:'A', finalDecision:false, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-056',
      explanationZh:'這是公司承諾，但錄音沒有交代具體修改方法。Stage 3 只記承諾；不能自行補作 30 米等後續文件資料。'
    },
    {
      id:'2017-cue-jade-safe-for-children', sourceStart:673.12, endpoint:678.78, replayStart:669.0,
      field:'3-1', speaker:'Norman', quote:'It is a very safe place for children', note:'Very safe place for children',
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-059',
      explanationZh:'這是安全結論；下一個 cue 才提供道路和行人區的理由。'
    },
    {
      id:'2017-cue-jade-underground-pedestrian', sourceStart:679.64, endpoint:709.96, replayStart:676.0,
      field:'3-1', speaker:'Norman / Charlie', quote:'All road and rail links are underground … streets … for pedestrians. No traffic at all.', note:'Road and rail links underground; pedestrian streets with no traffic, so children can play safely',
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-065',
      explanationZh:'地下道路和鐵路屬 Jade Islands；地面街道全為行人區，所以兒童可安全在戶外活動。不要把這方案搬到 Golden Flower Island。'
    },
    {
      id:'2017-cue-island-protect-orchids-butterflies', sourceStart:738.38, endpoint:744.94, replayStart:734.0,
      field:'3-4', speaker:'Norman', quote:'we are going to protect the orchids and the butterflies on the island', note:'Protect the orchids and butterflies',
      task:'B', finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-074',
      explanationZh:'這是 DPP 對島上蘭花和蝴蝶的直接承諾，屬 Task B 保育分支。'
    },
    {
      id:'2017-cue-island-environmental-consultants', sourceStart:751.28, endpoint:757.22, replayStart:747.0,
      field:'3-4', speaker:'Norman', quote:'we employed a firm of environmental consultants … following their recommendations', note:'Employed environmental consultants; will follow their recommendations',
      task:'B', finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-077',
      explanationZh:'先記公司聘用顧問及會跟從建議；下一步才處理 50% 被改成 70% 的更新。'
    },
    {
      id:'2017-cue-island-nature-park-seventy-percent', sourceStart:764.18, endpoint:790.70, replayStart:760.0,
      field:'3-4', speaker:'Norman', quote:'50%, no, let’s commit to keeping 70% of the island as a nature park', note:'Final: keep 70% of the island as a nature park (not 50%)',
      task:'B', finalDecision:true, rejectedAlternatives:['Consultants proposed 50% as a protected area / nature park'], transcriptTarget:'2017-partb-segment-083',
      explanationZh:'顧問先提 50%，Norman 明確說不夠，最後採用 70%。筆記必須保留最後決定並標明 50% 已被取代。'
    },
    {
      id:'2017-cue-island-vegetation-wall', sourceStart:797.00, endpoint:813.40, replayStart:794.0,
      field:'3-4', speaker:'Norman / Charlie', quote:'a wall of vegetation … trees and other plants … keep out noise and light pollution', note:'Wall of vegetation (trees/plants) to block noise and light pollution',
      task:'B', finalDecision:true, rejectedAlternatives:['Charlie misheard “vegetation” as “vegetables”'], transcriptTarget:'2017-partb-segment-089',
      explanationZh:'vegetation 指樹木和其他植物，不是 vegetables。作用是阻隔噪音和光污染。'
    },
    {
      id:'2017-cue-island-wall-position-butterflies', sourceStart:827.03, endpoint:843.61, replayStart:823.0,
      field:'3-4', speaker:'Norman / Ann', quote:'between the shopping mall and the nature park … so that the butterflies are not disturbed', note:'Vegetation wall between mall and nature park so butterflies are not disturbed',
      task:'B', finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-096',
      explanationZh:'除了材料和作用，還要記位置：商場與自然公園之間；目的，是避免騷擾蝴蝶。'
    },
    {
      id:'2017-cue-island-no-vehicles-walking-paths', sourceStart:844.49, endpoint:859.09, replayStart:841.0,
      field:'3-4', speaker:'Norman', quote:'no vehicles and roads … no buses, no cars, no trains, just beautiful paths to walk on', note:'No vehicles or roads; walking paths only (no buses, cars or trains)',
      task:'B', finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-099',
      explanationZh:'Golden Flower Island 的最終安排是不設車輛和道路，只設步行徑；不要誤寫成 Jade Islands 的地下交通。'
    },
    {
      id:'2017-cue-recording-complete', sourceStart:870.63, endpoint:878.57, replayStart:867.0,
      field:null, speaker:'Charlie', quote:'that’s the end of the show for today', note:null,
      task:null, finalDecision:true, rejectedAlternatives:[], transcriptTarget:'2017-partb-segment-104',
      explanationZh:'節目已完結。現在按四個原卷欄目核對筆記；錄音稿可隨時開啟繁體中文對照。'
    }
  ];

  const podcastCues = cueSpecs.map((cue,index) => Object.freeze({
    ...cue,
    number:index + 1,
    playbackStart:index ? cueSpecs[index - 1].endpoint : PROGRAMME_START,
    sourceEnd:cue.endpoint,
    page:3,
    confidence:'high',
    timingMethod:'Existing website transcript alignment against the supplied 2017 Part B MP3; endpoint is the end of the cited aligned segment.'
  }));

  const listeningFields = Object.freeze([
    {id:'3-1',headingId:'notes-heading-2017-jade-facts',textareaId:'notes-2017-jade-facts',title:'Facts about the Jade Islands',task:null,classification:'listening-only'},
    {id:'3-2',headingId:'notes-heading-2017-jade-problems',textareaId:'notes-2017-jade-problems',title:'Problems with the Jade Islands',task:null,classification:'listening-only'},
    {id:'3-3',headingId:'notes-heading-2017-mall',textareaId:'notes-2017-mall',title:'Golden Flower Adventure Mall',task:'A',classification:'Task A'},
    {id:'3-4',headingId:'notes-heading-2017-island',textareaId:'notes-2017-island',title:'Issues concerning Golden Flower Island',task:'B',classification:'Task B'}
  ]);

  window.EDMUND_2017_B2_SUPER_CURATION_PART3 = Object.freeze({
    version:'2017-b2-stage3-v3',
    programmeStart:PROGRAMME_START,
    programmeEnd:PROGRAMME_END,
    programmeDuration:PROGRAMME_END - PROGRAMME_START,
    fullAudioDuration:908.927710,
    audio:'./part-b-recording.mp3',
    audioPersists:true,
    chineseTranscriptAvailable:true,
    listeningFields,
    podcastCues:Object.freeze(podcastCues),
    transcriptSegments:Object.freeze(transcriptSegments),
    steps:Object.freeze([
      {id:'2017-audio-note-sheet-orientation',kind:'orientation',title:'先認清四個聆聽筆記欄',targetField:'3-1'},
      {id:'2017-audio-controls-introduction',kind:'controls',title:'分清正常播放與 Cue Replay',targetField:null},
      ...podcastCues.map(cue => ({id:cue.id,kind:'cue',title:cue.note || '錄音完結',cueId:cue.id,targetField:cue.field})),
      {id:'2017-audio-final-note-verification',kind:'verification',title:'按四個欄目核對完整筆記',targetField:null},
      {id:'2017-audio-stage-complete',kind:'complete',title:'Stage 3 完成 · 停在聆聽階段',targetField:null}
    ])
  });
})();
