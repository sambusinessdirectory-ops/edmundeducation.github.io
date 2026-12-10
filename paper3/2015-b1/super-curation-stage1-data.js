(function () {
  'use strict';

  const boss = '#page-4 section[aria-label="Malcolm Parker email to Starsky Chung"]';
  const phrase = (text, selector = '') => ({ scope: boss, selector, text });
  const source = (label, pages) => ({ label, pages });

  window.PAPER3_2015_B1_STAGE1 = Object.freeze({
    version: '2015-b1-stage1-v1',
    stage: 1,
    stageCount: 5,
    sourcePage: 4,
    sourceLabel: 'Data File · 第 4 頁 · Boss Letter',
    steps: [
      {
        id: 'stage1-boss-letter-overview',
        title: '先鎖定任務指示信',
        targets: [phrase('Email from Malcolm Parker to Starsky Chung', 'h2')],
        note: '這封 Boss Letter 是三個任務的路線圖。第一階段只讀指示、辨認任務及來源，不提前提取來源答案。',
        help: '先問：誰發出工作、要交甚麼、每項工作要去哪裏找資料。'
      },
      {
        id: 'stage1-intended-reader-starsky',
        title: '收件人＝執行任務的人',
        targets: [phrase('Starsky Chung', '.email-headers div:nth-child(1)')],
        note: 'To 顯示收件人是 Starsky Chung；學生代入 Starsky 的身分完成三項工作。',
        help: 'To 是信件的收件人，不等於之後每篇成品的讀者。'
      },
      {
        id: 'stage1-writer-malcolm',
        title: '發件人＝上司 Malcolm Parker',
        targets: [phrase('Malcolm Parker', '.email-headers div:nth-child(2)')],
        note: 'From 顯示指示由上司 Malcolm Parker 發出。這決定了信中命令和安排的權威來源。',
        help: 'Writer 是 Boss Letter 的作者；各任務成品仍由 Starsky 撰寫。'
      },
      {
        id: 'stage1-overall-context-bubblegum-visit',
        title: '總情境：為五月訪港作準備',
        targets: [phrase('in preparation for Bubblegum’s visit to Hong Kong in May.')],
        note: '這句交代整體情境，但不是可直接填入某一答案欄的獨立內容點。',
        help: '情境幫你理解工作目的；不要把它誤當成三個任務都必須抄入的句子。'
      },
      {
        id: 'stage1-sequence-signposts',
        title: 'First／also／Finally 是分段路標',
        targets: [phrase('First,'), phrase('also'), phrase('Finally,')],
        note: '三個連接語把 Boss Letter 分成 Task A、B、C。它們負責組織指示，不是答案內容。',
        help: '看到路標便切換任務；不要把 First、also、Finally 當成證據。'
      },
      {
        id: 'stage1-task-a-core-requirement',
        task: 'A',
        requirement: 1,
        title: 'Task A：完成整日安排',
        targets: [phrase('complete the whole-day schedule for the band’s performance at the Atlantic Plaza shopping mall')],
        note: '核心動詞是 complete；成品要涵蓋樂隊在 Atlantic Plaza 表演當天的全日安排。',
        help: '先圈動詞 complete，再圈成品 whole-day schedule。'
      },
      {
        id: 'stage1-task-a-genre-schedule',
        task: 'A',
        title: 'Task A 文類＝schedule',
        targets: [phrase('whole-day schedule')],
        note: 'schedule 明確指定文類。這不是自由寫作，而是按時間和欄位補完整日行程。',
        help: '文類由原文 schedule 直接確認，不需猜測。'
      },
      {
        id: 'stage1-task-a-source-skype',
        task: 'A',
        kind: 'route',
        title: 'Task A 來源：Skype 會議筆記',
        targets: [phrase('your notes from the Skype conference')],
        route: source('前往 Data File 第 3 頁', [3]),
        note: '這是來源路線，不是答案。到第 3 頁找與 Atlantic Plaza 表演相關的錄音筆記。',
        help: '本階段只建立路線；不揭示筆記內的具體安排。'
      },
      {
        id: 'stage1-task-a-source-whatsapp',
        task: 'A',
        kind: 'route',
        title: 'Task A 來源：Malcolm 的 WhatsApp',
        targets: [phrase('my WhatsApp chats')],
        route: source('前往 WhatsApp 資料頁', [5, 6]),
        note: '複數 chats 指向第 5、6 頁的 WhatsApp 對話；先標記路線，稍後階段才分類內容。',
        help: '不要只看一段對話；Boss Letter 使用複數 chats。'
      },
      {
        id: 'stage1-task-a-source-dong-email',
        task: 'A',
        kind: 'route',
        title: 'Task A 來源：Dong Jianzhen 的電郵',
        targets: [phrase('the emails I got from Ms. Dong Jianzhen')],
        route: source('前往 Data File 第 5 頁', [5]),
        note: '這句點名 Dong Jianzhen 的電郵。它是 Task A 的指定來源之一。',
        help: '按姓名定位文件，不要先猜電郵內容。'
      },
      {
        id: 'stage1-task-a-source-hotel-email',
        task: 'A',
        kind: 'route',
        title: 'Task A 來源：Paradise Gardens Hotel 電郵',
        targets: [phrase('from the Paradise Gardens Hotel')],
        route: source('前往 Data File 第 7 頁', [7]),
        note: '酒店電郵也是 Task A 的指定來源。第 1 階段只確認文件位置。',
        help: '來源名稱是 Paradise Gardens Hotel；不要把酒店名稱本身當作行程答案。'
      },
      {
        id: 'stage1-task-b-work-context',
        task: 'B',
        title: 'Task B 情境：歌迷會網站',
        targets: [phrase('work on the Hong Kong Bubblegum Fan Club website')],
        note: '這句交代發布平台和用途：內容會放在香港 Bubblegum 歌迷會網站。',
        help: '網站是情境；下一句才指出具體成品。'
      },
      {
        id: 'stage1-task-b-gap-charlie',
        task: 'B',
        title: 'Task B 對象：Charlie Chiba',
        targets: [phrase('except for Charlie Chiba')],
        note: '其他成員已有傳記，缺少的是 Charlie Chiba。這是選定人物的理由，不是額外成品。',
        help: 'except for 幫你鎖定唯一缺少的對象。'
      },
      {
        id: 'stage1-task-b-genre-biography',
        task: 'B',
        requirement: 1,
        title: 'Task B 文類＝short biography',
        targets: [phrase('write a short biography of Charlie Chiba')],
        note: 'write 指示寫作；short biography 同時確認文類和主角。',
        help: '成品不是網站介紹頁的任何文字，而是一篇 Charlie Chiba 簡短傳記。'
      },
      {
        id: 'stage1-task-b-content-early-life',
        task: 'B',
        requirement: 2,
        title: 'Task B 內容一：早年生活',
        targets: [phrase('Her early life', 'li')],
        note: '第一個必須內容是 Charlie 的早年生活。',
        help: '這是明列的必須內容，不是可選例子。'
      },
      {
        id: 'stage1-task-b-content-before-career',
        task: 'B',
        requirement: 3,
        title: 'Task B 內容二：入團前事業',
        targets: [phrase('Her career before she joined Bubblegum', 'li')],
        note: '第二部分要寫加入 Bubblegum 之前的事業。before 是時間界線。',
        help: '不要把入團前後資料混在同一分類。'
      },
      {
        id: 'stage1-task-b-qualifier-negative',
        task: 'B',
        title: 'Task B 限定：負面資料可以使用',
        targets: [phrase('(you can include negative things here!)', 'li')],
        note: 'can 表示允許，不是強制；負面資料只附屬於「入團前事業」這一部分。',
        help: '分清 can（可以）和 must（必須）。不要把括號擴張成整篇傳記都要負面。'
      },
      {
        id: 'stage1-task-b-content-after-career',
        task: 'B',
        requirement: 4,
        title: 'Task B 內容三：入團後事業與成就',
        targets: [phrase('Her career and achievements after she joined Bubblegum', 'li')],
        note: '第三部分同時要求入團後的 career 和 achievements，兩者都不能漏。',
        help: 'and 連接兩項必須內容：事業發展＋成就。'
      },
      {
        id: 'stage1-task-b-source-podcast',
        task: 'B',
        kind: 'route',
        title: 'Task B 來源：Listen Up! podcast 逐字稿',
        targets: [phrase('the transcript of the Listen Up! podcast')],
        route: source('前往 Data File 第 8 頁', [8]),
        note: 'Boss Letter 指定使用播客逐字稿；第 8 頁是 Task B 的來源頁。',
        help: '這裏只標記來源，不提前摘錄 Charlie 的資料。'
      },
      {
        id: 'stage1-task-b-source-itunes',
        task: 'B',
        kind: 'route',
        title: 'Task B 來源：iTunes',
        targets: [phrase('iTunes')],
        route: source('前往 Data File 第 9 頁', [9]),
        note: 'iTunes 是第 9 頁其中一項獨立來源。',
        help: '同一頁包含多個來源；仍要逐一辨認。'
      },
      {
        id: 'stage1-task-b-source-dredger',
        task: 'B',
        kind: 'route',
        title: 'Task B 來源：Dredger Magazine',
        targets: [phrase('Dredger Magazine')],
        route: source('前往 Data File 第 9 頁', [9]),
        note: 'Dredger Magazine 是另一項明確點名的來源。',
        help: '不要因為與 iTunes 同頁便合併成同一文件。'
      },
      {
        id: 'stage1-task-b-source-buzz',
        task: 'B',
        kind: 'route',
        title: 'Task B 來源：Buzz Online',
        targets: [phrase('Buzz Online')],
        route: source('前往 Data File 第 9 頁', [9]),
        note: 'Buzz Online 也是 Task B 的指定來源。',
        help: '三個來源同頁，但各有不同文件身分。'
      },
      {
        id: 'stage1-task-b-reader-teenage-fans',
        task: 'B',
        requirement: 5,
        title: 'Task B 讀者＝Bubblegum 青少年歌迷',
        targets: [phrase('Bubblegum’s teenage fans')],
        note: '讀者直接影響語氣、選材和解釋方式；傳記要適合青少年歌迷閱讀。',
        help: '這是 Task B 成品的 intended reader，不是 Boss Letter 的收件人。'
      },
      {
        id: 'stage1-task-c-permission-context',
        task: 'C',
        title: 'Task C 情境：訪問已獲同意',
        targets: [phrase('I’ve agreed to allow the pupils from St. Godfrey’s Catholic School to interview Bubblegum')],
        note: '這句確認訪問可以進行，並鎖定對方是 St. Godfrey’s Catholic School 的學生。',
        help: '已同意是背景決定；下一句才是 Starsky 要交的成品。'
      },
      {
        id: 'stage1-task-c-reader-pupils',
        task: 'C',
        title: 'Task C 讀者＝該校學生',
        targets: [phrase('the pupils from St. Godfrey’s Catholic School')],
        note: 'Task C 的直接讀者是提出訪問要求的學生。',
        help: '讀者不是 Malcolm，也不是 Bubblegum 的一般歌迷。'
      },
      {
        id: 'stage1-task-c-genre-email',
        task: 'C',
        requirement: 1,
        title: 'Task C 文類＝email',
        targets: [phrase('write them an email')],
        note: 'write them an email 明確指定要以電郵回覆學生。',
        help: 'them 回指學生；email 是成品文類。'
      },
      {
        id: 'stage1-task-c-content-answer-questions',
        task: 'C',
        requirement: 2,
        title: 'Task C 內容一：回答學生問題',
        targets: [phrase('answering their questions')],
        note: '電郵必須回應學生信中的問題；their 回指 St. Godfrey’s 的學生。',
        help: '實際問題要到學生來信查找，本階段不先揭示。'
      },
      {
        id: 'stage1-task-c-rules-clear',
        task: 'C',
        requirement: 3,
        title: 'Task C 內容二：清楚說明兩類規則',
        targets: [phrase('Make the rules about interviews and questions clear to them.')],
        note: '必須清楚交代 interview rules 和 question rules；and 表示兩類都要處理。',
        help: '不要只寫訪問安排；規則是獨立的必須內容。'
      },
      {
        id: 'stage1-task-c-forwarding-is-route-signal',
        task: 'C',
        title: 'I’ll forward… 是來源提示，不是答案',
        targets: [phrase('I’ll forward you a scan of their letter and the email from the Paradise Gardens Hotel too.')],
        note: '這句只告訴 Starsky 稍後會收到兩份來源文件；不可把「會轉寄」寫成任務內容。',
        help: '辨認文件名稱，然後建立路線；不要抄寫轉寄動作。'
      },
      {
        id: 'stage1-task-c-source-pupil-letter',
        task: 'C',
        kind: 'route',
        title: 'Task C 來源：學生來信',
        targets: [phrase('the letter the pupils sent me')],
        route: source('前往 Data File 第 7 頁', [7]),
        note: '學生來信包含要回覆的問題，是 Task C 的指定來源。',
        help: '第 1 階段只確認來信位置，不預先回答。'
      },
      {
        id: 'stage1-task-c-source-hotel-email',
        task: 'C',
        kind: 'route',
        title: 'Task C 來源：Paradise Gardens Hotel 電郵',
        targets: [phrase('the email from the Paradise Gardens Hotel')],
        route: source('前往 Data File 第 7 頁', [7]),
        note: '同一頁的酒店電郵也是 Task C 來源；一頁可同時承載多份文件。',
        help: '看文件標題和發件人，避免把學生信與酒店電郵混為一談。'
      },
      {
        id: 'stage1-task-c-source-skype',
        task: 'C',
        kind: 'route',
        title: 'Task C 來源：Skype 會議筆記',
        targets: [phrase('your notes from the Skype conference', '.email-content .bilingual:nth-last-of-type(1) p[lang="en"]')],
        route: source('前往 Data File 第 3 頁', [3]),
        note: 'Task C 也要使用 Skype 會議筆記；同一來源可以服務多個任務。',
        help: '方形頁面印章會保留 A 和 C，表示共享來源。'
      },
      {
        id: 'stage1-task-c-source-whatsapp',
        task: 'C',
        kind: 'route',
        title: 'Task C 來源：WhatsApp 對話',
        targets: [phrase('my WhatsApp chats', '.email-content .bilingual:nth-last-of-type(1) p[lang="en"]')],
        route: source('前往 WhatsApp 資料頁', [5, 6]),
        note: 'Task C 亦使用 Malcolm 的 WhatsApp 對話；頁面會累積 C 印章，不取代原有 A。',
        help: '共享來源要保留多個任務印章。'
      },
      {
        id: 'stage1-task-c-source-podcast',
        task: 'C',
        kind: 'route',
        title: 'Task C 來源：Listen Up! podcast',
        targets: [phrase('the Listen Up! podcast', '.email-content .bilingual:nth-last-of-type(1) p[lang="en"]')],
        route: source('前往 Data File 第 8 頁', [8]),
        note: '播客同時是 Task B 和 C 的來源；抵達此步後第 8 頁應顯示 B、C 兩個印章。',
        help: '共享來源不代表兩個任務使用相同內容；分類留待下一階段。'
      },
      {
        id: 'stage1-task-boundaries-summary',
        title: '三項任務邊界已分清',
        targets: [
          phrase('whole-day schedule'),
          phrase('write a short biography of Charlie Chiba'),
          phrase('write them an email')
        ],
        note: 'A＝整日時間表；B＝Charlie 簡短傳記；C＝回覆學生的電郵。來源可以共享，但成品、讀者和要求不能混合。',
        help: '最後檢查每項工作都有「成品＋內容＋來源＋限制」。'
      },
      {
        id: 'stage1-complete',
        title: 'Stage 1 完成：任務路線已建立',
        targets: [phrase('Malcolm', '.email-content > p:last-child')],
        note: '你已讀畢 Boss Letter，辨認 A／B／C 的成品、讀者、內容、限定和全部指定來源。下一階段尚未開放，因此不會提前顯示資料分類或答案。',
        help: '可用「上一步」逐步倒退；未到達的標記和頁面印章會同步移除。',
        complete: true
      }
    ]
  });
})();
