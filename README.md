# 永昌華韻非遺文化館 · 網站

Yongchang Huayun ICH Center — 川劇變臉 / 中華非遺文化推廣單頁網站。

## 技術棧

- **Next.js 14**（App Router）+ React 18 + TypeScript
- 樣式：原生 CSS（`app/globals.css`），無 UI 框架
- 圖片：`public/images/`，網頁優化版（全站約 1.6 MB）

## 本地運行

```bash
# 首次使用先安裝依賴（需要 Node.js 18.17+）
npm install

# 開發模式（本地預覽）
npm run dev
# 瀏覽器打開 http://localhost:3000

# 正式構建
npm run build

# 以正式構建運行
npm start
```

## 目錄結構

```
site/
├── app/
│   ├── layout.tsx      # 根布局與網站 metadata（標題、描述）
│   ├── page.tsx        # 首頁（全部內容都在這一個頁面）
│   └── globals.css     # 全部樣式（中國紅 / 墨黑 / 宣紙色）
├── public/
│   └── images/         # 網站圖片（網頁優化版）
│       ├── brand/              # Logo
│       ├── hero/               # 首屏大圖
│       ├── performances/       # 演出照片
│       ├── workshops/          # 教學 / 展示
│       ├── community/          # 社區活動
│       ├── media-credentials/  # 海報 / 證書 / 出版
│       └── portraits/          # 人物肖像
├── package.json
├── tsconfig.json
└── next.config.js
```

## 常用修改指引

### 改文案

所有正文文案都在 `app/page.tsx` 頂部的 `content` 對象中，中英文並列存放：

- `content.zh` — 繁體中文文案
- `content.en` — 英文文案

改完保存後頁面即時刷新，無需其他操作。

### 改圖片

1. 將新圖片放入 `public/images/` 對應分類目錄
2. 在 `app/page.tsx` 中找到對應的圖片路徑（`/images/...`）並替換

注意：`public/images/` 存放的是網頁優化版圖片（最長邊約 1200–1800px）。
原始高清大圖在專案外的 `图片/` 目錄中，**不要**直接放進 `public/`。

### 改樣式

全部樣式在 `app/globals.css`，頂部 `:root` 定義了設計變量：

| 變量 | 含義 |
|---|---|
| `--red` | 中國紅（主色） |
| `--ink` | 墨黑（深色區背景 / 標題） |
| `--paper` | 宣紙色（淺色區背景） |
| `--gold` | 金色點綴 |

### 改網站標題 / 描述（SEO）

在 `app/layout.tsx` 的 `metadata` 中修改。

### 聯繫方式

在 `app/page.tsx` 中搜索 `chasezhang68@gmail.com` 和 `+1 929 527 7934` 進行替換。

## 部署

構建後部署 `.next` 與 `public` 到任意支持 Node.js 的托管平台（Vercel、Netlify 等），或使用：

```bash
npm run build && npm start
```

在自有服務器運行（默認端口 3000，可用 `PORT` 環境變量指定）。

## 備註

- 本站為單頁設計，導航均為頁內錨點。
- 右上角「中文 | EN」切換全部正文，語言狀態僅保存在當前頁面。
- 點擊頁面中任何照片可放大預覽，按 `Esc` 或點擊空白處關閉。
- 原始高清圖片（約 116 MB）位於專案上層目錄 `图片/`，未經改動。
