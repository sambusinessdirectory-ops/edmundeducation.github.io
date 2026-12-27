// 2014 B1 · Reading authority: Kerry's email (DF 4), DF 2 contents,
// the three original prompts and the author's 09_Marking_Scheme_Matrix.
// A document's entry phase never changes when another task is discovered.
window.EDMUND_2014_B1_ROUTES = (() => {
  const order = [
    ['forum','A','先按 Kerry 給介紹頁的第一條線索讀論壇。八則留言按發帖時間閱讀，記得分辨誰在養哪一種動物。'],
    ['foreword','A','第二條線索是指南序言。即使下半頁還有圖表，那也是另一份文件。'],
    ['complaint','B','回信要先讀張太太的投訴，弄清楚孩子遇到甚麼事。'],
    ['association','B','按 Kerry 的下一條線索，從三位飼主的親身經驗找出飼養上的難處。'],
    ['interview','C','Kerry 先提到 Vicky Wong 和 Kit Poon 的訪問。先分清網站營辦者與用家的說法。'],
    ['statistics','C','再找 Kerry 所說的統計數據。第 8 頁下方的圖表有獨立的標題、單位和年份。'],
    ['newsletter','C','最後看辛辛那提的通訊。留意對話框內的第一人稱代表誰。']
  ].map(([source,phase,why])=>({source,phase,why}));
  // Each route points back to a known source, then restores the precise origin.
  const comparisons = [
    ['DF-30','DF-25','失眠的是哪一家？','先看 Kidpaul 說家人睡不着時養的是甚麼動物。','Kidpaul 說的是狗。Cobra10 在下一則用 the same problem 接上，才把晚上吵得家人睡不着這個後果連到蜜袋鼯。'],
    ['DE-11','DF-30','補回夜間的影響','協會的三段經歷已讀完。Kerry 也指定回到論壇，核對晚上的問題。','把夜間活動和噪音的後果連起來，不要把狗的經歷直接套在蜜袋鼯身上。'],
    ['DE-11','D8-15','核對替代寵物的限制','按回信的來源提示，再到序言核對哪種蛇和哪一類讀者有關。','作者談的是小型無毒蛇。保留 usually，回信時不要向家長承諾完全沒有風險。'],
    ['DT-28','D9-23','玩具和費用有矛盾嗎？','對照 Vicky 先前說的費用，分清楚「給玩具」和「付錢買玩具」。','遊戲中可以給寵物一個足球。Vicky 說不用像飼養真動物那樣花錢購買，兩件事可以同時成立。']
  ].map(([after,target,title,outward,back])=>({after,target,title,outward,back}));
  // Reuse the worksheet by field, never replay a cue or re-teach the transcript.
  const notes = [
    ['foreword','A','3-1','核對定義','對照指南和節目，定義要同時說明動物原屬野生和由人當作寵物照顧。',[1]],
    ['foreword','A','3-3','核對本地例子','把筆記中的例子放回題簿的類別。frogs 只說明大類，tree frogs 才是序言提供的具體名稱。狼蛛在論壇和錄音都提過，只填一次。',[5,6,7,9]],
    ['foreword','A','3-2','合併飼養原因','主人覺得漂亮和想養與眾不同的寵物是兩個原因。把筆記與論壇的陪伴需求比較，重複出現的動機只計一次。',[2,3,4,8]],
    ['association','B','3-3','回信還缺哪項飼養條件？','蜜袋鼯的名稱可作網頁例子。回信要用的是空間需求，並說明為何香港一般住宅難以提供足夠空間。',[9]],
    ['association','B','3-4','核對 Kenny 的提問','餵飼容易可以成為建議的理由。「部分蛇在香港可以合法飼養」沒有說明哪種蛇適合孩子，不當作另一項優點。',[10,11]]
  ].map(([after,phase,field,title,why,cues])=>({after,phase,field,title,why,cues}));
  // Reading checkpoints only. The original selection survives both upgrade and rewind.
  const stamps = {
    forum:[['D7-10','A','Kidpaul 提供了可填進網頁的蛇類名稱。'],['DF-14','B','飼主家人指出蜜袋鼯很吵，回信也用得上。']],
    foreword:[['D8-09','A','野生動物由人照顧，補全網頁的定義。'],['D8-15','B','小型無毒蛇和孩子的關係，回應了家長的需要。']],
    complaint:[['D5-11','B','來信點出醫生的態度，回信道歉要針對這次經歷。']],
    association:[['D6-12','A','Fanny 在香港的寵物店買到蜜袋鼯，除了回信，這一頁也可核對網頁的本地例子。'],['D6-17','B','單獨飼養會感到孤單，是回信可解釋的問題。']],
    interview:[['D9-11','C','Vicky 說明虛擬寵物並非真實動物，可交代報告背景。']],
    statistics:[['DG-03','C','圖題說明世界範圍，縱軸說明以百萬人計。']],
    newsletter:[['DT-15','C','寵物參加選美比賽，從另一個角度交代主人做的活動。']]
  };
  // One bank record per marking point. Several clauses can establish or refine it.
  // Numbers denote Stage 3 stops. D-keys denote the author's exact DF entries.
  // A step enters the bank only after the last dependency in "at" has been reached.
  const bank = [
    ['5.1','野生動物由人當作寵物飼養',1,'D8-07 D8-08 D8-09'],
    ['5.2','wolf spiders',5,'D7-31'],
    ['5.3','tarantulas','D7-17'],
    ['5.4','corn snakes','D7-10'],
    ['5.5','pythons','D7-22'],
    ['5.6','tree frogs','D8-19'],
    ['5.7','turtles',7],
    ['5.8','small pigs',6],
    ['5.9','sugar gliders',9,'DF-12 D5-09 D6-12'],
    ['5.10','想令朋友刮目相看',3,'D7-08 D7-09'],
    ['5.11','想學習新知識',4],
    ['5.12','想養與眾不同的寵物',2],
    ['5.13','通常比貓狗少需人陪伴','DF-07','DF-04 DF-05 DF-06'],
    ['5.14','覺得寵物漂亮',8],
    ['6.1','醫生態度粗魯','D5-11','D5-09 D5-12 D5-13 D5-14 D5-15',[
      ['D5-13','醫生態度粗魯，又沒有說明勸阻的理由'],
      ['D5-15','為態度粗魯、未解釋原因道歉，回應孩子的失望']
    ]],
    ['6.2','氣味難聞','DS-08','DS-07 DS-09',[['DS-09','氣味難聞，須常清潔籠子']]],
    ['6.3','單獨飼養會感到孤單','D6-17','D6-16 D6-18 D6-20'],
    ['6.4','需要很大的活動空間，香港一般住宅較小',9],
    ['6.5','蜜袋鼯很吵','DF-14','DF-15 DF-25 DF-29 DF-30 DF-31',[
      ['DF-29','蜜袋鼯在夜間活動，也會發出噪音'],
      ['DF-30','夜間活動時的噪音可能令家人睡不着']
    ]],
    ['6.6','蜜袋鼯可能咬人','DE-09','DE-10 DE-11',[['DE-11','接觸蜜袋鼯時有被咬的風險']]],
    ['6.7','蛇可以很安靜','DF-19','DF-20 DF-21'],
    ['6.8','餵飼容易',11],
    ['6.9','小型無毒蛇對孩子通常安全','D8-15','D8-13 D8-14 D8-16 D8-17'],
    ['7.1a','網上的寵物並非真實動物','D9-11','D9-06 D9-10'],
    ['7.1b','在虛擬寵物網站開戶','D9-17','D9-15 D9-16 DT-22',[['DT-22','在網站開戶，可以領養虛擬寵物']]],
    ['7.1c','全球飼主在 2009 年約有 600 萬人','DG-12','DG-02 DG-03 DG-13 DG-14 DG-15 DG-16 DG-17',[
      ['DG-16','全球飼主從 2009 年約 600 萬人增至 2013 年約 2,700 萬人'],
      ['DG-17','全球飼主人數逐年上升，從 2009 年約 600 萬增至 2013 年約 2,700 萬']
    ]],
    ['7.2a','給自己的寵物或其他寵物送生日卡','DK-28'],
    ['7.2b','讓寵物參加選美比賽','DT-15','DT-10 DT-12 DT-14'],
    ['7.2c','給寵物玩具','DT-27','DT-19 DT-21 DT-28',[['DT-28','給寵物玩具，例如足球']]],
    ['7.2d','跟寵物玩遊戲','DT-33','DT-30 DT-32 DT-35 DT-36',[['DT-36','一起玩捉迷藏，寵物躲起來，主人去找']]],
    ['7.3a','免費飼養','D9-22','D9-21 D9-23 D9-24',[['D9-24','免費飼養，不必像養真寵物般花錢買食物或玩具']]],
    ['7.3b','學習負責任','DK-09','DK-10 DK-11 DK-12',[['DK-12','記得餵飼和照顧寵物，從中學習負責任']]],
    ['7.3c','飼養真寵物前的練習','DK-15','DK-14 DK-22']
  ].map(([id,text,at,also='',updates=[]])=>({
    id:'2014-b1-point-'+id, row:id, task:({'5':'A','6':'B','7':'C'})[id[0]],
    text,at,also:also.split(' ').filter(Boolean),updates
  }));
  return {order,comparisons,notes,stamps,bank,sequence:1};
})();
