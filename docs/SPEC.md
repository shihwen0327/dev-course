# dev-course 專案規格書

Wen 的「自己做系統」自學課程：課程網站＋練習 repo
版本：v1.1（2026-12-12，改為以 Claude Code 為中心）

---

## 1. 學習者條件（寫講義時一律以此為準）

| 項目 | 內容 |
|---|---|
| 學習者 | Wen（中日口譯，非工程背景） |
| 開發方式 | **程式碼全部交給 Claude Code 寫**；Wen 負責下指示、看懂大意、審查、上線 |
| 程式碼程度 | 目前完全看不懂；目標是**看得懂大意**（能從 diff 判斷改了什麼、有沒有改錯），**不要求會寫** |
| Claude Code 使用環境 | **Claude 桌面 App 的 Code 分頁**（Windows）、**手機** |
| 時間 | 每週 2–3 小時，共 **24 週（約 6 個月）** |
| 帳號 | GitHub：`shihwen0327`；Google：`shihwen0327@gmail.com` |
| 講義語言 | 繁體中文（台灣用語）＋術語英文、日文三語對照 |
| 已有系統（當教材） | `shihwen0327/cad-viewer`（PWA, GitHub Pages）、`shihwen0327/kakeibo`（Apps Script＋試算表）、F23P2 Support 製作圖查詢系統 |

### 學完要達到的 4 個目標
1. **看懂 Claude 在做什麼**：懂系統的組成（前端、後端、資料）、git／GitHub 的流程、Apps Script 的原理；看得懂程式碼大意與 diff。
2. **會用 Claude Code 做小修改**：下清楚的指示、審查 PR、合併、上線、回到舊版。
3. **從零規劃系統**：寫需求書、規格書、CLAUDE.md，交給 Claude Code 實作並驗收。
4. **做成能賣的產品**：懂 PWA、版本發佈、授權、隱私、付費下載的基本做法（目標案例：CAD Viewer）。

---

## 2. 課程大綱（24 週，6 階段）

每週固定節奏（合計約 2–3 小時）：
- 讀講義・原理 30–45 分
- 用 Claude Code 做 60–90 分（講義附可直接貼上的指示＋審查清單）
- 小測驗＋回顧 15 分（結果存到試算表）

練習用的專案：**工程用語對照表**（repo `glossary-site`，W3 由 Claude Code 從零做起，之後每週加功能），只放一般工程名詞，可公開。

### 第 1 階段　系統的全貌（W1–W4）
| 週 | 主題 | 用 Claude Code 做 |
|---|---|---|
| W1 | 系統由什麼組成：前端、後端、資料、檔案類型（認得就好） | 請 Claude Code 說明 cad-viewer 的結構，對照講義 |
| W2 | Claude Code 怎麼運作：repo、session、權限、桌面 App 與手機的差別 | 手機開 session、電腦接著做 |
| W3 | 怎麼下指示：好指示與壞指示、一次一件事、驗收條件 | 從零做「工程用語對照表」 |
| W4 | 看懂程式碼大意：HTML／CSS／JS 長什麼樣、找到「這個按鈕在哪一行」 | 不寫程式，回答找碼問題 |

### 第 2 階段　GitHub（W5–W8）
| 週 | 主題 | 用 Claude Code 做 |
|---|---|---|
| W5 | commit 與歷史紀錄、回到舊版 | 在 GitHub 網頁追蹤對照表的修改 |
| W6 | 分支與 PR：為什麼要開分支、堆疊的 PR | 請 Claude Code 在分支加搜尋功能 |
| W7 | 審查 PR：看 diff、留言要求修改、merge | 審查並合併 W6 的 PR |
| W8 | GitHub Pages 上線、公開 repo 不能放什麼 | 對照表上線，手機打開 |

### 第 3 階段　資料與 Apps Script（W9–W12）
| 週 | 主題 | 用 Claude Code 做 |
|---|---|---|
| W9 | 資料放哪裡：瀏覽器、試算表、檔案；JSON | 比較 3 個系統各把資料存在哪 |
| W10 | 試算表當資料庫：欄位、ID、一列一筆 | 設計材料統計表的欄位 |
| W11 | Apps Script 原理：Web App、部署版本、權限、Token | 讀懂 Code.gs 大意 |
| W12 | 前端串接 Apps Script | 部署本課程網站的進度同步 |

### 第 4 階段　規劃系統（W13–W16）
| 週 | 主題 | 用 Claude Code 做 |
|---|---|---|
| W13 | 需求書 | F23P2 材料清單功能的需求書 |
| W14 | 規格書：畫面、資料結構、驗收條件 | 需求書轉規格書 |
| W15 | CLAUDE.md：專案規則 | 幫 F23P2 寫 CLAUDE.md |
| W16 | 交給 Claude Code 實作 | 實作並審查 F23P2 材料清單 |

### 第 5 階段　測試與除錯（W17–W20）
| 週 | 主題 | 用 Claude Code 做 |
|---|---|---|
| W17 | 實機測試：手機、低規 PC、離線 | 做驗收清單並實測 |
| W18 | 錯誤回報：Console、截圖、重現步驟 | 練習寫給 Claude 的錯誤回報 |
| W19 | 拆解 cad-viewer：PWA、離線原理 | 請 Claude Code 帶讀，回答問題 |
| W20 | 拆解 kakeibo：資料流、PDF 讀取 | 畫出資料流程圖 |

### 第 6 階段　產品化（W21–W24）
| 週 | 主題 | 用 Claude Code 做 |
|---|---|---|
| W21 | 版本號（SemVer）、CHANGELOG、GitHub Releases | 對照表發佈 v1.0.0 |
| W22 | 授權與保護：公開 repo＝程式碼人人可拿；LICENSE；私人 repo＋付費發佈 | 比較 CAD Viewer 的發佈方案 |
| W23 | 販售與隱私：付費下載平台、授權碼、隱私說明、使用條款 | CAD Viewer 商品頁與隱私說明草稿 |
| W24 | 期末專題：自己挑一個新系統，完成需求書＋規格書＋CLAUDE.md | 規格書可直接交給 Claude Code 開工 |

---

## 3. 技術方針

- **純 HTML／CSS／JavaScript，不用框架、不用 build 工具**（npm、React 都不用）。理由：學習者要能直接讀懂網站本身的程式碼，網站也是教材。
- Markdown 解析用 `marked`，**放一份 `marked.min.js` 在 repo 內**（`assets/vendor/`），不依賴 CDN。
- 支援手機與低規 PC：不用大型函式庫、圖片壓縮、首頁載入 < 300 KB。
- 部署：GitHub Pages（公開 repo `shihwen0327/dev-course`，`main` 分支根目錄）。
- 程式碼註解用繁體中文，讓 Wen 看得懂大意。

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
│     ├─ README.md           # 給 Claude Code 的指示＋審查清單
│     └─ reference/          # 參考成果（可選，用來對照 Claude Code 做的結果）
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
3. **原理**（先用比喻，再講正式說法；配 ASCII 圖或表格）
4. **用 Claude Code 做**（附可直接貼給 Claude Code 的指示，用 `> ` 引用格式；寫明在桌面 App 還是手機做、每步「應該看到什麼」）
5. **審查清單**（Claude Code 做完後要檢查的項目，勾選格式）
6. **常見狀況**（Claude Code 卡住、做錯、出錯時怎麼處理）
7. **小測驗**（3–5 題選擇題，放在 md 尾端的 ```quiz JSON 區塊）
8. **回顧問題**（2 題，寫在筆記欄）
9. **本週術語**（三語表）

### 寫作原則
- 假設零基礎：不跳步、不用沒解釋過的詞。
- **不要求 Wen 手寫程式**。程式碼只用來「認得、看懂大意」：每段 ≤ 20 行，旁邊用註解或表格說明「這段在做什麼」。
- 操作說明以 **Claude 桌面 App 的 Code 分頁（Windows）** 為主，手機可做的步驟另外標註 📱。
- 不放公司圖面、JASM 內部資料、個資；F23P2 系統只在 Wen 提供去識別化版本後才拿來當教材。
- 拆解自己系統的週次（W1、W19、W20）以「請 Claude Code 帶讀＋引用 ≤ 20 行片段＋問題清單」進行，不複製整份程式碼。


## 7. 開發分期（Claude Code 依序執行，每期在獨立分支完成後開 PR）

| 期 | 內容 | 完成條件 |
|---|---|---|
| Phase 1 | 網站骨架：index／lesson／glossary／settings、style.css、course.json（24 週標題與目標全部填好）、README、CLAUDE.md | 本機開 index.html 可瀏覽全部週次清單；手機寬度排版正常 |
| Phase 2 | 進度同步：progress.js、quiz.js、apps-script/Code.gs、SETUP.md | 照 SETUP.md 部署後，PC 勾選完成，手機重新整理可看到 |
| Phase 3 | 第 1 階段講義＋練習（W1–W4）＋術語（v1.1 已改寫為 Claude Code 中心） | Wen 讀完回饋後才進下一期 |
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
