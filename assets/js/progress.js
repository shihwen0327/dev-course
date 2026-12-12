// =====================================================
// progress.js — 進度、筆記、測驗成績的儲存與同步
//
// 做法：
// 1. 所有資料先存在瀏覽器（localStorage），沒網路也能用。
// 2. 有設定 Apps Script 網址和 Token 時，再同步到 Google 試算表。
// 3. 送不出去的修改放進「待同步」清單，下次連上再送。
// 4. 兩邊資料不同時，以 updated_at（更新時間）比較新的為準。
//
// 網址和 Token 只存在這台裝置的瀏覽器，不會進 GitHub。
// =====================================================

const Progress = (function () {
  const STATE_KEY = "devcourse.state";
  const CONFIG_KEY = "devcourse.config";

  // ---------- 讀寫 localStorage ----------
  function readLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback; // 無痕模式等情況可能讀不到
    }
  }
  function writeLocal(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 存不了就算了 */ }
  }

  let state = readLocal(STATE_KEY, { progress: {}, notes: {}, quiz: {}, pending: [] });
  let config = readLocal(CONFIG_KEY, { url: "", token: "" });
  let syncStatus = "local"; // local / ok / pending / error
  let syncMessage = "";

  function save() { writeLocal(STATE_KEY, state); }
  function now() { return new Date().toISOString(); }
  function isConfigured() { return Boolean(config.url && config.token); }

  // ---------- 跟 Apps Script 溝通 ----------
  async function apiGet(params) {
    const url = config.url + "?" + new URLSearchParams({ ...params, token: config.token });
    const res = await fetch(url);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "伺服器回傳錯誤");
    return data;
  }

  async function apiPost(action, data) {
    // 用 text/plain 送出，瀏覽器就不會先發 CORS 預檢請求（Apps Script 不支援預檢）
    const res = await fetch(config.url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: config.token, action: action, data: data }),
    });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error || "伺服器回傳錯誤");
  }

  // ---------- 合併雲端資料（新的蓋舊的） ----------
  function mergeRemote(remote) {
    (remote.progress || []).forEach((r) => {
      const local = state.progress[r.week];
      if (!local || String(r.updated_at) > String(local.updated_at || "")) {
        state.progress[r.week] = { status: r.status, started_at: r.started_at, completed_at: r.completed_at, updated_at: r.updated_at };
      }
    });
    (remote.notes || []).forEach((r) => {
      const local = state.notes[r.week];
      if (!local || String(r.updated_at) > String(local.updated_at || "")) {
        state.notes[r.week] = { note: r.note, updated_at: r.updated_at };
      }
    });
    (remote.quiz || []).forEach((r) => {
      const local = state.quiz[r.week];
      if (!local || String(r.answered_at) > String(local.answered_at || "")) {
        state.quiz[r.week] = { score: r.score, total: r.total, answered_at: r.answered_at };
      }
    });
    save();
  }

  // ---------- 送出待同步清單 ----------
  async function flush() {
    if (!isConfigured()) { setSync("local"); return; }
    while (state.pending.length > 0) {
      const op = state.pending[0];
      try {
        await apiPost(op.action, op.data);
        state.pending.shift();
        save();
      } catch (e) {
        setSync("error", e.message);
        return;
      }
    }
    setSync("ok");
  }

  // 新增一筆修改：先存本機，再排隊送出
  function enqueue(action, data) {
    // 同一週、同一種動作只留最新的一筆
    state.pending = state.pending.filter((op) => !(op.action === action && op.data.week === data.week));
    state.pending.push({ action: action, data: data });
    save();
    setSync(isConfigured() ? "pending" : "local");
    flush();
  }

  // ---------- 同步狀態顯示 ----------
  const SYNC_TEXT = {
    local: "只存在這台裝置",
    ok: "已同步 ✓",
    pending: "待同步…",
    error: "同步失敗",
  };
  function setSync(status, message) {
    syncStatus = status;
    syncMessage = message || "";
    document.querySelectorAll(".sync-badge").forEach((el) => {
      el.className = "sync-badge " + status;
      el.textContent = SYNC_TEXT[status] + (syncMessage ? "：" + syncMessage : "");
    });
  }

  // =====================================================
  // 對外提供的功能
  // =====================================================

  // 頁面載入時：先下載雲端資料合併，再送出待同步清單
  async function init() {
    if (!isConfigured()) { setSync("local"); return; }
    try {
      mergeRemote(await apiGet({ action: "all" }));
      await flush();
    } catch (e) {
      setSync("error", e.message);
    }
  }

  function getStatus(week) {
    return (state.progress[week] && state.progress[week].status) || "todo";
  }

  function setStatus(week, status) {
    const old = state.progress[week] || {};
    const t = now();
    const rec = {
      status: status,
      started_at: old.started_at || t,
      completed_at: status === "done" ? t : "",
      updated_at: t,
    };
    state.progress[week] = rec;
    enqueue("setProgress", { week: week, ...rec });
  }

  function getNote(week) { return (state.notes[week] && state.notes[week].note) || ""; }
  function setNote(week, note) {
    const rec = { note: note, updated_at: now() };
    state.notes[week] = rec;
    enqueue("setNote", { week: week, ...rec });
  }

  function getQuiz(week) { return state.quiz[week] || null; }
  function setQuiz(week, score, total) {
    const rec = { score: score, total: total, answered_at: now() };
    state.quiz[week] = rec;
    enqueue("setQuiz", { week: week, ...rec });
  }

  // 講義頁下方：筆記＋完成按鈕
  function renderLessonTools(week) {
    if (getStatus(week) === "todo") setStatus(week, "doing"); // 打開講義就算開始

    const box = document.getElementById("lesson-tools");
    box.innerHTML = `
      <h2>我的筆記</h2>
      <div class="card">
        <textarea id="note-input" placeholder="回顧問題的答案、不懂的地方、想問 Claude 的問題…"></textarea>
        <div class="row" style="margin-top:8px; justify-content:space-between">
          <span class="sync-badge"></span>
          <span class="row">
            <button id="note-save" class="btn secondary">儲存筆記</button>
            <button id="done-btn" class="btn"></button>
          </span>
        </div>
      </div>`;

    const input = document.getElementById("note-input");
    const doneBtn = document.getElementById("done-btn");
    input.value = getNote(week);

    function refreshDone() {
      doneBtn.textContent = getStatus(week) === "done" ? "已完成 ✓（點一下取消）" : "完成本週";
    }
    refreshDone();

    document.getElementById("note-save").addEventListener("click", () => {
      if (input.value !== getNote(week)) setNote(week, input.value);
    });
    input.addEventListener("blur", () => { if (input.value !== getNote(week)) setNote(week, input.value); });
    doneBtn.addEventListener("click", () => {
      setStatus(week, getStatus(week) === "done" ? "doing" : "done");
      refreshDone();
    });
    setSync(syncStatus, syncMessage);
  }

  // 設定頁
  function renderSettings() {
    const box = document.getElementById("settings-box");
    box.innerHTML = `
      <p>把 Apps Script 部署後的網址和 Token 填在這裡，進度就會同步到 Google 試算表。<br>
      <span class="muted small">設定方式見 repo 的 <code>apps-script/SETUP.md</code>。這兩個值只存在這台裝置的瀏覽器，手機和電腦要各填一次。</span></p>
      <div class="field">
        <label for="cfg-url">Web App 網址</label>
        <input id="cfg-url" type="url" placeholder="https://script.google.com/macros/s/……/exec">
      </div>
      <div class="field">
        <label for="cfg-token">Token</label>
        <input id="cfg-token" type="password" autocomplete="off">
      </div>
      <div class="row">
        <button id="cfg-save" class="btn">儲存並測試連線</button>
        <button id="cfg-sync" class="btn secondary">立即同步</button>
        <button id="cfg-clear" class="btn secondary">清除設定</button>
      </div>
      <p id="cfg-msg" class="small"></p>
      <p><span class="sync-badge"></span></p>
      <p class="muted small">待同步：<span id="cfg-pending">${state.pending.length}</span> 筆</p>`;

    const urlIn = document.getElementById("cfg-url");
    const tokenIn = document.getElementById("cfg-token");
    const msg = document.getElementById("cfg-msg");
    urlIn.value = config.url;
    tokenIn.value = config.token;

    document.getElementById("cfg-save").addEventListener("click", async () => {
      config = { url: urlIn.value.trim(), token: tokenIn.value.trim() };
      writeLocal(CONFIG_KEY, config);
      msg.textContent = "測試中…";
      try {
        await apiGet({ action: "ping" });
        msg.textContent = "連線成功 ✓ 正在同步…";
        await init();
        msg.textContent = "連線成功 ✓ 已同步";
      } catch (e) {
        msg.textContent = "連線失敗：" + e.message + "（確認網址結尾是 /exec、Token 沒有多複製空白）";
      }
      document.getElementById("cfg-pending").textContent = state.pending.length;
    });

    document.getElementById("cfg-sync").addEventListener("click", async () => {
      await init();
      document.getElementById("cfg-pending").textContent = state.pending.length;
    });

    document.getElementById("cfg-clear").addEventListener("click", () => {
      config = { url: "", token: "" };
      writeLocal(CONFIG_KEY, config);
      urlIn.value = ""; tokenIn.value = "";
      setSync("local");
      msg.textContent = "已清除（本機的進度還在）";
    });
    setSync(syncStatus, syncMessage);
  }

  return { init, getStatus, setStatus, getNote, setNote, getQuiz, setQuiz, renderLessonTools, renderSettings };
})();

window.Progress = Progress;
