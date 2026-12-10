(function registerHkpfImpromptuUi() {
  "use strict";

  const DATA = window.EDMUND_SPEAKING_IMPROMPTU_HKPF || { singleWord: [], shortPhrase: [] };
  const AUDIO_RATES = Object.freeze([0.25, 0.5, 0.75, 1, 1.25, 1.5]);
  const TEXT_SCALES = Object.freeze(Array.from({ length: 19 }, (_, index) => 0.5 + index * 0.25));
  const RATE_KEY = "edmundImpromptuAudioRateV1";
  const HIGHLIGHT_KEY = "edmundImpromptuHighlightV1";
  const TEXT_SCALE_KEY = "edmundImpromptuTextScaleV1";
  const WORD_PATTERN = /[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*(?:-[\p{L}\p{N}]+)*|[^\p{L}\p{N}]+/gu;
  const IS_WORD_PATTERN = /^[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*(?:-[\p{L}\p{N}]+)*$/u;
  const activeFrames = new WeakMap();
  const AGENCIES = Object.freeze([
    { id: "hkpf", code: "HKPF", nameEn: "Hong Kong Police Force", nameZh: "香港警務處", available: true },
    { id: "govt", code: "GOVT", nameEn: "Government", nameZh: "政府職位", available: false },
    { id: "hkfsd", code: "HKFSD", nameEn: "Fire Services Department", nameZh: "香港消防處", available: false },
    { id: "csd", code: "CSD", nameEn: "Correctional Services Department", nameZh: "懲教署", available: false },
    { id: "immd", code: "ImmD", nameEn: "Immigration Department", nameZh: "入境事務處", available: false },
    { id: "ced", code: "C&ED", nameEn: "Customs and Excise Department", nameZh: "香港海關", available: false }
  ]);

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    })[character]);
  }

  function storedNumber(key, choices, fallback) {
    try {
      const value = Number(window.localStorage?.getItem(key));
      return choices.includes(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function storedBoolean(key, fallback) {
    try {
      const value = window.localStorage?.getItem(key);
      return value == null ? fallback : value !== "false";
    } catch {
      return fallback;
    }
  }

  function preferences() {
    return {
      rate: storedNumber(RATE_KEY, AUDIO_RATES, 0.75),
      highlight: storedBoolean(HIGHLIGHT_KEY, true),
      textScale: storedNumber(TEXT_SCALE_KEY, TEXT_SCALES, 1)
    };
  }

  function pool(kind) {
    return kind === "phrase" ? DATA.shortPhrase : DATA.singleWord;
  }

  function kindMeta(kind) {
    return kind === "phrase"
      ? { label: "短句題", labelEn: "Short Phrase", kicker: "HKPF · SHORT PHRASE", count: DATA.shortPhrase.length }
      : { label: "單字題", labelEn: "Single Word", kicker: "HKPF · SINGLE WORD", count: DATA.singleWord.length };
  }

  function agenciesHtml() {
    return `<div class="impromptu-agency-grid">${AGENCIES.map((agency, index) => `
      <button class="impromptu-agency-card${agency.available ? " is-available" : " is-coming"}" type="button"
        data-impromptu-agency="${escapeHtml(agency.id)}" ${agency.available ? "" : 'aria-disabled="true"'}>
        <span class="impromptu-card-index">${String(index + 1).padStart(2, "0")} · AGENCY</span>
        <strong>${escapeHtml(agency.code)}</strong>
        <span>${escapeHtml(agency.nameZh)}</span>
        <small>${escapeHtml(agency.nameEn)}</small>
        ${agency.available ? '<em>開始練習 <span aria-hidden="true">→</span></em>' : '<em>準備中 · Coming soon</em>'}
      </button>`).join("")}</div>`;
  }

  function categoriesHtml() {
    const cards = [
      { id: "single", kicker: "01 · QUESTION LIBRARY", title: "單字題", titleEn: "Single Word", copy: `${DATA.singleWord.length} 條題目 · 查看 Type、思路及講稿欄位` },
      { id: "phrase", kicker: "02 · QUESTION LIBRARY", title: "短句題", titleEn: "Short Phrase", copy: `${DATA.shortPhrase.length} 條題目 · 查看 Type、思路及講稿欄位` },
      { id: "practice", kicker: "03 · RANDOM PRACTICE", title: "練習模式", titleEn: "Practice Mode", copy: "從單字題及短句題隨機抽題，按提示才揭示答題方向" }
    ];
    return `<div class="impromptu-category-grid">${cards.map(card => `
      <button class="impromptu-category-card impromptu-category-${card.id}" type="button" data-impromptu-category="${card.id}">
        <span>${escapeHtml(card.kicker)}</span>
        <strong>${escapeHtml(card.title)} <small>${escapeHtml(card.titleEn)}</small></strong>
        <p>${escapeHtml(card.copy)}</p>
        <em aria-hidden="true">→</em>
      </button>`).join("")}</div>`;
  }

  function ideasHtml(ideas) {
    const steps = String(ideas || "").split("→").map(item => item.trim()).filter(Boolean);
    return `<ol class="impromptu-idea-steps">${steps.map((step, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><p>${escapeHtml(step)}</p></li>`).join("")}</ol>`;
  }

  function scriptParagraphs(script) {
    const normalized = String(script || "").trim();
    if (!normalized) return [];
    return normalized
      .split(/(?=First of all,|So, how can |In conclusion,|On the one hand,|On the other hand,)/)
      .map(paragraph => paragraph.trim())
      .filter(Boolean);
  }

  function timedParagraphHtml(paragraph, timings, cursor) {
    return Array.from(paragraph.matchAll(WORD_PATTERN), match => {
      const token = match[0];
      if (!IS_WORD_PATTERN.test(token)) return escapeHtml(token);
      const index = cursor.value++;
      const timing = timings[index];
      if (!timing) return escapeHtml(token);
      const tabIndex = cursor.firstFocusable ? 0 : -1;
      cursor.firstFocusable = false;
      return `<span class="impromptu-timed-word" role="button" tabindex="${tabIndex}" title="Enter／空白鍵播放；左右鍵選字" data-impromptu-timing-index="${index}" data-start="${Number(timing[1]).toFixed(3)}" data-end="${Number(timing[2]).toFixed(3)}">${escapeHtml(token)}</span>`;
    }).join("");
  }

  function readerControlsHtml(hasTimings) {
    const pref = preferences();
    return `<div class="impromptu-reader-controls" aria-label="講稿播放及文字設定">
      <div class="impromptu-control-group"><span>播放速度 Playback speed</span><div class="rate-selector">${AUDIO_RATES.map(rate => `<button class="rate-button${rate === pref.rate ? " active" : ""}" type="button" data-impromptu-rate="${rate}" aria-pressed="${rate === pref.rate}">${rate}X</button>`).join("")}</div></div>
      <button class="highlight-toggle${pref.highlight ? " active" : ""}" type="button" data-impromptu-highlight aria-pressed="${pref.highlight}" ${hasTimings ? "" : "disabled"}>同步標示 <strong data-impromptu-highlight-state>${pref.highlight && hasTimings ? "ON" : "OFF"}</strong></button>
      <label class="impromptu-text-size"><span>文字大小 Text size</span><select data-impromptu-text-scale>${TEXT_SCALES.map(scale => `<option value="${scale}"${scale === pref.textScale ? " selected" : ""}>${scale}X</option>`).join("")}</select></label>
    </div>`;
  }

  function detailsHtml(question) {
    if (!question) return "";
    const paragraphs = scriptParagraphs(question.script);
    const audioUrl = question.audio
      ? (typeof window.EDMUND_AUDIO_URL === "function" ? window.EDMUND_AUDIO_URL(question.audio) : question.audio)
      : "";
    const timings = Array.isArray(question.timings) ? question.timings : [];
    const cursor = { value: 0, firstFocusable: true };
    const pref = preferences();
    const scriptHtml = paragraphs.length
      ? `<div class="impromptu-script-copy" style="--impromptu-text-scale:${pref.textScale}">${paragraphs.map(paragraph => `<p>${timedParagraphHtml(paragraph, timings, cursor)}</p>`).join("")}</div>`
      : '<div class="impromptu-script-blank" aria-label="完整講稿尚未提供"></div>';
    const audioHtml = audioUrl
      ? `<div class="impromptu-script-audio">
          <div><strong>聆聽完整講稿</strong><span>Young British male · Kokoro</span></div>
          <audio controls preload="none" data-impromptu-audio src="${escapeHtml(audioUrl)}" aria-label="${escapeHtml(question.question)} 完整講稿錄音"></audio>
        </div>`
      : "";
    return `<div class="impromptu-answer-guide">
      <div class="impromptu-type-card"><span>題型 · TYPE</span><strong>Type ${escapeHtml(question.type)}</strong></div>
      <section class="impromptu-ideas-card"><h3>思路 <span>Thinking Path</span></h3>${ideasHtml(question.ideas)}</section>
      <section class="impromptu-script-card"><h3>完整講稿 <span>Full Script</span></h3>${paragraphs.length ? readerControlsHtml(Boolean(timings.length)) : ""}${audioHtml}${scriptHtml}</section>
    </div>`;
  }

  function questionRowsHtml(kind, query = "") {
    const normalized = String(query || "").trim().toLocaleLowerCase();
    const questions = pool(kind).filter(question => !normalized || `${question.question} ${question.type} ${question.ideas}`.toLocaleLowerCase().includes(normalized));
    if (!questions.length) return '<div class="impromptu-empty"><strong>找不到相關題目</strong><span>請嘗試其他關鍵字。</span></div>';
    return questions.map((question, index) => `<details class="impromptu-question-card" data-impromptu-question="${escapeHtml(question.id)}">
      <summary><span class="impromptu-question-number">${String(index + 1).padStart(3, "0")}</span><strong>${escapeHtml(question.question)}</strong><span class="impromptu-question-open" aria-hidden="true">＋</span></summary>
      <div data-impromptu-details></div>
    </details>`).join("");
  }

  function filteredCount(kind, query = "") {
    const normalized = String(query || "").trim().toLocaleLowerCase();
    return pool(kind).filter(question => !normalized || `${question.question} ${question.type} ${question.ideas}`.toLocaleLowerCase().includes(normalized)).length;
  }

  function drawQuestion(previousId = "", kind = "both") {
    const combined = [
      ...(kind === "phrase" ? [] : DATA.singleWord.map(question => ({ ...question, kind: "single" }))),
      ...(kind === "single" ? [] : DATA.shortPhrase.map(question => ({ ...question, kind: "phrase" })))
    ];
    if (!combined.length) return null;
    let index = Math.floor(Math.random() * combined.length);
    if (combined.length > 1 && combined[index].id === previousId) index = (index + 1) % combined.length;
    return Object.freeze(combined[index]);
  }

  function practiceModePickerHtml(selected = "") {
    const choices = [
      ["single", "單字題", "Single Word"],
      ["phrase", "短句題", "Short Phrase"],
      ["both", "混合題庫", "Single Word and Short Phrase"]
    ];
    return `<section class="impromptu-practice-picker" aria-label="選擇練習題型">
      <p class="eyebrow">CHOOSE PRACTICE TYPE · 選擇題型</p>
      <div>${choices.map(([id, zh, en]) => `<button class="${selected === id ? "active" : ""}" type="button" data-impromptu-practice-kind="${id}" aria-pressed="${selected === id}"><strong>${zh}</strong><span>${en}</span></button>`).join("")}</div>
    </section>`;
  }

  function practiceHtml(question, hintVisible = false) {
    if (!question) return '<div class="impromptu-empty"><strong>題目資料暫時未能載入</strong></div>';
    const meta = kindMeta(question.kind);
    return `<div class="impromptu-practice-stage">
      <section class="impromptu-random-card" aria-live="polite">
        <span>${escapeHtml(meta.label)} · ${escapeHtml(meta.labelEn)}</span>
        <p>你的即興題目</p>
        <h2>${escapeHtml(question.question)}</h2>
        <div class="impromptu-practice-actions">
          <button class="primary-button" type="button" data-impromptu-hint aria-expanded="${hintVisible}">${hintVisible ? "隱藏提示 Hide Hint" : "提示 Hint"}</button>
          <button class="secondary-button" type="button" data-impromptu-next>抽另一題 Draw Again →</button>
        </div>
      </section>
      ${hintVisible ? `<section class="impromptu-practice-hint"><p class="eyebrow">HKPF · ANSWER GUIDE</p>${detailsHtml(question)}</section>` : ""}
    </div>`;
  }

  function timingIndexAtTime(rows, currentTime) {
    let low = 0;
    let high = rows.length - 1;
    let result = -1;
    while (low <= high) {
      const middle = Math.floor((low + high) / 2);
      if (Number(rows[middle].dataset.start) <= currentTime) {
        result = middle;
        low = middle + 1;
      } else high = middle - 1;
    }
    if (result < 0 || currentTime > Number(rows[result].dataset.end) + 0.08) return -1;
    return result;
  }

  function clearHighlight(card) {
    card?.querySelector(".impromptu-timed-word.is-spoken")?.classList.remove("is-spoken");
  }

  function updateHighlight(audio) {
    const card = audio.closest(".impromptu-script-card");
    if (!card) return;
    const rows = [...card.querySelectorAll(".impromptu-timed-word")];
    const enabled = storedBoolean(HIGHLIGHT_KEY, true);
    const next = enabled ? timingIndexAtTime(rows, audio.currentTime) : -1;
    const current = card.querySelector(".impromptu-timed-word.is-spoken");
    if (current === rows[next]) return;
    current?.classList.remove("is-spoken");
    if (next >= 0) rows[next].classList.add("is-spoken");
  }

  function stopHighlightLoop(audio) {
    const frame = activeFrames.get(audio);
    if (frame) cancelAnimationFrame(frame);
    activeFrames.delete(audio);
  }

  function startHighlightLoop(audio) {
    stopHighlightLoop(audio);
    const tick = () => {
      updateHighlight(audio);
      if (!audio.paused && !audio.ended) activeFrames.set(audio, requestAnimationFrame(tick));
      else activeFrames.delete(audio);
    };
    tick();
  }

  function syncControls(root = document) {
    const pref = preferences();
    root.querySelectorAll?.("[data-impromptu-rate]").forEach(button => {
      const active = Number(button.dataset.impromptuRate) === pref.rate;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    root.querySelectorAll?.("[data-impromptu-highlight]").forEach(button => {
      const active = pref.highlight && !button.disabled;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
      const label = button.querySelector("[data-impromptu-highlight-state]");
      if (label) label.textContent = active ? "ON" : "OFF";
    });
    root.querySelectorAll?.("[data-impromptu-text-scale]").forEach(select => { select.value = String(pref.textScale); });
    root.querySelectorAll?.(".impromptu-script-copy").forEach(copy => copy.style.setProperty("--impromptu-text-scale", pref.textScale));
    root.querySelectorAll?.("[data-impromptu-audio]").forEach(audio => {
      audio.defaultPlaybackRate = pref.rate;
      audio.playbackRate = pref.rate;
    });
  }

  function savePreference(key, value) {
    try { window.localStorage?.setItem(key, String(value)); } catch { /* Keep the setting for the current control only. */ }
  }

  if (typeof document !== "undefined") {
    document.addEventListener("toggle", event => {
      const card = event.target.closest?.("[data-impromptu-question]");
      if (!card?.open) return;
      const host = card.querySelector("[data-impromptu-details]");
      if (!host || host.dataset.loaded === "true") return;
      const question = [...DATA.singleWord, ...DATA.shortPhrase].find(item => item.id === card.dataset.impromptuQuestion);
      host.innerHTML = detailsHtml(question);
      host.dataset.loaded = "true";
      syncControls(host);
    }, true);
    document.addEventListener("click", event => {
      const rate = event.target.closest?.("[data-impromptu-rate]");
      if (rate) {
        savePreference(RATE_KEY, Number(rate.dataset.impromptuRate));
        syncControls(document);
        return;
      }
      const highlight = event.target.closest?.("[data-impromptu-highlight]");
      if (highlight) {
        savePreference(HIGHLIGHT_KEY, !storedBoolean(HIGHLIGHT_KEY, true));
        if (!storedBoolean(HIGHLIGHT_KEY, true)) document.querySelectorAll(".impromptu-script-card").forEach(clearHighlight);
        syncControls(document);
        return;
      }
      const word = event.target.closest?.("[data-impromptu-timing-index]");
      if (word) {
        const audio = word.closest(".impromptu-script-card")?.querySelector("[data-impromptu-audio]");
        if (audio) {
          audio.currentTime = Number(word.dataset.start) || 0;
          audio.playbackRate = preferences().rate;
          const result = audio.play();
          result?.catch?.(() => {});
        }
      }
    });
    document.addEventListener("change", event => {
      const select = event.target.closest?.("[data-impromptu-text-scale]");
      if (!select) return;
      const scale = Number(select.value);
      if (TEXT_SCALES.includes(scale)) {
        savePreference(TEXT_SCALE_KEY, scale);
        syncControls(document);
      }
    });
    document.addEventListener("keydown", event => {
      const word = event.target.closest?.("[data-impromptu-timing-index]");
      if (!word) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        word.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        return;
      }
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const words = [...word.closest(".impromptu-script-copy").querySelectorAll("[data-impromptu-timing-index]")];
      const target = words[words.indexOf(word) + (event.key === "ArrowRight" ? 1 : -1)];
      if (target) {
        word.tabIndex = -1;
        target.tabIndex = 0;
        target.focus();
      }
    });
    document.addEventListener("play", event => {
      const audio = event.target.closest?.("[data-impromptu-audio]");
      if (!audio) return;
      document.querySelectorAll("[data-impromptu-audio]").forEach(other => { if (other !== audio) other.pause(); });
      audio.playbackRate = preferences().rate;
      startHighlightLoop(audio);
    }, true);
    document.addEventListener("pause", event => {
      const audio = event.target.closest?.("[data-impromptu-audio]");
      if (audio) stopHighlightLoop(audio);
    }, true);
    document.addEventListener("ended", event => {
      const audio = event.target.closest?.("[data-impromptu-audio]");
      if (audio) { stopHighlightLoop(audio); clearHighlight(audio.closest(".impromptu-script-card")); }
    }, true);
  }

  window.EDMUND_SPEAKING_IMPROMPTU_HKPF_UI = Object.freeze({
    agencies: AGENCIES,
    agenciesHtml,
    categoriesHtml,
    detailsHtml,
    drawQuestion,
    filteredCount,
    kindMeta,
    pool,
    practiceModePickerHtml,
    practiceHtml,
    questionRowsHtml,
    syncControls
  });
})();
