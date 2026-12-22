// T1-011 · Writing Practice / model-essay-3-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph illustrates month-on-month percentage changes in the prices of copper, nickel and zinc in 2014.", "這張折線圖說明了 2014 年銅、鎳和鋅價格相對上個月的百分比變化。"]
 ],
 [
  ["Overall, nickel was the most volatile metal, starting with the strongest rise but later recording the steepest fall.", "整體而言，鎳是波動最大的金屬，年初錄得最強升幅，但之後又出現最大跌幅。"],
  ["Copper changed more modestly, whereas zinc ended the year with the highest monthly change.", "銅的變化較為溫和；相反，鋅在年底錄得最高的月度變化。"],
  ["All three metals weakened around mid-year before recovering in November and December.", "三種金屬都在年中附近走弱，然後在 11 月和 12 月回升。"]
 ],
 [
  ["At the beginning of the year, nickel rose by about 6%, compared with 2% for copper and 1% for zinc.", "年初，鎳上升約 6% ，相比之下，銅和鋅分別上升約 2% 和 1% 。"],
  ["In February, nickel remained high at roughly 4%, while zinc peaked at 3%.", "2 月，鎳仍維持在約 4% 的高位，而鋅則達到 3% 的高峰。"],
  ["After this, the figures for all three metals fell steadily: by May, nickel and zinc had dropped to around 0.5% and 1% respectively, while copper had slipped to about -0.5%.", "此後，三種金屬的數字都穩步下降：到 5 月，鎳和鋅分別跌至約 0.5% 和 1% ，而銅則下滑至約 -0.5% 。"]
 ],
 [
  ["June was the clear low point.", "6 月是明顯的低點。"],
  ["Nickel plunged to approximately -3%, far below zinc at -1% and copper at about -0.5%.", "鎳急跌至約 -3% ，遠低於鋅的 -1% 和銅的約 -0.5% 。"],
  ["From July to September, copper recovered to around 1%, whereas nickel stayed at -1% and zinc hovered near -0.5%.", "從 7 月到 9 月，銅回升至約 1% ；相反，鎳維持在 -1% ，而鋅則徘徊在約 -0.5% 。"],
  ["In October, nickel slipped again to -2%, but by December all three were positive, with zinc at 2%, copper at around 1.5% and nickel at 1%.", "10 月，鎳再次下滑至 -2% ；但到 12 月，三種金屬都回到正值，其中鋅為 2% ，銅約為 1.5% ，鎳為 1% 。"]
 ]
];
export const labels = ["銅", "鎳", "鋅"];
export const units = ["每月變幅 %"];
export const scope = ["銅、鎳、鋅", "價格相對上月的變幅", "百分比", "2014 年每個月"];
export const goals = ["分清價格、月變幅和波動範圍", "追蹤年初至五月的變化", "從年中低位核對下半年走勢"];
export const refs = ["8–11", "12–17", "18–20", "21–24"];
export const transfer = "某金屬上月變幅為 −3%，本月為 −1%。價格回升了嗎？";
export const answer = "本月價格仍較上月低 1%。回升 2 個百分點的是每月變幅。";
export const intro = [
 ["每條線代表哪種金屬？", "沿圖例找銅、鎳和鋅。三條線共用同一條零線。"],
 ["每個點跟哪個月比較？", "依次讀一月至十二月。每個百分比都以上一個月的價格為基準。"],
 ["零線上下各有甚麼含義？", "零線上方代表加價，下方代表跌價。負值向零靠近，代表跌幅收窄。"]
];
export const phrases = [
 ["average monthly change", "month-on-month percentage changes", "按月百分比變化", "用 month-on-month 指出比較相鄰兩個月。"],
 ["the prices of three metals", "the prices of copper, nickel and zinc", "銅、鎳和鋅的價格", "從圖例逐一列出金屬名稱。"],
 ["during 2014", "in 2014", "在 2014 年", "用 in 加年份，時間單位已由 month-on-month 說明。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "波動範圍", "哪一條線的高低差最大？", "為每種金屬找出最高和最低月變幅，逐一計算兩者的距離。",
  "v*:0-b", "t1:0-b", "鎳由一月約 +6% 跌到六月約 −3%，兩端分處零線兩側。", "v1:0-b v2:0-b v0:0-b", "鎳的範圍約 9 個百分點，明顯大於鋅的 4 點及銅的 2.5 點。",
  "the most volatile", "用最高級概括波幅，再交代最高和最低月變幅出現的次序。", "starting with"
 ],
 [
  "波幅與終點", "波幅最小的一條線在年底也最高嗎？", "先比較各線的高低差，然後固定十二月，另排一次名次。",
  "v*:0-b r*:b", "t02:09ab", "銅的波幅較小，鋅在最後一個月升到約 +2%。", "r*:b", "十二月依次是鋅、銅、鎳。最後一期排名與全年波幅回答兩個問題。",
  "whereas", "用 more modestly 寫波幅較小，再以 whereas 切換至年末排名。", "whereas zinc"
 ],
 [
  "共同轉折", "何時三條線都在零線下？", "逐月檢查三個符號，先找全負的月份，再查年底能否全部轉正。",
  "r*:0-b", "t*:459ab", "六月全為負數。十一、十二月三個變幅都為正數。", "r*:5ab", "從六月到十二月，三者均回到零線以上，中途各有起伏。",
  "before recovering", "用 around mid-year 定位低位，以 before 表達先後。", "before recovering"
 ],
 [
  "年初排序", "年初的升幅相差多少？", "固定一月，把三個月變幅由高至低排好，再比較相鄰兩項。",
  "r*:0", "t*:0", "一月鎳升約 6%，銅約 2%，鋅約 1%。", "g10:0 g02:0", "頭兩項相差約 4 個百分點，後兩項相差約 1 點。",
  "compared with", "用 rose by 寫月升幅，再用 compared with 並列另外兩種金屬。", "compared with 2%"
 ],
 [
  "次月高點", "二月居首與全年見頂的是同一種嗎？", "先排二月的名次，再檢查各線的最高點月份。",
  "r*:1 v*:0-b", "t12:012", "鎳二月仍居首，鋅則在這個月到達自己的全年最高位。", "r*:1 v2:0-b", "鎳約 +4%，鋅約 +3%。鋅的峰值仍低於當月第一位。",
  "peaked at", "用 remained high 保留高位的意思，用 peaked at 指出該線的最高值。", "while zinc"
 ],
 [
  "春季走勢", "二月至五月各線向哪邊走？", "逐段比較相鄰月份，遇到相同讀數也要保留，再查五月正負。",
  "s0:1-4 s1:1-4 s2:1-4", "t*:1-4", "三條線整體回落，部分月份持平。五月只有銅低於零線。", "r*:4", "五月鎳約 +0.5%，鋅約 +1%，銅約 −0.5%。",
  "respectively", "按鎳、鋅的次序配對數字。若要保留中途持平的細節，可寫 generally declined。", "while copper"
 ],
 [
  "共同低位", "哪個月份最適合另起一段？", "找出每條線的低位，再核對哪一個月份三項同時低於零。",
  "v*:0-b", "t*:456", "六月鎳和鋅跌至低位，銅也在低位附近。", "r*:5", "三項全負，六月可作為下半段的起點。",
  "the clear low point", "先用一句短句指出共同低位，下一句再補上三個數字。"
 ],
 [
  "跌幅比較", "共同低位中哪項跌得最深？", "固定全負的月份，從零線向下比距離，再量度最低一項與其餘兩項的差距。",
  "r*:5", "t*:5", "鎳低至約 −3%，鋅與銅仍在 −1% 至零之間。", "g21:5 g01:5", "鎳的月變幅分別低約 2 和 2.5 個百分點。",
  "far below", "用 to 引出月變幅的負值，再用 far below 拉開差距。", "far below"
 ],
 [
  "暑期平台", "低位後哪些變幅已經轉正？", "由六月推到九月，逐月找零線上方的點，再核對持平的區段。",
  "r*:5-8", "t*:5-8", "七至九月，銅維持約 +1%，鎳和鋅的變幅一直為負。", "s1:5678", "鎳從 −3% 回到 −1%，表示價格仍跌，跌幅收窄。",
  "hovered near", "用 recovered to 講變幅回升，hovered near 交代鋅徘徊的水平。", "whereas nickel"
 ],
 [
  "年末反彈", "最後一季哪一項先再度下滑？", "由九月逐月讀至年末，找出十月跌幅最大的一項，再核對十二月。",
  "r*:89ab", "t1:89ab", "鎳十月跌至 −2%，十一月已回到正值。", "r*:b", "年底三項都為正數，鋅約 2%、銅約 1.5%、鎳約 1%。",
  "by December", "用 but by December 把焦點從十月的個別跌幅轉到年末全組。", "but by December"
 ],
];
