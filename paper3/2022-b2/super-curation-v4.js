(() => {
  "use strict";
  const data = window.EDMUND_2022_B2_CURATION;
  const analysis = window.EDMUND_2022_B2_ANALYSIS;
  const stage4 = window.EDMUND_2022_B2_STAGE4;
  if (!data || !analysis?.records || !stage4?.records || document.body.dataset.reader !== "2022-b2") return;
  if (window.__EDMUND_2022_CURATION_V4_MOUNTED__) return;
  window.__EDMUND_2022_CURATION_V4_MOUNTED__ = true;
  const VERSION = "2022-b2-super-curation-v5-stage4",
    STORAGE = "edmund-paper3-2022-b2-curation-v5-stage4",
    LEGACY = "edmund-paper3-2022-b2-curation-v4";
  const chapters = [
    {
      id: "boss",
      short: "任務指示",
      description: "先找身分、文類、讀者、硬性內容要求與指定來源。",
    },
    {
      id: "categorize",
      short: "資料分類",
      description: "先按文件標題和任務作暫定分類，再用後文與錄音修正。",
    },
    {
      id: "podcast",
      short: "聆聽錄音",
      description: "錄音在答案邊界自動暫停；核對原卷筆記後才繼續。",
    },
    {
      id: "data",
      short: "逐句取證",
      description: "每個句子、獨立標題和小標題各自判讀，只給一個主要類型。",
    },
    {
      id: "writing",
      short: "三篇寫作",
      description: "先寫自己的草稿，再逐句追蹤範文所用的原始證據。",
    },
  ];
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const clean = (v) =>
      String(v || "")
        .replace(/\s+/g, " ")
        .trim(),
    canon = (v) =>
      clean(v)
        .replace(/[’‘]/g, "'")
        .replace(/[–—]/g, "-")
        .replace(/[^a-z0-9%$]+/gi, " ")
        .trim()
        .toLowerCase();
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    taskOf = (t) => ({ 1: "A", 2: "B", 3: "C" })[t] || null;
  const pageOf = (n) =>
      Number(n?.closest(".paper-page")?.id?.replace("page-", "")) || 0,
    fieldFor = (id) => $('[data-note="' + id + '"]');

  function upgradeReader() {
    $("main")?.classList.add("shell");
    const top = $(".top");
    if (top && !$(".curation-brand", top)) {
      top.classList.add("curation-site-top");
      top.insertAdjacentHTML(
        "afterbegin",
        '<a class="curation-brand" href="/">EdmundEducation</a>',
      );
    }
    const hero = $(".hero");
    if (!hero) return;
    hero.classList.add("curation-reader-hero");
    $("h1", hero).textContent = "Data File 分析 + PP";
    const p = $$(":scope > p", hero);
    if (p[0]) p[0].textContent = "2022 · DSE PAPER 3 · PART B2";
    if (p[1])
      p[1].textContent =
        "逐頁讀懂原文，把線索變成答案。完整資料檔、問答冊、錄音、同步錄音稿與三篇修訂範文。";
    if (!$(".curation-facts", hero))
      hero.insertAdjacentHTML(
        "beforeend",
        '<div class="curation-facts"><span><b>11</b> Data File 頁</span><span><b>8</b> 問答冊頁</span><span><b>8</b> 錄音停頓點</span><span><b>3</b> 寫作任務</span></div>',
      );
    const bar = $(".toolbar", hero);
    if (bar) {
      bar.classList.add("curation-reader-toolbar");
      hero.after(bar);
      $('[data-filter="all"]', bar).textContent = "全部內容";
      $('[data-filter="qab"]', bar).textContent = "PP 練習";
    }
    $(".layout > aside")?.classList.add("curation-reading-route");
    $(".layout")?.classList.add("curation-reader-layout");
    $("#reader")?.classList.add("curation-reader-pages");
    $$(".paper-page").forEach((page) => {
      page.classList.add("page");
      page.querySelector(":scope > header")?.classList.add("page-heading");
    });
  }
  function splitSentences(text) {
    if (Intl.Segmenter)
      return [
        ...new Intl.Segmenter("en", { granularity: "sentence" }).segment(text),
      ]
        .map((x) => x.segment.trim())
        .filter(Boolean);
    return text.match(/[^.!?]+(?:[.!?]+|$)/g) || [text];
  }
  function atomicSource() {
    const out = [];
    for (let page = 1; page <= 4; page++) {
      const root = $("#page-" + page + " .native-document");
      if (!root) continue;
      let ordinal = 0;
      const nodes = $$(
        'h2,h3,h4,h5,time,p[lang="en"],li:not(.translation),td,th,figcaption',
        root,
      ).filter(
        (n) =>
          !n.closest(".translation,.reference-scan,.native-label") &&
          !n.querySelector('textarea,input,h2,h3,h4,h5,p[lang="en"],li,td,th'),
      );
      for (const node of nodes) {
        const text = clean(node.textContent);
        if (!text) continue;
        const heading =
            /^H[2-5]$/.test(node.tagName) ||
            ["TIME", "FIGCAPTION"].includes(node.tagName),
          parts = heading ? [text] : splitSentences(text);
        if (parts.length === 1) {
          node.classList.add("sentence-item");
          node.tabIndex = 0;
          node.setAttribute("role", "button");
          node.dataset.curationUnit = "p" + page + "-" + ++ordinal;
          out.push({ target: node, text, page, ordinal });
        } else {
          node.replaceChildren();
          for (const part of parts) {
            const span = make("span", "sentence-item", part + " ");
            span.tabIndex = 0;
            span.setAttribute("role", "button");
            span.dataset.curationUnit = "p" + page + "-" + ++ordinal;
            node.append(span);
            out.push({ target: span, text: part, page, ordinal });
          }
        }
      }
    }
    return out;
  }
  function routeFor(u) {
    const t = u.text;
    if (u.page === 4 && /diary and a newspaper clipping/i.test(t))
      return { page: 5, task: "A", name: "剪報與日記" };
    if (u.page === 4 && /respond to the email by the Wan Yuen/i.test(t))
      return { page: 9, task: "B", name: "居民協會電郵" };
    if (u.page === 4 && /3D projection technology, drone displays/i.test(t))
      return { page: 8, task: "C", name: "調查與產品冊" };
    if (u.page === 4 && /recommend listening/i.test(t))
      return { page: 3, task: null, name: "聆聽筆記表" };
    if (u.page === 9 && /attached the relevant news story/i.test(t))
      return { page: 10, task: "B", name: "2015 事故附件" };
    if (u.page === 11 && /Emily Plays travel blog/i.test(t))
      return { page: 5, task: "C", name: "Tokyo drone blog" };
    if (u.page === 11 && /Customer Survey/i.test(t))
      return { page: 8, task: "C", name: "顧客調查" };
    return null;
  }
  function unitExplanation(step) {
    if (step.record?.analysis) return step.record.analysis;
    return step.exclusionReason || "此單位只保留作完整來源覆蓋；不作寫作證據。";
  }
  const sectionPages = {
    situation: 2,
    "listening-notes": 3,
    "boss-letter": 4,
    "page-5": 5,
    "page-6": 6,
    "page-7": 7,
    "page-8": 8,
    "page-9": 9,
    "page-10": 10,
    "page-11": 11,
  };
  const nativeSupplementBySource = new Map(
    (analysis.nativeSupplementRecords || []).map((record) => [record.provenance.sourceRecord, record]),
  );
  function reviewedVisualTarget(record, page, root) {
    const source = Number(record.provenance?.sourceRecord);
    const selectors = {
      59: ".diary-entry figure",
      69: ".diamond-graph:nth-of-type(1)",
      71: ".diamond-graph:nth-of-type(2)",
      73: ".diamond-ranking",
      74: ".diamond-ranking",
      81: ".diamond-guidelines h5:nth-of-type(1) + p",
      82: ".diamond-guidelines h5:nth-of-type(2) + p",
      84: ".diamond-survey",
      90: ".diamond-product:nth-of-type(1)",
      91: ".diamond-product:nth-of-type(2)",
      92: ".brochure-footer",
    };
    const selector = selectors[source];
    return selector ? root?.querySelector(selector) || null : null;
  }
  function bindReviewedUnits(nativeUnits) {
    const claimed = new Set();
    const bindings = [];
    const records = analysis.records.filter((record) => ["situation", "listening-notes", "boss-letter"].includes(record.section));
    for (const record of records) {
      const page = sectionPages[record.section];
      const candidates = nativeUnits.filter((unit) => unit.page === page && !claimed.has(unit));
      let matched = candidates.find((unit) => canon(unit.text) === canon(record.quote));
      let consumed = matched ? [matched] : [];
      if (!matched) {
        consumed = candidates.filter((unit) => {
          const unitText = canon(unit.text);
          return unitText.length > 4 && canon(record.quote).includes(unitText);
        });
        matched = consumed[0] || null;
      }
      if (!matched) {
        const root = $("#page-" + page + " .native-document");
        const target = reviewedVisualTarget(record, page, root) || (root
          ? $$('h2,h3,h4,h5,time,p[lang="en"],li,td,th,figcaption,.email-headers>div,dt,dd,.survey-row,.brochure-product', root)
              .filter((node) => !node.closest(".translation,.reference-scan"))
              .find((node) => {
                const text = canon(node.textContent);
                const quote = canon(record.quote);
                return text === quote || (quote.length > 5 && text.includes(quote));
              })
          : null);
        if (target) {
          target.classList.add(target.querySelector(".sentence-item") ? "curation-visual-item" : "sentence-item");
          target.tabIndex = 0;
          target.setAttribute("role", "button");
          target.dataset.curationUnit ||= record.id;
          matched = { target, text: record.quote, page, ordinal: Number(record.provenance.sourceRecord) };
          nativeUnits
            .filter((unit) => unit.page === page && (unit.target === target || target.contains(unit.target)))
            .forEach((unit) => claimed.add(unit));
        }
      }
      if (!matched) continue;
      consumed.forEach((unit) => claimed.add(unit));
      bindings.push({ ...matched, text: record.quote, record });
    }
    for (const unit of nativeUnits) {
      if (!claimed.has(unit)) bindings.push({ ...unit, record: supplementRecord(unit) });
    }
    return bindings.sort((a, b) => {
      if (a.page !== b.page) return a.page - b.page;
      if (a.target === b.target)
        return Number(a.record.provenance?.sourceRecord || a.ordinal) - Number(b.record.provenance?.sourceRecord || b.ordinal);
      const relation = a.target.compareDocumentPosition(b.target);
      return relation & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
  }
  function supplementRecord(unit) {
    const sourceId = unit.target.dataset.curationUnit;
    const record = nativeSupplementBySource.get(sourceId);
    if (!record)
      throw new Error(`Unreviewed native source unit: ${sourceId} · ${unit.text}`);
    if (canon(record.quote) !== canon(unit.text))
      throw new Error(`Native source ledger mismatch: ${sourceId}`);
    return record;
  }

  function stage4Index(root) {
    const chars = [], map = [], nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest(".translation,.reference-scan,.native-label,script,style,textarea")
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT;
      },
    });
    let node;
    const addSpace = (source, offset) => {
      if (chars.length && chars.at(-1) !== " ") {
        chars.push(" ");
        map.push({ node: source, offset });
      }
    };
    while ((node = walker.nextNode())) {
      nodes.push(node);
      for (let offset = 0; offset < node.data.length; offset++) {
        const normalized = node.data[offset]
          .normalize("NFKC")
          .replace(/[’‘]/g, "'")
          .replace(/[“”]/g, '"')
          .replace(/[‐‑‒–—]/g, "-");
        for (const character of normalized) {
          if (/\s/.test(character)) addSpace(node, offset);
          else {
            chars.push(character.toLowerCase());
            map.push({ node, offset });
          }
        }
      }
      addSpace(node, node.data.length);
    }
    return { root, text: chars.join("").trimEnd(), map, nodes };
  }
  function stage4Canonical(value) {
    return String(value || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[‐‑‒–—]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }
  function wrapStage4Plan(plan) {
    if (plan.visual) {
      const target = document.querySelector(plan.record.target.selector);
      if (!target) throw new Error(`Stage 4 visual target missing: ${plan.record.id}`);
      target.classList.add("curation-visual-item");
      if (target.tabIndex < 0) target.tabIndex = 0;
      target.setAttribute("role", "button");
      target.dataset.stage4Ids = [target.dataset.stage4Ids, plan.record.id].filter(Boolean).join(" ");
      return { target, fragments: [target] };
    }
    const fragments = [];
    for (const segment of [...plan.segments].reverse()) {
      const segmentFragments = [];
      const startIndex = plan.index.nodes.indexOf(segment.start.node);
      const endIndex = plan.index.nodes.indexOf(segment.end.node);
      for (let nodeIndex = endIndex; nodeIndex >= startIndex; nodeIndex--) {
        const node = plan.index.nodes[nodeIndex];
        if (!node?.isConnected) continue;
        const from = nodeIndex === startIndex ? segment.start.offset : 0;
        const to = nodeIndex === endIndex ? segment.end.offset + 1 : node.data.length;
        if (to <= from) continue;
        const range = document.createRange();
        range.setStart(node, from);
        range.setEnd(node, Math.min(to, node.data.length));
        const span = make("span", "sentence-item curation-stage4-fragment");
        span.dataset.stage4Id = plan.record.id;
        span.append(range.extractContents());
        range.insertNode(span);
        segmentFragments.unshift(span);
      }
      fragments.unshift(...segmentFragments);
    }
    if (!fragments.length) throw new Error(`Stage 4 text target could not be wrapped: ${plan.record.id}`);
    const target = fragments[0];
    target.tabIndex = 0;
    target.setAttribute("role", "button");
    target.dataset.curationUnit = plan.record.id;
    fragments.slice(1).forEach((fragment) => fragment.setAttribute("aria-hidden", "true"));
    return { target, fragments };
  }
  function bindStage4Records() {
    if (stage4.records.length !== 212) throw new Error(`Stage 4 record count mismatch: ${stage4.records.length}`);
    const indexes = new Map();
    const cursors = new Map();
    const plans = [];
    for (const record of stage4.records) {
      if (record.unitKind === "visual") {
        plans.push({ record, visual: true });
        continue;
      }
      let index = indexes.get(record.sourceId);
      if (!index) {
        const root = document.querySelector(record.target.scope);
        if (!root) throw new Error(`Stage 4 source scope missing: ${record.sourceId}`);
        index = stage4Index(root);
        indexes.set(record.sourceId, index);
      }
      let cursor = cursors.get(record.sourceId) || 0;
      const segments = [];
      let matchCount = 0;
      for (const phrase of record.matchPhrases || [record.exactPhrase]) {
        const wanted = stage4Canonical(phrase);
        let at = index.text.indexOf(wanted, cursor);
        if (at < 0) at = index.text.indexOf(wanted);
        if (at < 0) throw new Error(`Stage 4 exact phrase not found: ${record.id} · ${phrase}`);
        const occurrences = [];
        for (let found = index.text.indexOf(wanted); found >= 0; found = index.text.indexOf(wanted, found + 1)) occurrences.push(found);
        const start = index.map[at], end = index.map[at + wanted.length - 1];
        if (!start || !end) throw new Error(`Stage 4 phrase map missing: ${record.id}`);
        segments.push({ start, end, matchOffset: at });
        matchCount += occurrences.length;
        cursor = at + wanted.length;
      }
      plans.push({ record, index, segments, visual: false, matchCount });
      cursors.set(record.sourceId, cursor);
    }
    const bindings = new Map();
    for (const plan of [...plans].reverse()) bindings.set(plan.record.id, { ...plan, ...wrapStage4Plan(plan) });
    return stage4.records.map((record) => bindings.get(record.id));
  }

  upgradeReader();
  const nativeUnits = atomicSource(),
    units = bindReviewedUnits(nativeUnits),
    stage4Units = bindStage4Records(),
    steps = { boss: [], categorize: [], podcast: [], data: [], writing: [] };
  for (const u of units) {
    const record = u.record;
    const type = record.type,
      base = {
        id: "source-" + record.id,
        target: u.target,
        page: u.page,
        quote: record.quote,
        translation: record.translation,
        answerStatus: record.answerStatus,
        prompts: record.prompts,
        record,
        type,
        task: taskOf(type),
        route: routeFor(u),
        order: u.ordinal,
        title: u.page === 4 ? "Boss letter · 逐句拆解" : "Data File · 原子取證",
      };
    if (u.page === 4) steps.boss.push({ ...base, chapter: "boss" });
  }
  const stage4Routes = new Map(stage4.routes.map((route) => [route.triggerStepId, route]));
  for (const binding of stage4Units) {
    const record = binding.record;
    const routeRecord = stage4Routes.get(record.id);
    const routeDocument = routeRecord ? stage4.documents.find((document) => document.id === routeRecord.toSource) : null;
    steps.data.push({
      id: record.id,
      chapter: "data",
      stage4: true,
      sourceId: record.sourceId,
      target: binding.target,
      fragments: binding.fragments,
      page: record.page,
      quote: record.exactPhrase,
      translation: record.translation,
      answerStatus: record.decision,
      prompts: record.prompts,
      record: { ...record, analysis: record.prompts[1]?.text || record.decision },
      type: record.type,
      task: record.bankTask,
      bankTask: record.evidence.addToBank ? record.bankTask : null,
      addToBank: record.evidence.addToBank,
      sourceStamp: record.sourceStamp,
      order: record.order,
      title: record.heading,
      matchCount: binding.matchCount || 1,
      route: routeRecord && routeDocument ? { page: routeDocument.page, task: routeDocument.tasks[0] || null, name: routeDocument.title, sourceId: routeDocument.id, routeId: routeRecord.id, returnSourceId: routeRecord.returnTo } : null,
    });
  }
  steps.data.push({
    id: "2022-data-final-evidence-audit",
    chapter: "data",
    stage4: true,
    finalAudit: true,
    page: 11,
    target: $("#page-11 .source-end") || $("#page-11 .diamond-minutes"),
    quote: "Stage 4 evidence audit · 212 source units reviewed",
    translation: "第四階段證據核對：212 個文字及視覺單位已逐一判讀。",
    answerStatus: "stage-complete-no-model-reveal",
    prompts: [
      { label: "先定位", text: "確認閱讀範圍只包括 Data File 第 5 至 11 頁。" },
      { label: "再判讀", text: "核對可用證據、語氣線索、更新、改正及明確排除的資料。" },
      { label: "答案動作", text: "證據庫只保留已到達而且真正可用的 Task A、B、C 資料。" },
      { label: "最後核對", text: "完成 Stage 4；Stage 5 範文及完整答案仍然鎖定。" },
    ],
    type: 5,
    task: null,
    bankTask: null,
    title: "最終證據核對 · 不進入範文",
  });
  for (const chapter of ["boss", "data"])
    for (let i = steps[chapter].length - 1; i >= 0; i--) {
      const cue = steps[chapter][i];
      if (!cue.route) continue;
      steps[chapter].splice(
        i + 1,
        0,
        {
          id: "route-visit-" + cue.id,
          chapter,
          stage4: chapter === "data",
          sourceId: cue.route.sourceId,
          routeVisit: true,
          routeFrom: cue.id,
          route: cue.route,
          page: cue.route.page,
          title: "跟線索到第 " + cue.route.page + " 頁",
          quote: "第 " + cue.route.page + " 頁 · " + cue.route.name,
          target:
            $("#page-" + cue.route.page + " h2") ||
            $("#page-" + cue.route.page + " header"),
          type: 5,
        },
        {
          id: "route-return-" + cue.id,
          chapter,
          stage4: chapter === "data",
          sourceId: cue.sourceId,
          routeReturn: true,
          routeFrom: cue.id,
          route: cue.route,
          page: cue.page,
          title: "回到原句 · 繼續閱讀",
          quote: cue.quote,
          target: cue.target,
          type: 5,
        },
      );
    }
  const categoryPages = [
    [3, "聆聽筆記表", [], "先分辨五個筆記欄；錄音答案不等於三篇寫作全部可用。"],
    [
      5,
      "剪報與旅遊網誌",
      ["A", "C"],
      "同頁兩份文件分別支援 Task 8 和 Task 10。",
    ],
    [6, "Pris Fong 日記", ["A"], "按日期重建創辦靈感、命名和第一步。"],
    [
      7,
      "業績報告與 EPD 指引",
      ["A", "B"],
      "增長與排名支援 Task 8；排放規則支援 Task 9。",
    ],
    [
      8,
      "調查與產品冊",
      ["C"],
      "warm glow、The Breeze、The Wall 支援 Task 10。",
    ],
    [
      9,
      "居民協會電郵",
      ["B"],
      "先列出 light pollution 和 rotating cube safety。",
    ],
    [10, "2015 事故附件", ["B"], "用獨立工程師結論回應安全問題。"],
    [
      11,
      "管理會議紀錄",
      ["B", "C"],
      "同頁包含 Task 9 改善措施和 Task 10 的 drone/neon 決定。",
    ],
  ];
  for (const [page, title, tasks, note] of categoryPages)
    steps.categorize.push({
      id: "category-" + page,
      chapter: "categorize",
      page,
      title,
      quote: title,
      target: $("#page-" + page + " h2") || $("#page-" + page + " header"),
      tasks,
      note,
    });
  const noteFields = {};
  $$("[data-note]", $("#page-3")).forEach((f) => {
    noteFields[f.dataset.note] = f;
    f.id ||= "notes-" + f.dataset.note;
  });
  let audio = $("#curation-2022-audio");
  if (!audio) {
    audio = document.createElement("audio");
    audio.id = "curation-2022-audio";
    audio.preload = "metadata";
    audio.src = data.podcast.src;
    audio.crossOrigin = "anonymous";
    audio.hidden = true;
    $("#page-3 .native-document")?.append(audio);
  }
  data.podcast.cues.forEach((cue, index) =>
    steps.podcast.push({
      id: "cue-" + cue.id,
      chapter: "podcast",
      title: cue.heading,
      quote: cue.note,
      target: cue.field ? fieldFor(cue.field) : audio,
      page: 3,
      cue,
      index,
      type: cue.type,
      task: cue.task || taskOf(cue.type),
      bankTask: cue.task || taskOf(cue.type),
    }),
  );
  const podcastBands = [
    { from: 136, to: 141, section: "Awards", start: 0, end: 54.8 },
    { from: 142, to: 153, section: "Products and services", start: 54.8, end: 182.8 },
    { from: 154, to: 160, section: "History", start: 182.8, end: 272.8 },
    { from: 161, to: 163, section: "Jobs", start: 272.8, end: 349.8 },
    { from: 164, to: 173, section: "3D projections and neon", start: 349.8, end: 443.5 },
  ];
  const podcastRecords = analysis.records.filter((record) => record.section === "podcast");
  const officialTranscript = [];
  for (const band of podcastBands) {
    const records = podcastRecords.filter((record) => {
      const source = Number(record.provenance?.sourceRecord);
      return source >= band.from && source <= band.to;
    });
    const totalWeight = records.reduce((sum, record) => sum + Math.max(12, record.quote.length), 0);
    let elapsedWeight = 0;
    for (const record of records) {
      const start = band.start + (band.end - band.start) * (elapsedWeight / totalWeight);
      elapsedWeight += Math.max(12, record.quote.length);
      const end = band.start + (band.end - band.start) * (elapsedWeight / totalWeight);
      officialTranscript.push({
        id: record.id,
        section: band.section,
        start,
        end,
        speaker: podcastSpeaker(record),
        type: record.type,
        task: taskOf(record.type),
        text: record.quote,
        translation: record.translation,
        record,
      });
    }
  }
  function podcastSpeaker(record) {
    const source = Number(record.provenance?.sourceRecord);
    const part = Number(record.id.match(/-(\d{2})$/)?.[1] || 1);
    const fixed = {
      136: "Julia", 137: part === 1 ? "Pris" : "Rick", 138: "Julia", 139: "Pris",
      140: "Julia", 141: "Rick", 142: "Julia", 144: "Rick", 145: part <= 2 ? "Julia" : part === 3 ? "Rick" : "Julia",
      146: "Julia", 147: "Rick", 148: part === 1 ? "Julia" : "Rick", 149: "Julia", 150: "Pris",
      151: "Julia", 152: "Rick", 153: part <= 3 ? "Julia" : "Rick", 154: "Julia", 155: "Pris",
      156: "Julia", 157: "Pris", 158: "Rick", 159: "Pris", 160: "Pris", 161: "Julia",
      162: "Pris", 163: part <= 5 ? "Julia" : "Pris", 164: "Julia", 165: "Pris", 166: "Rick",
      167: "Julia", 168: "Pris", 169: "Pris", 170: "Pris", 171: "Rick", 172: "Pris", 173: "Julia",
    };
    return fixed[source] || "Speaker";
  }
  officialTranscript.forEach((line, index) =>
    steps.podcast.push({
      id: "transcript-" + line.id,
      chapter: "podcast",
      title: "逐句錄音稿 · " + line.speaker,
      quote: line.text,
      translation: line.translation,
      answerStatus: line.record.answerStatus,
      prompts: line.record.prompts,
      record: line.record,
      target: audio,
      page: 3,
      transcript: true,
      line,
      transcriptIndex: index,
      type: line.type,
      task: line.task || taskOf(line.type),
      bankTask: line.task || taskOf(line.type),
    }),
  );
  const prompts = {
    A: [
      "拆解公司網站簡史",
      "列出靈感、命名、實現夢想及增長",
      "先寫自己的網站稿",
      "按時間線、語氣和證據校對",
    ],
    B: [
      "拆解正式回覆電郵",
      "列出兩項憂慮和回應",
      "先寫自己的回覆",
      "按禮貌、法規、事故和行動校對",
    ],
    C: [
      "拆解開幕演說",
      "列出 3D、drones、neon",
      "先寫自己的演說",
      "按聽眾、銜接和證據校對",
    ],
  };
  for (const task of "ABC")
    prompts[task].forEach((title, index) =>
      steps.writing.push({
        id: "writing-" + task + "-" + index,
        chapter: "writing",
        task,
        title,
        quote: title,
        target:
          $("#page-" + { A: 12, B: 14, C: 17 }[task] + " textarea") ||
          $("#reader"),
        prompt: true,
        order: index,
      }),
    );
  const models = make("section", "curation-models curation-model-essay");
  models.id = "curation-models";
  models.hidden = true;
  const essaySourceMap = {
    "A-2": ["source-2022-page-5-028-01"],
    "A-3": ["source-2022-page-6-063-01"],
    "A-5": ["source-2022-page-6-058-02", "source-2022-page-6-058-03"],
    "A-6": ["source-2022-page-6-063-02"],
    "A-7": ["transcript-2022-podcast-157-04"],
    "A-8": ["transcript-2022-podcast-160-01", "transcript-2022-podcast-157-06"],
    "A-10": ["source-2022-page-7-069-01", "source-2022-page-7-069-02", "source-2022-page-7-071-01", "source-2022-page-7-071-02"],
    "A-11": ["transcript-2022-podcast-139-01", "source-2022-page-7-074-03"],
    "B-1": ["source-2022-page-9-094-03"],
    "B-2": ["source-2022-page-7-077-01"],
    "B-3": ["source-2022-page-7-081-03"],
    "B-4": ["source-2022-page-11-122-02"],
    "B-5": ["source-2022-page-9-102-01"],
    "B-6": ["source-2022-page-10-113-01"],
    "B-7": ["source-2022-page-10-114-01"],
    "B-8": ["source-2022-native-p11-6"],
    "B-9": ["source-2022-page-11-125-01"],
    "B-10": ["source-2022-page-11-124-01"],
    "C-2": ["transcript-2022-podcast-165-02", "transcript-2022-podcast-166-02"],
    "C-3": ["source-2022-page-8-090-02", "source-2022-page-8-091-02"],
    "C-6": ["source-2022-page-5-042-01"],
    "C-7": ["source-2022-page-5-048-01"],
    "C-8": ["source-2022-page-11-131-01", "source-2022-page-11-132-01"],
    "C-10": ["source-2022-page-8-086-02"],
    "C-11": ["transcript-2022-podcast-169-04"],
    "C-12": ["transcript-2022-podcast-171-01"],
    "C-14": ["source-2022-page-11-134-01", "source-2022-page-11-135-01"],
  };
  const sourceStepById = (id) =>
    [...steps.boss, ...steps.data, ...steps.podcast].find((step) => step.id === id) || null;
  for (const essay of data.essays) {
    const task = { 8: "A", 9: "B", 10: "C" }[essay.task],
      details = make("details", "curation-model");
    details.id = "curation-model-" + task;
    details.append(
      make("summary", "", `Task ${task} 修訂範文 · ${essay.title}`),
    );
    const article = make("article");
    essay.paragraphs.forEach((text) => {
      if (!/[.!?]$/.test(text) && text.split(/\s+/).length < 8) {
        article.append(make("h4", "", text));
        return;
      }
      const p = make("p");
      for (const sentence of splitSentences(text)) {
        const unit = make("span", "curation-essay-unit");
        unit.dataset.task = task;
        const keyword = make("span", `curation-essay-keyword curation-essay-keyword-${task}`, sentence + " ");
        unit.append(keyword);
        p.append(unit);
      }
      article.append(p);
    });
    details.append(article);
    models.append(details);
    essay.guide.forEach(([sentence, why, source], i) => {
      const target =
          $$(".curation-essay-unit,h4", article).find((n) =>
            canon(n.textContent).includes(canon(sentence)),
          ) || article,
        sourceSteps = (essaySourceMap[`${task}-${i + 1}`] || [])
          .map(sourceStepById)
          .filter(Boolean),
        base = {
          chapter: "writing",
          essay: true,
          task,
          essayNumber: i + 1,
          quote: sentence,
          title: `Task ${task} 範文 · 第 ${i + 1} 句`,
          target,
          why,
          sourceLabel: source,
          source: sourceSteps[0] || null,
        };
      steps.writing.push({ ...base, id: `essay-${task}-${i + 1}` });
      sourceSteps.forEach((sourceStep, sourceIndex) => {
        const suffix = sourceSteps.length > 1 ? `-${sourceIndex + 1}` : "";
        steps.writing.push({
          ...base,
          id: `essay-source-${task}-${i + 1}${suffix}`,
          essaySource: true,
          source: sourceStep,
          target: sourceStep.target,
          page: sourceStep.page,
          quote: sourceStep.quote,
        });
        steps.writing.push({
          ...base,
          id: `essay-return-${task}-${i + 1}${suffix}`,
          essayReturn: true,
          source: sourceStep,
          target,
        });
      });
    });
  }
  $("#reader")?.after(models);
  chapters.forEach((ch) =>
    steps[ch.id].forEach((s, i) => {
      s.index = i;
      s.total = steps[ch.id].length;
    }),
  );
  const all = chapters.flatMap((ch) => steps[ch.id]),
    byId = new Map(all.map((s) => [s.id, s])),
    allIds = new Set(byId.keys());
  const color = { 1: "cyan", 2: "yellow", 3: "rose", 4: "green" };
  function wrapExactPhrase(root, phrase, className, point = "") {
    const wanted = String(phrase).replace(/[’‘]/g, "'").toLowerCase();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest(".curation-mark,.curation-source-mark,.curation-essay-structure")) continue;
      const haystack = node.textContent.replace(/[’‘]/g, "'").toLowerCase();
      const at = haystack.indexOf(wanted);
      if (at < 0) continue;
      const range = document.createRange();
      range.setStart(node, at);
      range.setEnd(node, at + phrase.length);
      const mark = make("mark", className);
      if (point) mark.dataset.point = point;
      mark.append(range.extractContents());
      range.insertNode(mark);
      return mark;
    }
    return null;
  }
  function attachStrike(step) {
    if (!step.target || step.target.classList.contains("curation-strike")) return;
    const ink = make("span", "curation-pen-line");
    while (step.target.firstChild) ink.append(step.target.firstChild);
    step.target.append(ink);
    step.target.classList.add("curation-strike");
  }
  const bossAnnotations = [
    ["write a short history of the company for our website", "A", ""],
    ["what inspired Ms Fong to found Shiny Diamond Lighting Ltd and give the company its name", "A", "1"],
    ["how she made her dream a reality", "A", "2"],
    ["growth and recognition since 1990", "A", "3"],
    ["extracts from her diary and a newspaper clipping", "A", ""],
    ["respond to the email by the Wan Yuen Estate Residents’ Association", "B", ""],
    ["concerns about one of our outdoor lighting displays", "B", "1"],
    ["address the issues that they raise", "B", "2"],
    ["write a short speech for Ms Fong", "C", ""],
    ["3D projection technology", "C", "1"],
    ["drone displays", "C", "2"],
    ["lasting appeal of neon lights", "C", "3"],
    ["already written the introduction", "C", ""],
    ["Wish You Were Here podcast", "hint", ""],
  ];
  for (const step of [...steps.boss, ...steps.data]) {
    if (step.routeVisit || step.routeReturn) continue;
    const targets = step.fragments?.length ? step.fragments : [step.target];
    targets.filter(Boolean).forEach((target) => {
      target.dataset.curationType = String(step.type);
      if (step.stage4 && step.type === 6) target.classList.add("curation-strike");
      if (step.stage4 && color[step.type]) target.classList.add("curation-source-mark", `curation-reference-${color[step.type]}`);
    });
    if (!step.stage4 && step.type === 6) attachStrike(step);
    else if (!step.stage4 && step.chapter !== "boss" && color[step.type]) {
      const source = wrapExactPhrase(
        step.target,
        step.quote,
        `curation-source-mark curation-reference-${color[step.type]}`,
      );
      if (!source)
        step.target.classList.add(
          "curation-source-fallback",
          "curation-reference-" + color[step.type],
        );
    }
  }
  for (const step of steps.boss) {
    for (const [phrase, task, point] of bossAnnotations) {
      if (!canon(step.quote).includes(canon(phrase))) continue;
      const mark = wrapExactPhrase(
        step.target,
        phrase,
        `curation-mark curation-mark-${task}`,
        point,
      );
      if (!mark) continue;
      mark.dataset.stepId = step.id;
      const paragraph = step.target.closest('p[lang="en"]');
      if (paragraph && "ABC".includes(task)) paragraph.dataset.curationTask = task;
    }
  }
  const structurePhrases = [
    "In 1980", "During her recovery", "After returning to Hong Kong", "After six months", "Since 1990",
    "In 2021", "Thank you for your email", "Firstly", "According to the guidelines", "In addition",
    "Secondly", "However", "Since then", "Should you wish", "I would like to begin", "Although",
    "while", "Now let me turn", "Nevertheless", "There are also", "Last but not least", "The combination of",
    "We will continue", "Yours sincerely",
  ];
  $$(".curation-essay-unit", models).forEach((unit) => {
    const phrase = structurePhrases.find((candidate) => canon(unit.textContent).includes(canon(candidate))) ||
      unit.textContent.trim().split(/\s+/).slice(0, Math.min(4, unit.textContent.trim().split(/\s+/).length)).join(" ");
    wrapExactPhrase(unit, phrase, "curation-essay-structure");
  });

  const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  const blank = () => ({
    sequenceVersion: 5,
    chapter: "boss",
    positions: Object.fromEntries(chapters.map((ch) => [ch.id, 0])),
    essayPositions: { A: -1, B: -1, C: -1 },
    completed: [],
    visited: [],
    heard: [],
    bookmarks: [],
    evidence: { A: [], B: [], C: [] },
    reachedEvidence: [],
    drafts: { A: "", B: "", C: "" },
    categories: {},
    revisedClassifications: {},
    sourceStamps: {},
    detour: null,
    stage4StepId: null,
    stage4Complete: false,
    spotlight: true,
    dialogue: false,
    translation: false,
    pins: false,
    speed: 1,
    updated: Date.now(),
  });
  function sanitize(raw) {
    const n = blank();
    if (!raw || typeof raw !== "object") return n;
    if (chapters.some((ch) => ch.id === raw.chapter) && raw.chapter !== "writing") n.chapter = raw.chapter;
    for (const ch of chapters)
      n.positions[ch.id] = Math.min(
        Math.max(ch.id === "data" && Number(raw.sequenceVersion) < 5 ? 0 : Number(raw.positions?.[ch.id]) || 0, 0),
        Math.max(0, steps[ch.id].length - 1),
      );
    for (const key of ["completed", "visited", "heard", "bookmarks"])
      n[key] = [
        ...new Set(
          (Array.isArray(raw[key]) ? raw[key] : []).filter((id) =>
            allIds.has(id),
          ),
        ),
      ];
    for (const task of "ABC") {
      n.evidence[task] = [
        ...new Set(
          (Array.isArray(raw.evidence?.[task])
            ? raw.evidence[task]
            : []
          ).filter((id) => allIds.has(id)),
        ),
      ];
      n.drafts[task] =
        typeof raw.drafts?.[task] === "string"
          ? raw.drafts[task].slice(0, 30000)
          : "";
    }
    n.reachedEvidence = [...new Set((Array.isArray(raw.reachedEvidence) ? raw.reachedEvidence : []).filter((id) => allIds.has(id)))];
    const knownCategoryIds = new Set(categoryPages.map(([page]) => "category-" + page));
    if (raw.categories && typeof raw.categories === "object")
      for (const [key, value] of Object.entries(raw.categories))
        if (knownCategoryIds.has(key) && Array.isArray(value))
          n.categories[key] = [...new Set(value.filter((t) => "ABC".includes(t)))];
    if (raw.revisedClassifications && typeof raw.revisedClassifications === "object")
      for (const [key, value] of Object.entries(raw.revisedClassifications))
        if (stage4.documents.some((document) => document.id === key) && Array.isArray(value))
          n.revisedClassifications[key] = [...new Set(value.filter((t) => "ABC".includes(t)))];
    if (raw.sourceStamps && typeof raw.sourceStamps === "object")
      for (const [key, value] of Object.entries(raw.sourceStamps))
        if (stage4.documents.some((document) => document.id === key) && typeof value === "string") n.sourceStamps[key] = value.slice(0, 120);
    if (raw.detour && typeof raw.detour === "object" && allIds.has(raw.detour.originStepId) && allIds.has(raw.detour.destinationStepId))
      n.detour = { kind: raw.detour.kind === "bank" ? "bank" : "source", originStepId: raw.detour.originStepId, destinationStepId: raw.detour.destinationStepId };
    if (typeof raw.stage4StepId === "string" && allIds.has(raw.stage4StepId) && byId.get(raw.stage4StepId)?.chapter === "data") {
      n.stage4StepId = raw.stage4StepId;
      n.positions.data = byId.get(raw.stage4StepId).index;
    }
    n.stage4Complete = raw.stage4Complete === true && n.completed.includes("2022-data-final-evidence-audit");
    n.spotlight = raw.spotlight !== false;
    n.dialogue = raw.dialogue === true;
    n.translation = raw.translation === true;
    n.pins = raw.pins === true;
    n.speed = playbackRates.includes(Number(raw.speed)) ? Number(raw.speed) : 1;
    return n;
  }
  function migrateLegacy() {
    try {
      const legacy = JSON.parse(localStorage.getItem(LEGACY) || "null");
      if (!legacy || typeof legacy !== "object") return null;
      const active = /^[1-5]$/.test(legacy.activeSlot) ? legacy.activeSlot : "1";
      const slots = {};
      for (let i = 1; i <= 5; i++) {
        const old = legacy.slots?.[i];
        if (!old) continue;
        const migrated = sanitize({ ...old, sequenceVersion: 4, chapter: old.chapter === "writing" ? "data" : old.chapter });
        migrated.positions.data = 0;
        migrated.stage4StepId = null;
        migrated.stage4Complete = false;
        slots[i] = migrated;
      }
      return {
        version: VERSION,
        activeSlot: active,
        slots,
      };
    } catch {
      return null;
    }
  }
  let slots = {},
    activeSlot = "1",
    state = blank();
  try {
    let stored = JSON.parse(localStorage.getItem(STORAGE) || "null");
    if (!stored) stored = migrateLegacy();
    if (stored?.version === VERSION) {
      slots = stored.slots || {};
      activeSlot = /^[1-5]$/.test(stored.activeSlot) ? stored.activeSlot : "1";
      state = sanitize(slots[activeSlot]);
    }
  } catch {}

  const toggle = make(
    "button",
    "action-btn curation-launch",
    "✦ Super Curation",
  );
  toggle.type = "button";
  toggle.id = "curation-toggle";
  toggle.setAttribute("aria-pressed", "false");
  toggle.setAttribute("aria-controls", "curation-dock");
  $(".toolbar")?.append(toggle);
  const dock = make("aside", "curation-dock");
  dock.id = "curation-dock";
  dock.hidden = true;
  dock.setAttribute("aria-label", "Super Curation 指導卡");
  dock.innerHTML =
    '<div class="curation-top"><span class="curation-kicker">SUPER CURATION · 2022 B2</span><button type="button" id="curation-close" aria-label="離開導覽模式">×</button></div><div class="curation-actions"><button type="button" id="curation-prev">← 上一步</button><button type="button" id="curation-help">需要更多協助</button><button type="button" id="curation-next">下一步 →</button></div><div class="curation-header"><span id="curation-chapter"></span><button type="button" id="curation-bookmark" aria-label="將本步加入書籤">☆</button></div><div class="curation-jump"><div><span>跳至步驟</span><button type="button" id="curation-step-jump" aria-haspopup="dialog" aria-controls="curation-picker"></button></div><div><span>書籤</span><button type="button" id="curation-bookmark-jump" aria-haspopup="dialog" aria-controls="curation-picker">選擇書籤</button></div></div><div class="curation-task-jump" id="curation-task-jump" hidden aria-label="按任務跳至證據"><button type="button" data-task="A">Task A</button><button type="button" data-task="B">Task B</button><button type="button" data-task="C">Task C</button></div><div class="curation-legend" aria-label="資料標記顏色"><span class="color-A">A</span><span class="color-B">B</span><span class="color-C">C</span><span class="color-hint">語氣 / Type 4</span><span class="color-spare">備用</span></div><div class="curation-local-progress"><span id="curation-step-count"></span></div><div class="curation-options"><label><input type="checkbox" id="curation-spotlight"> 聚光燈</label><label><input type="checkbox" id="curation-dialogue"> Eddy 對話</label></div><div class="curation-content"><p id="curation-source"></p><h2 id="curation-title"></h2><blockquote id="curation-quote" lang="en"></blockquote><div class="curation-character" hidden><span class="curation-eddy" role="img" aria-label="Eddy"></span><span>Eddy · 導讀</span></div><div id="curation-explanation"></div><div id="curation-step-actions"></div></div><details class="curation-save"><summary>遊戲存檔 · 自動儲存 / 匯出 / 匯入</summary><div><label for="curation-slot">遊戲存檔</label><select id="curation-slot" aria-label="選擇存檔格"></select><button type="button" id="curation-save-now">儲存</button></div><div><button type="button" id="curation-export">匯出存檔</button><label class="curation-import">匯入存檔<input id="curation-import" type="file" accept="application/json,.json"></label></div><small id="curation-save-status" role="status"></small></details>';
  const stage = make("nav", "curation-stage");
  stage.id = "curation-stage";
  stage.hidden = true;
  stage.setAttribute("aria-label", "Super Curation 五個階段");
  stage.innerHTML =
    '<div class="curation-stage-line" aria-hidden="true"></div><div class="curation-stage-fill" aria-hidden="true"></div><div class="curation-stage-items"></div>';
  const bank = make("aside", "curation-bank");
  bank.id = "curation-bank";
  bank.hidden = true;
  bank.setAttribute("aria-label", "三項寫作證據庫");
  bank.innerHTML =
    '<h2>三項寫作證據庫</h2><p>紅線＝範文已使用；原文藍線＝取證。Type 6 紅線才表示不採用。</p><div id="curation-bank-groups"></div>';
  const picker = make("dialog", "curation-picker");
  picker.id = "curation-picker";
  picker.setAttribute("aria-label", "選擇導覽步驟");
  picker.innerHTML =
    '<div class="curation-picker-head"><div><small>SUPER CURATION</small><h2>選擇步驟</h2></div><button type="button" id="curation-picker-close" aria-label="關閉">×</button></div><input id="curation-picker-search" type="search" placeholder="搜尋步驟或原文…" aria-label="搜尋步驟"><div id="curation-picker-list" class="curation-picker-list"></div>';
  const masks = ["top", "left", "right", "bottom"].map((side) => {
    const m = make("div", "curation-mask curation-mask-" + side);
    m.hidden = true;
    document.body.append(m);
    return m;
  });
  const routeSvg = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg",
  );
  routeSvg.id = "curation-route-arrow";
  routeSvg.setAttribute("aria-hidden", "true");
  routeSvg.innerHTML =
    '<defs><marker id="curation-route-tip-2022" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1 1 L7 4 L1 7" fill="none" stroke="#d0282d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><path class="curation-route-path" pathLength="1" marker-end="url(#curation-route-tip-2022)"/>';
  routeSvg.hidden = true;
  const routeCallout = make("div", "curation-route-callout");
  routeCallout.hidden = true;
  routeCallout.setAttribute("aria-live", "polite");
  document.body.append(stage, dock, bank, picker, routeSvg, routeCallout);
  const nav = $(".curation-stage-items", stage);
  chapters.forEach((ch, i) => {
    const b = make("button", "curation-stage-item");
    b.type = "button";
    b.dataset.chapter = ch.id;
    if (ch.id === "writing") {
      b.disabled = true;
      b.title = "Stage 5 尚未開放；完成 Stage 4 不會顯示範文。";
      b.setAttribute("aria-label", "三篇寫作，Stage 5 尚未開放");
    }
    b.innerHTML = `<span class="curation-stage-dot">${i + 1}</span><span class="curation-stage-label">${ch.short}</span><small class="curation-stage-count"></small>`;
    nav.append(b);
  });
  const slot = $("#curation-slot");
  for (let i = 1; i <= 5; i++) {
    const o = make("option", "", `Slot ${i}`);
    o.value = String(i);
    slot.append(o);
  }
  slot.value = activeSlot;
  for (const task of "ABC") {
    const d = make("details", "curation-bank-" + task);
    d.innerHTML = `<summary><span>Task ${task}</span><strong data-count>0 句</strong></summary><ol></ol>`;
    $("#curation-bank-groups").append(d);
  }

  const fmt = (v) => {
    const n = Math.max(0, Math.floor(Number(v) || 0));
    return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
  };
  function floatingPanel(cls, title) {
    const panel = make("aside", cls);
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-label", title);
    panel.innerHTML = `<div class="${cls}-head"><strong>${title}</strong><span>拖曳移動 · 四角調整大小</span><button type="button" class="panel-close" aria-label="關閉${title}">×</button></div><div class="${cls}-body"></div>`;
    for (const c of ["nw", "ne", "sw", "se"]) {
      const h = make("span", "curation-resize-handle curation-resize-" + c);
      h.dataset.resize = c;
      h.setAttribute("aria-label", "調整視窗大小 · " + c);
      panel.append(h);
    }
    document.body.append(panel);
    return panel;
  }
  const preview = floatingPanel("curation-source-preview", "原頁取證"),
    transcript = floatingPanel(
      "curation-transcript-window",
      "錄音稿 · 自由捲動",
    );
  preview.id = "curation-source-preview";
  transcript.id = "curation-transcript-window";
  $(".curation-source-preview-head span", preview).textContent =
    "拖曳移動 · 四角調整大小 · 藍線：已用於範文";
  const translate = make("button", "curation-transcript-translate", "中文對照");
  translate.type = "button";
  translate.setAttribute("aria-pressed", "false");
  $(".curation-transcript-window-head span", transcript).before(translate);
  const transcriptBody = $(".curation-transcript-window-body", transcript);
  let manualTranscriptUntil = 0;
  for (const eventName of ["wheel", "touchstart", "pointerdown"])
    transcriptBody.addEventListener(
      eventName,
      () => (manualTranscriptUntil = Date.now() + 8000),
      { passive: true },
    );
  let transcriptSection = "";
  let transcriptSectionBody = null;
  officialTranscript.forEach((line, i) => {
    if (line.section !== transcriptSection) {
      transcriptSection = line.section;
      const section = make("section", "curation-transcript-section");
      section.dataset.section = line.section;
      section.append(make("h3", "", line.section));
      transcriptSectionBody = make("div", "curation-transcript-section-body");
      section.append(transcriptSectionBody);
      transcriptBody.append(section);
    }
    const transcriptKind = line.type >= 1 && line.type <= 3 ? "ABC"[line.type - 1] : line.type === 6 ? "strike" : "hint";
    const row = make("p", `curation-transcript-sentence curation-transcript-${transcriptKind}`);
    row.dataset.transcriptIndex = String(i);
    row.dataset.transcriptId = line.id;
    row.dataset.curationType = String(line.type);
    const speaker = make("strong", "curation-transcript-speaker", line.speaker + ": "),
      copy = make("span", "curation-transcript-copy", line.text),
      translation = make("span", "translation", line.translation);
    row.append(speaker, copy, translation);
    if (line.type === 6) {
      const ink = make("span", "curation-pen-line");
      while (copy.firstChild) ink.append(copy.firstChild);
      copy.append(ink);
    }
    transcriptSectionBody.append(row);
  });
  steps.podcast
    .filter((step) => step.transcript)
    .forEach((step) => {
      step.target = $(`[data-transcript-id="${step.line.id}"]`, transcript) || audio;
    });
  translate.addEventListener("click", () => {
    state.translation = !state.translation;
    transcript.classList.toggle("show-translation", state.translation);
    translate.setAttribute("aria-pressed", String(state.translation));
    translate.textContent = state.translation ? "隱藏中文" : "中文對照";
    persist();
  });
  function fitPanel(panel) {
    if (panel.hidden) return;
    const r = panel.getBoundingClientRect(),
      width = Math.min(Math.max(300, r.width), innerWidth - 8),
      height = Math.min(Math.max(180, r.height), innerHeight - 8),
      left = Math.max(4, Math.min(r.left, innerWidth - width - 4)),
      top = Math.max(4, Math.min(r.top, innerHeight - height - 4));
    Object.assign(panel.style, {
      left: left + "px",
      top: top + "px",
      width: width + "px",
      height: height + "px",
      right: "auto",
    });
  }
  for (const panel of [preview, transcript]) {
    let op = null;
    panel.addEventListener("pointerdown", (e) => {
      const corner = e.target.dataset.resize,
        head = e.target.closest('[class$="-head"]');
      if ((!corner && !head) || e.target.closest("button,input,select")) return;
      e.preventDefault();
      const r = panel.getBoundingClientRect();
      op = {
        corner,
        move: !!head,
        x: e.clientX,
        y: e.clientY,
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
      };
      panel.dataset.moved = "true";
      panel.setPointerCapture(e.pointerId);
    });
    panel.addEventListener("pointermove", (e) => {
      if (!op) return;
      const dx = e.clientX - op.x,
        dy = e.clientY - op.y;
      let { left, top, width, height } = op;
      if (op.move) {
        left += dx;
        top += dy;
      } else {
        if (op.corner.includes("w")) {
          left += dx;
          width -= dx;
        } else width += dx;
        if (op.corner.includes("n")) {
          top += dy;
          height -= dy;
        } else height += dy;
        width = Math.max(300, width);
        height = Math.max(180, height);
      }
      width = Math.min(width, innerWidth - 8);
      height = Math.min(height, innerHeight - 8);
      left = Math.max(4, Math.min(left, innerWidth - width - 4));
      top = Math.max(4, Math.min(top, innerHeight - height - 4));
      Object.assign(panel.style, {
        left: left + "px",
        top: top + "px",
        width: width + "px",
        height: height + "px",
        right: "auto",
      });
    });
    panel.addEventListener("pointerup", () => (op = null));
    panel.addEventListener("lostpointercapture", () => (op = null));
    $(".panel-close", panel).addEventListener(
      "click",
      () => (panel.hidden = true),
    );
  }
  const player = make("div", "curation-player");
  player.id = "curation-player";
  player.hidden = true;
  player.innerHTML =
    '<span class="curation-player-title">Wish You Were Here · Podcast</span><button type="button" class="curation-player-play" aria-label="播放錄音">▶</button><button type="button" class="curation-player-pins-toggle" aria-pressed="false" aria-controls="curation-player-pins">顯示停頓點</button><span class="curation-player-timeline"><input class="curation-player-seek" type="range" min="0" max="' +
    data.podcast.duration +
    '" step="0.1" value="0" aria-label="錄音進度"><span class="curation-player-pins" id="curation-player-pins" hidden></span></span><output class="curation-player-time">0:00 / 7:25</output><label class="curation-player-speed">速度 <select aria-label="播放速度"></select></label>';
  document.body.append(player);
  const speed = $("select", player);
  playbackRates.forEach((rate) => {
    const o = make("option", "", rate + "×");
    o.value = String(rate);
    speed.append(o);
  });
  data.podcast.cues.forEach((cue, i) => {
    const pin = make("span", "curation-player-pin");
    pin.dataset.cueId = cue.id;
    pin.style.left = (cue.at / data.podcast.duration) * 100 + "%";
    pin.setAttribute("role", "img");
    pin.setAttribute(
      "aria-label",
      i + 1 + ". " + cue.heading + " · " + fmt(cue.at),
    );
    pin.title = pin.getAttribute("aria-label");
    $(".curation-player-pins", player).append(pin);
  });
  const mirrors = new Map();
  for (const field of Object.values(noteFields)) {
    const frame = make("div", "curation-note-ink-frame"),
      mirror = make("div", "curation-note-ink-layer");
    mirror.setAttribute("aria-hidden", "true");
    field.parentNode.insertBefore(frame, field);
    frame.append(field, mirror);
    mirrors.set(field.dataset.note, { field, mirror });
    field.addEventListener("input", refreshMirrors);
  }
  const sameNote = (a, b) => canon(a) === canon(b);
  function refreshMirrors() {
    for (const [id, { field, mirror }] of mirrors) {
      mirror.replaceChildren();
      for (const line of field.value.split("\n")) {
        const row = make("div", "curation-note-ink-row"),
          cue = data.podcast.cues.find(
            (c) => c.field === id && sameNote(c.note, line),
          );
        if (cue && usedSources().has("cue-" + cue.id))
          row.append(make("span", "curation-note-ink-used", line || " "));
        else row.textContent = line || "\u00a0";
        mirror.append(row);
      }
    }
  }
  let open = false,
    lastStep = "",
    playbackCue = null,
    boundarySeekTarget = null,
    noteTimer = null,
    noteTyping = false;
  const current = () => steps[state.chapter][state.positions[state.chapter]];
  function persist(message = "已保存在這部裝置") {
    state.updated = Date.now();
    slots[activeSlot] = state;
    try {
      localStorage.setItem(
        STORAGE,
        JSON.stringify({ version: VERSION, activeSlot, slots }),
      );
      $("#curation-save-status").textContent =
        "儲存格 " + activeSlot + " · " + message;
    } catch {
      $("#curation-save-status").textContent = "儲存失敗，請匯出存檔。";
    }
  }
  const bankTask = (s) =>
      s?.stage4 ? (s.addToBank ? s.bankTask : null) : s?.bankTask || (s?.type >= 1 && s?.type <= 3 ? taskOf(s.type) : null),
    usedSources = () =>
      new Set(
        steps.writing
          .filter(
            (s) =>
              s.essaySource &&
              s.index <= state.positions.writing &&
              state.chapter === "writing",
          )
          .map((s) => s.source?.id)
          .filter(Boolean),
      );
  async function flyToBank(step) {
    const task = bankTask(step);
    if (!task || state.evidence[task].includes(step.id)) return;
    if (!reduced() && step.target?.getBoundingClientRect) {
      const a = step.target.getBoundingClientRect(),
        b = $(".curation-bank-" + task + " summary").getBoundingClientRect();
      if (a.width && b.width) {
        const f = make(
          "div",
          "curation-flying curation-flying-" + task,
          step.quote,
        );
        document.body.append(f);
        Object.assign(f.style, {
          left: a.left + "px",
          top: a.top + "px",
          width: Math.min(a.width, 420) + "px",
        });
        await new Promise((r) => {
          requestAnimationFrame(() => {
            f.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(.3)`;
            f.style.opacity = "0";
          });
          setTimeout(r, 700);
        });
        f.remove();
      }
    }
    state.evidence[task].push(step.id);
    if (!state.reachedEvidence.includes(step.id)) state.reachedEvidence.push(step.id);
    persist();
  }
  function visibleEvidence(task) {
    const currentChapter = chapters.findIndex((ch) => ch.id === state.chapter);
    return state.evidence[task].filter((id) => {
      const s = byId.get(id),
        sourceChapter = chapters.findIndex((ch) => ch.id === s?.chapter);
      return (
        sourceChapter >= 0 &&
        (sourceChapter < currentChapter ||
          (sourceChapter === currentChapter &&
            s.index < state.positions[state.chapter]))
      );
    });
  }
  function renderBank() {
    const used = usedSources();
    const currentUse = current()?.essaySource ? current().source?.id : null;
    for (const task of "ABC") {
      const group = $(".curation-bank-" + task),
        list = $("ol", group);
      list.replaceChildren();
      for (const id of visibleEvidence(task)) {
        const s = byId.get(id);
        if (!s) continue;
        const li = make("li");
        if (used.has(id)) li.classList.add("curation-bank-used");
        if (id === currentUse) li.classList.add("curation-bank-used-new");
        const b = make("button");
        b.append(make("span", "curation-bank-ink", s.quote));
        b.addEventListener("click", () => {
          const origin = current();
          state.detour = { kind: "bank", originStepId: origin.id, destinationStepId: s.id };
          state.chapter = s.chapter;
          state.positions[s.chapter] = s.index;
          render();
        });
        li.append(
          b,
          make("small", "", s.transcript ? "Podcast" : "Data File " + s.page),
        );
        list.append(li);
      }
      $("[data-count]", group).textContent = list.children.length + " 句";
    }
  }
  function syncMarks() {
    for (const chapter of ["boss", "data"]) {
      const cutoff =
        chapters.findIndex((ch) => ch.id === state.chapter) <
        chapters.findIndex((ch) => ch.id === chapter)
          ? -1
          : chapters.findIndex((ch) => ch.id === state.chapter) >
              chapters.findIndex((ch) => ch.id === chapter)
            ? steps[chapter].length - 1
            : state.positions[chapter];
      const revealByTarget = new Map();
      for (const step of steps[chapter]) {
        const targets = step.fragments?.length ? step.fragments : [step.target];
        for (const target of targets.filter(Boolean))
          revealByTarget.set(target, (revealByTarget.get(target) || false) || step.index <= cutoff);
      }
      for (const [target, revealed] of revealByTarget) {
        if (!target.matches?.(".sentence-item,.curation-visual-item,.curation-stage4-fragment")) continue;
        target.classList.toggle("is-revealed", revealed);
        $$(".curation-mark,.curation-source-mark", target).forEach((mark) => mark.classList.toggle("is-revealed", revealed));
      }
    }
    $$('#page-4 [data-curation-task]').forEach((paragraph) =>
      paragraph.classList.toggle(
        "curation-task-revealed",
        !!$(".curation-mark.is-revealed", paragraph),
      ),
    );
  }
  function syncFileStamps() {
    for (const [page, , defaults] of categoryPages) {
      const header = $("#page-" + page + " header");
      if (!header) continue;
      let holder = $(".curation-file-stamps", header);
      if (!holder) {
        holder = make("div", "curation-file-stamps");
        header.prepend(holder);
      }
      const step = steps.categorize.find((s) => s.page === page),
        visible =
          chapters.findIndex((ch) => ch.id === state.chapter) > 1 ||
          (state.chapter === "categorize" &&
            step.index <= state.positions.categorize),
        reachedSourceIds = new Set(
          state.chapter === "data"
            ? steps.data.filter((item) => item.stage4 && !item.finalAudit && item.page === page && item.index <= state.positions.data).map((item) => item.sourceId)
            : [],
        ),
        confirmedTasks = [...new Set([...reachedSourceIds].flatMap((sourceId) => stage4.documents.find((document) => document.id === sourceId)?.tasks || []))],
        tasks = visible ? (confirmedTasks.length ? confirmedTasks : state.categories[step.id] || defaults) : [],
        stamps = tasks.map((task) => {
          const confirmed = confirmedTasks.includes(task);
          const stamp = make(
            "span",
            "curation-file-stamp curation-file-stamp-" + task + (confirmed ? " is-confirmed" : " is-provisional"),
            task + (confirmed ? " 已確認" : " 暫定"),
          );
          stamp.setAttribute("role", "img");
          stamp.setAttribute("aria-label", (confirmed ? "已確認" : "暫定") + "來源關係：Task " + task);
          return stamp;
        });
      holder.replaceChildren(...stamps);
      header.classList.toggle("curation-has-file-stamps", tasks.length > 0);
    }
  }
  function syncNotes() {
    if (noteTyping) return;
    for (const id of Object.keys(noteFields)) {
      const field = noteFields[id],
        authored = field.value
          .split("\n")
          .filter(
            (line) =>
              !data.podcast.cues.some(
                (c) => c.field === id && sameNote(c.note, line),
              ),
          ),
        generated = data.podcast.cues
          .filter(
            (c) =>
              c.field === id &&
              state.heard.includes("cue-" + c.id) &&
              c.at <= audio.currentTime + 0.15,
          )
          .map((c) => c.note),
        value = [...authored, ...generated].filter(Boolean).join("\n");
      if (field.value !== value) {
        field.value = value;
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
  }
  function writeCue(step) {
    const cue = step.cue,
      field = cue.field ? fieldFor(cue.field) : null;
    if (
      !field ||
      !cue.note ||
      field.value.split("\n").some((line) => sameNote(line, cue.note))
    )
      return;
    const prefix = field.value.trimEnd() ? field.value.trimEnd() + "\n" : "",
      finish = () => {
        field.value = prefix + cue.note;
        field.dispatchEvent(new Event("input", { bubbles: true }));
        noteTyping = false;
        $("#curation-next").disabled = false;
      };
    if (reduced()) {
      finish();
      return;
    }
    noteTyping = true;
    let n = 0;
    clearInterval(noteTimer);
    noteTimer = setInterval(() => {
      n = Math.min(cue.note.length, n + 3);
      field.value = prefix + cue.note.slice(0, n);
      field.dispatchEvent(new Event("input", { bubbles: true }));
      if (n >= cue.note.length) {
        clearInterval(noteTimer);
        finish();
      }
    }, 24);
  }
  function completeCue(step) {
    if (!state.heard.includes(step.id)) state.heard.push(step.id);
    audio.pause();
    boundarySeekTarget = step.cue.at;
    audio.currentTime = step.cue.at;
    setTimeout(() => {
      if (boundarySeekTarget === step.cue.at) boundarySeekTarget = null;
    }, 1000);
    playbackCue = null;
    writeCue(step);
    syncNotes();
    persist();
    render(false, true);
  }
  function playToCue(step, replay = false) {
    if (!step?.cue) return;
    const start = () => {
      audio.currentTime = replay
        ? step.cue.from
        : Math.max(
            step.cue.from,
            Math.min(audio.currentTime, step.cue.at - 0.05),
          );
      playbackCue = step.cue;
      $("#curation-next").disabled = true;
      audio
        .play()
        .catch(
          () =>
            ($("#curation-save-status").textContent = "錄音未能播放，請重試。"),
        );
    };
    if (audio.readyState >= 1) start();
    else {
      audio.addEventListener("loadedmetadata", start, { once: true });
      audio.load();
    }
  }
  function syncPlayer() {
    const play = $(".curation-player-play", player);
    play.textContent = audio.paused ? "▶" : "❚❚";
    play.setAttribute("aria-label", audio.paused ? "播放錄音" : "暫停錄音");
    $(".curation-player-seek", player).value = String(audio.currentTime || 0);
    $(".curation-player-time", player).textContent =
      fmt(audio.currentTime) +
      " / " +
      fmt(audio.duration || data.podcast.duration);
    speed.value = String(audio.playbackRate);
    $$(".curation-player-pin", player).forEach((pin) =>
      pin.classList.toggle(
        "is-heard",
        state.heard.includes("cue-" + pin.dataset.cueId),
      ),
    );
    let latest = null;
    $$(".curation-transcript-sentence", transcript).forEach((row, i) => {
      const revealed =
        (officialTranscript[i]?.end || Infinity) <=
        audio.currentTime + 0.12;
      row.classList.toggle("is-revealed", revealed);
      if (revealed) latest = row;
    });
    if (latest && !audio.paused && Date.now() > manualTranscriptUntil) {
      const top = latest.offsetTop - transcriptBody.clientHeight * 0.45;
      if (Math.abs(transcriptBody.scrollTop - top) > 18)
        transcriptBody.scrollTo({
          top: Math.max(0, top),
          behavior: reduced() ? "instant" : "smooth",
        });
    }
  }
  function positionPodcastPanels() {
    if (player.hidden) return;
    const stageRect = stage.getBoundingClientRect(),
      narrow = innerWidth < 1100,
      left = narrow ? 8 : Math.max(8, dock.getBoundingClientRect().right + 12),
      right = narrow
        ? 8
        : Math.max(8, innerWidth - bank.getBoundingClientRect().left + 12),
      top = narrow
        ? Math.max(
            stageRect.bottom + 8,
            bank.getBoundingClientRect().bottom + 8,
          )
        : stageRect.bottom + 8;
    Object.assign(player.style, {
      top: Math.ceil(top) + "px",
      left: left + "px",
      right: right + "px",
    });
    if (!transcript.dataset.moved) {
      const transcriptTop = Math.ceil(
        top + player.getBoundingClientRect().height + 10,
      );
      transcript.style.top = transcriptTop + "px";
      transcript.style.right = narrow ? "8px" : "18px";
      transcript.style.left = "auto";
      if (innerWidth <= 620) {
        const dockTop = dock.getBoundingClientRect().top,
          maxHeight = Math.max(180, dockTop - transcriptTop - 10);
        transcript.style.height = Math.min(220, maxHeight) + "px";
      }
    }
  }
  function focusPodcastNoteSheet() {
    const sheet = $("#page-3 .conference-notes") || $("#page-3 .notes-form-body") || $("#page-3");
    if (!sheet) return;
    const page = sheet.closest(".paper-page");
    if (page?.hidden) $('[data-filter="' + page.dataset.kind + '"]')?.click();
    requestAnimationFrame(() => {
      const stageBottom = stage.hidden ? 0 : stage.getBoundingClientRect().bottom,
        top = sheet.getBoundingClientRect().top + scrollY - stageBottom - 16;
      scrollTo({ top: Math.max(0, top), behavior: reduced() ? "instant" : "smooth" });
    });
  }
  audio.addEventListener("play", () => {
    if (!playbackCue)
      playbackCue =
        data.podcast.cues.find((c) => c.at > audio.currentTime + 0.05) || null;
    syncPlayer();
  });
  audio.addEventListener("pause", syncPlayer);
  audio.addEventListener("ratechange", syncPlayer);
  audio.addEventListener("loadedmetadata", syncPlayer);
  audio.addEventListener("timeupdate", () => {
    syncPlayer();
    if (
      open &&
      state.chapter === "podcast" &&
      !audio.paused &&
      playbackCue &&
      audio.currentTime >= playbackCue.at - 0.08
    ) {
      const s = steps.podcast.find((x) => x.id === "cue-" + playbackCue.id);
      if (s) {
        state.positions.podcast = s.index;
        completeCue(s);
      }
    }
  });
  let seekOrigin = 0;
  audio.addEventListener("seeking", () => {
    seekOrigin = Number(audio.dataset.lastStableTime || audio.currentTime || 0);
  });
  audio.addEventListener("seeked", () => {
    const destination = audio.currentTime;
    if (
      boundarySeekTarget !== null &&
      Math.abs(destination - boundarySeekTarget) < 0.2
    ) {
      boundarySeekTarget = null;
      audio.dataset.lastStableTime = String(destination);
      return;
    }
    boundarySeekTarget = null;
    const reached = new Set(
        data.podcast.cues
          .filter((cue) => cue.at <= destination + 0.06)
          .map((cue) => "cue-" + cue.id),
      ),
      cueIds = new Set(data.podcast.cues.map((cue) => "cue-" + cue.id));
    state.heard = [
      ...state.heard.filter((id) => !cueIds.has(id)),
      ...reached,
    ];
    state.completed = [
      ...state.completed.filter((id) => !cueIds.has(id)),
      ...reached,
    ];
    playbackCue =
      data.podcast.cues.find((cue) => cue.at > destination + 0.05) || null;
    const transcriptStep = steps.podcast.findLast(
      (step) => step.transcript && step.line.end <= destination + 0.12,
    );
    if (transcriptStep) state.positions.podcast = transcriptStep.index;
    syncNotes();
    syncPlayer();
    persist();
    if (open) render(false, true);
  });
  audio.addEventListener("timeupdate", () => {
    if (!audio.seeking) audio.dataset.lastStableTime = String(audio.currentTime || 0);
  });
  function updateRoute() {
    const s = current(),
      route = s?.route;
    if (!open || !route || !s.target?.isConnected) {
      routeSvg.hidden = true;
      routeCallout.hidden = true;
      return;
    }
    const r = s.target.getBoundingClientRect();
    if (r.bottom < 140 || r.top > innerHeight - 80) {
      routeSvg.hidden = true;
      routeCallout.hidden = true;
      return;
    }
    const faded = !!s.routeReturn;
    routeSvg.hidden = false;
    routeCallout.hidden = false;
    routeSvg.classList.toggle("is-faded", faded);
    routeCallout.classList.toggle("is-faded", faded);
    routeSvg.dataset.direction = s.routeVisit ? "visit" : s.routeReturn ? "return" : "source";
    routeSvg.setAttribute("viewBox", "0 0 " + innerWidth + " " + innerHeight);
    routeCallout.replaceChildren(
      make("strong", "", `第 ${route.page} 頁`),
      make("span", "", route.name),
    );
    const x = Math.min(
        innerWidth - 240,
        Math.max(
          innerWidth < 700 ? 12 : dock.getBoundingClientRect().right + 15,
          r.right + 45,
        ),
      ),
      y = Math.min(innerHeight - 90, Math.max(155, r.top));
    Object.assign(routeCallout.style, { left: x + "px", top: y + "px" });
    const startX = r.right + 4;
    const startY = r.top + Math.min(r.height / 2, 25);
    const endX = x - 5;
    const endY = y + 20;
    const path = s.routeReturn
      ? `M ${endX} ${endY} C ${x - 20} ${y + 20}, ${r.right + 25} ${r.top}, ${startX} ${startY}`
      : `M ${startX} ${startY} C ${r.right + 25} ${r.top}, ${x - 20} ${y + 20}, ${endX} ${endY}`;
    $(".curation-route-path", routeSvg).setAttribute("d", path);
  }
  const maskRect = (m, t, l, w, h) =>
    Object.assign(m.style, {
      top: Math.max(0, t) + "px",
      left: Math.max(0, l) + "px",
      width: Math.max(0, w) + "px",
      height: Math.max(0, h) + "px",
    });
  function spotlight() {
    updateRoute();
    const s = current(),
      target = s?.target;
    if (
      !open ||
      !state.spotlight ||
      !target?.isConnected ||
      ["podcast", "writing"].includes(s.chapter)
    ) {
      masks.forEach((m) => (m.hidden = true));
      return;
    }
    const r = target.getBoundingClientRect();
    if (!r.width || !r.height) {
      masks.forEach((m) => (m.hidden = true));
      return;
    }
    const p = 9,
      l = Math.max(0, r.left - p),
      t = Math.max(0, r.top - p),
      right = Math.min(innerWidth, r.right + p),
      bottom = Math.min(innerHeight, r.bottom + p);
    masks.forEach((m) => (m.hidden = false));
    maskRect(masks[0], 0, 0, innerWidth, t);
    maskRect(masks[1], t, 0, l, bottom - t);
    maskRect(masks[2], t, right, innerWidth - right, bottom - t);
    maskRect(masks[3], bottom, 0, innerWidth, innerHeight - bottom);
  }
  function focusStep(s) {
    if (s.transcript) {
      const row = $(
        '[data-transcript-index="' + s.transcriptIndex + '"]',
        transcript,
      );
      if (row)
        transcriptBody.scrollTo({
          top: row.offsetTop - 50,
          behavior: reduced() ? "instant" : "smooth",
        });
      return;
    }
    const page = s.target?.closest(".paper-page");
    if (page?.hidden) $('[data-filter="' + page.dataset.kind + '"]')?.click();
    if (s.target) {
      const rect = s.target.getBoundingClientRect();
      const stageBottom = stage.hidden ? 0 : stage.getBoundingClientRect().bottom;
      const desiredTop = s.transcript
        ? stageBottom + 24
        : innerWidth <= 620
          ? stageBottom + 16
          : s.route
            ? stageBottom + 56
            : Math.max(stageBottom + 28, (innerHeight - rect.height) * 0.48);
      window.scrollBy({
        top: rect.top - desiredTop,
        behavior: reduced() || s.route ? "instant" : "smooth",
      });
    }
    requestAnimationFrame(spotlight);
  }
  function showPreview(s) {
    if (!s?.essaySource || !s.source?.target) {
      preview.hidden = true;
      return;
    }
    const page = s.source.target.closest(".paper-page"),
      sourceTargets = page ? $$(".sentence-item,.curation-visual-item", page) : [],
      sourceIndex = sourceTargets.indexOf(s.source.target),
      copy = page?.cloneNode(true);
    if (!copy) return;
    copy.removeAttribute("id");
    copy.hidden = false;
    $$("[id]", copy).forEach((n) => n.removeAttribute("id"));
    const copiedTarget = sourceIndex >= 0 ? $$(".sentence-item,.curation-visual-item", copy)[sourceIndex] : null;
    if (copiedTarget) {
      copiedTarget.classList.add("curation-essay-source-used", "curation-essay-source-new");
      const ink = make("span", "curation-navy-ink");
      while (copiedTarget.firstChild) ink.append(copiedTarget.firstChild);
      copiedTarget.append(ink);
    }
    copy.setAttribute("inert", "");
    $(".curation-source-preview-body", preview).replaceChildren(copy);
    preview.hidden = false;
    preview.dataset.sourceId = s.source.id;
    requestAnimationFrame(() => {
      if (!copiedTarget || preview.hidden) return;
      const a = copiedTarget.getBoundingClientRect();
      const b = $(".curation-source-preview-body", preview).getBoundingClientRect();
      $(".curation-source-preview-body", preview).scrollTop += a.top - b.top - 80;
    });
  }
  function explain(s) {
    const box = $("#curation-explanation"),
      actions = $("#curation-step-actions");
    box.replaceChildren();
    actions.replaceChildren();
    const add = (text, cls = "") => box.append(make("p", cls, text));
    const addRecordGuidance = (step) => {
      if (step.translation) add(step.translation, "curation-unit-translation");
      add(unitExplanation(step), "curation-process");
      const prompts = make("ol", "curation-approved-prompts");
      for (const prompt of (step.prompts || []).slice(0, 4)) {
        const item = make("li", "curation-approved-prompt");
        item.append(make("strong", "", prompt.label + "："), document.createTextNode(prompt.text));
        prompts.append(item);
      }
      if (prompts.children.length === 4) box.append(prompts);
      const status = make("p", "curation-answer-status", "答案狀態：" + (step.answerStatus || "route-only"));
      box.append(status);
    };
    if (s.routeVisit) {
      add(
        "跟紅箭頭到第 " +
          s.route.page +
          " 頁，先辨認「" +
          s.route.name +
          "」。下一步會回到原句。",
        "curation-process",
      );
    } else if (s.routeReturn) {
      add(
        "已回到剛才的來源線索。保留路線關係，按原次序繼續閱讀。",
        "curation-process",
      );
    } else if (s.chapter === "boss") {
      add(
        "逐句拆解上司指示：先辨認成品、讀者、內容要求和指定來源。",
        "curation-process",
      );
      addRecordGuidance(s);
      if (s.route) add("這句指定來源。紅箭頭保留跨頁關係。", "curation-result");
    } else if (s.chapter === "categorize") {
      add(s.note, "curation-process");
      add("先作暫定標記；逐句閱讀或聆聽出現更新時再修正。");
    } else if (s.cue) {
      add(
        "從 " +
          fmt(s.cue.from) +
          " 連續播放到 " +
          fmt(s.cue.at) +
          "；到答案邊界才自動暫停並寫入原卷欄位。",
        "curation-process",
      );
      add(s.cue.help || s.cue.note);
      const b = make("button", "curation-small", "↻ 重聽本段");
      b.addEventListener("click", () => playToCue(s, true));
      actions.append(b);
    } else if (s.transcript) {
      add(
        "完整錄音稿逐句複習。主要分類：Type " + s.type + "。",
        "curation-process",
      );
      addRecordGuidance(s);
    } else if (s.chapter === "data") {
      addRecordGuidance(s);
      if (s.route) add("跨頁核對：" + s.route.name + "。", "curation-result");
      if (s.finalAudit) add("Stage 5 仍然鎖定；本步不會顯示範文或完整答案。", "curation-result");
    } else if (s.essay) {
      if (s.essaySource) {
        add(
          "在可移動的原頁視窗核對這句使用的證據。證據庫紅線表示已使用，不是淘汰。",
          "curation-process",
        );
        add(s.why);
      } else if (s.essayReturn) {
        add("返回範文，把原始意思與句子功能對照。", "curation-process");
        add(s.why);
      } else {
        add(s.why, "curation-process");
        add("來源：" + s.sourceLabel);
      }
    } else {
      add("先獨立完成這一步，再查看範文。", "curation-process");
      const area = make("textarea", "curation-draft");
      area.rows = s.order === 2 ? 10 : 5;
      area.value = state.drafts[s.task];
      area.placeholder = "Task " + s.task + " 草稿…";
      area.addEventListener("input", () => {
        state.drafts[s.task] = area.value;
        persist();
      });
      actions.append(area);
    }
    if (state.detour?.kind === "bank" && state.detour.destinationStepId === s.id) {
      const origin = byId.get(state.detour.originStepId);
      if (origin) {
        const back = make("button", "curation-small", "↩ 返回原來步驟");
        back.setAttribute("aria-label", "返回證據庫跳轉前的步驟");
        back.addEventListener("click", () => {
          state.chapter = origin.chapter;
          state.positions[origin.chapter] = origin.index;
          state.detour = null;
          render();
        });
        actions.append(back);
      }
    }
  }
  function render(focus = true, preserveAudio = false) {
    if (!open) return;
    const s = current();
    if (!s) return;
    if (lastStep !== s.id && !preserveAudio) audio.pause();
    lastStep = s.id;
    if (!state.visited.includes(s.id)) state.visited.push(s.id);
    if (s.chapter === "data") {
      state.stage4StepId = s.id;
      if (s.sourceId) {
        const documentRecord = stage4.documents.find((document) => document.id === s.sourceId);
        if (documentRecord) {
          state.sourceStamps[s.sourceId] = s.sourceStamp || documentRecord.revised;
          state.revisedClassifications[s.sourceId] = [...documentRecord.tasks];
        }
      }
    }
    const ci = chapters.findIndex((ch) => ch.id === state.chapter);
    $$("#curation-stage [data-chapter]").forEach((b, i) => {
      const active = i === ci,
        done = steps[chapters[i].id].every((x) =>
          state.completed.includes(x.id),
        );
      b.classList.toggle("active", active);
      b.classList.toggle("done", done);
      b.setAttribute("aria-current", active ? "step" : "false");
      $(".curation-stage-dot", b).textContent = done ? "✓" : String(i + 1);
      $(".curation-stage-count", b).textContent = active
        ? `${s.index + 1}/${steps[state.chapter].length}`
        : done
          ? "完成"
          : "";
    });
    $(".curation-stage-fill").style.width = ci * 20 + "%";
    $("#curation-chapter").textContent = chapters[ci].description;
    $("#curation-step-jump").textContent =
      `${s.index + 1} / ${steps[state.chapter].length} · ${s.quote.slice(0, 31)}${s.quote.length > 31 ? "…" : ""}　⌄`;
    $("#curation-bookmark-jump").textContent = state.bookmarks.length
      ? state.bookmarks.length + " 個書籤　⌄"
      : "選擇書籤　⌄";
    $("#curation-step-count").textContent =
      `${s.index + 1} / ${steps[state.chapter].length} · ${state.completed.filter((id) => steps[state.chapter].some((x) => x.id === id)).length} 已完成`;
    $("#curation-source").textContent = s.cue
      ? "聆聽筆記表 · Podcast"
      : s.transcript
        ? "同步錄音稿"
        : s.essaySource
          ? "範文取證 · 原頁"
          : s.essay
            ? "參考範文"
            : s.page
              ? (s.sourceId ? (stage4.documents.find((document) => document.id === s.sourceId)?.title || "Data File") + " · 第 " + s.page + " 頁" : "Data File 第 " + s.page + " 頁")
              : "寫作練習";
    $("#curation-title").textContent = s.title;
    $("#curation-quote").textContent = s.quote;
    $("#curation-quote").hidden = s.chapter === "categorize" || !!s.sourceJump;
    const bookmarked = state.bookmarks.includes(s.id),
      bookmark = $("#curation-bookmark");
    bookmark.textContent = bookmarked ? "★" : "☆";
    bookmark.setAttribute("aria-pressed", String(bookmarked));
    $("#curation-prev").disabled = s.index === 0;
    const podcastComplete =
      s.chapter === "podcast" &&
      s.index === steps.podcast.length - 1 &&
      state.completed.includes(s.id),
      dataComplete = s.chapter === "data" && s.finalAudit && state.stage4Complete;
    $("#curation-next").disabled =
      !!(s.cue && !state.heard.includes(s.id)) || noteTyping || podcastComplete || dataComplete;
    $("#curation-next").textContent =
      dataComplete
        ? "Stage 4 已完成 ✓"
        : podcastComplete
        ? "本章已完成 ✓"
        : s.index === steps[state.chapter].length - 1
        ? ci === 4
          ? "返回第一章 ↺"
          : "完成本章 ✓"
        : "下一步 →";
    $("#curation-spotlight").checked = state.spotlight;
    $("#curation-dialogue").checked = state.dialogue;
    dock.classList.toggle("dialogue", state.dialogue);
    $$(".curation-target").forEach((n) => {
      n.classList.remove("curation-target");
      delete n.dataset.curationCurrent;
    });
    if (s.target && s.chapter !== "podcast") {
      const activeTargets = s.fragments?.length ? s.fragments : [s.target];
      activeTargets.forEach((target) => {
        target.classList.add("curation-target");
        target.dataset.curationCurrent = s.task || (s.type === 4 ? "type-4" : "neutral");
      });
    }
    const taskJump = $("#curation-task-jump");
    taskJump.hidden = !["data", "writing"].includes(s.chapter);
    $$("button", taskJump).forEach((button) =>
      button.classList.toggle("active", button.dataset.task === s.task),
    );
    $$(".curation-essay-unit", models).forEach((unit) => {
      const step = steps.writing.find((item) => item.essay && !item.essaySource && !item.essayReturn && item.target === unit);
      const reached = !!step && state.chapter === "writing" && step.index <= state.positions.writing;
      unit.classList.toggle("is-revealed", reached);
      unit.classList.toggle("is-current", step === s);
    });
    syncMarks();
    syncFileStamps();
    explain(s);
    renderBank();
    showPreview(s);
    refreshMirrors();
    const podcast = state.chapter === "podcast";
    player.hidden = !podcast;
    transcript.hidden = !podcast;
    document.body.classList.toggle("curation-podcast-active", podcast);
    if (podcast) {
      transcript.classList.toggle("show-translation", state.translation);
      translate.setAttribute("aria-pressed", String(state.translation));
      translate.textContent = state.translation ? "隱藏中文" : "中文對照";
      const pins = $(".curation-player-pins", player);
      pins.hidden = !state.pins;
      $(".curation-player-pins-toggle", player).textContent = state.pins
        ? "隱藏停頓點"
        : "顯示停頓點";
      $(".curation-player-pins-toggle", player).setAttribute(
        "aria-pressed",
        String(state.pins),
      );
      audio.playbackRate = state.speed;
      speed.value = String(state.speed);
      syncPlayer();
      positionPodcastPanels();
    }
    if (focus) focusStep(s);
    else spotlight();
    persist();
  }
  function setOpen(v) {
    open = v;
    stage.hidden = !v;
    dock.hidden = !v;
    bank.hidden = !v;
    document.body.classList.toggle("curation-active", v);
    toggle.setAttribute("aria-pressed", String(v));
    toggle.textContent = v ? "✦ 離開 Curation" : "✦ Super Curation";
    if (v) render();
    else {
      audio.pause();
      player.hidden = true;
      transcript.hidden = true;
      preview.hidden = true;
      routeSvg.hidden = true;
      routeCallout.hidden = true;
      masks.forEach((m) => (m.hidden = true));
    }
  }
  const go = (i) => {
    state.positions[state.chapter] = Math.min(
      Math.max(i, 0),
      steps[state.chapter].length - 1,
    );
    render();
  };
  function showPicker(bookmarks = false) {
    const list = $("#curation-picker-list");
    list.replaceChildren();
    const src = bookmarks
      ? state.bookmarks.map((id) => byId.get(id)).filter(Boolean)
      : steps[state.chapter];
    for (const s of src) {
      const b = make("button", "curation-picker-option");
      b.dataset.search = canon(s.title + " " + s.quote);
      b.append(
        make("strong", "", s.title),
        make("span", "", s.quote.slice(0, 110)),
      );
      b.addEventListener("click", () => {
        picker.close();
        state.chapter = s.chapter;
        state.positions[s.chapter] = s.index;
        render();
      });
      list.append(b);
    }
    picker.showModal();
  }
  toggle.addEventListener("click", () => setOpen(!open));
  $("#curation-close").addEventListener("click", () => setOpen(false));
  nav.addEventListener("click", (e) => {
    const id = e.target.closest("[data-chapter]")?.dataset.chapter;
    if (id && id !== "writing") {
      state.chapter = id;
      render(id !== "podcast");
      if (id === "podcast") focusPodcastNoteSheet();
    }
  });
  $("#curation-task-jump").addEventListener("click", (event) => {
    const task = event.target.closest("[data-task]")?.dataset.task;
    if (!task) return;
    const chapter = state.chapter === "writing" ? "writing" : "data";
    const step = steps[chapter].find((item) =>
      chapter === "writing"
        ? item.task === task && (item.prompt || (item.essay && !item.essaySource && !item.essayReturn))
        : bankTask(item) === task && !item.routeVisit && !item.routeReturn,
    );
    if (!step) return;
    state.chapter = chapter;
    state.positions[chapter] = step.index;
    render();
  });
  $("#curation-prev").addEventListener("click", () => go(current().index - 1));
  $("#curation-next").addEventListener("click", async () => {
    if (noteTyping) return;
    const s = current();
    if (s.routeVisit) state.detour = { kind: "source", originStepId: s.routeFrom, destinationStepId: s.id };
    if (s.routeReturn) state.detour = null;
    if (["data", "podcast"].includes(s.chapter) && bankTask(s))
      await flyToBank(s);
    if (!state.completed.includes(s.id)) state.completed.push(s.id);
    if (s.chapter === "data" && s.finalAudit) {
      state.stage4Complete = true;
      state.stage4StepId = s.id;
      render(false);
      return;
    }
    if (s.index < steps[state.chapter].length - 1) go(s.index + 1);
    else if (s.chapter === "podcast") {
      const complete = new Set(state.completed);
      steps.podcast.forEach((step) => complete.add(step.id));
      state.completed = [...complete];
      render(false, true);
    }
    else {
      state.chapter =
        chapters[
          (chapters.findIndex((ch) => ch.id === state.chapter) + 1) %
            chapters.length
        ].id;
      render();
    }
    if (current()?.cue && !state.heard.includes(current().id))
      playToCue(current());
  });
  $("#curation-step-jump").addEventListener("click", () => showPicker());
  $("#curation-bookmark-jump").addEventListener("click", () =>
    showPicker(true),
  );
  $("#curation-picker-close").addEventListener("click", () => picker.close());
  $("#curation-picker-search").addEventListener("input", (e) =>
    $$(".curation-picker-option", picker).forEach(
      (b) => (b.hidden = !b.dataset.search.includes(canon(e.target.value))),
    ),
  );
  $("#curation-bookmark").addEventListener("click", () => {
    const id = current().id;
    state.bookmarks = state.bookmarks.includes(id)
      ? state.bookmarks.filter((x) => x !== id)
      : [...state.bookmarks, id];
    render(false);
  });
  $("#curation-spotlight").addEventListener("change", (e) => {
    state.spotlight = e.target.checked;
    spotlight();
    persist();
  });
  $("#curation-dialogue").addEventListener("change", (e) => {
    state.dialogue = e.target.checked;
    render(false);
  });
  $("#curation-help").addEventListener("click", () => {
    let n = 0;
    const launch = () => {
      const b = $(".learning-question-launcher");
      if (b) b.click();
      else if (n++ < 50) setTimeout(launch, 100);
      else
        $("#curation-save-status").textContent =
          "提問功能未能載入，請重新整理。";
    };
    launch();
  });
  slot.addEventListener("change", () => {
    persist();
    activeSlot = slot.value;
    state = sanitize(slots[activeSlot]);
    render();
  });
  $("#curation-save-now").addEventListener("click", () =>
    persist("已手動儲存"),
  );
  $("#curation-export").addEventListener("click", () => {
    persist();
    const url = URL.createObjectURL(
        new Blob(
          [
            JSON.stringify(
              { version: VERSION, created: new Date().toISOString(), state },
              null,
              2,
            ),
          ],
          { type: "application/json" },
        ),
      ),
      a = make("a");
    a.href = url;
    a.download = "paper3-2022-b2-curation-slot-" + activeSlot + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  $("#curation-import").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 1048576) throw Error("存檔過大");
      const v = JSON.parse(await file.text());
      if (v.version !== VERSION || !v.state || typeof v.state !== "object")
        throw Error("不是 2022 B2 v4 有效存檔");
      state = sanitize(v.state);
      persist("匯入完成");
      render();
    } catch (error) {
      $("#curation-save-status").textContent = "匯入失敗：" + error.message;
    }
    e.target.value = "";
  });
  $(".curation-player-play", player).addEventListener("click", () =>
    audio.paused ? audio.play().catch(() => {}) : audio.pause(),
  );
  $(".curation-player-seek", player).addEventListener("input", (e) => {
    audio.currentTime = Number(e.target.value);
    syncPlayer();
  });
  speed.addEventListener("change", () => {
    state.speed = Number(speed.value);
    audio.playbackRate = state.speed;
    persist();
  });
  $(".curation-player-pins-toggle", player).addEventListener("click", (e) => {
    const pins = $(".curation-player-pins", player),
      show = pins.hidden;
    pins.hidden = !show;
    state.pins = show;
    e.currentTarget.textContent = show ? "隱藏停頓點" : "顯示停頓點";
    e.currentTarget.setAttribute("aria-pressed", String(show));
    persist();
  });
  const activate = (target, e) => {
    if (!open || !target) return;
    const s = [...steps.boss, ...steps.data].find((x) => x.target === target || x.fragments?.includes(target));
    if (!s) return;
    e.preventDefault();
    state.chapter = s.chapter;
    state.positions[s.chapter] = s.index;
    render(false);
  };
  document.addEventListener(
    "click",
    (e) => activate(e.target.closest?.(".sentence-item,.curation-visual-item"), e),
    true,
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (
        (e.key === "Enter" || e.key === " ") &&
        e.target.matches(".sentence-item,.curation-visual-item")
      )
        activate(e.target, e);
    },
    true,
  );
  window.addEventListener("scroll", spotlight, { passive: true });
  const refit = () => {
    positionPodcastPanels();
    fitPanel(preview);
    if (transcript.dataset.moved) fitPanel(transcript);
    spotlight();
  };
  window.addEventListener("resize", refit);
  window.visualViewport?.addEventListener("resize", refit);
  document.addEventListener("keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape" && picker.open) picker.close();
    else if (
      e.key === "Escape" &&
      document.activeElement?.tagName !== "TEXTAREA"
    )
      setOpen(false);
  });
  window.__EDMUND_2022_CURATION_TEST__ = {
    version: VERSION,
    steps,
    state: () => state,
    setOpen,
    render,
    playToCue,
    sanitize,
  };
  if (new URLSearchParams(location.search).get("curation") === "1")
    setOpen(true);
})();
