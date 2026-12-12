## 1. 本週目標

- [ ] 看懂 **變數、函式、事件**
- [ ] 會用 **DOM** 抓到網頁上的元素，改它的內容或隱藏它
- [ ] 幫對照表加上「**打字就即時篩選**」的搜尋框

## 2. 為什麼要學這個

HTML 是骨架、CSS 是外觀，**JavaScript（JS）是讓網頁會動的部分**：
F23P2 輸入 SUPPORT 編號就跳出圖面、CAD Viewer 雙指縮放、kakeibo 上傳 PDF 自動讀取——全部都是 JS。

Claude 給你的程式碼裡，最長、最難懂的通常就是 JS。這週先學最基本的 4 個概念，之後讀 Claude 的程式碼就有地方下手了。

## 3. 原理

### 3.1 變數：有名字的盒子

```js
const siteName = "工程用語對照表";   // const：放了就不換
let count = 0;                       // let：之後可以換
count = count + 1;                   // count 變成 1
```

**變數（variable／変数）** 就是一個取了名字、裝資料的盒子。
`=` 不是「等於」，是「**把右邊的東西放進左邊的盒子**」。

### 3.2 函式：把動作打包

```js
function greet(name) {
  return "你好，" + name;
}

greet("Wen");   // 得到 "你好，Wen"
```

**函式（function／関数）** 把一段動作包起來、取個名字，要用的時候「呼叫」它。
`name` 是**參數**：呼叫時傳進去的東西。
像是施工要領書：「把 A 鎖到 B」寫一次，每個現場照著做。

### 3.3 DOM：JS 眼中的網頁

瀏覽器讀完 HTML 後，會做成一棵樹，叫 **DOM（Document Object Model）**。JS 透過它找到元素、修改元素：

```js
// 找到 id="title" 的元素
const title = document.getElementById("title");

// 改它的文字
title.textContent = "新的標題";

// 找到所有 <tbody> 裡的 <tr>（得到一整組）
const rows = document.querySelectorAll("tbody tr");
```

`querySelectorAll` 括號裡寫的就是 **W3 學的 CSS 選擇器**。

### 3.4 事件：「當…的時候，就…」

**事件（event／イベント）** 是使用者或瀏覽器做的動作：點擊、打字、捲動、載入完成。

```js
const btn = document.getElementById("hello-btn");

btn.addEventListener("click", function () {
  alert("你按了按鈕");
});
```

讀法：「**當** `btn` 被 `click` **的時候，就**執行這個函式」。

常用事件：

| 事件 | 什麼時候發生 |
|---|---|
| `click` | 點一下 |
| `input` | 輸入框的內容改變（每打一個字） |
| `change` | 下拉選單換選項 |
| `DOMContentLoaded` | HTML 讀完了 |

### 3.5 組合起來：即時搜尋的思路

先用中文寫步驟（**寫程式前先這樣想，是最重要的習慣**）：

1. 找到搜尋框和表格的每一列
2. **當**搜尋框有輸入**的時候**：
   1. 拿到使用者打的字
   2. 一列一列檢查：這一列的文字**有包含**那個字嗎？
   3. 有 → 顯示；沒有 → 隱藏

翻成 JS：

```js
const input = document.getElementById("search");          // 1
const rows = document.querySelectorAll("tbody tr");       // 1

input.addEventListener("input", function () {             // 2
  const keyword = input.value.toLowerCase();              // 2-1

  rows.forEach(function (row) {                           // 2-2 一列一列
    const text = row.textContent.toLowerCase();
    if (text.includes(keyword)) {
      row.hidden = false;                                 // 2-3 顯示
    } else {
      row.hidden = true;                                  // 2-3 隱藏
    }
  });
});
```

- `toLowerCase()`：轉小寫，這樣打 `cpev` 也找得到 `CPEV`
- `forEach`：對每一個都做一次
- `includes`：有沒有包含
- `if … else`：如果…就…，否則…

## 4. 動手做

### 4.1 Console：JS 的試驗場

1. 任一網頁按 F12 → 上方 **Console** 分頁
2. 輸入下面這行，按 Enter：

```js
1 + 1
```

✅ 應該看到：`2`

3. 再試：

```js
document.querySelector("h1").textContent = "我改的";
```

✅ 應該看到：網頁的大標題變了。

> Console 也是**看錯誤訊息**的地方。JS 出錯時，這裡會出現紅字並告訴你第幾行。

### 4.2 幫對照表加搜尋

照 `exercises/week-04/README.md`：

1. 起始檔是 W3 完成版，多了空的 `script.js`
2. 在 `script.js` 寫出 3.5 的程式（**建議自己打，不要複製**，打的過程會發現很多細節）
3. 打 `PF`、`ケーブル`、`錨` 測試

✅ 應該看到：每打一個字，表格就只剩符合的列。清空搜尋框，全部回來。

### 4.3 進階（可選）

在表格上方顯示「找到 N 筆」。提示：用一個變數 `count`，顯示時 `+1`，最後寫進某個元素的 `textContent`。

## 5. 常見錯誤

| Console 錯誤訊息 | 原因 | 解法 |
|---|---|---|
| `Cannot read properties of null (reading 'addEventListener')` | `getElementById` 找不到元素：id 打錯，或 JS 比 HTML 先執行 | 檢查 id 拼字；`<script>` 放在 `</body>` 前面 |
| `xxx is not defined` | 變數或函式名稱打錯（大小寫也算） | `textcontent` ≠ `textContent` |
| `Unexpected token` | 括號或引號沒成對 | 看錯誤指的那一行，數 `(` `)` `{` `}` |
| 沒有錯誤但沒反應 | `script.js` 沒載入 | F12 → Network 看有沒有 404；檢查 `<script src>` |

> **讀錯誤訊息的習慣**：先看「什麼錯」（第一行），再看「哪個檔案第幾行」（右邊的 `script.js:5`），點一下會直接跳到那一行。

## 6. 對照：Claude 平常怎麼做

- Claude 的程式碼開頭一堆 `const xxx = document.getElementById(...)` → 就是 3.3，先把要用的元素找出來
- `addEventListener("click", ...)` → 就是 3.4，設定「按了按鈕要做什麼」
- 本課程網站 `assets/js/app.js` 的 `initGlossary()`，術語表的搜尋功能和你這週寫的**幾乎一樣**，打開來對照看看
- 回報錯誤時，把 **Console 紅字整段複製**給 Claude，比「不能用了」有效 10 倍

## 7. 小測驗

```quiz
{ "questions": [
  { "q": "let count = 0; count = count + 1; 之後 count 是多少？", "options": ["0", "1", "count + 1"], "answer": 1, "explain": "= 是把右邊的結果放進左邊的盒子：0 + 1 = 1。" },
  { "q": "「每打一個字就執行」應該監聽哪個事件？", "options": ["click", "input", "DOMContentLoaded"], "answer": 1, "explain": "input 在輸入框內容每次改變時觸發。" },
  { "q": "Console 出現 Cannot read properties of null，最可能的原因是？", "options": ["網路斷線", "getElementById 找不到那個元素", "CSS 寫錯"], "answer": 1, "explain": "null 代表「什麼都沒有」，通常是 id 打錯或 JS 太早執行。" },
  { "q": "document.querySelectorAll(\"tbody tr\") 括號裡的寫法是？", "options": ["CSS 選擇器", "HTML 標籤", "網址"], "answer": 0, "explain": "跟 W3 的 CSS 選擇器寫法一樣。" },
  { "q": "寫程式前最好先做什麼？", "options": ["直接開始打", "用中文把步驟寫下來", "先問別人要程式碼"], "answer": 1, "explain": "先想清楚步驟，再翻成程式。之後寫規格書給 Claude Code 也是同一個能力。" }
] }
```

## 8. 回顧問題

1. 打開本課程的 `assets/js/app.js`，找到 `initGlossary`，用中文寫下它做了哪幾個步驟。
2. 第 1 階段結束了。HTML、CSS、JS 各用一句話說明它們的分工。

## 9. 本週術語

| 中文 | English | 日本語 |
|---|---|---|
| 變數 | variable | 変数 |
| 常數 | constant | 定数 |
| 函式 | function | 関数 |
| 參數 | parameter / argument | 引数 |
| 事件 | event | イベント |
| 事件監聽 | event listener | イベントリスナー |
| 文件物件模型 | DOM | DOM |
| 條件判斷 | conditional (if/else) | 条件分岐 |
| 迴圈 | loop | ループ |
| 主控台 | console | コンソール |
| 錯誤訊息 | error message | エラーメッセージ |
