// Keep one stable display per original. Count marks and deferred reviews, never browsing.
export function startRound(questions) {
  function card(question, index, review = false) {
    const order = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return { question, index, review, order, feedback: null };
  }
  const originals = questions.map((q, i) => card(q, i));
  const missed = new Map(), retries = [];
  let completed = 0, marks = 0, resume = 0, current = originals[0];
  const due = () => retries.length && (retries[0].after <= marks || completed === originals.length);
  const finished = () => completed === originals.length && !retries.length;
  function go(index) {
    if (originals[index]) current = originals[index];
  }
  return {
    get state() {
      return { current, completed, total: originals.length, order: current?.order,
        feedback: current?.feedback, missed, last: finished(), due: !!due() };
    },
    go,
    answer(choice) {
      if (!current || current.feedback || !current.order.includes(choice)) return null;
      const correct = choice === current.question.answer;
      if (!current.review) completed++;
      marks++;
      const retry = !correct && originals.length - completed >= 3;
      if (!correct || current.review) missed.set(current.index, correct);
      if (retry) retries.push({ index: current.index, after: marks + 3 });
      current.feedback = { choice, correct, retry };
      return current.feedback;
    },
    advance() {
      if (!current) return;
      if (current.review && !current.feedback) marks++;
      if (!current.review) resume = current.index + 1;
      if (due()) {
        const { index } = retries.shift();
        current = card(questions[index], index, true);
      } else if (finished()) current = undefined;
      else current = originals[resume] || originals.find(item => !item.feedback);
    }
  };
}

function floatingPanel(host, signal) {
  const placeholder = document.createComment("practice");
  host.before(placeholder);
  const frame = element("aside", "study-window");
  frame.setAttribute("aria-label", "浮動練習");
  const grip = element("div", "study-grip", "⠿　課後練習");
  const dock = button("practice-time", "收回頁面 ↙", close);
  grip.append(dock);
  frame.append(grip);
  let rect;
  const clamp = (x, min, max) => Math.max(min, Math.min(x, max));
  function place(x, y, w, h) {
    w = clamp(w, Math.min(300, innerWidth), innerWidth);
    h = clamp(h, Math.min(220, innerHeight), innerHeight);
    x = clamp(x, 0, innerWidth - w);
    y = clamp(y, 0, innerHeight - h);
    rect = { x, y, w, h };
    Object.assign(frame.style, { left:x+"px", top:y+"px", width:w+"px", height:h+"px" });
  }
  function fit() {
    if (!frame.isConnected) return;
    const parent = document.fullscreenElement || document.body;
    if (frame.parentNode !== parent) parent.append(frame);
    place(rect.x, rect.y, rect.w, rect.h);
  }
  function close() {
    if (frame.contains(host)) {
      placeholder.after(host);
      frame.remove();
      host.scrollTop = 0;
      if (!signal.aborted) host.querySelector(".practice-pop")?.focus();
    }
  }
  signal.addEventListener("abort", () => { close(); placeholder.remove(); });
  window.addEventListener("resize", fit, { signal });
  document.addEventListener("fullscreenchange", fit, { signal });
  function drag(handle, corner) {
    handle.addEventListener("pointerdown", e => {
      if (e.button !== 0 || !e.isPrimary || e.target.closest("button")) return;
      const { x, y, w, h } = rect;
      handle.setPointerCapture(e.pointerId);
      handle.onpointermove = p => {
        if (p.pointerId !== e.pointerId) return;
        const dx = p.clientX - e.clientX, dy = p.clientY - e.clientY;
        if (!corner) return place(x + dx, y + dy, w, h);
        const minW = Math.min(innerWidth,300), minH = Math.min(innerHeight,220);
        const left = corner.includes("w") ? clamp(x+dx, 0, x+w-minW) : x;
        const top = corner.includes("n") ? clamp(y+dy, 0, y+h-minH) : y;
        const right = corner.includes("e") ? clamp(x+w+dx, x+minW, innerWidth) : x+w;
        const bottom = corner.includes("s") ? clamp(y+h+dy, y+minH, innerHeight) : y+h;
        place(left, top, right-left, bottom-top);
      };
      handle.onlostpointercapture = () => { handle.onpointermove = null; };
    });
  }
  drag(grip);
  for (const side of ["nw","ne","sw","se"]) {
    const handle = element("span","study-handle "+side);
    frame.append(handle);
    drag(handle,side);
  }
  return () => {
    (document.fullscreenElement || document.body).append(frame);
    frame.append(host);
    if (!rect) place(innerWidth-482, 30, 462, Math.min(690,innerHeight*.78));
    fit();
    document.querySelector("[data-player]")?.scrollIntoView({block:"center"});
    dock.focus({preventScroll:true});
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

export function mountPractice(host, questions, { replay, pause, focusQuiz, clock, signal }) {
  if (!Array.isArray(questions) || !questions.length || !questions.every(q =>
    typeof q?.prompt === "string" && typeof q.topic === "string" &&
    Number.isFinite(q.time) && q.time >= 0 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 &&
    Array.isArray(q.choices) && q.choices.length === 4 &&
    q.choices.every(c => typeof c?.text === "string" && typeof c.reason === "string"))) {
    throw new Error("Invalid lesson practice");
  }
  const pop = floatingPanel(host, signal);
  let round = startRound(questions);
  function jump(index) {
    round.go(index);
    render();
    focusQuiz();
  }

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
    if (!host.closest(".study-window")) pause();
    // Same event, sounds and mute preference as Polysemy Lab.
    document.dispatchEvent(new CustomEvent("edmund:answer-result", { detail: { correct: result.correct } }));
    render();
    const status = host.querySelector(".practice-status");
    status.focus({ preventScroll: true });
    if (host.closest(".study-window")) host.scrollTop = 0;
    else if (host.getBoundingClientRect().top < 0) host.scrollIntoView({ block: "start" });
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
    header.append(title, counter, button("practice-time practice-pop", "↗ 浮動練習", pop));
    const bar = element("progress", "practice-progress");
    bar.max = total;
    bar.value = completed;
    bar.setAttribute("aria-label", "已完成的原題數目");
    host.replaceChildren(header, bar);
    if (!current) return showResult(state);

    const { question, index, review } = current;
    host.dataset.practiceIndex = index;
    const nav = element("div","practice-nav");
    const select = element("select","practice-sections");
    select.setAttribute("aria-label","跳至練習章節");
    const selected = new Option(question.topic, "", true, true);
    selected.hidden = true;
    select.add(selected);
    for (let i = 0; i < total;) {
      const first = i, topic = questions[i].topic;
      while (i < total && questions[i].topic === topic) i++;
      const option = new Option(topic + "　" + (first+1) + "–" + i, String(first));
      if (index >= first && index < i) selected.text = option.text;
      select.add(option);
    }
    select.onchange = () => jump(Number(select.value));
    const previous = button("practice-time","← 上一題", () => jump(index-1));
    previous.disabled = index === 0;
    const forward = button("practice-time", state.due ? "錯題重溫 →" : index === total-1 ? (state.last ? "查看結果" : "未答題 →") : "下一題 →", () => {
      if (index === total-1 || state.due || review) next();
      else jump(index+1);
    });
    nav.append(previous, select, forward);
    host.append(nav);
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
        letter(question.answer) + "。" + (feedback.retry && state.missed.get(index) === false ? "稍後會重溫這題。" : "完成後可在錯題回顧中溫習。");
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
    if (feedback || !review) {
      const advance = button("primary-button primary-button--compact", state.last ? "查看結果 →" : state.due ? "錯題重溫 →" : index === total-1 && !review ? "返回未答題 →" : "下一題 →", next);
      advance.dataset.practiceNext = "";
      if (!feedback) footer.append(element("small", "", "可自由跳題，選答後查看解釋。"));
      footer.append(advance);
    } else {
      // A learner can move past a persistent miss without trapping the run.
      footer.append(button("practice-skip", "暫時略過，留待錯題回顧", next));
    }
    host.append(footer);
  }
  render();
}
