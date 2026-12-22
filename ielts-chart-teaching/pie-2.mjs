import {survey,brief,ranked} from './pie-guide.mjs?v=1';
import {course,scene,look,pies,bars,within,across,word,phrase,line,read} from './pie-course.mjs?v=3';
import {paragraphs,analysis} from './pie-2-text.mjs?v=1';
const all=[0,1,2,3,4,5],industry=[2,0],farm=[4,3,5,1];
export const specification={
 number:2,paragraphs,analysis,keys:['農業','家庭','工業'],
 titles:['North America','South America','Europe','Africa','Central Asia','South East Asia'],
 blocks:[
 [
  ['讀題',[8,9],
   scene('六幅圖分別代表哪個地區？',survey(all,'titles'),'讀出六個圖名。每幅圖代表一個地區，合起來就是題目中的 six areas。'),
   scene('各地的水用在哪三方面？',survey(all,'keys'),'對照六幅圖的圖例。相同顏色代表同一用途，分別是農業、家庭和工業。'),
   scene('每個圓的 100% 代表甚麼？',survey(all,'total'),'每個圓代表當地的總用水量。各地總量未知，只能比較用途所佔的比例。'),
   scene('引言要交代哪三項資料？',brief(['比較指標','Water use (%)'],['用途','Agriculture · Industry · Households'],['範圍','Six regions of the world']),'從題目找出用水比例，從圖例找出三種用途，再數一數有多少個地區。')],
  ['改寫題目',[8,9],
   scene('交代六個圓餅圖的任務',word('The charts below show','The six pie charts compare','compare','六個圓餅圖比較'),'把數目和圖表類型放在主語內，用 compare 引出分配方式。',0),
   scene('把用途寫成分配方式',word('the percentage of water used','how water is allocated','allocated','水資源如何分配'),'在 allocated 後加 to，再列出農業、工業和家庭用途。'),
   scene('把地理範圍放在句末',word('six areas of the world','in six regions of the world','regions','在世界六個地區'),'用 regions 概括六地，留待正文才列出各地名稱。')],
  ['組合引言',10,
   scene('題目沒有列出年份，怎樣選時態？',pies(all),'核對題目和六個圖名。這裏描述各地用水分布，用一般現在式 is allocated。'),
   scene('用一句說明水的去向',line(0,'how water is allocated','six regions'),'依次核對比較動作、三個用途和六個地區。')]
 ],[
  ['概述一 · 按首位分組',[11,13],
   look('怎樣把六個地區分組？',pies(all),'逐圖找出最大的扇形，核對用途。把首位相同的地區放在一起。'),
   look('哪種用途最常排第一？',ranked(all),'按用途數一數各自排第一的次數。農業有四次，工業有兩次。'),
   look('哪四地可以合寫？',ranked(all,'max',0),'南美、非洲、中亞和東南亞都以農業為主。這組涵蓋六地中的四地，適合先寫。',1),
   scene('用動詞概括四個首位',word('four of the six regions','agriculture dominates','dominates','農業佔主導地位'),'主語用 agriculture，接單數動詞 dominates，再交代四地佔六地中的多少。')],
  ['概述一 · 選出突出地區',12,
   look('農業組內哪裏出現明顯分界？',pies(farm,0),'把四個農業佔比由大至小排列，比較相鄰兩項的差距。差距最大的位置可用作分界。'),
   look('哪三地超過八成？',bars(across(farm,0)),'88%、84%、81% 都超過八成。81% 與 71% 相差 10 個百分點，前三地可合寫。',[1,'particularly Central Asia']),
   scene('列舉最突出的三地',word('88%   ·   84%   ·   81%','particularly','particularly','尤其是'),'把 particularly 放在三個地名之前，概述先保留共同特徵。'),
   scene('從六地收窄至三地',line(1,'four of the six regions','particularly'),'先點出四地的共通點，再由 particularly 引出其中三地。')],
  ['概述二 · 核對餘下兩地',[13,14],
   look('餘下兩地由甚麼用途領先？',ranked(all,'max',2),'找出農業組以外的兩地。歐洲和北美都以工業用水佔比最高，可以合寫。',2),
   look('首位一定佔過半嗎？',pies(industry),'把兩地的最大扇形各自跟半圓比較。找出排第一卻少於 50% 的地區。'),
   look('北美的首位超過一半嗎？',bars(within(0,2,0,1)),'48% 高於 39% 和 13%。用 largest share 表示第一位，過半才用 majority。'),
   scene('從農業切換到工業',word('agriculture   /   industry','By contrast','contrast','相比之下'),'先寫 By contrast，再把 industrial use 放在主語位置。')],
  ['概述二 · 找出例外',15,
   look('哪一種用途從未排第一？',ranked(all),'對照三種用途和六個首位。找出沒有出現的用途，再檢查它是否每次都排最後。'),
   look('家庭用水在六地都排末位嗎？',pies(all,1),'逐圖把家庭佔比跟另外兩項比較。南美、非洲和中亞的家庭用水都排第二，當中以南美的 19% 最高。',[2,'while household use']),
   look('第二位也可以寫進概述',bars(within(1,0,1,2)),'南美的家庭用水排第二。六地都成立的說法是家庭用水從未居首。'),
   scene('用 never 限定排名',line(2,'By contrast','never represents'),'把 never 接在主語之後，限定家庭用水在六地的排名。')],
  ['核對概述',[11,12,13,14,15],
   scene('兩句如何涵蓋三種用途？',read(1),'第一句寫農業組，第二句對照工業組，再補充家庭用水的共同位置。'),
   look('按主導用途安排正文',pies(all,'max'),'先寫兩個以工業為主的地區，再寫四個以農業為主的地區。')]
 ],[
  ['工業組 · 排名',[16,17],
   look('如何找出工業組的兩個地區？',pies(all),'在每幅圖內比較三個用途，找出工業佔比高於另外兩項的地區。'),
   look('先比較同一用途',pies(industry,2),'按工業佔比由高至低排列。先寫歐洲的 53%，再寫北美的 48%，下文沿用這個次序。',3),
   look('歐洲高出多少？',bars(across(industry,2),'gap','slightly above','略高於'),'兩地相差 5 個百分點。先報較高的 53%，再用 slightly above 引出 48%。',[3,'slightly above']),
   scene('由組別寫到差距',line(3,'highest industrial proportion','slightly above'),'開頭限定工業組，再點明歐洲的排名和比較對象。')],
  ['工業組 · 農業用途',18,
   look('排除首位後，比較哪兩項？',pies(industry),'逐圖比較餘下兩項。較大的一項排第二，較小的一項排末位。'),
   look('兩地的第二位相同嗎？',pies(industry,0),'歐洲的農業用水佔 32%，北美佔 39%。兩者都低於當地工業用水。',4),
   look('首位與第二位相差多少？',bars(within(2,2,0),'gap'),'歐洲的工業與農業相差 21 個百分點。'),
   look('換到北美再驗證一次',bars(within(0,2,0),'gap','lower in both places','兩地的比例都較低'),'北美也有 9 個百分點的差距。用 both places 概括兩地。')],
  ['工業組 · 家庭用途',18,
   look('哪項用水在兩地都最少？',pies(industry,1),'歐洲和北美的家庭用水分別佔 15% 和 13%。用 modest 概括。',[4,'whereas domestic']),
   look('把兩個比例對回地區',bars(across(industry,1),'list','respectively','分別、依照前述次序'),'依次指向歐洲和北美，再讀 15% 和 13%，兩組順序須一致。'),
   scene('合寫餘下兩種用途',line(4,'both places','respectively'),'用 whereas 轉到家庭用水，再用 respectively 依序配對。')]
 ],[
  ['農業組 · 共同特徵',19,
   look('哪四地仍未寫進正文？',pies(all),'剔除工業用水居首的兩地。核對餘下四地的最大扇形，找出共同用途。'),
   look('把四個農業首位放在一起',pies(farm,0),'四地的農業用水佔比都明顯高於其他用途。用 remaining 承接上一段的兩地。',5),
   scene('讓段首句交代分組理由',line(5,'agriculture-centred'),'用 agriculture-centred 概括四地，下一句才比較個別數字。')],
  ['農業組 · 由高至低',20,
   look('四個農業佔比怎樣排序？',bars(across(farm,0)),'沿橫條從長到短讀出地名。先用最高值作基準，再比較接近它的兩地。'),
   look('哪一地的農業用水佔比最高？',pies([4],0),'中亞的農業用水佔 88%，在六地中最高。用最高級開句。',6),
   look('非洲與中亞有多接近？',bars(across([4,3],0),'gap'),'兩地相差 4 個百分點。再向下看東南亞是否也接近。'),
   look('把前三位連起來',bars(across([4,3,5],0),'list','followed closely by','緊隨其後的是'),'以中亞為起點，依次接上非洲 84% 和東南亞 81%。',[6,'followed closely']),
   scene('用一個主句串起三地',line(6,'most pronounced','followed closely by'),'先交代中亞的 88%，再用過去分詞片語補上緊隨的兩地。')],
  ['農業組 · 找出例外',21,
   look('哪一地低於剛才的八成分界？',pies(farm,0),'找出跟前三地差距最大的地區，再核對農業在當地的排名。'),
   look('南美與其餘三地有何共通點？',pies([1],0),'71% 仍超過七成。用 also 把南美連回農業組。',7),
   look('哪個較小的用途令這一地突出？',pies(farm),'比較餘下兩種用途。找出在一地接近兩成、在其餘三地均不足一成的用途。'),
   look('南美的家庭用水有多突出？',bars(across([1,3,4,5],1)),'固定家庭用途。南美佔 19%，其餘三地的比例都低於一成。',[7,'although its domestic']),
   look('與最接近的非洲相比',bars(across([1,3],1),'gap','noticeably higher','明顯較高'),'南美比非洲高 10 個百分點。其餘兩地各佔 7%，差距更大。'),
   scene('先寫共通點，再交代例外',line(7,'large majority','although'),'用 although 引出家庭用水，句末限定比較範圍為其他農業主導地區。')],
  ['工業用水 · 範圍',22,
   look('把四個較小的數值排好',bars(across([4,3,1,5],2)),'從最低到最高讀 5%、7%、10% 和 12%。只選兩端就能交代範圍。',8),
   look('選出上下限及對應地區',bars(across([4,5],2),'list','ranging from','範圍由……起'),'from 接中亞 5%，to 接東南亞 12%。這兩端代表不同地區。',[8,'ranging from']),
   scene('用範圍收結四地比較',line(8,'minimal','ranging from'),'先用 minimal 概括工業用水，再以兩個端點支持判斷。')]
 ]],
 review:[
 ['引言 · 水的分配','找出六個地區、三種用途和比例的寫法。'],
 ['概述 · 四地與兩地','哪兩組以不同用途為主？哪一個用途在六地都沒有排第一？'],
 ['正文一 · 工業組','核對歐洲和北美的出現次序，再配對兩個家庭用水比例。'],
 ['正文二 · 農業組','找出南美的例外，以及工業用水的上下限。'],
 ['回想','先按主導用途把六地分組，再說出家庭用水的共同特徵。']
 ]
};
export const lesson=course(specification);
