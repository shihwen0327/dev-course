/**
 * dev-course 進度 API（Google Apps Script）
 *
 * 這支程式放在 Google 試算表的「擴充功能 → Apps Script」裡。
 * 課程網站會透過網址呼叫它，把進度、筆記、測驗成績存到試算表。
 *
 * 第一次使用：照 apps-script/SETUP.md 的步驟做。
 */

// 三張工作表的名稱與欄位（表頭）
const SHEETS = {
  progress: ['week', 'status', 'started_at', 'completed_at', 'updated_at'],
  notes: ['week', 'note', 'updated_at'],
  quiz: ['week', 'score', 'total', 'answered_at'],
};

// ------------------------------------------------------------
// 只要執行一次：建立三張工作表和表頭
// ------------------------------------------------------------
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(function (name) {
    let sheet = ss.getSheetByName(name);
    if (!sheet) sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, SHEETS[name].length).setValues([SHEETS[name]]);
    sheet.setFrozenRows(1);
  });
  Logger.log('工作表建立完成');
}

// ------------------------------------------------------------
// 只要執行一次：產生一組密碼（Token），存在「指令碼屬性」
// 執行後到「執行紀錄」複製 Token，貼到課程網站的設定頁。
// Token 不會出現在程式碼或 GitHub 上。
// ------------------------------------------------------------
function createToken() {
  const token = Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('TOKEN', token);
  Logger.log('你的 Token：' + token);
}

// ------------------------------------------------------------
// 網站用 GET 讀資料：…/exec?action=all&token=xxxx
// ------------------------------------------------------------
function doGet(e) {
  const p = e.parameter || {};
  if (!checkToken(p.token)) return json({ ok: false, error: 'Token 錯誤' });

  if (p.action === 'all') {
    return json({
      ok: true,
      progress: readSheet('progress'),
      notes: readSheet('notes'),
      quiz: readSheet('quiz'),
    });
  }
  if (p.action === 'ping') return json({ ok: true, message: '連線成功' });
  return json({ ok: false, error: '不認識的 action：' + p.action });
}

// ------------------------------------------------------------
// 網站用 POST 寫資料。內容是 JSON 文字：
// { "token": "...", "action": "setProgress", "data": { "week": 1, ... } }
// ------------------------------------------------------------
function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: '內容不是 JSON' });
  }
  if (!checkToken(body.token)) return json({ ok: false, error: 'Token 錯誤' });

  // 鎖住，避免手機和電腦同時寫入時資料打架
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = body.data || {};
    if (body.action === 'setProgress') {
      upsert('progress', d.week, [d.week, d.status, d.started_at || '', d.completed_at || '', d.updated_at]);
    } else if (body.action === 'setNote') {
      upsert('notes', d.week, [d.week, safeText(d.note), d.updated_at]);
    } else if (body.action === 'setQuiz') {
      upsert('quiz', d.week, [d.week, d.score, d.total, d.answered_at]);
    } else {
      return json({ ok: false, error: '不認識的 action：' + body.action });
    }
    return json({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// ------------------------------------------------------------
// 以下是小工具
// ------------------------------------------------------------

// 筆記開頭是 = + - @ 時，試算表會當成公式；前面加 ' 讓它保持文字
function safeText(text) {
  text = String(text || '');
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

// 檢查 Token 是否正確
function checkToken(token) {
  const saved = PropertiesService.getScriptProperties().getProperty('TOKEN');
  return saved && token === saved;
}

// 把物件轉成 JSON 回應
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// 讀整張工作表 → 物件陣列 [{week:1, status:"done", ...}, ...]
function readSheet(name) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  const values = sheet.getDataRange().getValues();
  const header = values.shift();
  return values.map(function (row) {
    const obj = {};
    header.forEach(function (key, i) {
      const v = row[i];
      obj[key] = v instanceof Date ? v.toISOString() : v;
    });
    return obj;
  });
}

// 同一週已經有資料就覆蓋，沒有就新增一列
function upsert(name, week, rowValues) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  const weeks = sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), 1).getValues();
  for (let i = 0; i < weeks.length; i++) {
    if (Number(weeks[i][0]) === Number(week)) {
      sheet.getRange(i + 2, 1, 1, rowValues.length).setValues([rowValues]);
      return;
    }
  }
  sheet.appendRow(rowValues);
}
