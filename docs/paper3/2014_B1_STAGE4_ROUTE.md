# 2014 B1 · Reading sequence and evidence decisions

Use this alongside the [document inventory](2014_B1_STAGE2_SOURCE_MAPPING.md) and [teacher source ledger](2014_B1_STAGE4_SOURCE_LEDGER.md). Printed pages match reader page numbers. The table below is in teaching order. For visual records the description identifies a feature of the page rather than printed words. The decision column records the teacher’s action, even for a line without a separate bank item.

## Route

| Task | Source | Why first or next |
| --- | --- | --- |
| A | forum | 先按 Kerry 給介紹頁的第一條線索讀論壇。八則留言按發帖時間閱讀，記得分辨誰在養哪一種動物。 |
| A | foreword | 第二條線索是指南序言。即使下半頁還有圖表，那也是另一份文件。 |
| B | complaint | 回信要先讀張太太的投訴，弄清楚孩子遇到甚麼事。 |
| B | association | 按 Kerry 的下一條線索，從三位飼主的親身經驗找出飼養上的難處。 |
| C | interview | Kerry 先提到 Vicky Wong 和 Kit Poon 的訪問。先分清網站營辦者與用家的說法。 |
| C | statistics | 再找 Kerry 所說的統計數據。第 8 頁下方的圖表有獨立的標題、單位和年份。 |
| C | newsletter | 最後看辛辛那提的通訊。留意對話框內的第一人稱代表誰。 |

## All 276 steps

`super-curation-sequence.js L15` expands the route. `super-curation-reading.js L401` presents the four original fields from each data record. `super-curation-reading.js L609` finds the active element. The shared renderer never changes the underlying fact IDs. For a model or sentence transformation, see the [writing map](2014_B1_STAGE5_MODEL_MAPPING.md).

| No. | Step ID | DF | Source / target | Quote or action | Phase / type | Decision and bank links | Data location |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `2014-data-D7-01` | 7 | forum `[data-fact~="D7-01"]` | HK Exotic Pets Forum webpage | A · 提示／討論區的用途 | 只作指路  | `super-curation-stage4-data.js L70` |
| 2 | `2014-data-D7-02` | 7 | forum `[data-fact~="D7-02"]` | http://www.exotics.com/forum | A · 提示／網頁性質 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L71` |
| 3 | `2014-data-D7-03` | 7 | forum `[data-fact~="D7-03"]` | Corn snakes: the coolest exotic pet in HK? | A · 提示／討論題目 | 只作指路  | `super-curation-stage4-data.js L72` |
| 4 | `2014-data-D7-04` | 7 | forum `[data-fact~="D7-04"]` | Eight posts have names on the left and dated messages on the right. Horizontal rules separate them. Two names appear twice. | A · 提示／留言的分界 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L73` |
| 5 | `2014-data-D7-05` | 7 | forum `[data-fact~="D7-05"]` | Kidpaul | A · 提示／第一位留言者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L74` |
| 6 | `2014-data-D7-06` | 7 | forum `[data-fact~="D7-06"]` | Posted: March 18 2014, 03:43 AM | A · 噪音／首帖時間 | 不寫入答案  | `super-curation-stage4-data.js L75` |
| 7 | `2014-data-D7-07` | 7 | forum `[data-fact~="D7-07"]` | Hey everyone! | A · 噪音／向網友打招呼 | 不寫入答案  | `super-curation-stage4-data.js L76` |
| 8 | `2014-data-D7-08` | 7 | forum `[data-fact~="D7-08"]` | If you want to impress your friends, | A · 輔助資料／朋友這個動機的另一個例子 | 只保留結論 5.10 | `super-curation-stage4-data.js L77` |
| 9 | `2014-data-D7-09` | 7 | forum `[data-fact~="D7-09"]` | get an exotic pet. | A · 輔助資料／動機跟飼養的關係 | 只保留結論 5.10 | `super-curation-stage4-data.js L78` |
| 10 | `2014-data-D7-10` | 7 | forum `[data-fact~="D7-10"]` | I just bought a corn snake. | A · Task 5 直接可用／玉米蛇 | 獨立寫入 5.4 | `super-curation-stage4-data.js L79` |
| 11 | `2014-data-D7-11` | 7 | forum `[data-fact~="D7-11"]` | Spidergirl | A · 提示／第二位留言者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L80` |
| 12 | `2014-data-D7-12` | 7 | forum `[data-fact~="D7-12"]` | Posted: March 22 2014, 09:20 AM | A · 噪音／第二帖時間 | 不寫入答案  | `super-curation-stage4-data.js L81` |
| 13 | `2014-data-D7-13` | 7 | forum `[data-fact~="D7-13"]` | Yuk, | A · 噪音／嫌惡的反應 | 不寫入答案  | `super-curation-stage4-data.js L82` |
| 14 | `2014-data-D7-14` | 7 | forum `[data-fact~="D7-14"]` | why have a snake? | A · 噪音／反問 | 不寫入答案  | `super-curation-stage4-data.js L83` |
| 15 | `2014-data-D7-15` | 7 | forum `[data-fact~="D7-15"]` | That’s gross! | A · 噪音／對蛇的負面看法 | 不寫入答案  | `super-curation-stage4-data.js L84` |
| 16 | `2014-data-D7-16` | 7 | forum `[data-fact~="D7-16"]` | Get a spider instead. | A · 提示／轉到蜘蛛 | 只作指路  | `super-curation-stage4-data.js L85` |
| 17 | `2014-data-D7-17` | 7 | forum `[data-fact~="D7-17"]` | I’ve got a tarantula | A · Task 5 直接可用／捕鳥蛛 | 獨立寫入 5.3 | `super-curation-stage4-data.js L86` |
| 18 | `2014-data-D7-18` | 7 | forum `[data-fact~="D7-18"]` | called Peter! | A · 噪音／個別寵物的名字 | 不寫入答案  | `super-curation-stage4-data.js L87` |
| 19 | `2014-data-D7-19` | 7 | forum `[data-fact~="D7-19"]` | Snakeman | A · 提示／第三位留言者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L88` |
| 20 | `2014-data-D7-20` | 7 | forum `[data-fact~="D7-20"]` | Posted: March 22 2014, 09:22 AM | A · 噪音／緊接的回應 | 不寫入答案  | `super-curation-stage4-data.js L89` |
| 21 | `2014-data-D7-21` | 7 | forum `[data-fact~="D7-21"]` | No way, Spidergirl, | A · 噪音／不同意上一位網友 | 不寫入答案  | `super-curation-stage4-data.js L90` |
| 22 | `2014-data-D7-22` | 7 | forum `[data-fact~="D7-22"]` | I’ve got a python. | A · Task 5 直接可用／蟒蛇 | 獨立寫入 5.5 | `super-curation-stage4-data.js L91` |
| 23 | `2014-data-D7-23` | 7 | forum `[data-fact~="D7-23"]` | They are great snakes. | A · 噪音／一般讚美 | 不寫入答案  | `super-curation-stage4-data.js L92` |
| 24 | `2014-data-D7-24` | 7 | forum `[data-fact~="D7-24"]` | Just ask anyone | A · 噪音／邀人問別人 | 不寫入答案  | `super-curation-stage4-data.js L93` |
| 25 | `2014-data-D7-25` | 7 | forum `[data-fact~="D7-25"]` | who has a python | A · 輔助資料／被指為認同者的人 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L94` |
| 26 | `2014-data-D7-26` | 7 | forum `[data-fact~="D7-26"]` | and they’ll say the same thing. | A · 噪音／預想的回應 | 不寫入答案  | `super-curation-stage4-data.js L95` |
| 27 | `2014-data-D7-27` | 7 | forum `[data-fact~="D7-27"]` | Blackstar | A · 提示／第四位留言者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L96` |
| 28 | `2014-data-D7-28` | 7 | forum `[data-fact~="D7-28"]` | Posted: March 24 2014, 09:35 AM | A · 噪音／狼蛛留言日期 | 不寫入答案  | `super-curation-stage4-data.js L97` |
| 29 | `2014-data-D7-29` | 7 | forum `[data-fact~="D7-29"]` | Hey | A · 噪音／引起注意 | 不寫入答案  | `super-curation-stage4-data.js L98` |
| 30 | `2014-data-D7-30` | 7 | forum `[data-fact~="D7-30"]` | spiders are way cooler than snakes! | A · 噪音／比較喜好 | 不寫入答案  | `super-curation-stage4-data.js L99` |
| 31 | `2014-data-D7-31` | 7 | forum `[data-fact~="D7-31"]` | My brother just got a wolf spider. | A · Task 5 直接可用／狼蛛 | 獨立寫入 5.2 | `super-curation-stage4-data.js L100` |
| 32 | `2014-data-DF-01` | 7 | forum `[data-fact~="DF-01"]` | Python121 | A · 提示／第五位留言者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L101` |
| 33 | `2014-data-DF-02` | 7 | forum `[data-fact~="DF-02"]` | Posted: March 25 2014, 09:18 PM | A · 噪音／第五帖的時間 | 不寫入答案  | `super-curation-stage4-data.js L102` |
| 34 | `2014-data-DF-03` | 7 | forum `[data-fact~="DF-03"]` | Exotic pets are great! | A · 噪音／引入稱讚 | 不寫入答案  | `super-curation-stage4-data.js L103` |
| 35 | `2014-data-DF-04` | 7 | forum `[data-fact~="DF-04"]` | If you have a cat or dog, | A · Task 5 直接可用／比較的對象 | 合併寫入 5.13 | `super-curation-stage4-data.js L104` |
| 36 | `2014-data-DF-05` | 7 | forum `[data-fact~="DF-05"]` | you have to give them a lot of attention – | A · Task 5 直接可用／比較的是陪伴需要 | 合併寫入 5.13 | `super-curation-stage4-data.js L105` |
| 37 | `2014-data-DF-06` | 7 | forum `[data-fact~="DF-06"]` | my sister’s cat just follows her all over the house. | A · 輔助資料／貓跟着主人的例子 | 只保留結論 5.13 | `super-curation-stage4-data.js L106` |
| 38 | `2014-data-DF-07` | 7 | forum `[data-fact~="DF-07"]` | You usually don’t have to worry about that with any exotic pets. | A · Task 5 直接可用／需要較少關注 | 合併寫入 5.13 | `super-curation-stage4-data.js L107` |
| 39 | `2014-data-DF-08` | 7 | forum `[data-fact~="DF-08"]` | Cobra10 | A · 提示／第六位留言者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L108` |
| 40 | `2014-data-DF-09` | 7 | forum `[data-fact~="DF-09"]` | Posted: March 25 2014, 09:47 PM | A · 噪音／同晚的回應 | 不寫入答案  | `super-curation-stage4-data.js L109` |
| 41 | `2014-data-DF-10` | 7 | forum `[data-fact~="DF-10"]` | I think you’re all right. | A · 噪音／籠統認同 | 不寫入答案  | `super-curation-stage4-data.js L110` |
| 42 | `2014-data-DF-11` | 7 | forum `[data-fact~="DF-11"]` | Snakes and spiders are great | A · 噪音／對兩類寵物的評語 | 不寫入答案  | `super-curation-stage4-data.js L111` |
| 43 | `2014-data-DF-12` | 7 | forum `[data-fact~="DF-12"]` | but my sister has got a sugar glider. | A · 輔助資料／家中飼養的動物 | 只用來判斷證據狀態 5.9 | `super-curation-stage4-data.js L112` |
| 44 | `2014-data-DF-13` | 7 | forum `[data-fact~="DF-13"]` | Now that was a big mistake, man. | A · 輔助資料／負面評價的原因 | 只作指路  | `super-curation-stage4-data.js L113` |
| 45 | `2014-data-DF-14` | 7 | forum `[data-fact~="DF-14"]` | It’s so noisy. | A · Task 6 直接可用／噪音 | 合併寫入 6.5 | `super-curation-stage4-data.js L114` |
| 46 | `2014-data-DF-15` | 7 | forum `[data-fact~="DF-15"]` | I mean really noisy! | A · 輔助資料／語氣加強 | 只保留結論 6.5 | `super-curation-stage4-data.js L115` |
| 47 | `2014-data-DF-16` | 7 | forum `[data-fact~="DF-16"]` | Kidpaul | A · 提示／同一位養蛇的主人 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L116` |
| 48 | `2014-data-DF-17` | 7 | forum `[data-fact~="DF-17"]` | Posted: March 27 2014, 07:01 AM | A · 噪音／再次發帖的日期 | 不寫入答案  | `super-curation-stage4-data.js L117` |
| 49 | `2014-data-DF-18` | 7 | forum `[data-fact~="DF-18"]` | I like my snake | A · 輔助資料／主人喜歡現有的蛇 | 只作指路  | `super-curation-stage4-data.js L118` |
| 50 | `2014-data-DF-19` | 7 | forum `[data-fact~="DF-19"]` | because he’s quiet. | A · Task 6 直接可用／安靜的好處 | 只保留結論 6.7 | `super-curation-stage4-data.js L119` |
| 51 | `2014-data-DF-20` | 7 | forum `[data-fact~="DF-20"]` | No noise at all. | A · 輔助資料／同一特點的強調 | 只保留結論 6.7 | `super-curation-stage4-data.js L120` |
| 52 | `2014-data-DF-21` | 7 | forum `[data-fact~="DF-21"]` | That’s a good thing for me and my family. | A · 輔助資料／家人也受惠 | 只保留結論 6.7 | `super-curation-stage4-data.js L121` |
| 53 | `2014-data-DF-22` | 7 | forum `[data-fact~="DF-22"]` | We used to have a dog | A · 提示／轉談從前的狗 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L122` |
| 54 | `2014-data-DF-23` | 7 | forum `[data-fact~="DF-23"]` | and it was really noisy. | A · 輔助資料／噪音的原來對象 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L123` |
| 55 | `2014-data-DF-24` | 7 | forum `[data-fact~="DF-24"]` | And it made a load of noise at night. | A · 輔助資料／晚上的聲音 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L124` |
| 56 | `2014-data-DF-25` | 7 | forum `[data-fact~="DF-25"]` | It kept everyone awake. | A · 輔助資料／睡眠受影響 | 只保留結論 6.5 | `super-curation-stage4-data.js L125` |
| 57 | `2014-data-DF-26` | 7 | forum `[data-fact~="DF-26"]` | Cobra10 | A · 提示／回到蜜袋鼯那一家 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L126` |
| 58 | `2014-data-DF-27` | 7 | forum `[data-fact~="DF-27"]` | Posted: March 27 2014, 07:02 AM | A · 提示／緊接上文的時間 | 只作指路  | `super-curation-stage4-data.js L127` |
| 59 | `2014-data-DF-28` | 7 | forum `[data-fact~="DF-28"]` | Tell me about it – | A · 輔助資料／口語中的認同 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L128` |
| 60 | `2014-data-DF-29` | 7 | forum `[data-fact~="DF-29"]` | sugar gliders are nocturnal | A · Task 6 直接可用／夜行習性 | 合併寫入 6.5 | `super-curation-stage4-data.js L129` |
| 61 | `2014-data-DF-30` | 7 | forum `[data-fact~="DF-30"]` | so we have the same problem | A · Task 6 直接可用／同樣的睡眠困擾 | 合併寫入 6.5 | `super-curation-stage4-data.js L130` |
| 62 | `2014-visit-DF-30-to-DF-25` | 7 | forum `[data-fact~="DF-25"]` | It kept everyone awake. | A · 輔助資料／睡眠受影響 | Compare from DF-30 | `super-curation-stage4-data.js L125` |
| 63 | `2014-return-DF-30-to-DF-25` | 7 | forum `[data-fact~="DF-30"]` | so we have the same problem | A · Task 6 直接可用／同樣的睡眠困擾 | Return from DF-25 | `super-curation-stage4-data.js L130` |
| 64 | `2014-data-DF-31` | 7 | forum `[data-fact~="DF-31"]` | as you did with your sister’s dog! | A · 輔助資料／回應對象與有出入的細節 | 只用來判斷證據狀態 6.5 | `super-curation-stage4-data.js L131` |
| 65 | `2014-data-DF-32` | 7 | forum `[data-fact~="DF-32"]` | Pages: (1) [1] | A · 提示／本頁的範圍 | 只作指路  | `super-curation-stage4-data.js L132` |
| 66 | `2014-data-D8-01` | 8 | foreword `[data-fact~="D8-01"]` | Foreword from the Exotic Pet Owner’s Guide | A · 提示／指南節錄 | 只作指路  | `super-curation-stage4-data.js L133` |
| 67 | `2014-data-D8-02` | 8 | foreword `[data-fact~="D8-02"]` | Foreword | A · 提示／文章標題 | 只作指路  | `super-curation-stage4-data.js L134` |
| 68 | `2014-data-D8-03` | 8 | foreword `[data-fact~="D8-03"]` | Hello there! | A · 噪音／作者開場 | 不寫入答案  | `super-curation-stage4-data.js L135` |
| 69 | `2014-data-D8-04` | 8 | foreword `[data-fact~="D8-04"]` | Thanks for buying my book. | A · 噪音／向買書人道謝 | 不寫入答案  | `super-curation-stage4-data.js L136` |
| 70 | `2014-data-D8-05` | 8 | foreword `[data-fact~="D8-05"]` | So what is an exotic pet then? | A · 提示／定義的起點 | 只作指路  | `super-curation-stage4-data.js L137` |
| 71 | `2014-data-D8-06` | 8 | foreword `[data-fact~="D8-06"]` | Well, | A · 噪音／答話開端 | 不寫入答案  | `super-curation-stage4-data.js L138` |
| 72 | `2014-data-D8-07` | 8 | foreword `[data-fact~="D8-07"]` | it’s any animal | A · Task 5 直接可用／定義所指的對象 | 合併寫入 5.1 | `super-curation-stage4-data.js L139` |
| 73 | `2014-data-D8-08` | 8 | foreword `[data-fact~="D8-08"]` | which is wild | A · Task 5 直接可用／野生動物 | 合併寫入 5.1 | `super-curation-stage4-data.js L140` |
| 74 | `2014-data-D8-09` | 8 | foreword `[data-fact~="D8-09"]` | but is looked after by a person. | A · Task 5 直接可用／由人照料 | 合併寫入 5.1 | `super-curation-stage4-data.js L141` |
| 75 | `2014-data-D8-10` | 8 | foreword `[data-fact~="D8-10"]` | I am often asked | A · 提示／轉到選擇寵物 | 只作指路  | `super-curation-stage4-data.js L142` |
| 76 | `2014-data-D8-11` | 8 | foreword `[data-fact~="D8-11"]` | which exotic pet is the best to get. | A · 提示／選擇問題 | 只作指路  | `super-curation-stage4-data.js L143` |
| 77 | `2014-data-D8-12` | 8 | foreword `[data-fact~="D8-12"]` | From my personal experience, | A · 提示／推薦的根據 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L144` |
| 78 | `2014-data-D8-13` | 8 | foreword `[data-fact~="D8-13"]` | I would say non-poisonous snakes. | A · 輔助資料／跟上司指示相符的選擇 | 只保留結論 6.9 | `super-curation-stage4-data.js L145` |
| 79 | `2014-data-D8-14` | 8 | foreword `[data-fact~="D8-14"]` | You can get them for your kids – | A · Task 6 直接可用／對象是孩子 | 合併寫入 6.9 | `super-curation-stage4-data.js L146` |
| 80 | `2014-data-D8-15` | 8 | foreword `[data-fact~="D8-15"]` | a small snake is usually perfectly safe. | A · Task 6 直接可用／小型蛇與安全程度 | 合併寫入 6.9 | `super-curation-stage4-data.js L147` |
| 81 | `2014-data-D8-16` | 8 | foreword `[data-fact~="D8-16"]` | My son got his first snake | A · 輔助資料／作者兒子的經驗 | 只保留結論 6.9 | `super-curation-stage4-data.js L148` |
| 82 | `2014-data-D8-17` | 8 | foreword `[data-fact~="D8-17"]` | when he was six years old. | A · 輔助資料／六歲的意思 | 只用來判斷證據狀態 6.9 | `super-curation-stage4-data.js L149` |
| 83 | `2014-data-D8-18` | 8 | foreword `[data-fact~="D8-18"]` | He loved it. | A · 噪音／個別喜好 | 不寫入答案  | `super-curation-stage4-data.js L150` |
| 84 | `2014-data-D8-19` | 8 | foreword `[data-fact~="D8-19"]` | Another popular exotic pet is the tree frog. | A · Task 5 直接可用／樹蛙 | 獨立寫入 5.6 | `super-curation-stage4-data.js L151` |
| 85 | `2014-data-D8-20` | 8 | foreword `[data-fact~="D8-20"]` | These can come in all the colours of the rainbow. | A · 輔助資料／顏色和動機的分別 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L152` |
| 86 | `2014-data-D8-21` | 8 | foreword `[data-fact~="D8-21"]` | Tree frogs are my particular passion | A · 噪音／作者的喜愛 | 不寫入答案  | `super-curation-stage4-data.js L153` |
| 87 | `2014-data-D8-22` | 8 | foreword `[data-fact~="D8-22"]` | as you will see! | A · 噪音／下文預告 | 不寫入答案  | `super-curation-stage4-data.js L154` |
| 88 | `2014-data-D8-23` | 8 | foreword `[data-fact~="D8-23"]` | Read on! | A · 噪音／招呼讀者 | 不寫入答案  | `super-curation-stage4-data.js L155` |
| 89 | `2014-data-D8-24` | 8 | foreword `[data-fact~="D8-24"]` | Scott ‘Rats’ Fink, | A · 提示／署名和綽號 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L156` |
| 90 | `2014-data-D8-25` | 8 | foreword `[data-fact~="D8-25"]` | 2012 | A · 提示／序言年份 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L157` |
| 91 | `2014-notes-A-3-1` | 3 | `[data-note="3-1"]` | 核對定義 · 對照指南和節目，定義要同時說明動物原屬野生和由人當作寵物照顧。 | A | Reuse notes 1 | `super-curation-routes.js L23` |
| 92 | `2014-notes-A-3-3` | 3 | `[data-note="3-3"]` | 核對本地例子 · 把筆記中的例子放回題簿的類別。frogs 只說明大類，tree frogs 才是序言提供的具體名稱。狼蛛在論壇和錄音都提過，只填一次。 | A | Reuse notes 5, 6, 7, 9 | `super-curation-routes.js L24` |
| 93 | `2014-notes-A-3-2` | 3 | `[data-note="3-2"]` | 合併飼養原因 · 主人覺得漂亮和想養與眾不同的寵物是兩個原因。把筆記與論壇的陪伴需求比較，重複出現的動機只計一次。 | A | Reuse notes 2, 3, 4, 8 | `super-curation-routes.js L25` |
| 94 | `2014-data-D5-01` | 5 | complaint `[data-fact~="D5-01"]` | Complaint letter from Mrs. Cheung to Kerry Lam | B · 提示／回信的方向 | 只控制語氣／格式  | `super-curation-stage4-data.js L4` |
| 95 | `2014-data-D5-02` | 5 | complaint `[data-fact~="D5-02"]` | 6 Prospect Terrace Gardens | B · 噪音／門牌資料 | 不寫入答案  | `super-curation-stage4-data.js L5` |
| 96 | `2014-data-D5-03` | 5 | complaint `[data-fact~="D5-03"]` | Tenth Street | B · 噪音／街道名稱 | 不寫入答案  | `super-curation-stage4-data.js L6` |
| 97 | `2014-data-D5-04` | 5 | complaint `[data-fact~="D5-04"]` | Kowloon | B · 噪音／地址所屬地區 | 不寫入答案  | `super-curation-stage4-data.js L7` |
| 98 | `2014-data-D5-05` | 5 | complaint `[data-fact~="D5-05"]` | April 3, 2014 | B · 提示／投訴的日期 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L8` |
| 99 | `2014-data-D5-06` | 5 | complaint `[data-fact~="D5-06"]` | Dear Ms. Lam, | B · 提示／原信稱呼 | 只控制語氣／格式  | `super-curation-stage4-data.js L9` |
| 100 | `2014-data-D5-07` | 5 | complaint `[data-fact~="D5-07"]` | I recently visited your hospital | B · 輔助資料／來院經過 | 只控制語氣／格式  | `super-curation-stage4-data.js L10` |
| 101 | `2014-data-D5-08` | 5 | complaint `[data-fact~="D5-08"]` | with my 9 year-old son. | B · 輔助資料／孩子的年齡 | 只控制語氣／格式  | `super-curation-stage4-data.js L11` |
| 102 | `2014-data-D5-09` | 5 | complaint `[data-fact~="D5-09"]` | My son wants a sugar glider | B · Task 6 直接可用／心儀的寵物 | 合併寫入 5.9, 6.1 | `super-curation-stage4-data.js L12` |
| 103 | `2014-data-D5-10` | 5 | complaint `[data-fact~="D5-10"]` | so he asked the doctor on duty to give him some advice. | B · 輔助資料／當時的提問者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L13` |
| 104 | `2014-data-D5-11` | 5 | complaint `[data-fact~="D5-11"]` | The doctor was very rude | B · Task 6 直接可用／服務態度 | 合併寫入 6.1 | `super-curation-stage4-data.js L14` |
| 105 | `2014-data-D5-12` | 5 | complaint `[data-fact~="D5-12"]` | and told him not to get a sugar glider as a pet, | B · 輔助資料／原來的勸告 | 只保留結論 6.1 | `super-curation-stage4-data.js L15` |
| 106 | `2014-data-D5-13` | 5 | complaint `[data-fact~="D5-13"]` | but he did not explain why not. | B · Task 6 直接可用／當日欠缺解釋 | 合併寫入 6.1 | `super-curation-stage4-data.js L16` |
| 107 | `2014-data-D5-14` | 5 | complaint `[data-fact~="D5-14"]` | My son is very upset | B · 輔助資料／體諒孩子的感受 | 合併寫入 6.1 | `super-curation-stage4-data.js L17` |
| 108 | `2014-data-D5-15` | 5 | complaint `[data-fact~="D5-15"]` | as he was looking forward to getting a pet for his birthday. | B · 輔助資料／失望的原因 | 合併寫入 6.1 | `super-curation-stage4-data.js L18` |
| 109 | `2014-data-D5-16` | 5 | complaint `[data-fact~="D5-16"]` | Please could you explain why a sugar glider is not a good choice for a pet | B · 提示／家長的第一個請求 | 只作指路  | `super-curation-stage4-data.js L19` |
| 110 | `2014-data-D5-17` | 5 | complaint `[data-fact~="D5-17"]` | and suggest something else? | B · 提示／家長的第二個請求 | 只作指路  | `super-curation-stage4-data.js L20` |
| 111 | `2014-data-D5-18` | 5 | complaint `[data-fact~="D5-18"]` | Thank you. | B · 噪音／家長致謝 | 不寫入答案  | `super-curation-stage4-data.js L21` |
| 112 | `2014-data-D5-19` | 5 | complaint `[data-fact~="D5-19"]` | Yours sincerely, | B · 提示／具名信件的結尾 | 只控制語氣／格式  | `super-curation-stage4-data.js L22` |
| 113 | `2014-data-D5-20` | 5 | complaint `[data-fact~="D5-20"]` | E. Cheung | B · 提示／簽名與印刷姓名 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L23` |
| 114 | `2014-data-D5-21` | 5 | complaint `[data-fact~="D5-21"]` | Eunice Cheung | B · 提示／家長全名 | 只控制語氣／格式  | `super-curation-stage4-data.js L24` |
| 115 | `2014-data-D6-01` | 6 | association `[data-fact~="D6-01"]` | Webpage from the Hong Kong Sugar Glider Association | B · 提示／協會的資料 | 只作指路  | `super-curation-stage4-data.js L25` |
| 116 | `2014-data-D6-02` | 6 | association `[data-fact~="D6-02"]` | http://www.hksugarglidersassociation.hk | B · 提示／網站身分 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L26` |
| 117 | `2014-data-D6-03` | 6 | association `[data-fact~="D6-03"]` | Thinking of buying a sugar glider? | B · 提示／購買前的考慮 | 只作指路  | `super-curation-stage4-data.js L27` |
| 118 | `2014-data-D6-04` | 6 | association `[data-fact~="D6-04"]` | Read on! | B · 提示／閱讀提示 | 只作指路  | `super-curation-stage4-data.js L28` |
| 119 | `2014-data-D6-05` | 6 | association `[data-fact~="D6-05"]` | Lucky | B · 提示／第一隻寵物的名字 | 只作指路  | `super-curation-stage4-data.js L29` |
| 120 | `2014-data-D6-06` | 6 | association `[data-fact~="D6-06"]` | This is Fanny Lo’s sugar glider, Lucky. | B · 輔助資料／主人和寵物 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L30` |
| 121 | `2014-data-D6-07` | 6 | association `[data-fact~="D6-07"]` | We asked Fanny | B · 提示／誰受訪 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L31` |
| 122 | `2014-data-D6-08` | 6 | association `[data-fact~="D6-08"]` | what she thinks you need to know | B · 提示／意見的性質 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L32` |
| 123 | `2014-data-D6-09` | 6 | association `[data-fact~="D6-09"]` | if you want a sugar glider. | B · 輔助資料／說給準主人聽 | 只控制語氣／格式  | `super-curation-stage4-data.js L33` |
| 124 | `2014-data-D6-10` | 6 | association `[data-fact~="D6-10"]` | One sugar glider is pictured beside Fanny’s account, above the heading for Sparky. No cage dimensions are shown. | B · 輔助資料／照片能看出的事 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L34` |
| 125 | `2014-data-D6-11` | 6 | association `[data-fact~="D6-11"]` | My sugar glider is three years old. | B · 噪音／個別年齡 | 不寫入答案  | `super-curation-stage4-data.js L35` |
| 126 | `2014-data-D6-12` | 6 | association `[data-fact~="D6-12"]` | I got him in a pet shop in Hong Kong. | B · 輔助資料／香港飼養的實例 | 只保留結論 5.9 | `super-curation-stage4-data.js L36` |
| 127 | `2014-data-D6-13` | 6 | association `[data-fact~="D6-13"]` | He’s soooooo cute, | B · 輔助資料／主人怎樣看外表 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L37` |
| 128 | `2014-data-D6-14` | 6 | association `[data-fact~="D6-14"]` | he’s like my best friend. | B · 輔助資料／主人對寵物的感情 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L38` |
| 129 | `2014-data-D6-15` | 6 | association `[data-fact~="D6-15"]` | But one problem is | B · 提示／由稱讚轉到難處 | 只作指路  | `super-curation-stage4-data.js L39` |
| 130 | `2014-data-D6-16` | 6 | association `[data-fact~="D6-16"]` | if you only have one | B · Task 6 直接可用／獨養的條件 | 合併寫入 6.3 | `super-curation-stage4-data.js L40` |
| 131 | `2014-data-D6-17` | 6 | association `[data-fact~="D6-17"]` | they get lonely. | B · Task 6 直接可用／獨養的後果 | 合併寫入 6.3 | `super-curation-stage4-data.js L41` |
| 132 | `2014-data-D6-18` | 6 | association `[data-fact~="D6-18"]` | So I’m saving up for another sugar glider. | B · 輔助資料／主人的應對 | 只保留結論 6.3 | `super-curation-stage4-data.js L42` |
| 133 | `2014-data-D6-19` | 6 | association `[data-fact~="D6-19"]` | I hope | B · 提示／願望與現況 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L43` |
| 134 | `2014-data-D6-20` | 6 | association `[data-fact~="D6-20"]` | that I can find him a good friend. | B · 輔助資料／所期望的陪伴 | 只保留結論 6.3 | `super-curation-stage4-data.js L44` |
| 135 | `2014-data-D6-21` | 6 | association `[data-fact~="D6-21"]` | ;-) | B · 噪音／網頁表情符號 | 不寫入答案  | `super-curation-stage4-data.js L45` |
| 136 | `2014-data-D6-22` | 6 | association `[data-fact~="D6-22"]` | (Fanny Lo) | B · 提示／引文歸屬 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L46` |
| 137 | `2014-data-DS-01` | 6 | association `[data-fact~="DS-01"]` | Sparky | B · 提示／第二段分享 | 只作指路  | `super-curation-stage4-data.js L47` |
| 138 | `2014-data-DS-02` | 6 | association `[data-fact~="DS-02"]` | Sparky belongs to proud owner Kim Tse. | B · 提示／主人的身分 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L48` |
| 139 | `2014-data-DS-03` | 6 | association `[data-fact~="DS-03"]` | Kim tells us | B · 提示／轉述來源 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L49` |
| 140 | `2014-data-DS-04` | 6 | association `[data-fact~="DS-04"]` | he’s really glad he got Sparky. | B · 噪音／得到寵物的心情 | 不寫入答案  | `super-curation-stage4-data.js L50` |
| 141 | `2014-data-DS-05` | 6 | association `[data-fact~="DS-05"]` | But there is a bit of a problem. | B · 提示／引出家人的困擾 | 只作指路  | `super-curation-stage4-data.js L51` |
| 142 | `2014-data-DS-06` | 6 | association `[data-fact~="DS-06"]` | Kim explains, | B · 提示／引入原話 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L52` |
| 143 | `2014-data-DS-07` | 6 | association `[data-fact~="DS-07"]` | My Dad moans | B · 輔助資料／家人的反應 | 只保留結論 6.2 | `super-curation-stage4-data.js L53` |
| 144 | `2014-data-DS-08` | 6 | association `[data-fact~="DS-08"]` | because they can be really smelly pets, | B · Task 6 直接可用／氣味問題 | 合併寫入 6.2 | `super-curation-stage4-data.js L54` |
| 145 | `2014-data-DS-09` | 6 | association `[data-fact~="DS-09"]` | you need to clean the cage pretty often. | B · Task 6 直接可用／清潔的頻密程度 | 合併寫入 6.2 | `super-curation-stage4-data.js L55` |
| 146 | `2014-data-DS-10` | 6 | association `[data-fact~="DS-10"]` | Don’t worry, though, | B · 噪音／編者安慰讀者 | 不寫入答案  | `super-curation-stage4-data.js L56` |
| 147 | `2014-data-DS-11` | 6 | association `[data-fact~="DS-11"]` | Kim says | B · 提示／再次標明說話者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L57` |
| 148 | `2014-data-DS-12` | 6 | association `[data-fact~="DS-12"]` | he wouldn’t swap Sparky for anything! | B · 噪音／對寵物的感情 | 不寫入答案  | `super-curation-stage4-data.js L58` |
| 149 | `2014-data-DE-01` | 6 | association `[data-fact~="DE-01"]` | Ella | B · 提示／第三隻寵物 | 只作指路  | `super-curation-stage4-data.js L59` |
| 150 | `2014-data-DE-02` | 6 | association `[data-fact~="DE-02"]` | Daniel Blay bought his sugar glider, Ella last year. | B · 提示／飼養關係與時間 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L60` |
| 151 | `2014-data-DE-03` | 6 | association `[data-fact~="DE-03"]` | He tells us, | B · 提示／引入第三位主人 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L61` |
| 152 | `2014-data-DE-04` | 6 | association `[data-fact~="DE-04"]` | Ella’s great, | B · 噪音／主人的讚美 | 不寫入答案  | `super-curation-stage4-data.js L62` |
| 153 | `2014-data-DE-05` | 6 | association `[data-fact~="DE-05"]` | I get home | B · 噪音／日常時間 | 不寫入答案  | `super-curation-stage4-data.js L63` |
| 154 | `2014-data-DE-06` | 6 | association `[data-fact~="DE-06"]` | and I take her out of her cage | B · 輔助資料／接觸的例子 | 只作指路  | `super-curation-stage4-data.js L64` |
| 155 | `2014-data-DE-07` | 6 | association `[data-fact~="DE-07"]` | and play with her – | B · 輔助資料／真寵物的玩耍 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L65` |
| 156 | `2014-data-DE-08` | 6 | association `[data-fact~="DE-08"]` | I can do this, | B · 輔助資料／個別差異 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L66` |
| 157 | `2014-data-DE-09` | 6 | association `[data-fact~="DE-09"]` | but Ella has bitten my sister and my mum. | B · Task 6 直接可用／被咬的風險 | 只保留結論 6.6 | `super-curation-stage4-data.js L67` |
| 158 | `2014-data-DE-10` | 6 | association `[data-fact~="DE-10"]` | So you have to be careful | B · 輔助資料／小心的理由 | 只保留結論 6.6 | `super-curation-stage4-data.js L68` |
| 159 | `2014-data-DE-11` | 6 | association `[data-fact~="DE-11"]` | when you handle them. | B · Task 6 直接可用／何時要留意 | 合併寫入 6.6 | `super-curation-stage4-data.js L69` |
| 160 | `2014-visit-DE-11-to-DF-30` | 7 | forum `[data-fact~="DF-30"]` | so we have the same problem | B · Task 6 直接可用／同樣的睡眠困擾 | Compare from DE-11 | `super-curation-stage4-data.js L130` |
| 161 | `2014-return-DE-11-to-DF-30` | 6 | association `[data-fact~="DE-11"]` | when you handle them. | B · Task 6 直接可用／何時要留意 | Return from DF-30 | `super-curation-stage4-data.js L69` |
| 162 | `2014-visit-DE-11-to-D8-15` | 8 | foreword `[data-fact~="D8-15"]` | a small snake is usually perfectly safe. | B · Task 6 直接可用／小型蛇與安全程度 | Compare from DE-11 | `super-curation-stage4-data.js L147` |
| 163 | `2014-return-DE-11-to-D8-15` | 6 | association `[data-fact~="DE-11"]` | when you handle them. | B · Task 6 直接可用／何時要留意 | Return from D8-15 | `super-curation-stage4-data.js L69` |
| 164 | `2014-notes-B-3-3` | 3 | `[data-note="3-3"]` | 回信還缺哪項飼養條件？ · 蜜袋鼯的名稱可作網頁例子。回信要用的是空間需求，並說明為何香港一般住宅難以提供足夠空間。 | B | Reuse notes 9 | `super-curation-routes.js L26` |
| 165 | `2014-notes-B-3-4` | 3 | `[data-note="3-4"]` | 核對 Kenny 的提問 · 餵飼容易可以成為建議的理由。「部分蛇在香港可以合法飼養」沒有說明哪種蛇適合孩子，不當作另一項優點。 | B | Reuse notes 10, 11 | `super-curation-routes.js L27` |
| 166 | `2014-data-D9-01` | 9 | interview `[data-fact~="D9-01"]` | Extract from an interview with Vicky Wong and Kit Poon | C · 提示／訪問節錄 | 只作指路  | `super-curation-stage4-data.js L176` |
| 167 | `2014-data-D9-02` | 9 | interview `[data-fact~="D9-02"]` | Bold speaker labels introduce each printed turn. Vicky and Kit answer different questions. | C · 提示／說話者的標記 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L177` |
| 168 | `2014-data-D9-03` | 9 | interview `[data-fact~="D9-03"]` | Interviewer: Vicky, you are the CEO of HKComputerPets.com. | C · 提示／Vicky 的職位 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L178` |
| 169 | `2014-data-D9-04` | 9 | interview `[data-fact~="D9-04"]` | What is it exactly? | C · 提示／第一個 it | 只作指路  | `super-curation-stage4-data.js L179` |
| 170 | `2014-data-D9-05` | 9 | interview `[data-fact~="D9-05"]` | Vicky: Well, | C · 噪音／接過公司的問題 | 不寫入答案  | `super-curation-stage4-data.js L180` |
| 171 | `2014-data-D9-06` | 9 | interview `[data-fact~="D9-06"]` | basically we run a website for virtual pets. | C · Task 7 直接可用／網上飼養 | 合併寫入 7.1a | `super-curation-stage4-data.js L181` |
| 172 | `2014-data-D9-07` | 9 | interview `[data-fact~="D9-07"]` | Interviewer: So, first things first, | C · 提示／轉問基本概念 | 只作指路  | `super-curation-stage4-data.js L182` |
| 173 | `2014-data-D9-08` | 9 | interview `[data-fact~="D9-08"]` | what is a virtual pet? | C · 提示／虛擬寵物的定義 | 只作指路  | `super-curation-stage4-data.js L183` |
| 174 | `2014-data-D9-09` | 9 | interview `[data-fact~="D9-09"]` | Vicky: Well, | C · 噪音／定義前的停頓 | 不寫入答案  | `super-curation-stage4-data.js L184` |
| 175 | `2014-data-D9-10` | 9 | interview `[data-fact~="D9-10"]` | essentially it’s a pet | C · Task 7 直接可用／定義的主體 | 合併寫入 7.1a | `super-curation-stage4-data.js L185` |
| 176 | `2014-data-D9-11` | 9 | interview `[data-fact~="D9-11"]` | that isn’t real. | C · Task 7 直接可用／跟真動物的分別 | 合併寫入 7.1a | `super-curation-stage4-data.js L186` |
| 177 | `2014-data-D9-12` | 9 | interview `[data-fact~="D9-12"]` | Interviewer: Okay, | C · 噪音／表示聽明白 | 不寫入答案  | `super-curation-stage4-data.js L187` |
| 178 | `2014-data-D9-13` | 9 | interview `[data-fact~="D9-13"]` | and how can I get a virtual pet? | C · 提示／取得寵物的方法 | 只作指路  | `super-curation-stage4-data.js L188` |
| 179 | `2014-data-D9-14` | 9 | interview `[data-fact~="D9-14"]` | Vicky: Oh, | C · 噪音／即時回應 | 不寫入答案  | `super-curation-stage4-data.js L189` |
| 180 | `2014-data-D9-15` | 9 | interview `[data-fact~="D9-15"]` | that’s a simple thing to do – | C · 輔助資料／手續簡單 | 只保留結論 7.1b | `super-curation-stage4-data.js L190` |
| 181 | `2014-data-D9-16` | 9 | interview `[data-fact~="D9-16"]` | you just go online to a virtual pet website | C · Task 7 直接可用／到指定網站 | 合併寫入 7.1b | `super-curation-stage4-data.js L191` |
| 182 | `2014-data-D9-17` | 9 | interview `[data-fact~="D9-17"]` | and create an account. | C · Task 7 直接可用／開戶 | 合併寫入 7.1b | `super-curation-stage4-data.js L192` |
| 183 | `2014-data-D9-18` | 9 | interview `[data-fact~="D9-18"]` | Interviewer: Right. | C · 噪音／聽罷開戶方法 | 不寫入答案  | `super-curation-stage4-data.js L193` |
| 184 | `2014-data-D9-19` | 9 | interview `[data-fact~="D9-19"]` | So what are the advantages of a virtual pet compared to a real one? | C · 提示／比較真寵物的好處 | 只作指路  | `super-curation-stage4-data.js L194` |
| 185 | `2014-data-D9-20` | 9 | interview `[data-fact~="D9-20"]` | Vicky: Well, | C · 噪音／比較前的語氣詞 | 不寫入答案  | `super-curation-stage4-data.js L195` |
| 186 | `2014-data-D9-21` | 9 | interview `[data-fact~="D9-21"]` | probably the most important is | C · 提示／哪一項最重要 | 只用來判斷證據狀態 7.3a | `super-curation-stage4-data.js L196` |
| 187 | `2014-data-D9-22` | 9 | interview `[data-fact~="D9-22"]` | that it’s free. | C · Task 7 直接可用／免費飼養 | 獨立寫入 7.3a | `super-curation-stage4-data.js L197` |
| 188 | `2014-data-D9-23` | 9 | interview `[data-fact~="D9-23"]` | You don’t have to buy food or toys | C · Task 7 直接可用／省下的實際開支 | 合併寫入 7.3a | `super-curation-stage4-data.js L198` |
| 189 | `2014-data-D9-24` | 9 | interview `[data-fact~="D9-24"]` | like you do for a real animal. | C · Task 7 直接可用／比較真實開銷 | 合併寫入 7.3a | `super-curation-stage4-data.js L199` |
| 190 | `2014-data-DK-01` | 9 | interview `[data-fact~="DK-01"]` | Interviewer: Now, Kit, | C · 提示／轉問另一位受訪者 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L200` |
| 191 | `2014-data-DK-02` | 9 | interview `[data-fact~="DK-02"]` | you have a virtual pet, | C · 輔助資料／使用者的身分 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L201` |
| 192 | `2014-data-DK-03` | 9 | interview `[data-fact~="DK-03"]` | which is a tree frog. | C · 輔助資料／虛擬樹蛙 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L202` |
| 193 | `2014-data-DK-04` | 9 | interview `[data-fact~="DK-04"]` | Is that right? | C · 提示／要求核實 | 只作指路  | `super-curation-stage4-data.js L203` |
| 194 | `2014-data-DK-05` | 9 | interview `[data-fact~="DK-05"]` | Kit: Yes, | C · 提示／本人確認 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L204` |
| 195 | `2014-data-DK-06` | 9 | interview `[data-fact~="DK-06"]` | I’ve had it for ten months. | C · 輔助資料／已經飼養的時間 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L205` |
| 196 | `2014-data-DK-07` | 9 | interview `[data-fact~="DK-07"]` | Interviewer: And why do you have a virtual pet? | C · 提示／問飼養的原因 | 只作指路  | `super-curation-stage4-data.js L206` |
| 197 | `2014-data-DK-08` | 9 | interview `[data-fact~="DK-08"]` | Kit: My Dad said | C · 提示／父親的看法 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L207` |
| 198 | `2014-data-DK-09` | 9 | interview `[data-fact~="DK-09"]` | it was good for me to take responsibility. | C · Task 7 直接可用／學習負責 | 合併寫入 7.3b | `super-curation-stage4-data.js L208` |
| 199 | `2014-data-DK-10` | 9 | interview `[data-fact~="DK-10"]` | And I already have – | C · 輔助資料／期望已有實例 | 只用來判斷證據狀態 7.3b | `super-curation-stage4-data.js L209` |
| 200 | `2014-data-DK-11` | 9 | interview `[data-fact~="DK-11"]` | like I need to remember to feed him | C · Task 7 直接可用／記得餵食 | 合併寫入 7.3b | `super-curation-stage4-data.js L210` |
| 201 | `2014-data-DK-12` | 9 | interview `[data-fact~="DK-12"]` | and how to look after him. | C · Task 7 直接可用／懂得照料 | 合併寫入 7.3b | `super-curation-stage4-data.js L211` |
| 202 | `2014-data-DK-13` | 9 | interview `[data-fact~="DK-13"]` | And my Dad said as well | C · 提示／父親的另一個想法 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L212` |
| 203 | `2014-data-DK-14` | 9 | interview `[data-fact~="DK-14"]` | it was a good idea for me to have a virtual one | C · 輔助資料／先從虛擬寵物開始 | 合併寫入 7.3c | `super-curation-stage4-data.js L213` |
| 204 | `2014-data-DK-15` | 9 | interview `[data-fact~="DK-15"]` | before a real one. | C · Task 7 直接可用／練習的目標 | 合併寫入 7.3c | `super-curation-stage4-data.js L214` |
| 205 | `2014-data-DK-16` | 9 | interview `[data-fact~="DK-16"]` | Interviewer: And? | C · 提示／追問下文 | 只作指路  | `super-curation-stage4-data.js L215` |
| 206 | `2014-data-DK-17` | 9 | interview `[data-fact~="DK-17"]` | Kit: Well, | C · 噪音／回想約定 | 不寫入答案  | `super-curation-stage4-data.js L216` |
| 207 | `2014-data-DK-18` | 9 | interview `[data-fact~="DK-18"]` | he says | C · 提示／約定由誰提出 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L217` |
| 208 | `2014-data-DK-19` | 9 | interview `[data-fact~="DK-19"]` | he’ll buy me a real one | C · 輔助資料／有條件的承諾 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L218` |
| 209 | `2014-data-DK-20` | 9 | interview `[data-fact~="DK-20"]` | if I can look after my virtual tree frog for a year. | C · 輔助資料／一年是誰的條件 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L219` |
| 210 | `2014-data-DK-21` | 9 | interview `[data-fact~="DK-21"]` | Vicky: That’s great! | C · 噪音／對安排的讚賞 | 不寫入答案  | `super-curation-stage4-data.js L220` |
| 211 | `2014-data-DK-22` | 9 | interview `[data-fact~="DK-22"]` | We think of this as practice for having a real pet. | C · Task 7 直接可用／事先練習 | 獨立寫入 7.3c | `super-curation-stage4-data.js L221` |
| 212 | `2014-data-DK-23` | 9 | interview `[data-fact~="DK-23"]` | Interviewer: And Kit, | C · 提示／回到 Kit 的玩法 | 只作指路  | `super-curation-stage4-data.js L222` |
| 213 | `2014-data-DK-24` | 9 | interview `[data-fact~="DK-24"]` | what’s your favourite thing you can do on the website? | C · 提示／活動跟喜好的分別 | 只作指路  | `super-curation-stage4-data.js L223` |
| 214 | `2014-data-DK-25` | 9 | interview `[data-fact~="DK-25"]` | Kit: Well, | C · 噪音／想一想再回答 | 不寫入答案  | `super-curation-stage4-data.js L224` |
| 215 | `2014-data-DK-26` | 9 | interview `[data-fact~="DK-26"]` | I don’t know | C · 提示／猶豫的範圍 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L225` |
| 216 | `2014-data-DK-27` | 9 | interview `[data-fact~="DK-27"]` | if it’s my favourite thing | C · 提示／最愛尚未確定 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L226` |
| 217 | `2014-data-DK-28` | 9 | interview `[data-fact~="DK-28"]` | but I can send my pet or other pets on the site a birthday card! | C · Task 7 直接可用／寄生日卡的對象 | 獨立寫入 7.2a | `super-curation-stage4-data.js L227` |
| 218 | `2014-data-DK-29` | 9 | interview `[data-fact~="DK-29"]` | It’s really funny. | C · 輔助資料／對寄卡的感受 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L228` |
| 219 | `2014-data-DG-01` | 8 | statistics `[data-fact~="DG-01"]` | Statistics from Online Today magazine | C · 提示／統計的出處 | 只作指路  | `super-curation-stage4-data.js L158` |
| 220 | `2014-data-DG-02` | 8 | statistics `[data-fact~="DG-02"]` | Virtual Pet Owners Worldwide | C · Task 7 直接可用／統計的是誰 | 合併寫入 7.1c | `super-curation-stage4-data.js L159` |
| 221 | `2014-data-DG-03` | 8 | statistics `[data-fact~="DG-03"]` | Virtual pet owners in millions | C · Task 7 直接可用／縱軸單位 | 合併寫入 7.1c | `super-curation-stage4-data.js L160` |
| 222 | `2014-data-DG-04` | 8 | statistics `[data-fact~="DG-04"]` | 0 | C · 提示／零點 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L161` |
| 223 | `2014-data-DG-05` | 8 | statistics `[data-fact~="DG-05"]` | 5 | C · 提示／刻度間距 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L162` |
| 224 | `2014-data-DG-06` | 8 | statistics `[data-fact~="DG-06"]` | 10 | C · 提示／第二條橫線 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L163` |
| 225 | `2014-data-DG-07` | 8 | statistics `[data-fact~="DG-07"]` | 15 | C · 提示／中間刻度 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L164` |
| 226 | `2014-data-DG-08` | 8 | statistics `[data-fact~="DG-08"]` | 20 | C · 提示／二千萬的界線 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L165` |
| 227 | `2014-data-DG-09` | 8 | statistics `[data-fact~="DG-09"]` | 25 | C · 提示／最高一格的下界 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L166` |
| 228 | `2014-data-DG-10` | 8 | statistics `[data-fact~="DG-10"]` | 30 | C · 提示／刻度上限 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L167` |
| 229 | `2014-data-DG-11` | 8 | statistics `[data-fact~="DG-11"]` | Year | C · 提示／時間方向 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L168` |
| 230 | `2014-data-DG-12` | 8 | statistics `[data-fact~="DG-12"]` | 2009 | C · Task 7 直接可用／起點人數 | 合併寫入 7.1c | `super-curation-stage4-data.js L169` |
| 231 | `2014-data-DG-13` | 8 | statistics `[data-fact~="DG-13"]` | 2010 | C · 輔助資料／首次增加 | 只保留結論 7.1c | `super-curation-stage4-data.js L170` |
| 232 | `2014-data-DG-14` | 8 | statistics `[data-fact~="DG-14"]` | 2011 | C · 輔助資料／中段明顯增加 | 只保留結論 7.1c | `super-curation-stage4-data.js L171` |
| 233 | `2014-data-DG-15` | 8 | statistics `[data-fact~="DG-15"]` | 2012 | C · 輔助資料／增幅較小的一年 | 只保留結論 7.1c | `super-curation-stage4-data.js L172` |
| 234 | `2014-data-DG-16` | 8 | statistics `[data-fact~="DG-16"]` | 2013 | C · Task 7 直接可用／終點人數 | 合併寫入 7.1c | `super-curation-stage4-data.js L173` |
| 235 | `2014-data-DG-17` | 8 | statistics `[data-fact~="DG-17"]` | Each bar is higher than the previous one. The gaps vary in size. | C · Task 7 直接可用／全期的方向 | 合併寫入 7.1c | `super-curation-stage4-data.js L174` |
| 236 | `2014-data-DG-18` | 8 | statistics `[data-fact~="DG-18"]` | The bars have no printed totals, subgroup legend, survey sample, age breakdown or causal explanation. | C · 提示／圖表能回答到哪裏 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L175` |
| 237 | `2014-data-DT-01` | 10 | newsletter `[data-fact~="DT-01"]` | Page from the Cincinnati Pet Owners’ Newsletter | C · 提示／通訊的出處 | 只作指路  | `super-curation-stage4-data.js L229` |
| 238 | `2014-data-DT-02` | 10 | newsletter `[data-fact~="DT-02"]` | Virtual Pets: what they do with their owners | C · 提示／由誰的角度寫 | 只控制語氣／格式  | `super-curation-stage4-data.js L230` |
| 239 | `2014-data-DT-03` | 10 | newsletter `[data-fact~="DT-03"]` | A virtual pet! | C · 噪音／驚歎式開場 | 不寫入答案  | `super-curation-stage4-data.js L231` |
| 240 | `2014-data-DT-04` | 10 | newsletter `[data-fact~="DT-04"]` | 15 years ago, | C · 輔助資料／相對時間 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L232` |
| 241 | `2014-data-DT-05` | 10 | newsletter `[data-fact~="DT-05"]` | it didn’t seem possible, | C · 輔助資料／當年的印象 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L233` |
| 242 | `2014-data-DT-06` | 10 | newsletter `[data-fact~="DT-06"]` | did it? | C · 噪音／反問讀者 | 不寫入答案  | `super-curation-stage4-data.js L234` |
| 243 | `2014-data-DT-07` | 10 | newsletter `[data-fact~="DT-07"]` | We sent our reporter out and about | C · 噪音／採訪安排 | 不寫入答案  | `super-curation-stage4-data.js L235` |
| 244 | `2014-data-DT-08` | 10 | newsletter `[data-fact~="DT-08"]` | to find some of the virtual pets at Cincinnati Elementary School | C · 提示／故事發生的地方 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L236` |
| 245 | `2014-data-DT-09` | 10 | newsletter `[data-fact~="DT-09"]` | and ask what they have been up to with their owners! | C · 提示／採訪要問的事 | 只作指路  | `super-curation-stage4-data.js L237` |
| 246 | `2014-data-DT-10` | 10 | newsletter `[data-fact~="DT-10"]` | Each bubble has an owner label above the pet’s first-person story. The tails point to the animals. | C · 提示／對話框與說話者 | 只用來判斷證據狀態 7.2b | `super-curation-stage4-data.js L238` |
| 247 | `2014-data-DT-11` | 10 | newsletter `[data-fact~="DT-11"]` | The oval bubble points left towards a frog image. No exact species appears beside it. | C · 提示／青蛙與第一框 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L239` |
| 248 | `2014-data-DT-12` | 10 | newsletter `[data-fact~="DT-12"]` | Owner: Jessie, | C · 提示／第一位主人 | 只用來判斷證據狀態 7.2b | `super-curation-stage4-data.js L240` |
| 249 | `2014-data-DT-13` | 10 | newsletter `[data-fact~="DT-13"]` | age 8 | C · 噪音／Jessie 的年齡 | 不寫入答案  | `super-curation-stage4-data.js L241` |
| 250 | `2014-data-DT-14` | 10 | newsletter `[data-fact~="DT-14"]` | I’m called Rio, | C · 提示／第一位說話者 | 只用來判斷證據狀態 7.2b | `super-curation-stage4-data.js L242` |
| 251 | `2014-data-DT-15` | 10 | newsletter `[data-fact~="DT-15"]` | I was entered into a virtual pet beauty contest. | C · Task 7 直接可用／安排寵物參賽 | 獨立寫入 7.2b | `super-curation-stage4-data.js L243` |
| 252 | `2014-data-DT-16` | 10 | newsletter `[data-fact~="DT-16"]` | And guess what? | C · 噪音／讓讀者猜結果 | 不寫入答案  | `super-curation-stage4-data.js L244` |
| 253 | `2014-data-DT-17` | 10 | newsletter `[data-fact~="DT-17"]` | I came second! | C · 噪音／個別比賽結果 | 不寫入答案  | `super-curation-stage4-data.js L245` |
| 254 | `2014-data-DT-18` | 10 | newsletter `[data-fact~="DT-18"]` | A rectangular speech bubble points right towards a cartoon face with a mane. There is no written species label. | C · 提示／獅子圖案與第二框 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L246` |
| 255 | `2014-data-DT-19` | 10 | newsletter `[data-fact~="DT-19"]` | Owner: Michael, | C · 提示／第二位主人 | 只用來判斷證據狀態 7.2c | `super-curation-stage4-data.js L247` |
| 256 | `2014-data-DT-20` | 10 | newsletter `[data-fact~="DT-20"]` | age 7 | C · 噪音／Michael 的年齡 | 不寫入答案  | `super-curation-stage4-data.js L248` |
| 257 | `2014-data-DT-21` | 10 | newsletter `[data-fact~="DT-21"]` | I’m called Scooter. | C · 提示／第二位說話者 | 只用來判斷證據狀態 7.2c | `super-curation-stage4-data.js L249` |
| 258 | `2014-data-DT-22` | 10 | newsletter `[data-fact~="DT-22"]` | Michael adopted me | C · 輔助資料／用領養說明開戶後可以做甚麼 | 合併寫入 7.1b | `super-curation-stage4-data.js L250` |
| 259 | `2014-data-DT-23` | 10 | newsletter `[data-fact~="DT-23"]` | 6 months ago – | C · 噪音／領養至今的時間 | 不寫入答案  | `super-curation-stage4-data.js L251` |
| 260 | `2014-data-DT-24` | 10 | newsletter `[data-fact~="DT-24"]` | his Dad said | C · 提示／同意的人 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L252` |
| 261 | `2014-data-DT-25` | 10 | newsletter `[data-fact~="DT-25"]` | it’s okay | C · 輔助資料／家長的同意 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L253` |
| 262 | `2014-data-DT-26` | 10 | newsletter `[data-fact~="DT-26"]` | and everything. | C · 噪音／隨口補充 | 不寫入答案  | `super-curation-stage4-data.js L254` |
| 263 | `2014-data-DT-27` | 10 | newsletter `[data-fact~="DT-27"]` | Michael got me some toys to play with – | C · Task 7 直接可用／給寵物玩具 | 合併寫入 7.2c | `super-curation-stage4-data.js L255` |
| 264 | `2014-data-DT-28` | 10 | newsletter `[data-fact~="DT-28"]` | like yesterday I got a new football. | C · Task 7 直接可用／玩具的例子 | 合併寫入 7.2c | `super-curation-stage4-data.js L256` |
| 265 | `2014-visit-DT-28-to-D9-23` | 9 | interview `[data-fact~="D9-23"]` | You don’t have to buy food or toys | C · Task 7 直接可用／省下的實際開支 | Compare from DT-28 | `super-curation-stage4-data.js L198` |
| 266 | `2014-return-DT-28-to-D9-23` | 10 | newsletter `[data-fact~="DT-28"]` | like yesterday I got a new football. | C · Task 7 直接可用／玩具的例子 | Return from D9-23 | `super-curation-stage4-data.js L256` |
| 267 | `2014-data-DT-29` | 10 | newsletter `[data-fact~="DT-29"]` | The bottom bubble points left towards a lizard-like silhouette. There is no species caption. | C · 提示／下方剪影與第三框 | 只用來判斷證據狀態  | `super-curation-stage4-data.js L257` |
| 268 | `2014-data-DT-30` | 10 | newsletter `[data-fact~="DT-30"]` | Owner: Hamish, | C · 提示／第三位主人 | 只用來判斷證據狀態 7.2d | `super-curation-stage4-data.js L258` |
| 269 | `2014-data-DT-31` | 10 | newsletter `[data-fact~="DT-31"]` | age 6.5 | C · 噪音／Hamish 的年齡 | 不寫入答案  | `super-curation-stage4-data.js L259` |
| 270 | `2014-data-DT-32` | 10 | newsletter `[data-fact~="DT-32"]` | I’m called Rocky. | C · 提示／第三位說話者 | 只用來判斷證據狀態 7.2d | `super-curation-stage4-data.js L260` |
| 271 | `2014-data-DT-33` | 10 | newsletter `[data-fact~="DT-33"]` | I play a game with Hamish. | C · Task 7 直接可用／跟寵物玩遊戲 | 合併寫入 7.2d | `super-curation-stage4-data.js L261` |
| 272 | `2014-data-DT-34` | 10 | newsletter `[data-fact~="DT-34"]` | It’s cool. | C · 噪音／寵物的評語 | 不寫入答案  | `super-curation-stage4-data.js L262` |
| 273 | `2014-data-DT-35` | 10 | newsletter `[data-fact~="DT-35"]` | I can hide in my cage | C · Task 7 直接可用／誰躲起來 | 合併寫入 7.2d | `super-curation-stage4-data.js L263` |
| 274 | `2014-data-DT-36` | 10 | newsletter `[data-fact~="DT-36"]` | and Hamish has to find me. | C · Task 7 直接可用／誰去找 | 合併寫入 7.2d | `super-curation-stage4-data.js L264` |
| 275 | `2014-data-DT-37` | 10 | newsletter `[data-fact~="DT-37"]` | THIS IS THE LAST PAGE OF THE PART B1 DATA FILE | C · 提示／紙本終點 | 只作指路  | `super-curation-stage4-data.js L265` |
| 276 | `2014-data-audit` | — | `.b1-audit` | 核對三項任務的證據 | A / B / C | Check totals | `super-curation-sequence.js L35` |

## Detours and returns

| Compare | Visit | Return |
| --- | --- | --- |
| 失眠的是哪一家？ | DF-25 | DF-30 |
| 補回夜間的影響 | DF-30 | DE-11 |
| 核對替代寵物的限制 | D8-15 | DE-11 |
| 玩具和費用有矛盾嗎？ | D9-23 | DT-28 |

## Category confirmation

A new stamp becomes confirmed only at the line below. The initial suggestions are in the Stage 2 inventory. A learner’s original and revised choices remain independent. The six listening fields resolve to A, A, A+B, B, notes and notes.

| Source | Fact | Confirmed | Reason |
| --- | --- | --- | --- |
| forum | D7-10 | A | Kidpaul 提供了可填進網頁的蛇類名稱。 |
| forum | DF-14 | B | 飼主家人指出蜜袋鼯很吵，回信也用得上。 |
| foreword | D8-09 | A | 野生動物由人照顧，補全網頁的定義。 |
| foreword | D8-15 | B | 小型無毒蛇和孩子的關係，回應了家長的需要。 |
| complaint | D5-11 | B | 來信點出醫生的態度，回信道歉要針對這次經歷。 |
| association | D6-12 | A | Fanny 在香港的寵物店買到蜜袋鼯，除了回信，這一頁也可核對網頁的本地例子。 |
| association | D6-17 | B | 單獨飼養會感到孤單，是回信可解釋的問題。 |
| interview | D9-11 | C | Vicky 說明虛擬寵物並非真實動物，可交代報告背景。 |
| statistics | DG-03 | C | 圖題說明世界範圍，縱軸說明以百萬人計。 |
| newsletter | DT-15 | C | 寵物參加選美比賽，從另一個角度交代主人做的活動。 |

## Complete bank

The ID links the bank, model and [content matrix](2014_B1_STAGE5_CONTENT_LEDGER.md). Each row exists once even when multiple pages support it.

| Task | Point | Source IDs | Final wording |
| --- | --- | --- | --- |
| A | 5.1 | 2014-b1-cue-01-definition · D8-07 · D8-08 · D8-09 | 野生動物由人當作寵物飼養 |
| A | 5.2 | 2014-b1-cue-05-wolf-spider · D7-31 | wolf spiders |
| A | 5.3 | D7-17 | tarantulas |
| A | 5.4 | D7-10 | corn snakes |
| A | 5.5 | D7-22 | pythons |
| A | 5.6 | D8-19 | tree frogs |
| A | 5.7 | 2014-b1-cue-07-frogs-turtles | turtles |
| A | 5.8 | 2014-b1-cue-06-small-pigs | small pigs |
| A | 5.9 | 2014-b1-cue-09-sugar-gliders · DF-12 · D5-09 · D6-12 | sugar gliders |
| A | 5.10 | 2014-b1-cue-03-impress · D7-08 · D7-09 | 想令朋友刮目相看 |
| A | 5.11 | 2014-b1-cue-04-learn | 想學習新知識 |
| A | 5.12 | 2014-b1-cue-02-unusual | 想養與眾不同的寵物 |
| A | 5.13 | DF-07 · DF-04 · DF-05 · DF-06 | 通常比貓狗少需人陪伴 |
| A | 5.14 | 2014-b1-cue-08-beautiful | 覺得寵物漂亮 |
| B | 6.1 | D5-11 · D5-09 · D5-12 · D5-13 · D5-14 · D5-15 | 為態度粗魯、未解釋原因道歉，回應孩子的失望 |
| B | 6.2 | DS-08 · DS-07 · DS-09 | 氣味難聞，須常清潔籠子 |
| B | 6.3 | D6-17 · D6-16 · D6-18 · D6-20 | 單獨飼養會感到孤單 |
| B | 6.4 | 2014-b1-cue-09-sugar-gliders | 需要很大的活動空間，香港一般住宅較小 |
| B | 6.5 | DF-14 · DF-15 · DF-25 · DF-29 · DF-30 · DF-31 | 夜間活動時的噪音可能令家人睡不着 |
| B | 6.6 | DE-09 · DE-10 · DE-11 | 接觸蜜袋鼯時有被咬的風險 |
| B | 6.7 | DF-19 · DF-20 · DF-21 | 蛇可以很安靜 |
| B | 6.8 | 2014-b1-cue-11-snake-feeding | 餵飼容易 |
| B | 6.9 | D8-15 · D8-13 · D8-14 · D8-16 · D8-17 | 小型無毒蛇對孩子通常安全 |
| C | 7.1a | D9-11 · D9-06 · D9-10 | 網上的寵物並非真實動物 |
| C | 7.1b | D9-17 · D9-15 · D9-16 · DT-22 | 在網站開戶，可以領養虛擬寵物 |
| C | 7.1c | DG-12 · DG-02 · DG-03 · DG-13 · DG-14 · DG-15 · DG-16 · DG-17 | 全球飼主人數逐年上升，從 2009 年約 600 萬增至 2013 年約 2,700 萬 |
| C | 7.2a | DK-28 | 給自己的寵物或其他寵物送生日卡 |
| C | 7.2b | DT-15 · DT-10 · DT-12 · DT-14 | 讓寵物參加選美比賽 |
| C | 7.2c | DT-27 · DT-19 · DT-21 · DT-28 | 給寵物玩具，例如足球 |
| C | 7.2d | DT-33 · DT-30 · DT-32 · DT-35 · DT-36 | 一起玩捉迷藏，寵物躲起來，主人去找 |
| C | 7.3a | D9-22 · D9-21 · D9-23 · D9-24 | 免費飼養，不必像養真寵物般花錢買食物或玩具 |
| C | 7.3b | DK-09 · DK-10 · DK-11 · DK-12 | 記得餵飼和照顧寵物，從中學習負責任 |
| C | 7.3c | DK-15 · DK-14 · DK-22 | 飼養真寵物前的練習 |

## Chronology of evidence changes

Reading order governs disclosure. A later detail can narrow the meaning without invalidating an earlier statement. Going back restores the original wording.

| Step | Fact | Point | Before | After |
| --- | --- | --- | --- | --- |
| 60 | DF-29 | 6.5 | 蜜袋鼯很吵 | 蜜袋鼯在夜間活動，也會發出噪音 |
| 61 | DF-30 | 6.5 | 蜜袋鼯在夜間活動，也會發出噪音 | 夜間活動時的噪音可能令家人睡不着 |
| 106 | D5-13 | 6.1 | 醫生態度粗魯 | 醫生態度粗魯，又沒有說明勸阻的理由 |
| 108 | D5-15 | 6.1 | 醫生態度粗魯，又沒有說明勸阻的理由 | 為態度粗魯、未解釋原因道歉，回應孩子的失望 |
| 145 | DS-09 | 6.2 | 氣味難聞 | 氣味難聞，須常清潔籠子 |
| 159 | DE-11 | 6.6 | 蜜袋鼯可能咬人 | 接觸蜜袋鼯時有被咬的風險 |
| 189 | D9-24 | 7.3a | 免費飼養 | 免費飼養，不必像養真寵物般花錢買食物或玩具 |
| 201 | DK-12 | 7.3b | 學習負責任 | 記得餵飼和照顧寵物，從中學習負責任 |
| 234 | DG-16 | 7.1c | 全球飼主在 2009 年約有 600 萬人 | 全球飼主從 2009 年約 600 萬人增至 2013 年約 2,700 萬人 |
| 235 | DG-17 | 7.1c | 全球飼主從 2009 年約 600 萬人增至 2013 年約 2,700 萬人 | 全球飼主人數逐年上升，從 2009 年約 600 萬增至 2013 年約 2,700 萬 |
| 258 | DT-22 | 7.1b | 在虛擬寵物網站開戶 | 在網站開戶，可以領養虛擬寵物 |
| 264 | DT-28 | 7.2c | 給寵物玩具 | 給寵物玩具，例如足球 |
| 274 | DT-36 | 7.2d | 跟寵物玩遊戲 | 一起玩捉迷藏，寵物躲起來，主人去找 |

## Excluded details

| Fact | Source | Why excluded |
| --- | --- | --- |
| D5-02 | 6 Prospect Terrace Gardens | 即使知道門牌，也無從判斷家中有多少空間供蜜袋鼯活動。 |
| D5-03 | Tenth Street | 街名不會影響道歉或寵物建議，題目也沒要求安排送遞。 |
| D5-04 | Kowloon | 九龍有不同大小的住所。直接告訴她 *your flat is too small*，便把地址當成了面積證明。 |
| D5-18 | Thank you. | 禮貌道謝沒有撤回投訴，也沒有新增第三個請求。 |
| D6-11 | My sugar glider is three years old. | 一隻動物現在三歲，推不出這類動物的壽命，也看不出適合幾歲的孩子養。 |
| D6-21 | ;-) | 拿走這個表情不會改變她儲錢的原因。照搬進投訴回信卻可能讓人覺得醫院輕看孩子的失望。 |
| DS-04 | he’s really glad he got Sparky. | 它既沒交代最初為何選牠，也沒解釋張太太一家會遇上甚麼困難。 |
| DS-10 | Don’t worry, though, | 這句沒說氣味已消失。向投訴人說不用擔心，還可能讓她覺得自己的顧慮被忽略。 |
| DS-12 | he wouldn’t swap Sparky for anything! | 喜歡寵物和要常洗籠可以同時成立。省去表白，讀者仍能衡量清潔負擔。 |
| DE-04 | Ella’s great, | 一句稱讚無法證明 Ella 跟每位家人玩都安全，後文更有具體反例。 |
| DE-05 | I get home | 家人被咬的時間未有交代，不能從這句推斷回家時特別危險。 |
| D7-06 | Posted: March 18 2014, 03:43 AM | 發帖時間只說明網友何時上網，推算不出他買蛇的時間或蛇的活動時間。 |
| D7-07 | Hey everyone! | 醫院網頁已有歡迎語，這句也沒交代飼養原因。 |
| D7-12 | Posted: March 22 2014, 09:20 AM | 後來有人反對 Kidpaul 的喜好，並不推翻他確實買過蛇這件事。 |
| D7-13 | Yuk, | 語氣強烈也不能證明蛇有甚麼飼養困難。 |
| D7-14 | why have a snake? | 它沒有提供任何人選擇養蛇的理由。把它放在 Because 下，問題仍未得到回答。 |
| D7-15 | That’s gross! | 這句沒有指明任何特性，無法用來否定指南對小型無毒蛇的建議。 |
| D7-18 | called Peter! | 換一個名字，這隻動物仍然屬於同一種蜘蛛。第二個空格需要另一種。 |
| D7-20 | Posted: March 22 2014, 09:22 AM | 兩分鐘說的是回應速度，跟動物的受歡迎程度無關。 |
| D7-21 | No way, Spidergirl, | 兩人意見相反，仍可同時各自養了不同的動物。沒有必要刪去其中一個實例。 |
| D7-23 | They are great snakes. | 這句沒有說蟒蛇細小、安靜或適合孩子。直接推薦蟒蛇會超出指南的說法。 |
| D7-24 | Just ask anyone | 叫人去問不等於已經問過，這裏沒有調查結果。 |
| D7-26 | and they’ll say the same thing. | 這仍是同一網友的預測，沒有新增一位受訪者或一種蛇。 |
| D7-28 | Posted: March 24 2014, 09:35 AM | just got 只說最近得到，並沒指定就是 24 日。網頁也沒問購買日期。 |
| D7-29 | Hey | 去掉 Hey 不會改變他家裏養了哪一種動物。 |
| D7-30 | spiders are way cooler than snakes! | 覺得較有型沒有交代為何選擇珍奇寵物，更不能證明哪一類較適合九歲小朋友。 |
| DF-02 | Posted: March 25 2014, 09:18 PM | 晚上發文反映網友何時上網，說明不了動物何時活躍。 |
| DF-03 | Exotic pets are great! | 若只在 Because 下填 *they are great*，讀者仍不知道好在哪裏。 |
| DF-09 | Posted: March 25 2014, 09:47 PM | 這個鐘數沒有說哪一晚家人被吵醒，也沒說幾點開始吵。 |
| DF-10 | I think you’re all right. | 前文有人愛蛇、有人討厭蛇，單憑這句沒法確定他支持哪一句，更不能當成一致意見。 |
| DF-11 | Snakes and spiders are great | 這兩個大類題目已給了，great 也未能說明蛇為何適合孩子。 |
| DF-17 | Posted: March 27 2014, 07:01 AM | 下文的 used to 才說明狗是以前養的，跟早上七時無關。 |
| D8-03 | Hello there! | 醫院網頁已有歡迎語，回信又有指定稱呼，兩邊都不用再加問候。 |
| D8-04 | Thanks for buying my book. | 張太太從未說自己買過指南，照抄會向她道謝買書。 |
| D8-06 | Well, | 拿走它，後面動物的定義不變。網頁可直接給答案。 |
| D8-18 | He loved it. | 喜歡不等於安全，也無法證明張太太的兒子會有相同反應。 |
| D8-21 | Tree frogs are my particular passion | 從這句推斷他為了顏色而養，便把前後相鄰的兩件事硬說成因果。 |
| D8-22 | as you will see! | 所給的序言已經點出樹蛙。預告沒有再列出另一種動物。 |
| D8-23 | Read on! | 問答網頁要即時解答訪客，叫人繼續看書沒有提供新答案。 |
| D9-05 | Vicky: Well, | 即使刪去這個語氣詞，後面的 run a website 仍清楚表達業務。 |
| D9-09 | Vicky: Well, | 它本身沒有表明虛擬寵物是真是假，意思在接下來兩小句。 |
| D9-12 | Interviewer: Okay, | 它沒有表示醫院批准增設專頁，也沒有增加飼養步驟。 |
| D9-14 | Vicky: Oh, | 去掉這一聲，後面的方法和先後次序完全相同。 |
| D9-18 | Interviewer: Right. | 訪問者並未另加一個操作，也沒有評定哪種網站最好。 |
| D9-20 | Vicky: Well, | 拿走 Well，後面的 probably 仍會標明哪部分帶有個人判斷。 |
| DK-17 | Kit: Well, | 它沒說 Kit 做得到或做不到，更沒有交代約定的期限。 |
| DK-21 | Vicky: That’s great! | 一句讚美不能令私人約定變成網站政策，也沒有說明得益。 |
| DK-25 | Kit: Well, | 單憑一聲 Well，還不能判斷孩子是否懂得使用某項功能。 |
| DT-03 | A virtual pet! | 任務已有報告標題，感嘆號也沒有解釋虛擬寵物是甚麼。 |
| DT-06 | did it? | 沒有讀者回答，更沒有任何贊同比例。 |
| DT-07 | We sent our reporter out and about | 派記者是搜集故事的方法，並非主人在網上養寵物的玩法。 |
| DT-13 | age 8 | 一位八歲小朋友參與遊戲，推不出網站規定八歲才准參賽，也說明不了寵物的年齡。 |
| DT-16 | And guess what? | 去掉問句，參賽這項活動仍然完整。Kerry 也沒有要求讀者猜結果。 |
| DT-17 | I came second! | 替寵物報名是主人能做的事，名次則由比賽決定。把一次成績當成固定玩法會誤導讀者。 |
| DT-20 | age 7 | 七歲形容人，六個月才跟領養有關。兩個數字都沒有規定其他人甚麼時候可以開戶。 |
| DT-23 | 6 months ago – | 不寫六個月，領養的動作仍然完整。這也不是要等六個月才可以領養的規定。 |
| DT-26 | and everything. | 單憑 everything 猜不出還有付款、簽名或任何額外手續。 |
| DT-31 | age 6.5 | 這個數字既非遊戲時間，也沒有表示六歲半是網站的年齡下限。 |
| DT-34 | It’s cool. | 即使拿走這句，誰躲誰找仍能從後面看出來。也不能把角色的一句話當作全體孩子的調查。 |
