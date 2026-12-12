// =====================================================
// app.js — 課程網站的共用程式
// 每個 HTML 頁面的 <body> 有 data-page="index" 這種標記，
// 這支程式看標記決定要執行哪一段。
// =====================================================

// 把數字補成兩位數：1 → "01"（講義檔名用 week-01.md）
function pad2(n) {
  return String(n).padStart(2, "0");
}

// 避免文字裡的 < > & 被當成 HTML（安全處理）
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 讀取 JSON 檔（例如 data/course.json）
async function loadJson(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(path + " 讀取失敗（" + res.status + "）");
  return res.json();
}

// 取得某一週的進度狀態。Progress 物件由 progress.js 提供；
// 如果沒載入 progress.js，就當作「未開始」。
function getStatus(week) {
  if (window.Progress) return window.Progress.getStatus(week);
  return "todo";
}

const STATUS_LABEL = { todo: "未開始", doing: "進行中", done: "完成 ✓" };

// -----------------------------------------------------
// 首頁：列出 6 個階段 × 24 週
// -----------------------------------------------------
async function initIndex() {
  const course = await loadJson("data/course.json");
  const box = document.getElementById("phases");
  let html = "";

  for (const phase of course.phases) {
    html += `<section class="phase">
      <div class="phase-head">
        <h2>第 ${phase.id} 階段　${escapeHtml(phase.title)}</h2>
        <span class="muted small">${escapeHtml(phase.en)}／${escapeHtml(phase.ja)}</span>
      </div>
      <ul class="week-list">`;

    for (const w of course.weeks.filter((x) => x.phase === phase.id)) {
      const st = getStatus(w.week);
      html += `<li class="week-item">
        <a href="lesson.html?w=${pad2(w.week)}">
          <span class="week-no">W${w.week}</span>
          <span>
            <span class="week-title">${escapeHtml(w.title)}</span><br>
            <span class="muted small">${escapeHtml(w.exercise)}</span>
          </span>
          <span class="status ${st}">${STATUS_LABEL[st]}</span>
        </a>
      </li>`;
    }
    html += `</ul></section>`;
  }
  box.innerHTML = html;

  // 進度條與「下一課」按鈕
  const total = course.weeks.length;
  const done = course.weeks.filter((w) => getStatus(w.week) === "done").length;
  document.getElementById("progress-text").textContent = `已完成 ${done} / ${total} 週`;
  document.getElementById("progress-fill").style.width = (done / total) * 100 + "%";

  const next = course.weeks.find((w) => getStatus(w.week) !== "done") || course.weeks[0];
  const nextBtn = document.getElementById("next-btn");
  nextBtn.href = "lesson.html?w=" + pad2(next.week);
  nextBtn.textContent = `繼續：W${next.week} ${next.title}`;
}

// -----------------------------------------------------
// 講義頁：lesson.html?w=01 → 讀取 lessons/week-01.md
// -----------------------------------------------------
async function initLesson() {
  const params = new URLSearchParams(location.search);
  const weekNo = parseInt(params.get("w") || "1", 10);
  const course = await loadJson("data/course.json");
  const info = course.weeks.find((w) => w.week === weekNo);

  if (!info) {
    document.getElementById("lesson").innerHTML = "<p>找不到這一週。</p>";
    return;
  }

  const phase = course.phases.find((p) => p.id === info.phase);
  document.title = `W${weekNo} ${info.title}｜dev-course`;
  document.getElementById("lesson-title").textContent = `W${weekNo}　${info.title}`;
  document.getElementById("lesson-meta").innerHTML = `
    <span class="tag">第 ${phase.id} 階段：${escapeHtml(phase.title)}</span>
    <span class="tag">預估 ${info.minutes} 分鐘</span>`;

  const body = document.getElementById("lesson");
  const res = await fetch(`lessons/week-${pad2(weekNo)}.md`, { cache: "no-cache" });

  if (!res.ok) {
    // 講義還沒寫好：先顯示本週目標
    body.innerHTML = `<div class="card">
      <p><strong>本週講義尚未完成。</strong>先看本週目標：</p>
      <ul>${info.goals.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}</ul>
      <p class="muted small">練習：${escapeHtml(info.exercise)}</p>
    </div>`;
  } else {
    let md = await res.text();

    // 把 ```quiz … ``` 區塊拿出來，交給 quiz.js 處理
    let quizData = null;
    md = md.replace(/```quiz\s*([\s\S]*?)```/, (_, json) => {
      try { quizData = JSON.parse(json); } catch (e) { console.error("測驗 JSON 格式錯誤", e); }
      return '<div id="quiz-box"></div>';
    });

    body.innerHTML = marked.parse(md);

    // 表格外面包一層，手機上可以左右滑
    body.querySelectorAll("table").forEach((t) => {
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      t.parentNode.insertBefore(wrap, t);
      wrap.appendChild(t);
    });

    const quizBox = document.getElementById("quiz-box");
    if (quizBox && quizData && window.Quiz) window.Quiz.render(quizBox, quizData, weekNo);
  }

  // 筆記與完成按鈕（progress.js 載入時才顯示）
  if (window.Progress) window.Progress.renderLessonTools(weekNo);

  // 上一週／下一週
  const prev = weekNo > 1 ? `<a class="btn secondary" href="lesson.html?w=${pad2(weekNo - 1)}">← W${weekNo - 1}</a>` : "<span></span>";
  const next = weekNo < course.weeks.length ? `<a class="btn secondary" href="lesson.html?w=${pad2(weekNo + 1)}">W${weekNo + 1} →</a>` : "<span></span>";
  document.getElementById("lesson-nav").innerHTML = prev + next;
}

// -----------------------------------------------------
// 術語表：搜尋＋依週次篩選
// -----------------------------------------------------
async function initGlossary() {
  const terms = await loadJson("data/glossary.json");
  const course = await loadJson("data/course.json");
  const search = document.getElementById("g-search");
  const phaseSel = document.getElementById("g-phase");

  phaseSel.innerHTML = `<option value="">全部階段</option>` +
    course.phases.map((p) => `<option value="${p.id}">第 ${p.id} 階段 ${escapeHtml(p.title)}</option>`).join("");

  // 週次 → 階段 對照
  const weekToPhase = {};
  course.weeks.forEach((w) => (weekToPhase[w.week] = w.phase));

  function render() {
    const q = search.value.trim().toLowerCase();
    const ph = phaseSel.value;
    const rows = terms.filter((t) => {
      const hit = [t.zh, t.en, t.ja, t.desc].join(" ").toLowerCase().includes(q);
      const inPhase = !ph || String(weekToPhase[t.week]) === ph;
      return hit && inPhase;
    });
    document.getElementById("g-count").textContent = `${rows.length} 個術語`;
    document.getElementById("g-body").innerHTML = rows.map((t) => `<tr>
      <td><strong>${escapeHtml(t.zh)}</strong></td>
      <td>${escapeHtml(t.en)}</td>
      <td>${escapeHtml(t.ja)}</td>
      <td>${escapeHtml(t.desc)}</td>
      <td><a href="lesson.html?w=${pad2(t.week)}">W${t.week}</a></td>
    </tr>`).join("");
  }

  search.addEventListener("input", render);
  phaseSel.addEventListener("change", render);
  render();
}

// -----------------------------------------------------
// 依頁面標記啟動
// -----------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  const page = document.body.dataset.page;
  try {
    if (window.Progress) await window.Progress.init();
    if (page === "index") await initIndex();
    if (page === "lesson") await initLesson();
    if (page === "glossary") await initGlossary();
    if (page === "settings" && window.Progress) window.Progress.renderSettings();
  } catch (err) {
    console.error(err);
    const main = document.querySelector("main");
    main.insertAdjacentHTML("afterbegin",
      `<div class="card" style="border-color:#c62828">載入失敗：${escapeHtml(err.message)}<br>
      <span class="small muted">如果你是直接雙擊打開 HTML 檔，請改用本機伺服器（見 README）。</span></div>`);
  }
});
