(function registerHkpfImpromptuUi() {
  "use strict";

  const DATA = window.EDMUND_SPEAKING_IMPROMPTU_HKPF || { singleWord: [], shortPhrase: [] };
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

  function detailsHtml(question) {
    if (!question) return "";
    const paragraphs = scriptParagraphs(question.script);
    const audioUrl = question.audio
      ? (typeof window.EDMUND_AUDIO_URL === "function" ? window.EDMUND_AUDIO_URL(question.audio) : question.audio)
      : "";
    const scriptHtml = paragraphs.length
      ? `<div class="impromptu-script-copy">${paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>`
      : '<div class="impromptu-script-blank" aria-label="完整講稿尚未提供"></div>';
    const audioHtml = audioUrl
      ? `<div class="impromptu-script-audio">
          <div><strong>聆聽完整講稿</strong><span>Young British male · Kokoro</span></div>
          <audio controls preload="none" src="${escapeHtml(audioUrl)}" aria-label="${escapeHtml(question.question)} 完整講稿錄音"></audio>
        </div>`
      : "";
    return `<div class="impromptu-answer-guide">
      <div class="impromptu-type-card"><span>題型 · TYPE</span><strong>Type ${escapeHtml(question.type)}</strong></div>
      <section class="impromptu-ideas-card"><h3>思路 <span>Thinking Path</span></h3>${ideasHtml(question.ideas)}</section>
      <section class="impromptu-script-card"><h3>完整講稿 <span>Full Script</span></h3>${audioHtml}${scriptHtml}</section>
    </div>`;
  }

  function questionRowsHtml(kind, query = "") {
    const normalized = String(query || "").trim().toLocaleLowerCase();
    const questions = pool(kind).filter(question => !normalized || `${question.question} ${question.type} ${question.ideas}`.toLocaleLowerCase().includes(normalized));
    if (!questions.length) return '<div class="impromptu-empty"><strong>找不到相關題目</strong><span>請嘗試其他關鍵字。</span></div>';
    return questions.map((question, index) => `<details class="impromptu-question-card" data-impromptu-question="${escapeHtml(question.id)}">
      <summary><span class="impromptu-question-number">${String(index + 1).padStart(3, "0")}</span><strong>${escapeHtml(question.question)}</strong><span class="impromptu-question-open" aria-hidden="true">＋</span></summary>
      ${detailsHtml(question)}
    </details>`).join("");
  }

  function filteredCount(kind, query = "") {
    const normalized = String(query || "").trim().toLocaleLowerCase();
    return pool(kind).filter(question => !normalized || `${question.question} ${question.type} ${question.ideas}`.toLocaleLowerCase().includes(normalized)).length;
  }

  function drawQuestion(previousId = "") {
    const combined = [
      ...DATA.singleWord.map(question => ({ ...question, kind: "single" })),
      ...DATA.shortPhrase.map(question => ({ ...question, kind: "phrase" }))
    ];
    if (!combined.length) return null;
    let index = Math.floor(Math.random() * combined.length);
    if (combined.length > 1 && combined[index].id === previousId) index = (index + 1) % combined.length;
    return Object.freeze(combined[index]);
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

  window.EDMUND_SPEAKING_IMPROMPTU_HKPF_UI = Object.freeze({
    agencies: AGENCIES,
    agenciesHtml,
    categoriesHtml,
    detailsHtml,
    drawQuestion,
    filteredCount,
    kindMeta,
    pool,
    practiceHtml,
    questionRowsHtml
  });
})();
