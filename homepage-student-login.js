(function initialiseHomepageStudentLogin() {
  "use strict";
  const trigger = document.querySelector("[data-homepage-student-login]");
  const access = document.querySelector("[data-homepage-student-access]");
  const greeting = document.querySelector("[data-homepage-student-greeting]");
  const logoutButton = document.querySelector("[data-homepage-student-logout]");
  const dialog = document.querySelector("[data-homepage-login-dialog]");
  const form = dialog?.querySelector("[data-homepage-login-form]");
  const status = dialog?.querySelector("[data-homepage-login-status]");
  const submit = dialog?.querySelector("[data-homepage-login-submit]");
  const password = dialog?.querySelector("[name=password]");
  const passwordToggle = dialog?.querySelector("[data-homepage-password-toggle]");
  let client = null;
  if (!trigger || !access || !greeting || !logoutButton || !dialog || !form || !status || !submit) return;
  function greetingWord() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Hong_Kong", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const hour = Number(parts.find(part => part.type === "hour")?.value || 0);
    if (hour >= 5 && hour < 12) return "早晨";
    if (hour >= 12 && hour < 18) return "午安";
    return "晚安";
  }
  function renderSession() {
    const session = window.EdmundSystemNav?.getStudentSession?.();
    const loggedIn = Boolean(session?.role === "student" && session?.token && session?.name);
    trigger.hidden = loggedIn; greeting.hidden = !loggedIn; logoutButton.hidden = !loggedIn;
    if (loggedIn) greeting.textContent = `${greetingWord()}, ${session.name}!`;
    access.dataset.loggedIn = String(loggedIn);
  }
  function setStatus(message, state = "") { status.textContent = message; status.dataset.state = state; }
  function ensureClient() {
    if (client) return client;
    const configuration = window.EDMUND_SUPABASE || {};
    if (!window.supabase?.createClient || !configuration.url || !configuration.anonKey) throw new Error("登入服務暫時未能載入，請重新整理頁面。");
    client = window.supabase.createClient(configuration.url, configuration.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
    return client;
  }
  async function authenticated({ create = true } = {}) {
    const supabaseClient = ensureClient();
    let current = await supabaseClient.auth.getSession();
    if (current.error) throw current.error;
    if (!current.data?.session?.user?.id && create) {
      const signIn = await supabaseClient.auth.signInAnonymously();
      if (signIn.error) throw signIn.error;
      current = { data: { session: signIn.data?.session || null } };
    }
    return { client: supabaseClient, session: current.data?.session || null };
  }
  // The mansion signs in here and calls the schedule RPCs on the same client.
  if (dialog.hasAttribute("data-study-book")) dialog.studyConnection = authenticated;
  // Only retry errors returned before PostgREST could dispatch the RPC.
  // Never repeat a login after an ambiguous network failure or a rejected password.
  function unavailable(error) {
    return /^PGRST00[0-3]$/.test(error?.code || "")
      || /could not query the database for the schema cache/i.test(error?.message || "");
  }
  const recoveryMessage = "登入服務暫時未能連線，請稍後再按「登入」。毋須重設密碼。";
  let activeLogin = null;

  async function withRecovery(request, signal, onRetry) {
    const delays = [1200, 3000, 7000];
    for (let attempt = 0; !signal.aborted; attempt++) {
      const { data, error } = await request();
      if (signal.aborted) return null;
      if (!error) return Array.isArray(data) ? data[0] : null;
      if (!unavailable(error) || attempt >= delays.length) throw error;
      onRetry?.(attempt + 1, delays.length);
      await new Promise(resolve => {
        const timer = setTimeout(done, delays[attempt] + Math.random() * 500);
        function done() {
          clearTimeout(timer);
          signal.removeEventListener("abort", done);
          resolve();
        }
        signal.addEventListener("abort", done, { once: true });
      });
    }
    return null;
  }

  const resume = new AbortController();
  async function restore() {
    try {
      const auth = await authenticated({ create: false });
      if (!auth.session?.user?.id) return;
      const student = await withRecovery(
        () => auth.client.rpc("homepage_student_resume").abortSignal(resume.signal),
        resume.signal
      );
      if (resume.signal.aborted) return;
      if (student?.session_token && student?.name) window.EdmundSystemNav?.rememberStudentSession?.({ token: student.session_token, id: student.id, name: student.name, role: "student", access: student.access });
    } catch (error) { if (!resume.signal.aborted) console.warn("Student session restore unavailable", error?.code); }
    finally { renderSession(); }
  }
  trigger.addEventListener("click", () => { cancelLogin(); resume.abort(); form.reset(); setStatus(""); password.type = "password"; passwordToggle.textContent = "顯示"; dialog.showModal(); setTimeout(() => form.elements.username.focus(), 0); });
  dialog.querySelector("[data-homepage-login-cancel]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  passwordToggle.addEventListener("click", () => { const show = password.type === "password"; password.type = show ? "text" : "password"; passwordToggle.textContent = show ? "隱藏" : "顯示"; password.focus(); });
  function cancelLogin() {
    activeLogin?.abort();
    activeLogin = null;
    submit.disabled = false;
  }
  dialog.addEventListener("close", () => {
    if (!dialog.open) cancelLogin();
  });
  form.addEventListener("input", () => {
    if (activeLogin) {
      cancelLogin();
      setStatus("");
    }
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (activeLogin || !dialog.open) return;
    const username = String(form.elements.username.value || "").trim();
    const passwordValue = String(form.elements.password.value || "");
    if (!username || !passwordValue) { setStatus("請輸入學生名稱及密碼。", "error"); return; }
    resume.abort();
    const login = new AbortController();
    activeLogin = login;
    submit.disabled = true;
    setStatus("正在核對學生帳戶…");
    try {
      const auth = await authenticated();
      if (login.signal.aborted || !dialog.open) return;
      const student = await withRecovery(
        () => auth.client.rpc("homepage_student_login", { p_name: username, p_password: passwordValue }).abortSignal(login.signal),
        login.signal,
        (attempt, limit) => setStatus(`登入服務暫時繁忙，正在自動重試（${attempt}/${limit}）…`)
      );
      if (login.signal.aborted || !dialog.open) return;
      if (!student?.session_token || !student?.name) {
        setStatus("學生名稱或密碼不正確。", "error");
        return;
      }
      if (!window.EdmundSystemNav?.rememberStudentSession?.({ token: student.session_token, id: student.id, name: student.name, role: "student", access: student.access })) {
        setStatus("瀏覽器未能儲存登入，請檢查私隱設定後再試。", "error");
        return;
      }
      form.reset();
      dialog.close();
      renderSession();
    } catch (error) {
      if (login.signal.aborted || !dialog.open) return;
      const badCredentials = error?.code === "invalid_credentials" || /學生名稱或密碼不正確/.test(error?.message || "");
      setStatus(badCredentials ? "學生名稱或密碼不正確。" : recoveryMessage, "error");
    } finally {
      if (activeLogin === login) {
        activeLogin = null;
        submit.disabled = false;
      }
    }
  });
  logoutButton.addEventListener("click", async () => {
    resume.abort();
    cancelLogin();
    try { const auth = await authenticated({ create: false }); if (auth.session?.user?.id) await auth.client.rpc("homepage_student_forget_device"); await auth.client.auth.signOut({ scope: "local" }); }
    catch (error) { console.warn("Homepage device logout failed", error); }
    finally { window.EdmundSystemNav?.forgetStudentSession?.(); renderSession(); }
  });
  window.addEventListener("edmund-student-session-change", renderSession);
  renderSession(); void restore(); setInterval(renderSession, 60000);
})();
