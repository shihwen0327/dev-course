# CLAUDE.md — dev-course

這個 repo 是 Wen 的自學課程網站＋練習題。完整規格在 `docs/SPEC.md`，動工前必讀。

## 使用者
- Wen，零程式基礎。**程式碼全部交給 Claude Code 寫**，Wen 負責下指示、看懂大意、審查、上線。
- 學習目標是「看懂 → 用 Claude Code 做小修改 → 自己規劃系統 → 產品化」；程式碼只要求看懂大意，不要求會寫。
- Wen 用 Claude 桌面 App 的 Code 分頁（Windows）和手機使用 Claude Code。
- 用繁體中文（台灣用語）溝通；不用簡體字、不用「咱」。
- 新任務開始前，先提問釐清細節，確認後再動工。
- 已講清楚的需求不要重複問，不要擅自改需求或換技術方案。

## 技術規則
- 純 HTML／CSS／JavaScript，不用框架、不用 npm／build 工具。
- 外部函式庫放 `assets/vendor/`，不依賴 CDN。
- 必須在手機與低規 Windows PC 上順暢；首頁總大小 < 300 KB。
- Apps Script 網址與 Token 只存在瀏覽器 localStorage，**絕不 commit**。
- repo 是公開的：不放個資、公司圖面、JASM 內部資料。

## 工作流程
1. 每個 Phase 開新分支（`phase-1-skeleton` 這種命名）。
2. 小步 commit，訊息用中文、說明「改了什麼、為什麼」。
3. 完成後開 PR，PR 說明包含：變更摘要、本機測試步驟、新增術語。
4. 講義每期完成後停下，等 Wen 回饋再做下一期。

## 講義格式
依 `docs/SPEC.md` §6：固定 9 段（含「用 Claude Code 做」與「審查清單」）、術語首次出現用「中文（English／日本語）」並加入 `data/glossary.json`、測驗放在 ```quiz JSON 區塊。
