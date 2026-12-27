// 2014 B1 only. DF 2 supplies document order, DF 4 supplies routes, QAB 30–33 constrain use.
(() => {
  'use strict';
  const sheet = ['route-general-podcast-notes-visit', 'route-task-a-podcast-visit', 'route-task-b-podcast-visit'];
  const documents = [
    {
      id:'2014-category-complaint', order:1, page:5, selector:'#page-5 .source-letter > h2',
      title:'Complaint letter from Mrs. Cheung to Kerry Lam', label:'張太太的投訴信', documentType:'投訴信',
      writer:'Eunice Cheung', audience:'Kerry Lam', date:'2014-04-03',
      sourceReference:['route-task-b-complaint-letter-visit'], initialTasks:['B'], possibleFinalTasks:['B'],
      initialExplanation:'Kerry 指定先看這封信。來信人張太太正是回信的讀者，先標 Task B。',
      verificationReminder:'4 月 3 日是來信日期。回信要做甚麼，還要對照 Kerry 在 4 月 12 日的指示。',
      revision:'細讀時，分開記下張太太的要求和 Kerry 交給你的工作，看看兩者是否完全相同。',
      help:'試把寄件人和收件人對調。Joey 代表醫院回信，開首應該向誰說話？'
    },
    {
      id:'2014-category-association', order:2, page:6, selector:'#page-6 .glider-web > h2',
      title:'Webpage from the Hong Kong Sugar Glider Association', label:'香港蜜袋鼯協會網頁', documentType:'協會網頁',
      writer:'Hong Kong Sugar Glider Association · Fanny Lo, Kim Tse, Daniel Blay', audience:'準飼主', date:null,
      sourceReference:['route-task-b-sugar-glider-visit'], initialTasks:['B'], possibleFinalTasks:['B','A'],
      initialExplanation:'Kerry 在回信指示中點名這個網頁。標題中的 Sugar Glider 與投訴涉及的寵物相同，先標 Task B。',
      verificationReminder:'先分清協會的介紹和個別飼主的經歷。一位飼主的說法能否代表所有情況？',
      revision:'若另有資料直接回應介紹頁的常見問題，才考慮加標 Task A。',
      help:'看看網頁標題和各段署名。誰在介紹，誰在分享親身經驗？'
    },
    {
      id:'2014-category-forum', order:3, page:7, selector:'#page-7 .forum-document > h2',
      title:'HK Exotic Pets Forum webpage', label:'香港珍奇寵物論壇', documentType:'討論區帖文',
      writer:'Kidpaul, Spidergirl, Snakeman, Blackstar, Python121, Cobra10', audience:'論壇讀者', date:'2014-03-18–2014-03-27',
      sourceReference:['route-task-a-forum-visit','route-task-b-forum-visit'], initialTasks:['A','B'], possibleFinalTasks:['A','B'],
      initialExplanation:'Kerry 兩次提到這個論壇。介紹頁和投訴回信都可能用得上，先同時標 Task A 和 Task B。',
      verificationReminder:'看看用戶名稱和發帖日期。較新的回覆只是另一則意見，不能當作醫院的決定。',
      revision:'逐帖對照兩項要求。只回應其中一項的說法，日後只歸入該項。',
      help:'把兩位讀者分開想。一位想認識珍奇寵物，另一位正等候醫院回信。他們需要同一句話嗎？'
    },
    {
      id:'2014-category-foreword', order:4, page:8, selector:'#page-8 .exotic-guide > h2:first-of-type',
      title:'Foreword from the Exotic Pet Owner’s Guide', label:'《珍奇寵物主人指南》序言', documentType:'書籍序言',
      writer:'Scott ‘Rats’ Fink', audience:'指南讀者', date:'2012',
      sourceReference:['route-task-a-foreword-visit','route-task-b-foreword-visit'], initialTasks:['A','B'], possibleFinalTasks:['A','B'],
      initialExplanation:'介紹頁和回信的指示都提到這篇序言，先標 Task A 和 Task B。標記只屬於上半頁。',
      verificationReminder:'作者在 2012 年寫給一般讀者。兩年後收到的個別投訴，能否單憑序言回答？',
      revision:'先核對哪些內容適合一般讀者，再看哪些能回應張太太的情況。下方圖表要另行判斷。',
      help:'留意書名、作者署名和下一個標題。哪裏才是這篇序言的結尾？'
    },
    {
      id:'2014-category-statistics', order:5, page:8, selector:'#page-8 .exotic-guide > h2:nth-of-type(2)',
      title:'Statistics from Online Today magazine', label:'《Online Today》統計圖表', documentType:'雜誌統計圖',
      writer:'Online Today', audience:'雜誌讀者', date:null, coverage:'2009–2013',
      sourceReference:['route-task-c-statistics-visit'], initialTasks:['C'], possibleFinalTasks:['C'],
      initialExplanation:'Kerry 要找統計資料，沒有指定雜誌。圖題 Virtual Pet Owners Worldwide 與研究報告的主題吻合，先標 Task C。',
      verificationReminder:'同一頁有兩份文件。先查圖表的年份、地區和單位，別把統計期當作出版日期。',
      revision:'細讀時再判斷圖表可回答報告的哪一部分。不要沿用上方序言的分類。',
      help:'先把 Kerry 所說的 statistics 和這張圖的標題配對。這次是按資料種類找到來源。'
    },
    {
      id:'2014-category-interview', order:6, page:9, selector:'#page-9 .interview-page > h2',
      title:'Extract from an interview with Vicky Wong and Kit Poon', label:'Vicky Wong 與 Kit Poon 訪問節錄', documentType:'訪問節錄',
      writer:'訪問者、Vicky Wong、Kit Poon', audience:'訪問受眾未註明', date:null,
      sourceReference:['route-task-c-interview-visit'], initialTasks:['C'], possibleFinalTasks:['C'],
      initialExplanation:'標題中的兩位受訪者正是 Kerry 在報告指示中提到的人，先標 Task C。',
      verificationReminder:'這是節錄。先辨認誰在提問、誰在回答，再判斷每人能代表哪一方。',
      revision:'按說話者核對每段的用途。個人經歷未必能說明普遍情況。',
      help:'用兩個人名核對文件。別把這篇文字訪問和第 3 頁的節目混為一談。'
    },
    {
      id:'2014-category-newsletter', order:7, page:10, selector:'#page-10 .pet-newsletter > h2',
      title:'Page from the Cincinnati Pet Owners’ Newsletter', label:'辛辛那提寵物主人通訊', documentType:'通訊專題',
      writer:'未署名記者及受訪者', audience:'通訊讀者', date:null,
      sourceReference:['route-task-c-newsletter-visit'], initialTasks:['C'], possibleFinalTasks:['C'],
      initialExplanation:'Kerry 點名這份通訊。再看專題標題中的 Virtual Pets，就能把它和研究報告連起來，先標 Task C。',
      verificationReminder:'刊名的範圍比專題大。個別故事能否代表所有飼主，仍要細讀才知道。',
      revision:'重讀時，分開記者的介紹和個別例子，再對照報告各項要求。',
      help:'只看 Pet Owners 容易聯想到介紹頁。再讀一次文章標題，究竟是哪一類寵物？'
    },
    {
      id:'2014-category-pet-club', order:8, page:3, selector:'#page-3 .conference-notes > h2',
      title:'Listening note-taking sheet for the Pet Club podcast', label:'Pet Club 聆聽筆記表', documentType:'筆記表總覽',
      writer:'製表者未署名；受訪者 Neelay Shah、Wendy Yee', audience:'考生', date:null,
      sourceReference:sheet, initialTasks:['A','B'], possibleFinalTasks:['A','B'], overview:true,
      initialExplanation:'Kerry 在 Task A 和 Task B 都提醒你翻查這份筆記。先看六個欄目，逐欄判斷去向。',
      verificationReminder:'整張表有兩個用途，不代表每欄都要寫進兩篇文章。所有欄目仍須留意。',
      revision:'聽清楚內容後，再按每欄的用途調整分類。暫時毋須填寫答案。',
      help:'把筆記欄名和問答冊第 30 頁的常見問題並排想一想。哪幾欄只看標題便能配對？'
    }
  ];
  const fields = [
    {
      id:'2014-category-definition', order:9, field:1, title:'Exotic pets — Definition:', label:'珍奇寵物的定義',
      initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'Definition 對應介紹頁第 1 條常見問題，先標 Task A。',
      verificationReminder:'稍後要分清定義和例子。只列動物名稱，能否解釋這個詞？',
      revision:'聽後再核對定義的範圍，留下能回答「是甚麼」的部分。'
    },
    {
      id:'2014-category-reasons', order:10, field:2, title:'Reasons to have an exotic pet:', label:'飼養珍奇寵物的原因',
      initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'Reasons 問的是飼養動機，正好對應介紹頁第 3 條問題 Why，先標 Task A。',
      verificationReminder:'筆記表和介紹頁的次序不同。按問題的意思配對，別只看欄號。',
      revision:'聽後區分飼養動機和某種寵物是否適合某個家庭。'
    },
    {
      id:'2014-category-examples', order:11, field:3, title:'Examples of exotic pets in Hong Kong:', label:'香港的珍奇寵物例子',
      initialTasks:['A'], possibleFinalTasks:['A','B'],
      initialExplanation:'欄名有 Examples 和 in Hong Kong，與介紹頁第 2 條問題吻合，先標 Task A。',
      verificationReminder:'回信另有安全條件。只知道一種動物的名稱，還不足以向張太太推薦。',
      revision:'日後若有資料同時符合回信的限制，才另加 Task B，保留 Task A。'
    },
    {
      id:'2014-category-email-one', order:12, field:4, title:'Email 1', label:'第一封電郵',
      initialTasks:[], possibleFinalTasks:['A','B'],
      initialExplanation:'Email 1 只交代次序，沒有主旨。先標「待核實」，不要猜它屬於哪項任務。',
      verificationReminder:'稍後留意誰寫信、向誰提問，以及問題的主題。',
      revision:'若主題吻合某項寫作要求才加標，否則只保留筆記。'
    },
    {
      id:'2014-category-email-two', order:13, field:5, title:'Email 2', label:'第二封電郵',
      initialTasks:[], possibleFinalTasks:['A','B'],
      initialExplanation:'第二封電郵未必接續第一封。標題沒有說出兩者的關係，先標「待核實」。',
      verificationReminder:'先辨認寄件人和問題有沒有改變。排在後面，並不代表它推翻了上一封電郵。',
      revision:'弄清兩封電郵的關係後，獨立判斷這一欄有沒有寫作用途。'
    },
    {
      id:'2014-category-advice', order:14, field:6, title:'Advice for exotic pet owners', label:'給珍奇寵物主人的建議',
      initialTasks:[], possibleFinalTasks:['B'], notesOnly:true,
      initialExplanation:'介紹頁沒有一般飼養建議這一欄。回信又針對個別家庭，暫時只作聆聽筆記。',
      verificationReminder:'紅線只表示暫不取材。聆聽時仍要記下這一欄。',
      revision:'若建議能直接回應張太太的情況，才改標 Task B。不要把所有建議搬進回信。'
    }
  ];
  const steps = documents.concat(fields.map(f => ({
    ...f, page:3, selector:'#page-3 .notes-form-body > h3:nth-of-type(' + f.field + ')',
    documentType:'聆聽筆記欄', sourceReference:sheet, parentId:'2014-category-pet-club',
    help:'先對照問答冊第 30 頁和 Kerry 的回信指示。' + f.revision
  })));
  window.EDMUND_2014_B1_CATEGORIES = Object.freeze({
    lessonId:'paper3-2014-b1-categories', storageKey:'edmund-paper3-2014-b1-categories',
    sequenceVersion:1, steps:Object.freeze(steps.map(Object.freeze))
  });
})();
