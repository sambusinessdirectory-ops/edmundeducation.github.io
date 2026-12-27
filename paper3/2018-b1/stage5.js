// HKDSE 2018 B1 · Task 5–7. Model words follow the supplied v1.0 Markdown.
// Each unit has separate evidence events, syntax explanations and a new transfer example.
// Only the native answer book is editable. This module never writes model text to a field.
(() => {
  'use strict';
  const B = window.B1;
  const steps = [], models = new Map(), nodes = new Map(), byId = new Map();
  const tasks = {
    A: {number:5, title:'大會申請表', page:10},
    B: {number:6, title:'邀請電郵', page:12},
    C: {number:7, title:'會議報告', page:13}
  };
  const field = key => document.querySelector('#reader [data-note="' + key + '"]');
  const source = (record, label, link, ...support) => ({record,label,link,ids:[record,...support]});
  const q = (page, begin, end = begin) => Array.from({length:end-begin+1}, (_,i) => 'q'+page+'-'+String(begin+i).padStart(3,'0'));
  function add(task, kind, key, label, detail) {
    const step = {
      id:'2018-b1-writing-'+task.toLowerCase()+'-'+kind+'-'+key,
      title:'第 '+tasks[task].number+' 題 · '+label, task, type:kind, label, ...detail
    };
    steps.push(step);
    byId.set(step.id,step);
    return step;
  }
  function prepare(task,key,label,selector,records,prompt,help) {
    const target = () => selector.startsWith('#') ? document.querySelector(selector) : field(selector);
    add(task,'draft',key,label,{target,records,prompt,help});
  }
  // Delimiters encode exact [keywords], {syntax} and *italics* without re-splitting on punctuation.
  function model(task,key,label,block,copy,why,phrases,frame,example,refs = []) {
    const unitId = task.toLowerCase()+'-'+key;
    const text = copy.replace(/[{}\[\]*]/g,'');
    const syntax = Array.from(copy.matchAll(/\{([^}]+)\}/g), match => match[1]);
    if (phrases.length !== syntax.length) throw new Error('B1 sentence analysis mismatch: '+unitId);
    const unit = {task,unitId,key,label,block,copy,text,why,syntax,phrases,frame,example,refs};
    models.set(unitId,unit);
    const target = () => nodes.get(unitId);
    add(task,'model',key,label,{target,unitId,help:example});
    for (const ref of refs) {
      const detail = {target,unitId,ref,record:ref.record,help:ref.link};
      add(task,'source',key+'-'+ref.record,'核對'+ref.label,detail);
      add(task,'return',key+'-'+ref.record,'回看'+label+' · '+ref.label,detail);
    }
  }

  // Task 5 · The two Yes answers have different response formats.
  prepare('A','application','讀懂表格','#page-10 .answer-book h3',q(1,1,14),
    '先看表格的兩個部分。大會職員要按第一部分安排參會、用餐及示範，第二部分才問公司背景。請在原來的空格作答。',
    '第 1 至 7 欄用數字、短語或剔號。第 8、9 欄留了橫線，要把意思寫成句子。');
  prepare('A','attendance','第 1 欄 · 出席日數','10-1',q(1,15),
    '先在 Skype 找到 Angel 更正的日數，再讀她下一句。公司打算參加大會的全部日子嗎？',
    '大會為期多久和公司會去幾天是兩個問題。找出含有 all 的一句。');
  prepare('A','delegates','第 2 欄 · 出席代表','10-2',q(1,16),
    '沿着 Mabel 的名單數出會到場的同事，寫下總人數。','先數對話雙方，再加入已答覆的 Tommy 和 Alex。留意 Sammy 有沒有答應出席。');
  prepare('A','diet','第 3 欄 · 特別膳食','10-3',q(1,17),
    '讀第 8 頁的三封電郵，找出誰需要哪一種餐，並交代人數。','由最下面 Angel 的電郵讀起。她同時說了自己和 Alex 的情況。');
  prepare('A','access','第 4 欄 · 其他需要','10-4',q(1,18),
    'Tommy 在提及膳食後還有一個請求。場地要提供甚麼便利？','access 指能夠出入場地。精確寫出需要，讓負責場地的職員可以照辦。');
  prepare('A','choice','第 5 欄 · 選一項','#page-10 .conference-choice',q(1,19,27),
    '找出 Angel 對示範遊戲的答覆，只剔一格。選 Yes 要繼續答第 6、7 欄，選 No 才可跳至第二部分。',
    '把回應和隨後談到的每日安排連起來讀。兩個方格互相排斥。');
  prepare('A','sessions','第 6 欄 · 示範場數','10-6',q(1,28),
    '把每天的示範次數乘以出席日數。先寫總數，再補充每天的安排。','on each day 說的是頻率。大會要為整段會期預留場次。');
  prepare('A','players','第 7 欄 · 每場玩家','10-7',q(1,29),
    '找回 Angel 在示範問題後給的數字，用一個名詞表明你在數誰。','each demo 把範圍限在一場。可以用討論區的分隊規則驗算。');
  prepare('A','company','第 8 欄 · 公司背景','10-company',q(1,30,38),
    '公司名稱已印好。請用幾句話交代成立原因、年份和現有規模，把過去和現在分開。','回看第一欄聆聽筆記。四位朋友是創辦人，別漏掉 Angel 更正人數的那句話。');
  prepare('A','games','第 9 欄 · 出版經驗','10-games',q(1,39,43),
    '先回答有沒有出版紀錄。有的話，按 If so 補上遊戲名稱及類別。','注意 published 的範圍。公司共製作了兩款遊戲，當時已出版哪一款？');
  prepare('A','review','核對九欄','#page-10 .answer-end',q(1,44,45),
    '遮住第 2、7 欄的數字。能分別從名單和遊戲規則找回答案嗎？第 8 欄應能看出公司現況，第 9 欄要有作品名稱和類別。','下方參考填法與答題簿分開。可以隨時回到原欄修訂答案。');

  const days = source('p7-054','全程出席','all 3 把更正後的三天會期變成公司實際參加的日數。','p7-053');
  model('A','days','第 1 欄 · 參加多久','1','[3] {days}',
    '職員要知道公司會到場多久。Angel 查清會期後，還決定三天都去。',
    ['數量大於一，時間單位用複數。放在數字後可一眼分辨日數和人數。'],
    '數字 + 時間單位','2 hours',[days]);
  model('A','delegates','第 2 欄 · 參會人數','2','[4] {people}',
    'Mabel、Angel、Tommy 和 Alex 都會去。剛加入公司的 Sammy 沒有列在出席名單內。',
    ['people 本身已是 person 的常用複數。這一格數的是參會代表。'],
    '人數 + people','6 people',[source('p7-038','出席總數','Mabel 用 us 把自己也算進去，Angel 接着確認這個總數。')]);
  model('A','diet','第 3 欄 · 膳食安排','3','[Vegetarian meals] {for} [one person]',
    '把 Tommy 的飲食習慣轉成可安排的餐種。其餘三人沒有特別飲食需要，所以只需供應給一位。',
    ['for 後面寫受惠者，讓職員看出要為多少人預備。one person 指用餐人數，並沒有把三天的餐數限為一份。'],
    '餐種 + for + 人數','Gluten-free meals for two guests',[
      source('p8-035','Angel 和 Alex 的回覆','any 承接前面的 special food needs。Angel 表明自己和 Alex 都沒有這一類需要。','p8-037'),
      source('p8-024','Mabel 的回覆','I eat anything 表示 Mabel 也毋須特別餐。'),
      source('p8-010','Tommy 的回覆','把自述 I am vegetarian 改成主辦單位可直接採取的安排。')]);
  model('A','wheelchair','第 4 欄 · 場地安排','4','[Wheelchair access] {for} [one person]',
    '同一位同事還要能夠坐輪椅出入場地，這屬於膳食以外的安排。',
    ['for 把服務和使用人數連起來。access 指進出的便利，不能省去，否則就像要求一張輪椅。'],
    '所需設施或服務 + for + 使用者','Step-free access for two visitors',[
      source('p8-013','通道要求','Tommy 說 I need，代表一人的需要。把 wheelchair access 完整保留下來。')]);
  model('A','demonstration','第 5 欄 · 示範選項','5','Yes [☑] No ☐',
    'Angel 已答應作示範。只在 Yes 旁打剔，讓職員知道後面兩欄適用。',[],
    'If Yes → 續答兩題　·　If No → Part 2','If yes, please give details.',[
      source('p7-059','示範決定','把 Yeah 放回 Mabel 問及 demonstration 的語境，再用下一句的安排確認。')]);
  model('A','sessions','第 6 欄 · 總場數','6','[3 demos] ({one per day})',
    '三天都出席，每天一次，合共三場。把總數放在前面，大會可以直接排期。',
    ['per 接單數時間單位，交代每隔多久做一次。括號內是總數的分配方法。'],
    '總數 + (次數 per + 單位)','6 sessions (two per day)',[
      days,source('p7-061','每天的示範次數','one demo 要連同 on each day 讀。只看 one 會把每日一次當作全期一次。','p7-060')]);
  model('A','players','第 7 欄 · 每場人數','7','[4] {players}',
    '每場由兩隊各兩人參加。雖然出席代表也有四人，兩個數字要分別有根據。',
    ['players 指參與遊戲的人。題目已限定 each demo，這裏毋須乘以場數。'],
    '人數 + 角色名詞的複數','8 competitors',[
      source('p7-066','每場玩家','Four 回答的是上一句 players 的問題。兩隊各兩人的規則也可驗證這個答案。')]);

  model('A','founding','第 8 欄 · 創業經過','8','[Four friends] {founded} the company {in} [2016] {to make} [their own board games].',
    '把創辦人、年份和創業動機寫在同一句。公司後來需要籌錢，那是製作成本帶來的問題。',
    ['一般過去式把成立公司寫成已發生的事。','接年份，指出成立時間。','to 加動詞原形交代四人創業的目的。their own 讓讀者看出他們想製作自己的遊戲。'],
    '創辦人 + founded + 機構 + in + 年份 + to + 動詞原形','Three students founded the club in 2021 to teach chess.',[
      source('audio-066','創辦人','Angel 把自己包括在 we 之內。Sammy 後來才加入。','audio-069'),
      source('audio-093','成立年份','Angel 說出確實年份，表格採用 2016，日後閱讀仍然清楚。'),
      source('audio-070','成立目的','轉述成第三人稱時，把 our own 改成 their own。')]);
  model('A','members','第 8 欄 · 現有規模','8','We {now have} [five members].',
    '另起一句交代今天的規模。四位創辦人加上新聘的 Sammy，現時共有五名成員。',
    ['now 把時間拉回現在，have 用一般現在式。以公司口吻寫 We，和上一句的創辦人區分。'],
    'We now have + 現有數量','We now have twelve volunteers.',[
      source('audio-080','更正後的人數','actually 引出修正。先前答應「四人」後，Angel 想起新同事，改為五人。')]);
  model('A','published','第 9 欄 · 先答是否','9','[Yes].',
    '這一欄沒有選項，要把肯定答案寫在橫線上。後面的 If so 還要求兩項資料。',[],
    'Yes. + 一句具體說明','Yes. We released a puzzle game last spring.',[
      source('audio-183','出版狀態','published the first one 證實已有作品正式推出。第二款仍在製作。')]);
  model('A','debut','第 9 欄 · 名稱和種類','9','We {published} [Death Kick], {a} [Kung Fu card game].',
    '寫出已出版的舊作，再用一個名詞短語補充題材和遊戲類型。',
    ['用過去式指出曾經出版的作品，配合前一句的肯定答覆。','逗號後用 a 引出一款作品的類別。這個名詞短語與前面的名稱指同一款遊戲。'],
    'We published + 名稱, a/an + 類別.','We published Night Train, a mystery novel.',[
      source('audio-187','舊作名稱','first game 把 Death Kick 和仍在製作的新作分開。'),
      source('audio-196','作品類別','保留 Angel 確認的 Kung Fu 和 card game，兼顧題材和玩法。')]);

  // Task 6 · subject and two body fields on QAB pp. 2–3.
  prepare('B','audience','辨認收件人','#page-11 .answer-book h3',q(2,1,7),
    '以 Sammy Tsang 的身分代表公司聯絡 Paul Achebe。想一想，Paul 打開電郵後最想先知道甚麼？請用約 120 個英文字完成邀請。',
    '請求在前，簡介在後。Paul 要知道你想他拍甚麼片、放在哪裏，還要了解遊戲適合誰和怎樣才算贏。');
  prepare('B','subject','擬定主旨','11-subject',q(2,8),
    '在 Subject 欄用一行寫明來意、新遊戲的名稱和平台。','Angel 的主旨是給同事看的。把它換成收件人一眼能看懂的邀請。');
  prepare('B','message','寫邀請及玩法','11-email',q(2,9),
    '先表明身分，感謝上次的評論，再客氣地邀請 Paul。另起一段說明遊戲的年齡層、題材、棋盤、組隊、路線和勝出條件。',
    '試用一條問句邀請 Paul，給他選擇的餘地。介紹玩法時，檢查讀者能否分清一人先到和全隊到達。');
  prepare('B','closing','請對方回覆及署名','12-email-cont',q(3,1,2),
    '確認 Paul 知道如何回覆，再核對稱呼和署名。上一頁如已寫完，這個續頁可留空。',
    '兩頁合計約 120 字。全封信只需一個主旨。把公司的內部跟進留給下一題。');

  model('B','subject','主旨','subject','{Invitation to review} [Escape to Hong Kong Island] {on} [YouTube]',
    'Paul 還沒打開郵件，就能從主旨知道邀請他做甚麼、評論哪一款遊戲及在哪裏發表。',
    ['用名詞 Invitation 點明來意。to 後接原形動詞，說出邀請內容。','引出發布平台。遊戲名稱接在 review 後，位置清楚。'],
    'Invitation to + 動詞 + 對象 + on + 平台','Invitation to discuss your novel on our podcast',[
      source('p5-004','遊戲全名','討論區標題確認新作名稱。保留 to 和 Island，以免改變遊戲名稱。'),
      source('p4-019','影片及平台','主旨用 review 概括請求和 YouTube 平台，正文再清楚點明影片形式。','p4-017','p4-018')]);
  model('B','greeting','電郵稱呼','greeting','{Dear Mr} [Achebe],',
    '題目給出 Paul Achebe 的全名。對方是曾為公司評論遊戲的外界人士，用姓氏保持禮貌。',
    ['Dear 引出收件人，Mr 後接姓氏。英式寫法的 Mr 可省略句點，稱呼後加逗號。'],
    'Dear + 稱謂 + 姓氏,','Dear Ms Wong,');
  model('B','identity','代表公司來信','opening','I am [Sammy Tsang], {writing on behalf of} [Griffin Workshop].',
    'Paul 需要知道誰在聯絡他，以及這項邀請代表哪家公司。',
    ['writing 的人就是句首的 I。on behalf of 後接所代表的機構名稱，表明這是公司的邀請。'],
    'I am + 姓名, writing on behalf of + 機構.','I am Kelly Lam, writing on behalf of the Drama Club.',[
      source('p2-003','寫信人','情境中的 you 是 Sammy。寫信時改用 I，署名也要一致。'),
      source('p2-005','公司名稱','Griffin Workshop 是發出邀請的機構。保留它的正式名稱。')]);
  model('B','thanks','承接上次評論','opening','{Thank you for reviewing} our game *[Death Kick]* [last year].',
    '一句道謝讓 Paul 想起上次評論的作品，再自然轉到這次的新邀請。',
    ['for 是介詞，後面用 reviewing 說出感謝的事情。last year 放在句末，修飾上次的評論。'],
    'Thank you for + 動詞-ing + 對象.','Thank you for judging our contest last month.',[
      source('p4-020','上次合作','He 指 Paul。上一年的事情是評論舊作，不能由此推斷遊戲出版年份。','p4-021'),
      source('audio-187','上次的作品','由 Angel 的訪問補回 our other game 的名稱。')]);
  model('B','invitation','邀請拍攝影片','request','{Would you be willing to} produce a [video review] of our [latest board game], *[Escape to Hong Kong Island]*, {for} [YouTube]?',
    '直接請 Paul 為新作拍攝 YouTube 評論影片。用問句讓對方可以接受或婉拒。',
    ['詢問對方的意願。to 後面的 produce 用原形，表明希望他製作影片。','指出影片預定在哪個平台使用。兩個逗號之間補上遊戲名稱。'],
    'Would you be willing to + 動詞 + 成品 + for + 用途?','Would you be willing to record an introduction for our exhibition?',[
      source('p4-023','禮貌邀請','上司請 Sammy 去問意願。寫給 Paul 時把 ask him 改成直接向 you 提問。'),
      source('audio-209','新舊作品','latest game 指向這次拍片的遊戲，與前一句提到的 Death Kick 分開。'),
      source('p4-017','拍攝要求','video review 交代形式，for YouTube 交代平台。兩項都要讓 Paul 看見。','p4-018','p4-019')]);

  model('B','audience','對象、題材及棋盤','rules','{Designed for} players {aged} [12 to 15], this [zombie game] {uses} [a map of Hong Kong] {as its board}.',
    '把 Angel 特別要求的年齡放在句首。再讓評論員想像桌上實際攤開的棋盤。',
    ['省去 This game is，逗號後面要由被設計的遊戲作主語。','跟在 players 後限定年齡，把錄音中的 young teenagers 說得更準確。','由單數主語 game 帶出棋盤用甚麼做成。','as 說明地圖在遊戲中充當甚麼。its 指這款遊戲。'],
    'Designed for + 對象, 產品 + uses + 物件 + as + 用途.','Designed for learners aged 8 to 10, this kit uses buttons as counters.',[
      source('audio-249','目標玩家','Angel 說的是年輕的青少年。父母可能付款購買，卻不是這裏問的目標玩家。'),
      source('p5-048','確切年齡','設計者在討論區補充了上下限，讓 Paul 可以清楚辨認玩家年齡。'),
      source('p5-024','遊戲題材','用 zombie 作名詞修飾 game，直接交代主題。'),
      source('audio-210','設計者的說法','Angel 在介紹新作時也確認了題材，可放心把這點和討論區的玩法放在一起。'),
      source('audio-216','故事背景','錄音確認遊戲以香港為背景。要知道地圖有甚麼用途，還要看討論區設計者的說明。'),
      source('p5-033','棋盤設計','香港是故事背景，香港地圖更是實際的棋盤。後一點讓玩法更具體。','p5-032')]);
  model('B','teams','分成兩隊','rules','Players {form} [two teams of two].',
    'Paul 要準備四名玩家。短短一句已說明有幾隊和每隊幾人。',
    ['用一般現在式介紹規則。two teams 數隊伍，of two 說明每隊人數。'],
    'Players form + 數目 + teams of + 每隊人數.','Players form three teams of four.',[
      source('p5-079','兩個數字','把設計者的 two teams 和 2 players in each team 合併成 two teams of two。','p5-078')]);
  model('B','route','起點與目的地','rules','{Starting in} [Kowloon], they {move across} the map {towards} [Hong Kong Island].',
    '從起點寫到移動方向，讓 Paul 能沿地圖想像一局遊戲。下一句才說勝出條件。',
    ['先說出發地。執行 starting 和 move 的都是 they，指上一句的 Players。','across 帶出玩家在棋盤上的移動。','表示朝某處前進，沒有說第一個到達的人已經獲勝。'],
    'Starting in + 起點, they move across + 範圍 + towards + 目的地.','Starting in the garden, they move across the courtyard towards the hall.',[
      source('audio-221','出發點','訪問清楚說明從九龍出發。'),
      source('p5-034','地圖上的移動','把討論區的 you 改成 they，承接上一句的玩家。'),
      source('audio-226','終點','目的地是香港島，香港地圖則是整個遊戲的棋盤。')]);
  model('B','winning','團隊勝出條件','rules','Teammates {must} [work together], {as} a team wins {once} [both its members] {have reached} the island.',
    '把合作的原因和勝出條件連在一起。兩名隊員都到達才算贏，一人先到仍未足夠。',
    ['must 加原形動詞，表明合作是規則所需。','在這裏引出原因，回答為何必須合作。','引出勝出的那一刻。both 指同一隊的兩人。','強調到達的動作已完成，這時隊伍才達成條件。'],
    '隊員 + must + 行動, as + 隊伍 + wins once + 條件完成.','Partners must cooperate, as a pair wins once both players have finished.',[
      source('p5-073','合作要求','發帖人的 have to 可改用 must，保留必要性。'),
      source('audio-231','Angel 的更正','everybody in your team 配合每隊兩人的規則，改寫成 both its members。','audio-230'),
      source('audio-238','勝出判準','把 if 提出的完整條件和 you’ve won 連起來，避免錯用主持人「第一人到達」的猜測。','audio-236')]);
  model('B','reply','邀請回覆','reply','{Please let us know} {if} you are interested.',
    '告訴 Paul 下一步可以怎樣回覆，讓他考慮是否接受邀請。',
    ['let 後面是 us 和動詞原形 know。用 us 代表公司收取回覆。','把回覆放在對方有興趣的情況下，語氣較柔和。'],
    'Please let us know if + 情況.','Please let us know if you would like a sample.');
  model('B','farewell','禮貌結語','farewell','{Yours sincerely},',
    '開首用 Mr Achebe 稱呼一位已知姓名的人，這裏用相配的正式結語。',
    ['整組用作信末結語，逗號後換行署名。Yours 沒有撇號。'],
    'Dear + 姓氏稱謂 … Yours sincerely,','Dear Dr Lee, … Yours sincerely,');
  model('B','signature','寫信人署名','signature','[Sammy Tsang]',
    '用全名回應開首的自我介紹。Paul 收到回覆時能確認一直與他聯絡的人。',[],
    '名字 + 姓氏','Chris Wong');

  // Task 7 · Percentages belong to the questions. Comments have no denominators.
  prepare('C','brief','讀懂報告要求','#page-12 .answer-book h3:last-of-type',q(3,3,10),
    '公司會議需要一份約 150 字的報告。先用第 6 頁交代試玩結果和問題，再用第 9 頁說明已完成和待辦的工作。',
    '第 7 題指定資料簿。試玩者的實際評語才是這份報告的根據。');
  prepare('C','findings','標題及問卷結果','12-report',q(3,11,12),
    '先擬標題，用一兩句交代調查背景和目的。每幅圖找出題目、最大的一組及其百分比。把個別評語和整體數據分開寫。',
    '第一幅圖沒有評語，也要概括。第二幅問是否容易學，留意最大的一組選的是哪個答案。');
  prepare('C','action','交代跟進進度','13-report-cont',q(4,1),
    '另起一段，把三位同事各自的工作與他們後來的回覆配對。這個續頁沿用原題目，無須再寫標題。',
    '把分工和實際進度分開。查看消息日期，才把 next Wednesday 轉成開會時仍然清楚的日期。');
  prepare('C','review','按會議需要校對','#page-13 .answer-end',q(4,2,3),
    '同事能看出玩家整體反應、三個問題，以及誰已經做了甚麼嗎？最後核對 Ryan 的計劃有沒有被誤寫成已交稿。',
    '報告以進度作結，省去電郵式道別。約 150 字指兩頁合共的篇幅。');

  model('C','title','報告標題','title','[Escape to Hong Kong Island] – [Questionnaire Results] {and} [Follow-up Action]',
    '會議可能同時討論多件事。標題先標明遊戲，再並列問卷和跟進兩項內容，方便同事翻查。',
    ['連接兩個地位相同的名詞短語。破折號前是調查對象，後面是報告範圍。'],
    '項目名稱 – 結果 and 跟進工作','Summer Camp – Survey Findings and Next Steps',[
      source('p6-001','調查對象','問卷頁的標題把試玩結果和遊戲全名連起來。第二項工作則由報告題目指定。')]);
  model('C','occasion','試玩和調查','intro','{After} [Monday’s playtest], we {gave} the players [a questionnaire].',
    '先說明問卷由誰在甚麼情況下填寫。同事才知道下文指試玩者的反應。',
    ['接表示事件的名詞短語，清楚排出先試玩後派問卷的次序。Monday’s 表明試玩日。','過去式交代已完成的行動。先放接收者 the players，再放派發的物品。'],
    'After + 活動, we gave + 對象 + 物品.','After the workshop, we gave participants a survey.',[
      source('p4-028','調查時間和次序','把 tested、on Monday 和 afterwards 濃縮到句首，保留先試玩、後派問卷的順序。','p4-029','p4-030')]);
  model('C','purpose','交代報告範圍','intro','{This report summarises} [their feedback] {and} [our progress].',
    '從試玩背景轉到會議需要。their 指玩家，our 指公司，同事可預期下文會談兩組人的不同事情。',
    ['一般現在式說明這份文件的功能。report 是單數，所以動詞加 s。','把兩個受詞放在同一個動詞後，呼應接下來的兩個小標題。'],
    'This report summarises + 調查所得 + and + 跟進情況.','This report summarises student concerns and our response.');
  model('C','heading-results','小標題 · 調查結果','heading','{Questionnaire results}',
    '這部分只整理玩家反應。把公司的行動留到下一個小標題，同事可以分開查閱。',
    ['Questionnaire 作名詞修飾 results，讓讀者知道數據從哪裏來。多條問題有多項結果，用複數。'],
    '調查方式 + results','Interview results');
  model('C','contrast','整體喜好和學習難度','findings','{Although} [83%] of respondents [liked the game overall], [82%] {found it difficult to learn}.',
    '把看似矛盾的兩項結果放在一起。玩家可以喜歡遊戲，同時覺得它難學。兩個百分比分別來自兩道問題。',
    ['先承認整體評價好，逗號後再突出難度。主句毋須另加 but。','found 在這裏指試玩者的感受。it 承接 the game，difficult 說明評價，to learn 指難在哪方面。'],
    'Although + 正面結果, 受訪者 + found + 事物 + difficult to + 動詞原形.','Although visitors liked the app, many found it difficult to navigate.',[
      source('p6-006','整體喜好','第一題問是否喜歡遊戲，83% 選 Yes。不要把回答 It’s OK 的人合併進去。'),
      source('p6-013','學習難度','第二題問是否容易學。82% 選 No，改用 difficult 時便要去掉否定詞。')]);
  model('C','examples','說明書的問題','findings','Feedback {highlighted the need for} [more examples in the rulebook].',
    '補充一項具體的改善需要。問卷沒有說全體覺得難學的人都提出這個要求。',
    ['highlighted 指評語指出了某件事。the need for 後接名詞，將原本的建議濃縮成一項需要。'],
    'Feedback highlighted the need for + 具體改善項目.','Feedback highlighted the need for clearer signs.',[
      source('p6-015','說明書評語','這項文字意見沒有獨立百分比。保留 more，表示現有例子仍不足。')]);

  model('C','artwork','卡牌插畫的數據','cards','{As for} the cards, [79%] {disliked} [the artwork].',
    '從說明書轉到卡牌。評價的對象限定為插畫，以免同事誤以為玩家不喜歡整款遊戲。',
    ['用名詞 the cards 引出新話題，後面加逗號。','把問卷的 like 和答案 No 合成一個過去式動詞，直接接 the artwork。'],
    'As for + 話題, 百分比 + disliked + 具體項目.','As for the website, 60% disliked the layout.',[
      source('p6-019','插畫評價','第三題清楚限定 artwork on the cards。79% 選 No，這個比例只說明喜好。')]);
  model('C','childish','一則評語的分量','cards','{One comment suggested} it {looked} [too childish for teenagers].',
    '這個理由來自一則留言。把意見歸給留言者，避免把個人看法說成所有填問卷的人的結論。',
    ['One 限定來源數量。suggested 後接一個完整意思，保留由評語推知的判斷。','接形容詞，說明插畫給人的印象。too…for 表達畫風和玩家年齡不配合。'],
    'One comment suggested + 事物 + looked too + 形容詞 + for + 對象.','One comment suggested the poster looked too formal for children.',[
      source('p6-022','年齡和畫風','留言把青少年和小學生對照。把感嘆句改成客觀轉述，別加入錄音中關於暴力畫面的推測。','p6-021')]);
  model('C','map','地圖清晰度','map','The map {was unclear to} [91% of respondents].',
    '用地圖作主語，讓讀者由卡牌順勢轉到另一件遊戲配件。',
    ['unclear 概括 Not clear。to 後接感到看不清楚的人，指出這是試玩者的評價。'],
    '項目 + was unclear to + 百分比 + of respondents.','The timetable was unclear to 30% of respondents.',[
      source('p6-026','地圖評價','第四題最大的一組選 Not clear。保留圖上的 91%，問卷沒有提供人數。')]);
  model('C','legibility','兩項閱讀困難','map','{Comments indicated that} the print was [too small] {and} the [red text] {could not be seen}.',
    '兩項留言分別指出字體和顏色的問題，為下一段 Tommy 已做的兩項修改提供背景。',
    ['用複數 Comments 交代依據。that 後面的兩項內容都屬於留言。','把各有主語的兩個問題連起來，沒有替它們分配百分比。','could not 表示當時無法看見。be seen 把焦點放回紅字，毋須重複說是誰看不見。'],
    'Comments indicated that + 問題一 + and + 事物 + could not be + 過去分詞.','Comments indicated that the room was noisy and the guide could not be heard.',[
      source('p6-028','字體大小','把 font size is far too small 改寫成過去式，省去感嘆號，保留字太小的意思。'),
      source('p6-029','紅字問題','原文用 you 指看地圖的人。轉成被動語態，保留看不清紅字這個問題。')]);
  model('C','heading-action','小標題 · 跟進行動','heading','{Follow-up action}',
    '從問卷結果轉到公司進度，讓同事能直接找到工作分配和完成情況。',
    ['Follow-up 放在 action 前作修飾語，兩字之間有連字號。若用動詞則分開寫 follow up。'],
    'Follow-up + 工作名詞','Follow-up arrangements');
  model('C','tommy','Tommy 已完成的修改','completed','{In response}, Tommy {has enlarged} the [text on the map] {and changed} it [from red to black].',
    '由玩家面對的兩個問題，帶出 Tommy 已完成的兩項修改。沒有再做調查，便不能聲稱玩家都滿意了。',
    ['承接上一段的問題，說明改動有原因。','has 加過去分詞，交代修改已經完成，開會時可用新版。','changed 和 enlarged 共用 has。it 指地圖上的文字，from…to 交代顏色的起點與結果。'],
    'In response, 人名 + has + 過去分詞 + and + 過去分詞 + 受詞.','In response, Ken has enlarged the labels and moved them to the front.',[
      source('p9-012','Tommy 的分工','先知道 Tommy 負責地圖文字，才明白他在回覆中指哪一部分。'),
      source('p9-017','完成狀態','I’ve now changed 是完成報告，和 Angel 較早的工作分配不同。'),
      source('p9-019','新字色及大小','black 和 bigger font 分別對應顏色與字體。原來的紅色由問卷留言證明。','p9-018'),
      source('p6-029','原來的字色','Tommy 只提到新顏色。回到問卷，才能寫出 from red to black 的起點。')]);
  model('C','pending','轉入待辦事項','pending','[Two tasks] {remain}.',
    '先點出尚餘兩項工作，再分別交代說明書和插畫。這個數字來自三項工作扣除 Tommy 已完成的一項。',
    ['remain 在這裏表示仍然剩下。主語是兩項工作，所以用原形而非 remains。'],
    '數目 + tasks remain.','Three repairs remain.');
  model('C','mabel','Mabel 尚待加例子','pending','Mabel {has yet to add} [more examples] to [the rulebook].',
    '把群組中第一人稱的回覆改成姓名和進度。客觀說明未完成的工作，省去假期和道歉。',
    ['has yet to 後接原形 add，表示截至目前仍未做，但預期會做。add A to B 指把 A 加進 B。'],
    '人名 + has yet to + 動詞原形 + 具體工作.','Mary has yet to check the figures.',[
      source('p9-010','說明書負責人','Angel 最初把說明書交給 Mabel。這一句只分工，仍要看回覆。'),
      source('p9-024','例子仍未加上','把 Mabel 的 I haven’t added 改成第三人稱，保留尚未完成的意思。')]);
  model('C','alex','Alex 等候新插畫','pending','Alex {is still awaiting} [new card artwork].',
    '接着交代第二項待辦工作。Alex 負責跟進，畫師 Ryan 才是預備新圖的人。',
    ['is awaiting 指目前正在等候。still 表明等待尚未結束。await 直接接等候的東西，若用 wait 則要加 for。'],
    '人名 + is still awaiting + 所等候的事物.','Ann is still awaiting the final design.',[
      source('p9-011','插畫負責人','Angel 指派 Alex 跟進插畫。'),
      source('p9-036','未交圖的狀態','Ryan 說還未有時間，下一句才談將來交稿。由此可見 Alex 仍未收到新圖。')]);
  model('C','delivery','交稿計劃和日期','pending','He {reports that} the artist, Ryan, {plans to send} it to him {on} [18 April].',
    'He 和 him 都指 Alex，it 指新插畫。把消息來源和畫師的計劃寫清楚，讓同事知道何時可再跟進。',
    ['由 Alex 轉述消息，that 後的行動者是 Ryan。','plans to 接動詞原形，交代安排，保留尚未交圖的狀態。send it to him 表明 Alex 是收件人。','接確實日期。以 4 月 12 日的訊息為準，把下星期三換成 4 月 18 日。'],
    '消息來源 + reports that + 負責人 + plans to + 動詞 + on + 日期.','Ben reports that the designer plans to deliver the files on 6 May.',[
      source('p9-035','消息由誰轉述','Alex 在群組轉述 Ryan 的話，故用 reports that 表明消息來源。'),
      source('p9-022','訊息日期','先定位這封訊息屬於 2018 年 4 月 12 日，再推算 next Wednesday。'),
      source('p9-038','交圖安排','Ryan 打算在下一個星期三把新圖傳給 Alex。由星期四 4 月 12 日向後數六天，是 4 月 18 日。','p9-037')]);

  add('C','complete','review','三份答案核對',{
    target:() => document.querySelector('#b1s5-audit'),
    help:'核對題目指定的讀者。表格交給大會，電郵寫給 Paul，報告供同事開會用。'
  });
  const esc = s => B.esc(String(s));
  const taskNames = Object.keys(tasks);
  const indexes = new Map(steps.map((s,i)=>[s.id,i]));
  const firstFor = task => steps.find(s=>s.task===task);
  const modelIndexes = new Map(steps.flatMap((s,i)=>s.type==='model'?[[s.unitId,i]]:[]));
  const noteKeys = {
    'audio-066':'founders', 'audio-070':'founders', 'audio-093':'year','audio-080':'members',
    'audio-183':'published','audio-187':'debut','audio-196':'kungfu','audio-209':'latest',
    'audio-210':'latest','audio-216':'setting','audio-221':'route','audio-226':'route',
    'audio-231':'team','audio-238':'team','audio-249':'audience'
  };
  const state = () => B.state.data[5];
  function resume(task) {
    const saved = byId.get(state()?.positions?.[task]);
    return (saved?.task===task && saved.type!=='complete' ? saved : firstFor(task)).id;
  }
  function cutoff(index,task) {
    if (steps[index]?.type==='complete' || steps[index]?.task===task) return index;
    return indexes.get(resume(task)) ?? -1;
  }
  // A source is consumed at its own visit, never merely by opening the sentence.
  // Switching tasks does not lose an essay's last inspected evidence.
  function used(index,task) {
    const active = task ? [task] : taskNames;
    const caps = Object.fromEntries(active.map(t=>[t,cutoff(index,t)]));
    const ids = new Set();
    steps.forEach((s,i)=>{
      if (s.type==='source' && i<=caps[s.task]) s.ref.ids.forEach(id=>ids.add(id));
    });
    return [...ids];
  }
  const blocks = new Map(), sections = new Map();
  function element(tag,cls,content) {
    const n=document.createElement(tag);
    n.className=cls;
    if (content!==undefined) n.textContent=content;
    return n;
  }
  function patternMarkup(unit) {
    return esc(unit.copy)
      .replace(/\[([^\]]+)\]/g,'<mark class="b1s5-key">$1</mark>')
      .replace(/\{([^}]+)\}/g,'<span class="b1s5-syntax">$1</span>')
      .replace(/\*([^*]+)\*/g,'<em>$1</em>');
  }

  function application(body) {
    const excerpt = (begin,end) => q(1,begin,end).map(id=>B.records[id].excerpt).join(' ');
    const form = element('div','b1s5-form');
    form.append(element('h4','b1s5-form-title',excerpt(13)),element('h5','b1s5-sub',excerpt(14)));
    const table=element('table','b1s5-table');
    table.setAttribute('aria-label','Part 1 – Your conference needs');
    const tbody=table.createTBody();
    [15,16,17,18,19,28,29].forEach((number,index)=>{
      const row=tbody.insertRow(), head=element('th','',excerpt(number,number===19?24:number));
      head.scope='row';
      row.append(head);
      const answer=row.insertCell();
      blocks.set('A'+(index+1),answer);
    });
    form.append(table,element('h5','b1s5-sub',excerpt(30)));
    const name=element('p','b1s5-printed',excerpt(31)+' ');
    name.append(element('em','',excerpt(32)));
    form.append(name,element('p','b1s5-printed',excerpt(33,34)));
    const questions=element('ul','b1s5-bullets');
    for (let i=35;i<=37;i++) questions.append(element('li','',excerpt(i)));
    const background=element('p','b1s5-fill'), game=element('p','b1s5-fill');
    blocks.set('A8',background);
    blocks.set('A9',game);
    form.append(questions,background,element('p','b1s5-printed',excerpt(39,42)),game);
    body.append(form);
  }
  function createModel(task) {
    const {number,title,page} = tasks[task];
    const section = element('section','b1s5-sheet');
    section.dataset.task=task;
    section.lang='zh-Hant';
    section.setAttribute('aria-label','第 '+number+' 題'+title+'參考答案');
    const header=element('header','b1s5-bar');
    header.append(element('span','', '第 '+number+' 題 · '+title),
      element('strong','',task==='A'?'參考填法':'參考範文'));
    const body=element('div','b1s5-copy');
    body.lang='en';
    section.append(header,body);
    if (task==='A') application(body);
    for (const u of models.values()) {
      if (u.task!==task) continue;
      const b=task+u.block;
      let block=blocks.get(b);
      if (!block) {
        const tag=u.block==='title'?'h4':u.block==='heading'?'h5':'p';
        block=element(tag,'b1s5-'+u.block);
        if (u.block==='subject') block.append(element('strong','','Subject: '));
        body.append(block);
        if (u.block!=='heading') blocks.set(b,block);
      } else if (block.childNodes.length) block.append(' ');
      const node=element('span','b1s5-unit');
      node.dataset.unit=u.unitId;
      node.innerHTML=patternMarkup(u);
      if (u.key==='demonstration') {
        node.setAttribute('role','img');
        node.setAttribute('aria-label','Yes selected, No blank');
      }
      block.append(node);
      nodes.set(u.unitId,node);
    }
    document.querySelector('#page-'+page+' .answer-end').after(section);
    sections.set(task,section);
  }
  function init() {
    if (sections.size) return;
    taskNames.forEach(createModel);
    const audit=element('section','b1s5-audit');
    audit.lang='zh-Hant';
    audit.id='b1s5-audit';
    audit.setAttribute('aria-label','三份答案核對');
    audit.append(element('h4','','回到你的答案'));
    for (const task of taskNames) {
      const {number,title}=tasks[task];
      const button=element('button','b1s5-button','第 '+number+' 題 · '+title);
      button.type='button';
      button.addEventListener('click',()=>B.go(5,firstFor(task).id));
      audit.append(button);
    }
    sections.get('C').after(audit);
    // A learner edit repaints Stage 3's generated lines. Restore only existing usage,
    // without restarting an animation, touching the input, or moving the reader.
    const restoreInk = event => {
      if (!event.target.matches('textarea[data-note]') ||
          !document.body.matches('.b1-open[data-b1-stage="5"]')) return;
      for (const key of priorUse) B.stages[3].note(key)?.classList.add('b1s5-note-used');
    };
    const sheet=document.getElementById('page-3');
    sheet.addEventListener('input',restoreInk);
    sheet.addEventListener('focusout',restoreInk);
  }

  // Every printed QAB prompt stays available in the dock, grouped by response space.
  function originalNotes(ids) {
    const list=ids.map(id=>{
      const record=B.records[id];
      return '<details data-b1s5-origin="'+id+'"><summary>'+esc(record.excerpt || record.zh || record.title)+'</summary>'+
        B.analysis(id)+'</details>';
    }).join('');
    return '<details class="b1s5-origins"><summary>答題簿逐項分析</summary>'+list+'</details>';
  }
  function explanation(unit) {
    const phrases = unit.syntax.map((p,i)=>
      '<div><dt lang="en">'+esc(p)+'</dt><dd>'+esc(unit.phrases[i])+'</dd></div>').join('');
    return (phrases?'<h3>句式拆解</h3><dl class="b1s5-syntax-guide">'+phrases+'</dl>':'')+
      '<div class="b1s5-transfer"><h3>'+(unit.block==='5'?'條件和填法':'可重用的寫法')+
      '</h3><p>'+esc(unit.frame)+'</p><p class="b1s5-example"><span>換個例子</span> <i lang="en">'+
      esc(unit.example)+'</i></p></div>';
  }
  function jumpButton(id,label) {
    return '<button type="button" class="b1s5-button" data-b1s5-jump="'+esc(id)+'">'+esc(label)+'</button>';
  }
  // Build a task-specific outline before drafting. The checklist belongs to the slot,
  // not to the text of a student's answer or the stage completion counter.
  const preparation = {
    A:{
      outline:[
        ['第 1 至 4 欄','把出席日數和人數分開，再按姓名核對膳食和進出場地的需要。'],
        ['第 5 至 7 欄','先選是否示範，再決定哪些欄目適用。把總場數和每場人數分開。'],
        ['第 8、9 欄','公司成立的原因、年份和現況寫一段，出版紀錄另寫一段。']
      ],
      checks:[
        ['attendance','日數和代表人數都有根據。'],
        ['services','兩種特別需要都寫明服務及人數。'],
        ['demos','只剔一格，總場數和每場人數分開計算。'],
        ['history','公司背景分清成立時和現在，已出版的作品附有名稱和類別。']
      ]
    },
    B:{
      outline:[
        ['主旨與開首','讓 Paul 看出來意。表明身分，提起上次合作。'],
        ['邀請','用問句說明要他製作甚麼、評論哪款遊戲、放在哪裏。'],
        ['玩法','從適合的玩家說到棋盤和組隊，再按先後順序說明路線與勝出條件。'],
        ['結尾','邀請回覆，寫上與稱呼相配的結語，再署名。']
      ],
      checks:[
        ['voice','由 Sammy 代表公司寫給 Paul，語氣有禮。'],
        ['review','分清兩款遊戲，清楚說明這次的邀請和發布平台。'],
        ['rules','有具體年齡、玩法、路線及全隊勝出條件。'],
        ['length','兩頁合共約 120 字，收件人知道怎樣回覆。']
      ]
    },
    C:{
      outline:[
        ['標題與目的','寫明哪款遊戲、怎樣取得意見，以及會議要了解哪兩方面。'],
        ['調查結果','逐圖核對問題、比例和方向。個別留言另用一句解釋。'],
        ['跟進工作','先交代已完成的修改，再列未完成項目、負責人和預定日期。']
      ],
      checks:[
        ['survey','四個百分比各自對應正確問題。'],
        ['comments','沒有把個別評語寫成所有人的意見。'],
        ['progress','分清已做、仍未做和預計交付的工作。'],
        ['length','約 150 字，用客觀語氣向同事報告，沒有電郵稱呼和署名。']
      ]
    }
  };
  function planner(step) {
    const {task}=step;
    const {outline,checks}=preparation[task];
    const first=firstFor(task)===step;
    const last=steps[indexes.get(step.id)+1]?.type==='model';
    const checked=state().checked;
    const plan=outline.map(([heading,action])=>'<li><b>'+esc(heading)+'</b>　'+esc(action)+'</li>').join('');
    const check=checks.map(([name,label])=>{
      const key=task+'-'+name;
      const saved=Array.isArray(checked)&&checked.includes(key);
      return '<label><input type="checkbox" data-b1s5-check="'+key+'"'+(saved?' checked':'')+'><span>'+esc(label)+'</span></label>';
    }).join('');
    return '<details class="b1s5-plan"'+(first?' open':'')+'><summary>先排好內容</summary><ol>'+plan+'</ol></details>'+
      '<details class="b1s5-plan"'+(last?' open':'')+'><summary>寫好後逐項核對</summary>'+check+'</details>';
  }
  function lesson(step) {
    const {type,task,ref}=step;
    const spec=tasks[task];
    if (type==='complete') return '<h2>三份答案核對</h2>'+
      '<ul><li>大會能按表格安排人數、膳食、場地及示範嗎？</li>'+
      '<li>Paul 知道要評論哪一款遊戲、如何玩和怎樣回覆嗎？</li>'+
      '<li>同事能分清問卷結果、個別評語、已完成和仍待處理的工作嗎？</li></ul>'+
      '<p class="b1-hint">參考答案和你在答題簿寫下的文字分開保留。你可回到任何一題繼續修訂。</p>';
    const title=B.badge(task)+'<h2>'+esc(step.label)+'</h2>';
    if (type==='draft') {
      const firstModel=steps.find(s=>s.task===task && s.type==='model');
      return title+'<p>'+esc(step.prompt)+'</p>'+planner(step)+
        '<div class="b1s5-links">'+jumpButton(firstModel.id,task==='A'?'查看參考填法':'查看完整範文')+'</div>'+
        originalNotes(step.records);
    }
    const unit=models.get(step.unitId);
    const quote='<blockquote lang="en">'+esc(unit.text)+'</blockquote>';
    if (type==='source') {
      const origin=B.records[ref.record];
      return title+'<p class="b1-hint">'+esc(B.recordRef(ref.record))+'</p>'+
        '<blockquote lang="en">'+esc(origin.quote)+'</blockquote><p>'+esc(ref.link)+'</p>'+
        '<button class="b1s5-button" data-b1s5-reopen type="button">重看原文</button>'+
        '<h3>用在這裏</h3>'+quote;
    }
    if (type==='return') return title+quote+'<p class="b1-hint">'+esc(ref.link)+'</p>'+explanation(unit);
    return title+quote+'<p>'+esc(unit.why)+'</p>'+explanation(unit)+
      '<div class="b1s5-links">'+jumpButton(firstFor(task).id,'回到'+spec.title+'作答')+'</div>';
  }
  function clearNotes() {
    document.querySelectorAll('.b1s5-note-used').forEach(node=>node.classList.remove('b1s5-note-used','b1s5-note-new'));
  }
  let priorUse = new Set();
  function mirrorNotes(step,index,reason) {
    clearNotes();
    const keys = new Set(used(index).map(id=>noteKeys[id]).filter(Boolean));
    for (const key of keys) {
      const node = B.stages[3].note?.(key);
      if (!node) continue;
      node.classList.add('b1s5-note-used');
      if (step.type==='source' && reason==='next' && !priorUse.has(key) && noteKeys[step.record]===key)
        node.classList.add('b1s5-note-new');
    }
    priorUse=keys;
  }
  function render(step,index,reason) {
    const data=state();
    if (step.type!=='complete') {
      data.positions ||= {};
      data.positions[step.task]=step.id;
    }
    for (const [unitId,node] of nodes) {
      const unit=models.get(unitId);
      node.classList.toggle('b1s5-reached',modelIndexes.get(unitId)<=cutoff(index,unit.task));
      node.classList.toggle('b1s5-current',step.unitId===unitId);
      if (step.unitId===unitId) node.setAttribute('aria-current','step');
      else node.removeAttribute('aria-current');
    }
    mirrorNotes(step,index,reason);
    return lesson(step);
  }
  function afterRender(step) {
    const body=document.getElementById('b1-lesson');
    for (const check of body.querySelectorAll('[data-b1s5-check]')) {
      check.addEventListener('change',()=>{
        const data=state();
        const selected=new Set(Array.isArray(data.checked)?data.checked:[]);
        if (check.checked) selected.add(check.dataset.b1s5Check);
        else selected.delete(check.dataset.b1s5Check);
        data.checked=[...selected];
        B.save();
      });
    }
    for (const link of body.querySelectorAll('[data-b1s5-jump]'))
      link.addEventListener('click',()=>B.go(5,link.dataset.b1s5Jump));
    if (step.type==='source') {
      // Show the whole supporting clause group in reading order.
      const open=()=>B.preview(step.ref.ids.length===1 ? step.record : [...step.ref.ids].sort());
      body.querySelector('[data-b1s5-reopen]').addEventListener('click',open);
      open();
    }
  }
  function leave() {
    clearNotes();
    priorUse.clear();
  }
  B.stages[5]={steps,init,render,afterRender,leave,used,resume};
})();
