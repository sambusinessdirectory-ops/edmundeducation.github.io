import {survey,brief,ranked,scan} from './pie-guide.mjs?v=1';
import {course,scene,look,trend,pies,bars,within,across,word,phrase,line,read,complement} from './pie-course.mjs?v=3';
import {paragraphs,analysis} from './pie-3-text.mjs?v=1';
const both=[0,1];
const change=(c,...labels)=>bars(across(both,c),'change',...labels);
export const specification={
 number:3,paragraphs,analysis,keys:['僅英語','僅法語','僅德語','僅西班牙語','另一種','另兩種'],titles:['2000','2010'],
 blocks:[
 [
  ['讀題',[8,9],
   scene('兩幅圖比較哪兩年？',survey(both,'titles'),'讀出圖名。兩年調查的對象都是英格蘭同一所大學的英國學生。'),
   scene('六組學生按甚麼分類？',survey(both,'keys'),'「僅英語」指只會英語。「僅法語」等組別指除英語外只會該種語言。其餘兩組按額外語言的數目劃分。'),
   scene('每年的 100% 包括哪些學生？',survey(both,'total'),'每個圓代表該年受訪的全體英國學生。比較兩年的比例，無法推算實際人數。'),
   scene('引言要限定哪一群人？',brief(['對象','British students at a university in England'],['分類','Languages besides English'],['年份','2000 and 2010']),'先交代學生身分和院校，再寫分類準則和年份。避免把結果推廣至全英國。')],
  ['改寫題目',[8,9],
   scene('保留地點和學生身分',word('one university in England','British students at a university in England','British students','英格蘭一所大學的英國學生'),'先寫學生身分，再以 at 限定院校。結論只適用於這群學生。',0),
   scene('涵蓋一種或多種語言',word('other languages in addition to English','additional language or languages','additional','額外的一種或多種語言'),'保留單數和複數，涵蓋會一種和會兩種其他語言的學生。'),
   scene('說明英語是共同基礎',word('in addition to English','besides English','besides','除英語以外'),'在 could speak 後加 besides English，讓讀者確定分類基準。')],
  ['組合引言',10,
   trend('交代兩個觀察年份',pies(both),'用 in 2000 and 2010 列出兩個年份。描述學生當年的能力用 could speak。'),
   scene('由比較對象寫到時間',line(0,'according to','besides English'),'用 according to 接分類準則，句末保留兩個年份。')]
 ],[
  ['概述一 · 反向推算',11,
   trend('怎樣找出會其他語言的學生比例？',pies(both),'逐項讀圖例。找出唯一沒有額外語言的一組，每年從 100% 扣去這一組。'),
   trend('先看只會英語的學生',pies(both,0,true),'只會英語的比例由 20% 降至 10%。怎樣求出會其他語言的比例？',[1,'the share reporting']),
   look('2000 年會其他語言的學生佔多少？',complement(0),'從全體的 100% 扣去只會英語的 20%，餘下五組合佔 80%。'),
   look('2010 年用同一算法',complement(1),'把扣除的數字換成 10%。餘下的 90% 都會至少一種其他語言。'),
   trend('把兩次計算連起來',word('80%   →   90%','at least one language','at least','至少一種語言'),'由 80% 升至 90%，用 became more likely 概括這項變化。',1)],
  ['概述一 · 追蹤升幅',12,
   trend('哪些組別的比例上升？',scan(both,['語言組別','2000','2010']),'逐行用 2010 年的比例減去 2000 年的比例，找出差值大於零的組別。'),
   trend('三組升幅有何共通點？',scan(both,['語言組別','2000','2010'],'change','rise'),'三組都上升 5 個百分點。由佔比最大的一組開始，核對三組的起點和終點。'),
   trend('西班牙語組上升多少？',change(3),'用 35 減 30，得出 5 個百分點。再核對另外兩個上升組別。'),
   trend('另一種語言組也上升嗎？',change(4),'由 15% 升至 20%，升幅同樣是 5 個百分點。'),
   trend('會另兩種語言的組別呢？',change(5,'all increased','全部上升'),'由 10% 升至 15%。三組方向一致，可以共用一個動詞。',[1,'while Spanish']),
   scene('把推算結果連回證據',line(1,'at least one','fell markedly','all increased'),'先寫整體判斷，再用冒號引出一組下降和三組上升的證據。')],
  ['概述二 · 同年排名',[13,14],
   look('升幅相同，佔比也相同嗎？',pies(both),'在每幅圖內比較六個扇形，先找各年最大的一組，再核對組名是否相同。'),
   look('2000 年哪一組領先？',ranked([0]),'西班牙語組佔 30%。先記下組名，下一張圖也找出最大扇形。'),
   look('2010 年的首位是誰？',ranked([1]),'西班牙語組佔 35%，仍高於其餘五組。'),
   trend('佔比變了，排名有變嗎？',pies(both,3,true),'只比較排名。西班牙語組兩年都居首，用 remained 表達持續。',2)],
  ['概述二 · 保持首位',[13,14],
   scene('把最大扇形換成英文',word('largest segment','the dominant category','dominant','佔比最大的類別'),'用 dominant 修飾 category，在句末加 in both years。'),
   scene('一句交代兩年的首位',line(2,'remained','dominant category'),'remained 指排名維持第一。數值由 30% 變成 35%。')],
  ['核對概述',[11,12,13,14],
   scene('整體能力與首位類別',read(1),'第一句看會其他語言的學生比例，第二句看哪個語言組一直領先。'),
   trend('按年份安排兩段正文',pies(both),'先用 2000 年建立比較起點，再用 2010 年的資料交代升跌和不變。')]
 ],[
  ['2000 · 首兩位',[15,16],
   look('如何安排六組數字的次序？',pies([0]),'先以較早的年份作比較起點。把六組由大至小排列，留意有沒有並列的名次。'),
   look('從最大的 30% 開始',bars(within(0,3,0,1,4,2,5)),'由高至低找出第一位和第二位，再把相等的數值配對。',3),
   look('最大扇形如何表達？',phrase(0,3,'the largest segment','largest','最大的扇形部分'),'主語用 Spanish only，接 accounted for 引出所佔部分。'),
   scene('把年份放在句首',line(3,'accounted for','largest segment'),'先限定 2000 年，再補上 30% of students，讓分母清楚。')],
  ['2000 · 分數表達',16,
   look('第二位佔全體多少？',pies([0],0),'只會英語的學生佔 20%。用 100 除以 20，看看全體可分成多少等份。',4),
   scene('把 20% 寫成分數',word('20%   =   1 / 5','one fifth','fifth','五分之一'),'用 one fifth of the total 回指全體學生。',[4,'who made up']),
   scene('用代詞接回第一位',line(4,'This was followed by','one fifth'),'This 承接第一位，用 followed by 帶出排名第二的群體。')],
  ['2000 · 配對相同數字',[16,17],
   look('餘下四組可以怎樣合併？',bars(within(0,1,4,2,5)),'比較四條橫棒的末端。把長度相同的兩組放在一起，便能共用一個數字。'),
   look('哪兩組同佔 15%？',bars(within(0,1,4),'gap','equal at 15% each','各佔 15%'),'把法語組和另一種語言組並列成主語。each 指每一組。',5),
   look('哪兩組並列末位？',bars(within(0,2,5),'gap','both standing at 10%','兩組均佔 10%'),'德語組與另兩種語言組數值相同，用 both 合寫兩組。',[5,'whereas German']),
   scene('用 whereas 連接兩對數字',line(5,'15% each','both standing at 10%'),'前半句寫兩組各佔 15%，後半句寫另兩組各佔 10%。')]
 ],[
  ['2010 · 領先幅度',19,
   trend('怎樣判斷領先優勢有沒有擴大？',scan(both,['語言組別','2000','2010']),'每年各找首兩位，用第一位減去第二位。第二位的組別可能會變。'),
   look('2000 年領先第二位多少？',bars(within(0,3,0),'gap'),'比較首兩位。西班牙語組比只會英語組高 10 個百分點。'),
   look('2010 年再找第二位',bars(within(1,3,4),'gap'),'第二位換成另一種語言組。35% 比 20% 高 15 個百分點。'),
   trend('領先幅度如何變化？',word('10 pp   →   15 pp','strengthened its lead','strengthened','擴大了領先優勢'),'兩年首兩位的差距由 10 增至 15 個百分點。用 lead 指領先幅度。',6),
   scene('把排名與末值寫在一起',line(6,'strengthened its lead','rising to'),'用 By 2010 定位，rising to 35% 補充西班牙語組本身的佔比。')],
  ['2010 · 起點和升幅',[18,19],
   trend('還有哪些組別同樣上升？',scan(both,['語言組別','2000','2010'],'change','rise'),'剔除已寫的首位，餘下兩組各升五個百分點。試用兩種寫法交代相同升幅。'),
   trend('列出另一種語言組的兩端',pies(both,4,true),'用 from 15% to 20% 同時寫出起點和終點。',7),
   trend('用 by 表達另兩種語言組的升幅',change(5,'five percentage points','五個百分點'),'15 減 10 等於 5。by 接升幅，to 接最後的 15%。',[7,'while the figure']),
   scene('同樣升幅，兩種寫法',line(7,'from 15% to 20%','five percentage points'),'對照 from 和 by 後面的數字，辨認起點與變化量。')],
  ['2010 · 核對終值',20,
   trend('哪些組別在同一水平結束？',scan(both,['語言組別','2000','2010']),'先找 2010 年重複出現的數字，再向左讀各組的起點。'),
   trend('同樣是 10%，起點有何不同？',scan(both,['語言組別','2000','2010'],'change','lastTie'),'先把兩組下跌的放在一起。用終值除以起點，找出比例剛好減半的一組。'),
   trend('哪一組比例減半？',bars(across(both,0),'half','halved to 10%','減半至 10%'),'只會英語組由 20% 降至 10%。終值剛好是原值的一半。',8),
   trend('法語組也減半嗎？',change(1),'法語組由 15% 降至 10%。終點相同，跌幅只有 5 個百分點。',[8,'and French']),
   scene('用同一終點避免重複',line(8,'halved to 10%','the same level'),'the same level 回指 10%。讀者能從前半句找到終值。')],
  ['2010 · 核對餘下組別',[20,21],
   trend('怎樣檢查有沒有遺漏？',scan(both,['語言組別','2000','2010'],'change','flat'),'三組上升，兩組下降。找出差值為零的一行，補上第六組。'),
   trend('哪組兩年都佔 10%？',change(2,'remained unchanged','保持不變'),'沿德語組比較兩年。兩條線在同一位置停下，差距為零。',9),
   scene('用短句補齊最後一組',line(9,'unchanged'),'句末用 at 10% 指出維持的水平。'),
   look('同一終值有幾種來歷？',bars(within(1,0,1,2)),'三組都以 10% 結束。回想哪組減半、哪組跌了五個百分點、哪組不變。')]
 ]],
 review:[
 ['引言 · 學生與語言','找出英國學生所屬的院校和額外語言的限定。'],
 ['概述 · 能力與排名','說明 80% 和 90% 怎樣得出，再核對兩年的首位。'],
 ['正文一 · 2000 年','依次找出前兩位、兩組 15% 和兩組 10%。'],
 ['正文二 · 2010 年','辨認三組上升、兩組下降和一組不變。'],
 ['回想','說出會其他語言的學生比例如何變化，再指出兩年都領先的組別。']
 ]
};
export const lesson=course(specification);
