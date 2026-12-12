import { EXP_TITLES } from './companion-exp-titles.mjs';

export function openTitlePicker(profile, save) {
  const dialog = document.createElement('dialog');
  dialog.className = 'companion-title-dialog';
  const heading = document.createElement('h2'); heading.textContent = '我的稱號 · Choose your title';
  const help = document.createElement('p'); help.textContent = '點選已解鎖的稱號。已獲得的稱號會保留，尚未到達的等級仍然鎖定。';
  const status = document.createElement('p'); status.setAttribute('role', 'status');
  const list = document.createElement('div'); list.className = 'companion-title-list';
  let busy = false;
  for (const title of EXP_TITLES) {
    const button = document.createElement('button'); button.type = 'button';
    const locked = title.level > profile.highestLevel;
    button.disabled = locked;
    button.setAttribute('aria-pressed', String(profile.selectedTitle === title.id));
    button.textContent = locked ? '?' : `${title.name} · LV. ${title.level}`;
    if (locked) { button.className = 'companion-title-unknown'; button.setAttribute('aria-label', '尚未解鎖的稱號'); }
    button.onclick = async () => {
      if (busy) return;
      busy = true; status.textContent = '正在儲存…';
      try { await save(title.id); dialog.close(); }
      catch (error) { status.textContent = error.message || '未能儲存，請重試。'; }
      finally { busy = false; }
    };
    list.append(button);
  }
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '關閉 · Close'; close.onclick = () => dialog.close();
  dialog.append(heading, help, list, status, close);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog); dialog.showModal();
}

export function mountHomeworkExp({ rpc, session, changed }) {
  let profile = null, owner = '', last = 0, pending = '', pendingTask = null;
  const identity = () => { const s = session(); return s?.id && s?.token ? `${s.role}:${s.id}:${s.token}` : ''; };
  async function refresh(force = false) {
    const s = session(), key = identity();
    if (!key) { owner = ''; profile = null; return; }
    if (owner !== key) { owner = key; profile = null; last = 0; }
    if (pending === key) { try { await pendingTask; } catch { /* The original request reports the sync error. */ } return; }
    if (!force && Date.now() - last < 10000) return;
    pending = key; last = Date.now();
    try {
      pendingTask = rpc(s.role === 'student' ? 'companion_exp_student' : 'companion_exp_schedule_snapshot', s.role === 'student' ? { p_token: s.token } : { p_admin_token: s.token, p_student: s.id });
      const next = await pendingTask;
      if (identity() !== key) return;
      if (!profile || next.revision >= profile.revision) { profile = next; changed(); }
    } catch (error) { if (identity() === key) console.warn('Companion EXP sync unavailable.', error.message); }
    finally { if (pending === key) pending = ''; }
  }
  document.addEventListener('click', async event => {
    if (!event.target.closest('[data-character-level-rank]')) return;
    const s = session(); if (s?.role !== 'student') return;
    await refresh(true);
    const key = identity(); if (!profile || profile.id !== s.id) return;
    openTitlePicker(profile, async title => {
      if (identity() !== key) throw new Error('帳戶已變更，請重新登入。');
      const next = await rpc('companion_exp_student', { p_token: s.token, p_title: title });
      if (identity() === key) { profile = next; changed(); }
    });
  });
  addEventListener('focus', () => refresh(true));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(true); });
  setInterval(() => { if (!document.hidden && identity()) void refresh(true); }, 30000);
  return { refresh, snapshot: () => owner === identity() ? profile : null };
}
