# dev-course

Wen 的「自己做系統」自學課程：24 週學會網頁原理、Git／GitHub、Apps Script、開發流程與產品化。

- 繁中：從零開始，學會看懂、修改、規劃並發佈自己的系統。
- English: A 24-week self-study course on web basics, Git/GitHub, Google Apps Script, development workflow with Claude Code, and shipping a product.
- 日本語：Web の基礎、Git／GitHub、Apps Script、Claude Code を使った開発フロー、製品化までを 24 週間で学ぶ独学コース。

## 網站
GitHub Pages：https://shihwen0327.github.io/dev-course/
（第一次要到 repo 的 Settings → Pages，Source 選 `main` 分支、`/ (root)`）

## 內容
- `docs/SPEC.md`：課程大綱與專案規格
- `CLAUDE.md`：給 Claude Code 的工作規則

## 在自己電腦上預覽
網站會用 `fetch` 讀取 `data/` 和 `lessons/` 的檔案，**直接雙擊 HTML 檔會讀不到**，要用本機伺服器：
1. VS Code 安裝擴充功能「Live Server」
2. 在 `index.html` 按右鍵 →「Open with Live Server」

## 資料夾
| 位置 | 內容 |
|---|---|
| `index.html` | 課程首頁 |
| `lesson.html?w=01` | 第 1 週講義（內容在 `lessons/week-01.md`） |
| `glossary.html` | 三語術語表（資料在 `data/glossary.json`） |
| `settings.html` | 進度同步設定 |
| `data/course.json` | 24 週的標題、目標、練習 |
| `exercises/` | 每週練習的起始檔與解答 |
| `assets/vendor/` | 外部函式庫（marked：把 Markdown 轉成 HTML，MIT 授權） |
