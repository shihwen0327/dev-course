// =====================================================
// quiz.js — 講義最後的小測驗
//
// 講義 Markdown 裡這樣寫：
// ```quiz
// { "questions": [
//   { "q": "題目", "options": ["選項A", "選項B"], "answer": 0, "explain": "說明" }
// ] }
// ```
// answer 是正確選項的位置，從 0 開始數。
// =====================================================

const Quiz = {
  render(box, data, week) {
    const qs = data.questions || [];
    let html = `<div class="quiz card">`;

    qs.forEach((item, i) => {
      html += `<div class="quiz-q" data-i="${i}">
        <p><strong>Q${i + 1}.</strong> ${escapeHtml(item.q)}</p>`;
      item.options.forEach((opt, j) => {
        html += `<label><input type="radio" name="q${i}" value="${j}"> ${escapeHtml(opt)}</label>`;
      });
      html += `<div class="quiz-explain" hidden></div></div>`;
    });

    const last = window.Progress && window.Progress.getQuiz(week);
    html += `<div class="row">
        <button class="btn" id="quiz-submit">對答案</button>
        <span id="quiz-result" class="muted small">${last ? `上次成績：${last.score} / ${last.total}` : ""}</span>
      </div></div>`;
    box.innerHTML = html;

    document.getElementById("quiz-submit").addEventListener("click", () => {
      let score = 0;
      qs.forEach((item, i) => {
        const qBox = box.querySelector(`.quiz-q[data-i="${i}"]`);
        const picked = qBox.querySelector("input:checked");
        const labels = qBox.querySelectorAll("label");
        labels.forEach((l) => l.classList.remove("correct", "wrong"));

        labels[item.answer].classList.add("correct");
        if (picked && Number(picked.value) === item.answer) {
          score++;
        } else if (picked) {
          labels[Number(picked.value)].classList.add("wrong");
        }
        const exp = qBox.querySelector(".quiz-explain");
        exp.textContent = item.explain || "";
        exp.hidden = !item.explain;
      });

      document.getElementById("quiz-result").textContent = `這次成績：${score} / ${qs.length}`;
      if (window.Progress) window.Progress.setQuiz(week, score, qs.length);
    });
  },
};

window.Quiz = Quiz;
