(function () {
  "use strict";

  const sections = [
    {
      id: "cultures-of-the-world",
      label: "Cultures of the World",
      zh: "世界文化",
      words: [
        ["Diwali", "排燈節"], ["dumplings", "餃子"], ["Festival of Lights", "燈光節"],
        ["food festival", "美食節"], ["glutinous rice ball", "糯米糰"], ["Halloween", "萬聖節"],
        ["Jember Fashion Carnaval", "任抹時裝嘉年華"], ["Lunar New Year", "農曆新年"],
        ["Mid-Autumn", "中秋節"], ["New Year", "新年"], ["noodles", "麵條"],
        ["shortbread", "牛油酥餅"], ["Songkran", "潑水節"], ["sticky rice cake", "糯米糕"],
        ["Thanksgiving", "感恩節"], ["turnip cake", "蘿蔔糕"],
        ["Australia", "澳洲"], ["Australian", "澳洲人；澳洲的"], ["Brazil", "巴西"],
        ["Brazilian", "巴西人；巴西的"], ["Canada", "加拿大"], ["Canadian", "加拿大人；加拿大的"],
        ["China", "中國"], ["Chinese", "中國人；中文；中國的"], ["India", "印度"],
        ["Indian", "印度人；印度的"], ["Indonesia", "印度尼西亞"], ["Indonesian", "印度尼西亞人；印度尼西亞的"],
        ["Italy", "意大利"], ["Italian", "意大利人；意大利的"], ["Japan", "日本"],
        ["Japanese", "日本人；日文；日本的"], ["Poland", "波蘭"], ["Polish", "波蘭人；波蘭的"],
        ["South Africa", "南非"], ["South African", "南非人；南非的"], ["South Korea", "南韓"],
        ["South Korean", "南韓人；南韓的"], ["Spain", "西班牙"], ["Spanish", "西班牙人；西班牙文；西班牙的"],
        ["Thailand", "泰國"], ["Thai", "泰國人；泰文；泰國的"], ["the UK", "英國"],
        ["British", "英國人；英國的"], ["Vietnam", "越南"], ["Vietnamese", "越南人；越南文；越南的"],
        ["atmosphere", "氣氛"], ["attendee", "出席者"], ["audience", "觀眾"],
        ["awareness", "意識"], ["celebrate", "慶祝"], ["community", "社區"],
        ["competition", "比賽"], ["local", "本地的"], ["performance", "表演"],
        ["preparation", "準備"], ["promotional", "宣傳的"], ["theme", "主題"],
        ["traditional", "傳統的"], ["celebration", "慶祝活動"], ["costume", "服裝"],
        ["dinner", "晚餐"], ["fireworks", "煙花"], ["lantern", "燈籠"],
        ["light show", "燈光匯演"], ["lion dance", "舞獅"], ["music festival", "音樂節"],
        ["parade", "巡遊"], ["party", "派對"], ["race", "競賽"],
        ["wedding banquet", "婚宴"], ["decorate", "裝飾"], ["demonstration", "示範"],
        ["festive", "節慶的"], ["register", "登記"]
      ]
    },
    {
      id: "renaissance-to-enlightenment",
      label: "Renaissance to Enlightenment",
      zh: "文藝復興至啟蒙時代",
      words: [
        ["Florence", "佛羅倫斯"], ["humanism", "人文主義"], ["legacy", "遺產；傳承"],
        ["secular life", "世俗生活"], ["native languages", "本土語言"], ["Michelangelo", "米開朗基羅"],
        ["The Last Supper", "《最後的晚餐》"], ["Raphael", "拉斐爾"], ["Renaissance men", "文藝復興全才"],
        ["Gothic style", "哥德式風格"], ["tall spires", "高聳尖塔"], ["semi-circular arches", "半圓拱門"],
        ["colonnades", "柱廊"], ["heliocentrism", "日心說"], ["Sun", "太陽"],
        ["Copernicus", "哥白尼"], ["Reformation", "宗教改革"], ["religious reform", "宗教改革"],
        ["Roman Catholic Church", "羅馬天主教會"], ["indulgences", "贖罪券"],
        ["Protestant Churches", "新教教會"], ["Martin Luther", "馬丁・路德"],
        ["Ninety-Five Theses", "《九十五條論綱》"], ["Anglican Church", "英國國教會"],
        ["excommunicated", "被逐出教會"], ["absolutism", "專制主義"], ["Age of Reason", "理性時代"],
        ["natural rights", "天賦人權"], ["Divine Right of Kings", "君權神授"], ["Social Contract", "社會契約"],
        ["Rousseau", "盧梭"], ["Montesquieu", "孟德斯鳩"], ["separation of powers", "權力分立"],
        ["Voltaire", "伏爾泰"], ["constitutions", "憲法"], ["scholarly journal", "學術期刊"],
        ["Enlightenment", "啟蒙運動"], ["Enlightened despots", "開明專制君主"], ["French Revolution", "法國大革命"]
      ]
    }
  ];

  const catalog = window.SPELLING_SELECTION_CATALOG;
  if (!catalog || catalog.libraries?.some((library) => library.id === "student-custom")) return;
  const deckId = "jayden-december-spelling-2026";
  const entries = sections.flatMap((section) => section.words).map(([word, meaning], index) => ({
    id: `jayden-dec-${String(index + 1).padStart(3, "0")}`,
    word,
    meaning,
    libraryId: "student-custom",
    deckIds: [deckId],
    source: "Jayden December Spelling · supplied vocabulary photos",
    sourcePage: ""
  }));
  catalog.libraries.push({
    id: "student-custom",
    label: "學生特製",
    zh: "Student Custom",
    description: "只顯示為你準備的個人串字練習",
    studentName: "Jayden",
    directDecks: true,
    groups: [{ id: "student-custom-december", label: "December Spelling", zh: "十二月串字" }]
  });
  catalog.decks.push({
    id: deckId,
    libraryId: "student-custom",
    groupId: "student-custom-december",
    sectionId: "student-custom-december",
    sectionLabel: "December Spelling",
    sectionZh: "十二月串字",
    label: "December Spelling",
    sourceKey: "student-custom/jayden/december-spelling-2026",
    entryIds: entries.map((entry) => entry.id)
  });
  catalog.entries.push(...entries);
  catalog.counts = { ...(catalog.counts || {}), decks: catalog.decks.length, entries: catalog.entries.length, studentCustomEntries: entries.length };
  window.EDMUND_JAYDEN_DECEMBER_SPELLING = Object.freeze({
    studentName: "Jayden",
    title: "December Spelling",
    sections: Object.freeze(sections),
    count: entries.length
  });
})();
