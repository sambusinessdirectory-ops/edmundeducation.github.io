import {survey,brief,ranked,scan} from './pie-guide.mjs?v=1';
import {course,scene,look,trend,pies,bars,within,across,word,phrase,line,read,sum,series} from './pie-course.mjs?v=3';
import {paragraphs,analysis} from './pie-6-text.mjs?v=1';
const all=[0,1,2],pay=[0,3];
export const specification={
 number:6,paragraphs,analysis,keys:['教師薪資','家具設備','書本等資源','其他員工','保險'],titles:['1981','1991','2001'],
 blocks:[
 [
  ['讀題',[8,9],
   scene('三幅圖涵蓋哪些年份？',survey(all,'titles'),'依次讀出三個年份。每兩次紀錄相隔十年，三幅圖涵蓋二十年。'),
   scene('每年如何劃分開支？',survey(all,'keys'),'由左至右核對圖例。每年都有相同的五類開支，同一顏色代表同一類。'),
   scene('每年的 100% 代表甚麼？',survey(all,'total'),'每個圓代表該校當年的總開支。各年的總金額未知，只能追蹤各項所佔的比例。'),
   scene('引言要交代哪些資料？',brief(['對象','One UK school'],['分類','Annual spending across five categories'],['年份','1981 · 1991 · 2001']),'先限定英國的一所學校，再交代年度開支的分類和三個觀察年份。')],
  ['改寫題目',[8,9],
   scene('保留學校的範圍',word('a particular UK school','a UK school','a','英國的一所學校'),'用單數 a UK school，將描述範圍限定在圖中的一所學校。',0),
   scene('把年度開支寫成預算分配',word('annual spending','allocated its annual budget','allocated','分配年度預算'),'三個年份都在過去，用 allocated 交代學校如何分配預算。'),
   scene('用一個片語概括圖例',word('salaries   ·   supplies   ·   insurance','across five categories','five categories','分配到五個類別'),'兩項薪資、兩項物資和一項保險，共五項。正文再逐一比較。')],
  ['組合引言',10,
   scene('把三個年份逐一列出',word('1981   /   1991   /   2001','in 1981, 1991 and 2001','in','在 1981、1991 及 2001 年'),'用一個 in 帶出三個觀察年份，避免暗示每年都有紀錄。'),
   scene('引言交代分配方式與時間',line(0,'allocated','across five categories'),'先寫學校和預算，再交代類別數目，最後列出年份。')]
 ],[
  ['概述一 · 排名是否改變',11,
   look('如何找出長期居首的開支？',pies(all),'先在每幅圖內找出最大的扇形，記下三個項目名稱，再核對是否同一項。'),
   trend('三次都排第一的是哪項？',ranked(all),'教師薪資三次都排首位。用 consistently 修飾 took the largest share。',1),
   scene('把排名和數值分開寫',word('1st   ·   1st   ·   1st','consistently','consistently','一直、在三個年份都如此'),'consistently 描述每次的排名。下一步再追蹤份額本身。')],
  ['概述一 · 轉折點',12,
   trend('排名維持第一，佔比也一直上升嗎？',pies(all,0,true),'沿三年的首位讀出百分比。把中間一年的數值分別跟兩端比較，檢查有沒有轉折。'),
   trend('教師薪資何時達到高峰？',series([0],'peaked in 1991','在 1991 年達到高峰'),'三個標記代表三次觀察。50% 高於兩端，peaked in 後接年份。',[1,'although this']),
   trend('高峰後回落多少？',bars(across([1,2],0),'change','declining slightly','小幅回落'),'由 50% 回落至 45%，跌幅為 5 個百分點，仍高於 1981 年的 40%。'),
   scene('把持續領先和回落放在一起',line(1,'consistently','peaked','declining slightly'),'although 前交代排名，後面按先後次序寫高峰和回落。')],
  ['概述二 · 末位與跌勢',[13,14],
   look('最小的扇形也屬於同一項嗎？',pies(all),'在各圖找出最小值。遇到兩個扇形大小接近時，核對圖例中的百分比。'),
   trend('三年都排末位的是哪項？',ranked(all,'min'),'保險依次佔 2%、3% 和 8%。每年跟同圖其他項目比較，都屬最小。',2),
   trend('哪項開支的佔比連跌兩次？',scan(all,['開支','1981','1991','2001']),'逐行比較頭十年和後十年。每次下降記一個向下的箭頭，找出連續兩個向下箭頭的一行。'),
   trend('為何這一項可以用一個動詞概括？',scan(all,['開支','1981','1991','2001'],'path','steadyFall'),'只有其他員工薪資的佔比連跌兩次。再比較兩段的跌幅，判斷能否用 steadily。'),
   trend('哪項薪資的佔比連跌兩次？',series([3],'fell steadily','持續下降'),'其他員工薪資由 28% 降至 22%，再降至 15%。兩次方向相同，幅度相差一點。',[2,'while spending']),
   scene('用 throughout 限定整段時間',word('1981   ·   1991   ·   2001','throughout','throughout','在整段期間內'),'把 throughout 放在 smallest item 後，概括三次都排末位。')],
  ['概述二 · 相反走勢',15,
   look('哪兩項適合放在一起比較？',scan(all,['開支','1981','1991','2001']),'先找 1981 年一欄重複出現的比例。從相同起點出發，較容易看出其後走勢的差別。'),
   look('哪兩項從相同位置起步？',bars(within(0,2,1),'gap'),'書本等資源與家具設備各佔 15%。先固定起點，再找兩者的轉折。'),
   trend('從同一起點出發，方向相同嗎？',scan(all,['開支','1981','1991','2001'],'path','sameStart'),'沿兩行讀箭頭。頭十年一升一跌，後十年兩者都轉向，適合放在同一句對照。'),
   trend('兩項物資的路徑如何分開？',series([2,1],'opposite directions','相反方向'),'資源先升後跌，家具設備先跌後升。沿同一顏色讀完三點，再換另一項。',[2,'and the two']),
   scene('把另外三個特徵連起來',line(2,'smallest item','fell steadily','opposite directions'),'依次寫保險的排名、其他員工的跌勢、兩項物資的相反方向。')],
  ['核對概述',[11,12,13,14,15],
   scene('兩句概述涵蓋五項開支',read(1),'第一句找首位和高峰，第二句找末位、持續下降和相反走勢。'),
   scene('怎樣把五項開支分成兩段？',pies(all),'按用途分組。找出兩項付給員工的薪資，餘下三項可放進另一段。'),
   trend('先分薪資，再寫其他開支',pies(all,pay),'第一段把兩項薪資合計，第二段各自追蹤餘下三項的走勢。')]
 ],[
  ['1981 · 薪資起點',[16,17],
   look('1981 年哪些份額可以合計？',pies([0]),'在同一個圓內找出兩類員工。兩項都屬於薪資，合計後可看出人事開支佔多少。'),
   look('先把兩項薪資佔比相加',sum(0,pay,'staff pay','員工薪資總額所佔的份額'),'40% 加 28% 等於 68%。這個合計支持薪資是當年主要開支的判斷。',3),
   look('再拆回兩項薪資',bars(within(0,0,3)),'先報教師 40%，再報其他員工 28%。記住這個次序，稍後會用到代詞。',[3,'with teachers']),
   scene('先概括，再用 with 補充',line(3,'dominant expense','with'),'用 with 接兩項薪資及各自份額，讀者可以自行驗算合計。')],
  ['1991 · 同年合計',17,
   trend('十年後，教師薪資佔多少？',pies([0,1],0,true),'從 1981 年向後十年。教師薪資由 40% 升至 50%，剛好佔一半。',4),
   trend('其他員工的方向相同嗎？',bars(across([0,1],3),'change'),'其他員工的薪資佔比由 28% 降至 22%。用 while 接上相反的方向。',[4,'while spending']),
   look('1991 年兩項合計多少？',sum(1,pay,'together','兩項合計'),'只取 1991 年的兩項。50% 加 22% 等於 72%，比十年前的合計高 4 個百分點。',[4,'so staff costs']),
   scene('同一句寫升、跌和總和',line(4,'half','while','together'),'先用 while 對照兩項變化，再用 so 引出合計。')],
  ['2001 · 指代與跌幅',18,
   trend('the former 指哪一項？',bars(across([1,2],0),'change','the former','前者，指教師薪資'),'回看上一句先提到的教師薪資。由 50% 降至 45%，用 eased to。',5),
   trend('the latter 又指哪一項？',bars(across([1,2],3),'change','the latter','後者，指其他員工薪資'),'其他員工由 22% 降至 15%，跌了 7 個百分點，比前者多跌 2 個百分點。',[5,'and the latter']),
   look('核對最後的薪資份額',sum(2,pay,'combined salary share','薪資合佔的比例'),'45% 加 15% 等於 60%。跟 1991 年的 72% 比較，少了 12 個百分點。',[5,'reducing the combined']),
   scene('把前後兩項接回總和',line(5,'former','latter','reducing'),'前兩個分句維持薪資次序，最後用 reducing 帶出合計的變化。')]
 ],[
  ['三項開支 · 分辨方向',19,
   trend('扣除兩項薪資後，怎樣安排其餘開支？',scan(all,['開支','1981','1991','2001'],'path'),'把有轉折的兩項配成一對，先寫中間一年達到高峰的一項。最後寫連升兩次的一項。'),
   trend('餘下三項可以共用一個方向嗎？',pies(all,[1,2,4]),'把薪資淡出。書本等資源、家具設備和保險各有自己的變化。',6),
   scene('用一個副詞預告差異',line(6,'unevenly'),'用 unevenly 作段落開頭，下文要分別證明三種路徑。')],
  ['資源 · 先升後跌',20,
   trend('資源份額在哪一年轉向？',series([2]),'由 15% 升至 20%，到 2001 年只剩 9%。先確定中間的高點。',7),
   trend('高點之後跌了多少？',bars(across([1,2],2),'change','before falling to','其後下降至'),'20 減 9 等於 11。falling to 後接終點 9%，跌幅才是 11 個百分點。',[7,'before falling']),
   scene('用 before 連起兩段走勢',line(7,'increased','before falling'),'第一段列起點和高點，再用 before 加動詞的 -ing 形式交代回落。')],
  ['家具設備 · 先跌後升',21,
   trend('家具設備的低點在哪裏？',series([1],'the opposite path','相反的走勢'),'從 15% 降至 5%，再回升至 23%。用 In contrast 接回上一項資源。',8),
   trend('由低點回升多少？',bars(across([1,2],1),'change','climbed to 23%','攀升至 23%'),'1991 年至 2001 年增加 18 個百分點。用 climbed to 指出終值。',[8,'then climbed']),
   look('23% 在 2001 年排第幾？',bars(within(2,0,1,3,2,4)),'只有教師薪資的 45% 較高。用 second-largest 補上最後一年的排名。',[8,'becoming the second']),
   scene('把轉折和排名合寫',line(8,'opposite path','second-largest item'),'冒號後依次交代下跌和回升，再用 becoming 引出新排名。')],
  ['保險 · 最小但上升',22,
   trend('最小項的份額怎樣變？',series([4],'rose steadily','持續上升'),'2%、3%、8% 依次上升。兩次升幅不同，steady 在這裏描述方向。',9),
   trend('逐年驗證末位',pies(all,4,true),'2001 年保險佔 8%，仍低於書本等資源的 9%。三次觀察都排末位。',[9,'although always']),
   scene('把排名放進讓步片語',line(9,'although','rose steadily'),'先讀 Insurance rose steadily，再把仍居末位的資訊放在兩個逗號之間。')]
 ]],
 review:[
 ['引言 · 學校年度預算','找出一所學校、五個類別和三個年份。'],
 ['概述 · 排名和轉折','辨認哪項一直最大、哪項一直最小，再說出一對相反走勢。'],
 ['正文一 · 兩項薪資','按年核對 68%、72% 和 60%，再指出前者和後者各指誰。'],
 ['正文二 · 其餘三項','分別找出高點、低點和持續上升的項目。'],
 ['回想','先說教師薪資的排名和高峰，再概括另兩項物資的相反走勢。']
 ]
};
export const lesson=course(specification);
