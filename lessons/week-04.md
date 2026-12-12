## 1. 本週目標

- [ ] 看到程式碼時，認得出是 **HTML、CSS 還是 JS**，大概在做什麼
- [ ] 會用 **F12 開發者工具** 找到畫面上的東西對應哪段程式碼
- [ ] 會請 Claude Code 指出「**這個功能在哪個檔案、第幾行**」

> 這週**不寫程式**。目標是看到 Claude 的修改時，能說出「它在改外觀」「它在改按鈕的動作」。

## 2. 為什麼要學這個

審查 PR 時你會看到這種畫面：

```
- <button>確定</button>
+ <button>保存</button>
```

紅色（-）是刪掉的、綠色（+）是加上的。看得懂大意的話，你一眼就能確認「它把按鈕文字從確定改成保存」，不用每次都問 Claude「你改了什麼」。

## 3. 原理

### 3.1 HTML：用標籤包起來

```html
<h1>工程用語對照表</h1>
<p>現場常用的用語</p>
<button id="search-btn">搜尋</button>
```

| 看到什麼 | 意思 |
|---|---|
| `<h1>…</h1>` | 這是大標題，前後成對的叫**標籤（tag／タグ）** |
| `<p>…</p>` | 這是一段文字 |
| `<button>…</button>` | 這是按鈕 |
| `id="search-btn"` | 給按鈕取名字（**屬性 attribute／属性**），JS 和 CSS 用它找到這個按鈕 |

**認法**：很多 `< >`，像是用標籤把文字包起來 → HTML。

### 3.2 CSS：選誰＋怎麼改

```css
h1 {
  color: green;
  font-size: 24px;
}
```

| 看到什麼 | 意思 |
|---|---|
| `h1` | 要改「所有大標題」（**選擇器 selector／セレクタ**） |
| `color: green;` | 文字顏色改成綠色 |
| `font-size: 24px;` | 字體大小 24px |

**認法**：`名稱 { 屬性: 值; }` → CSS。看到 `color`、`size`、`margin`、`background` 這種詞，就是在改外觀。

### 3.3 JavaScript：當…的時候，就…

```js
const btn = document.getElementById("search-btn");   // 找到 id 是 search-btn 的按鈕

btn.addEventListener("click", function () {           // 當按鈕被點的時候
  alert("你按了搜尋");                                // 就跳出訊息
});
```

**認法**：有 `const`、`function`、`if`、`=>`、`addEventListener` → JS。

讀 JS 不用懂每個字，抓三個重點就好：
1. **找到什麼？** `getElementById("search-btn")` → 找搜尋按鈕
2. **什麼時候？** `"click"` → 被點的時候
3. **做什麼？** `alert(...)` → 跳出訊息

常見的「什麼時候」：

| 寫法 | 什麼時候 |
|---|---|
| `"click"` | 點一下 |
| `"input"` | 輸入框每打一個字 |
| `"change"` | 下拉選單換選項 |
| `"load"`／`DOMContentLoaded` | 頁面載入完成 |

### 3.4 Apps Script（`.gs`）

長得跟 JS 一樣，但在 Google 那邊執行。看到 `SpreadsheetApp`（試算表）、`doGet`／`doPost`（接收網頁的請求）就知道是後端。W11 會詳細說明。

### 3.5 註解：給人看的說明

| 語言 | 註解寫法 |
|---|---|
| HTML | `<!-- 這是註解 -->` |
| CSS | `/* 這是註解 */` |
| JS／Apps Script | `// 這是註解` |

註解不會執行，是寫給人看的。**要求 Claude 加繁體中文註解**，是看懂大意最快的方法。

## 4. 用 Claude Code 做

### 4.1 用 F12 找到畫面上的東西

1. 💻 Chrome 打開這個課程網站的首頁
2. 按 **F12** 打開**開發者工具（DevTools／デベロッパーツール）**
3. 按 **Ctrl＋Shift＋C**（或左上角箭頭 ↖），滑鼠點畫面上的「W1」方塊

✅ 應該看到：右邊跳到 `<span class="week-no">W1</span>` 這行。你剛剛用 F12 找到了「畫面上這個東西」對應的 HTML。

4. 上方切到 **Console** 分頁：這裡是 JS 出錯時顯示紅字的地方（W18 會用到）

### 4.2 請 Claude Code 帶你找程式碼

1. 💻 Claude Code → 新的工作階段 → `shihwen0327/dev-course`（這個課程網站）
2. 貼上：

> 這次**不要修改任何檔案**。我在學看懂程式碼大意，請用繁體中文、給零基礎的人回答，引用的程式碼每段不超過 10 行：
> 1. 術語表頁面的「搜尋框」，HTML 在哪個檔案第幾行？
> 2. 在搜尋框打字時，篩選表格的 JS 在哪個檔案、哪個函式？用「找到什麼／什麼時候／做什麼」三點說明
> 3. 網站的主色（綠色）是在哪個 CSS 檔案的哪一行設定的？如果要改成藍色，要改哪裡？
> 4. 講義頁下方「完成本週」按鈕，按下去之後資料會經過哪些檔案、最後存到哪裡？

3. 拿到回答後，自己到 GitHub 網頁打開那個檔案，找到它說的行數

✅ 應該看到：Claude 指出檔案和行數，你在 GitHub 上找得到同一段程式碼。

## 5. 審查清單

- [ ] Claude 沒有修改檔案
- [ ] 第 1 題的程式碼，你認得出是 HTML（有 `< >`）
- [ ] 第 2 題的程式碼，你認得出是 JS，並說得出「找到什麼／什麼時候／做什麼」
- [ ] 第 3 題的程式碼，你認得出是 CSS（`{ 屬性: 值; }`）
- [ ] 第 4 題你能畫出：按鈕 → `progress.js` → Apps Script → 試算表 的流程

## 6. 常見狀況

| 狀況 | 處理 |
|---|---|
| Claude 引用一大段程式碼，看不懂 | 回它「請只引用最重要的 5 行，每行用中文解釋」 |
| 行數跟 GitHub 上不一樣 | 可能看的是不同分支；GitHub 上方切換到 `main` 再看 |
| F12 打開是英文看不懂 | 開發者工具右上角齒輪 → Language 可以改中文或日文 |

## 7. 小測驗

```quiz
{ "questions": [
  { "q": "看到 .title { font-size: 20px; } 這段，它是什麼、在做什麼？", "options": ["HTML，加一個標題", "CSS，把 title 的字體改成 20px", "JS，按下去改字"], "answer": 1, "explain": "名稱 { 屬性: 值; } 是 CSS；font-size 是字體大小。" },
  { "q": "btn.addEventListener(\"click\", …) 的 \"click\" 代表？", "options": ["找到什麼", "什麼時候", "做什麼"], "answer": 1, "explain": "click 是事件：被點的時候。" },
  { "q": "PR 裡看到 - <p>舊</p> 和 + <p>新</p>，代表？", "options": ["加了兩段文字", "把「舊」改成「新」", "刪掉了整個檔案"], "answer": 1, "explain": "紅色 - 是刪掉的，綠色 + 是加上的，合起來就是替換。" },
  { "q": "看到 SpreadsheetApp.getActiveSpreadsheet()，這段程式最可能在？", "options": ["CSS 檔案", "Apps Script（.gs）", "HTML 檔案"], "answer": 1, "explain": "SpreadsheetApp 是 Google 試算表的功能，只在 Apps Script 裡用。" },
  { "q": "想快速看懂 Claude 寫的程式，最有效的方法是？", "options": ["自己背所有語法", "要求 Claude 加繁體中文註解", "不要看程式碼"], "answer": 1, "explain": "註解是寫給人看的說明，請 Claude 加上，就能看懂大意。" }
] }
```

## 8. 回顧問題

1. 打開你 W3 的對照表 PR，看 `style.css`，找出「主色」是哪一行。
2. 第 1 階段結束了。用一句話說明前端、後端、資料，以及 HTML、CSS、JS 各自的分工。

## 9. 本週術語

| 中文 | English | 日本語 |
|---|---|---|
| 標籤 | tag | タグ |
| 屬性 | attribute | 属性 |
| 選擇器 | selector | セレクタ |
| 事件 | event | イベント |
| 函式 | function | 関数 |
| 變數 | variable | 変数 |
| 註解 | comment | コメント |
| 開發者工具 | DevTools | デベロッパーツール |
| 主控台 | console | コンソール |
| 差異 | diff | 差分 |
