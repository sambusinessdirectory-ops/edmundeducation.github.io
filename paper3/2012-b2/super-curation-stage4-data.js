(() => {
  'use strict';

  const sources = Object.freeze({
    '2012-src-p5-nepalese-blog': Object.freeze({id:'2012-src-p5-nepalese-blog',page:5,pdfLeaf:11,title:'Extract from a Nepalese teenager’s blog',documentType:'Personal blog extract',writer:'Unnamed Nepalese teenager',audience:'Public blog readers',date:'Opening undated; posts dated 1, 10 and 19 February 2011',provisionalTasks:['C'],revisedTasks:['A','B','C'],bossNamed:false,section:'#page-5 .commons-blog'}),
    '2012-src-p6-isobel-research': Object.freeze({id:'2012-src-p6-isobel-research',page:6,pdfLeaf:12,title:'A Review of Research into Body Language',documentType:'Research-review extract',writer:'Isobel Tait, citing named studies',audience:'Not stated',date:'Publication date not stated',provisionalTasks:['B'],revisedTasks:['B'],bossNamed:true,section:'#page-6 .commons-research'}),
    '2012-src-p7-living-newsletter': Object.freeze({id:'2012-src-p7-living-newsletter',page:7,pdfLeaf:13,title:'Living in Hong Kong newsletter interview',documentType:'Newsletter interview',writer:'Interviewer, Mina, Georg and Tariq',audience:'Newsletter readers',date:'Not stated',provisionalTasks:['A'],revisedTasks:['A','C'],bossNamed:true,section:'#page-7 .commons-newsletter'}),
    '2012-src-p8-lionel-statistics': Object.freeze({id:'2012-src-p8-lionel-statistics',page:8,pdfLeaf:14,title:'Tracking Hong Kong Newcomers — Appendix 11',documentType:'Statistical appendix with handwritten instruction',writer:'Lionel Chan; selection rule from Manjula',audience:'Research readers and Nicky',date:'Responses after one week; publication date not stated',provisionalTasks:['C'],revisedTasks:['C'],bossNamed:true,section:'#page-8 .commons-stat-news'}),
    '2012-src-p8-kowloon-herald': Object.freeze({id:'2012-src-p8-kowloon-herald',page:8,pdfLeaf:14,title:'Kowloon Herald — Lawyers step up',documentType:'Newspaper article',writer:'Unnamed reporter quoting providers',audience:'Kowloon Herald readers',date:'15 February 2012',provisionalTasks:['C'],revisedTasks:['C'],section:'#page-8 .newspaper-sheet'}),
    '2012-src-p9-cultural-commons': Object.freeze({id:'2012-src-p9-cultural-commons',page:9,pdfLeaf:15,title:'Cultural Commons webpage',documentType:'Organisation service webpage',writer:'Cultural Commons',audience:'Newcomers to Hong Kong',date:'Not stated',provisionalTasks:['C'],revisedTasks:['C'],section:'#page-9 .commons-website'})
  });

  const units = [];
  const normalize = value => String(value).normalize('NFKC').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();
  const add = (id, sourceId, selector, exactPhrase, type, task, title, explanation, help, extras = {}) => {
    const source = sources[sourceId];
    units.push(Object.freeze({
      id, sourceId, page:source.page, readerPage:source.page, pdfLeaf:source.pdfLeaf,
      section:source.section, selector, target:extras.target || 'phrase', exactPhrase,
      normalizedPhrase:normalize(exactPhrase), task:task || null, type,
      title, explanation, help, evidence:extras.evidence || null,
      addToBank:extras.addToBank === true, bankTask:extras.bankTask || (type >= 1 && type <= 3 ? String.fromCharCode(64 + type) : null),
      evidenceId:extras.evidenceId || (extras.addToBank === true ? `2012-evidence-${id.replace(/^2012-data-/, '')}` : null),
      paraphrase:extras.paraphrase === true, sourceStamp:extras.sourceStamp || null,
      classificationRevision:extras.classificationRevision || null,
      analysisRef:extras.analysisRef || null, translationSelector:extras.translationSelector || null,
      secondaryPhrases:Object.freeze([...(extras.secondaryPhrases || [])]), visualDescription:extras.visualDescription || null,
      order:units.length
    }));
  };

  const P5 = '2012-src-p5-nepalese-blog';
  add('2012-data-p5-blog-source-title',P5,'#page-5 .commons-blog > h2','Extract from a Nepalese teenager’s blog',5,null,'先辨認個人網誌來源','這是第一身個案來源。它可提供真實感受和例子，但單一青少年的經歷不可寫成所有來港人士都一樣。','記住：文件分類與句子分類不同；這一頁之後會跨 Task A、B、C。',{analysisRef:'p5-01'});
  add('2012-data-p5-blog-browser-address',P5,'#page-5 .commons-blog > .browser-bar','Bloggette　 ·　 http://www.hkbloggette.com',5,null,'辨認網誌平台與網址','平台列和網址只確認這是公開網誌，不提供三項成品的內容。','介面資料仍需閱讀，但不加入證據庫。',{analysisRef:'editorial-p5-browser'});
  add('2012-data-p5-blog-site-name',P5,'#page-5 .blog-shell > header','hk bloggette.com',5,null,'辨認網站名稱','網站名稱是來源身分，不是可用事實。','不要因為它像標題便把它抄進答案。',{analysisRef:'editorial-p5-site'});
  add('2012-data-p5-blog-archives-label',P5,'#page-5 .blog-shell > aside > strong','archives',6,null,'辨認封存導覽','archives 是網站導覽標籤，只控制閱讀位置。','沒有內容證據，亦不代表事件日期。',{analysisRef:'p5-02'});
  add('2012-data-p5-blog-archive-january',P5,'#page-5 .blog-shell > aside > span:nth-of-type(1)','January 2011',6,null,'排除一月封存連結','這是月份導覽，並非目前四篇貼文的證據。','不要把封存月份當貼文日期。',{analysisRef:'p5-02'});
  add('2012-data-p5-blog-archive-december',P5,'#page-5 .blog-shell > aside > span:nth-of-type(2)','December 2010',6,null,'排除十二月封存連結','這是網站封存導覽，沒有展開內容。','只有標籤，不能推斷任何事件。',{analysisRef:'p5-02'});
  add('2012-data-p5-blog-archive-november',P5,'#page-5 .blog-shell > aside > span:nth-of-type(3)','November 2010',6,null,'排除十一月封存連結','這是網站封存導覽，沒有展開內容。','不加入證據庫。',{analysisRef:'p5-02'});
  add('2012-data-p5-blog-recent-posts-heading',P5,'#page-5 .blog-shell main > h3','recent posts',5,null,'進入近期貼文','這個介面標題指示下面才是實際貼文。','它只控制內容層級。',{analysisRef:'editorial-p5-recent'});
  add('2012-data-p5-blog-school-heading',P5,'#page-5 .blog-post:nth-of-type(1) > h4','School in Hong Kong at last...',4,'C','辨認學校困難主題','標題暗示終於找到學校，與 Task C 的入學困難有語義關係；但標題本身沒有交代問題或援助。','先標相關，不能把「at last」擴寫成未有來源的長期困難。',{analysisRef:'p5-03'});
  add('2012-data-p5-blog-one-month-first-day',P5,'#page-5 .blog-post:nth-of-type(1) p[lang="en"]',"I've been in Hong Kong for a month and tomorrow is my first day at school.",4,'C','保留個案時間背景','這句提供「來港一個月後首日上學」的個案背景，但沒有明說找學校需時一個月。','只可作時間背景，不可把先後關係寫成因果。',{analysisRef:'p5-04'});
  add('2012-data-p5-blog-scared',P5,'#page-5 .blog-post:nth-of-type(1) p[lang="en"]',"I'm a little bit scared.",4,'C','辨認個人感受','害怕是第一身感受，能增加語義理解，但 Task C 要實際困難與可用援助。','不要把情緒單獨當主要困難。',{analysisRef:'p5-05'});
  add('2012-data-p5-blog-mum-not-worry',P5,'#page-5 .blog-post:nth-of-type(1) p[lang="en"]',"But my mum says not to worry.",4,'C','分開安慰與援助','母親的安慰是家庭語境，不是香港社區提供的具體援助。','Task C 的 help 必須是卷內可確認的服務。',{analysisRef:'p5-05'});
  add('2012-data-p5-blog-easy-for-her',P5,'#page-5 .blog-post:nth-of-type(1) p[lang="en"]',"That's easy for her to say!",6,null,'排除情緒化反應','這是帶語氣的私人反應，沒有可核實的困難或方案。','理解語氣即可，不加入答案。',{analysisRef:'p5-05'});
  add('2012-data-p5-blog-week1-heading',P5,'#page-5 .blog-post:nth-of-type(2) > h4','Week 1: Nobody listens!!',5,'A','切換到溝通障礙','標題把閱讀路線轉到 Task A；誇張標點顯示青少年受挫的語氣。','真正證據在下面逐句，不可只引用標題。',{analysisRef:'p5-06'});
  add('2012-data-p5-blog-week1-date',P5,'#page-5 .blog-post:nth-of-type(2) > small','Posted on February 1, 2011 @ 6:01 PM',5,'A','固定 Week 1 時間','日期把事件放進貼文先後次序，避免和 Week 2、3 的不同主題混合。','日期控制來源次序，不是 Task A 內容點。',{analysisRef:'p5-06'});
  add('2012-data-p5-blog-secretary-question',P5,'#page-5 .blog-post:nth-of-type(2) p[lang="en"]',"Today the school secretary asked me if I'd had any problems since arriving in Hong Kong.",4,'A','建立溝通情境','秘書主動詢問問題，建立對話場景；障礙尚未發生。','用作理解下一句，不必寫入問卷引言。',{analysisRef:'p5-07'});
  add('2012-data-p5-blog-interrupted-assumption',P5,'#page-5 .blog-post:nth-of-type(2) p[lang="en"]','I started answering her question but she just interrupted me with what she thought I was going to say.',1,'A','找出打斷及預判障礙','對方打斷並預先猜答案，是可用的溝通障礙；它不是身體語言，符合 Task A 限制。','轉述成 people interrupt or assume what others will say。',{addToBank:true,evidence:'The listener interrupts and assumes what the speaker will say.',paraphrase:true,analysisRef:'p5-08',classificationRevision:{sourceId:P5,from:['C'],to:['A','C'],reason:'Week 1 supplies direct Task A communication-barrier evidence.'}});
  add('2012-data-p5-blog-felt-unimportant',P5,'#page-5 .blog-post:nth-of-type(2) p[lang="en"]',"I felt like what I had to say wasn't important.",1,'A','連接障礙與感受','這句直接交代被打斷的效果：說話者覺得自己的意見不重要，正符合 Task A 的 effect/feeling 要求。','把障礙和感受放在同一內容點。',{addToBank:true,evidence:'Being interrupted made the speaker feel that their words were unimportant.',paraphrase:true,analysisRef:'p5-09'});
  add('2012-data-p5-blog-this-is-how-i-felt',P5,'#page-5 .blog-post:nth-of-type(2) p[lang="en"]','This is how I felt:',4,'A','辨認圖像引介','這句只把讀者帶到插圖；實際可用效果已在上一句完整說出。','不要重複加入同一感受。',{analysisRef:'p5-10'});
  add('2012-data-p5-blog-barrier-illustration',P5,'#page-5 .blog-cartoon','Original blog illustration of a person speaking behind a barrier',4,'A','閱讀感受插圖','插圖把受阻感覺視覺化，但沒有新增可核實的文字事實。','可用來理解 barrier 的比喻，不加入證據庫。',{target:'element',visualDescription:'Original blog illustration of a person speaking behind a barrier',analysisRef:'p5-10'});
  add('2012-data-p5-blog-week2-heading',P5,'#page-5 .blog-post:nth-of-type(3) > h4',"Week 2: My Body's Language!?!",5,'B','切換到身體語言','標題把本篇轉到 Task B，問號和感嘆號表現作者驚訝。','標題是路線提示，建議要從後文取得。',{analysisRef:'p5-11'});
  add('2012-data-p5-blog-week2-date',P5,'#page-5 .blog-post:nth-of-type(3) > small','Posted on February 10, 2011 @ 6:13 PM',5,'B','固定 Week 2 時間','日期把身體語言貼文放在 Week 1 之後、Week 3 之前。','只用作順序與來源定位。',{analysisRef:'editorial-p5-week2-date'});
  add('2012-data-p5-blog-good-news',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]',"There's some good news this week!!",4,null,'辨認過渡語','這是私人網誌的正面過渡，未說明任何身體語言問題或建議。','不加入證據庫。',{analysisRef:'editorial-p5-good-news'});
  add('2012-data-p5-blog-ka-man-carmen',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','I sat next to a girl called Ka Man in class, but she told me to call her Carmen.',4,null,'辨認人物背景','姓名與稱呼建立故事人物，但與三項成品的可用要求無直接關係。','不要把人物細節誤當 evidence。',{analysisRef:'p5-12'});
  add('2012-data-p5-blog-nepal-difference',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','She seemed a bit shy but she asked me about Nepal and how it is different from Hong Kong.',4,null,'辨認文化交流背景','這句只交代同學對尼泊爾感興趣，沒有 Task B 建議。','與後來的簡報情境有關，但不加入答案。',{analysisRef:'p5-12'});
  add('2012-data-p5-blog-presentation-assigned',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','Then, my teacher asked me to do a presentation about Nepal to my class next week.',4,'B','建立簡報情境','Task B 的站姿建議是在簡報情境中出現；這句本身不是問題或建議。','保留語境，避免把站姿結論套到所有場合。',{analysisRef:'p5-13'});
  add('2012-data-p5-blog-photos-music',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]',"I'm going to show some photos and play some music too!",6,null,'排除簡報素材','照片和音樂是尼泊爾簡報內容，與身體語言 advice page 無關。','不要被生動細節分散。',{analysisRef:'p5-13'});
  add('2012-data-p5-blog-practice-standing-tips',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','I did a practice run and she gave me some tips about body language like paying attention to how I stand.',2,'B','建立站姿建議路線','綵排後得到站姿提示，證明 standing 是 Task B 要分析的身體語言面向。','這句只建立面向；具體問題與做法在下兩句。',{addToBank:true,evidence:'Standing position matters during a presentation.',paraphrase:true,analysisRef:'p5-14',classificationRevision:{sourceId:P5,from:['A','C'],to:['A','B','C'],reason:'Week 2 supplies direct Task B body-language evidence.'}});
  add('2012-data-p5-blog-hands-on-hips',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','She said that if I put my hands on my hips when I present I look over-confident - a bit arrogant.',2,'B','找出叉腰的問題','雙手叉腰在這個簡報情境中可能顯得自信過度、甚至傲慢，正是 Task B 的 problem。','避免寫成「一定傲慢」；應保留 look / may appear 的觀感性質。',{addToBank:true,evidence:'Hands on hips can make a presenter look over-confident or arrogant.',paraphrase:true,analysisRef:'p5-15'});
  add('2012-data-p5-blog-relax-arms',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','She told me to relax my arms and let them hang by my side...',2,'B','找出站姿建議','放鬆手臂並垂在身旁，是對叉腰問題的直接替代做法。','把 problem 和 advice 配成一組。',{addToBank:true,evidence:'Relax the arms and let them hang by the sides.',paraphrase:true,analysisRef:'p5-16'});
  add('2012-data-p5-blog-need-practise',P5,'#page-5 .blog-post:nth-of-type(3) p[lang="en"]','I think I need to practise ;-).',4,null,'排除私人反應','作者打算練習只是私人收尾和表情符號語氣，沒有新增身體語言原則。','不加入證據庫。',{analysisRef:'p5-17'});
  add('2012-data-p5-blog-week3-heading',P5,'#page-5 .blog-post:nth-of-type(4) > h4','Week 3: New Friends',5,'C','切換到交友與社區支援','標題把閱讀路線轉到 Task C 的 children making friends。','仍要找具體困難或可用支援。',{analysisRef:'p5-18'});
  add('2012-data-p5-blog-week3-date',P5,'#page-5 .blog-post:nth-of-type(4) > small','Posted on February 19, 2011 @ 11:43 AM',5,'C','固定 Week 3 時間','這是四篇貼文中最後一個有明確日期的更新。','日期只控制先後，不進證據庫。',{analysisRef:'editorial-p5-week3-date'});
  add('2012-data-p5-blog-success',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]','Success!',4,null,'辨認情緒過渡','單字感嘆句表現興奮，沒有可用內容。','不把語氣詞當證據。',{analysisRef:'p5-19'});
  add('2012-data-p5-blog-did-presentation',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]','I did my presentation!',4,null,'確認簡報已完成','這是 Week 2 情境的結果，但 Task B 要 problems and advice，不需要簡報成功本身。','只作背景。',{analysisRef:'p5-19'});
  add('2012-data-p5-blog-questions-music-movies',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]',"My classmates asked loads of questions and some classmates are going to lend me some Cantonese music and I'm going to lend them some Nepalese movies!",4,'C','辨認社交背景','同學提問及交換音樂電影顯示互動增加，但不是社區提供的正式援助。','可理解人物融入過程，不列作主要 help。',{analysisRef:'p5-19,p5-20'});
  add('2012-data-p5-blog-youth-club',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]','The school social worker had a chat with me today after school and she told me about a local youth club run by Cultural Commons for all the kids in Sham Shui Po, including kids from different countries, like me.',3,'C','找出青年會支援','社工把作者轉介到 Cultural Commons 的本地青年會；服務對象包括深水埗不同國籍兒童，直接支援交友困難。','可轉述為 community youth club helps newcomer children meet local and international peers。',{addToBank:true,evidence:'A Cultural Commons youth club serves children in Sham Shui Po, including children from different countries.',paraphrase:true,analysisRef:'p5-21,p5-22'});
  add('2012-data-p5-blog-friday-parent-permission',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]','She said I can go next week after school on Friday - but I need to ask my mum and dad first.',6,null,'排除活動物流','下星期五及父母同意是個人參加安排，不是 Task C 要解釋的服務內容。','不要把時段和許可寫進 200 字短文。',{analysisRef:'p5-23'});
  add('2012-data-p5-blog-make-friends',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]',"I'm so excited, I'll be able to make some more friends.",3,'C','連接服務與成效','作者明確說青年會讓她有機會交更多朋友，說明服務如何回應交友困難。','和 youth-club 來源合併轉述，不要當成另一項服務。',{addToBank:true,evidence:'The youth club gives newcomer children a chance to make more friends.',paraphrase:true,analysisRef:'p5-24'});
  add('2012-data-p5-blog-carmen-permission',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]',"I told Carmen and she's going to ask her mum too!",4,null,'排除朋友的參加安排','Carmen 也問母親只延續個人故事，沒有新增服務或困難。','不加入證據庫。',{analysisRef:'p5-25'});
  add('2012-data-p5-blog-hope-go',P5,'#page-5 .blog-post:nth-of-type(4) p[lang="en"]','I hope we can go!',4,null,'辨認希望語氣','這是尚未確定能否參加的希望，不可寫成已參與活動的結果。','區分希望與已發生事實。',{analysisRef:'p5-25'});
  add('2012-data-p5-blog-copyright-footer',P5,'#page-5 .blog-shell main > small:last-child','Copyright © · All rights reserved · Web design by Damosuzuki',6,null,'排除版權頁腳','版權與網頁設計署名只屬行政資料。','它標示來源邊界，但不進任何任務。',{analysisRef:'p5-26'});

  const P6 = '2012-src-p6-isobel-research';
  add('2012-data-p6-research-source-title',P6,'#page-6 .commons-research > h2','Extract from Isobel Tait’s article ‘A Review of Research into Body Language’',5,'B','辨認研究節錄來源','標題確認這是 Task B 指定的 starting point；它是研究綜述，不是作者自己的身體語言示範。','每個研究結論仍要保留歸屬和限制。',{analysisRef:'p6-01'});
  add('2012-data-p6-research-figure1-folded-arms',P6,'#page-6 .folded-figure','Figure 1: Folded arms (Amocatchi, 2008)',5,'B','辨認 Figure 1 圖像','圖像把 folded arms 定為稍後調查的視覺刺激；圖本身不證明任何固定意思。','必須連同 Figure 2 的不同解讀閱讀。',{target:'element',visualDescription:'Original drawing of a person with folded arms and its caption',analysisRef:'p6-07'});
  add('2012-data-p6-research-positive-negative-effects',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(1) p[lang="en"]','There is sufficient evidence at this stage to safely conclude that certain aspects of body language can have both positive and negative effects on the perceptions of others in a variety of contexts and cultures (Lo, 1999; Lo and Francis, 2001).',2,'B','找出身體語言整體原則','研究指出某些身體語言會正面或負面影響他人觀感，而且效果跨不同情境和文化；這支援 Task B 的問題解釋。','保留 certain aspects 和 perceptions，不可寫成所有動作都有同一意思。',{addToBank:true,evidence:'Certain body-language behaviours can positively or negatively affect how others perceive a person across contexts and cultures.',paraphrase:true,analysisRef:'p6-02,p6-03'});
  add('2012-data-p6-research-most-important-claim',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(1) p[lang="en"]','It has even been argued that body language is the most important aspect of human communication (Duncan, 2004).',4,'B','區分歸屬主張與確定事實','has been argued 顯示這是 Duncan 的強烈主張，不是本文已證實的普遍定律。','可理解重要性，但不要斷言 body language 一定最重要。',{analysisRef:'p6-04'});
  add('2012-data-p6-research-standing-perception',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(2) p[lang="en"]',"De Frietas (2006), for example, found that how people stand has a significant effect on listeners' perceptions of the speaker when giving presentations.",2,'B','找出站姿對觀感的影響','研究直接連接站姿、簡報情境和聽眾對講者的觀感，補強網誌個案。','用研究語氣轉述，不必照抄作者與年份。',{addToBank:true,evidence:'How a presenter stands can significantly affect listeners’ perceptions.',paraphrase:true,analysisRef:'p6-05'});
  add('2012-data-p6-research-standing-interview-failure',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(2) p[lang="en"]','She found that in a job interview situation, candidates actually failed the interview based on the way that they stood when asked to give a presentation.',2,'B','找出不良站姿的嚴重後果','面試者曾因簡報站姿而失敗，說明站姿問題可能影響實際評價。','這是研究情境的例子，不可說所有面試失敗都由站姿造成。',{addToBank:true,evidence:'Poor standing posture during a presentation can damage an interview outcome.',paraphrase:true,analysisRef:'p6-06'});
  add('2012-data-p6-research-survey-thousand-drawing',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(3) p[lang="en"]','Amocatchi (2008) conducted a survey, in which she showed over 1,000 different people a drawing of someone folding their arms.',4,'B','評估調查規模與方法','超過一千人觀看同一幅雙臂交叉圖，為 Figure 2 提供樣本背景；它不等於真實情境中的全部反應。','可用作證據可靠度背景，不必寫入 advice page。',{analysisRef:'p6-08'});
  add('2012-data-p6-research-asked-message',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(3) p[lang="en"]','She asked them what kind of message they thought was being transmitted.',5,'B','辨認百分比代表觀感','受訪者回答的是他們認為傳達的訊息，因此 Figure 2 是 perception，不是動作的唯一客觀意思。','讀百分比時要保留「被理解為」的語義。',{analysisRef:'p6-09'});
  add('2012-data-p6-research-route-figure2',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(3) p[lang="en"]','The results can be seen in Figure 2 below.',5,'B','跟隨 Figure 2 路線','這句要求下一步閱讀圖表；它本身沒有結果數字。','不要略過視覺資料，也不要把路線句加入證據庫。',{analysisRef:'p6-10'});
  add('2012-data-p6-research-neutral-position-advice',P6,'#page-6 .research-sheet > .bilingual:nth-of-type(3) p[lang="en"]','Amocatchi concludes that the best advice for listeners is to avoid confusion by reverting to a neutral position, i.e. with their hands loosely clasped in front of them.',2,'B','找出避免誤解的建議','由於雙臂交叉有分歧解讀，Amocatchi 建議採用中立姿勢：雙手在身前輕扣。原因與做法都在同一句。','把 avoid confusion 和具體手勢一起轉述。',{addToBank:true,evidence:'To avoid confusion, use a neutral position with the hands loosely clasped in front.',paraphrase:true,analysisRef:'p6-15,p6-16'});
  add('2012-data-p6-research-figure2-caption',P6,'#page-6 .folded-chart > figcaption','Figure 2: Folded arms results of survey (Amocatchi, 2008)',5,'B','辨認 Figure 2 資料','caption 確認下列百分比是 folded arms survey 的結果。','只用來定位資料，不當答案句。',{analysisRef:'p6-10'});
  add('2012-data-p6-research-listening-agreeing-43',P6,'#page-6 .folded-chart .bars > div:nth-child(1)','Listening & agreeing',2,'B','讀取 43% 正面解讀','43% 把雙臂交叉理解為聆聽及同意，證明這個姿勢並非必然負面。','和 40% 反面解讀一起使用，才可說容易造成混亂。',{target:'element',secondaryPhrases:['43%'],addToBank:true,evidence:'43% interpreted folded arms as listening and agreeing.',paraphrase:true,analysisRef:'p6-11'});
  add('2012-data-p6-research-rejecting-disagreeing-40',P6,'#page-6 .folded-chart .bars > div:nth-child(2)','Rejecting & disagreeing',2,'B','讀取 40% 負面解讀','40% 把同一姿勢理解為拒絕及不同意，和 43% 正面解讀幾乎並列。','用來解釋 folded arms 可能傳出矛盾訊息。',{target:'element',secondaryPhrases:['40%'],addToBank:true,evidence:'40% interpreted folded arms as rejecting and disagreeing.',paraphrase:true,analysisRef:'p6-12'});
  add('2012-data-p6-research-not-sure-17',P6,'#page-6 .folded-chart .bars > div:nth-child(3)','Not sure',2,'B','讀取 17% 不確定','17% 不確定該姿勢的意思，進一步顯示它容易被誤解。','可和其餘兩組合併，不必把三個百分比寫成三段。',{target:'element',secondaryPhrases:['17%'],addToBank:true,evidence:'17% were unsure what folded arms meant.',paraphrase:true,analysisRef:'p6-13'});
  add('2012-data-p6-research-chart-layout',P6,'#page-6 .folded-chart .bars','Listening & agreeing 43%; Rejecting & disagreeing 40%; Not sure 17%',5,'B','整體比較 Figure 2','圖表的三個區段合計 100%，而正反解讀非常接近；視覺比較是「避免混亂」建議的關鍵。','這一步解讀整體關係，不建立第四個重複 bank fact。',{target:'element',visualDescription:'Three Figure 2 result bars: 43%, 40%, and 17%',analysisRef:'p6-14'});

  const P7 = '2012-src-p7-living-newsletter';
  const turn = n => `#page-7 .commons-turn:nth-child(${n}) p[lang="en"]`;
  add('2012-data-p7-newsletter-source-title',P7,'#page-7 .commons-newsletter > h2','Article from Living in Hong Kong newsletter',5,'A','辨認指定 newsletter 來源','這是 Boss Letter 指定的 Task A starting point；訪問後段亦可能支援 Task C。','不要因文件暫標 A 而忽略逐句跨任務證據。',{analysisRef:'p7-01'});
  add('2012-data-p7-newsletter-imagine-country',P7,turn(1),'Imagine waking up in a brand new country.',4,null,'辨認吸引讀者的開場','祈使句邀請讀者代入 newcomer 經驗，主要是 newsletter 語氣與目的。','它沒有提供可核實的障礙。',{analysisRef:'p7-02'});
  add('2012-data-p7-newsletter-wondered-feel',P7,turn(1),'Have you ever wondered what that might feel like?',4,null,'辨認修辭問句','問句延續代入感，建立同理心，但沒有具體 feeling 答案。','不可把問題本身當 Task A 的 effect。',{analysisRef:'p7-02'});
  add('2012-data-p7-newsletter-three-arrivals',P7,turn(1),'This month, three recent arrivals in Hong Kong - Mina, Georg and Tariq - talked about their new lives in Hong Kong.',5,null,'界定訪問證據範圍','資料來自三名最近來港人士，是個案訪問，不是代表全港人口的統計。','後文可作例子，但不要過度普遍化。',{analysisRef:'p7-03'});
  add('2012-data-p7-newsletter-welcome',P7,turn(2),'First of all, welcome to Hong Kong.',6,null,'排除訪問禮貌語','welcome 是訪問開場禮貌語，不提供障礙或援助。','不加入證據庫。',{analysisRef:'editorial-p7-welcome'});
  add('2012-data-p7-newsletter-how-long-doing',P7,turn(2),'How long have you been here and what are you doing here?',5,null,'辨認背景問題','問題要求受訪者交代來港時間和身分，為後面的回答定背景。','問句本身不是答案內容。',{analysisRef:'editorial-p7-background-question'});
  add('2012-data-p7-newsletter-students-three-months',P7,turn(3),"Well, Georg and I are students at Kowloon University and we've been here for three months.",4,null,'記錄受訪者背景','學生身分及三個月時間只界定 Mina、Georg 的個案。','不寫入三項成品。',{analysisRef:'p7-04'});
  add('2012-data-p7-newsletter-oman-family-business',P7,turn(4),"I'm originally from Oman and I've come to live with my grandparents and help in the family business.",4,null,'記錄 Tariq 背景','來源地、同住家人與家族生意只建立 Tariq 的個人情境。','沒有可直接配對的 Task C majority problem。',{analysisRef:'p7-05'});
  add('2012-data-p7-newsletter-two-months',P7,turn(4),"I've been here for two months.",4,null,'記錄逗留時間','兩個月只限定 Tariq 的經驗時間。','不可把他的例子當長期研究結論。',{analysisRef:'p7-05'});
  add('2012-data-p7-newsletter-enjoying-question',P7,turn(5),'Are you enjoying life in Hong Kong?',5,null,'跟隨訪問主題','問題引出整體感受，尚未提供障礙或支援。','只作訪問結構。',{analysisRef:'editorial-p7-enjoying'});
  add('2012-data-p7-newsletter-great-different-sweden',P7,turn(6),"Yes, we all think it's a great place - for me, it's very different from Sweden which is where I come from.",4,null,'區分整體好感與任務證據','Georg 喜歡香港並覺得和瑞典不同，是個人背景；different 並未說明困難。','不要由差異自行推斷障礙。',{analysisRef:'p7-06'});
  add('2012-data-p7-newsletter-communication-topic',P7,turn(7),'We wanted to ask you today about communication in Hong Kong.',5,'A','切換到 Task A 主題','訪問由生活背景轉到香港溝通，提示下一問開始找 barriers。','這是主題路線，不加入 bank。',{analysisRef:'p7-07'});
  add('2012-data-p7-newsletter-barriers-question',P7,turn(7),'Have you come across any barriers?',5,'A','鎖定障礙問題','問句明確要求受訪者提供障礙，後續回答才是可用 evidence。','不要把問句改寫成已有障礙。',{analysisRef:'p7-07'});
  add('2012-data-p7-newsletter-fast-pace-hurry',P7,turn(8),'The pace of life here is so fast, everyone seems to be in a hurry and they don\'t seem to have the time to talk to you.',1,'A','找出香港生活方式障礙','快節奏和人人趕時間令別人沒有時間交談，直接符合 Task A 的 Hong Kong way of life 要求。','把原因和溝通影響連起來。',{addToBank:true,evidence:'Hong Kong’s fast pace leaves people in a hurry and with little time to talk.',paraphrase:true,analysisRef:'p7-08,p7-09'});
  add('2012-data-p7-newsletter-time-barrier',P7,turn(8),'So I guess time is a barrier.',1,'A','確認時間是障礙','受訪者把前句總結成 time barrier；I guess 顯示這是個人判斷。','用前句的具體機制解釋，避免只寫抽象標籤。',{addToBank:true,evidence:'Lack of time acts as a communication barrier.',paraphrase:true,analysisRef:'p7-09'});
  add('2012-data-p7-newsletter-shop-assistant-no-time',P7,turn(9),'I know just what you mean, like when I was in a shop last week, I was trying to ask about the price of something and the shop assistant wouldn\'t take the time to answer my questions.',1,'A','用商店個案說明時間障礙','店員不花時間回答問題，是 fast pace 造成溝通失敗的具體例子。','可轉述例子，但不必保留 last week 或商品價格。',{addToBank:true,evidence:'A shop assistant would not take time to answer a customer’s questions.',paraphrase:true,analysisRef:'p7-10'});
  add('2012-data-p7-newsletter-frustrating',P7,turn(9),'It was really frustrating.',1,'A','連接時間障礙與感受','frustrating 直接回答 Task A 要求的 how people feel as a result。','和 shop-assistant 例子配對。',{addToBank:true,evidence:'The lack of response made the customer feel frustrated.',paraphrase:true,analysisRef:'p7-11'});
  add('2012-data-p7-newsletter-business-loses-custom',P7,turn(10),'Frustrating for you, but ultimately businesses suffer because you end up going to another shop and the first shop loses custom.',1,'A','連接障礙與商業後果','時間不足不只令顧客受挫，也可能令商戶流失生意，是另一個明確 effect。','可寫作 effect，但要說 may/can，避免把單一例子當必然。',{addToBank:true,evidence:'Poor communication can cause a business to lose customers.',paraphrase:true,analysisRef:'p7-12'});
  add('2012-data-p7-newsletter-exactly',P7,turn(11),'Exactly.',4,null,'辨認同意回應','單字只表示 Mina 同意上一句，沒有新增事實。','不建立重複 bank entry。',{analysisRef:'editorial-p7-exactly'});
  add('2012-data-p7-newsletter-noise-barrier',P7,turn(12),'Noise as well can be a real barrier.',1,'A','找出噪音障礙','受訪者明確把 noise 定為另一項 barrier，且不屬 body language。','下一兩句會提供場景及效果。',{addToBank:true,evidence:'Noise can be a real communication barrier.',paraphrase:true,analysisRef:'p7-13'});
  add('2012-data-p7-newsletter-busy-road-call',P7,turn(12),"I have had several instances when I've received a phone call when I was on a big busy road, like Nathan Road or somewhere, and I simply couldn't understand what was being said.",1,'A','說明噪音場景與直接效果','繁忙道路的背景噪音令電話內容無法理解；Nathan Road 是香港生活場景的例子。','可轉述場景和 effect，不必照抄地名。',{addToBank:true,evidence:'On a busy road, traffic noise can make a phone call impossible to understand.',paraphrase:true,analysisRef:'p7-14,p7-15'});
  add('2012-data-p7-newsletter-interview-call-missed',P7,turn(12),"On one occasion it was an important phone call about a job interview I'd attended and I just couldn't catch what was being said.",1,'A','說明噪音的高風險後果','重要面試來電仍聽不清楚，顯示噪音可令關鍵資訊流失。','這是具體個案；不要聲稱工作機會已經失去。',{addToBank:true,evidence:'Noise can cause someone to miss important information in a job-interview call.',paraphrase:true,analysisRef:'p7-16'});
  add('2012-data-p7-newsletter-living-difficulty-question',P7,turn(13),"Is there anything that you've found difficult about living in Hong Kong?",5,'C','切換到 Task C 困難','訪問由 communication barriers 轉到 practical difficulties，提示文件開始跨到 Task C。','問句只定方向；回答才可取證。',{analysisRef:'editorial-p7-task-c-route'});
  add('2012-data-p7-newsletter-could-not-find-doctor',P7,turn(14),"At first I couldn't find a doctor but then someone told me about some free clinics near where I live in Mongkok.",3,'C','配對醫療困難與線索','句子同時呈現起初找不到醫生，以及有人告知免費診所；這是 problem–help 配對。','稍後要用統計 majority rule 確認是否選入。',{addToBank:true,evidence:'A newcomer initially could not find a doctor but was directed to free clinics in Mong Kok.',paraphrase:true,analysisRef:'p7-17'});
  add('2012-data-p7-newsletter-four-free-clinics',P7,turn(14),'There are four of them offering free clinics once a week.',3,'C','確認免費診所援助','四間診所每週一次提供免費診症，為 medical-care difficulty 提供具體支援。','保留 once a week；不要自行增加開放日或服務範圍。',{addToBank:true,evidence:'Four clinics offer free care once a week.',paraphrase:true,analysisRef:'p7-18',classificationRevision:{sourceId:P7,from:['A'],to:['A','C'],reason:'The interview supplies direct Task C practical-difficulty and help evidence.'}});
  add('2012-data-p7-newsletter-home-food-website',P7,turn(15),'Not really - sometimes I miss the food from home, but then I found a website which gave me information about shops which sell food from Sweden and a list of restaurants I can go to.',4,'C','暫記家鄉食物個案','網站幫 Georg 找瑞典食品，但統計稍後顯示大多數人並不把家鄉食物視為問題。','在 majority rule 後排除，不加入 bank。',{analysisRef:'p7-19'});
  add('2012-data-p7-newsletter-home-food-great',P7,turn(15),"It's great.",4,null,'排除個人評價','great 只是 Georg 對網站的正面評價，沒有新增服務細節。','不加入證據庫。',{analysisRef:'editorial-p7-great'});
  add('2012-data-p7-newsletter-local-food-not-problem',P7,turn(16),"I love the local food, so it's not a problem for me.",4,'C','辨認不屬困難的資料','Mina 明確說本地食物對她不是問題；這提醒學生不要把所有 newcomer 話題都列成 difficulty。','用作排除判斷，不寫入成品。',{analysisRef:'p7-20'});
  add('2012-data-p7-newsletter-closing-thanks',P7,turn(17),'Well, thanks for talking to us and we hope you continue to enjoy living in Hong Kong.',6,null,'排除訪問結語','這是禮貌道謝和祝願，只標示訪問結束。','不加入任何任務。',{analysisRef:'p7-21'});

  const P8S = '2012-src-p8-lionel-statistics';
  add('2012-data-p8-statistics-source-title',P8S,'#page-8 .commons-stat-news > h2:first-of-type','Appendix of statistics from Lionel Chan’s research article Tracking Hong Kong Newcomers',5,'C','辨認統計附錄來源','這是 Boss Letter 指定的 Lionel Chan statistics；附錄與同頁新聞是兩份文件。','先讀 Manjula 的選材規則，再判斷每行百分比。',{analysisRef:'p8-01'});
  add('2012-data-p8-statistics-majority-rule',P8S,'#page-8 .sticky-note p[lang="en"]',"Nicky, for the newsletter article, we don't have much space so limit yourself to the areas where the majority of people have said it's a problem. Manjula",5,'C','套用大多數問題選材規則','篇幅有限，只選「大多數人認為有問題」的範疇。由於表述是 Easy to...，disagree 過半表示多數人覺得不容易。','這是控制後續所有 Task C 取捨的決定線索。',{analysisRef:'p8-01,p8-02'});
  add('2012-data-p8-statistics-after-one-week',P8S,'#page-8 table thead th:nth-child(1)','Appendix 11: Newcomer responses after 1 week in Hong Kong',5,'C','確認統計時間範圍','數據記錄 newcomers 來港一星期後的回應；不能寫成長期結果。','保留 timeframe 限制。',{analysisRef:'p8-03'});
  add('2012-data-p8-statistics-agree-column',P8S,'#page-8 table thead th:nth-child(2)','% agree',5,'C','讀懂 agree 欄','agree 表示受訪者同意正面敘述，例如同意「容易找到」；它不是問題百分比。','讀每行時必須連同正反陳述。',{analysisRef:'p8-04'});
  add('2012-data-p8-statistics-disagree-column',P8S,'#page-8 table thead th:nth-child(3)','% disagree',5,'C','讀懂 disagree 欄','對 Easy to... 的敘述表示不同意，才反映認為該範疇困難的人。','不要把 agree/disagree 方向顛倒。',{analysisRef:'p8-04'});
  const statRow = n => `#page-8 table tbody tr:nth-child(${n})`;
  add('2012-data-p8-statistics-housing-12-88',P8S,statRow(1),'Easy to find somewhere to live',3,'C','選入住屋困難','只有 12% 同意容易找住處，88% 不同意，符合 majority problem 規則。','記錄為 Task C practical difficulty，稍後配對免佣服務。',{target:'element',secondaryPhrases:['12','88'],addToBank:true,evidence:'88% disagreed that it was easy to find somewhere to live after one week.',paraphrase:true,analysisRef:'p8-05'});
  add('2012-data-p8-statistics-local-food-75-25',P8S,statRow(2),'Local food is very good',4,'C','排除本地食物項','75% 同意本地食物很好，只有 25% 不同意；這不是多數問題。','即使訪問談到食物，也不選入有限篇幅。',{target:'element',secondaryPhrases:['75','25'],analysisRef:'p8-06'});
  add('2012-data-p8-statistics-sightseeing-95-5',P8S,statRow(3),'Enjoying sightseeing',4,'C','排除觀光項','95% 正在享受觀光，並非 majority difficulty。','所以觀光指南不應成為 Task C 重點。',{target:'element',secondaryPhrases:['95','5'],analysisRef:'p8-07'});
  add('2012-data-p8-statistics-school-17-83',P8S,statRow(4),'Easy to find a school for children',3,'C','選入子女入學困難','17% 同意容易找學校，83% 不同意，顯示多數人遇到困難。','稍後尋找能直接協助教育局表格的服務。',{target:'element',secondaryPhrases:['17','83'],addToBank:true,evidence:'83% disagreed that it was easy to find a school for their children.',paraphrase:true,analysisRef:'p8-08'});
  add('2012-data-p8-statistics-medical-10-90',P8S,statRow(5),'Easy to find free medical care',3,'C','選入免費醫療困難','只有 10% 同意容易找到免費醫療，90% 不同意，是最強的 majority problem 之一。','回看 newsletter 的四間每週免費診所。',{target:'element',secondaryPhrases:['10','90'],addToBank:true,evidence:'90% disagreed that it was easy to find free medical care.',paraphrase:true,analysisRef:'p8-09'});
  add('2012-data-p8-statistics-mtr-84-16',P8S,statRow(6),'Using the MTR is easy and convenient',4,'C','排除港鐵項','84% 同意港鐵容易方便，只有 16% 不同意；它不是多數困難。','後面的新港鐵圖即使有幫助，也不優先選入。',{target:'element',secondaryPhrases:['84','16'],analysisRef:'p8-10'});
  add('2012-data-p8-statistics-legal-18-82',P8S,statRow(7),'Easy to find free legal advice',3,'C','選入免費法律意見困難','82% 不同意容易找到免費法律意見，符合 majority rule。','稍後以已確認的 pro bono scheme 配對。',{target:'element',secondaryPhrases:['18','82'],addToBank:true,evidence:'82% disagreed that it was easy to find free legal advice.',paraphrase:true,analysisRef:'p8-11'});
  add('2012-data-p8-statistics-friends-13-87',P8S,statRow(8),'Children have the opportunity to make friends',3,'C','選入兒童交友困難','87% 不同意兒童有機會交朋友，顯示多數人有社交困難。','可配對青年會及本地運動隊介紹。',{target:'element',secondaryPhrases:['13','87'],addToBank:true,evidence:'87% disagreed that children had opportunities to make friends.',paraphrase:true,analysisRef:'p8-12'});
  add('2012-data-p8-statistics-home-food-86-14',P8S,statRow(9),'Easy to find food from your own country',4,'C','排除家鄉食物項','86% 同意容易找到家鄉食物，只有 14% 不同意；不是多數問題。','排除 page 7 的個別 homesick food 例子。',{target:'element',secondaryPhrases:['86','14'],analysisRef:'p8-13'});

  const P8N = '2012-src-p8-kowloon-herald';
  const news = n => `#page-8 .newspaper-sheet > .bilingual:nth-of-type(${n}) p[lang="en"]`;
  add('2012-data-p8-news-date-title',P8N,'#page-8 .commons-stat-news > h2:nth-of-type(2)','Article from the Kowloon Herald, 15th February 2012',5,'C','分開同頁新聞文件','新標題和日期表示統計附錄已結束，現在是 2012 年 2 月 15 日的新聞。','不要把新聞作者或服務誤歸 Lionel Chan。',{analysisRef:'p8-14'});
  add('2012-data-p8-news-lawyers-step-up-headline',P8N,'#page-8 .newspaper-sheet > h3','Lawyers step up',5,'C','預測法律支援主題','headline 提示律師提供協助，但具體服務仍要由正文確認。','標題本身不夠作完整 evidence。',{analysisRef:'p8-14'});
  add('2012-data-p8-news-lawyers-identity',P8N,news(1),'Venny Wong and Theresa Lam, who both work at law firm Chan and Wang Legal Company',4,'C','辨認專業法律服務提供者','兩名具專業身分的律師提供協助，確立法律服務的可信來源；律師行名稱本身沒有獨立作答價值。','按原分析簡寫為 two local lawyers，並和下一步的具體服務合併。',{analysisRef:'p8-15'});
  add('2012-data-p8-news-lawyers-pro-bono',P8N,news(1),'have taken the decision to provide pro bono services to newcomers coming to live in Hong Kong through a community-based legal advice scheme.',3,'C','確認免費法律支援','Pro bono 表示 newcomer 毋須付律師費；社區法律諮詢計劃是已確認的 help。','按原分析寫成 a community scheme offers free advice from two lawyers。',{addToBank:true,evidence:'Local lawyers provide pro-bono help through a community-based legal-advice scheme.',paraphrase:true,analysisRef:'p8-16'});
  add('2012-data-p8-news-extra-help',P8N,news(2),'“We realised that there are some people who come to live in Hong Kong who need a bit of extra help,” explained Venny Wong.',4,'C','辨認服務動機','Venny 概括 newcomers 需要額外支援，但沒有列出具體問題。','用下一句取得實質內容。',{analysisRef:'editorial-p8-extra-help'});
  add('2012-data-p8-news-immigration-legal-difficulties',P8N,news(2),'“They arrive in a new country and face practical difficulties like dealing with immigration or finding legal advice for other matters.',3,'C','找出法律相關困難','入境事務及其他法律意見是來港人士面對的實際困難，直接解釋 pro bono scheme 的用途。','保留 like 表示例子，不要當成完整清單。',{addToBank:true,evidence:'Newcomers may struggle with immigration and finding legal advice.',paraphrase:true,analysisRef:'p8-17'});
  add('2012-data-p8-news-cannot-afford-advice',P8N,news(2),'Often they can’t afford that advice.”',3,'C','補充免費法律援助原因','很多人負擔不起法律意見，說明免費服務為何重要。','這是明示原因，不需自行推論。',{addToBank:true,evidence:'Newcomers often cannot afford legal advice.',paraphrase:true,analysisRef:'p8-18'});
  add('2012-data-p8-news-build-network',P8N,news(3),'Both Venny and Theresa have decided to try to build up a network to encourage others to do more.',4,'C','區分計劃與現有服務','她們決定「嘗試」建立網絡，屬未完成計劃；不能把未具名伙伴寫成已提供服務。','保留 candidate idea 與 confirmed help 的差別。',{analysisRef:'p8-19'});
  add('2012-data-p8-news-talking-businesses',P8N,news(4),'Theresa explains, “We’re already talking to friends from other businesses to see if they want to help.”',4,'C','拒絕未確認合作伙伴','see if 表示仍在接洽，朋友尚未承諾提供任何服務。','只列下文已明確確認的 estate agent。',{analysisRef:'p9-01'});
  add('2012-data-p8-news-some-success',P8N,news(5),"In fact, they've already had some success.",5,'C','辨認由計劃轉到確認','這個 transition 表示下一句開始列已成功加入的人，而非所有接洽中的伙伴。','利用語義轉折判斷 evidence status。',{analysisRef:'editorial-p8-success'});
  add('2012-data-p8-news-estate-agent-helping',P8N,news(5),'Enrique Ramirez, an estate agent in Kwun Tong, is offering a helping hand.',3,'C','辨認已確認住屋支援者','觀塘地產代理已在提供協助，和前文未確認的朋友不同。','具體服務內容在下一句。',{analysisRef:'p8-20'});
  add('2012-data-p8-news-commission-free-housing',P8N,news(5),'“We provide a commission-free service to help newcomers to find somewhere to live in Hong Kong.',3,'C','確認免佣住屋服務','estate agent 明確提供免佣服務，直接配對 88% 的住屋困難。','保留 commission-free，不要泛寫成免費房屋。',{addToBank:true,evidence:'An estate agent offers a commission-free service to help newcomers find housing.',paraphrase:true,analysisRef:'p8-21'});
  add('2012-data-p8-news-helped-twenty-families',P8N,news(5),'So far we’ve helped about 20 families,” he explained.',4,'C','評估服務成果','約二十個家庭是服務已有實際成果的支持資料，但不是另一項 help。','可選擇性用來顯示可靠性，不重複 bank 服務。',{analysisRef:'p8-22'});
  add('2012-data-p8-news-government-help',P8N,news(6),'Government organizations are also doing their bit to help.',4,'C','辨認政府支援過渡','這句只概括政府也有幫忙；是否適合 Task C 要看下句和 majority rule。','不要因正面語氣便自動選入。',{analysisRef:'editorial-p8-government'});
  add('2012-data-p8-news-new-mtr-map',P8N,news(6),'The Hong Kong Tourism Board has recently produced a new MTR map for tourists and newcomers.',4,'C','排除不配對的港鐵地圖','新港鐵圖確實存在，但統計顯示 84% 覺得港鐵容易方便，所以不是指定多數問題的解答。','可靠事實也可能不適合本任務。',{analysisRef:'p8-23'});
  add('2012-data-p8-news-shop-till-drop',P8N,news(6),'“It will help people new to Hong Kong find their way round so they can shop till they drop,” a spokeswoman announced.',6,null,'排除宣傳式結語','shop till they drop 是宣傳語氣，且只支援已被 majority rule 排除的 MTR/購物範疇。','不寫入 Task C。',{analysisRef:'p8-24'});

  const P9 = '2012-src-p9-cultural-commons';
  add('2012-data-p9-web-source-title',P9,'#page-9 .commons-website > h2','Cultural Commons webpage',5,'C','辨認官方機構網頁','頁名確認下列 central service list 由 Nicky 所屬 Cultural Commons 發布。','頁名只定來源，具體 help 必須逐項核對。',{analysisRef:'p9-02'});
  add('2012-data-p9-web-browser-address',P9,'#page-9 .web-window > .browser-bar','Cultural Commons　 ·　 http://www.culturalcommons.org.hk',5,'C','核對網站網址','瀏覽器列確認機構網站來源，但不提供服務事實。','不加入 bank。',{analysisRef:'editorial-p9-address'});
  add('2012-data-p9-web-masthead-name',P9,'#page-9 .web-window header > h3','Cultural Commons',5,'C','核對機構名稱','masthead 確認服務提供者是 Cultural Commons。','這可決定 attribution，但不是獨立 help。',{analysisRef:'editorial-p9-name'});
  add('2012-data-p9-web-services-subtitle',P9,'#page-9 .web-window header > p','Services for Newcomers to Hong Kong',5,'C','界定服務對象','subtitle 把下列內容限定為 newcomers 服務，直接吻合 Task C audience。','標題沒有列實際方案。',{analysisRef:'p9-03'});
  add('2012-data-p9-web-top-navigation',P9,'#page-9 .web-window header > nav','Home　 About Us　 Contact Us　 Body Language Advice　 Help　 Search',5,null,'分開網站不同頁面','頂部導航把 Body Language Advice 與 newcomer services 分開，避免把 Task B 和 Task C 當同一頁內容。','導航沒有實質服務。',{target:'element',visualDescription:'Top navigation with Home, About Us, Contact Us, Body Language Advice, Help and Search',analysisRef:'p9-04'});
  add('2012-data-p9-web-newcomers-heading',P9,'#page-9 .web-window > h4','Newcomers to Hong Kong',5,'C','確認本頁主題','這個大標題表示本頁服務以 newcomers 為主。','仍要區分中央服務、側欄導航與外部連結。',{analysisRef:'editorial-p9-newcomers'});
  add('2012-data-p9-web-family-banner',P9,'#page-9 .family-banner','Original photographs of newcomer families',4,'C','閱讀家庭照片','家庭照片建立 welcoming audience 和家庭語境，但不描述任何具體困難或服務。','視覺語氣不進 evidence bank。',{target:'element',visualDescription:'Original photographs of newcomer families',analysisRef:'editorial-p9-banner'});
  add('2012-data-p9-web-sidebar-commons',P9,'#page-9 .web-columns > aside:first-child > h5','Cultural Commons',5,null,'辨認左側欄層級','左欄屬機構導覽，不等同中央明示的 services list。','不要把普通頁面連結寫成服務承諾。',{analysisRef:'p9-05'});
  add('2012-data-p9-web-life-events-heading',P9,'#page-9 .web-columns > aside:first-child > strong','Life Events',5,null,'辨認生活事件索引','Life Events 是索引分類，不是 Task C help。','下面每項都只是導覽標籤。',{analysisRef:'p9-05'});
  const leftP1 = '#page-9 .web-columns > aside:first-child > p:nth-of-type(1)';
  const leftP2 = '#page-9 .web-columns > aside:first-child > p:nth-of-type(2)';
  add('2012-data-p9-web-life-finding-job',P9,leftP1,'Finding a Job',6,null,'排除 Finding a Job 導覽','只有索引名稱，沒有服務內容。','不能推斷 Cultural Commons 提供就業服務。',{analysisRef:'editorial-p9-life-links'});
  add('2012-data-p9-web-life-raising-family',P9,leftP1,'Raising a Family',6,null,'排除 Raising a Family 導覽','這是生活事件連結，不是已描述的支援。','不加入 bank。',{analysisRef:'editorial-p9-life-links'});
  add('2012-data-p9-web-life-having-baby',P9,leftP1,'Having a Baby',6,null,'排除 Having a Baby 導覽','只有導覽文字，未列具體援助。','不加入 bank。',{analysisRef:'editorial-p9-life-links'});
  add('2012-data-p9-web-life-retirement',P9,leftP1,'Retirement Planning',6,null,'排除 Retirement Planning 導覽','退休規劃不在 majority problems 清單，且只是索引。','不加入 bank。',{analysisRef:'editorial-p9-life-links'});
  add('2012-data-p9-web-life-address',P9,leftP1,'Changing your Address',6,null,'排除 Changing your Address 導覽','更改地址只是索引項，沒有服務說明。','不加入 bank。',{analysisRef:'editorial-p9-life-links'});
  add('2012-data-p9-web-a-to-z-index',P9,leftP2,'A to Z Services Index',6,null,'排除 A to Z 索引','這是另一個索引入口，不能視為具體 service。','不加入 bank。',{analysisRef:'p9-05'});
  add('2012-data-p9-web-faq',P9,leftP2,'Frequently Asked Questions',6,null,'排除 FAQ 導覽','只有 FAQ 連結名稱，沒有展開答案。','不自行推斷內容。',{analysisRef:'p9-05'});
  add('2012-data-p9-web-comments-matter',P9,leftP2,'Your Comments Matter!',6,null,'排除意見連結','鼓勵留言是網站互動功能，與指定困難和援助無關。','不加入 bank。',{analysisRef:'p9-05'});
  add('2012-data-p9-web-services-heading',P9,'#page-9 .web-columns > main > h5:first-of-type','Services for newcomers',5,'C','進入中央服務清單','中央欄才明示 Cultural Commons 所提供的 newcomer services。','接下來仍要按 majority problems 篩選。',{analysisRef:'p9-05'});
  add('2012-data-p9-web-help-promise',P9,'#page-9 .web-columns > main .bilingual:first-of-type p[lang="en"]','New to Hong Kong? We can provide the help you need.',4,'C','辨認宣傳概括','這是面向 newcomer 的服務承諾，語氣有號召性，但內容過於籠統。','Task C 要列實際 help，不用口號代替。',{analysisRef:'p9-06'});
  add('2012-data-p9-web-offer-services-route',P9,'#page-9 .web-columns > main .bilingual:first-of-type p[lang="en"]','We offer the following services',5,'C','跟隨服務清單','這句把讀者帶到下列 list，並確認項目是本機構提供。','它不建立額外 bank entry。',{analysisRef:'p9-06'});
  add('2012-data-p9-web-for-newcomers-heading',P9,'#page-9 .web-columns > main > h5:nth-of-type(2)','For Newcomers to Hong Kong',5,'C','確認清單服務對象','heading 再次限定服務對象是 newcomers。','逐項判斷是否直接配對多數問題。',{analysisRef:'p9-03'});
  const service = n => `#page-9 .web-columns > main li:nth-child(${n})`;
  add('2012-data-p9-web-written-translation',P9,service(1),'Written translation of formal documents from foreign country',4,'C','排除未直接配對的文件翻譯','服務真實存在，但統計選出的五項問題沒有 formal-document translation。','有限篇幅不選入。',{analysisRef:'p9-07'});
  add('2012-data-p9-web-interpreter-service',P9,service(2),'Interpreter service (e.g. for phone calls or for formal interviews)',4,'C','排除未直接配對的傳譯','電話與正式面試傳譯對 newcomers 可能有幫助，但未直接配對 Appendix 11 的入選問題。','不要因「看似有用」便偏離 selection rule。',{analysisRef:'p9-08'});
  add('2012-data-p9-web-form-filling',P9,service(3),'Form filling service (e.g. forms from Education Bureau, HK taxes etc)',3,'C','配對學校申請表援助','Education Bureau forms 直接回應錄音提到的 school application form 困難，亦可配對 83% 入學問題。','只寫已明示的 form-filling help。',{addToBank:true,evidence:'Cultural Commons helps newcomers fill in Education Bureau forms.',paraphrase:true,analysisRef:'p9-09'});
  add('2012-data-p9-web-child-care',P9,service(4),'Child care services for working mothers',4,'C','排除未配對的托兒服務','托兒服務真實存在，但 Appendix 11 沒有把 childcare 列為入選 majority problem。','不寫入有限篇幅文章。',{analysisRef:'p9-10'});
  add('2012-data-p9-web-sports-teams',P9,service(5),'Introductions to local sports teams (adults and kids)',3,'C','配對兒童交友支援','介紹成人及兒童加入本地運動隊，能讓 newcomers 接觸團隊和同伴，直接回應 children making friends。','和 youth club 分成兩條不同社交途徑。',{addToBank:true,evidence:'Cultural Commons introduces adults and children to local sports teams.',paraphrase:true,analysisRef:'p9-11'});
  add('2012-data-p9-web-contact-numbers',P9,service(6),'Important contact numbers (e.g. for social services)',4,'C','排除過於籠統的聯絡資料','重要電話可能有用，但沒有說明解決哪一項入選問題。','具體性不足，不加入 bank。',{analysisRef:'p9-12'});
  add('2012-data-p9-web-sightseeing-guides',P9,service(7),'Sightseeing guides for Kowloon and the Outlying Islands',4,'C','排除觀光指南','95% 已享受觀光，所以指南不符合 majority problem 規則。','不要把所有機構服務都寫入。',{analysisRef:'p9-13'});
  add('2012-data-p9-web-moved-office',P9,'#page-9 .web-columns > main .bilingual:last-of-type p[lang="en"]','Cultural Commons has recently moved to a new office in Larch Street.',6,null,'排除辦公室遷址','新地址是行政公告，沒有解決指定困難。','不加入任何任務。',{analysisRef:'p9-14'});
  add('2012-data-p9-web-click-map',P9,'#page-9 .web-columns > main .bilingual:last-of-type p[lang="en"]','Click here to see map.',6,null,'排除地圖連結','地圖只協助找到辦公室，未提供 Task C 所需 help 內容。','不加入 bank。',{analysisRef:'p9-14'});
  const useful = '#page-9 .web-columns > aside:last-child > p';
  add('2012-data-p9-web-other-useful-sites',P9,'#page-9 .web-columns > aside:last-child > h5','Other Useful Sites',5,null,'分開外部連結區','下列名稱是 external links，不等同 Cultural Commons 自己提供的服務。','控制 attribution，避免錯誤承諾。',{analysisRef:'p9-15'});
  add('2012-data-p9-web-hk-immigration-link',P9,useful,'Hong Kong Immigration',6,null,'排除入境處連結','只有網站名稱，沒有描述具體服務。','不可由 link 自行推斷 assistance。',{analysisRef:'p9-16'});
  add('2012-data-p9-web-welcome-link',P9,useful,'Welcome to Hong Kong',6,null,'排除 Welcome 外部連結','未展開內容的外部網站名稱不能作證據。','不加入 bank。',{analysisRef:'p9-17'});
  add('2012-data-p9-web-tax-link',P9,useful,'Hong Kong taxes: Newcomers to Hong Kong 2012',6,null,'排除稅務外部連結','稅務不在選出的 majority problems，而且連結沒有內容。','不寫入 Task C。',{analysisRef:'p9-18'});
  add('2012-data-p9-web-credentials-link',P9,useful,'Foreign Credentials',6,null,'排除資歷外部連結','只有標題，沒有服務內容或問題配對。','不自行擴寫。',{analysisRef:'p9-19'});
  add('2012-data-p9-web-last-page-marker',P9,'#page-9 .source-end','THIS IS THE LAST PAGE OF THE PART B2 DATA FILE',6,null,'確認 Data File 終點','這是考務頁腳，標示資料檔在此完結，不提供作答事實。','用來完成來源覆蓋檢查。',{analysisRef:'p9-20'});
  add('2012-data-p9-web-source-acknowledgement',P9,'#page-9 .source-acknowledgement','Sources of materials used in this paper will be acknowledged in the Examination Report and Question Papers published by the Hong Kong Examinations and Assessment Authority at a later stage.',6,null,'排除材料來源公告','這是 HKEAA 對材料來源的行政聲明，沒有任何 Task A、B、C 內容。','它在原卷 facsimile 中存在；原生重建曾遺漏，現按原文補回。',{analysisRef:'p9-20'});

  // The ledger stays in printed-page order. Runtime is task-first at document
  // level: after opening a source, teach every line through that source's end.
  // Cross-task sentences keep their own task labels; the document is never
  // split merely because a later paragraph supports another task.
  const idsForSource = sourceId => units.filter(unit => unit.sourceId === sourceId).map(unit => unit.id);
  // Follow the explicit route: each task begins with the Boss Letter's named
  // Data File source, then revisits the completed Stage 3 note field clearly
  // labelled for that task. Remaining provisionally-C sources come only after
  // the Task C starting source and C podcast review.
  const taskASourceIds = Object.freeze([P7]);
  const taskBSourceIds = Object.freeze([P6]);
  const taskCSourceIds = Object.freeze([P8S,P5,P8N,P9]);
  const taskAUnitIds = Object.freeze(taskASourceIds.flatMap(idsForSource));
  const taskBUnitIds = Object.freeze(taskBSourceIds.flatMap(idsForSource));
  const taskCUnitIds = Object.freeze(taskCSourceIds.flatMap(idsForSource));
  const taskSequenceGroups = Object.freeze([
    Object.freeze({task:'A',title:'Task A · 問卷引言',sourceIds:taskASourceIds,unitIds:taskAUnitIds}),
    Object.freeze({task:'B',title:'Task B · 身體語言建議頁',sourceIds:taskBSourceIds,unitIds:taskBUnitIds}),
    Object.freeze({task:'C',title:'Task C · 學校 newsletter',sourceIds:taskCSourceIds,unitIds:taskCUnitIds})
  ]);
  const teachingIds = taskSequenceGroups.flatMap(group => group.unitIds);
  if (teachingIds.length !== units.length || new Set(teachingIds).size !== units.length) {
    throw new Error('2012 Stage 4 task-first sequence must contain every source unit exactly once.');
  }
  const teachingSourceIds = taskSequenceGroups.flatMap(group => group.sourceIds);
  if (teachingSourceIds.length !== Object.keys(sources).length || new Set(teachingSourceIds).size !== Object.keys(sources).length) {
    throw new Error('2012 Stage 4 task-first sequence must assign every source document exactly once.');
  }
  for (const group of taskSequenceGroups) {
    const expected = group.sourceIds.flatMap(idsForSource);
    if (expected.length !== group.unitIds.length || expected.some((id,index) => id !== group.unitIds[index])) {
      throw new Error(`2012 Stage 4 ${group.task} pass must read each selected document without skipping a line.`);
    }
  }

  const podcastReviews = Object.freeze([
    Object.freeze({id:'2012-review-podcast-communication-barriers',afterId:taskAUnitIds.at(-1),fieldId:'3-4',page:3,readerPage:3,selector:'#page-3 .notes-form-body h3:nth-of-type(4)',exactPhrase:'Communication barriers',task:'A',teachingTask:'A',title:'回看 Podcast · Communication barriers',explanation:'完成 Task A 指定 newsletter 後，回看 Stage 3 已整理的 Communication barriers 筆記：定義、noise／time／not listening，以及 effect／feeling。',help:'這是累積回看，不會重播或重做 Stage 3；學生原有筆記與系統停點筆記保持不變。'}),
    Object.freeze({id:'2012-review-podcast-body-language',afterId:taskBUnitIds.at(-1),fieldId:'3-2',page:3,readerPage:3,selector:'#page-3 .notes-form-body h3:nth-of-type(2)',exactPhrase:'Body language',task:'B',teachingTask:'B',title:'回看 Podcast · Body language',explanation:'完成 Isobel Tait 指定文章後，回看 Stage 3 已整理的 Body language 筆記：身體溝通自覺、眼神接觸的跨文化差異、三種可能意思和因應情況調整。',help:'保留 may、some countries、at least 等限制；不把錄音筆記改寫成尚未證實的普遍規則。'}),
    Object.freeze({id:'2012-review-podcast-practical-difficulties',afterId:idsForSource(P8S).at(-1),fieldId:'3-5',page:3,readerPage:3,selector:'#page-3 .notes-form-body h3:nth-of-type(5)',exactPhrase:'Practical difficulties newcomers to Hong Kong face',task:'C',teachingTask:'C',title:'回看 Podcast · Practical difficulties',explanation:'完成 Lionel Chan 統計 starting point 後，回看 Stage 3 清楚標為 Task C 的 practical difficulties 筆記：找學校、填申請表及部分人士缺乏中／英文書寫能力。',help:'保留 some newcomers；Podcast 只提供已聽到的困難，不預先揭示後續 Data File 的 community help。'})
  ]);

  const routes = Object.freeze([
    Object.freeze({id:'2012-route-p8-medical-to-p7-clinics',returnId:'2012-return-p7-clinics-to-p8-medical',afterId:'2012-data-p8-statistics-medical-10-90',originId:'2012-data-p8-statistics-medical-10-90',destinationId:'2012-data-p7-newsletter-four-free-clinics',title:'回看免費診所證據',explanation:'90% 指出免費醫療難找；回到已讀 newsletter，核對四間診所每週一次的確實支援。'}),
    Object.freeze({id:'2012-route-p8-friends-to-p5-youth-club',returnId:'2012-return-p5-youth-club-to-p8-friends',afterId:'2012-data-p5-blog-youth-club',originId:'2012-data-p5-blog-youth-club',destinationId:'2012-data-p8-statistics-friends-13-87',title:'回看兒童交友統計',explanation:'讀到 blog 的青年會服務後，回看已讀的 87% 兒童交友困難統計，再返回 blog 原句；不會在 blog 正式開始前偷看其中一行。'}),
    Object.freeze({id:'2012-route-p8-pro-bono-to-legal-stat',returnId:'2012-return-p8-legal-stat-to-pro-bono',afterId:'2012-data-p8-news-lawyers-pro-bono',originId:'2012-data-p8-news-lawyers-pro-bono',destinationId:'2012-data-p8-statistics-legal-18-82',title:'核對法律服務所回答的問題',explanation:'pro-bono scheme 是已確認援助；回到同頁統計，核對它直接回應 82% 的免費法律意見困難。'}),
    Object.freeze({id:'2012-route-p8-housing-service-to-stat',returnId:'2012-return-p8-housing-stat-to-service',afterId:'2012-data-p8-news-commission-free-housing',originId:'2012-data-p8-news-commission-free-housing',destinationId:'2012-data-p8-statistics-housing-12-88',title:'核對住屋服務所回答的問題',explanation:'免佣服務是具體 help；回到同頁統計，確認 88% 不同意容易找到住處。'}),
    Object.freeze({id:'2012-route-p9-form-filling-to-school-stat',returnId:'2012-return-p8-school-stat-to-form-filling',afterId:'2012-data-p9-web-form-filling',originId:'2012-data-p9-web-form-filling',destinationId:'2012-data-p8-statistics-school-17-83',title:'核對入學表格服務',explanation:'Education Bureau form filling 是具體 solution；回到統計核對 83% 的子女入學困難，再準確返回本服務。'}),
    Object.freeze({id:'2012-route-p9-sports-teams-to-friends-stat',returnId:'2012-return-p8-friends-stat-to-sports-teams',afterId:'2012-data-p9-web-sports-teams',originId:'2012-data-p9-web-sports-teams',destinationId:'2012-data-p8-statistics-friends-13-87',title:'核對運動隊交友支援',explanation:'本地運動隊介紹是第二條社交途徑；回到統計核對 children making friends 的 majority problem。'})
  ]);

  const finalStep = Object.freeze({
    id:'2012-data-stage4-evidence-audit-complete',kind:'final-audit',page:9,readerPage:9,
    sourceId:P9,selector:'#page-9 .source-acknowledgement',target:'element',exactPhrase:'Stage 4 evidence audit complete',
    normalizedPhrase:'stage 4 evidence audit complete',task:null,type:5,title:'完成 Stage 4 證據審核',
    explanation:'已按指定次序完成：Task A 的 Living in Hong Kong → Podcast Communication barriers；Task B 的 Isobel Tait → Podcast Body language；Task C 的 Lionel Chan statistics → Podcast practical difficulties；其後才完整閱讀 Stage 2 暫定 C 的 blog、Kowloon Herald 和 Cultural Commons。共審核 153 個原始單位及三個累積 Podcast 回看步驟。',
    help:'本步不會提前顯示範文或模型答案；完成後可在獨立 Stage 5 先寫草稿，再核對基準範文。',evidence:null,addToBank:false,
    bankTask:null,paraphrase:false,sourceStamp:null,classificationRevision:null,analysisRef:'stage4-final-audit',
    secondaryPhrases:Object.freeze([]),visualDescription:null,order:168
  });

  const ids = new Set();
  for (const [index, unit] of units.entries()) {
    if (!unit.id || ids.has(unit.id)) throw new Error(`Invalid or duplicate 2012 Stage 4 unit ID: ${unit.id}`);
    if (unit.order !== index) throw new Error(`Invalid 2012 Stage 4 unit order: ${unit.id}`);
    ids.add(unit.id);
  }

  window.EDMUND_2012_B2_STAGE4 = Object.freeze({
    version:'2012-b2-part4-v9', sequenceVersion:9,
    storageKey:'edmund-paper3-2012-b2-super-curation-v1',
    sources, units:Object.freeze(units), taskSequenceGroups, podcastReviews, routes, finalStep,
    evidenceTypes:Object.freeze({1:'Task A usable content',2:'Task B usable content',3:'Task C usable content',4:'Semantic relevance, tone, purpose or relationship',5:'Instruction, update, correction or decision-changing clue',6:'Noise, distraction, rejected suggestion or unusable material'})
  });
})();
