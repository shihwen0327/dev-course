## 1. 本週目標

- [ ] 說得出 **repo、工作階段（session）、分支** 在 Claude Code 裡的關係
- [ ] 知道 Claude Code **做得到**和**做不到**的事
- [ ] 在 📱 手機開工作階段，再到電腦上確認結果

## 2. 為什麼要學這個

你在這個課程剛開始時就遇過兩次狀況：
- Claude 沒辦法幫你**新建 repo**，要你自己建
- PR #2、#3 **找不到合併按鈕**

這些都不是你操作錯，而是 Claude Code 運作方式的限制。懂了它怎麼運作，就知道什麼事交給它、什麼事要自己來，卡住時也知道從哪裡查。

## 3. 原理

### 3.1 Claude Code 在做什麼

把它想成**一個派到現場的工程師**：

```
 GitHub（總公司的圖面櫃）
   │  ① 複製一份到工作電腦（clone）
   ▼
 Claude Code 的工作電腦（雲端或你的電腦）
   │  ② 讀檔案、改檔案、執行指令、測試
   │  ③ 把修改存成紀錄（commit）
   │  ④ 送回 GitHub（push），開 PR 請你審查
   ▼
 GitHub ← 你審查 → 合併（merge）→ 正式版本
```

重點：**Claude 改的是副本**。在 ④ push 之前，GitHub 上的東西完全沒變；在你合併 PR 之前，正式版本（`main`）也不會變。

### 3.2 三個名詞

| 名詞 | 意思 | 比喻 |
|---|---|---|
| **儲存庫（repository，repo／リポジトリ）** | 一個專案的資料夾＋全部修改歷史，放在 GitHub | 一個工程案的圖面櫃 |
| **工作階段（session／セッション）** | 你和 Claude Code 的一次對話＋它的工作電腦 | 一張工作單 |
| **分支（branch／ブランチ）** | 從正式版本分出來的工作線，改壞了不影響正式版 | 修改中的施工圖（還沒核准） |

一個 repo 可以有很多 session；一個 session 通常開一個分支，最後變成一個 PR。

### 3.3 Claude Code 知道什麼

Claude Code 每次開新的工作階段，**只知道兩件事**：
1. repo 裡的檔案（包括 `CLAUDE.md`：專案規則，它每次都會先讀）
2. 這次對話裡你說的話

它**不記得**上一個 session 聊過什麼。所以：
- 重要的規則寫進 `CLAUDE.md`（W15 會教）
- 接續上次的工作時，要說清楚「上次做到哪」，或指給它看 PR 編號

### 3.4 做得到與做不到

| ✅ 做得到 | ❌ 做不到或要你同意 |
|---|---|
| 讀、改 repo 裡的檔案 | **新建 repo**（要你在 GitHub 建好，再讓它連上） |
| 執行指令、測試網頁 | 存取沒授權給它的 repo |
| commit、push、開 PR | 部分設定（GitHub Pages、刪分支）可能被限制 |
| 說明程式碼 | 合併到 `main` 這種影響正式版的動作，會先問你 |
| 幫你寫規格書、說明文件 | 登入你的 Google 帳號部署 Apps Script（要你自己按） |

> 遇到「做不到」不用慌：Claude 會說明原因，請你在 GitHub 或 Google 網頁上自己按幾個按鈕。

### 3.5 手機和電腦

雲端工作階段在 Anthropic 的伺服器上執行，所以：
- 📱 手機上開的工作階段，電腦的 Claude App 也看得到，可以接著做
- 手機關掉，Claude 仍會繼續做完手上的事
- 適合手機做的：下指示、看進度、審查簡單的 PR
- 適合電腦做的：看大量程式碼、用 F12 測試網頁、操作 GitHub 設定

## 4. 用 Claude Code 做

這週建立之後 W3–W8 要用的練習 repo。

**步驟 1：在 GitHub 建 repo（Claude 做不到，要自己來）**
1. 打開 https://github.com/new
2. Repository name：`glossary-site`
3. 選 **Public**，其他都不要勾 → **Create repository**

**步驟 2：📱 在手機開工作階段**
1. 手機開 Claude App → Code → 新的工作階段 → 選 `shihwen0327/glossary-site`
   （如果清單裡沒有，到 Claude 的 GitHub 連線設定，把這個 repo 加進允許清單）
2. 貼上：

> 這是一個空的 repo。請只做一件事：建立 `README.md`，內容是：
> - 標題「工程用語對照表」
> - 一句說明：「現場常用的中文／日本語／English 工程用語對照」
> - 作者：Wen
>
> 直接 commit 到 main 就好，不用開 PR。做完告訴我 commit 的說明文字。

**步驟 3：💻 在電腦確認**
1. 電腦打開 Claude 桌面 App → Code，找到剛剛手機開的那個工作階段，看看對話是不是一樣
2. 瀏覽器打開 `https://github.com/shihwen0327/glossary-site`

✅ 應該看到：repo 首頁顯示 README 的內容；上方有「1 commit」。

## 5. 審查清單

- [ ] GitHub 上的 README 內容跟你要求的一樣（標題、說明、作者）
- [ ] 只多了 `README.md` 一個檔案，沒有多做別的事
- [ ] 電腦上看得到手機開的工作階段

## 6. 常見狀況

| 狀況 | 原因與處理 |
|---|---|
| Claude 說找不到 repo／沒有權限 | Claude 的 GitHub 連線還沒授權這個 repo → 到連線設定加入 |
| Claude 說無法 push 到 main | 有些設定只允許推到分支 → 回它「那就開分支和 PR」，再自己到 GitHub 合併 |
| 新的 session 不記得上次的事 | 正常現象（3.3）→ 告訴它「接續 PR #N」或把重點寫進 CLAUDE.md |
| 手機開的 session 電腦看不到 | 確認兩邊登入同一個 Claude 帳號 |

## 7. 小測驗

```quiz
{ "questions": [
  { "q": "Claude Code 改了檔案但還沒 push，GitHub 上的檔案？", "options": ["已經改了", "還沒改", "被刪掉了"], "answer": 1, "explain": "Claude 改的是工作電腦上的副本，push 之後 GitHub 才會變。" },
  { "q": "新開的工作階段，Claude Code 會記得上一個工作階段聊過的內容嗎？", "options": ["會", "不會，只知道 repo 檔案和這次的對話"], "answer": 1, "explain": "所以重要規則要寫進 CLAUDE.md。" },
  { "q": "下列哪件事需要你自己到 GitHub 網頁做？", "options": ["新建 repo", "改 README", "開 PR"], "answer": 0, "explain": "Claude Code 只能操作已經存在、而且授權給它的 repo。" },
  { "q": "「分支」最像工地的什麼？", "options": ["已核准的正式圖", "修改中、還沒核准的施工圖", "圖面櫃"], "answer": 1, "explain": "分支上的修改不影響正式版，審查通過（合併）才算數。" }
] }
```

## 8. 回顧問題

1. 回想這個課程網站建立時「Claude 不能新建 repo」那件事，用 3.4 的表解釋原因。
2. 你覺得哪些工作適合在手機做、哪些一定要用電腦？

## 9. 本週術語

| 中文 | English | 日本語 |
|---|---|---|
| 儲存庫 | repository (repo) | リポジトリ |
| 工作階段 | session | セッション |
| 分支 | branch | ブランチ |
| 複製 | clone | クローン |
| 推送 | push | プッシュ |
| 提交 | commit | コミット |
| 合併 | merge | マージ |
| 主分支 | main branch | メインブランチ |
