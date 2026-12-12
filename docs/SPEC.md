# dev-course 專案規格書

Wen 的「自己做系統」自學課程：課程網站＋練習 repo
版本：v1.0（2026-12-12）

---

## 1. 學習者條件（寫講義時一律以此為準）

| 項目 | 內容 |
|---|---|
| 學習者 | Wen（中日口譯，非工程背景） |
| 目前程度 | **完全看不懂程式碼**，只會照 Claude 的步驟複製貼上 |
| 時間 | 每週 2–3 小時，共 **24 週（約 6 個月）** |
| 環境 | 自己的 **Windows PC**（可安裝軟體）、Chrome |
| 帳號 | GitHub：`shihwen0327`；Google：`shihwen0327@gmail.com` |
| 講義語言 | 繁體中文（台灣用語）＋術語英文、日文三語對照 |
| 已有系統（當教材） | `shihwen0327/cad-viewer`（PWA, GitHub Pages）、`shihwen0327/kakeibo`（Apps Script＋試算表）、F23P2 Support 製作圖查詢系統 |

### 學完要達到的 4 個目標
1. **看懂 Claude 在做什麼**：讀得懂 HTML/CSS/JS、Apps Script、git 指令與 diff，能指出 Claude 改錯的地方。
2. **小修改自己來**：改文字、欄位、樣式、加小功能，自己 commit、push、上線。
3. **從零規劃系統**：自己寫需求與規格書（資料結構、畫面、流程），交給 Claude Code 實作並審查。
4. **做成能賣的產品**：懂 PWA、版本發佈、授權、隱私、付費下載的基本做法（目標案例：CAD Viewer）。

---

## 2. 課程大綱（24 週，6 階段）

每週固定節奏（合計約 2–3 小時）：
- 讀講義・原理 30–45 分
- 動手做 60–90 分（`exercises/week-XX/`）
- 小測驗＋回顧 15 分（結果存到試算表）

### 第 1 階段　網頁怎麼運作（W1–W4）
| 週 | 主題 | 動手做 |
|---|---|---|
| W1 | 電腦基本功：檔案、資料夾、副檔名、路徑；安裝 VS Code；什麼是「前端／後端／伺服器」 | 在 VS Code 建第一個 `index.html`，用瀏覽器打開 |
| W2 | HTML：標籤、屬性、結構；Chrome 開發者工具（F12）看網頁 | 做「工程用語對照表」靜態頁（CPEV、PF管、埋込ボックス…） |
| W3 | CSS：選擇器、顏色、間距、Flex、手機版（RWD） | 對照表排版、手機上好讀 |
| W4 | JavaScript 入門：變數、函式、事件、DOM | 加「搜尋框」即時篩選術語 |

### 第 2 階段　Git／GitHub（W5–W8）
| 週 | 主題 | 動手做 |
|---|---|---|
| W5 | 版本控制原理：repo、commit、歷史紀錄；安裝 Git for Windows；PowerShell 基本指令 | 把對照表變成 git repo，做 3 次 commit |
| W6 | GitHub：remote、push、pull、clone；公開 repo 的風險（個資、公司圖面、API 金鑰）；`.gitignore` | 推上 GitHub |
| W7 | GitHub Pages：靜態網站怎麼被放到網路上；網址結構 | 對照表上線，手機開來看 |
| W8 | branch、merge、Pull Request、衝突（conflict）；讀懂 diff | 開分支改功能、自己開 PR、合併 |

### 第 3 階段　JavaScript 與資料（W9–W12）
| 週 | 主題 | 動手做 |
|---|---|---|
| W9 | 陣列、物件、迴圈；資料和畫面分開的觀念 | 術語改存在 `glossary.json`，由 JS 產生表格 |
| W10 | JSON、`fetch`、非同步（async/await）；讀錯誤訊息（Console） | 讀取 JSON 檔、故意製造錯誤再修好 |
| W11 | 瀏覽器儲存：localStorage、IndexedDB 概念；檔案只在本機處理的做法 | 對照表加「我的收藏」 |
| W12 | **拆解 cad-viewer**：檔案結構、PWA（manifest、Service Worker）、離線原理、PDF.js、tile 分割概念 | 回答拆解問題清單；在分支改一個小地方 |

### 第 4 階段　Apps Script＋試算表（W13–W16）
| 週 | 主題 | 動手做 |
|---|---|---|
| W13 | 試算表當資料庫：表頭設計、一列一筆、ID；Apps Script 編輯器、`SpreadsheetApp` | 寫函式讀寫試算表 |
| W14 | Web App：`doGet`／`doPost`、部署、版本、「執行身分」與「存取權」、權限授權畫面 | 部署一個回傳 JSON 的 API |
| W15 | 網頁 ↔ Apps Script：CORS、`text/plain` POST、Token 驗證、Script Properties（密鑰不進 repo） | **本課程網站的進度同步**就是這週作業（見 §5） |
| W16 | **拆解 kakeibo**：PDF 讀取、CSV 匯入、資料流；`clasp` 用 git 管理 Apps Script | 畫出 kakeibo 的資料流程圖 |

### 第 5 階段　開發流程與 Claude Code（W17–W20）
| 週 | 主題 | 動手做 |
|---|---|---|
| W17 | 開發流程：需求 → 規格 → 實作 → 測試 → 發佈；寫需求書（使用者、情境、必要／不要的功能） | 為「F23P2 每個 SUPPORT 的材料清單」寫需求書 |
| W18 | 規格書：資料結構、畫面草圖、驗收條件；`CLAUDE.md` 怎麼寫 | 把需求書轉成規格書＋CLAUDE.md |
| W19 | 用 Claude Code：分支工作、小步提交、要求說明、審查 PR（看 diff、在手機和低規 PC 實測） | 讓 Claude Code 在分支實作，自己審查 |
| W20 | 除錯思路：重現 → 縮小範圍 → 看 Console／Network → 回報給 Claude 的寫法 | 修 3 個預先埋好的 bug |

### 第 6 階段　產品化（W21–W24）
| 週 | 主題 | 動手做 |
|---|---|---|
| W21 | 版本號（SemVer）、CHANGELOG、GitHub Releases | 對照表發佈 v1.0.0 |
| W22 | 授權與保護：公開 repo＝程式碼人人可拿；LICENSE 種類；私人 repo＋付費發佈的做法 | 比較 CAD Viewer 的發佈方案 |
| W23 | 販售與隱私：付費下載平台（BOOTH、Gumroad 等）、授權碼概念、隱私權說明、使用條款 | 寫 CAD Viewer 的商品頁與隱私說明草稿 |
| W24 | **期末專題**：自己挑一個新系統，完成需求書＋規格書＋CLAUDE.md | 規格書可直接交給 Claude Code 開工 |

---

## 3. 技術方針

- **純 HTML／CSS／JavaScript，不用框架、不用 build 工具**（npm、React 都不用）。理由：學習者要能直接讀懂網站本身的程式碼，網站也是教材。
- Markdown 解析用 `marked`，**放一份 `marked.min.js` 在 repo 內**（`assets/vendor/`），不依賴 CDN。
- 支援手機與低規 PC：不用大型函式庫、圖片壓縮、首頁載入 < 300 KB。
- 部署：GitHub Pages（公開 repo `shihwen0327/dev-course`，`main` 分支根目錄）。
- 程式碼註解用繁體中文，初學週的範例逐行註解。

---

## 4. Repo 結構

```
dev-course/
├─ CLAUDE.md                 # 給 Claude Code 的工作規則
├─ README.md                 # 專案說明（三語簡介）
├─ index.html                # 首頁：6 階段 × 24 週、進度條、下一課按鈕
├─ lesson.html               # 單週講義頁：lesson.html?w=01
├─ glossary.html             # 三語術語表（搜尋、依階段篩選）
├─ settings.html             # 填 Apps Script 網址與 Token、同步狀態
├─ assets/
│  ├─ css/style.css
│  ├─ js/app.js              # 共用：載入 course.json、渲染
│  ├─ js/progress.js         # 進度：localStorage + Apps Script 同步
│  ├─ js/quiz.js
│  └─ vendor/marked.min.js
├─ data/
│  ├─ course.json            # 24 週 metadata（標題、階段、目標、預估時間）
│  └─ glossary.json          # 術語：zh / en / ja / 說明 / 首次出現週
├─ lessons/
│  └─ week-01.md … week-24.md
├─ exercises/
│  └─ week-XX/
│     ├─ README.md           # 題目與步驟
│     ├─ start/              # 起始檔
│     └─ solution/           # 解答（講義中提醒先自己做）
├─ apps-script/
│  ├─ Code.gs                # 進度 API
│  ├─ appsscript.json
│  └─ SETUP.md               # 建試算表、貼程式、部署的圖文步驟
└─ docs/
   └─ SPEC.md                # 本文件
```

---

## 5. 進度同步（Apps Script＋Google 試算表）

### 試算表（帳號 shihwen0327，Claude Code 只提供 SETUP 步驟，不代建）
| 工作表 | 欄位 |
|---|---|
| `progress` | week, status（未開始／進行中／完成）, started_at, completed_at |
| `notes` | week, note, updated_at |
| `quiz` | week, score, total, answered_at |

### API（`apps-script/Code.gs`）
- `doGet(e)`：`?action=all&token=…` 回傳全部進度、筆記、測驗 JSON。
- `doPost(e)`：body 為 JSON 字串，前端用 `Content-Type: text/plain` 送出（避免 CORS preflight）；`action` = `setProgress`／`setNote`／`setQuiz`。
- Token 存在 Script Properties（`TOKEN`），每次請求驗證；錯誤回 `{ok:false, error:"…"}`。
- 部署設定：執行身分＝自己；存取權＝任何人（靠 Token 保護）。

### 前端
- Web App 網址與 Token 只存在瀏覽器 localStorage（settings.html 填入），**絕不寫進 repo**。
- 離線或未設定時先存 localStorage，下次連線自動同步（以 `updated_at` 較新者為準）。
- 畫面顯示同步狀態：已同步／待同步／錯誤。

---

## 6. 講義撰寫規則

### 語言
- 繁體中文、台灣用語；不用簡體字，不用「咱」。
- 術語**首次出現**用三語格式：`提交（commit／コミット）`，同時加入 `glossary.json`。之後只寫中文或英文原詞。

### 每週講義固定段落
1. **本週目標**（3 條以內，可檢查的）
2. **為什麼要學這個**（連結到 Wen 自己的系統或工作情境）
3. **原理**（先用比喻，再講正式說法；配 Mermaid 或 ASCII 圖）
4. **動手做**（Windows 畫面逐步說明，每步寫「應該看到什麼」）
5. **常見錯誤**（錯誤訊息原文＋原因＋解法）
6. **對照：Claude 平常怎麼做**（指出以前 Claude 帶做的哪一步就是本週內容）
7. **小測驗**（3–5 題選擇題，放在 md 尾端的 ```quiz JSON 區塊）
8. **回顧問題**（2 題，寫在筆記欄）
9. **本週術語**（三語表）

### 寫作原則
- 假設零基礎：不跳步、不用沒解釋過的詞。
- 程式範例每段 ≤ 30 行；W1–W12 逐行註解。
- 只講 Windows＋Chrome＋VS Code 的操作。
- 不放公司圖面、JASM 內部資料、個資；F23P2 系統只在 Wen 提供去識別化版本後才拿來當教材。
- 拆解自己系統的週次（W12、W16）以「連結到原 repo＋引用 ≤ 30 行片段＋問題清單」進行，不複製整份程式碼。

---

## 7. 開發分期（Claude Code 依序執行，每期在獨立分支完成後開 PR）

| 期 | 內容 | 完成條件 |
|---|---|---|
| Phase 1 | 網站骨架：index／lesson／glossary／settings、style.css、course.json（24 週標題與目標全部填好）、README、CLAUDE.md | 本機開 index.html 可瀏覽全部週次清單；手機寬度排版正常 |
| Phase 2 | 進度同步：progress.js、quiz.js、apps-script/Code.gs、SETUP.md | 照 SETUP.md 部署後，PC 勾選完成，手機重新整理可看到 |
| Phase 3 | 第 1 階段講義＋練習（W1–W4）＋術語 | Wen 讀完回饋後才進下一期 |
| Phase 4–8 | 每期產出一個階段（4 週）的講義＋練習 | 同上，依回饋調整難度 |

每期結束時 Claude Code 需提供：
- 變更摘要（中文）
- 本機測試方式
- 本期新增的術語清單

---

## 8. 驗收條件（全體）
- [ ] GitHub Pages 上線，手機與公司低規 PC 都能順暢開啟
- [ ] 24 週講義、練習、解答齊全，格式符合 §6
- [ ] 三語術語表可搜尋，至少 150 個術語
- [ ] 進度、筆記、測驗成績可在不同裝置同步
- [ ] repo 內沒有 Token、Web App 網址、個資、公司資料
