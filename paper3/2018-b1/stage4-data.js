/* 2018 B1. Original DF order within each source, except the reply chain
 * (Angel's request before Mabel's and Tommy's replies). See the boundary
 * and decision registers in docs/paper3/2018-b1-stage4.md. */
(() => {
  'use strict';
  const B = window.B1;
  const pages = {5: [], 6: [], 7: [], 8: [], 9: []};
  const rid = (page, n) => 'p' + page + '-' + String(n).padStart(3, '0');
  // [first, last, primary] keeps all authored clause analyses in a single
  // grammatical sentence. Native scope distinguishes repeated names and replies.
  function row(page, scope, ...specs) {
    for (const spec of specs) {
      const [first, last, main] = Array.isArray(spec) ? spec : [spec, spec, spec];
      const records = Array.from({length: last - first + 1}, (_, i) => rid(page, first + i));
      const record = rid(page, main);
      const r = B.records[record];
      const quote = records.map(id => B.records[id].excerpt).join(' ') || r.visualDescription;
      pages[page].push({
        page, scope, key: records[0], records, record, quote, type: r.type,
        title: r.typeLabel.split('／').slice(1).join('／') || r.title,
        observation: !r.excerpt
      });
    }
  }
  function editorial(page, scope, key, quote, title, explanation) {
    pages[page].push({
      page, scope, key: 'p' + page + '-' + key, quote, title, type: 6,
      records: [], editorial: explanation
    });
  }
  function footer(page, meaning) {
    editorial(page, 'folio', 'folio', '2018-DSE-ENG LANG 3-B1-DF–' + page + '　' + page,
      '頁腳與資料簿頁碼', 'DF 是資料簿的代號。' + meaning);
  }
  row(7, 'heading', 1);
  row(7, 'contact', 2);
  for (const [label, title, explanation] of [
    ['Skype', '通訊軟件', '視窗顯示的是 Skype 對話。大會名稱要看 Mabel 在訊息內提及的活動。'],
    ['Contacts', '聯絡人選單', '通訊錄沒有說誰會參加，須逐個核對同事的答覆。'],
    ['Conversation', '交談選單', '這個選單只用來管理交談，沒有提供任何人數。'],
    ['Call', '通話選單', '通話功能不代表同事已致電主辦單位。'],
    ['View', '顯示選單', '這裏的 View 調整畫面，跟向參加者示範遊戲無關。'],
    ['Tools', '工具選單', '這是軟件工具，申請表沒有要求列出軟件功能。'],
    ['Help', '說明選單', '這個 Help 用來查詢軟件說明。參加者的特別需要須看本人回覆。']
  ]) editorial(7, 'skypeMenu', 'menu-' + label.toLowerCase(), label, title, explanation);
  row(7, 'filters', 3, 4, 5, 6, 7, 8);
  row(7, 'date', 9, 10);
  row(7, 'visual', 11);
  [
    [12, [13,14,14]], [15,16], [17,18,19], [20,[21,22,22],23],
    [24,25,26,27], [28,[29,30,30]], [31,32], [33,[34,36,36]],
    [37,38], [39,40], [41,42], [43,[44,45,44],46], [47,48],
    [49,50,[51,53,53],54], [55,[56,57,56]], [58,59,[60,61,61]],
    [62,63,64], [65,66], [67,[68,70,70],71], [72,[73,74,74],75,76],
    [77,[78,79,79],80,[81,84,84]], [85,86,87]
  ].forEach((specs, i) => row(7, 'turn-' + i, ...specs));
  footer(7, '頁碼 7 不代表大會為期七天。');
  row(7, 'next', 88);

  row(8, 'heading', 1);
  for (const [label, title, explanation] of [
    ['File', '郵件檔案選單', 'File 管理郵件檔案，不能當作 Angel 另附報名表的證據。'],
    ['Message', '郵件標籤頁', 'Message 顯示郵件工具。要分辨下方有幾封信，可沿虛線讀各組寄件人和時間。'],
    ['Junk', '垃圾郵件操作', '可把郵件標作垃圾郵件，沒有表示 Tommy 的回信不可信。'],
    ['Delete', '刪除操作', '畫面提供刪除功能，不能推斷有人取消參加。'],
    ['Reply', '回覆操作', 'Reply 讓收件人回信。誰實際回覆，要按每封信的 From 判斷。'],
    ['Reply All', '全部回覆操作', '這個按鈕可以回覆所有人。實際副本收件人要看 Cc 一欄。'],
    ['Forward', '轉寄操作', '有轉寄功能，未能證明有人把特別要求轉告主辦單位。'],
    ['Move', '移動郵件操作', 'Move 指移動郵件，跟大會場地的通道安排無關。'],
    ['Mark Unread', '標記未讀操作', '這個操作可以改變郵件的顯示狀態，不能判斷 Sammy 有否讀過。'],
    ['Follow up', '跟進標記操作', '這是郵件的跟進標記。第 7 題要查的修改進度另見群組訊息。']
  ]) editorial(8, 'mailTools', 'tool-' + label.toLowerCase().replace(' ', '-'), label, title, explanation);
  row(8, 'visual', 2);
  row(8, 'mail-2', 27,28,29,30,31,32,[33,34,34],[35,38,37],39,[40,41,40],42,43);
  row(8, 'mail-1', 17,18,19,20,21,22,[23,24,24],25,26);
  row(8, 'mail-0', 3,4,5,6,7,8,[9,10,10],[11,13,13],14,15,16);
  footer(8, '8 是郵件所在的頁數，信件先後仍以 Sent 為準。');

  row(5, 'heading', 1);
  row(5, 'browser', 2);
  for (const [label, title, explanation] of [
    ['File', '瀏覽器檔案選單', '這裏可處理網頁檔案，沒有交代遊戲內容。'],
    ['Edit', '瀏覽器編輯選單', 'Edit 是軟件功能，不能據此說插圖已經修改。'],
    ['View', '網頁檢視選單', 'View 只控制網頁顯示，跟 Paul 要做的影片評論無關。'],
    ['Go', '瀏覽器前往選單', '這個選單控制瀏覽方向，沒有指定玩家的起點或終點。'],
    ['Bookmarks', '網頁書籤選單', '只提供儲存網頁的功能，不代表這帖是官方說明。'],
    ['Tools', '瀏覽器工具選單', '工具列屬於瀏覽器，不能拿來描述棋盤或卡牌。'],
    ['Help', '瀏覽器說明選單', 'Help 提供瀏覽器說明，遊戲規則要從帖子及訪問確認。']
  ]) editorial(5, 'browser', 'menu-' + label.toLowerCase(), label, title, explanation);
  row(5, 'location', 3);
  editorial(5, 'location', 'go', 'Go', '前往網址按鈕', '網址右方的 Go 用來開啟網頁，跟遊戲中如何移動無關。');
  row(5, 'topic', 4);
  editorial(5, 'actions', 'track', 'Track this topic', '追蹤討論', '這個按鈕讓讀者追蹤新回帖，沒有說 Paul 已訂閱。');
  editorial(5, 'actions', 'email', 'Email this topic', '寄出討論', '分享網帖的按鈕沒有指定收信人。要邀請的對象由 Angel 指定。');
  editorial(5, 'actions', 'print', 'Print this topic', '列印討論', '這個按鈕用來列印帖子，不能證明遊戲已出版。');
  row(5, 'visual', 5);
  [
    [6,7,[8,9,9],10,[11,12,11]], [13,14,[15,16,16],17,18], [19,20,21],
    [22,23,24], [25,26,27,28,29], [30,31,32,[33,34,33]],
    [35,36,[37,38,38],39,40,41],
    [42,43,44,[45,46,46],[47,48,48],[49,50,50],51,52,53,54,55,56,[57,58,58]],
    [59,60,[61,63,62],[64,66,66],[67,68,67]], [69,70,[71,72,72],73],
    [74,75,76,[77,79,79]]
  ].forEach((specs, i) => row(5, 'post-' + i, ...specs));
  row(5, 'pages', 80);
  editorial(5, 'pages', 'reply', 'ADD REPLY', '加入回覆', '論壇成員可在此回帖，並非要求 Sammy 公開回覆邀請。');
  editorial(5, 'pages', 'topic', 'NEW TOPIC', '開新主題', '這是新增討論的功能，不能把它當作遊戲名稱或電郵主旨。');
  footer(5, '第 5 頁的 5 指論壇所在頁，與第幾題或玩家人數無關。');
  row(5, 'next', 81);

  row(6, 'heading', 1);
  row(6, 'visual', 2,3,4);
  row(6, 'chart-0', 5,6,7,8,9);
  row(6, 'chart-1', 10,11,12,13,14,15);
  row(6, 'chart-2', 16,17,18,19,20,[21,22,22]);
  row(6, 'chart-3', 23,24,25,26,27,28,29);
  row(6, 'visual', 30,31);
  footer(6, '頁腳的 6 不提供問卷的樣本量。');

  row(9, 'heading', 1);
  row(9, 'day-0', 2);
  row(9, 'visual', 3);
  row(9, 'bubble-0', 4,[5,8,8],[9,12,10],[13,14,14],15);
  row(9, 'bubble-1', 16,17,[18,19,19],20,21);
  row(9, 'day-1', 22);
  row(9, 'bubble-2', 23,24,25,26,27,28);
  row(9, 'bubble-3', 29,30,[31,32,32],33);
  row(9, 'bubble-4', 34,[35,36,36],[37,38,38],39);
  row(9, 'visual', 40,41);
  row(9, 'end', 42);
  row(9, 'credits', [43,46,43]);
  footer(9, '頁碼 9 只標明群組紀錄的位置，不能用來推算交圖日期。');

  // Bank IDs name the primary source. Keep all contributors to derived facts.
  const facts = {};
  function fact(id, task, text, ...contributors) {
    facts[id] = {id, task, text, sources: [id, ...contributors]};
  }
  fact('p7-038','A','共四人出席，分別是 Angel、Mabel、Tommy 和 Alex。','p7-022','p7-025','p7-030','p7-036');
  fact('p7-054','A','大會共三天，公司三天都出席。','p7-053');
  fact('p7-059','A','公司會示範遊戲。','p7-056');
  fact('p7-061','A','每天示範一次，三天共三次。','p7-060','p7-054','p7-059');
  fact('p7-066','A','每次示範需要四名玩家。','p7-064');
  fact('p8-010','A','只有 Tommy 需要素食，預備一份。','p8-035','p8-037','p8-039','p8-024','p8-005');
  fact('p8-013','A','Tommy 需要輪椅通道。','p8-005');
  fact('audio-070','A','四位朋友為了製作自己的桌上遊戲而創辦公司。','audio-066','audio-069');
  fact('audio-093','A','公司於 2016 年成立。');
  fact('audio-080','A','公司現有五名成員。');
  fact('audio-183','A','第一款遊戲已經出版。');
  fact('audio-187','A','首作名為 Death Kick。');
  fact('audio-196','A','首作是一款功夫卡牌遊戲。','audio-187');
  fact('p5-004','B','邀請評論的新作是 Escape to Hong Kong Island。','p4-018');
  fact('p5-024','B','新作以喪屍為題材。');
  fact('p5-033','B','以香港為背景，玩家在香港地圖棋盤上移動。','p5-032','p5-034');
  fact('p5-048','B','遊戲適合 12 至 15 歲的玩家。','p5-043','p5-047');
  fact('p5-073','B','這是團隊遊戲，隊友必須合作。','p5-072');
  fact('p5-079','B','分成兩隊，每隊兩名玩家。','p5-075','p5-078');
  fact('p4-020','B','可感謝 Paul 去年評論舊作 Death Kick。','p4-021','audio-187','p5-011');
  fact('audio-221','B','玩家由九龍出發，前往香港島。','audio-226');
  fact('audio-238','B','同隊兩名玩家都抵達香港島才勝出。','audio-230','audio-231','audio-236','p5-079');
  fact('p6-001','C','星期一試玩 Escape to Hong Kong Island 後，玩家填寫問卷。','p4-028','p4-029','p4-030');
  fact('p6-006','C','83% 的受訪者整體上喜歡遊戲。','p6-005');
  fact('p6-013','C','82% 的受訪者認為遊戲不容易學會。','p6-010');
  fact('p6-015','C','有意見指規則書需要更多例子。','p6-014');
  fact('p6-019','C','79% 的受訪者不喜歡卡牌插圖。','p6-016');
  fact('p6-022','C','有意見指畫風太幼稚，與青少年對象不符。','p6-020','p6-021');
  fact('p6-026','C','91% 的受訪者認為地圖不清晰。','p6-023');
  fact('p6-028','C','有意見指地圖字體太小。','p6-027');
  fact('p6-029','C','有意見指地圖上的紅字看不清。','p6-027');
  fact('p9-019','C','Tommy 已放大地圖上的字，並把紅字改為黑色。','p6-028','p6-029','p9-012','p9-017','p9-018');
  fact('p9-024','C','Mabel 仍未在規則書補加例子。','p6-015','p9-010','p9-023');
  fact('p9-036','C','Alex 仍在等候 Ryan 的新插圖。','p9-011','p9-034','p9-035');
  fact('p9-038','C','Ryan 預計 4 月 18 日把新插圖交給 Alex。','p9-022','p9-034','p9-035','p9-037');

  // [note key, field, teaching title, transcript fragments, explanation, optional bank ID]
  const reviews = {
    A: [
      ['founders','3-1','創辦人與目的',[66,69,70],'把 four friends 和 make our own board games 連起來，才能同時交代誰創辦和為何創辦。同行的四人屬於另一欄。','audio-070'],
      ['year','3-1','公司成立年份',[93],'2016 接在創辦公司這件事後面。申請表沒有要求填遊戲的出版年份。','audio-093'],
      ['members','3-1','現在的團隊規模',[80],'留意 actually。公司現有五人，創業時是四人，這次去大會的也是四人，三項要分開。','audio-080'],
      ['published','3-3','先核對出版狀態',[183],'問題限定已出版的作品。Angel 說 published，並用 first one 指回首作。','audio-183'],
      ['debut','3-3','辨認首作',[187],'把首作全名記在已出版作品一欄。不要把公司正籌備的新作也加進來。','audio-187'],
      ['kungfu','3-3','首作的種類',[196],'Kung Fu 是題材，card game 是形式。兩者合起來介紹 Death Kick。','audio-196']
    ],
    B: [
      ['debut','3-3','感謝上一次評論',[187],'訪問確認舊作名稱，上司原信才交代 Paul 去年評論過它。道謝指舊作，接着邀請他評論新作。','p4-020'],
      ['latest','3-4','核對新作與題材',[209,210],'Angel 的 latest game 對應論壇標題。喪屍題材屬於這一款，邀請信不必再列出論壇來源。'],
      ['setting','3-4','確認故事背景',[216],'訪問提到香港，論壇再說棋盤是香港地圖。寫成一個具體描述，避免重複。'],
      ['route','3-4','由九龍到香港島',[221,226],'start in 找起點，reach 找目的地。香港是整體背景，香港島才是終點。','audio-221'],
      ['team','3-4','誰到達才算贏',[230,231,236,238],'everybody in your team 限定自己的一隊。配合 AngelFu 確認的每隊兩人，兩名隊友都到達才算贏。','audio-238'],
      ['audience','3-5','用確切歲數介紹對象',[249],'young teenagers 只給年齡層。論壇創作者提供 12 至 15 歲，寄給 Paul 時採用這個較精確的範圍。']
    ]
  };
  const revisions = {
    'p5-011': {from:'B', to:'BA', title:'舊作可供第 5 題核對', text:'原先按上司指示為邀請信讀論壇。現在遇到 Death Kick，也能核對報名表的拼法。出版狀態仍以 Angel 的訪問為準。'},
    'p5-016': {from:'BA', to:'BAC', title:'試玩日可供第 7 題核對', text:'AmyTroll 說星期一玩過新作，與上司所說的試玩日吻合。保留先前的舊作核對提示，也可核對報告背景。不要把這位網民當成問卷留言者。'}
  };
  const detours = {
    'p5-079': ['p7-066','四個人，兩種問題','Skype 的 Four 回答每場示範要多少玩家。','論壇說兩隊各兩人，合共四名玩家。出席的人數另有同事名單支持。'],
    'p6-022': ['p5-062','誰說畫風幼稚','Leroy74 覺得插圖幼稚，這只是個人意見。','問卷本身有評語可作報告依據。79% 只指不喜歡插圖的比例，沒有說這些人全都嫌幼稚。'],
    'p9-019': ['p6-029','核對地圖文字原來的問題','問卷指出紅字看不清，旁邊另一句還指出字太小。','Tommy 改為黑字並放大字體，剛好對應兩個問題。沒有新一輪試玩證明問題已解決。'],
    'p9-024': ['p6-015','核對規則書需要甚麼','留言說明規則書需要更多例子。','Mabel 說尚未增加例子。把玩家的要求和實際進度分開寫。'],
    'p9-036': ['p5-050','核對插畫師身分','論壇樣本旁寫明插畫師是 Ryan Au。','Alex 負責跟進，Ryan 負責畫。不要把未有時間畫圖的人寫成 Alex。'],
    'p9-038': ['p9-022','確定「下星期三」的基準','Alex 的訊息在 4 月 12 日的日期標記之下。2018 年這天是星期四。','從 4 月 12 日往後數至星期三是 4 月 18 日。這是預定送交日期，未能證明已交圖。']
  };
  B.reading = {pages, reviews, revisions, detours, facts};
})();
