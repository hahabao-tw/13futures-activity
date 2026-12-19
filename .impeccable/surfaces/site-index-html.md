---
version: 1
slug: "site-index-html"
primary_target: "site/index.html"
related_targets: []
---

# Surface brief: 期貨商活動看板（site/index.html）

- Scope: 整站改版（取代現有 KKday 風格），保留所有資訊與功能。
- Mode: Operate。內部同業觀察用，電腦為主，白天辦公室。
- Job: 一眼看出各家活動現況、哪天到期、誰沒活動、哪家抓取失敗。
- Proof: 只用 site/data.json 與 site/status.json 的真實資料。
- Constraints: 靜態、原生 JS、無建置；WCAG AA（淺色與深色）；13 家都列出；免責文字。
- Open decisions: 無。

## Direction contract

THESIS: 活動是「一段日期」，所以整個看板就是一本辦公室掛牆月曆：期間畫成跨過日期格的色條，今天是撕下來的那一頁。拒絕的類別預設：灰底卡片牆加一個強調色的 SaaS 後台。

OWN-WORLD: 深藍裝訂頂欄（#1E2A4A）、米灰牆面底（#F4F2EC）上的白色日曆紙；國曆紅（#C8102E）只給今天、週末日期與到期警示；期交所結算日用綠色虛線；13 家期貨商各有固定色，色條與左側色標同色。字：Noto Sans TC 一族到底，日期數字用 Archivo 等寬數字。讀不到結束日的活動用斜紋虛框條。

STORY: 打開就看到今天日期與「N 檔在 X 日同時到期」；沿著月曆往右看到下一批開跑；左側看出哪家 0 檔、哪家抓取失敗；點活動列連回原頁。

FIRST VIEWPORT: 頂欄（品牌、月曆／清單／卡片分頁、資料更新與抓取狀態）；左上撕日曆頁（今天、星期、距最近到期天數）；右側一句到期摘要＋計數；篩選（狀態、對象）與圖例；下方 90 天月曆甘特：左欄期貨商色標＋活動名，右側日期格、週末淡紅欄、結算日虛線、今天紅線，色條內寫最高獎勵。

FORM: 自有候選清單第 1 名（掛牆交易月曆），以 IMPECCABLE'S PICK 選中。seed:165d332625a59ffd

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
