# 慢烤・甜室 SlowBake Patisserie 靜態網站專案

## 資料夾結構
- `index.html`：首頁
- `products.html`：產品款式與價目頁（支援分類篩選）
- `about.html`：自我介紹、食材堅持與常見問題頁
- `css/style.css`：全站共用樣式表
- `js/main.js`：全站共用 JS（包含 `whatsapp_click` dataLayer 事件、手機選單、產品篩選、FAQ）
- `images/`：網站圖片素材
- `sitemap.xml` & `robots.txt`：搜尋引擎 SEO 設定
- `vercel.json`：Vercel 靜態部署與快取設定

## 上線前必改項目（3 步完成）
1. **更換真實 WhatsApp 電話號碼**
   - 搜尋並將 `8526542xxxx` 及 `6542 xxxx` 更換為你的真實香港 WhatsApp 號碼（例如 `85265421234`）。
2. **填入正式 Google Tag Manager (GTM) ID**
   - 搜尋並將 `GTM-XXXXXXX` 更換為你的 GTM 容器 ID（`index.html`、`products.html`、`about.html` 共 3 頁）。
   - 於 GTM 後台建立「自訂事件（Custom Event）」觸發條件，事件名稱填寫 `whatsapp_click`，再連結至你的 GA4 事件代碼即可接收 `button_location`、`cake_name`、`page_path` 等參數。
3. **更換你的自訂網址（Canonical / OG / Sitemap / Robots）**
   - 搜尋並將 `https://your-domain.com` 更換為你在 Vercel 綁定的正式網址（例如 `https://slowbakehk.com`）。

## 如何部署到 Vercel 並使用自己網址
1. 解壓縮此資料夾後，直接將整個資料夾拖曳到 [Vercel](https://vercel.com)（或推送到 GitHub 後於 Vercel Import Project，Framework Preset 選 **Other**）。
2. 部署完成後，進入 Vercel 專案的 **Settings → Domains**，輸入你的自訂網域並依指示設定 DNS（A Record 或 CNAME）即可。
