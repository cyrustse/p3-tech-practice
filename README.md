# 💻 小三科技樂園（Hong Kong EDB P3 Tech & Coding Practice）

🌐 **立即線上試玩（繁體中文）**：https://cyrustse.github.io/p3-tech-practice/
🇬🇧 **Direct English (HK EMI) Link**：https://cyrustse.github.io/p3-tech-practice/?lang=en

專為香港小學三年級學生設計的雙語（**繁中 | EN**）編程思維、電腦知識與數碼素養互動網站，內置 4×4 積木編程機械人迷宮、電腦硬件分類、網絡安全偵探遊戲及 150 題每日科技挑戰題庫，免登入即開即用。

## ✨ 核心特色

### 🌐 一鍵雙語切換（繁中 | EN）
- 頂部導覽列設有 **`繁中 | EN`** 切換按鈕，隨時無縫切換繁體中文與香港 EMI 英文版本，所有星星、連對紀錄、徽章、錯題本與每日打卡進度完全共用（`p3_tech_*`）。
- 支援網址參數直接分享：`?lang=en`（直接進入英文 EMI 模式）或 `?lang=zh`（直接進入繁體中文模式），系統亦會自動記住語言選擇（`p3_tech_lang`）。
- 語音朗讀自動切換廣東話（`zh-HK`）或英語（`en-GB` / `en-US`），所有互動積木、SVG 插圖及 180 題（30 關探險島＋150 題每日題庫）均完整支援中英文。

### 🗺️ 5 大科技探險島（30 關互動挑戰）
1. **🤖 積木編程迷宮**：4×4 互動迷宮，拼砌 Scratch 風格指令塊（`⬆️ 前進`、`⬅️ 左轉`、`➡️ 右轉`），按下 `▶️ 執行程式` 觀察機械人一步步避開障礙到達終點！
2. **🔁 順序與重複**：演算法步驟排序小遊戲 ＋ 進階迷宮與重複（Loop）概念。
3. **🖥️ 電腦硬件實驗室**：輸入裝置（鍵盤、滑鼠、咪高峰）與輸出裝置（螢幕、打印機、喇叭）分類 ＋ 硬件與軟件認識。
4. **🛡️ 網絡安全小偵探**：辨別安全網站與網絡陷阱、保護個人私隱與高強度密碼。
5. **🚀 智慧生活與 STEM**：香港智慧城市應用（八達通、二維碼、AI 助手、3D 打印與環保科技）。

### 📅 每日 30 題科技挑戰 & 🤖 自由編程沙盒
- **150 題香港小三科技題庫（中英雙語）**：涵蓋計算思維、積木編程、電腦軟硬件、網絡安全及智慧生活 STEM，智能優先錯題與未做新題，連續 5 日不重複並支援每日打卡。
- **機械人積木編程遊樂場**：內置 3 張漸進式迷宮地圖（初級直線、L 形轉彎、避開障礙物），隨時自由編程測試！
- 星星 ⭐、連對 Combo 🔥、5 大科技徽章牆 🏅、錯題重溫、Web Audio 機械人音效及廣東話／英語讀題。

## 📁 檔案結構

- `index.html` — 探險地圖、雙語切換按鈕、互動編程關卡、自由編程沙盒與徽章牆
- `styles.css` — 未來感 STEM／機械人風格響應式設計
- `i18n.js` — 繁中 / HK EMI 英文介面字典與語言狀態管理（`p3_tech_lang`）
- `app.js` — 機械人迷宮模擬器、編程積木、分類、每日 30 題與本地進度儲存
- `stages-data.js` — 5 大科技島嶼（30 個雙語互動挑戰）、3 張沙盒地圖與迷宮驗證引擎
- `daily-bank.js` — 150 題中文每日科技挑戰題庫
- `daily-bank-en.js` — 150 題 HK EMI 英文每日科技挑戰題庫
- `audio-engine.js` — Web Audio 音效與廣東話／英語語音讀題

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

如果你想擁有自己的專屬網址，或者想按小朋友的進度自行修改題目，可以免費把這個網站發佈到你自己的 GitHub Pages：

### 方法一：一鍵 Fork（最簡單，不需安裝任何軟件）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕，把專案複製到你的帳號下。
2. 進入你帳號下的 `p3-tech-practice` 專案頁面，點擊上方 **「Settings」** → 左側選單 **「Pages」**。
3. 在 **Build and deployment → Branch** 下拉選單選擇 `main` 及 `/ (root)`，然後按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬互動網站便會上線：
   `https://<你的GitHub用戶名>.github.io/p3-tech-practice/`
5. 之後隨時可以直接在 GitHub 網頁編輯 `stages-data.js` 新增或修改題目，儲存後約 1 分鐘自動更新！

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
# 1. 下載本專案到電腦
git clone https://github.com/cyrustse/p3-tech-practice.git
cd p3-tech-practice

# 2. 先在你的 GitHub 帳號建立一個空白新 repo（名稱例如 p3-tech-practice）
# 3. 將遠端位址改為你自己的 repo 並推送
git remote set-url origin https://github.com/<你的GitHub用戶名>/p3-tech-practice.git
git push -u origin main
```
推送完成後，同樣前往該 repo 的 **Settings → Pages**，將 Branch 設為 `main`（`/ (root)`）並按 **Save**，等待 1–2 分鐘即可在線上遊玩！

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
