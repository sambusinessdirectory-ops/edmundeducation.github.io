import {course,scene,look,pies,bars,within,across,word,phrase,line,read} from './pie-course.mjs?v=1';
import {paragraphs,analysis} from './pie-1-text.mjs?v=1';
const all=[0,1,2];
export const lesson=course({
 number:1,paragraphs,analysis,keys:['早餐','午餐','晚餐','零食'],titles:['Sodium','Saturated fat','Added sugar'],
 blocks:[
 [
  ['讀題',[8,9],
   scene('一張圖代表一種營養素',pies(all),'先讀三個圖名。每個圓代表美國人攝取該種營養素的總量。'),
   look('把一天的鈉分給四個餐次',pies([0]),'沿圓周讀四個比例。早餐、午餐、晚餐和零食合計 100%。'),
   look('晚餐在三幅圖中各佔多少？',pies(all,2),'固定晚餐，逐圖讀出佔比。每幅圖的總量不同，三個比例要分開看。')],
  ['改寫題目',[8,9],
   scene('交代圖表數目和比較動作',word('The charts below show','The three pie charts compare','compare','三個圓餅圖比較'),'數清圖表，再用 compare 引出比較對象。',0),
   scene('把百分比改寫成佔比',word('the average percentages','the average shares','shares','平均所佔比例'),'在 shares of 後列出三種營養素，讓讀者知道每張圖量度甚麼。'),
   scene('把圖例寫成餐次',word('Breakfast · Lunch · Dinner · Snacks','at breakfast, lunch, dinner and snack times','snack times','在早餐、午餐、晚餐及吃零食時'),'用 at 串起四個進食時段，再用 in the USA 限定地點。')],
  ['組合引言',[9,10],
   scene('用攝取動作連接餐次',word('typical meals in the USA','consumed','consumed','攝入的'),'把 consumed 放在三種營養素之後，接上進食時段和地點。'),
   scene('把三張圖合成一句',line(0,'average shares','consumed'),'讀一次引言，核對三種營養素、四個餐次和地點。')]
 ],[
  ['概述一 · 找出首位',11,
   look('哪個餐次佔鈉最多？',pies([0],2),'晚餐佔 43%，高於午餐的 29%。先圈出最大的扇形。'),
   look('飽和脂肪的首位相同嗎？',pies([0,1],2),'晚餐在兩圖都排第一。把鈉和飽和脂肪放進同一句。',1),
   look('把兩個第一名合寫',phrase(1,2,'the main contributor','main','主要來源'),'用 main 指出排名。37% 已是最大份額，無須超過一半。')],
  ['概述一 · 找出例外',12,
   look('添加糖由哪個餐次領先？',pies([2],3),'零食佔 42%，晚餐佔 23%。把主語從 dinner 換成 snacks。',[1,'whereas snacks']),
   look('並排核對三個首位',pies(all,'max'),'首兩圖由晚餐領先，第三圖由零食領先。把轉折放在第三項之前。'),
   scene('用一個連接詞換主語',word('dinner   /   snacks','whereas','whereas','而、相對地'),'在 whereas 後寫 snacks，再指出它在添加糖中排第一。'),
   scene('先合併，再轉折',line(1,'main contributor','whereas'),'讀到 whereas 時停一停，確認後半句換了餐次和營養素。')],
  ['概述二 · 分辨並列',13,
   look('固定早餐，逐圖找最低值',pies(all,0),'早餐在三圖分別佔 14%、16% 和 16%。逐圖檢查有沒有同樣低的餐次。'),
   look('鈉的最低值由誰並列？',bars(within(0,0,3),'gap','joint-smallest','並列最低'),'兩條線都停在 14%。加入 joint，保留早餐和零食並列的細節。',2),
   look('另外兩圖也並列嗎？',pies([1,2],0),'兩個 16% 都各自排末位。用 smallest，再補充鈉的並列情況。')],
  ['概述二 · 中間位置',14,
   look('把午餐放回三個排名',pies(all,1),'午餐在鈉和飽和脂肪中排第二，在添加糖中排第三。',[2,'while lunch']),
   look('第三名也在中間嗎？',bars(within(2,3,2,1,0),'list','an intermediate position','居於中間位置'),'19% 低於 42% 和 23%，高於 16%。用 intermediate 涵蓋兩種名次。'),
   scene('把名次寫成整體特徵',line(2,'joint-smallest','intermediate position'),'用 consistently 概括早餐，再用 while 轉到午餐。')],
  ['核對概述',[11,12,13,14],
   scene('兩句概述各處理甚麼？',read(1),'第一句找領先餐次，第二句交代餘下兩餐。點選英文片段核對。'),
   look('按餐次規劃兩段正文',pies(all),'先合寫早餐和午餐，再對照晚餐與零食。每段都橫跨三種營養素。')]
 ],[
  ['早餐 · 合併相同值',[15,16],
   look('早餐在哪兩項比例相同？',bars(across(all,0)),'找出兩個 16%。先單獨寫鈉的 14%，再把相同值合併。',3),
   look('只寫一次 16%',bars(across([1,2],0),'gap','both','兩者都'),'在 16% of both 後接 saturated fat and added sugar。',[3,'and 16%']),
   scene('先描述份額，再補數字',line(3,'comparatively light','both'),'light 形容早餐所佔份額較小。用 representing 補上三項數據。')],
  ['午餐 · 依次配對',17,
   look('午餐比早餐多多少鈉？',bars(within(0,1,0),'gap'),'先算 29 減 14。相差 15 個百分點，支持 noticeably more。',4),
   look('保持營養素的次序',bars(across([0,1],1),'list','respectively','分別、依照前述次序'),'先寫鈉，再寫飽和脂肪。29% 對應鈉，26% 對應飽和脂肪。'),
   look('午餐哪一項份額較低？',pies(all,1),'在午餐的三個比例中，添加糖的 19% 最低。用 but 帶出這一項。',[4,'but its share']),
   scene('讓名詞與數字一一對應',line(4,'respectively','but'),'沿句子依次配對兩項數字，再用 its 指回午餐。')],
  ['補充例外',[15,17],
   look('較早兩餐有甚麼例外？',bars(within(0,2,1,0,3)),'午餐仍佔鈉的 29%，在四餐中排第二。概括時要保留這個細節。',5),
   look('第二名仍是重要來源',phrase(0,1,'a substantial source','substantial','一個重要來源'),'用 substantial 突出接近三成的份額，保留晚餐的首位。',[5,'although lunch']),
   scene('用讓步句收束第一段',line(5,'generally','although'),'generally 留出例外，再用 although 指出午餐的鈉佔比仍高。')]
 ],[
  ['晚餐 · 兩項領先',[18,19],
   look('晚餐在哪兩項排第一？',pies([0,1],2),'先寫 43% 的鈉，再用 also 帶出 37% 的飽和脂肪。',6),
   look('把最大鈉佔比寫成特徵',phrase(0,2,'the most sodium-heavy meal','sodium-heavy','鈉攝入佔比最高的一餐'),'用最高級點明排名，再用 with its share reaching 引出 43%。'),
   scene('同一餐次連寫兩項',line(6,'sodium-heavy','also leads'),'前半句確定晚餐的排名，後半句用 it 避免重複 dinner。',[6,'and it also'])],
  ['晚餐 · 轉到添加糖',19,
   look('添加糖仍由晚餐領先嗎？',pies([2],2),'晚餐佔 23%，低於零食的 42%。保留晚餐作主語，轉到較小的份額。',7),
   scene('把轉折放在句中',line(7,'however'),'在 however 兩邊加逗號，指出 23% 低於晚餐在前兩圖的份額。')],
  ['零食 · 倒轉格局',20,
   look('零食的三個比例怎樣排列？',bars(across(all,3)),'先讀 14% 和 21%，再看 42%。零食在添加糖中排第一。',8),
   look('晚餐與零食的強項對調',pies(all,'max'),'把前兩張圖的首位跟第三張對照，找出 reverse pattern 的依據。'),
   scene('用一句話帶出反差',word('dinner   /   snacks','the reverse pattern','reverse','相反的分布格局'),'在 Snacks show the reverse pattern 後列出兩低一高的比例。')],
  ['零食 · 倍數核對',[20,21],
   look('零食比晚餐多多少？',bars(within(2,3,2),'gap'),'兩者相差 19 個百分點。換個問題，42% 距離 23% 的兩倍有多遠？',[8,'but dominate']),
   look('把晚餐的比例複製一次',bars(within(2,2,3),'double','almost double','接近兩倍'),'兩份 23% 合計 46%。42% 還差 4 個百分點，所以加 almost。',[8,'almost double']),
   scene('用倍數收結對比',line(8,'reverse pattern','almost double'),'讀到 the dinner figure，回指晚餐在添加糖圖中的 23%。')]
 ]],
 review:[
 ['引言 · 三種營養素','核對餐次、地點與比較單位。點選英文可回到圖解。'],
 ['概述 · 首位與其餘餐次','找出 whereas 和 while 各自連接的兩個餐次。'],
 ['正文一 · 早餐與午餐','找出兩個 16% 如何合寫，再核對午餐的例外。'],
 ['正文二 · 晚餐與零食','把 almost double 的比較基準讀出來。'],
 ['回想','說出晚餐領先的兩項，再解釋早餐為何要用 joint-smallest。']
 ]
});
