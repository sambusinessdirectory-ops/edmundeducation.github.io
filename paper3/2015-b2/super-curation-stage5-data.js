(() => {
  'use strict';

  const tasks = {
    A: {
      examTask: 8,
      label: 'Task A · Email to Ultimatum Products',
      genre: 'Business enquiry email',
      writer: 'Starsky Chung, Administrative Officer at North Star Artists',
      reader: 'Daniella Wong, Products Department, Ultimatum Products',
      purpose: 'Specify the merchandise required for Bubblegum’s Asian tour, supply the manufacturer’s requested details and ask for a quotation.',
      wordTarget: 120,
      sources: ['Boss letter, Data File p.4', 'Ultimatum Products information page, Data File p.4', 'Bubblegum MyFace page, Data File p.5', 'Skype conference and listening notes, Data File p.3'],
      contentRequirements: [
        'State the event: Bubblegum’s forthcoming Hong Kong and Asian tour.',
        'Name the selected products and give the fan-requested design details.',
        'Request at least 20,000 of each item, ready by the beginning of May.',
        'Ask for a quotation and invite advice on other suitable products.'
      ],
      restrictions: ['Select popular items; reject unpopular lipstick and crisps.', 'Use T-shirts, not caps or hoodies.', 'Temporary tattoos are acceptable only from the trusted manufacturer.', 'Do not copy fan comments or their punctuation verbatim.'],
      organization: ['Subject line', 'Purpose and event', 'Products and design specifications', 'Quantity and deadline', 'Quotation request and courteous close'],
      signOff: 'Yours sincerely,\nStarsky Chung\nAdministrative Officer, North Star Artists',
      evidenceIds: [
        '2015-data-bubblegum-myface-bubblegum-soft-toy-animals',
        '2015-data-bubblegum-myface-let-s-have-bubblegum-tattoos',
        '2015-data-bubblegum-myface-bubblegum-key-chains',
        '2015-data-bubblegum-myface-in-different-colours',
        '2015-data-bubblegum-myface-love-teddy-bears',
        '2015-data-bubblegum-myface-also-pandas',
        '2015-data-bubblegum-myface-have-bubblegum-logo',
        '2015-data-bubblegum-myface-on-belly',
        '2015-data-bubblegum-myface-metal',
        '2015-data-bubblegum-myface-not-plastic'
      ],
      listeningCueIds: ['merchandise-quantity', 'merchandise-deadline', 'merchandise-shirts', 'merchandise-tattoos', 'merchandise-flags', 'merchandise-flag-design', 'merchandise-myface'],
      answerFields: ['[id="2015-b2-11-response"]', '[id="2015-b2-12-continuation"]'],
      subjectField: '[data-note="11-subject"]'
    },
    B: {
      examTask: 9,
      label: 'Task B · Email to The Peak Sky Deck',
      genre: 'Persuasive business email',
      writer: 'Starsky Chung, Administrative Officer at North Star Artists',
      reader: 'Anca Ma, Manager of The Peak Sky Deck',
      purpose: 'Answer the manager’s questions and operational concerns and persuade her to approve the 19 May music-video shoot.',
      wordTarget: 180,
      sources: ['Boss letter and Anca Ma email, Data File pp.4 and 6', 'Hong Kong Economic Times, Data File p.7', 'Skype chat, Data File p.8', 'Equipment email, Data File p.9', 'Skype conference and listening notes, Data File p.3'],
      contentRequirements: [
        'Explain why The Peak Sky Deck fits the “Around the World with You” landmark concept.',
        'Explain how music-video exposure could benefit The Peak and Hong Kong tourism.',
        'Address disruption and security: secrecy, no social posts, midnight filming after business hours, six-hour duration and closure request.',
        'Explain the quiet playback arrangement and list every item over 40 kg: the 60 kg camera crane and 45 kg lights with stands.',
        'Ask for approval for filming on 19 May.'
      ],
      restrictions: ['The venue has not approved the request.', 'Do not use the New York requirement for 100 extra guards as the Hong Kong plan.', 'Only items over 40 kg belong in the heavy-equipment answer.', 'Do not invent percentages for the unlabelled pie chart.'],
      organization: ['Subject line', 'Purpose and requested date', 'Why this landmark and public benefit', 'Operations and security safeguards', 'Heavy equipment', 'Approval request and courteous close'],
      signOff: 'Yours sincerely,\nStarsky Chung\nAdministrative Officer, North Star Artists',
      evidenceIds: [
        '2015-data-anca-email-filming-a-video-at-peak-sky-deck',
        '2015-data-anca-email-date-would-be-may-19',
        '2015-data-hket-article-hong-kong-is-still-not-on-map',
        '2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport',
        '2015-data-hket-article-peak-sky-deck-recognition-row',
        '2015-data-hket-article-statue-of-liberty-recognition-row',
        '2015-data-hket-article-great-wall-recognition-row',
        '2015-data-hket-article-from-usa-and-europe',
        '2015-data-hket-article-visiting-landmarks-is-largest',
        '2015-data-skype-chat-they-haven-t-committed-yet',
        '2015-data-skype-chat-it-ll-all-be-very-secret',
        '2015-data-skype-chat-no-one-will-know-apart-from-us',
        '2015-data-skype-chat-no-tweets-no-facebook',
        '2015-data-skype-chat-all-these-fans-turning-up',
        '2015-data-skype-chat-close-off-whole-building',
        '2015-data-skype-chat-from-midnight-after-business-hours',
        '2015-data-skype-chat-only-take-six-hours',
        '2015-data-equipment-email-camera-crane-60-kg',
        '2015-data-equipment-email-lights-with-stands-45-kg'
      ],
      listeningCueIds: ['video-song', 'video-concept', 'video-location', 'video-quiet'],
      answerFields: ['[id="2015-b2-13-response"]', '[id="2015-b2-14-continuation"]'],
      subjectField: '[data-note="13-subject"]'
    },
    C: {
      examTask: 10,
      label: 'Task C · Article for Hong Kong fans',
      genre: 'Factual website article',
      writer: 'Starsky Chung, writing on behalf of North Star Artists',
      reader: 'Hong Kong fans of Bubblegum',
      purpose: 'Respond factually to negative publicity about Mark Nelson and place the incident in the wider context of paparazzi conduct.',
      wordTarget: 200,
      sources: ['Boss letter, Data File p.4', 'Skype chat, Data File p.8', 'Gossip Week article, Data File p.9', 'UK news transcript, Data File p.10'],
      contentRequirements: [
        'Briefly summarize the Notting Hill incident and attribute Gossip Week’s allegations.',
        'Respond with Mark’s account and the observable contradiction in King’s claimed inability to walk.',
        'Briefly describe the Bernie Lee and Donna Rae incidents.',
        'Use neutral factual language and paraphrase every source.'
      ],
      restrictions: ['Do not quote directly.', 'Do not present allegations or Malcolm’s character opinion as independently proven fact.', 'Do not turn the article into alternating “he said, she said” quotations.', 'Avoid the magazine’s loaded nicknames and sensational language.'],
      organization: ['Informative headline', 'Brief incident summary', 'Evidence-based response to the claim', 'Two similar incidents', 'Measured conclusion'],
      signOff: 'No email sign-off; use an informative article ending.',
      evidenceIds: [
        '2015-data-skype-chat-mark-s-a-good-kid',
        '2015-data-skype-chat-gentle-as-a-lamb',
        '2015-data-skype-chat-never-done-anything-like-this',
        '2015-data-gossip-week-mad-mark',
        '2015-data-gossip-week-according-to-ruari-king',
        '2015-data-gossip-week-went-for-him-like-a-vicious-animal',
        '2015-data-gossip-week-yesterday',
        '2015-data-gossip-week-i-was-down-in-notting-hill',
        '2015-data-gossip-week-he-went-crazy',
        '2015-data-gossip-week-pushed-me-over',
        '2015-data-gossip-week-real-serious-injuries',
        '2015-data-gossip-week-violent-people-like-him-are-a-danger',
        '2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk',
        '2015-data-uk-news-transcript-bernie-lee-is-still-recovering',
        '2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi',
        '2015-data-uk-news-transcript-pushed-camera-into-my-face',
        '2015-data-uk-news-transcript-cuts-my-nose-with-camera',
        '2015-data-uk-news-transcript-donna-rae-felt-so-threatened',
        '2015-data-uk-news-transcript-followed-late-at-night',
        '2015-data-uk-news-transcript-called-us-on-several-occasions',
        '2015-data-uk-news-transcript-i-felt-i-needed-protection',
        '2015-data-uk-news-transcript-walkin-near-my-home',
        '2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile',
        '2015-data-uk-news-transcript-he-falls-over',
        '2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards',
        '2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over',
        '2015-data-uk-news-transcript-try-to-help-him-up',
        '2015-data-uk-news-transcript-back-on-his-feet',
        '2015-data-uk-news-transcript-runnin-around-and-takin-pictures'
      ],
      listeningCueIds: [],
      answerFields: ['[id="2015-b2-15-response"]', '[id="2015-b2-16-continuation"]'],
      subjectField: null
    }
  };

  const preparation = {
    A: [
      ['plan', '寫自己的提綱', '只寫關鍵詞和段落功能；不要複製證據庫整句。'],
      ['draft-check', '檢視自己的草稿', '可自行決定是否先寫草稿；Full-Marks-Target 範文可直接查看。']
    ],
    B: [
      ['plan', '寫自己的提綱', '每個經理問題配一項證據和一句回應，不抄整段來源。'],
      ['draft-check', '檢視自己的草稿', '可自行決定是否先寫草稿；Full-Marks-Target 範文可直接查看。']
    ],
    C: [
      ['plan', '寫自己的提綱', '先把口語和煽情語轉成中性摘要，再組織段落。'],
      ['draft-check', '檢視自己的草稿', '可自行決定是否先寫草稿；Full-Marks-Target 範文可直接查看。']
    ]
  };

  const checklists = {
    A: [
      ['recipient', '收件人是 Daniella Wong，並有合適 subject。'],
      ['event', '解釋商品用於 Bubblegum 的香港／亞洲巡演。'],
      ['products', '只列已確認商品：彩色 T-shirts、暫時性紋身、紀念旗、毛公仔和金屬鎖匙扣。'],
      ['design', '寫出公仔款式／logo 位置、旗幟和鎖匙扣物料等基本設計。'],
      ['quantity-deadline', '寫 at least 20,000 each 及 beginning of May。'],
      ['quote', '明確索取 quotation。'],
      ['tone-length', '商務電郵語氣，約 120 字。']
    ],
    B: [
      ['recipient', '收件人是 Anca Ma，並有合適 subject。'],
      ['date-concept', '寫 19 May、歌曲及世界地標概念，並說明為何選 The Peak。'],
      ['benefit', '用 27% 辨認率和旅客喜愛地標說明曝光價值；不發明圖表百分比。'],
      ['security', '寫保密及不在社交媒體披露位置。'],
      ['operations', '寫 after business hours、midnight–6 a.m.、six hours、closure 及 small CD player/miming。'],
      ['equipment', '只列 camera crane 60 kg 和 lights with stands 45 kg。'],
      ['approval', '保持 request 尚待批准，並禮貌請求 approval。'],
      ['tone-length', '有說服力的商務電郵，約 180 字。']
    ],
    C: [
      ['headline', '有資訊性標題，不用 “Mad Mark” 等煽情稱呼。'],
      ['summary', '簡述 13 March、Notting Hill、Ruari King 及雜誌指控。'],
      ['attribution', '所有未證實 claims 都有來源歸屬。'],
      ['response', '寫 Mark 所述倒行、跌倒、幫忙及其後繼續拍照的矛盾。'],
      ['similar-one', '簡述 Bernie Lee 被相機割傷鼻子及取消翌日拍攝。'],
      ['similar-two', '簡述 Donna Rae 深夜被跟蹤並多次求助警方。'],
      ['paraphrase', '沒有直接引語、口語縮寫或逐句 “he said, she said”。'],
      ['tone-length', '網站文章 factual、克制，約 200 字。']
    ]
  };

  // Canonical student-facing models supplied in
  // 2015_B2_Full_Marks_Target_Model_Essays.md (Version 1.0, 12 Nov 2026).
  // Model wording is preserved exactly; the additional unit metadata only
  // supports the source/structure walkthrough.
  const models = {
    A: {
      title: 'Subject: Quotation for Bubblegum Asian Tour Merchandise',
      units: [
        ['Dear Ms Wong,', '使用指定收件人的正式稱呼。', 'Dear + title + surname', []],
        ['I am writing on behalf of North Star Artists to enquire about merchandise for Bubblegum’s Asian tour. We require at least 20,000 of each item, all ready by the beginning of May:', '首段交代機構、查詢目的、數量和期限。', 'I am writing on behalf of … to enquire about …', ['cue:merchandise-quantity', 'cue:merchandise-deadline']],
        ['- Bubblegum T-shirts in different colours;', '保留 canonical 商品及顏色規格。', 'list item + design detail', ['cue:merchandise-shirts', '2015-data-bubblegum-myface-in-different-colours']],
        ['- souvenir Hong Kong flags bearing the name “Bubblegum”;', '保留旗幟類型和印字規格。', 'item + bearing + design', ['cue:merchandise-flags', 'cue:merchandise-flag-design']],
        ['- Bubblegum temporary tattoos;', '保留錄音確認的 temporary tattoos。', 'concise list item', ['cue:merchandise-tattoos']],
        ['- soft toys, including teddy bears and pandas, with the Bubblegum logo printed on their bellies; and', '把毛公仔款式和 logo 位置合併成一項規格。', 'including …, with …', ['2015-data-bubblegum-myface-bubblegum-soft-toy-animals', '2015-data-bubblegum-myface-love-teddy-bears', '2015-data-bubblegum-myface-also-pandas', '2015-data-bubblegum-myface-have-bubblegum-logo', '2015-data-bubblegum-myface-on-belly']],
        ['- metal, not plastic, keychains bearing the Bubblegum logo.', '保留鎖匙扣材質修正和 logo。', 'A, not B, + item', ['2015-data-bubblegum-myface-bubblegum-key-chains', '2015-data-bubblegum-myface-metal', '2015-data-bubblegum-myface-not-plastic', '2015-data-bubblegum-myface-have-bubblegum-logo']],
        ['The items will be sold as tour souvenirs. Could you please provide us with a quotation for this order?', '結尾交代用途並明確索取報價。', 'Could you please provide us with …?', []],
        ['Yours sincerely,\nStarsky Chung\nAdministrative Officer\nNorth Star Artists', '保留 canonical 正式結語和四行署名。', 'Yours sincerely', []]
      ]
    },
    B: {
      title: 'Subject: Bubblegum filming at the Peak Sky Deck on 19 May',
      units: [
        ['Dear Ms Ma,', '回覆已知姓名的場地經理。', 'Dear + title + surname', []],
        ['Further to your reply, this concerns our 19 May filming request.', '承接對方回覆並識別既有申請。', 'Further to your reply, …', ['2015-data-anca-email-filming-a-video-at-peak-sky-deck', '2015-data-anca-email-date-would-be-may-19']],
        ['The video for “Around the World with You” will show famous landmarks worldwide, so the Peak is an ideal Hong Kong location.', '把歌曲、世界地標概念和選址連成因果。', '…, so …', ['cue:video-song', 'cue:video-concept', 'cue:video-location']],
        ['Only 27% of international travellers surveyed while transiting through Hong Kong airport recognised the Peak.', '保留調查人口、情境和 27% 辨認率。', 'Only X% of … surveyed …', ['2015-data-hket-article-international-tourists-transiting-through-hong-kong-s-airport', '2015-data-hket-article-peak-sky-deck-recognition-row']],
        ['Because landmarks seen in television, films and music videos are widely recognised, the video could raise its profile.', '以其他地標的媒體辨識來源支持預期曝光效益。', 'Because …, … could …', ['2015-data-hket-article-statue-of-liberty-recognition-row', '2015-data-hket-article-great-wall-recognition-row']],
        ['Visiting landmarks was also the most enjoyed activity among surveyed travellers from the USA and Europe, so this exposure could attract more of them to Hong Kong.', '把旅客興趣證據連到香港旅遊效益。', '…, so this could …', ['2015-data-hket-article-from-usa-and-europe', '2015-data-hket-article-visiting-landmarks-is-largest']],
        ['We would need the whole Sky Deck building closed after business hours, from midnight to 6 a.m.; the shoot should take only six hours.', '完整交代關閉、非營業時間和六小時安排。', 'We would need …; … should …', ['2015-data-skype-chat-close-off-whole-building', '2015-data-skype-chat-from-midnight-after-business-hours', '2015-data-skype-chat-only-take-six-hours']],
        ['The only heavy items are an approximately 60 kg camera crane and 45 kg lights with stands.', '只列兩件超過 40 kg 的器材。', 'The only heavy items are …', ['2015-data-equipment-email-camera-crane-60-kg', '2015-data-equipment-email-lights-with-stands-45-kg']],
        ['Filming will be quiet: we will use only a small CD player, and the band will mime to it.', '保留 canonical 安靜播放安排。', 'X will be …: we will …', ['cue:video-quiet']],
        ['We will keep the location strictly confidential: only the production team will know it, with no social-media posts, so no fans will gather.', '把保密、團隊知情、禁止社交媒體和避免歌迷聚集連成完整保障。', 'We will …: only …, with no …, so …', ['2015-data-skype-chat-it-ll-all-be-very-secret', '2015-data-skype-chat-no-one-will-know-apart-from-us', '2015-data-skype-chat-no-tweets-no-facebook', '2015-data-skype-chat-all-these-fans-turning-up']],
        ['We would be grateful for the board’s approval.', '結尾保持尚待董事會批准。', 'We would be grateful for …', ['2015-data-skype-chat-they-haven-t-committed-yet']],
        ['Yours sincerely,\nStarsky Chung\nNorth Star Artists', '保留 canonical 正式結語和署名。', 'Yours sincerely', []]
      ]
    },
    C: {
      title: 'What Happened in Notting Hill? The Claims and Mark’s Account',
      units: [
        ['On 13 March, Bubblegum’s Mark Nelson was walking near his home in Notting Hill, London, while talking to his girlfriend on his mobile phone when he encountered photographer Ruari King.', '首段中性概述日期、地點、人物和相遇情境。', 'On + date, … while … when …', ['2015-data-gossip-week-yesterday', '2015-data-gossip-week-i-was-down-in-notting-hill', '2015-data-uk-news-transcript-walkin-near-my-home', '2015-data-uk-news-transcript-chat-to-my-girlfriend-on-my-mobile']],
        ['The available accounts give sharply different versions of what happened next.', '用中性過渡標示兩個版本。', 'The available accounts give … versions …', []],
        ['Gossip Week claimed that Mark pushed King over. Mark, however, said King tripped while walking backwards, taking photographs and not looking where he was going. Mark also said that he tried to help King to his feet.', '清楚歸屬雜誌指控和 Mark 的不同版本。', 'X claimed …; Y, however, said …', ['2015-data-gossip-week-according-to-ruari-king', '2015-data-gossip-week-pushed-me-over', '2015-data-uk-news-transcript-he-falls-over', '2015-data-uk-news-transcript-wasn-t-looking-walkin-backwards', '2015-data-uk-news-transcript-of-course-he-s-goin-to-trip-over', '2015-data-uk-news-transcript-try-to-help-him-up']],
        ['King claimed that he was seriously injured and unable to walk. In contrast, Mark said King got back on his feet and continued moving around taking photographs.', '把傷勢 claim 和其後行為並列比較。', 'X claimed … In contrast, Y said …', ['2015-data-gossip-week-real-serious-injuries', '2015-data-gossip-week-my-legs-are-so-sore-that-i-can-t-walk', '2015-data-uk-news-transcript-back-on-his-feet', '2015-data-uk-news-transcript-runnin-around-and-takin-pictures']],
        ['The magazine also portrayed Mark as violent and dangerous. Malcolm Parker described him as gentle and said that he had never behaved violently like this before.', '保留雜誌描寫和 Malcolm character evidence 的來源歸屬。', 'X portrayed …; Y described …', ['2015-data-gossip-week-violent-people-like-him-are-a-danger', '2015-data-skype-chat-gentle-as-a-lamb', '2015-data-skype-chat-never-done-anything-like-this']],
        ['Other celebrities have reported troubling encounters with photographers. Singer Donna Rae was followed late at night, felt threatened and contacted the police several times for protection.', '轉入相似事件並完整交代 Donna Rae。', 'Other … have reported …', ['2015-data-uk-news-transcript-violent-incidents-involving-celebrities-and-paparazzi', '2015-data-uk-news-transcript-donna-rae-felt-so-threatened', '2015-data-uk-news-transcript-followed-late-at-night', '2015-data-uk-news-transcript-called-us-on-several-occasions', '2015-data-uk-news-transcript-i-felt-i-needed-protection']],
        ['Actor Bernie Lee was injured when a photographer pushed a camera into his face, cutting his nose.', '以最後一句精簡交代 Bernie Lee 事件。', 'X was injured when …, cutting …', ['2015-data-uk-news-transcript-bernie-lee-is-still-recovering', '2015-data-uk-news-transcript-pushed-camera-into-my-face', '2015-data-uk-news-transcript-cuts-my-nose-with-camera']]
      ]
    }
  };

  window.EDMUND_2015_B2_STAGE5 = Object.freeze({
    version: '2015-b2-stage5-v2',
    storageKey: 'edmund-paper3-2015-b2-stage5-v1',
    modelAuthority: Object.freeze({
      status: 'canonical-full-marks-target-v1-approved',
      approved: true,
      label: '2015 Full-Marks-Target Model · canonical set',
      sourceAudit: 'Canonical wording supplied in 2015_B2_Full_Marks_Target_Model_Essays.md, Version 1.0, dated 12 November 2026.'
    }),
    tasks: Object.freeze(tasks),
    preparation: Object.freeze(preparation),
    checklists: Object.freeze(checklists),
    models: Object.freeze(models)
  });
})();
