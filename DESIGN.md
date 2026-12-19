---
name: 期貨商活動看板
description: 13 家期貨商官網活動的辦公室掛牆月曆：活動是一段日期，今天是撕下來的那一頁。
world: "own-candidate-1@seed:165d332625a59ffd"
colors:
  wall: "#f4f2ec"
  paper: "#ffffff"
  paper-2: "#faf8f3"
  ink: "#1a1d26"
  mute: "#5a5f6e"
  rule: "#e3e0d8"
  rule-soft: "#eeebe4"
  binding: "#1e2a4a"
  binding-2: "#2b3a63"
  binding-ink: "#ffffff"
  binding-mute: "#c9d2ea"
  red: "#c8102e"
  red-ink: "#b00e28"
  red-wash: "#fbf1f1"
  green: "#2e7d4f"
  settle: "#2f7a52"
  warn: "#b45309"
  warn-wash: "#fff6e8"
  bad: "#b00e28"
  hatch: "#eef1f7"
  focus: "#1e2a4a"
  wall-dark: "#101319"
  paper-dark: "#181c25"
  paper-2-dark: "#1d222c"
  ink-dark: "#e9eaef"
  mute-dark: "#a4aaba"
  rule-dark: "#2d3341"
  rule-soft-dark: "#242a36"
  binding-dark: "#0b1020"
  binding-2-dark: "#1f2a47"
  binding-mute-dark: "#b9c3de"
  red-dark: "#d62a46"
  red-ink-dark: "#ff8595"
  green-dark: "#74c99a"
  settle-dark: "#4f8f6b"
  warn-dark: "#f2b25c"
  bad-dark: "#ff8595"
  hatch-dark: "#252b38"
  selected-dark: "#d7ddef"
  broker-dcnf: "#5B5F97"
  broker-yuanta: "#C0122C"
  broker-tsfutures: "#0E7490"
  broker-spf: "#1D5F96"
  broker-mega: "#6D4C41"
  broker-concord: "#6D45A8"
  broker-cathay: "#00695C"
  broker-ibff: "#3F6212"
  broker-pfcf: "#A3134F"
  broker-fubon: "#0D3F8F"
  broker-entrust: "#2E7D4F"
  broker-kgi: "#B23A0B"
  broker-capital: "#7D5800"
  broker-fallback: "#4B5563"
typography:
  leaf-day:
    fontFamily: "Archivo, Noto Sans TC, sans-serif"
    fontSize: "4.6rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  headline:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 900
    lineHeight: 1.35
  brand:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 900
    letterSpacing: "0.02em"
  title:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 900
  card-title:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.45
  body:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  table:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
  numeral:
    fontFamily: "Archivo, Noto Sans TC, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    fontFeature: "tnum"
  label:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
  bar-label:
    fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 700
  day-numeral:
    fontFamily: "Archivo, Noto Sans TC, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.2rem
    fontFeature: "tnum"
rounded:
  swatch: "2px"
  sm: "4px"
  bar: "5px"
  control: "6px"
  md: "8px"
  sheet: "0.625rem"
  pill: "999px"
spacing:
  gutter: "1.75rem"
  gutter-narrow: "1rem"
  row: "2.75rem"
  label: "22rem"
  label-medium: "15rem"
  label-narrow: "10rem"
  binding-height: "3.75rem"
  leaf-width: "12.5rem"
components:
  binding:
    backgroundColor: "{colors.binding}"
    textColor: "{colors.binding-ink}"
    height: "{spacing.binding-height}"
    padding: "0 1.75rem"
  view-tab:
    textColor: "{colors.binding-mute}"
    rounded: "{rounded.control}"
    padding: "0.45rem 0.9rem"
  view-tab-hover:
    backgroundColor: "{colors.binding-2}"
    textColor: "{colors.binding-ink}"
  view-tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.binding}"
  leaf:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red-ink}"
    typography: "{typography.leaf-day}"
    rounded: "{rounded.sheet}"
    width: "{spacing.leaf-width}"
  leaf-month:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    padding: "0.35rem 0"
  seg-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.42rem 0.85rem"
  seg-button-hover:
    backgroundColor: "{colors.paper-2}"
  seg-button-active:
    backgroundColor: "{colors.binding}"
    textColor: "{colors.binding-ink}"
  broker-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.22rem 0.7rem 0.22rem 0.55rem"
  broker-chip-active:
    backgroundColor: "{colors.binding}"
    textColor: "{colors.binding-ink}"
  broker-chip-failed:
    textColor: "{colors.bad}"
  calendar-sheet:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.sheet}"
  calendar-bar:
    textColor: "{colors.paper}"
    typography: "{typography.bar-label}"
    rounded: "{rounded.bar}"
    height: "1.55rem"
    padding: "0 0.5rem"
  calendar-bar-ended:
    textColor: "{colors.mute}"
  calendar-bar-open:
    textColor: "{colors.ink}"
  calendar-bar-unknown:
    textColor: "{colors.mute}"
  calendar-stub:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.mute}"
    rounded: "{rounded.pill}"
    height: "1.4rem"
    padding: "0 0.5rem"
  list-header:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.mute}"
    typography: "{typography.label}"
    padding: "0.6rem 0.9rem"
  list-cell:
    textColor: "{colors.ink}"
    typography: "{typography.table}"
    padding: "0.62rem 0.9rem"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "0.85rem 1rem 0.9rem"
  pill:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.mute}"
    rounded: "{rounded.pill}"
    padding: "0.05rem 0.55rem"
  pill-active:
    textColor: "{colors.green}"
  pill-upcoming:
    textColor: "{colors.binding}"
  pill-value:
    textColor: "{colors.ink}"
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.35rem 0.75rem"
  empty-state:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.mute}"
    rounded: "{rounded.sheet}"
    padding: "2.5rem 2rem"
---

# Design System: 期貨商活動看板

## Overview

**Creative North Star: "辦公室掛牆交易月曆"**

活動的本質是一段日期，所以整個看板就是一本掛在辦公室牆上的月曆：深藍裝訂條夾住頂端，米灰牆面上貼著白色日曆紙，每一檔活動是一條跨過日期格的色條，今天是撕下來的那一頁。看的人站在牆前一眼就要讀出「今天幾號、哪幾檔快到期、誰沒活動、誰抓壞了」，所以版面只用月曆本來就有的材料說話：日期格、週末的淡紅、結算日的虛線、今天的紅線、每家一個固定的色標。

這個世界刻意拒絕「灰底卡片牆加一個強調色的 SaaS 後台」。紙是平的、印刷感的，陰影只有紙張貼在牆上那一點點浮起；顏色的意義來自日曆慣例（國曆紅是日子，深藍是裝訂），而不是品牌裝飾。讀不到的資訊不偽裝成確定：沒有結束日的活動畫成斜紋虛框，讀錯的期間外框亮橘色警示。

深色模式是同一本月曆在夜間的樣子：牆面與紙轉為深藍灰，國曆紅提亮成粉紅系文字色，裝訂條更深；結構、符號與意義完全不變。

**Key Characteristics:**
- 深藍裝訂頂欄＋米灰牆面＋白色日曆紙，三層材質固定不變。
- 國曆紅只標日子與到期：今天、週末、撕頁日期、剩餘天數與頭條數字。
- 13 家期貨商各有一個固定色，色標、色條、區塊標題同色。
- 日期與數字一律用 Archivo 等寬數字；文字一律 Noto Sans TC。
- 不確定的資料用斜紋與虛線畫出，絕不畫成實心色條。

## Colors

一面暖灰牆、一張白紙、一條深藍裝訂、一抹國曆紅，再加上 13 個彼此可分辨的期貨商色；其餘全是墨色與灰階。

### Primary
- **裝訂深藍 Binding Navy** (#1e2a4a)：頂欄背景、選中的分段按鈕與期貨商色籤、文字選取底色、焦點外框。深色模式改用更深的 #0b1020 當頂欄，選中狀態則反白為 #d7ddef 底配 #0b1020 字。
- **裝訂次藍 Binding Navy 2** (#2b3a63)：頂欄內按鈕的 hover 底與字級、主題切換鈕的外框。
- **裝訂淡字 Binding Mute** (#c9d2ea)：頂欄上未選中的分頁與抓取狀態文字（在 #1e2a4a 上 9.35:1）。

### Secondary
- **國曆紅 Almanac Red** (#c8102e)：撕頁月份帶、日期列的今天標籤、今天紅線、圖例的「今天」色塊；白字疊在上面 5.88:1。深色模式為 #d62a46。
- **國曆紅墨 Almanac Red Ink** (#b00e28)：紅色的文字版，用於撕頁日數字、週末日期、頭條裡的到期數字、剩餘天數（進行中）。深色模式為 #ff8595。
- **週末淡紅 Weekend Wash** (#fbf1f1)：月曆週末欄的底色與圖例；深色模式為 7% 透明的 #ff8595。

### Tertiary
- **結算綠 Settlement Green** (#2f7a52)：期交所結算日的縱向虛線（2px dashed）與圖例，只用於線，不用於文字。深色模式 #4f8f6b。
- **進行綠 Active Green** (#2e7d4f)：「進行中」pill 的文字色。深色模式 #74c99a。
- **警示橘 Warn Amber** (#b45309)：⚠ 期間可能讀錯的旗標、色條外框、卡片內警示段落（底為 #fff6e8）。深色模式 #f2b25c。
- **失敗紅 Fetch-fail Red** (#b00e28)：抓取失敗的期貨商色籤、區塊標題與摘要文字。與國曆紅墨同值，但語意是「壞掉了」，旁邊一定伴隨失敗圖示與文字。深色模式 #ff8595。

### Neutral
- **牆面 Wall** (#f4f2ec)：頁面底色，日曆紙貼在它上面。深色 #101319。
- **日曆紙 Paper** (#ffffff)：撕頁、月曆、清單、卡片、分段按鈕與色籤的底。深色 #181c25。
- **紙背 Paper 2** (#faf8f3)：表頭、分隔列、展開明細、hover 與 stub 的底。深色 #1d222c。
- **墨 Ink** (#1a1d26)：正文。深色 #e9eaef。
- **淡墨 Mute** (#5a5f6e)：說明、圖例、已結束活動（白紙上 6.37:1、牆面上 5.69:1）。深色 #a4aaba。
- **格線 Rule / Rule Soft** (#e3e0d8 / #eeebe4)：外框與月份線用 Rule，列與列之間用 Rule Soft。深色 #2d3341 / #242a36。
- **斜紋底 Hatch** (#eef1f7)：讀不到期間的整列斜紋與「沒有結束日」圖例。深色 #252b38。
- **已過遮罩 Past** (rgba(244, 242, 236, 0.62))：今天以前的日期區蓋一層牆色，像撕掉的舊頁。深色 rgba(16, 19, 25, 0.55)。

### 期貨商固定色（app.js `COLOURS`）
依名稱筆劃排序：大昌 #5B5F97、元大 #C0122C、台新 #0E7490、永豐 #1D5F96、兆豐 #6D4C41、康和 #6D45A8、國泰 #00695C、國票 #3F6212、統一 #A3134F、富邦 #0D3F8F、華南 #2E7D4F、凱基 #B23A0B、群益 #7D5800；未知期貨商退回 #4B5563。每一色與白字對比都在 5:1 以上，所以色條內可直接印白字獎勵。

### Named Rules
**The 國曆紅 Rule.** 紅色只屬於「日子」：今天、週末、撕頁日期、距到期的天數與頭條裡的到期數字；獎勵金額、按鈕、外框、裝飾都不准用紅。

**The One Broker, One Colour Rule.** 一家期貨商在整站只有一個顏色，透過 `--b` 傳給色籤方塊、月曆左欄色標、色條、清單「期貨商」欄與卡片區塊標題；新增元件要標示期貨商時，一律讀同一個 `--b`，不得另配色。唯一的調整：深色模式下的小色方塊以 `color-mix(in srgb, var(--b) 68%, #fff)` 提亮，色相不變，對深色紙都在 4:1 以上（富邦最低 4.03）；色條上有白字，不提亮。

**The Binding Rule.** 深藍只出現在裝訂條與「被選中」的狀態上；它代表「你正在看的是這個」，不拿來當一般強調色。

## Typography

**正文字體：** Noto Sans TC（備援 PingFang TC、Microsoft JhengHei、sans-serif），一族到底，靠 400／500／700／900 四個字重分層級。由 Google Fonts 載入，這是刻意的例外：活動標題是抓來的任意中文字，靜態子集會缺字，而 Google 依 unicode-range 切片只下載用到的字；整套自帶會讓每天都有 CI 提交的 repo 多出數 MB。
**數字字體：** Archivo（自帶 `site/fonts/archivo-latin.woff2`，可變字重 100–900、僅拉丁子集；備援 Noto Sans TC），實際用到 500／700／800，一律搭配 `font-variant-numeric: tabular-nums`，讓日期與金額像印在月曆上的鉛字一樣對齊。

整站字級跟著根字級縮放：使用者可在頂欄五段調整（13px、14.5px、16px、17.5px、19px，預設 16px），所有尺寸以 rem 計，所以五段之間比例不變。

### Hierarchy
- **Leaf Day**（Archivo 800, 4.6rem, 行高 1）：撕頁上的今天日數字，國曆紅墨；窄螢幕縮為 2.4rem。全站唯一的巨型字。
- **Headline**（900, 1.4rem, 行高 1.35, `text-wrap: balance`）：「N 檔在 X 日同時到期」的到期摘要；句中數字換成 Archivo 800 紅墨。窄螢幕 1.1rem。
- **Brand**（900, 1.2rem, 字距 0.02em）：頂欄品牌字。
- **Title**（900, 1.1rem）：卡片檢視中各期貨商的區塊標題。
- **Card Title**（700, 1rem, 行高 1.45）：卡片上的活動名稱。
- **Body**（400, 1rem, 行高 1.55）：預設內文。
- **Table**（400, 0.92rem）：清單儲存格。
- **Numeral**（Archivo 700, 0.95rem）：月曆範圍標示、色籤上的檔數、清單日期與金額欄、卡片期間（500, 0.86rem）。
- **Label**（500, 0.78rem）：表頭、撕頁註記、圖例與頁尾（0.8rem）。
- **Bar Label**（700, 0.76rem）：色條內的最高獎勵、stub 與 pill 文字。
- **Day Numeral**（Archivo 700, 0.72rem, 行高 1.2rem）：月曆日期列的每一格日數字。

### Named Rules
**The Typeset Numeral Rule.** 凡是日期、天數、檔數、金額，都用 Archivo 等寬數字；中文說明文字不用 Archivo。檢驗：把任何一個數字欄位上下對齊，位數必須對得整齊。

## Layout

整頁是一面牆，由上而下四段：裝訂頂欄（最低 3.75rem 高）、今天區（左 12.5rem 撕頁＋右側到期摘要、計數與篩選）、期貨商色籤列、主內容（月曆／清單／卡片三選一），最後是頁尾免責。左右頁距 1.75rem，60rem 以下維持、40rem 以下改為 1rem。

月曆是兩欄格線：左欄固定寬（`--label` 22rem，60rem 以下 15rem，40rem 以下 10rem）放期貨商色標與活動名，右欄是 90 天日期軸，以 `--days` 平均切格；每列高 `--row` 2.75rem。月曆、清單的最小寬度 58rem，窄於此時在紙內橫向捲動，日期列表頭 sticky。橫向捲動時，左欄（期貨商簡稱＋活動名）與左上角格固定在左側，月份名貼著左欄右緣跟著走；需要捲動時，月曆一打開就自動捲到今天前 3 天。卡片檢視為 `repeat(auto-fill, minmax(19rem, 1fr))`，間距 0.9rem，依期貨商分區塊，區塊間 1.4rem。

間距節奏以 0.25rem 為基本步：控制項之間 0.4–0.6rem，區段內距 0.9–1.25rem，空狀態 2.5rem。斷點：60rem（頂欄換行、抓取狀態改到第二行）與 40rem（分頁鈕撐滿、撕頁改橫排、月曆左欄隱藏期貨商簡稱、寬卡片改直排）。

## Elevation & Depth

幾乎是平的。深度只有一層：日曆紙貼在牆上時那一點浮起，用同一個柔和陰影；其餘層次全靠牆／紙／紙背三種底色與格線區分。月曆內部的疊層（週末底、月份線、結算虛線、已過遮罩、今天紅線、色條、左欄）以 z-index 排序，不靠陰影。

### Shadow Vocabulary
- **紙張浮起 Paper Lift**（淺色 `0 1px 2px rgba(26, 29, 38, 0.06), 0 4px 14px rgba(26, 29, 38, 0.05)`；深色 `0 1px 2px rgba(0, 0, 0, 0.3)`）：只給撕頁、月曆、清單、卡片四種「紙」。按鈕、色籤、pill 一律無陰影。
- **多義期間內框**（`inset 0 0 0 1.5px rgba(255, 255, 255, 0.75)`）：色條上的白色內框，表示讀到多組日期；這是標記，不是浮起。

### Named Rules
**The Paper-on-Wall Rule.** 只有「一張紙」才有陰影，而且全站只有一種陰影；控制項與標籤貼平在紙上。

## Shapes

形狀語言是印刷品：紙張以 0.625rem 小圓角裁切並 `overflow: hidden`，控制項 6–8px，色條 5px（被視窗截斷的那一端改為直角，表示活動延伸到畫面外），期貨商色標是 2px 的小方塊，pill、色籤、stub 為全圓角。日期列的今天標籤是上方 4px 圓角的小紅旗，像月曆上貼的索引籤。

線條有明確語意：實線 1px 格線是紙的結構；1px 虛線外框表示空狀態與「這家目前沒有活動」；1.5px 虛線表示不確定（沒有結束日的色條用期貨商色虛線，讀不到期間用格線色虛線）；2px 綠色虛線只給結算日；135° 斜紋（6px 一格）是「沒有結束日／讀不到」的專屬底紋。

### Named Rules
**The Honest Hatch Rule.** 沒有結束日或讀不到期間的活動，必須畫成斜紋＋虛框，永遠不能畫成實心色條；實心色條只代表起訖都讀到的確定期間。

## Components

### 裝訂頂欄 Binding
**深藍的月曆裝訂條。** 品牌字、月曆／清單／卡片三個分頁、抓取狀態（`role="status"`）、字級調整與日夜切換。分頁未選中為淡藍字無底，hover 為次藍底白字，選中為白底深藍粗體（`aria-pressed="true"`）。抓取有問題時狀態文字轉為 #ffc2cb 並附失敗圖示。頂欄內焦點外框為白色。字級鈕到極值時 disabled，字色降為 #7c88aa。

### 撕頁 Today Leaf
**牆上撕下來的那一頁。** 白紙＋紙張浮起，頂端國曆紅月份帶（白字 700），中間 Archivo 800 巨型日數字，下接星期與「距 M/D 還有 N 天」註記。對輔助科技隱藏（`aria-hidden`），因為相同資訊由頭條提供。40rem 以下改為一列橫排。

### 分段控制 Seg Controls
**狀態與對象篩選。** 白底 1px 格線外框、8px 圓角、按鈕之間以 Rule Soft 細線分隔；hover 紙背底；選中為深藍底白字粗體（深色模式 #d7ddef 底 #0b1020 字）。排序用原生 select，同樣白底格線外框。

### 期貨商色籤 Broker Chips
**13 家同等列出的篩選籤。** 全圓角白底，左側 0.6rem 期貨商色方塊＋名稱＋Archivo 檔數。0 檔：文字轉淡墨、色塊 45% 透明，但仍列出。抓取失敗：文字與外框轉失敗紅。hover 外框轉淡墨；選中為深藍底白字（深色模式反白）。

### 月曆 Calendar Grid
**這本月曆本身。** 一張紙，頂部導覽列（前後翻頁、Archivo 範圍、右側圖例：今天／週末／期交所結算日／沒有結束日）。sticky 表頭兩列：月份名與日數字，週末日數字紅墨，今天以紅底白字小旗標示。疊層由下而上：週末淡紅欄、月份實線、結算綠虛線、已過遮罩、今天 2px 紅線。列 hover 為 70% 紙背；左欄為按鈕，點擊展開明細列（`aria-expanded`，展開時活動名加粗），已結束列整列淡墨；`cal-sep` 分隔列以紙背底小字分組。

### 色條 Bars
**一檔活動的一段日期。** 期貨商色實心、5px 圓角、1.55rem 高，內印白色粗體最高獎勵，溢出以省略號截斷；最小寬 0.6rem。變體：已結束（18% 期貨商色混紙色、淡墨字）、沒有結束日（期貨商色 14% 斜紋＋1.5px 期貨商色虛框、墨色字）、讀不到期間（整列斜紋＋格線色虛框、淡墨 500 字）、⚠ 可能讀錯（2px 警示橘外框，外推 1px）、多組日期（白色內框）。超出視窗的一端直角；整段不在視窗內時改以全圓角 stub 貼在左右端（「‹ M/D 已結束」「M/D 開始 ›」）。

### 清單 List Table
**同一份資料的表格版。** 一張紙，表頭紙背底、淡墨 500 小字，可排序欄為按鈕，排序中欄位轉墨色粗體並附方向箭頭（`aria-sort`）。儲存格 0.92rem，列間 Rule Soft 細線，hover 紙背。期貨商欄為色方塊＋粗體簡稱；日期與金額用 Archivo，金額靠右粗體；剩餘天數進行中為紅墨粗體，已結束與讀不到為淡墨 500；備註欄放旗標或狀態 pill。活動名連結附外連圖示。

### 卡片 Cards
**每家期貨商一疊紙。** 區塊標題為 0.8rem 色方塊＋900 字重名稱＋淡墨計數（失敗時轉失敗紅）；該家無活動時顯示虛框空條。卡片為紙張浮起的白紙，頂部 16:6 banner 縮圖（已結束時去色並 75% 透明），內文含活動名、pill 列、Archivo 期間、說明註記（警示時為警示橘底段落），底部以 Rule Soft 細線分隔出時間戳與「前往活動頁」連結。寬卡片變體為左圖右文、無陰影，40rem 以下改回直排。

### 標籤 Pills
**印在紙上的小籤。** 全圓角、紙背底、格線外框、淡墨 0.76rem。進行中：綠字粗體、綠混格線外框；即將開始：深藍字粗體（深色模式 #c9d2ea）；已結束：淡墨；最高獎勵：墨色 Archivo 粗體、格線外框；對象、商品、課程講座為一般 pill。

### 按鈕 Button
**紙上的次要動作。** 白底格線外框、8px 圓角、0.88rem，內可帶圖示；hover 外框轉淡墨；disabled 淡墨並 55% 透明、游標還原。

### 空狀態 Empty State
**誠實的空白頁。** 白紙、1px 虛線外框、置中淡墨文字，標題為墨色 700 1.1rem；資料讀取失敗時（`is-error`）虛框轉失敗紅。載入中則只是一行淡墨文字。

### 共通狀態
所有可聚焦元素為 2px 焦點外框、外推 2px、4px 圓角（淺色深藍、深色 #b9c3de、頂欄內白色）。過渡只有背景、文字色與外框色 0.15s ease，`prefers-reduced-motion: reduce` 時全部關閉。圖示為內嵌 SVG 線條（1.9 線寬、圓端），跟隨文字色。

## Do's and Don'ts

### Do:
- **Do** 把活動畫成跨過日期格的色條，並讓今天紅線、週末淡紅欄、結算綠虛線永遠可見。
- **Do** 用 `--b` 傳期貨商固定色，色標、色條與區塊標題三處同色。
- **Do** 讓 13 家期貨商都出現在色籤列與卡片區塊裡，0 檔的以淡墨與虛框呈現，抓取失敗的以失敗紅＋失敗圖示＋文字呈現。
- **Do** 所有日期、天數、金額使用 Archivo 等寬數字（`font-variant-numeric: tabular-nums`）。
- **Do** 新的文字配色在淺色與深色都量到 4.5:1 以上再上線。
- **Do** 只在紙張（撕頁、月曆、清單、卡片）上使用 Paper Lift 陰影。

### Don't:
- **Don't** 做成灰底卡片牆加一個強調色的 SaaS 後台。
- **Don't** 把國曆紅用在獎勵金額、按鈕、外框或裝飾上；紅色只標日子與到期。
- **Don't** 把沒有結束日或讀不到期間的活動畫成實心色條。
- **Don't** 為同一家期貨商另配第二個顏色，也不要讓兩家共用一色。
- **Don't** 讓「沒活動」和「抓取失敗」長得一樣：前者淡墨虛框，後者失敗紅加圖示與文字。
- **Don't** 在 Noto Sans TC 與 Archivo 之外加入第三個字族。
