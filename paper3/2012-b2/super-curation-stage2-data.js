(() => {
  'use strict';

  const category = (id, page, selector, exactPhrase, title, documentType, initialExplanation,
    verificationReminder, initialTasks, possibleFinalTasks, sourceRef, order, extras = {}) => ({
    id, page, selector, exactPhrase, title, documentType, initialExplanation,
    verificationReminder, initialTasks, possibleFinalTasks, sourceRef, order,
    kind: 'category', ...extras
  });

  // Stage 2 uses headings and Part 1's task contract only. It deliberately does
  // not encode sentence-level evidence or any answer recovered from the recording.
  const steps = [
    category(
      'p2-doc-bookmark-note-sheet', 3, '#page-3 .conference-notes > h2',
      'Listening note-taking sheet for podcast programme Bookmark',
      'Bookmark 錄音筆記表', 'Listening note-taking sheet',
      'Manjula 明確說 Bookmark 筆記對三項任務都有用，所以整份筆記表先標成多任務來源：Task A + Task B + Task C。',
      '「整份筆記表會被三項任務使用」不代表六個欄目都同時屬於 A、B、C；稍後要逐欄判斷。',
      ['A', 'B', 'C'], ['A', 'B', 'C'], 'Part 1 · p1-all-tasks-bookmark-notes', 0,
      {writerSource: 'Bookmark 訪問中的 Lionel Chan', intendedReader: 'Nicky 的工作筆記', date: '原卷未列明節目日期'}
    ),
    category(
      'p2-doc-boss-email', 4, '#page-4 .commons-email > h2',
      'Email from Manjula Pillai to Nicky Leung',
      'Manjula 給 Nicky 的工作電郵', 'Workplace instruction email',
      '這封電郵建立三項任務、指定來源和限制，是「任務合約」，不是放入 A、B、C 成品的證據。先標「只屬指示」。',
      '即使電郵內多次出現三項題目，也不要把指令句本身當作答案內容。',
      ['I'], ['I'], 'Data File p.4 · To Nicky / From Manjula / 30 March 2012', 1,
      {writerSource: 'Manjula Pillai', intendedReader: 'Nicky Leung', date: '30 March 2012'}
    ),
    category(
      'p2-doc-nepalese-blog', 5, '#page-5 .commons-blog > h2',
      'Extract from a Nepalese teenager’s blog',
      '尼泊爾青少年的網誌節錄', 'Personal blog extract',
      '只看標題，最明顯的是來港人士的個人經驗，因此先標 Task C。',
      '這一頁包含多篇、不同日期和不同主題的網誌；逐句閱讀後可能要追加 A 或 B。此刻不可把可能性當成已確認答案。',
      ['C'], ['A', 'B', 'C'], 'Data File p.5 · not explicitly named in the boss email', 2,
      {writerSource: '一名尼泊爾青少年', intendedReader: '公開網誌讀者', date: 'posts dated 1, 10 and 19 February 2011'}
    ),
    category(
      'p2-doc-isobel-research', 6, '#page-6 .commons-research > h2',
      'Extract from Isobel Tait’s article ‘A Review of Research into Body Language’',
      'Isobel Tait 身體語言研究文章', 'Research-review extract',
      '標題直接對應 body language，而且 Manjula 已把它指定為 Task B 的 starting point，所以先標 Task B。',
      '內文提及的研究年份不是這份節錄的出版日期；後續仍要逐項核對範本所示的 body-language aspects。',
      ['B'], ['B'], 'Part 1 · p1-task-b-source-isobel-article', 3,
      {writerSource: 'Isobel Tait', intendedReader: '原卷沒有列明', date: '原卷沒有列明出版日期'}
    ),
    category(
      'p2-doc-living-newsletter', 7, '#page-7 .commons-newsletter > h2',
      'Article from Living in Hong Kong newsletter',
      'Living in Hong Kong newsletter 文章', 'Newsletter interview article',
      'Manjula 指定這篇文章作 Task A 的 starting point，所以先標 Task A。',
      '訪問中途可能轉換話題；逐句閱讀後，與 practical difficulties 有關的部分也可能支援 Task C。',
      ['A'], ['A', 'C'], 'Part 1 · p1-task-a-source-living-newsletter', 4,
      {writerSource: '訪問者及三名來港人士', intendedReader: 'Living in Hong Kong newsletter 讀者', date: '原卷沒有列明'}
    ),
    category(
      'p2-doc-lionel-statistics', 8, '#page-8 .commons-stat-news > h2:first-of-type',
      'Appendix of statistics from Lionel Chan’s research article Tracking Hong Kong Newcomers',
      'Lionel Chan 研究文章統計附錄', 'Statistical appendix',
      'Manjula 明確指出 Lionel Chan 的 statistics 是 Task C 的 starting point，所以先標 Task C。',
      '統計附錄和同頁的 Kowloon Herald 文章是兩份不同文件；不要因為同頁而合併分類。',
      ['C'], ['C'], 'Part 1 · p1-task-c-source-lionel-statistics', 5,
      {writerSource: 'Lionel Chan', intendedReader: '研究文章讀者；Data File 使用者 Nicky', date: '原卷沒有列明'}
    ),
    category(
      'p2-doc-kowloon-herald', 8, '#page-8 .commons-stat-news > h2:nth-of-type(2)',
      'Article from the Kowloon Herald, 15th February 2012',
      'Kowloon Herald 文章', 'Newspaper article',
      '標題顯示這是另一份新聞文件；它位於 newcomer 資料組內，先按 Task C 候選來源處理。',
      'Boss email 沒有直接點名這篇文章。此刻只能按文件位置與主題作暫定分類，真正用途要靠逐句核實。',
      ['C'], ['C'], 'Data File p.8 · separate from the Lionel Chan appendix', 6,
      {writerSource: '原卷沒有列明作者', intendedReader: 'Kowloon Herald 讀者', date: '15 February 2012'}
    ),
    category(
      'p2-doc-cultural-commons-webpage', 9, '#page-9 .commons-website > h2',
      'Cultural Commons webpage',
      'Cultural Commons 網頁', 'Organisation webpage',
      '機構與服務對象都指向來港人士，最可能支援 Task C 的「community help」，所以先標 Task C。',
      '網頁內的本機構服務與外部 useful sites 是不同來源層次；Stage 2 只分類文件，不預先列出任何服務。',
      ['C'], ['C'], 'Data File p.9 · discovered from the source inventory', 7,
      {writerSource: 'Cultural Commons', intendedReader: 'Newcomers to Hong Kong', date: '原卷沒有列明確實日期'}
    ),
    category(
      'p2-note-fun-day-details', 3, '#page-3 .notes-form-body h3:nth-of-type(1)',
      'Fun Day details',
      '筆記欄 · Fun Day details', 'Authentic listening-note heading',
      '三項寫作合約都沒有要求介紹 Fun Day。只看欄目時不能硬分到 A、B 或 C，所以標「未確定」。',
      '未確定不等於不用聽；這個欄目仍要在 Podcast 階段按錄音完成。',
      ['U'], ['U'], 'Data File p.3 · authentic note heading 1', 8,
      {writerSource: 'Bookmark 錄音', intendedReader: 'Nicky 的工作筆記', date: '原卷沒有列明'}
    ),
    category(
      'p2-note-body-language', 3, '#page-3 .notes-form-body h3:nth-of-type(2)',
      'Body language',
      '筆記欄 · Body language', 'Authentic listening-note heading',
      '欄目名稱直接吻合 Task B 本月主題，先標 Task B。',
      'Task A 明確排除 body-language barriers；不能因為都是 communication 就同時標 A。',
      ['B'], ['B'], 'Data File p.3 · authentic note heading 2', 9,
      {writerSource: 'Bookmark 錄音', intendedReader: 'Nicky 的工作筆記', date: '原卷沒有列明'}
    ),
    category(
      'p2-note-lionel-chan', 3, '#page-3 .notes-form-body h3:nth-of-type(3)',
      'Lionel Chan',
      '筆記欄 · Lionel Chan', 'Authentic listening-note heading',
      '人名只確認資料來源，未說明資料屬於哪項寫作，因此先標「未確定」。',
      '要等錄音說出具體內容，才能按任務要求分類；不要把名人或作者身分本身當答案。',
      ['U'], ['U'], 'Data File p.3 · authentic note heading 3', 10,
      {writerSource: 'Bookmark 錄音中的 Lionel Chan', intendedReader: 'Nicky 的工作筆記', date: '原卷沒有列明'}
    ),
    category(
      'p2-note-communication-barriers', 3, '#page-3 .notes-form-body h3:nth-of-type(4)',
      'Communication barriers',
      '筆記欄 · Communication barriers', 'Authentic listening-note heading',
      '欄目名稱直接吻合 Task A 的 survey topic，先標 Task A。',
      '稍後仍要套用 Task A 的限制：body-language barriers 不可用，並且每項要連接 effect 或 feeling。',
      ['A'], ['A'], 'Data File p.3 · authentic note heading 4', 11,
      {writerSource: 'Bookmark 錄音', intendedReader: 'Nicky 的工作筆記', date: '原卷沒有列明'}
    ),
    category(
      'p2-note-practical-difficulties', 3, '#page-3 .notes-form-body h3:nth-of-type(5)',
      'Practical difficulties newcomers to Hong Kong face',
      '筆記欄 · Practical difficulties', 'Authentic listening-note heading',
      '欄目名稱直接吻合 Task C 第一個必寫內容組，先標 Task C。',
      '困難仍要與卷內有根據的 community help 配對；Stage 2 不列出任何具體答案。',
      ['C'], ['C'], 'Data File p.3 · authentic note heading 5', 12,
      {writerSource: 'Bookmark 錄音', intendedReader: 'Nicky 的工作筆記', date: '原卷沒有列明'}
    ),
    category(
      'p2-note-lionel-book', 3, '#page-3 .notes-form-body h3:nth-of-type(6)',
      'Lionel Chan’s book ‘An Immigrant’s Song’',
      '筆記欄 · An Immigrant’s Song', 'Authentic listening-note heading',
      '三項工作合約沒有要求介紹 Lionel Chan 的書；只看書名不足以分到 A、B 或 C，所以先標「未確定」。',
      '仍要在 Podcast 階段聽清楚這欄；之後若內容與任務無關，分類可以保持未確定／只作聆聽。',
      ['U'], ['U'], 'Data File p.3 · authentic note heading 6', 13,
      {writerSource: 'Bookmark 錄音中的 Lionel Chan', intendedReader: 'Nicky 的工作筆記', date: '原卷沒有列明'}
    )
  ];

  const ids = new Set();
  for (const [index, step] of steps.entries()) {
    if (!step.id || ids.has(step.id)) throw new Error(`Invalid or duplicate 2012 Stage 2 step ID: ${step.id}`);
    if (step.order !== index) throw new Error(`Invalid 2012 Stage 2 order for ${step.id}`);
    ids.add(step.id);
  }

  window.EDMUND_2012_B2_CATEGORY = Object.freeze({
    version: '2012-b2-part2-v3',
    sequenceVersion: 3,
    storageKey: 'edmund-paper3-2012-b2-super-curation-v1',
    steps: Object.freeze(steps.map(step => Object.freeze({...step,
      initialTasks: Object.freeze([...step.initialTasks]),
      possibleFinalTasks: Object.freeze([...step.possibleFinalTasks])
    })))
  });
})();
