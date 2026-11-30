(() => {
  'use strict';

  const AUDIO_URL = 'assets/2012-part-b.mp3';
  const SEGMENT_START = 400.92;
  const SEGMENT_END = 858.45;

  const turns = [
    ['t01',400.92,405.85,'Narrator','The recording is about to begin. Turn to page 3 of the data file.','錄音即將開始。請翻到資料檔第 3 頁。'],
    ['t02',412.65,421.53,'Arlene Lee',"I'm Arlene Lee. Welcome to this week's Bookmark and we are delighted to have Lionel Chan as our special guest today. Welcome, Lionel.",'我是 Arlene Lee。歡迎收聽本週的《Bookmark》。今天我們很高興邀請 Lionel Chan 擔任特別嘉賓。歡迎你，Lionel。'],
    ['t03',421.75,423.75,'Lionel Chan',"Thank you. It's great to be here.",'謝謝。很高興來到這裡。'],
    ['t04',424.27,432.37,'Arlene Lee',"We are going to talk about your new book today. But before we do that, I know you'd like to mention an important community event that's happening soon.",'今天我們會談談你的新書。不過在此之前，我知道你想先介紹一個即將舉行的重要社區活動。'],
    ['t05',433.47,443.19,'Lionel Chan',"Okay, yeah. It's a fun day. And it's taking place in Kowloon Park on the 15th of April. There'll be lots of people from different countries there.",'好的。那是一個同樂日，將於 4 月 15 日在九龍公園舉行，屆時會有很多來自不同國家的人參加。'],
    ['t06',443.84,452.94,'Arlene Lee',"Okay, so if we want to come along, we need to get down to Kowloon Park on the 15th of April. Is that a Saturday or a Sunday?",'好的，如果我們想參加，就要在 4 月 15 日到九龍公園。那天是星期六還是星期日？'],
    ['t07',453.90,456.16,'Lionel Chan',"The 15th's a Sunday, Arlene.",'15 日是星期日，Arlene。'],
    ['t08',456.80,459.72,'Arlene Lee','Right. So what will be happening in the fun day?','明白。那麼同樂日會有甚麼活動？'],
    ['t09',460.49,464.15,'Lionel Chan',"There'll be lots of activities, like a lucky draw.",'會有很多活動，例如幸運抽獎。'],
    ['t10',465.17,466.21,'Arlene Lee','I love lucky draws.','我很喜歡幸運抽獎。'],
    ['t11',466.99,477.95,'Lionel Chan',"Yeah, but don't just come for the lucky draw. I think the fun day is actually very important. It's a great chance for people from different cultures to meet each other.",'對，但不要只為幸運抽獎而來。我認為同樂日其實非常重要，這是讓不同文化背景的人互相認識的好機會。'],
    ['t12',478.77,485.47,'Arlene Lee','So a lucky draw and a chance to meet people from different cultures. Sounds good. And will you be there?','所以既有幸運抽獎，也有機會認識不同文化背景的人。聽起來不錯。你會出席嗎？'],
    ['t13',486.01,494.49,'Lionel Chan',"Yeah, I'll be there. Yeah. Another one of the activities at the fun day is I'm giving a talk about body language.",'會，我會出席。同樂日另一項活動是我會主持一場有關身體語言的講座。'],
    ['t14',495.15,499.81,'Arlene Lee','A talk about body language? Is there much to say about body language then?','身體語言講座？身體語言有很多內容可以談嗎？'],
    ['t15',500.31,508.01,'Lionel Chan','Well, yeah, yes, there is. We communicate using our bodies, and it\'s something we really should be more aware of.','有的。我們會運用身體來溝通，這是我們確實應該更留意的事情。'],
    ['t16',508.49,510.57,'Arlene Lee','Okay, like what, for example?','好的，例如甚麼？'],
    ['t17',511.25,523.17,'Lionel Chan','Well, the classic example is eye contact. Eye contact is the aspect of nonverbal communication that varies most from country to country.','最典型的例子是眼神接觸。眼神接觸是各國差異最大的非語言溝通方式。'],
    ['t18',523.59,523.77,'Arlene Lee','Really?','真的嗎？'],
    ['t19',524.92,538.04,'Lionel Chan',"Yes, for example, the length of time that people's eyes meet. If your eyes meet with someone for a long time, it can mean at least three different things depending on the country.",'是的，例如彼此對望的時間長短。若與某人長時間對望，在不同國家至少可能有三種不同意思。'],
    ['t20',538.62,539.72,'Arlene Lee','Three different things?','三種不同意思？'],
    ['t21',540.22,545.65,'Lionel Chan','Yeah. For example, in some countries, it means you want to fight.','對。例如在某些國家，這表示你想打架。'],
    ['t22',546.65,550.21,'Arlene Lee','So too much eye contact can mean a sort of challenge, is that it?','所以過多眼神接觸可能代表某種挑釁，對嗎？'],
    ['t23',550.87,562.63,'Lionel Chan','Well, yes, but in other countries, it can mean something totally different. It can also mean that you are showing that you are really interested in what the person is saying.','是的，但在其他國家意思可能完全不同；也可以表示你真的對對方所說的話感興趣。'],
    ['t24',563.41,564.67,'Arlene Lee','Right. And the third?','明白。第三種呢？'],
    ['t25',565.39,575.45,'Lionel Chan',"Yes, well, the third possible meaning of the long meeting of the eyes is, of course, romantic, that you're interested in that person romantically.",'第三種長時間對望的可能意思當然是浪漫情感，表示你對那個人有愛慕之意。'],
    ['t26',576.63,583.91,'Arlene Lee',"Well, there's a bit of a difference there then. You want to fight, you're interested, or you want to be his girlfriend.",'那三種意思的差異確實很大：你想打架、你對對方的話感興趣，或者你想成為他的女朋友。'],
    ['t27',584.37,584.85,'Lionel Chan','Exactly.','正是。'],
    ['t28',585.99,589.65,'Arlene Lee','And can you give me some advice to people about eye contact then?','那麼你可以給大家一些有關眼神接觸的建議嗎？'],
    ['t29',590.34,597.91,'Lionel Chan','Well, I think the best advice is to try to become aware of what you do yourself and adapt to the situation.','我認為最好的建議是嘗試留意自己的做法，並因應情況調整。'],
    ['t30',598.89,605.69,'Arlene Lee','Sounds like good advice. Become aware of what I do with my eyes and adapt to the situation I\'m in.','聽起來是好建議：留意自己眼神的運用，並因應身處的情況調整。'],
    ['t31',606.27,607.25,'Lionel Chan',"Yes, that's it.",'對，就是這樣。'],
    ['t32',607.99,618.29,'Arlene Lee',"Now, I know. We know that you'll be giving a talk at the fun day, but some of our listeners might not know that much about you. Could you tell us something about yourself?",'我們知道你會在同樂日演講，但有些聽眾可能不太認識你。你可以介紹一下自己嗎？'],
    ['t33',619.01,630.85,'Lionel Chan','Well, I was actually born in Singapore, but came here as a young man. And when I first arrived in Hong Kong, I got a job as a social worker.','我其實在新加坡出生，年輕時來到香港。剛到香港時，我找到一份社會工作者的工作。'],
    ['t34',631.19,634.59,'Arlene Lee','Oh, really? I always thought you were from Hong Kong.','真的嗎？我一直以為你來自香港。'],
    ['t35',635.03,636.27,'Lionel Chan','No, no. Singapore.','不是，是新加坡。'],
    ['t36',636.97,640.71,'Arlene Lee','Okay, my mistake. And how long were you a social worker?','好的，是我弄錯了。你做了多久社會工作者？'],
    ['t37',641.51,644.23,'Lionel Chan','Oh, for about 10 years, I suppose.','大約十年吧。'],
    ['t38',644.95,665.67,'Arlene Lee',"Well, 10 years is quite a long time in a job like that. I'm always interested to read what you have to say about communication barriers and how they affect us. I'm interested to know what about those barriers that are particular to Hong Kong or barriers that are a real problem in Hong Kong compared to other places.",'十年在這類工作中算很長。我一直很有興趣閱讀你對溝通障礙及其影響的看法。我想知道哪些障礙是香港特有的，或相比其他地方在香港尤其嚴重。'],
    ['t39',666.53,679.13,'Lionel Chan',"I'm not sure if these are unique to Hong Kong, but the barriers to communication that people mentioned when they've just arrived in Hong Kong are noise, time, and people not listening.",'我不肯定這些是否香港獨有，但剛抵港的人提到的溝通障礙包括噪音、時間不足，以及別人不聆聽。'],
    ['t40',679.91,687.07,'Arlene Lee','Yeah, I can imagine that. Noise, time, and people not listening sounds like Hong Kong on a bad day.','我可以想像。噪音、時間不足和別人不聆聽，很像香港糟糕的一天。'],
    ['t41',687.89,703.31,'Lionel Chan',"Well, yes, it might be quite amusing, but these are all genuine barriers to communication in Hong Kong. They all prevent communication. And that's what a barrier is. A barrier stops something from happening.",'這聽來或許有點有趣，但它們都是香港真實存在的溝通障礙，會妨礙溝通。障礙的意思正是如此：它會阻止事情發生。'],
    ['t42',703.65,708.67,'Arlene Lee','Okay, so a barrier stops something from happening, right?','好的，所以障礙就是阻止某件事發生，對嗎？'],
    ['t43',709.57,732.02,'Lionel Chan',"And the important thing is what happens next. As I say, a barrier like noise stops communication happening. But it's how that affects people. That's the point. Take noise as an example. We all know Hong Kong can be very noisy. But what happens when it's so, so noisy that we just can't communicate?",'重要的是接着會發生甚麼。像噪音這種障礙會妨礙溝通，但重點是它如何影響人。以噪音為例，我們都知道香港可以非常嘈吵；若嘈吵得無法溝通，會發生甚麼？'],
    ['t44',732.86,734.78,'Arlene Lee','I know. I just get angry.','我知道，我會生氣。'],
    ['t45',735.28,753.08,'Lionel Chan',"Well, you're not alone, Arlene. There's been quite a lot of research into this area, you know, monitoring people's blood pressure and so on. And all the research points towards noise as a communication barrier adding significantly to people's stress levels.",'你不是唯一一個，Arlene。這方面已有不少研究，包括監察血壓等；所有研究都指出，噪音作為溝通障礙會大幅增加人的壓力。'],
    ['t46',753.08,763.68,'Arlene Lee','Okay, I\'ll have to look for a quiet space to talk then. You mentioned newcomers arriving in Hong Kong. You mean people from outside China?','那我得找個安靜地方談話。你提到抵港的新來港人士，是指來自中國以外的人嗎？'],
    ['t47',764.50,781.68,'Lionel Chan','Yes, well, the people I meet in Hong Kong are from everywhere, from Africa, from South America, from the Middle East. These people come to Hong Kong to start new lives, just like I did. Some people need help to deal with the practical difficulties.','我在香港遇到的人來自世界各地，包括非洲、南美洲和中東。他們像我一樣來港展開新生活；有些人需要協助處理實際困難。'],
    ['t48',782.40,785.16,'Arlene Lee','What kinds of difficulties do they need help with?','他們需要協助處理哪些困難？'],
    ['t49',785.90,804.48,'Lionel Chan',"Well, things like finding schools for their children. There are two difficulties here. Firstly, to find a school, and secondly, to fill in the school application form. Some newcomers don't really have the written skills in English or Chinese to fill in those long government forms.",'例如替子女找學校。這裡有兩個困難：第一是找到學校；第二是填寫學校申請表。有些新來港人士的英語或中文書寫能力不足，難以填寫冗長的政府表格。'],
    ['t50',805.08,824.25,'Arlene Lee',"Yeah, well, I find filling in those forms bad enough. But if it's something as important as finding a school for their children, then that sounds like something really worthwhile to do. Okay, oh, before I forget, we need to give our listeners some information about your new book.",'我自己也覺得那些表格很難填；但如果是替子女找學校這樣重要的事，提供協助確實很值得。對了，在我忘記之前，我們要向聽眾介紹你的新書。'],
    ['t51',824.83,827.07,'Lionel Chan',"It's called An Immigrant's Song.",'書名是《An Immigrant’s Song》。'],
    ['t52',827.87,829.09,'Arlene Lee','And where can we buy it?','可以在哪裡購買？'],
    ['t53',829.63,833.31,'Lionel Chan',"It's available in all major bookstores in Hong Kong.",'香港各大書店都有售。'],
    ['t54',833.95,837.63,'Arlene Lee','All big bookstores in Hong Kong. Anywhere else?','香港各大書店。還有其他地方嗎？'],
    ['t55',837.63,843.19,'Lionel Chan','Yes, and of course, at the fun day at Kowloon Park on April 15th.','當然還有 4 月 15 日在九龍公園舉行的同樂日。'],
    ['t56',843.33,858.45,'Arlene Lee',"Oh, yes, of course, at the fun day as well. Well, I'd recommend all our listeners to give it a try. It really is a good read. Well, Lionel, it's been very nice to meet you, and thanks for coming into the pod today.",'對，同樂日也有售。我會推薦所有聽眾讀一讀，這本書真的很好看。Lionel，很高興認識你，謝謝你今天來到節目。']
  ].map(([id,start,end,speaker,en,zh]) => Object.freeze({id,start,end,speaker,en,zh}));

  // Exact 2012 phrases that produce a note. Everything outside these ranges
  // stays readable but is crossed out when its turn has been heard. This is
  // deliberately paper-specific: no 2025 educational content is reused.
  const transcriptMarks = [
    ['p3-mark-fun-day-place-date','t05',"And it's taking place in Kowloon Park on the 15th of April.",'U',439.79],
    ['p3-mark-fun-day-sunday','t07',"The 15th's a Sunday, Arlene.",'U',456.16],
    ['p3-mark-fun-day-lucky-draw','t09',"There'll be lots of activities, like a lucky draw.",'U',464.15],
    ['p3-mark-fun-day-cultures-meet','t11',"It's a great chance for people from different cultures to meet each other.",'U',477.95],
    ['p3-mark-fun-day-body-talk','t13',"I'm giving a talk about body language.",'B',494.49],
    ['p3-mark-body-awareness','t15',"We communicate using our bodies, and it's something we really should be more aware of.",'B',508.01],
    ['p3-mark-body-eye-varies','t17','Well, the classic example is eye contact. Eye contact is the aspect of nonverbal communication that varies most from country to country.','B',523.17],
    ['p3-mark-body-long-eye-multiple','t19','If your eyes meet with someone for a long time, it can mean at least three different things depending on the country.','B',538.04],
    ['p3-mark-body-fight','t21','For example, in some countries, it means you want to fight.','B',545.65],
    ['p3-mark-body-interest','t23','It can also mean that you are showing that you are really interested in what the person is saying.','B',562.63],
    ['p3-mark-body-romantic','t25',"the third possible meaning of the long meeting of the eyes is, of course, romantic, that you're interested in that person romantically.",'B',575.45],
    ['p3-mark-body-adapt','t29','the best advice is to try to become aware of what you do yourself and adapt to the situation.','B',597.91],
    ['p3-mark-lionel-singapore','t33','I was actually born in Singapore, but came here as a young man.','U',625.29],
    ['p3-mark-lionel-social-worker-job','t33','And when I first arrived in Hong Kong, I got a job as a social worker.','U',644.23],
    ['p3-mark-lionel-social-worker-years','t37','Oh, for about 10 years, I suppose.','U',644.23],
    ['p3-mark-barriers-list','t39',"I'm not sure if these are unique to Hong Kong, but the barriers to communication that people mentioned when they've just arrived in Hong Kong are noise, time, and people not listening.",'A',679.13],
    ['p3-mark-barrier-definition','t41','these are all genuine barriers to communication in Hong Kong. They all prevent communication. And that\'s what a barrier is. A barrier stops something from happening.','A',703.31],
    ['p3-mark-noise-context','t43',"We all know Hong Kong can be very noisy. But what happens when it's so, so noisy that we just can't communicate?",'A',734.78],
    ['p3-mark-noise-anger','t44','I know. I just get angry.','A',734.78],
    ['p3-mark-noise-stress','t45',"There's been quite a lot of research into this area, you know, monitoring people's blood pressure and so on. And all the research points towards noise as a communication barrier adding significantly to people's stress levels.",'A',753.08],
    ['p3-mark-newcomers-worldwide','t47','the people I meet in Hong Kong are from everywhere, from Africa, from South America, from the Middle East. These people come to Hong Kong to start new lives, just like I did.','C',777.78],
    ['p3-mark-newcomers-need-help','t47','Some people need help to deal with the practical difficulties.','C',781.68],
    ['p3-mark-school-finding','t49','Well, things like finding schools for their children.','C',788.38],
    ['p3-mark-school-two-difficulties','t49','There are two difficulties here. Firstly, to find a school, and secondly, to fill in the school application form.','C',796.68],
    ['p3-mark-school-written-skills','t49',"Some newcomers don't really have the written skills in English or Chinese to fill in those long government forms.",'C',804.48],
    ['p3-mark-book-title','t51',"It's called An Immigrant's Song.",'U',827.07],
    ['p3-mark-book-bookstores','t53',"It's available in all major bookstores in Hong Kong.",'U',833.31],
    ['p3-mark-book-fun-day','t55','Yes, and of course, at the fun day at Kowloon Park on April 15th.','U',843.19]
  ].map(([id,turnId,text,kind,revealAt]) => Object.freeze({id,turnId,text,kind,revealAt}));

  const rawCues = [
    ['p3-cue-fun-day-place-date',436.15,439.79,'3-1','Fun Day details','Kowloon Park · 15 April','U','九龍公園 · 4 月 15 日','活動地點與日期要一起記下。'],
    ['p3-cue-fun-day-sunday',453.90,456.16,'3-1','Fun Day details','Sunday (not Saturday)','U','星期日（不是星期六）','錄音明確修正星期幾；不要保留主持人的二選一。'],
    ['p3-cue-fun-day-lucky-draw',460.49,464.15,'3-1','Fun Day details','Lucky draw','U','幸運抽獎','這是活動內容，不代表整段都與寫作任務直接有關。'],
    ['p3-cue-fun-day-cultures-meet',473.67,477.95,'3-1','Fun Day details','Chance for people from different cultures to meet','U','讓不同文化背景的人互相認識','這是同樂日的重要目的。'],
    ['p3-cue-fun-day-body-talk',488.61,494.49,'3-1','Fun Day details','Lionel gives a talk about body language','B','Lionel 主持身體語言講座','講座主題連到 Task B，但活動本身仍先記在同樂日欄。'],
    ['p3-cue-body-awareness',502.63,508.01,'3-2','Body language','We communicate with our bodies; become more aware','B','我們用身體溝通；要提高自覺','這是身體語言建議的總原則。'],
    ['p3-cue-body-eye-varies',511.25,523.17,'3-2','Body language','Eye contact varies most from country to country','B','眼神接觸的跨國差異最大','保留比較範圍：country to country。'],
    ['p3-cue-body-long-eye-multiple',524.92,538.04,'3-2','Body language','Long eye contact can have at least three meanings','B','長時間眼神接觸至少有三種意思','不要把任何單一意思寫成普遍規則。'],
    ['p3-cue-body-fight',541.33,545.65,'3-2','Body language','In some countries: may mean wanting to fight','B','在某些國家：可能表示想打架','保留限定詞 some countries。'],
    ['p3-cue-body-interest',550.87,562.63,'3-2','Body language','May show genuine interest in what the person says','B','可能表示真心留意對方所說的話','這是第二種可能意思。'],
    ['p3-cue-body-romantic',565.39,575.45,'3-2','Body language','May show romantic interest','B','可能表示愛慕之意','這是第三種可能意思。'],
    ['p3-cue-body-adapt',590.34,597.91,'3-2','Body language','Be aware of your own behaviour and adapt to the situation','B','留意自己的行為，並因應情況調整','這是可用的具體建議。'],
    ['p3-cue-lionel-singapore',619.01,625.29,'3-3','Lionel Chan','Born in Singapore; came to Hong Kong as a young man','U','生於新加坡；年輕時來港','主持人稍後承認原先以為他來自香港是錯的。'],
    ['p3-cue-lionel-social-worker',626.17,644.23,'3-3','Lionel Chan','Social worker in Hong Kong for about 10 years','U','在香港任社會工作者約十年','十年是約數，不要改成精確年期。'],
    ['p3-cue-barriers-list',666.53,679.13,'3-4','Communication barriers','Not necessarily unique to Hong Kong: noise, time, people not listening','A','未必香港獨有：噪音、時間不足、別人不聆聽','必須保留 not sure / 未必獨有的限定。'],
    ['p3-cue-barrier-definition',687.89,703.31,'3-4','Communication barriers','A barrier prevents communication; it stops something happening','A','障礙會妨礙溝通；阻止事情發生','這是 Task A 要求的 barrier 定義。'],
    ['p3-cue-noise-anger',724.32,734.78,'3-4','Communication barriers','Hong Kong can be very noisy; inability to communicate can cause anger','A','香港可以很嘈吵；無法溝通可令人憤怒','主持人的「生氣」是影響／感受例子。'],
    ['p3-cue-noise-stress',735.28,753.08,'3-4','Communication barriers','Research: noise significantly increases stress levels','A','研究指出：噪音會顯著增加壓力','保留 research 與 significantly，不要誇大成所有人的必然結果。'],
    ['p3-cue-newcomers-worldwide',764.50,777.78,'3-5','Practical difficulties newcomers to Hong Kong face','Newcomers come from many regions to start new lives','C','新來港人士來自多個地區，來港展開新生活','主持人只問「中國以外」；Lionel 的答案更廣。'],
    ['p3-cue-newcomers-need-help',778.60,781.68,'3-5','Practical difficulties newcomers to Hong Kong face','Some need help with practical difficulties','C','部分人士需要協助處理實際困難','保留 some，不能寫成所有新來港人士。'],
    ['p3-cue-school-finding',785.90,788.38,'3-5','Practical difficulties newcomers to Hong Kong face','Finding schools for their children','C','替子女找學校','這是第一個具體困難。'],
    ['p3-cue-school-two-difficulties',789.08,796.68,'3-5','Practical difficulties newcomers to Hong Kong face','Two difficulties: find a school; fill in the application form','C','兩個困難：找學校；填寫申請表','錄音明確列出 two difficulties。'],
    ['p3-cue-school-written-skills',797.52,804.48,'3-5','Practical difficulties newcomers to Hong Kong face','Some lack written English or Chinese for long forms','C','部分人士缺乏填寫冗長表格所需的中／英文書寫能力','保留 some，亦不要把口語能力混入。'],
    ['p3-cue-book-title',824.83,827.07,'3-6',"Lionel Chan's book ‘An Immigrant’s Song’","Title: An Immigrant's Song",'U','書名：《An Immigrant’s Song》','Data File 未把書本指定給 Task A／B／C，因此保持 ?。'],
    ['p3-cue-book-bookstores',829.63,833.31,'3-6',"Lionel Chan's book ‘An Immigrant’s Song’",'Available in all major Hong Kong bookstores','U','香港各大書店有售','major bookstores 比「所有書店」準確。'],
    ['p3-cue-book-fun-day',837.63,843.19,'3-6',"Lionel Chan's book ‘An Immigrant’s Song’",'Also available at the Fun Day, Kowloon Park, 15 April','U','亦可於 4 月 15 日九龍公園同樂日購買','這是另一購買地點，仍不等於 A／B／C 寫作內容。'],
    ['p3-cue-recording-close',843.33,858.45,null,'Recording close',null,'U',null,'聽完主持人的推薦、道別及感謝；這段不會產生筆記，作用是完整收結 Podcast。']
  ];

  const cues = rawCues.map((row, index) => {
    const [id,sourceStart,sourceEnd,fieldId,fieldLabel,note,task,noteZh,teaching] = row;
    const playbackStart = index === 0 ? SEGMENT_START : rawCues[index - 1][2];
    const turnIds = turns.filter(turn => turn.end >= sourceStart && turn.start <= sourceEnd).map(turn => turn.id);
    return Object.freeze({
      id,
      number:index + 1,
      playbackStart,
      sourceStart,
      sourceEnd,
      endpoint:sourceEnd,
      replayStart:Math.max(playbackStart, sourceStart - 1.1),
      fieldId,
      fieldLabel,
      note,
      noteZh,
      task,
      teaching,
      turnIds:Object.freeze(turnIds),
      exactQuote:turns.filter(turn => turnIds.includes(turn.id)).map(turn => turn.en).join(' '),
      confidence:'high',
      timingMethod:'Audited against the local 2012 Part B MP3 waveform and aligned English transcript.'
    });
  });

  const steps = [
    {id:'p3-orientation-note-sheet',kind:'orientation',title:'先看原生六欄筆記表',source:'Data File p.3',quote:'Listening note-taking sheet for podcast programme Bookmark',explanation:'Stage 3 只使用原卷的六個筆記欄。系統產生的答案會顯示在相應欄旁；你自行輸入的文字不會被覆寫。'},
    {id:'p3-orientation-player-controls',kind:'controls',title:'認識播放器、停點與逐字稿',source:'2012 Part B recording',quote:'Play continuously · pause at audited cues · replay from context',explanation:'正常播放會從目前位置繼續，抵達下一個答案停點才暫停。重播則由該答案前的完整語境開始。逐字稿可獨立捲動，播放不會搶走你的閱讀位置。'},
    ...cues.map(cue => ({id:cue.id,kind:'cue',cueId:cue.id,title:`停點 ${cue.number} · ${cue.fieldLabel}`,source:`Recording ${cue.sourceStart.toFixed(2)}–${cue.sourceEnd.toFixed(2)}s`,quote:cue.exactQuote,explanation:cue.teaching})),
    ...[
      ['p3-review-fun-day','3-1','Fun Day details','逐句覆核同樂日筆記','同樂日欄包含活動資料，但未由 2012 任務指示直接分配給 A、B 或 C；不要為了填滿任務色而猜測。'],
      ['p3-review-body-language','3-2','Body language','逐句覆核身體語言筆記','核對三種眼神接觸意思及 advice，保留 may、some countries、adapt 等限定。'],
      ['p3-review-lionel','3-3','Lionel Chan','逐句覆核 Lionel 背景','確認出生地是 Singapore，不是主持人原先誤以為的 Hong Kong；約十年不可改成精確十年。'],
      ['p3-review-barriers','3-4','Communication barriers','逐句覆核溝通障礙筆記','Task A 需要定義、香港生活相關障礙、影響／感受；錄音同時提醒這些障礙未必香港獨有。'],
      ['p3-review-practical','3-5','Practical difficulties newcomers to Hong Kong face','逐句覆核新來港人士困難','Task C 可用找學校、填申請表及書寫能力不足；保留 some，並只記錄音真正說過的內容。'],
      ['p3-review-book','3-6',"Lionel Chan's book ‘An Immigrant’s Song’",'逐句覆核書本資料','書名及購買地點屬錄音筆記，但 2012 Data File 沒有把書本分配給 A、B 或 C，所以使用 ?。']
    ].map(([id,fieldId,quote,title,explanation]) => ({id,kind:'review',fieldId,title,source:'Data File p.3 + transcript review',quote,explanation})),
    {id:'p3-verify-six-fields',kind:'verification',title:'核對六欄與修正項',source:'Data File p.3',quote:'Six authentic note fields · learner notes preserved',explanation:'逐欄檢查：系統筆記不可重複；學生文字保持原樣；星期日、新加坡、未必香港獨有、some newcomers 等修正與限定仍然可見。'},
    {id:'p3-stage-complete',kind:'complete',title:'Stage 3 完成',source:'2012 Part B recording + Data File p.3',quote:'Podcast listening and transcript review complete',explanation:'你已完成 26 個答案停點、1 個錄音收結停點、六欄逐字稿覆核及總檢查。可進入 Stage 4 逐句取證；在本步不會提前揭示 Data File 逐句答案。'}
  ].map((step,index,array) => Object.freeze({...step,index,total:array.length}));

  window.EDMUND_2012_B2_PODCAST = Object.freeze({
    version:'2012-b2-stage3-v2',
    sequenceVersion:2,
    storageKey:'edmund-paper3-2012-b2-super-curation-v1',
    audio:Object.freeze({
      url:AUDIO_URL,
      format:'audio/mpeg',
      fileDuration:879.990136,
      segmentStart:SEGMENT_START,
      segmentEnd:SEGMENT_END,
      segmentDuration:SEGMENT_END - SEGMENT_START,
      sha256:'6a4614b7cadbfc1952ba2012c83d033df28a40da0d4a360d7ddce7e356d471cb',
      provenance:'Exact local copy of Edmund neural-audio catalogue DSE 2012 Part B.mp3; local audit on 22 Nov 2026.'
    }),
    fields:Object.freeze([
      {id:'3-1',label:'Fun Day details',task:'U'},
      {id:'3-2',label:'Body language',task:'B'},
      {id:'3-3',label:'Lionel Chan',task:'U'},
      {id:'3-4',label:'Communication barriers',task:'A'},
      {id:'3-5',label:'Practical difficulties newcomers to Hong Kong face',task:'C'},
      {id:'3-6',label:"Lionel Chan's book ‘An Immigrant’s Song’",task:'U'}
    ].map(Object.freeze)),
    turns:Object.freeze(turns),
    transcriptMarks:Object.freeze(transcriptMarks),
    cues:Object.freeze(cues),
    steps:Object.freeze(steps),
    supportedRates:Object.freeze([0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3])
  });
})();
