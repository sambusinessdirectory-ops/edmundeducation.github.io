(() => {
  'use strict';

  const recording = Object.freeze({
    id:'2021-dse-part-b',
    title:'2021 DSE Paper 3 Part B recording',
    url:'https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/public-audio-relay/DSE%20Listening%20-%20Recordings/DSE%202021%20Part%20B.mp3',
    format:'MP3 · MPEG Layer III · 44.1 kHz mono · 96 kbps',
    duration:849.488005,
    guidedStart:396.26,
    guidedEnd:826.63,
    guidedDuration:430.37,
    provenance:'EdmundEducation Paper 3 listening catalogue; public audio relay path DSE Listening - Recordings/DSE 2021 Part B.mp3',
    sha256:'714bd0af3ce1ca118b41f0f44a1059c2d502d021cf62744a4372c0c74cac463a',
    timingMethod:'Sentence timings come from the production 2021 transcript alignment and were checked against the actual MP3. Replay starts include a short lead-in before the answer phrase.',
    transcriptLanguage:'English with aligned Traditional Chinese learning translation',
    chineseTranscriptAvailable:true
  });

  const fields = Object.freeze([
    {id:'concerns', noteKey:'3-concerns', heading:'Concerns about Tournament and Special Arrangements', page:20, tasks:['B'], excluded:false, reviewTarget:'2021-turn-048'},
    {id:'tickets', noteKey:'3-tickets', heading:'Tickets', page:20, tasks:[], excluded:true, reviewTarget:'2021-turn-095'},
    {id:'activity-day', noteKey:'3-activity-day', heading:'Activity Day', page:20, tasks:[], excluded:true, reviewTarget:'2021-turn-102'},
    {id:'charities', noteKey:'3-charities', heading:'Charities', page:20, tasks:['A'], excluded:false, reviewTarget:'2021-turn-123'},
    {id:'advertising', noteKey:'3-advertising', heading:'Advertising', page:20, tasks:['C'], excluded:false, reviewTarget:'2021-turn-150'},
    {id:'contact-details', noteKey:'3-contacts', heading:'Contact Details', page:20, tasks:[], excluded:true, reviewTarget:'2021-turn-160'}
  ]);

  const cues = Object.freeze([
    {
      id:'2021-cue-concerns-eight-minute-breaks', number:1, field:'concerns', page:20,
      playbackStart:396.26, start:460.31, endpoint:477.07, replayStart:456.00,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-048',
      quote:'Well, players will be allowed eight minutes between games.',
      note:'Weather: 8-minute breaks between games', task:null, finalDecision:true,
      rejectedAlternatives:['The earlier wording only said “longer breaks”; the confirmed duration is eight minutes.'],
      explanation:'「longer」只屬未量化的安排；真正可寫入筆記的是 Anthony 最後確認的 8 minutes。',
      listenFor:'聽清楚球員每局之間獲准休息的確實分鐘數。', confidence:'high'
    },
    {
      id:'2021-cue-concerns-evening-matches', number:2, field:'concerns', page:20,
      playbackStart:477.07, start:479.59, endpoint:492.19, replayStart:478.50,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-053',
      quote:'All of our matches will be played in the evenings. So players can avoid the heat of the afternoon.',
      note:'All matches in evenings (avoid afternoon heat)', task:null, finalDecision:true,
      rejectedAlternatives:['Victor first asks whether Lara alone could play in the evening; Anthony expands this to all matches.'],
      explanation:'不要只記 Lara 的個別要求；最後安排涵蓋所有比賽，原因是避開下午炎熱。',
      listenFor:'分清楚最初的個別要求與最後涵蓋所有賽事的安排。', confidence:'high'
    },
    {
      id:'2021-cue-concerns-indoor-api-200', number:3, field:'concerns', page:20,
      playbackStart:492.19, start:523.55, endpoint:548.50, replayStart:522.00,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-072',
      quote:'But we’ll only use it if the API level is above 200.',
      note:'Indoor court only if API level > 200', task:null, finalDecision:true,
      rejectedAlternatives:['The indoor court is not the default venue; it is conditional on the API threshold.'],
      explanation:'室內場不是無條件使用；關鍵限制詞是 only if，門檻是 API above 200。',
      listenFor:'留意室內場的條件，而不是只抄「indoor court」。', confidence:'high'
    },
    {
      id:'2021-cue-concerns-remove-noisy-fans', number:4, field:'concerns', page:20,
      playbackStart:548.50, start:563.12, endpoint:598.82, replayStart:562.00,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-088',
      quote:'They will be removed from the venue.',
      note:'Remove fans who make noise during play', task:'B', finalDecision:true,
      rejectedAlternatives:['Lara’s complaint describes the problem; the usable Task B point is the committee’s response.'],
      explanation:'Task B 要回應投訴，所以筆記必須保存正式處理方法：比賽期間違反噪音規則的球迷會被逐離場地。',
      listenFor:'先辨認投訴，再捕捉主辦方已決定的回應。', confidence:'high'
    },
    {
      id:'2021-cue-tickets-local-club-priority', number:5, field:'tickets', page:20,
      playbackStart:598.82, start:605.96, endpoint:617.50, replayStart:604.50,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-095',
      quote:'The members of the local tennis clubs get priority in booking tickets. This will mean that real fans will get tickets.',
      note:'Local tennis-club members get priority booking so real fans get tickets', task:'B', finalDecision:true,
      rejectedAlternatives:['Stage 2 could not classify Tickets from the Boss Letter alone; this new recording evidence now supplies a Task B response.'],
      explanation:'這是 Stage 3 新證據：本地網球會會員優先訂票，目的在讓真正球迷取得門票；不可倒改 Stage 2 的 Boss-Letter-only 判斷。',
      listenFor:'聽清楚誰獲優先訂票，以及這項安排的目的。', confidence:'high'
    },
    {
      id:'2021-cue-activity-meet-and-teach', number:6, field:'activity-day', page:20,
      playbackStart:617.50, start:621.68, endpoint:635.60, replayStart:620.50,
      speaker:'Lara Terranova', transcriptTarget:'2021-turn-102',
      quote:'Yeah, I’d love to. It sounds fun.',
      note:'Tennis Activity Day: Lara meets and teaches young fans', task:null, finalDecision:true,
      rejectedAlternatives:['Anthony first phrases this as a request; Lara’s acceptance makes it final.'],
      explanation:'要把邀請內容與 Lara 的接受連起來：她會在 Tennis Activity Day 與年輕球迷見面並教導他們。',
      listenFor:'等到 Lara 明確接受，才把活動內容寫入筆記。', confidence:'high'
    },
    {
      id:'2021-cue-activity-ages-12-16', number:7, field:'activity-day', page:20,
      playbackStart:635.60, start:638.46, endpoint:650.56, replayStart:637.50,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-108',
      quote:'They have to be between 12 and 16.',
      note:'Participants: aged 12-16', task:null, finalDecision:true,
      rejectedAlternatives:['“Different families” is context; the answer is the children’s age requirement.'],
      explanation:'題目問參加者年齡；正確範圍是 12 至 16 歲，不要把 families 當成答案。',
      listenFor:'捕捉明確的最低與最高年齡。', confidence:'high'
    },
    {
      id:'2021-cue-activity-lara-selects', number:8, field:'activity-day', page:20,
      playbackStart:650.56, start:652.44, endpoint:664.12, replayStart:651.50,
      speaker:'Lara Terranova', transcriptTarget:'2021-turn-115',
      quote:'I’d be happy to do that.',
      note:'Lara will help select participants', task:null, finalDecision:true,
      rejectedAlternatives:['The organisers initially carry the selection responsibility; Lara then accepts the request to help.'],
      explanation:'Anthony 提出由 Lara 協助挑選；她明確答應後，才形成最後責任分工。',
      listenFor:'聽出「誰負責挑選」的最後承諾。', confidence:'high'
    },
    {
      id:'2021-cue-charities-donate-both', number:9, field:'charities', page:20,
      playbackStart:664.12, start:668.32, endpoint:684.84, replayStart:667.50,
      speaker:'Victor Laurent', transcriptTarget:'2021-turn-123',
      quote:'We’d like to go ahead with making the donation to both of them.',
      note:'Donation to both Refugee Sanctuary and Changing Young Lives', task:'A', finalDecision:true,
      rejectedAlternatives:['Task A’s volunteer selection concerns one charity, but the donation decision covers both charities.'],
      explanation:'不要把義務球童的遴選結果套進捐款：錄音明確說兩間慈善機構都會收到捐款。',
      listenFor:'分開「義務球童選擇」與「捐款對象」。', confidence:'high'
    },
    {
      id:'2021-cue-charities-500000-each', number:10, field:'charities', page:20,
      playbackStart:684.84, start:700.16, endpoint:707.28, replayStart:699.00,
      speaker:'Victor Laurent', transcriptTarget:'2021-turn-130',
      quote:'It would be half a million Hong Kong dollars to each charity.',
      note:'HK$500,000 to each charity', task:'A', finalDecision:true,
      rejectedAlternatives:['Half a million is per charity, not a total to be divided between them.'],
      explanation:'each charity 是關鍵：每間各得港幣五十萬元。',
      listenFor:'留意金額單位與 each 所限定的分配方式。', confidence:'high'
    },
    {
      id:'2021-cue-charities-convert-room-gym', number:11, field:'charities', page:20,
      playbackStart:707.28, start:707.76, endpoint:712.72, replayStart:706.80,
      speaker:'Victor Laurent', transcriptTarget:'2021-turn-132',
      quote:'To convert one of their rooms into a gym.',
      note:'Condition: convert one room into a gym', task:'A', finalDecision:true,
      rejectedAlternatives:['The donation is conditional; the gym conversion cannot be omitted.'],
      explanation:'這不是額外背景，而是捐款條件：機構要把其中一個房間改建成健身室。',
      listenFor:'找出 on the condition that 後面的要求。', confidence:'high'
    },
    {
      id:'2021-cue-charities-lara-taranova-gym', number:12, field:'charities', page:20,
      playbackStart:712.72, start:718.72, endpoint:726.24, replayStart:718.00,
      speaker:'Victor Laurent', transcriptTarget:'2021-turn-135',
      quote:'The gym is to be called the Lara Terranova Gym.',
      note:'Gym name: Lara Taranova Gym', task:'A', finalDecision:true,
      rejectedAlternatives:['The production transcript spells the surname “Terranova”; the printed 2021 Data File canonical spelling is “Taranova”.'],
      explanation:'逐字稿的自動轉寫拼作 Terranova；筆記跟隨原卷印刷姓名，統一寫 Lara Taranova Gym。',
      listenFor:'確認健身室名稱，並按原卷統一人名拼法。', confidence:'high'
    },
    {
      id:'2021-cue-charities-courtesy-visit', number:13, field:'charities', page:20,
      playbackStart:726.24, start:729.50, endpoint:740.78, replayStart:728.50,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-142',
      quote:'Please go ahead and organise that.',
      note:'Lara will make a short courtesy visit during the tournament', task:'A', finalDecision:true,
      rejectedAlternatives:['Victor proposes the visit; Lara agrees and Anthony authorises the arrangement.'],
      explanation:'要等到 Lara 同意及 Anthony 批准，才可把 tournament 期間的短暫禮節性探訪視為最後安排。',
      listenFor:'把建議、Lara 接受及主辦方批准串連起來。', confidence:'high'
    },
    {
      id:'2021-cue-advertising-lara-image', number:14, field:'advertising', page:20,
      playbackStart:740.78, start:756.44, endpoint:765.84, replayStart:755.40,
      speaker:'Lara Terranova', transcriptTarget:'2021-turn-150',
      quote:'My image would appear on the advert for the event.',
      note:"Use Lara Taranova's image on the advert", task:'C', finalDecision:true,
      rejectedAlternatives:['The existing advert does not honour the sponsor’s agreed image placement.'],
      explanation:'海報要重設的第一個直接原因，是贊助商已告知 Lara 她的肖像會出現在廣告上。',
      listenFor:'找出 Lara 對原廣告安排的具體期望。', confidence:'high'
    },
    {
      id:'2021-cue-advertising-highest-ranking', number:15, field:'advertising', page:20,
      playbackStart:765.84, start:766.18, endpoint:773.92, replayStart:765.40,
      speaker:'Lara Terranova', transcriptTarget:'2021-turn-152',
      quote:'The highest ranking player should therefore be on the poster.',
      note:'Reason: Lara is the highest-ranking player taking part', task:'C', finalDecision:true,
      rejectedAlternatives:['This is not a general preference; Lara links the poster rule to her ranking in this tournament.'],
      explanation:'理由鏈是：Lara 是參賽球員中排名最高者，因此海報理應使用她。',
      listenFor:'把「排名事實」與「海報應展示誰」連起來。', confidence:'high'
    },
    {
      id:'2021-cue-advertising-replace-suzie', number:16, field:'advertising', page:20,
      playbackStart:773.92, start:774.72, endpoint:789.32, replayStart:773.70,
      speaker:'Lara Terranova / Anthony Au', transcriptTarget:'2021-turn-156',
      quote:'That certainly isn’t Suzy Gilmore. ... I’ll pass on your message to the PR department.',
      note:'Replace Suzie Gilmour with Lara Taranova on the poster', task:'C', finalDecision:true,
      rejectedAlternatives:['The current poster uses Suzie Gilmour. Production ASR writes “Suzy Gilmore”; the printed source supplies the canonical spelling.'],
      explanation:'Lara 指出現有海報人物錯誤；Anthony 承諾把訊息交給公關部。筆記用原卷拼法 Suzie Gilmour／Lara Taranova。',
      listenFor:'辨認現有錯誤人物，以及 Anthony 的最後跟進承諾。', confidence:'high'
    },
    {
      id:'2021-cue-contact-player-inquiries', number:17, field:'contact-details', page:20,
      playbackStart:789.32, start:793.00, endpoint:801.04, replayStart:792.00,
      speaker:'Anthony Au', transcriptTarget:'2021-turn-160',
      quote:'We have a new number for all player inquiries.',
      note:'New phone number for player enquiries', task:null, finalDecision:true,
      rejectedAlternatives:['The number is specifically for player enquiries, not a general public hotline.'],
      explanation:'先記清用途，避免把下一個電話號碼誤標為公開票務或一般查詢。',
      listenFor:'在號碼之前先捕捉它服務的查詢對象。', confidence:'high'
    },
    {
      id:'2021-cue-contact-number', number:18, field:'contact-details', page:20,
      playbackStart:801.04, start:803.52, endpoint:817.48, replayStart:802.50,
      speaker:'Anthony Au / Victor Laurent', transcriptTarget:'2021-turn-161', confirmationTarget:'2021-turn-164',
      quote:'It’s 00852 1747 3562.',
      note:'00852 1747 3562', task:null, finalDecision:true,
      rejectedAlternatives:['Victor repeats the number and Anthony confirms it; use the confirmed sequence only.'],
      explanation:'電話號碼在重複及 Anthony 確認後才鎖定；分組保存為 00852 1747 3562。',
      listenFor:'逐組核對號碼，並等到重複確認。', confidence:'high'
    }
  ].map(item => Object.freeze(item)));

  const guidedSteps = [
    {id:'2021-podcast-note-sheet-orientation', kind:'orientation', title:'先認清六個原裝筆記分欄'},
    {id:'2021-podcast-controls-introduction', kind:'controls', title:'分清楚「播放」與「重播本段」'},
    ...cues.map(cue => ({id:cue.id, kind:'cue', cueId:cue.id, title:`Cue ${cue.number} · ${cue.listenFor}`})),
    {id:'2021-podcast-final-note-sheet-verification', kind:'verification', title:'完成最後錄音片段並核對六個分欄', requiresClosing:true},
  ];
  const transcriptReviewSteps = Array.from({length:144}, (_,offset) => {
    const number = offset + 25;
    const turnId = `2021-turn-${String(number).padStart(3, '0')}`;
    return {id:`2021-transcript-review-${String(number).padStart(3, '0')}`, kind:'transcript', turnId, turnNumber:number, title:`逐句核對 · 第 ${number - 24} 句`};
  });
  const steps = [
    ...guidedSteps,
    ...transcriptReviewSteps,
    {id:'2021-podcast-stage-complete', kind:'complete', title:'Stage 3 完成：保留筆記及逐字稿判斷', final:true}
  ].map((item,index,array) => Object.freeze({...item,index,total:array.length}));

  window.EDMUND_2021_B2_SUPER_CURATION_PART3 = Object.freeze({
    version:'2021-b2-podcast-v2-complete-manual-contract',
    stateVersion:'2021-b2-podcast-state-v2',
    recording,
    fields,
    cues,
    stops:Object.freeze([...cues.map(cue => Object.freeze({id:cue.id, number:cue.number, endpoint:cue.endpoint, cueId:cue.id})), Object.freeze({id:'2021-recording-end', number:19, endpoint:recording.guidedEnd, closing:true})]),
    steps:Object.freeze(steps),
    timingUncertainties:Object.freeze([]),
    audioCurrentTimePersistence:'Audio currentTime is intentionally not persisted. Reload restores the stable Stage 3 step and heard/generated state, positions the recording at that step’s safe playback start, and never autoplays.'
  });
})();
