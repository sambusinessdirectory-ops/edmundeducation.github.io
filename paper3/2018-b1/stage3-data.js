// 2018 Part B. Timestamps are relative to each cut. See recording-provenance.json.
(() => {
  'use strict';
  const B=window.B1;
  const tracks={
    interview:{src:'the-classical.mp3', duration:422.65, label:'The Classical'},
    directions:{src:'exam-directions.mp3', duration:140.95, label:'試場指示'}
  };
  const id=i=>'audio-'+String(i).padStart(3,'0');
  const secs=stamp=>{const [m,s]=stamp.split(':').map(Number);return 60*m+s;};
  const turns=[], byRecord={};
  // Preserve shared speech timings. Separate the headcount correction and adjust
  // three fast changes of speaker against the decoded recording.
  for(let i=1;i<=295;i++){
    const r=B.records[id(i)];
    const track=i<39 || i>286?'directions':'interview';
    const offset=i<37?2227:i<39?2634-106.1:i<287?2647:3069.65-114.6;
    const [start,end]=r.time.split('–').map(t=>+(secs(t)-offset).toFixed(3));
    let row=turns.at(-1);
    if(row?.time!==r.time || i===81){
      row={id:'turn-'+r.id,track,time:r.time,speaker:r.speaker,start,end,records:[]};
      const change={81:[74.52,74.6],94:[93.03,93.22],197:[263.62,263.68],217:[290.04,290.10]}[i];
      if(change) [turns.at(-1).end,row.start]=change;
      turns.push(row);
    }
    row.records.push(r);
    byRecord[r.id]=row;
  }
  const fields={'3-1':'公司資料','3-2':'籌集資金','3-3':'首款遊戲','3-4':'最新遊戲','3-5':'新作建議'};
  const cues=[];
  function stop(key,endpoint,field,tasks,refs,title,question,note,why,reject){
    const sources=refs.map(id), target=sources.at(-1), source=B.records[target];
    cues.push({key,id:'2018-b1-listen-'+key,number:cues.length+1,page:3,field:'3-'+field,tasks,sources,
      playbackStart:cues.at(-1)?.endpoint || 0,sourceStart:byRecord[sources[0]].start,
      sourceEnd:byRecord[target].end,endpoint,target,speaker:source.speaker,quote:source.quote,
      title,question,note,why,reject});
  }
  stop('founders',57.36,1,'A',[66,69,70],'創業的原因',
    '留意 Angel 說的 we 包括誰。他們想親手做甚麼？',
    'Four friends wanted to make their own board games.',
    '留意 wanted to 後面的動詞。四人共同希望製作自己的桌上遊戲，這才答到第 8 欄的 Why。',
    '只寫喜歡玩桌上遊戲，會漏掉 make 和 own。創辦人數也未必等於今天的公司規模。');
  stop('members',74.56,1,'A',[80],'公司現在的規模',
    '主持人把創辦人數當作今天的人數。Angel 第一次答了甚麼？她有沒有改口？',
    'Now five members.',
    '留心 wait a minute 和 actually。Angel 改的是公司現有人數。四位朋友當年一起創業，公司現在有五人。',
    '主持人問現在是否有四人。Angel 起初說對，隨即更正。');
  stop('year',93.15,1,'A',[92,93],'成立年份',
    '新同事何時加入？公司又何時成立？先聽主持人問哪件事。',
    'Founded in 2016.',
    'When did you form the company? 問創立年份。訪問在 2018 年進行，兩年前正是 2016 年。',
    '不要由今天倒數兩年，也別把 2016 當作舊遊戲的出版年份。');
  stop('production',134.14,2,'',[117,118,120],'Eric 為何提到資金',
    '留意發言人和 because。現在解釋的是哪一件事的原因？',
    'Making games can be costly. Eric suggests Gamezstart.',
    'Eric 解釋生產可能昂貴，再說自己傾向哪一種籌款方法。這是籌款的原因。',
    '第 8 欄問當初為何成立公司。不要把 Eric 的建議填進去。');
  stop('website',143.28,2,'',[125],'辨認這個專名',
    '主持人問剛聽到的名稱指甚麼。聽答案裏的名詞。',
    'Gamezstart is a funding website for board game companies.',
    'funding website 表示這是籌款網站。三項工作都不用介紹資金來源。',
    '它不是舊作的名稱，也不是 Paul 發布影片的地方。');
  stop('investors',162.23,2,'',[130,132,136],'誰來自世界各地',
    '留意兩個 from。哪一個引出人，哪一個引出地點？',
    'The website can reach investors worldwide.',
    '全球各地的是潛在投資者。can 說明有這個可能，未證明公司已取得資金。',
    'online 指集資平台，並沒有說遊戲要上網玩。');
  stop('grant',191.10,2,'',[149,151,154],'另一種申請',
    'Angel 說到 applying。她說公司實際做到哪一步？',
    'Local funding: Griffin is considering the Acorn Grant.',
    'Eric 剛舉出本地資助的例子。Angel 說 looking into applying，只能確定公司在研究申請。',
    '仍未證實已申請或獲批。第 5 題要申請的是參加大會。');
  stop('control',210.89,2,'',[164,165],'分辨口碑與事實',
    '注意 reputation 限定了哪一個說法。是親身經歷嗎？',
    'Eric says the grant has a reputation for controlling recipients.',
    'Eric 在談資助的口碑。即使語氣肯定，也沒有一家資助機構在這裏親口承認。',
    '不能說 Griffin Workshop 已受人控制。');
  stop('independence',229.10,2,'',[171,172,175],'建議有沒有定案',
    'Angel 重視甚麼？再聽 Eric 用哪一個字保留餘地。',
    'Griffin values independence. Eric thinks the grant may not suit it.',
    'Angel 表達目前的取向，Eric 用 maybe 提出有條件的建議。至此資金話題結束。',
    '沒有宣布拒絕資助。不要把自主權另加為當年的創業原因。');
  stop('published',243.98,3,'A',[183,184],'製作與出版',
    '留意 made、published 和 working on。哪個動詞與申請表第 9 欄相同？',
    'First game published. Second still in development.',
    'Angel 明確說首款已出版。第 9 欄可以先答 Yes，還要繼續找名稱和種類。',
    '做過兩款，不等於兩款都已出版。第二款仍在製作。');
  stop('debut',249.73,3,'AB',[187],'首款作品的名稱',
    '聽清主持人追問第一款還是第二款。把名稱放進相應位置。',
    'First game: Death Kick.',
    '第 9 欄需要已出版作品的名稱。上司電郵另說 Paul 去年評過公司的另一款遊戲，寫謝詞時也用到這個名稱。',
    'Paul 這次獲邀評論的是新作。舊作只用來交代上次評論。');
  stop('kungfu',263.65,3,'A',[190,196],'首款作品的種類',
    '哪一句說明遊戲形式？哪一句把題材也補上？',
    'A Kung Fu card game.',
    '製作人最後把 Kung Fu 題材和 card game 形式放在同一個名詞組。第 9 欄兩者都要保留。',
    '主持人說 fighting game 後才補上 I’m guessing。採用 Angel 更具體的說法。');
  stop('latest',283.14,4,'B',[209,210],'轉到新作',
    'second 和 latest 是否指同一款？留意完整名稱的最後一個字。',
    'Escape to Hong Kong Island is a zombie game.',
    '公司共做了兩款。第二款就是新作，遊戲全名要寫到 Island。後面的 it 指同一款喪屍遊戲。',
    '功夫卡牌是舊作的類別。喪屍題材也沒有說明玩家要射擊。');
  stop('setting',290.06,4,'B',[216],'遊戲的背景',
    '留意 set in 所指的地方。這是整個場景，還是玩家的目的地？',
    'Set in Hong Kong.',
    'Angel 確認背景是香港。再到第 5 頁討論區核實棋盤上畫了甚麼。',
    '公司成員來自哪裏，不能證明遊戲設定在哪裏。');
  stop('route',301.35,4,'B',[221,226],'玩家的路線',
    '先記下 start，讓主持人插話後，繼續等 Angel 說出 reach 的賓語。',
    'Start in Kowloon and reach Hong Kong Island.',
    'start 引出九龍，have to reach 引出香港島。把兩地按先後次序連起來。',
    '香港是整體背景，港島才是目的地。這裏仍未說怎樣算贏。');
  stop('team',322.58,4,'B',[230,231,236,238],'核實勝出條件',
    '主持人說誰先到就贏。Angel 接下來的 no 否定甚麼？',
    'A team wins when all its members reach Hong Kong Island.',
    'Angel 保留目的地，修正誰要到達。everybody in your team 只指同一隊的人。第 5 頁另有每隊人數。',
    '一個人率先到達不足以勝出，也毋須兩隊所有人同時到達。');
  stop('audience',345.34,5,'B',[248,249],'誰是目標玩家',
    'Eric 問的是誰會玩，還是誰付錢？留意 Angel 的簡短答覆。',
    'Target players: young teenagers.',
    'Angel 說的是目標玩家。邀請電郵要用第 5 頁創作者列出的確實年齡範圍。',
    '訪問未說出年齡上下限，不能自行決定從十三歲開始。');
  stop('parents',371.04,5,'',[262,263],'誰作購買決定',
    '聽完 final say 之後的一句，家長決定的是甚麼？',
    'Parents usually decide whether to buy the game.',
    'Eric 指出家長通常對購買有最後決定權。使用者與付錢的人可以不同。',
    '這沒有改變目標玩家，也沒有提供任何真實銷量。');
  stop('artwork',411.09,5,'',[276,278,279,281],'畫風建議的限度',
    '留意 Eric 有沒有見過試玩問卷。graphic 在這裏指甚麼？',
    'Eric warns that violent artwork may put parents off.',
    'Eric 在舉假設的例子。graphic 在這裏指過分成人化或暴力，家長可能因此反對購買。',
    '不要當成試玩者的投訴。第 7 題須回到第 6 頁問卷及第 9 頁工作進度。');
  stop('signoff',422.65,5,'',[286],'節目收結',
    '主持人向哪兩位嘉賓道謝？三項工作中有沒有一項要你轉述謝詞？',
    '', '訪問已結束，這次毋須新增筆記。下一部分可按原卷次序逐句重聽，包括訪問前後的試場指示。',
    'Paul 沒有出席訪問。給他的謝詞應就去年的評論道謝。');
  B.listening={tracks,turns,byRecord,cues,fields};
})();
