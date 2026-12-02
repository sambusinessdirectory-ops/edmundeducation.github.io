(() => {
  'use strict';

  const unit = (task, id, modelUnitId, text, options = {}) => Object.freeze({
    id:`2021-writing-${task.toLowerCase()}-${id}`,
    task,
    kind:options.kind || 'focus-unit',
    modelUnitId,
    text,
    title:options.title || `Task ${task} · ${options.label || '範文單位'}`,
    instruction:options.instruction || '完整範文保持顯示；只聚焦目前的原文單位。',
    guidance:options.guidance || '先辨認內容功能，再看英文形式如何服務讀者、語氣與篇章位置。',
    completionRule:options.completionRule || '讀完目前單位、句式說明及其證據連結後前往下一步。',
    analysisId:options.analysisId || null,
    evidenceIds:Object.freeze(options.evidenceIds || []),
    contentHighlights:Object.freeze(options.contentHighlights || []),
    structureHighlights:Object.freeze(options.structureHighlights || [])
  });

  const A = [
    unit('A','subject','a-subject','Subject: Victoria Cup volunteer ball kids',{kind:'heading',label:'主旨',contentHighlights:['Victoria Cup volunteer ball kids']}),
    unit('A','salutation','a-salutation','Dear Mr Bayo,',{kind:'salutation',label:'稱呼'}),
    unit('A','purpose-thanks','a-purpose',"Thank you for offering Refugee Sanctuary's children as volunteer ball kids.",{label:'致謝',analysisId:'a-analysis-purpose',contentHighlights:["Refugee Sanctuary's children","volunteer ball kids"],structureHighlights:['Thank you for offering']}),
    unit('A','purpose-decision','a-purpose','After careful consideration, we have selected another charity.',{label:'交代決定',analysisId:'a-analysis-purpose',contentHighlights:['selected another charity'],structureHighlights:['After careful consideration']}),
    unit('A','rejection-language','a-rejection-reasons','Ball kids must communicate in spoken English and Cantonese when helping players and officials, but few children at the centre speak Cantonese.',{label:'拒絕原因一',analysisId:'a-analysis-but',contentHighlights:['spoken English and Cantonese','few children at the centre speak Cantonese'],structureHighlights:['must communicate','but'],evidenceIds:['2021-data-volunteer-notice-both-spoken-english-and-cantonese-required','2021-data-refugee-form-very-few-of-them-can-speak-cantonese']}),
    unit('A','rejection-age','a-rejection-reasons','They must also be at least 11 for safety reasons, while children stay at Refugee Sanctuary only until age 10.',{label:'拒絕原因二',analysisId:'a-analysis-while',contentHighlights:['at least 11','only until age 10'],structureHighlights:['must also be','while'],evidenceIds:['2021-data-committee-minutes-the-volunteer-ball-kids-should-be-at-least-11-years-old','2021-data-committee-minutes-the-committee-agreed','2021-data-refugee-form-the-refugee-children-stay-in-our-centre-up-until-the-age-of-10']}),
    unit('A','support-intent','a-support','We would still like to support you.',{label:'支援轉折',analysisId:'a-analysis-would-will',structureHighlights:['would still like to']}),
    unit('A','support-tickets','a-support','Events Horizon will provide 50 complimentary tournament tickets.',{label:'支援：門票',analysisId:'a-analysis-would-will',contentHighlights:['50 complimentary tournament tickets'],structureHighlights:['will provide'],evidenceIds:['2021-data-committee-minutes-sj-proposed-we-give-both-of-them-50-complimentary-tickets','2021-data-committee-minutes-all-agreed-that-this-would-be-a-nice-gesture']}),
    unit('A','support-lara','a-support','Lara Taranova will donate HK$500,000 to convert a room into the Lara Taranova Gym and will visit your centre during the tournament.',{label:'支援：捐款與探訪',analysisId:'a-analysis-parallel',contentHighlights:['HK$500,000','convert a room into the Lara Taranova Gym','visit your centre during the tournament'],structureHighlights:['will donate','and will visit'],evidenceIds:['2021-cue-charities-donate-both','2021-cue-charities-500000-each','2021-cue-charities-convert-room-gym','2021-cue-charities-lara-taranova-gym','2021-cue-charities-courtesy-visit']}),
    unit('A','closing-regret','a-closing','We regret that we cannot work together in this role and hope to cooperate in future.',{kind:'closing',label:'結語',analysisId:'a-analysis-close',structureHighlights:['regret that','and hope to']}),
    unit('A','closing-signoff','a-closing','Yours sincerely,\nNico Lin',{kind:'closing',label:'署名'})
  ];

  const B = [
    unit('B','salutation','b-salutation','Dear Sir/Madam,',{kind:'salutation',label:'稱呼'}),
    unit('B','purpose','b-purpose',"I am writing on behalf of Events Horizon in response to Ms Geeta Singh's letter about ticketing and spectator conduct at the Victoria Cup.",{label:'寫作目的',analysisId:'b-analysis-purpose',contentHighlights:['ticketing and spectator conduct at the Victoria Cup'],structureHighlights:['I am writing on behalf of','in response to']}),
    unit('B','sponsor-claim','b-sponsor-tickets','Ms Singh claimed that most tickets went to corporate sponsors, but only 12% were allocated to them.',{label:'投訴與更正',analysisId:'b-analysis-claim-correction',contentHighlights:['most tickets went to corporate sponsors','only 12% were allocated to them'],structureHighlights:['claimed that','but'],evidenceIds:['2021-data-singh-letter-last-year-the-majority-of-the-seats-were-reserved-for-corporate-sponsors','2021-data-committee-minutes-only-12-of-tickets-went-to-corporate-sponsors']}),
    unit('B','sponsor-empty','b-sponsor-tickets','She also objected to empty sponsor seats.',{label:'空置座位投訴',contentHighlights:['empty sponsor seats'],evidenceIds:['2021-data-singh-letter-a-good-number-of-these-corporate-sponsor-seats-are-invariably-left-empty','2021-data-singh-letter-because-they-don-t-show-up']}),
    unit('B','sponsor-rule','b-sponsor-tickets','This year, any corporate ticketholder who has not arrived within 60 minutes of the start of play will lose the seat.',{label:'座位新措施',analysisId:'b-analysis-relative',contentHighlights:['within 60 minutes of the start of play','lose the seat'],structureHighlights:['any corporate ticketholder who','will lose'],evidenceIds:['2021-data-committee-minutes-corporate-sponsor-ticketholders-should-lose-their-ticket','2021-data-committee-minutes-if-they-have-not-arrived-within-60-minutes-of-the-start-of-play','2021-data-committee-minutes-all-agreed-that-this-measure-would-be-harsh-but-fair']}),
    unit('B','real-concern','b-real-fans','Ms Singh was also concerned that genuine fans had struggled to obtain tickets.',{label:'真正球迷投訴',contentHighlights:['genuine fans had struggled to obtain tickets'],evidenceIds:['2021-data-singh-letter-real-fans-could-not-get-a-hold-of-tickets']}),
    unit('B','club-priority','b-real-fans','Members of local tennis clubs will therefore receive booking priority.',{label:'球會優先訂票',analysisId:'b-analysis-therefore',contentHighlights:['Members of local tennis clubs','booking priority'],structureHighlights:['will therefore receive'],evidenceIds:['2021-cue-tickets-local-club-priority']}),
    unit('B','fanzone-number','b-real-fans','Fanzone entrants will also receive ticket numbers;', {label:'Fanzone 號碼',contentHighlights:['Fanzone entrants','ticket numbers'],structureHighlights:['will also receive'],evidenceIds:['2021-data-phone-transcript-as-the-fans-enter-the-equivalent-of-your-fanzone','2021-data-phone-transcript-they-re-given-a-ticket-number-as-they-come-in']}),
    unit('B','fanzone-release','b-real-fans','once seats are confirmed empty, they will be offered to fans holding the lowest numbers.',{label:'空位分配程序',analysisId:'b-analysis-once-passive',contentHighlights:['seats are confirmed empty','fans holding the lowest numbers'],structureHighlights:['once','will be offered'],evidenceIds:['2021-data-phone-transcript-our-staff-keep-track-of-any-seats-that-are-not-claimed','2021-data-phone-transcript-it-s-confirmed-that-the-seats-won-t-be-occupied','2021-data-phone-transcript-release-them-to-the-fans-that-have-the-lowest-ticket-numbers','2021-data-committee-minutes-the-meeting-unanimously-accepted-the-proposal']}),
    unit('B','conduct-complaint','b-conduct','Ms Singh further complained that spectators talked during matches.',{label:'觀眾行為投訴',contentHighlights:['spectators talked during matches'],evidenceIds:['2021-data-singh-letter-these-people-end-up-talking-through-the-matches','2021-data-singh-letter-puts-players-off']}),
    unit('B','conduct-removal','b-conduct','We take this seriously: anyone who breaks the rules by talking during play will be removed from the venue.',{label:'違規處理',analysisId:'b-analysis-colon-relative',contentHighlights:['talking during play','removed from the venue'],structureHighlights:['We take this seriously:','anyone who','will be removed'],evidenceIds:['2021-cue-concerns-remove-noisy-fans']}),
    unit('B','conclusion-measures','b-conclusion','These measures will direct available seats to genuine fans and provide players with a less disruptive environment.',{label:'措施作用',analysisId:'b-analysis-parallel',structureHighlights:['will direct','and provide']}),
    unit('B','conclusion-hope','b-conclusion',"We hope they address Ms Singh's concerns and improve this year's tournament.",{label:'結語',structureHighlights:['We hope','and improve']}),
    unit('B','signoff','b-signoff','Yours faithfully,\nNico Lin\nEvents Horizon',{kind:'closing',label:'署名'})
  ];

  const C = [
    unit('C','subject','c-subject','Subject: Redesigning the Victoria Cup poster',{kind:'heading',label:'主旨',contentHighlights:['Redesigning the Victoria Cup poster']}),
    unit('C','salutation','c-salutation','Hi Alfred,',{kind:'salutation',label:'稱呼'}),
    unit('C','thanks','c-urgency',"Thanks for the PR Department's work on the Victoria Cup.",{label:'致謝'}),
    unit('C','urgency','c-urgency','We need to redesign the poster: 88% of online poll respondents considered it inappropriate, and Sportrite are considering withdrawing sponsorship.',{label:'重設原因與迫切性',analysisId:'c-analysis-colon',contentHighlights:['88% of online poll respondents considered it inappropriate','Sportrite are considering withdrawing sponsorship'],structureHighlights:['We need to redesign the poster:','and'],evidenceIds:['2021-data-bon-accord-no-88','2021-data-bon-accord-sportrite-are-considering-withdrawing-their-sponsorship-of-the-victoria-']}),
    unit('C','logo-slogan','c-urgency','The current poster omitted their logo and slogan, ‘follow your sporting dreams’; both must be added.',{label:'品牌缺漏',analysisId:'c-analysis-semicolon',contentHighlights:['logo and slogan','follow your sporting dreams'],structureHighlights:['; both','must be added'],evidenceIds:['2021-data-bon-accord-not-includ-the-sportrite-company-logo','2021-data-poster-visual-visual-element-sportrite-company-logo-absent-from-the-complete-poster','2021-data-bon-accord-not-includ-their-slogan-follow-your-sporting-dreams','2021-data-poster-visual-visual-element-follow-your-sporting-dreams-absent-from-the-complete-post']}),
    unit('C','player-focus','c-player-image',"It should promote the players' sporting talents and achievements rather than their appearance.",{label:'宣傳焦點',analysisId:'c-analysis-rather-than',contentHighlights:["players' sporting talents and achievements",'their appearance'],structureHighlights:['should promote','rather than'],evidenceIds:['2021-data-bon-accord-use-the-player-s-sporting-talents-and-achievements-to-promote-the-event','2021-data-bon-accord-not-their-appearance']}),
    unit('C','player-instructions','c-player-image',"Please feature Lara Taranova, the tournament's highest-ranked player, instead of Suzie Gilmour, and show Lara playing on court rather than posing like a model.",{label:'人物與圖片修正',analysisId:'c-analysis-parallel-imperative',contentHighlights:['Lara Taranova',"tournament's highest-ranked player",'Suzie Gilmour','Lara playing on court','posing like a model'],structureHighlights:['Please feature','instead of','and show','rather than'],evidenceIds:['2021-cue-advertising-lara-image','2021-cue-advertising-highest-ranking','2021-cue-advertising-replace-suzie','2021-data-bon-accord-the-poster-featured-an-image-of-suzie-gilmour','2021-data-bon-accord-we-requested-a-photo-of-the-player-in-action-on-the-tennis-court','2021-data-bon-accord-not-posing-like-some-sort-of-high-fashion-supermodel','2021-data-poster-visual-visual-element-posed-image-without-visible-tennis-action']}),
    unit('C','slogan-replace','c-slogan','We must also replace ‘Look like a woman, play like a man’.',{label:'更換原口號',contentHighlights:['Look like a woman, play like a man'],structureHighlights:['must also replace'],evidenceIds:['2021-data-summer-interview-the-slogan-look-like-a-woman-play-like-a-man','2021-data-poster-visual-visual-element-look-like-a-woman','2021-data-poster-visual-visual-element-play-like-a-man']}),
    unit('C','slogan-reasons','c-slogan','It tells women how to look and suggests female players should aspire to play like men.',{label:'口號問題',analysisId:'c-analysis-tells-suggests',contentHighlights:['women how to look','female players should aspire to play like men'],structureHighlights:['tells','and suggests'],evidenceIds:['2021-data-summer-interview-women-shouldn-t-feel-that-they-have-to-look-a-certain-way','2021-data-summer-interview-there-s-no-reason-why-women-tennis-players-should-aspire-to-play-like-me','2021-data-summer-interview-to-be-like-a-man']}),
    unit('C','slogan-alternative','c-slogan',"A message celebrating women's tennis would better reflect the tournament and Sportrite's aims.",{label:'替代方向',analysisId:'c-analysis-would',structureHighlights:["celebrating women's tennis",'would better reflect']}),
    unit('C','request','c-closing','Could you please prepare a revised version as soon as possible?',{kind:'closing',label:'行動要求',analysisId:'c-analysis-request',structureHighlights:['Could you please','as soon as possible']}),
    unit('C','discuss','c-closing','I am happy to discuss the details.',{kind:'closing',label:'合作結語',analysisId:'c-analysis-request',structureHighlights:['I am happy to']}),
    unit('C','signoff','c-closing','Best,\nNico',{kind:'closing',label:'署名'})
  ];

  const focusUnits = Object.freeze([...A,...B,...C]);
  const sourceCycle = focusStep => {
    const sequence = [focusStep];
    for (const [sourceIndex,evidenceId] of focusStep.evidenceIds.entries()) {
      const sourceNumber = sourceIndex + 1;
      sequence.push(Object.freeze({
        ...focusStep,
        id:`${focusStep.id}-source-${sourceNumber}`,
        kind:'source-visit',
        parentStepId:focusStep.id,
        evidenceId,
        evidenceIds:Object.freeze([evidenceId]),
        title:`Task ${focusStep.task} · 核對原文 ${sourceNumber}/${focusStep.evidenceIds.length}`,
        instruction:'原文會在可移動、可調整大小的視窗中顯示；navy 線只劃過本句實際使用的證據。',
        guidance:'核對完整語境、來源頁及精確原句；不要只看證據庫的摘要。',
        completionRule:'核對後按「下一步」關閉原文視窗，返回完整範文。'
      }));
      sequence.push(Object.freeze({
        ...focusStep,
        id:`${focusStep.id}-return-${sourceNumber}`,
        kind:'source-return',
        parentStepId:focusStep.id,
        evidenceId,
        evidenceIds:Object.freeze([]),
        title:`Task ${focusStep.task} · 返回範文 ${sourceNumber}/${focusStep.evidenceIds.length}`,
        instruction:'原文視窗已關閉；完整範文仍停留在本句，方便核對證據如何轉化成寫作內容。',
        guidance:'紅線表示證據庫內容已寫入範文；剛才原文上的 navy 線表示原始證據已被使用。',
        completionRule:sourceNumber < focusStep.evidenceIds.length ? '前往下一步，逐一核對本句的下一項原始證據。' : '本句的原始證據已核對完畢；前往下一個範文單位。'
      }));
    }
    return sequence;
  };
  const guidedUnits = focusUnits.flatMap(sourceCycle);
  const steps = [
    Object.freeze({id:'2021-writing-stage-introduction',task:'A',kind:'introduction',title:'Stage 5 · 三篇完整範文',instruction:'完整範文會一直顯示；之後每一步只聚焦一個原文單位。',guidance:'內容、句式與原始證據會在同一畫面核對。',completionRule:'閱讀說明後前往 Task A。'}),
    ...guidedUnits,
    Object.freeze({id:'2021-writing-stage-complete',task:'C',kind:'complete',title:'完成 2021 B2 Super Curation',instruction:'三篇完整範文、逐單位分析及證據連結均已走完。',guidance:'本步完成 Stage 5 及五個學習階段。',completionRule:'確認完成。',final:true})
  ].map((step,index,list) => Object.freeze({...step,index,total:list.length}));

  window.EDMUND_2021_B2_SUPER_CURATION_PART5_FLOW = Object.freeze({
    version:'2021-writing-flow-v4',
    stateVersion:'2021-writing-state-v3',
    focusUnits,
    steps:Object.freeze(steps)
  });
})();
