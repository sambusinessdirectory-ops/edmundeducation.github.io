// One in-memory attempt per open lesson. No student identity or progress writes.
export function startRound(questions) {
  const pending = questions.map((question, index) => ({ question, index, review: false }));
  const missed = new Map();
  let completed = 0;
  let feedback = null;
  let order;

  function shuffle() {
    order = [0, 1, 2, 3];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }
  shuffle();

  return {
    get state() {
      return { current: pending[0], completed, total: questions.length, order, feedback, missed, last: pending.length === 1 };
    },
    answer(choice) {
      const current = pending[0];
      if (!current || feedback || !order.includes(choice)) return null;
      const correct = choice === current.question.answer;
      if (!current.review) completed++;
      // The answered item stays at index 0 until Next. Slots 1, 2 and 3
      // must play before the retry. Later insertions cannot move it back.
      const retry = !correct && questions.length - completed >= 3;
      if (!correct || current.review) missed.set(current.index, correct);
      if (retry) pending.splice(4, 0, { ...current, review: true });
      feedback = { choice, correct, retry };
      return feedback;
    },
    advance() {
      if (!pending.length || (!feedback && !pending[0].review)) return;
      pending.shift();
      feedback = null;
      shuffle();
    }
  };
}

function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) {
    const parts = text.split("Edmund Sir");
    el.append(parts.shift());
    for (const part of parts) {
      const name = document.createElement("span");
      name.className = "practice-name";
      name.textContent = "Edmund Sir";
      el.append(name, part);
    }
  }
  return el;
}

function button(className, text, action) {
  const el = element("button", className, text);
  el.type = "button";
  el.addEventListener("click", action);
  return el;
}

export function mountPractice(host, questions, { replay, pause, focusQuiz, clock }) {
  if (!Array.isArray(questions) || !questions.length || !questions.every(q =>
    typeof q?.prompt === "string" && typeof q.topic === "string" &&
    Number.isFinite(q.time) && q.time >= 0 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 &&
    Array.isArray(q.choices) && q.choices.length === 4 &&
    q.choices.every(c => typeof c?.text === "string" && typeof c.reason === "string"))) {
    throw new Error("Invalid lesson practice");
  }
  let round = startRound(questions);

  function timestamp(question) {
    const jump = button("practice-time", "▶  " + clock(question.time) + "  重溫講解", () => replay(question.time));
    jump.dataset.practiceTime = question.time;
    return jump;
  }

  function next() {
    round.advance();
    render();
    focusQuiz();
  }

  function mark(choice) {
    const result = round.answer(choice);
    if (!result) return;
    pause();
    // Same event, sounds and mute preference as Polysemy Lab.
    document.dispatchEvent(new CustomEvent("edmund:answer-result", { detail: { correct: result.correct } }));
    render();
    const status = host.querySelector(".practice-status");
    status.focus({ preventScroll: true });
    if (host.getBoundingClientRect().top < 0) host.scrollIntoView({ block: "start" });
  }

  function showResult({ total, missed }) {
    delete host.dataset.practiceIndex;
    const corrected = Array.from(missed.values()).filter(Boolean).length;
    const result = element("div", "practice-result");
    result.append(element("h3", "", missed.size ? "完成本輪練習" : "全部答對！"),
      element("p", "", "首次答對 " + (total - missed.size) + " / " + total +
        (missed.size ? "　·　重溫後答對 " + corrected + " 題　·　尚需溫習 " + (missed.size - corrected) + " 題" : "")));
    const restart = button("primary-button primary-button--compact", "再做一次 ↻", () => {
      round = startRound(questions);
      render();
      focusQuiz();
    });
    restart.dataset.practiceRestart = "";
    result.append(restart);
    host.append(result);
    if (!missed.size) return;
    host.append(element("h3", "practice-review-title", "錯題回顧"));
    for (const [index, corrected] of missed) {
      const q = questions[index];
      const item = element("div", "practice-recap");
      const answer = q.choices[q.answer];
      item.append(element("strong", "", "第 " + (index + 1) + " 題 · " + (corrected ? "已答對" : "再溫習")),
        element("p", "", q.prompt), element("p", "practice-reason", answer.text + " — " + answer.reason), timestamp(q));
      host.append(item);
    }
  }

  function render() {
    const state = round.state;
    const { current, completed, total, feedback, order } = state;
    const header = element("div", "practice-header");
    const title = element("div");
    title.append(element("p", "section-kicker", "LESSON PRACTICE"), element("h2", "", "課後練習"));
    const counter = element("span", "practice-count", "已完成 " + completed + " / " + total + " 題");
    header.append(title, counter);
    const bar = element("progress", "practice-progress");
    bar.max = total;
    bar.value = completed;
    bar.setAttribute("aria-label", "已完成的原題數目");
    host.replaceChildren(header, bar);
    if (!current) return showResult(state);

    const { question, index, review } = current;
    host.dataset.practiceIndex = index;
    const row = element("div", "practice-row");
    row.append(element("strong", "practice-topic", (review ? "錯題重溫 · " : "") +
      "第 " + (index + 1) + " 題　" + question.topic), timestamp(question));
    const prompt = element("h3", "practice-prompt", question.prompt);
    prompt.id = "practice-prompt";
    host.append(row, prompt);
    const group = element("div", "practice-options");
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", prompt.id);
    const letter = i => "ABCD"[order.indexOf(i)];
    if (feedback) {
      const message = feedback.correct ? "答對了！" : "你選了 " + letter(feedback.choice) + "，正確答案是 " +
        letter(question.answer) + "。" + (feedback.retry ? "再做 3 題後會重溫這題。" : "完成後可在錯題回顧中溫習。");
      const status = element("div", "practice-status", message);
      status.dataset.result = feedback.correct ? "correct" : "wrong";
      status.tabIndex = -1;
      host.append(status);
    }
    for (const i of order) {
      const option = question.choices[i];
      const node = feedback ? element("div", "practice-option") : button("practice-option", null, () => mark(i));
      const content = element("span", "practice-copy");
      content.append(element("span", "practice-text", option.text));
      if (feedback) {
        const right = i === question.answer;
        const selected = i === feedback.choice;
        node.dataset.mark = right ? "right" : selected ? "wrong" : "other";
        content.append(element("span", "practice-reason",
          (right ? "✓ 正確" : "✕ 錯誤") + (selected ? " · 你的選擇" : "") + "　" + option.reason));
      }
      node.append(element("span", "practice-letter", letter(i)), content);
      group.append(node);
    }
    host.append(group);
    const footer = element("div", "practice-footer");
    if (feedback) {
      const advance = button("primary-button primary-button--compact", state.last ? "查看結果 →" : "下一題 →", next);
      advance.dataset.practiceNext = "";
      footer.append(advance);
    } else if (review) {
      // A learner can move past a persistent miss without trapping the run.
      footer.append(button("practice-skip", "暫時略過，留待錯題回顧", next));
    } else {
      footer.append(element("small", "", "選出一個答案，即可查看四個選項的解釋。"));
    }
    host.append(footer);
  }
  render();
}
