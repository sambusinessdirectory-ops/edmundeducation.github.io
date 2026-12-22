// T1-046 · Writing Practice text and authored evidence routes. Manual V3 p. 353.
export const question="The table chart below shows the number of nights spent by domestic and international tourists in Germany from 2016 to 2022 (in millions).";
export const paragraphs=[
 [["The table presents data on the number of nights spent in Germany by domestic and international tourists between 2016 and 2022, measured in millions.","這個表格呈現了 2016 年至 2022 年間，本地及國際遊客在德國逗留晚數的數據，單位為百萬晚。"]],
 [["Overall, domestic tourism accounted for far more overnight stays than international tourism throughout the period.","整體而言，在整個時期內，本地旅遊所佔的過夜住宿晚數遠遠高於國際旅遊。"],["Both categories rose steadily until 2019, before falling sharply in 2020; although they recovered strongly by 2022, neither returned fully to its pre-decline peak.","兩個類別都穩步上升至 2019 年，之後在 2020 年急劇下跌；雖然到 2022 年兩者均明顯回升，但都未完全恢復至下跌前的高峰。"]],
 [["From 2016 to 2019, domestic-tourist nights increased consistently, rising from 366.4 million to 405.7 million.","從 2016 年至 2019 年，本地遊客住宿晚數持續上升，從 3.664 億晚增至 4.057 億晚。"],["The international figure followed a similar but much smaller upward trend, climbing from 80.8 million to 89.9 million over the same years.","國際遊客的數字也呈現相似但規模小得多的上升趨勢，同期從 8,080 萬晚增至 8,990 萬晚。"],["As a result, domestic stays were roughly four and a half times as high as overseas stays during this initial period.","因此，在這一初期階段，本地住宿晚數大約是海外遊客住宿晚數的四倍半。"]],
 [["The pattern changed markedly after 2019.","2019 年之後，這一模式出現了明顯變化。"],["Domestic nights dropped to 270.3 million in 2020, a fall of more than 130 million, before edging up to 279.23 million in 2021.","本地遊客住宿晚數在 2020 年跌至 2.703 億晚，下降超過 1.3 億晚，之後在 2021 年小幅回升至 2.7923 億晚。"],["International nights fell even more steeply in proportional terms, plunging from 89.9 million in 2019 to 32 million in 2020 and then slipping to 31.01 million in 2021.","按比例來看，國際遊客住宿晚數跌幅更為陡峭，從 2019 年的 8,990 萬晚急跌至2020 年的 3,200 萬晚，之後在 2021 年再微跌至 3,101 萬晚。"],["By 2022, domestic and international figures had rebounded to 382.62 million and 68.09 million respectively, but both remained below their 2019 levels.","到 2022 年，本地及國際遊客住宿晚數分別反彈至 3.8262 億晚和 6,809 萬晚，但兩者仍低於 2019 年的水平。"]]
];
export const scope=["先讀年份和兩個旅客組別，確認數字計算的是住宿晚數。","每格以百萬晚計。同一行比較兩組，沿同一欄向下追蹤年份。",[["地點","Germany"],["計量","Overnight stays in millions"],["組別","Domestic and international tourists"],["時段","2016–2022"]],"把 nights 寫在旅客類別前，保留地點與計量單位。"];
export const phrases=[
 ["shows","presents data on","列出有關資料","用 presents data on 接上量度的項目。"],
 ["the number of nights spent by","the number of nights spent in Germany","在德國住宿的晚數","把地點放在 spent 後，再用 by 指出兩組旅客。"],
 ["in millions","measured in millions","以百萬計","句末補上單位，避免讀者把 366.4 當成實際晚數。"]
];
export const goals=["先逐年比大小，再找兩組的轉折","核對轉折前的方向和倍數","比較跌幅、回升時間和距離高峰的差額"];
export const transfer=["假設住宿晚數先由 100 跌至 50，再升至 90。能寫 fully recovered 嗎？","90 仍比原來少 10。可寫回升，但未完全恢復。","描述恢復程度時，把最新數字與下跌前的水平比較。"];
export const check="原圖採用校訂版。2020 年海外為 32，2021 年為 31.01。兩組回升的起點不同，圖表沒有提供下跌原因。";
export const editorial={};
export const decisions=[
 ["d","全年比較","七年都由同一組領先嗎？","每年用本地晚數減海外晚數，檢查有沒有零或負數。","逐年比較兩組晚數","diff B* A*","七個差額全為正數。本地晚數每年都較多。","從最小倍數檢查差距","ratio A* B*","即使兩組最接近的一年，本地晚數也超過海外的四倍。","throughout the period","在整段期間","七年逐一核實後，才用 throughout 把判斷延伸至全期。"],
 ["d","共同轉折","兩組在哪一年一起轉跌？","逐年相減找出共同轉折，再比較末年和下跌前的高點。","分欄檢查相鄰年份的正負號","path A*;path B*","兩組在 2019 年前連升三段，2020 年都急跌。海外晚數在 2021 年仍微跌。","檢查末年是否重回高點","diff A4 A7;diff B4 B7","2022 年本地和海外仍比 2019 年少 23.08 和 21.81 百萬晚。","neither","兩者均未","用 although 交代回升，再以 neither 限定兩組都未重回高峰。","although they"],
 ["d","本地走勢","轉折前的本地晚數每年都增加嗎？","沿用剛找到的高峰年，逐段核對本地晚數的增減。","讀取高峰前的四個數字","read A1234","2016 年由 366.4 起步，到 2019 年達 405.7 百萬晚。","逐段檢查方向","path A1234","三個差額都為正數，升幅大小有所不同。","increased consistently","持續上升","用 consistently 說明方向一致，from 和 to 標示起點及終點。","rising from"],
 ["d","海外走勢","同期海外晚數是否同向？","固定相同的四個年份，查海外每段差額，再比較兩組總增量。","沿海外一欄逐年相減","path B1234","三段都是正數，從 80.8 升至 89.9 百萬晚。","比較兩組在同一時段的增量","diff A1 A4;diff B1 B4","本地增加 39.3，海外增加 9.1 百萬晚，方向相同但規模不同。","a similar but much smaller upward trend","相似但升幅小得多的趨勢","similar 指方向，smaller 指增加的晚數。","climbing from"],
 ["d","期間倍數","可用同一個倍數概括四年嗎？","逐年用本地晚數除以海外晚數，檢查比值是否接近。","把同年兩組晚數配對","ratio A1234 B1234","四個比值都在 4.4 至 4.6 倍之間。","比較開端與高峰的倍數","ratio A1 B1;ratio A4 B4","首年約 4.53 倍，末年約 4.51 倍，可以概括成約四倍半。","roughly four and a half times","約四倍半","roughly 保留近似程度，as high as 後接比較基準。"],
 ["d","變化界線","在哪兩年之間分段最清楚？","找出兩組同時由升轉跌的相鄰年份，再與前一段比較。","檢查兩組跨年的方向","path A345;path B345","2018 至 2019 年兩組均上升，下一段同時下跌。","量度轉折時的變化","diff A4 A5;diff B4 B5","一年內分別減少 135.4 和 57.9 百萬晚，形成明顯分界。","changed markedly","出現明顯轉變","以 after 2019 標示新段的起點，避免推測原因。"],
 ["d","跌後首年","本地晚數跌後如何變化？","從峰值連讀三年，對照首次跌幅和下一年的回升幅度。","計算本地兩段差額","path A456","本地先減少 135.4，再增加 8.93 百萬晚。","按年份核對落點","read A456","2020 年跌至 270.3，翌年只回升至 279.23 百萬晚。","edging up","略為回升","用 a fall of 表達跌幅，再用 to 交代回升後的數值。","before edging"],
 ["d","相對跌幅","按原來規模計，哪組跌得更急？","用各組減少的晚數除以各自的峰值，再看下一年是否回升。","比較相同年度的百分比變化","rate A4 A5;rate B4 B5","本地跌約三分之一，海外跌約六成四。兩組的起點不同。","追蹤海外低點","path B456","海外由 89.9 跌至 32，翌年再跌 0.99 至 31.01 百萬晚。","in proportional terms","按比例計算","補上 proportional，清楚區分跌幅百分比和減少的晚數。","plunging from"],
 ["d","恢復程度","末年回升到甚麼水平？","先看最後一年增加多少，再把兩個末值與各自峰值比較。","比較最後一年的回升幅度","diff A6 A7;diff B6 B7","本地回升至 382.62，海外回升至 68.09 百萬晚。","以高峰年作共同基準","diff A4 A7;diff B4 B7","兩個差額仍為負數，可同時寫出回升和未完全恢復。","remained below","仍低於","先用 respectively 配對末值，再以 but 加上與高峰的比較。","but both"]
];
