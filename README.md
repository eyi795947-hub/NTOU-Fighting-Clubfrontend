# 🥊 海大格鬥約戰系統 (NTOU Fighting Club)

> 國立臺灣海洋大學格鬥遊戲社線上約戰與玩家社群平台，提供格鬥遊戲約戰瀏覽與建立、會員註冊登入、LINE 社群交流以及招式指令影片互動展示。

[![Live Demo](https://img.shields.io/badge/demo-GitHub%20Pages-blue)](https://eyi795947-hub.github.io/NTOU-Fighting-Clubfrontend/frontend/index.html)
[![Backend API](https://img.shields.io/badge/API-Render-46E3B7)](https://ntou-fighting-clubfrontend.onrender.com)
[![Tech](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS%20%7C%20Node.js%20%7C%20MongoDB-orange)]()

## 目錄

- [線上展示](#線上展示)
- [專案簡介](#專案簡介)
- [核心功能](#核心功能)
- [技術棧](#技術棧)
- [專案結構](#專案結構)
- [快速開始](#快速開始)
  - [環境需求](#環境需求)
  - [安裝與設定](#安裝與設定)
  - [啟動後端](#啟動後端)
  - [啟動前端](#啟動前端)
- [API 介面說明](#api-介面說明)
- [招式指令彩蛋一覽](#招式指令彩蛋一覽)
- [部署架構](#部署架構)
- [後續優化規劃](#後續優化規劃)
- [玩家社群與貢獻者](#玩家社群與貢獻者)
- [授權條款](#授權條款)

---

## 線上展示

- **前端網站（GitHub Pages）**：https://eyi795947-hub.github.io/NTOU-Fighting-Clubfrontend/frontend/index.html
- **後端 API（Render）**：https://ntou-fighting-clubfrontend.onrender.com

## 專案簡介

**海大格鬥約戰系統**是為海洋大學格鬥遊戲社打造的線上約戰入口網站。社員與同好可以快速查看近期約戰資訊、建立新的線上或線下對戰房間、加入社團 LINE 交流群組，並透過首頁的互動招式播放器輸入經典數字鍵指令觀看對應出招影片。

## 核心功能

- **首頁總覽（`frontend/index.html`）**
  - 展示熱門格鬥遊戲（*Street Fighter 6*、*TEKKEN 8*、*Guilty Gear Strive*）與最新對戰資訊。
  - 整合 LINE 玩家社群 QR Code 與加入連結。
  - 依 `sessionStorage` 顯示已登入會員的歡迎訊息。
- **招式指令互動播放器（`frontend/index.js`）**
  - 輸入格鬥遊戲常見數字指令（如 `236`、`623`、`360` 等），點擊「出招」即可播放對應的招式演示影片。
- **約戰列表與即時搜尋（`frontend/matches.html`）**
  - 瀏覽既有約戰卡片，支援依「遊戲名稱」或「約戰名稱」關鍵字即時篩選。
  - 點擊「查看詳細資訊」檢視約戰時間、地點、人數與備註。
- **建立約戰（`frontend/creat-match.html`）**
  - 填寫約戰名稱、遊戲項目、日期與開始時間（含未來時間檢查）、地點（海大／線上／其他）、人數上限（2–50 人）與備註。
  - 目前建立之約戰儲存於瀏覽器 `localStorage`（鍵值：`ntouMatches`），提交後自動跳轉至約戰列表。
- **會員註冊與登入（`frontend/register.html`、`frontend/login.html`）**
  - 串接後端 Express + MongoDB API，註冊時進行密碼確認與 `bcryptjs` 加密，登入成功後將會員資訊寫入 `sessionStorage`。

## 技術棧

| 層級 | 技術與工具 |
| :--- | :--- |
| **前端** | HTML5、CSS3、Vanilla JavaScript (ES6+)、Fetch API、`localStorage` / `sessionStorage` |
| **後端** | Node.js、Express 5、Mongoose 9、CORS、dotenv、bcryptjs |
| **資料庫** | MongoDB |
| **部署** | GitHub Pages（前端靜態頁面）、Render（後端 API 服務） |

## 專案結構

```text
NTOU-Fighting-Clubfrontend/
├── backend/
│   ├── models/
│   │   ├── User.js            # 會員資料模型（username, password）
│   │   ├── Match.js           # 約戰資料模型（title, game, date, time, location, maxPlayers, description, userId）
│   │   └── Comment.js         # 留言資料模型（matchId, userId, content）
│   ├── routes/
│   │   ├── auth.js            # 註冊與登入路由（/api/register, /api/login）
│   │   └── matches.js         # 約戰 CRUD 路由（/api/matches）
│   ├── server.js              # Express 伺服器進入點
│   ├── package.json           # 後端相依套件
│   └── .gitignore
├── frontend/
│   ├── index.html             # 首頁（熱門遊戲、最新對戰、LINE 社群、招式播放器）
│   ├── index.js               # 首頁登入狀態顯示與招式指令影片播放邏輯
│   ├── matches.html           # 約戰列表頁
│   ├── match.js               # 約戰讀取、搜尋篩選與詳情顯示
│   ├── creat-match.html       # 建立約戰表單頁
│   ├── creat-match.js         # 表單驗證與 localStorage 寫入邏輯
│   ├── login.html             # 會員登入頁
│   ├── login.js               # 登入 API 串接
│   ├── register.html          # 會員註冊頁
│   ├── register.js            # 註冊 API 串接
│   ├── style.css              # 全站共用樣式表
│   ├── images/
│   │   └── line-qr.jpg        # LINE 社群 QR Code
│   └── videos/                # 招式演示影片（.mp4）
└── package.json               # 根目錄相依套件（含 bcryptjs）
```

## 快速開始

### 環境需求

- Node.js `>= 18`（建議使用 LTS 版本）
- npm
- MongoDB 資料庫（本機安裝或使用 MongoDB Atlas）

### 安裝與設定

```bash
# 1. 複製專案
git clone https://github.com/eyi795947-hub/NTOU-Fighting-Clubfrontend.git
cd NTOU-Fighting-Clubfrontend

# 2. 安裝根目錄與後端相依套件
npm install
cd backend && npm install
```

在 `backend/` 目錄下建立 `.env` 檔案並填入以下環境變數：

| 變數名稱 | 必填 | 說明 | 預設值 |
| :--- | :---: | :--- | :--- |
| `MONGO_URI` | 是 | MongoDB 連線字串 | 無 |
| `PORT` | 否 | 後端服務監聽埠號 | `5000` |

範例 `backend/.env`：

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
PORT=5000
```

### 啟動後端

```bash
cd backend
node server.js
```

啟動成功後，開啟 `http://localhost:5000/` 應會回傳：

```text
NTOU Fighting Club API Running
```

### 啟動前端

前端為純靜態網頁，可使用 VS Code **Live Server** 開啟 `frontend/index.html`，或透過指令啟動本地靜態伺服器：

```bash
# 方式一：使用 Node.js
npx serve frontend

# 方式二：使用 Python 3
python3 -m http.server 8080 --directory frontend
```

> **提示**：目前 `frontend/login.js` 與 `frontend/register.js` 預設連線至 Render 正式環境 API（`https://ntou-fighting-clubfrontend.onrender.com`）。若要在開發時改連本機後端，請將該兩支檔案中的 API URL 改為 `http://localhost:5000`。

## API 介面說明

Base URL：`https://ntou-fighting-clubfrontend.onrender.com`（本機為 `http://localhost:5000`）

| 方法 | 路徑 | 說明 |
| :--- | :--- | :--- |
| `GET` | `/` | API 服務健康檢查 |
| `POST` | `/api/register` | 會員註冊（`username`、`password`） |
| `POST` | `/api/login` | 會員登入（驗證成功回傳 `userId`） |
| `GET` | `/api/matches` | 取得所有約戰列表 |
| `GET` | `/api/matches/latest` | 取得最新 3 筆約戰 |
| `POST` | `/api/matches` | 建立新約戰 |
| `PUT` | `/api/matches/:id` | 更新指定約戰 |
| `DELETE` | `/api/matches/:id` | 刪除指定約戰 |

## 招式指令彩蛋一覽

於首頁輸入框輸入以下格鬥指令並點擊「出招」，即可播放對應影片（位於 `frontend/videos/`）：

| 指令 | 對應影片檔案 |
| :--- | :--- |
| `236` | `hadouken.mp4` |
| `623` | `shoryuken.mp4` |
| `214` | `Tatsumaki-Senpukyaku.mp4` |
| `236236p` | `Shinku-Hadoken.mp4` |
| `214214` | `Shin-Hashogeki.mp4` |
| `236236k` | `Shin-Shoryuken.mp4` |
| `360` | `Screw-Piledriver.mp4` |
| `720` | `Bolshoi-Storm-Buster.mp4` |

## 部署架構

- **前端**：透過 GitHub Pages 直接發布 `main` 分支，入口路徑為 `/frontend/index.html`。
- **後端**：部署於 Render，透過環境變數注入 `MONGO_URI` 連線至雲端 MongoDB。

## 後續優化規劃

- [ ] 將前端約戰列表與建立功能從 `localStorage` 全面串接至後端 `/api/matches` API
- [ ] 實作約戰詳情頁與留言板功能（串接既有 `Comment` 資料模型）
- [ ] 新增報名／退出約戰與人數同步機制
- [ ] 將 API Base URL 抽離為獨立前端設定檔，方便切換本機與正式環境

## 玩家社群與貢獻者

- **海大格鬥遊戲社 LINE 社群**：[點此加入群組](https://line.me/ti/g/YmHW4GDUwE)
- **GitHub 儲存庫**：https://github.com/eyi795947-hub/NTOU-Fighting-Clubfrontend
- **貢獻者**：`@eyi795947-hub`、`@josh975527-bot`、`@hahaha1234-ha`

## 授權條款

本專案目前尚未指定開源授權條款，建議依團隊需求於根目錄補上 `LICENSE`（例如 MIT License）。
