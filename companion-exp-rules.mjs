export function mountRulesEditor({ request, status }) {
  const form = document.getElementById('exp-rules-form');
  const list = document.getElementById('exp-rules-list');
  const filter = document.getElementById('exp-rules-filter');
  const save = document.getElementById('exp-rules-save');
  const reload = document.getElementById('exp-rules-reload');
  const count = document.getElementById('exp-rules-count');
  let rules = [], busy = false;
  function changes() {
    return rules.flatMap(rule => {
      const row = list.querySelector(`[data-rule="${rule.key}"]`);
      const xp = Number(row.querySelector('[data-xp]').value);
      const enabled = row.querySelector('[data-enabled]').checked;
      return xp !== rule.xp || enabled !== rule.enabled ? [{ key: rule.key, revision: rule.revision, xp, enabled }] : [];
    });
  }
  function dirty() {
    const amount = changes().length;
    count.textContent = amount ? `${amount} 項未儲存的更改` : '所有規則已儲存';
    save.disabled = busy || !amount;
  }
  function render(result) {
    rules = result.rules;
    list.replaceChildren();
    for (const rule of rules) {
      const row = document.createElement('article'); row.className = 'exp-rule-row'; row.dataset.rule = rule.key;
      const copy = document.createElement('div');
      const heading = document.createElement('h3'); heading.textContent = rule.system_name;
      const description = document.createElement('p'); description.textContent = rule.activity_name;
      copy.append(heading, description);
      const label = document.createElement('label'); label.textContent = '每項 EXP';
      const input = document.createElement('input'); input.type = 'number'; input.min = '0'; input.max = '10000'; input.step = '1'; input.required = true; input.value = rule.xp; input.dataset.xp = '';
      input.setAttribute('aria-label', `${rule.system_name} ${rule.activity_name} EXP`); label.append(input);
      const toggle = document.createElement('label'); toggle.className = 'exp-rule-toggle';
      const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = rule.enabled; checkbox.dataset.enabled = ''; checkbox.setAttribute('aria-label', `啟用 ${rule.system_name} EXP`);
      toggle.append(checkbox, document.createTextNode('啟用獎勵'));
      row.append(copy,label,toggle); list.append(row);
    }
    applyFilter(); dirty();
  }
  function applyFilter() {
    const value = filter.value.trim().toLocaleLowerCase(); let visible = 0;
    for (const row of list.children) { row.hidden = !row.textContent.toLocaleLowerCase().includes(value); if (!row.hidden) visible++; }
    document.getElementById('exp-rules-empty').hidden = !!visible;
  }
  async function load() { render(await request()); }
  filter.oninput = applyFilter;
  form.oninput = dirty;
  reload.onclick = async () => { if (busy) return; busy = true; reload.disabled = true; try { await load(); status('已重新讀取 EXP 規則。'); } catch (error) { status(error.message); } finally { busy = false; reload.disabled = false; dirty(); } };
  form.onsubmit = async event => {
    event.preventDefault(); if (busy) return;
    const pending = changes(); if (!pending.length) return;
    if (pending.some(rule => !Number.isInteger(rule.xp) || rule.xp < 0 || rule.xp > 10000)) { status('請輸入 0 至 10,000 的整數 EXP。'); return; }
    busy = true; save.disabled = true; reload.disabled = true;
    // Keep inputs stable while saving so the returned snapshot cannot erase edits.
    for (const input of form.querySelectorAll('input')) input.disabled = true;
    try { render(await request(pending)); status('已儲存 EXP 規則。新的活動會使用新設定，已賺取的 EXP 保持不變。'); }
    catch (error) { status(error.message); }
    finally { busy = false; reload.disabled = false; for (const input of form.querySelectorAll('input')) input.disabled = false; dirty(); }
  };
  addEventListener('beforeunload', event => { if (rules.length && changes().length) { event.preventDefault(); event.returnValue = ''; } });
  return { load };
}
