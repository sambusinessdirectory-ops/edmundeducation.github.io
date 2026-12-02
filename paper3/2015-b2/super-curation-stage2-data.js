(() => {
  'use strict';

  // Stage 2 is a title/type pass only. These records deliberately stop before
  // sentence-level evidence; Stage 4 will own detailed extraction later.
  const documents = [
    {
      id: 'p2-doc-ultimatum-information', page: 4,
      selector: '#page-4 .bubble-email > h2:nth-of-type(2)',
      title: 'Information page for Ultimatum Products', documentType: '供應商資料頁',
      metadata: '發佈者：Ultimatum Products · 讀者：潛在客戶 · 日期：未列明',
      part1Refs: ['p1-task-a-source-ultimatum-page', 'p1-route-a-ultimatum-page'],
      initialTasks: ['A'], finalTasks: ['A'],
      initial: 'Boss letter 直接指向供應商資料頁，先暫標 Task A。',
      revision: '讀後仍屬 Task A；它控制商業查詢要交代的資料種類，但此階段不抄細節。'
    },
    {
      id: 'p2-doc-myface', page: 5,
      selector: '#page-5 .bubble-myface > h2',
      title: 'Bubblegum MyFace Page', documentType: '社交平台專頁',
      metadata: '發佈者：Bubblegum · 讀者：歌迷 · 時間標記：8 days ago',
      part1Refs: ['p1-task-a-source-myface-selection', 'p1-route-a-myface-page'],
      initialTasks: ['A'], finalTasks: ['A'],
      initial: 'Boss letter 說可查看 MyFace 以協助選擇商品，先暫標 Task A。',
      revision: '讀後仍屬 Task A；投票與留言是選擇依據，但本階段不揭示產品答案。'
    },
    {
      id: 'p2-doc-anca-email', page: 6,
      selector: '#page-6 .bubble-email > h2:first-of-type',
      title: 'Email from Anca Ma to Starsky Chung', documentType: '回覆電郵連原查詢',
      metadata: 'Anca Ma → Starsky Chung · 10 April 2015 · 內附 Starsky 於 2 April 的原訊息',
      part1Refs: ['p1-task-b-source-anca-response', 'p1-route-b-anca-response'],
      initialTasks: ['B'], finalTasks: ['B'],
      initial: 'Boss letter 要回應 Ms Ma 的 questions and concerns，先暫標 Task B。',
      revision: '讀後仍屬 Task B；它建立跟進電郵要處理的疑問範圍。'
    },
    {
      id: 'p2-doc-hket-article', page: 7,
      selector: '#page-7 .bubble-newspaper > h2',
      title: 'Article from The Hong Kong Economic Times', documentType: '報章文章連調查圖表',
      metadata: '發佈者：The Hong Kong Economic Times · 讀者：報章讀者 · 作者／日期：未列明',
      part1Refs: ['p1-task-b-required-concerns'],
      initialTasks: ['B'], finalTasks: ['B'],
      initial: '標題談香港地標與旅客認知，與拍攝場地的說服目的最接近，先暫標 Task B。',
      revision: '讀後仍屬 Task B；它可支援場地價值的背景理由，分類來自間接關聯。'
    },
    {
      id: 'p2-doc-skype-chat', page: 8,
      selector: '#page-8 .bubble-skype > h2',
      title: 'Skype chat between Eduardo de Luca and Malcolm Parker', documentType: '即時通訊對話',
      metadata: 'Eduardo de Luca ↔ Malcolm Parker · Monday, 13 April 2015',
      part1Refs: ['p1-task-b-required-concerns', 'p1-task-c-required-respond-claims'],
      initialTasks: ['B'], finalTasks: ['B', 'C'],
      initial: '對話人物包括音樂錄影帶導演，按文件標題先暫標 Task B。',
      revision: '讀後會發現它同時支援 Task B 和 Task C；遇到跨任務文件應追加標籤，不要取代原標籤。'
    },
    {
      id: 'p2-doc-gossip-week', page: 9,
      selector: '#page-9 .bubble-gossip > h2:first-of-type',
      title: 'Article from Gossip Week magazine', documentType: '雜誌報道',
      metadata: 'Bob Murdoch · Gossip Week 讀者 · 14 March 2015, 8:35pm GMT',
      part1Refs: ['p1-task-c-publicity-context', 'p1-route-c-gossip-week'],
      initialTasks: ['C'], finalTasks: ['C'],
      initial: 'Boss letter 點名 Gossip Week 的 incident 與 claims，先暫標 Task C。',
      revision: '讀後仍屬 Task C；報道內的說法需要保留來源歸屬，這裡只建立路線。'
    },
    {
      id: 'p2-doc-equipment-email', page: 9,
      selector: '#page-9 .bubble-gossip > h2:nth-of-type(2)',
      title: 'Email from Eduardo de Luca to Malcolm Parker', documentType: '設備清單電郵',
      metadata: 'Eduardo de Luca → Malcolm Parker · 13 April 2015 · Subject: Equipment list',
      part1Refs: ['p1-task-b-required-concerns'],
      initialTasks: ['B'], finalTasks: ['B'],
      initial: '文件類型和 subject 顯示它處理拍攝器材，先暫標 Task B。',
      revision: '讀後仍屬 Task B；它回應場地對器材的顧慮，但此階段不計算或抽取重量。'
    },
    {
      id: 'p2-doc-news-transcript', page: 10,
      selector: '#page-10 .bubble-transcript > h2',
      title: 'Extract of transcript of UK news programme A Closer Look at the Week’s News', documentType: '新聞節目謄本',
      metadata: '說話者：記者、Bernie Lee、警方、Donna Rae、Mark Nelson · 讀者：電視觀眾 · 日期：未列明',
      part1Refs: ['p1-task-c-required-similar-incidents', 'p1-route-c-news-transcript', 'p1-task-c-restriction-no-direct-quotes'],
      initialTasks: ['C'], finalTasks: ['C'],
      initial: 'Boss letter 要 similar incidents；新聞謄本的文類最可能提供相關案例，先暫標 Task C。',
      revision: '讀後仍屬 Task C；它同時包含事件回應與其他案例，詳細取證留待 Stage 4。'
    },
    {
      id: 'p2-note-performance', page: 3,
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(1)',
      title: 'Performance at Atlantic Plaza', documentType: '聆聽筆記欄目',
      metadata: 'Skype conference · 2 April 2015 · 寫作者／讀者：考生自己的筆記',
      part1Refs: ['p1-situation-recording-source-and-speakers'],
      initialTasks: [], finalTasks: [], uncertain: true,
      initial: '只看標題仍看不到它回應 A、B 或 C 的哪項要求，先標「暫未分類」。',
      revision: '錄音核對後，這是獨立表演行程，三項指定寫作都不採用。暫未分類可以合理地變成排除。'
    },
    {
      id: 'p2-note-music-video', page: 3,
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(2)',
      title: 'Music Video (May 19)', documentType: '聆聽筆記欄目',
      metadata: 'Skype conference · 2 April 2015 · 寫作者／讀者：考生自己的筆記',
      part1Refs: ['p1-task-b-required-concerns'],
      initialTasks: ['B'], finalTasks: ['B'],
      initial: 'Music Video 和 19 May 直接對應場地拍攝，先暫標 Task B。',
      revision: '錄音核對後仍屬 Task B；標題只指路，實際安排要等錄音內容。'
    },
    {
      id: 'p2-note-interview-rules', page: 3,
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(3)',
      title: 'Rules about interviews with band', documentType: '聆聽筆記欄目',
      metadata: 'Skype conference · 2 April 2015 · 寫作者／讀者：考生自己的筆記',
      part1Refs: ['p1-situation-recording-source-and-speakers'],
      initialTasks: [], finalTasks: [], uncertain: true,
      initial: '訪問規則看似可能與粉絲文章有關，但題目沒有要求訪問樂隊，先標「暫未分類」。',
      revision: '錄音與三項 task contract 核對後，這欄不屬 A、B 或 C。相似主題不等於可用來源。'
    },
    {
      id: 'p2-note-merchandise', page: 3,
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(4)',
      title: 'Merchandise / Souvenirs for Asian Tour', documentType: '聆聽筆記欄目',
      metadata: 'Skype conference · 2 April 2015 · 寫作者／讀者：考生自己的筆記',
      part1Refs: ['p1-task-a-source-skype'],
      initialTasks: ['A'], finalTasks: ['A'],
      initial: 'Merchandise / Souvenirs 對應供應商商品電郵，先暫標 Task A。',
      revision: '錄音核對後仍屬 Task A；欄目只建立來源路線，具體商品和安排留待後續階段。'
    }
  ];

  const ids = new Set();
  for (const item of documents) {
    if (!item.id || ids.has(item.id)) throw new Error(`Invalid or duplicate 2015 Stage 2 ID: ${item.id}`);
    ids.add(item.id);
    if (!item.selector || !item.title || !Array.isArray(item.initialTasks) || !Array.isArray(item.finalTasks)) {
      throw new Error(`Incomplete 2015 Stage 2 record: ${item.id}`);
    }
  }

  window.EDMUND_2015_B2_CATEGORIZATION = Object.freeze({
    version: '2015-b2-part2-v1',
    documents: Object.freeze(documents.map(item => Object.freeze({
      ...item,
      initialTasks: Object.freeze([...item.initialTasks]),
      finalTasks: Object.freeze([...item.finalTasks]),
      part1Refs: Object.freeze([...item.part1Refs])
    })))
  });
})();
