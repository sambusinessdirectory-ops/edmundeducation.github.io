// 2014 B1 · explicit, one-way handoff into the existing Paper 3 writing bridge.
// Do not mount paper3-writing-reader here: its reverse fill can overwrite the QAB.
(() => {
  'use strict';
  const tasks = [
    [5,'網頁問答',['11-definition','11-spider-1','11-spider-2','11-snake-1','11-snake-2',
      '11-frog','11-pet-1','11-pet-2','11-pet-3','11-reason-1','11-reason-2',
      '11-reason-3','11-reason-4','11-reason-5']],
    [6,'回信',['12-task6','13-task6-cont']],
    [7,'報告',['13-task7','14-task7-cont']]
  ];
  function answer(task, names) {
    const values = names.map(name => {
      const page = name.split('-')[0];
      const tag = task === 5 ? 'input' : 'textarea';
      const fields = document.querySelectorAll('#page-'+page+' '+tag+'[data-note="'+name+'"]');
      if (fields.length !== 1) throw Error('未能核對 Task '+task+' 的答題欄。');
      return fields[0].value;
    });
    if (task === 5) return values.join('\n'); // 14 positions, retaining blanks.
    return values.filter(v => v !== '').join('\n');
  }

  function owner(preview) {
    // The local server serves the real bridge with an isolated offline owner.
    if (preview) return 'local-preview-2014-b1';
    const session = window.EdmundSystemNav?.getStudentSession?.() ||
      JSON.parse(sessionStorage.getItem('edmund-dse-paper3-analysis-session-v1') || 'null') ||
      JSON.parse(sessionStorage.getItem('edmund-writing-submission-session-v1') || 'null');
    if (session?.role !== 'student' || session.impersonatedByAdmin || !session.token) return '';
    return String(session.id || session.name || '');
  }

  function writeDrafts(selected) {
    // Prepare and check the whole selection before changing the first key.
    for (const row of selected) {
      if (row.text !== answer(row.task,row.names) || localStorage.getItem(row.key) !== row.before)
        throw Error('答案或寫作草稿已更新，請關閉視窗再重新核對。');
    }
    const written = [];
    try {
      for (const row of selected) {
        localStorage.setItem(row.key,row.after);
        written.push(row);
      }
    } catch {
      // Do not undo another tab's later edit.
      for (const row of written.reverse()) {
        try {
          if (localStorage.getItem(row.key) !== row.after) continue;
          if (row.before === null) localStorage.removeItem(row.key);
          else localStorage.setItem(row.key,row.before);
        } catch { /* The native answers remain independent. */ }
      }
      throw Error('儲存空間不足或瀏覽器禁止儲存，請保留本頁並檢查寫作草稿。');
    }
  }

  function element(parent,tag,content) {
    const el = document.createElement(tag);
    if (content) el.textContent = content;
    parent.append(el);
    return el;
  }

  async function open(event) {
    if (!event?.isTrusted || event.type !== 'click' || document.querySelector('#b1-transfer')) return;
    const dialog = element(document.body,'dialog');
    dialog.id = 'b1-transfer';
    dialog.setAttribute('aria-labelledby','b1-transfer-title');
    dialog.style.cssText = 'width:min(460px,92vw);padding:24px;border:2px solid #195d51;border-radius:16px;background:#fffdf8;color:#17332d;font:17px/1.6 system-ui';
    const title = element(dialog,'h2','2014 B1 · 轉到寫作系統');
    title.id = 'b1-transfer-title';
    title.style.cssText = 'font-size:21px;margin:0 0 12px';
    const status = element(dialog,'p','正在核對寫作系統…');
    status.setAttribute('role','status');
    const list = element(dialog,'div');
    const footer = element(dialog,'div');
    footer.style.cssText = 'display:flex;gap:12px;justify-content:flex-end;margin-top:18px';
    function button(label) {
      const control = element(footer,'button',label);
      control.type = 'button';
      control.style.cssText = 'font:inherit;color:white;background:#175d51;padding:6px 12px;border:0;border-radius:6px;cursor:pointer';
      return control;
    }
    button('返回原卷').onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();
    dialog.showModal();

    try {
      const {paper3Topic,paper3TopicRoute} = await import('/paper3-writing-topics.mjs');
      const endpoint = '/dse-paper3-analysis.html';
      const check = await fetch(endpoint,{method:'HEAD',cache:'no-store',redirect:'error',mode:'same-origin'});
      if (!dialog.open) return;
      if (!check.ok) throw Error();
      const preview = location.hostname === '127.0.0.1' &&
        check.headers.get('X-Paper3-Preview') === '2014-b1-v1';
      const learner = owner(preview);
      if (!learner) {
        status.textContent = '請先在同一分頁登入卷三系統，回到本頁再轉移。原卷答案未有更改。';
        return;
      }
      const rows = tasks.map(([task,label,names]) => {
        const topic = paper3Topic('paper3-2014-b1-task-'+task);
        const url = '/'+paper3TopicRoute(topic.id);
        if (url !== endpoint+'#2014-b1-task-'+task) throw Error();
        const text = answer(task,names);
        const key = 'edmund-paper3-writing-v1:'+learner+':'+topic.id;
        const before = localStorage.getItem(key);
        const draft = JSON.parse(before || 'null');
        const conflict = before !== null && draft?.text !== text;
        const locked = !!draft?.pendingId && conflict;
        const after = JSON.stringify({...draft,text,dirty:true,pendingId:draft?.pendingId || '',pendingText:draft?.pendingText || ''});
        const row = element(list,'label');
        row.style.cssText = 'display:block;padding:10px 0;border-top:1px solid #c9d8d0';
        const input = element(row,'input');
        input.type = 'checkbox';
        input.value = String(task);
        input.disabled = !text.trim() || locked;
        input.checked = !input.disabled && !conflict;
        const hint = !text.trim() ? '（未作答）' : locked ? '（有待確認的交文）' :
          conflict ? '（勾選以取代現有草稿）' : '';
        row.append(' Task '+task+' · '+label+hint);
        return {task,names,text,key,before,after,input,url};
      });
      const selected = () => rows.filter(r => r.input.checked && !r.input.disabled);
      status.textContent = !rows.some(r=>r.text.trim()) ? '請先在原卷填寫答案。' :
        preview ? '本機預覽。只轉移已勾選的原卷答案，不會交文。' :
          '只把已勾選的原卷答案帶到寫作系統。請在新分頁核對後自行交文。';
      const submit = button('轉移並開啟新分頁');
      list.onchange = () => {
        submit.disabled = !selected().length;
        submit.style.opacity = submit.disabled ? '.5' : '1';
      };
      list.onchange();
      submit.onclick = click => {
        if (!click.isTrusted) return;
        const chosen = selected();
        if (!chosen.length) return;
        let tab;
        try {
          if (owner(preview) !== learner) throw Error('登入帳戶有變，請關閉視窗再試。');
          // A new same-origin tab retains the student's existing browser session.
          // No identity, credentials or answer text appear in the URL.
          tab = window.open('about:blank','_blank');
          if (!tab) throw Error('瀏覽器阻擋了新分頁，請允許彈出視窗再試。');
          tab.opener = null;
          writeDrafts(chosen);
          tab.location.replace(chosen[0].url);
          dialog.close();
        } catch (error) {
          tab?.close();
          status.textContent = error.message || '未能開啟寫作系統，請保留原卷答案。';
        }
      };
    } catch {
      list.replaceChildren();
      status.textContent = '未能連接寫作系統或讀取本機草稿。請保留本頁，原卷答案未有更改。';
    }
  }
  window.EDMUND_2014_B1_WRITE_TRANSFER = Object.freeze({open});
})();
