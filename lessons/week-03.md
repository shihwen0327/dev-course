## 1. 本週目標

- [ ] 看懂 CSS 的 **選擇器 { 屬性: 值; }** 寫法
- [ ] 會用 **Flex** 把東西排成一列或一欄
- [ ] 讓對照表在**手機上也好讀**（響應式設計）

## 2. 為什麼要學這個

你的系統都要在**工地的手機**和**辦公室的低規 PC** 上用。
「手機上字太小」「按鈕擠在一起」「表格超出螢幕」——這些都是 CSS 的問題。
學會 CSS，這類小調整就能自己來。

## 3. 原理

### 3.1 CSS 的基本句型

```css
h1 {
  color: #1f6f5c;
  font-size: 24px;
}
```

| 部分 | 名稱 | 意思 |
|---|---|---|
| `h1` | **選擇器（selector／セレクタ）** | 要改「哪些」元素 |
| `color` | 屬性 | 要改「什麼」 |
| `#1f6f5c` | 值 | 改成「多少」 |

讀法：「**所有 h1，文字顏色改成綠色、字體 24px**」。

### 3.2 三種最常用的選擇器

| 寫法 | 選到誰 | 對應 HTML |
|---|---|---|
| `td` | 所有 `<td>` | `<td>…</td>` |
| `.term` | 所有 `class="term"` 的元素 | `<td class="term">` |
| `#search` | `id="search"` 的那一個 | `<input id="search">` |

> 記法：`.` 是 class（點點很多個）、`#` 是 id（井字號只有一個）。

### 3.3 盒子模型

每個元素都是一個盒子，由內到外：

```
┌──────────── margin（外距：和別人的距離）────────────┐
│ ┌────────── border（框線）───────────────────────┐ │
│ │ ┌──────── padding（內距：框線到內容）────────┐ │ │
│ │ │              內容 content                  │ │ │
│ │ └────────────────────────────────────────────┘ │ │
│ └────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

按鈕太擠 → 加 `padding`；兩個區塊黏在一起 → 加 `margin`。

### 3.4 Flex：排成一列

```css
.toolbar {
  display: flex;       /* 裡面的子元素排成一列 */
  gap: 8px;            /* 每個之間空 8px */
  flex-wrap: wrap;     /* 放不下就換行 */
}
```

### 3.5 響應式設計：手機和電腦不同排版

**響應式設計（responsive design／レスポンシブデザイン）** 用「媒體查詢」寫：

```css
/* 預設（手機）：字大一點 */
body { font-size: 17px; }

/* 螢幕寬度 720px 以上（平板、電腦）才套用 */
@media (min-width: 720px) {
  body { font-size: 15px; }
}
```

還有一行**一定要放在 HTML 的 `<head>`**，否則手機會把網頁縮成很小：

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### 3.6 CSS 放哪裡

把 CSS 寫在獨立的 `style.css`，在 HTML 的 `<head>` 裡載入：

```html
<link rel="stylesheet" href="style.css">
```

這樣 HTML 管內容、CSS 管外觀，各改各的。

## 4. 動手做

照 `exercises/week-03/README.md`：

1. 起始檔是上週的完成版，多了一個空的 `style.css`
2. 依照 TODO 寫 CSS：字體、表頭底色、斑馬紋、搜尋框位置
3. 用 F12 的**手機模式**檢查

### 用 F12 測手機版

1. F12 → 左上角 **手機與平板圖示**（Ctrl＋Shift＋M）
2. 上方選 **iPhone 12 Pro** 之類的機型

✅ 應該看到：畫面變窄，表格可以左右滑動，字不會小到看不清楚。

### 用 F12 試調 CSS

1. F12 → 點選一個 `<th>`
2. 右邊 **Styles** 面板找到 `background`，點顏色小方塊換顏色

✅ 應該看到：畫面即時變色。滿意後，把數值抄回 `style.css`。

## 5. 常見錯誤

| 狀況 | 原因 | 解法 |
|---|---|---|
| 整個 CSS 都沒效果 | `<link>` 的 `href` 路徑或檔名打錯 | F12 → Console 會出現 404 錯誤 |
| 某一條沒效果 | 少了分號 `;` 或大括號 `}` | VS Code 會在錯誤處畫紅色波浪線 |
| `.term` 沒套到 | HTML 寫 `class="term"`，CSS 卻寫 `#term` | `.` 對 class、`#` 對 id |
| 手機上整頁縮很小 | 少了 viewport meta 標籤 | 加上 3.5 的那一行 |
| 表格超出手機螢幕 | 表格太寬 | 外面包 `<div class="table-wrap">`，CSS 設 `overflow-x: auto` |

## 6. 對照：Claude 平常怎麼做

- Claude 用 `@media (min-width: …)` → 就是在做手機／電腦兩種排版
- 你說「按鈕在手機上太小」→ Claude 通常改 `padding` 和 `font-size`
- 本課程網站的 `assets/css/style.css` 開頭有 `:root { --accent: … }`，這是 **CSS 變數**：顏色只要改一個地方，全站一起變

## 7. 小測驗

```quiz
{ "questions": [
  { "q": "CSS 寫 .cable { color: red; } 會選到哪個元素？", "options": ["<td id=\"cable\">", "<td class=\"cable\">", "<cable>"], "answer": 1, "explain": "「.」對應 class。" },
  { "q": "按鈕裡的文字太貼近框線，應該加大什麼？", "options": ["margin", "padding", "border"], "answer": 1, "explain": "padding 是框線到內容的距離；margin 是和其他元素的距離。" },
  { "q": "@media (min-width: 720px) { … } 裡的樣式什麼時候生效？", "options": ["螢幕寬度 720px 以上", "螢幕寬度 720px 以下", "永遠生效"], "answer": 0, "explain": "min-width = 最少要這麼寬。" },
  { "q": "想讓幾個按鈕排成一列，最簡單是在外層盒子設定？", "options": ["display: flex", "color: flex", "font-size: flex"], "answer": 0, "explain": "display: flex 讓子元素排成一列。" }
] }
```

## 8. 回顧問題

1. 用 F12 手機模式打開 kakeibo 或 CAD Viewer，找一個你覺得在手機上不好用的地方，描述問題，並猜猜看要改哪個 CSS 屬性。
2. 你的對照表選了什麼顏色？為什麼？

## 9. 本週術語

| 中文 | English | 日本語 |
|---|---|---|
| 選擇器 | selector | セレクタ |
| 樣式 | style | スタイル |
| 樣式表 | stylesheet | スタイルシート |
| 盒子模型 | box model | ボックスモデル |
| 內距 | padding | パディング |
| 外距 | margin | マージン |
| 彈性排版 | flexbox | フレックスボックス |
| 響應式設計 | responsive design (RWD) | レスポンシブデザイン |
| 媒體查詢 | media query | メディアクエリ |
| 視窗 | viewport | ビューポート |
