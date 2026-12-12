import { EXP_TITLES } from './companion-exp-titles.mjs';
import { openTitlePicker } from './companion-exp-connector.mjs?v=20261212-rules1';
import { mountRulesEditor } from './companion-exp-rules.mjs?v=20261212-rules1';
const $ = id => document.getElementById(`exp-${id}`);
const config = window.EDMUND_SUPABASE;
const client = window.supabase.createClient(config.url, config.anonKey, { auth: { persistSession: true, detectSessionInUrl: false } });
const adminKey = 'edmund-companion-exp-admin-v1';
const rulesPage = document.body.dataset.expPage === 'rules';
let adminToken = sessionStorage.getItem(adminKey) || '', profile = null, student = null, offset = 0, count = 0, epoch = 0;
const status = message => { $('status').textContent = message || ''; };
const number = value => Number(value).toLocaleString('en-HK');
async function rpc(name, args) {
  const { data: auth, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  if (!auth.session) { const { error } = await client.auth.signInAnonymously(); if (error) throw error; }
  const { data, error } = await client.rpc(name, args);
  if (error) throw error;
  return data;
}
function view(role) {
  $('login').hidden = role !== 'login'; $('student').hidden = role !== 'student'; $('admin').hidden = role !== 'admin' || rulesPage; $('logout').hidden = role === 'login';
  $('admin-nav').hidden = role !== 'admin';
  if ($('rules')) $('rules').hidden = role !== 'admin' || !rulesPage;
}
const rulesEditor = rulesPage ? mountRulesEditor({ request: changes => rpc('companion_exp_rules', { p_token: adminToken, ...(changes ? { p_changes: changes } : {}) }), status }) : null;
function studentSession() { const s = window.EdmundSystemNav?.getStudentSession?.(); return s?.role === 'student' && !s.impersonatedByAdmin ? s : null; }
function renderStudent() {
  $('student-name').textContent = `${profile.name} 的學習旅程`;
  $('level').textContent = `LV. ${number(profile.level)}`; $('title').textContent = `${profile.title} ▾`;
  $('progress-text').textContent = `${number(profile.levelXp)} / 1,000 XP`; $('progress').value = profile.levelXp;
  $('total').textContent = `${number(profile.totalXp)} XP`; $('highest').textContent = `LV. ${number(profile.highestLevel)}`;
  const unlocked = EXP_TITLES.filter(t => t.level <= profile.highestLevel); $('unlocked').textContent = `${unlocked.length} / ${EXP_TITLES.length}`;
  const next = EXP_TITLES.find(t => t.level > profile.highestLevel);
  $('next-title').textContent = next ? '下一個稱號：?' : '所有稱號已解鎖！';
}
async function showStudent() {
  if (rulesPage) { view('login'); return; }
  student = studentSession(); if (!student) { view('login'); return; }
  const run = ++epoch, result = await rpc('companion_exp_student', { p_token: student.token });
  if (run !== epoch) return;
  profile = result; renderStudent(); view('student');
}
async function admin(action, payload = {}) { return rpc('companion_exp_admin', { p_token: adminToken, p_action: action, p_payload: payload }); }
async function search() {
  if (rulesPage) { await rulesEditor.load(); view('admin'); return; }
  const run = ++epoch;
  $('students').textContent = '正在搜尋…';
  const result = await admin('search', { query: $('search').value.trim(), offset });
  if (run !== epoch) return;
  view('admin'); $('students').replaceChildren(); count = result.students.length;
  for (const account of result.students) {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = account.name;
    button.onclick = () => loadStudent(account.id).catch(error => status(error.message)); $('students').append(button);
  }
  if (!count) $('students').textContent = '找不到相符帳戶。';
  $('prev').disabled = offset === 0; $('next').disabled = count < 50;
}
async function loadStudent(id) {
  const run = ++epoch, result = await admin('get', { studentId: id });
  if (run !== epoch) return;
  profile = result; $('edit-name').textContent = `${profile.name} · EXP 管理`; $('edit-form').hidden = false;
  const f = $('edit-form').elements; f.level.value = profile.level; f.levelXp.value = profile.levelXp; f.totalXp.value = profile.totalXp; f.reason.value = '';
  $('current').textContent = `目前：LV. ${number(profile.level)} · ${number(profile.totalXp)} XP · ${profile.title}`;
  preview(); status();
}
function preview() {
  if (!profile) return;
  const xp = Number($('edit-form').elements.totalXp.value);
  $('change-preview').textContent = `將調整為 LV. ${number(Math.floor(xp / 1000) + 1)} · ${number(xp)} XP（目前 ${number(profile.totalXp)} XP）`;
}
$('edit-form').addEventListener('input', event => {
  const f = $('edit-form').elements;
  if (event.target.name === 'level' || event.target.name === 'levelXp') f.totalXp.value = Math.max(0, (Number(f.level.value) - 1) * 1000 + Number(f.levelXp.value));
  else if (event.target.name === 'totalXp') { const total = Number(f.totalXp.value); f.level.value = Math.floor(total / 1000) + 1; f.levelXp.value = total % 1000; }
  preview();
});
$('edit-form').addEventListener('submit', async event => {
  event.preventDefault(); const f = event.currentTarget.elements, button = event.submitter;
  const selected = profile, xp = Number(f.totalXp.value); if (!selected || !Number.isSafeInteger(xp)) { status('請輸入整數 XP。'); return; }
  button.disabled = true;
  try {
    await admin('set', { studentId: selected.id, revision: selected.revision, totalXp: xp, reason: f.reason.value.trim() });
    await loadStudent(selected.id); status('已儲存。功課系統會同步顯示新的等級與經驗。');
  } catch (error) { status(error.message); }
  finally { button.disabled = false; }
});
$('login-form').addEventListener('submit', async event => {
  event.preventDefault(); const form = event.currentTarget, button = event.submitter, values = new FormData(form); button.disabled = true; status();
  try {
    const args = { p_name: String(values.get('username')).trim(), p_password: String(values.get('password')) };
    if (values.get('role') === 'admin') {
      const result = await rpc('companion_exp_admin_login', args);
      if (!result?.token) throw new Error('帳戶、密碼不正確，或嘗試次數過多。請稍後重試。');
      adminToken = result.token; sessionStorage.setItem(adminKey, adminToken); offset = 0; await search();
    } else {
      const rows = await rpc('flashcard_student_login', args), account = rows?.[0];
      if (!account?.session_token) throw new Error('學生帳戶或密碼不正確。');
      adminToken = ''; sessionStorage.removeItem(adminKey);
      window.EdmundSystemNav.rememberStudentSession({ role: 'student', id: account.id, name: account.name, token: account.session_token });
      await showStudent();
    }
  } catch (error) { status(error.message); }
  finally { form.elements.password.value = ''; button.disabled = false; }
});
$('title').onclick = () => {
  if (!profile || !student) return;
  const key = student.token;
  openTitlePicker(profile, async title => {
    if (studentSession()?.token !== key) throw new Error('請重新登入。');
    profile = await rpc('companion_exp_student', { p_token: key, p_title: title }); renderStudent();
  });
};
$('refresh').onclick = () => showStudent().catch(error => status(error.message));
$('reload-student').onclick = () => profile && loadStudent(profile.id).catch(error => status(error.message));
$('search-form').onsubmit = event => { event.preventDefault(); offset = 0; search().catch(error => status(error.message)); };
$('prev').onclick = () => { offset = Math.max(0, offset - 50); search().catch(error => status(error.message)); };
$('next').onclick = () => { offset += 50; search().catch(error => status(error.message)); };
$('logout').onclick = async () => {
  ++epoch; if (adminToken) { try { await admin('logout'); } catch { /* Clear local session even after expiry. */ } }
  else window.EdmundSystemNav?.forgetStudentSession?.();
  adminToken = ''; student = null; profile = null; sessionStorage.removeItem(adminKey); $('students').replaceChildren(); $('edit-form').hidden = true; view('login'); status();
};
addEventListener('focus', () => { if (!$('student').hidden) showStudent().catch(error => status(error.message)); });
try { if (adminToken) await search(); else await showStudent(); }
catch (error) { adminToken = ''; sessionStorage.removeItem(adminKey); view('login'); status(error.message); }
