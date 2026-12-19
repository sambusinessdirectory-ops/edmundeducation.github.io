import {brief,scan} from './pie-guide.mjs?v=1';
// Chart indices follow T1-022. Each scene has one instruction and a stable final pose.
const pies=(ids,age=null,change=false)=>({type:'pies',ids,age,change});
const type=(before,after,accent)=>({type:'type',before,after,accent});
const line=(id,phrase)=>({type:'line',id,phrase});
const compare=(id,age,other,phrase)=>({type:'compare',id,age,other,phrase});
const phrase=(id,age,words,accent)=>({type:'phrase',id,age,words,accent});
const read=(start,end)=>({type:'read',start,end});
const scene=(title,graphic,note)=>({title,graphic,note});
const snapshot=(title,graphic,note)=>scene(title+'（靜態分析）',graphic,note);
const trend=(title,graphic,note)=>scene(title+'（動態分析）',graphic,note);
const four=[0,1,2,3], first=[0,2], future=[1,3], yemen=[0,1], italy=[2,3];

const survey=reveal=>({...pies(four),reveal});
const agesByYear=(ids,rule)=>scan(ids,['年齡','2000','2050'],'change',rule);
const agesByCountry=rule=>scan(first,['年齡','葉門','意大利'],'gap',rule);

export const chapters=[
 [0,'Introduction','引言'],[3,'Overview','概述'],[9,'Body 1','葉門'],[12,'Body 2','意大利'],[15,'Essay','範文']
];
export const steps=[
 ['讀題',[0,1],[
  scene('橫看年份，直看國家',survey('titles'),'沿同一行讀出兩個年份，再沿同一欄讀出兩個國名。2000 年有實際數據，2050 年是預測。'),
  scene('四幅圖怎樣劃分年齡？',survey('keys'),'逐色核對圖例。每個國家都按相同界線分成 0–14 歲、15–59 歲和 60 歲及以上三組。'),
  scene('每幅圖的 100% 代表誰？',survey('total'),'每個圓代表該國當年的總人口。比較各年齡組所佔的比例，無法由此推算人數。'),
  scene('如何交代比較範圍和時間？',brief(['比較對象','Population by age'],['國家','Yemen and Italy'],['實際數據與預測','2000 · Projections for 2050']),'用過去式描述 2000 年的數據。寫到 2050 年時，用 is projected to 標明預測。')
 ]],
 ['改寫題目',[0,2],[
  scene('把圖表類型寫準',type('The charts below','The pie charts','pie'),'四張圖都是圓餅圖。加上 pie，讀者一開始就知道圖表類型。'),
  scene('哪個動詞更具體？',type('give information on','compare','compare'),'題目要求比較兩國和兩個年份。用一個動詞就能交代這個任務。'),
  scene('用一個詞組概括三組年齡',type('the ages of the populations','age profiles','profiles'),'age profiles 指人口的年齡結構，涵蓋三個組別的比例。')
 ]],
 ['組合引言',[1,2],[
  scene('從過去寫到未來',type('2000  →  2050','show projections for 2050','projections'),'在 in 2000 之後接 and show projections for 2050，標明哪一年是預測。'),
  scene('把比較對象放回句子',line(0,'compare'),'圖表類型、動詞、比較對象、時間。引言到這裏就足夠。')
 ]],
 ['趨勢一 · 找出兩國差異',[3],[
  snapshot('固定年份，比較兩國',pies(four),'先用有實際數據的 2000 年作起點。對照同一年齡組，找出兩國佔比相差最大的一組。'),
  snapshot('哪一組最能顯示兩國的差異？',scan(first,['年齡','葉門','意大利']),'逐行用較大值減去較小值。三個差距之中，哪一個最大？'),
  snapshot('比較三個差距',agesByCountry('largest'),'兒童佔比相差 35.8 個百分點，差距最大。回看兩幅圖，確認哪一國的兒童佔比較高。'),
  snapshot('葉門的兒童佔多少？',pies([0],0),'把 50.1% 和 50% 比較。兒童佔比略高於一半，居三組之首。'),
  snapshot('再把意大利放在旁邊',pies(first,0),'意大利的兒童只佔 14.3%。留意兩塊綠色扇形的大小。'),
  snapshot('差距有多大？',compare(0,0,[2,0],'markedly'),'50.1% 減 14.3%，相差 35.8 個百分點。用 markedly 強調差距。')
 ]],
 ['趨勢一 · 驗證判斷',[3],[
  snapshot('兒童佔比較高的一方，長者佔比也較低嗎？',agesByCountry(),'要判斷哪一國人口較年輕，再比較年齡最高的一組，檢查兩端的證據是否一致。'),
  snapshot('從年齡的另一端驗證',pies(first,2),'看看金色部分。意大利的長者比例遠高於葉門。'),
  snapshot('兩項證據指向同一結論',compare(2,2,[0,2],'younger'),'葉門兒童佔比較高，長者佔比較低。兩項證據都指向較年輕的人口結構。'),
  snapshot('怎樣表達明顯差距？',type('Yemen  ·  2000','markedly younger population','markedly'),'把 markedly 放在比較級 younger 之前。')
 ]],
 ['趨勢一 · 延伸至預測',[4],[
  trend('怎樣核對預測中的兩國差距？',pies(future),'沿用 2000 年的準則，在預測圖中先比較兒童佔比，再核對長者佔比。'),
  trend('換到 2050 年，結論有變嗎？',pies(future,0),'把 2050 年的 37.0% 和 11.5% 對照。葉門仍然較高，兩國的排名不變。'),
  trend('再檢查長者比例',pies(future,2),'葉門的長者比例仍遠低於意大利，兩國的相對位置不變。'),
  trend('用 this 接回上一個判斷',line(1,'remain the case'),'this 指葉門人口較年輕。remain the case 表示預計這個情況會持續。')
 ]],
 ['趨勢二 · 找出共同變化',[5],[
  trend('固定國家，比較兩個年份',pies(four),'這次沿同一行向右讀。逐組用預測佔比減去原來的佔比，找出兩國都會下降的組別。'),
  trend('葉門哪些組別預計會下降？',agesByYear(yemen),'讀最後一欄，記下差值為負數的組別。再用相同方法檢查意大利。'),
  trend('意大利哪些組別也預計會下降？',agesByYear(italy,'fall'),'意大利的兒童和工作年齡人口佔比都會下降。對照葉門的唯一負數，兩國共同下降的是兒童佔比。'),
  trend('葉門的兒童比例下降',pies(yemen,0,true),'由 50.1% 降至 37.0%，減少 13.1 個百分點。'),
  trend('意大利也有相同趨勢嗎？',pies(italy,0,true),'同樣下降，但只減少 2.8 個百分點。'),
  trend('把兩國的共通點寫在一起',type('50.1% → 37.0%   /   14.3% → 11.5%','the share of children will decline','decline'),'跌幅不同，方向相同。概述只需要交代共同方向。')
 ]],
 ['趨勢二 · 找出最明顯的變化',[6],[
  trend('怎樣找出最突出的增幅？',agesByYear(yemen),'只比較正數。先記下葉門最大的增幅，再和意大利最大的增幅比較。'),
  trend('葉門哪一組增幅最大？',pies(yemen,1,true),'15–59 歲人口佔比上升 11 個百分點，成為最大組別。'),
  trend('葉門的長者佔比也會增加',pies(yemen,2,true),'長者佔比只增加 2.1 個百分點，仍低於 6%。'),
  trend('意大利的最大增幅比葉門大嗎？',agesByYear(italy,'rise'),'意大利長者佔比預計上升 18.2 個百分點，超過葉門最大的 11 個百分點，值得在概述點明。'),
  trend('意大利的長者比例呢？',pies(italy,2,true),'從 24.1% 升至 42.3%，增幅達 18.2 個百分點。這是兩國最突出的老化特徵。'),
  trend('用一個字引出重點',phrase(3,2,'especially','especially'),'用 especially 點出意大利 60 歲以上人口，避免把所有年長組別一概而論。')
 ]],
 ['兩句概述',[3,4,5,6],[
  trend('用 However 轉換視角',line(2,'However'),'葉門相對年輕，兩國卻同時老化。前後兩個角度可以並存。'),
  scene('概述的兩個大方向',read(1,3),'第一句比較兩國，第二句交代變化。點選英文句子可重看證據。')
 ]],
 ['正文分組',[7],[
  scene('按國家分成兩段',pies(four),'先讀上排的葉門，再讀下排的意大利。每一段都能交代起點和變化。'),
  trend('第一段聚焦葉門',pies(yemen),'找出兩個年份各自的最大組別。它們的位置會互換嗎？')
 ]],
 ['葉門 · 2000',[8],[
  snapshot('找出葉門在 2000 年的最大組別',pies([0]),'找出最大的一塊。它佔人口多少？'),
  snapshot('兒童是最大的組別',pies([0],0),'50.1% 距離一半有多遠？'),
  snapshot('比一半多一點', {type:'half'},'50% 就是一半。多出的 0.1 個百分點，正好解釋 just over。'),
  snapshot('如何判斷首位領先多少？',pies([0]),'先找出最接近 50.1% 的另一組，再用兩者的差距決定用 slightly 還是 markedly。'),
  snapshot('與第二大組別相差多少？',compare(0,0,[0,1],''),'兩組相差 3.8 個百分點。兒童比例稍高。'),
  snapshot('把差距寫成英文',type('50.1%  >  46.3%','slightly exceeding','slightly'),'exceeding 表示超過。加上 slightly，讀者就知道差距很小。'),
  snapshot('把兩個表達放進同一句',line(3,'just over half'),'先用 just over half 報告比例，再用 slightly exceeding 比較第二大組別。')
 ]],
 ['葉門 · 2050',[9],[
  trend('怎樣檢查排名有沒有改變？',pies(yemen),'在兩幅圖各找出首兩位。比較組名的次序，再看看哪一組仍然排最後。'),
  trend('到 2050 年，誰排第一？',{type:'rank'},'兒童佔比下降，工作年齡人口升至首位。'),
  trend('用 reverse 描述排名互換',line(4,'reverse'),'this pattern 指兒童比例高於工作年齡人口的情況。'),
  trend('最後補充最小組別',pies(yemen,2,true),'由 3.6% 增至 5.7%。比例有所上升，但仍然很小。'),
  trend('用 though 同時表達兩點',line(5,'though'),'先用 remain comparatively small 交代佔比仍小，再用 though 引出由 3.6% 升至 5.7% 的預測。')
 ]],
 ['意大利 · 2000',[10,11],[
  snapshot('怎樣承接葉門段末的長者比例？',pies(first),'上一段以長者作結。回到共同起點 2000 年，比較兩國長者佔比，帶出意大利的年齡結構。'),
  snapshot('換到意大利，如何開段？',pies(first,2),'回看 2000 年，意大利長者佔 24.1%，葉門只有 3.6%。'),
  snapshot('承接上一段的比較',line(6,'far older'),'far 加強比較級 older。這句先定下整段的方向。'),
  snapshot('意大利三個年齡組如何排列？',pies([2]),'把 2000 年的三個佔比由大至小排列。先寫首位，再比較餘下兩項。'),
  snapshot('先交代最大組別',pies([2],1),'15–59 歲佔 61.6%，超過總人口的五分之三。'),
  snapshot('再把其餘兩組放在一起',line(7,'only'),'長者佔 24.1%，兒童只佔 14.3%。only 突出兒童佔比低。')
 ]],
 ['意大利 · 2050',[12],[
  trend('意大利的預測應從哪一組寫起？',agesByYear(italy),'比較三個變化值離零有多遠。先寫變幅最大的一組，再看它會否趕上首位。'),
  trend('哪一組變化最顯著？',pies(italy,2,true),'長者佔比從約四分之一升至超過五分之二。'),
  trend('大幅上升可以怎樣寫？',phrase(3,2,'surge to 42.3%','surge'),'surge 表達顯著升幅，to 後面接預測的最終比例。'),
  trend('長者佔比會否趕上原來的首位？',pies(italy,1,true),'15–59 歲佔比由 61.6% 降至 46.2%。把 46.2% 與長者的 42.3% 比較。'),
  snapshot('兩組接近，誰仍然較多？',compare(3,1,[3,2],'close to'),'預計只相差 3.9 個百分點。工作年齡人口仍然較多。')
 ]],
 ['意大利 · 對比幅度',[12,13],[
  trend('兒童比例有甚麼變化？',pies(italy,0,true),'由 14.3% 降至 11.5%，跌幅較小。'),
  trend('怎樣表達小幅下降？',phrase(3,0,'shrink slightly','slightly'),'shrink 交代方向，slightly 交代幅度。'),
  trend('把上升與下降並列', {type:'contrast'},'用 whereas 把長者比例的大幅上升和兒童比例的小幅下降連起來。'),
  trend('完成意大利的預測',line(8,'whereas'),'先用 close to 比較 42.3% 和 46.2%，再用 whereas 引出兒童比例的跌幅。')
 ]],
 ['回看範文',[0,1,2,3,4,5,6,7,8,9,10,11,12,13],[
  scene('引言 · 圖表比較甚麼？',read(0,1),'找出比較對象、國家和時間。點選句子可返回圖解。'),
  scene('概述 · 兩個主要趨勢',read(1,3),'找出兩國之間的差異，以及它們的共同變化。'),
  scene('正文一 · 葉門',read(3,6),'先寫最大組別，再寫排名逆轉，最後補充長者比例。'),
  scene('正文二 · 意大利',read(6,9),'留意開段比較、長者增幅和 whereas 帶出的對比。'),
  scene('試試自己說出兩個趨勢',pies(four),'第一句比較兩國的人口年齡結構，第二句概括兩國的老化趨勢。'),
  scene('Band 9 完整範文',read(0,9),'點選英文句子，重看支持這句話的圖表證據。')
 ]]
];
export const scenes=steps.flatMap(([name,pages,frames],step)=>frames.map((item,part)=>({
 ...item,name,pages,step,part,count:frames.length,chapter:chapters.findLastIndex(([n])=>step>=n)
})));
export const startOf=step=>scenes.findIndex(item=>item.step===step);
