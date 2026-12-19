/* 期貨商活動看板 — a wall calendar of every broker's running campaigns. */

const main = document.getElementById('main');
const root = document.documentElement;

let data;
let status;
try {
  [data, status] = await Promise.all([
    fetch('data.json', { cache: 'no-cache' }).then((r) => {
      if (!r.ok) throw new Error(`data.json ${r.status}`);
      return r.json();
    }),
    // Written on every run, unlike data.json. Lets the page say when it was last
    // checked, not just when the contents last moved.
    fetch('status.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);
} catch (err) {
  main.innerHTML = '';
  const box = el('div', 'empty is-error');
  box.append(
    el('p', 'empty-title', '活動資料讀不到'),
    el('p', '', `data.json 沒有載入成功（${err.message}）。重新整理一次；仍然失敗的話，看 GitHub Actions 最近一次執行是否失敗。`)
  );
  main.append(box);
  throw err;
}

const sources = status?.sources ?? data.sources ?? [];
const TODAY = taipeiDate(new Date());
const nameOf = new Map(data.brokers.map((b) => [b.id, b.name]));
const shortOf = (id) => (nameOf.get(id) ?? id).replace(/期貨$/, '');
const orderOf = new Map(data.brokers.map((b, i) => [b.id, i]));

/**
 * One fixed colour per broker, used for its mark, its calendar bars and its card
 * rule. Every one carries white 12px bold text at 4.5:1 or better, and the set is
 * spread so neighbours in 筆劃 order never share a hue family.
 */
const COLOURS = {
  dcnf: '#5B5F97',
  yuanta: '#C0122C',
  tsfutures: '#0E7490',
  spf: '#1D5F96',
  mega: '#6D4C41',
  concord: '#6D45A8',
  cathay: '#00695C',
  ibff: '#3F6212',
  pfcf: '#A3134F',
  fubon: '#0D3F8F',
  entrust: '#2E7D4F',
  kgi: '#B23A0B',
  capital: '#7D5800',
};
const colourOf = (id) => COLOURS[id] ?? '#4B5563';

const STATUS_TEXT = { active: '進行中', upcoming: '即將開始', ended: '已結束', unknown: '期間讀不到' };
const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

const ICON = {
  warn: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 10v4.2M12 16.9v.1"/></svg>',
  ask: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.6v.1"/></svg>',
  out: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4.5h5.5V10M19.5 4.5 11 13M17 13.5v5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5"/></svg>',
  prev: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg>',
  next: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>',
  down: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6"/></svg>',
  fail: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
};

const state = {
  view: 'calendar',
  status: 'live',
  audience: 'all',
  sort: 'end',
  broker: null,
  offset: 0, // calendar window, in months from the current one
  open: null, // expanded calendar row
};

/* ---------- appearance ---------- */

const SIZE_NAMES = ['最小', '小', '中', '大', '最大'];

function paintSize() {
  const step = Number(root.dataset.size ?? 2);
  document.getElementById('size-now').textContent = SIZE_NAMES[step] ?? '中';
  for (const b of document.querySelectorAll('[data-size-step]')) {
    const next = step + Number(b.dataset.sizeStep);
    b.disabled = next < 0 || next > 4;
  }
}

function paintTheme() {
  const dark = root.dataset.theme === 'dark';
  document.getElementById('theme').setAttribute('aria-label', dark ? '切換成淺色' : '切換成深色');
}

document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
  paintTheme();
});

for (const button of document.querySelectorAll('[data-size-step]')) {
  button.addEventListener('click', () => {
    const next = Number(root.dataset.size ?? 2) + Number(button.dataset.sizeStep);
    if (next < 0 || next > 4) return;
    root.dataset.size = String(next);
    localStorage.setItem('size', String(next));
    paintSize();
  });
}

paintTheme();
paintSize();

/* ---------- controls ---------- */

document.getElementById('views').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-view]');
  if (!b) return;
  state.view = b.dataset.view;
  press(b.parentElement, b);
  render();
});

document.getElementById('controls').addEventListener('click', (e) => {
  const b = e.target.closest('.seg button');
  if (!b) return;
  const group = b.closest('.seg');
  state[group.dataset.filter] = b.dataset.value;
  press(group, b);
  render();
});

const sortSelect = document.getElementById('sort');
sortSelect.addEventListener('change', () => setSort(sortSelect.value));

function setSort(value) {
  state.sort = value;
  sortSelect.value = value;
  render();
}

function press(group, on) {
  for (const b of group.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === on));
}

/* ---------- derived ---------- */

function visible({ ignoreBroker = false } = {}) {
  return data.campaigns
    .filter((c) => {
      if (state.status === 'live') return c.status !== 'ended';
      if (state.status === 'ended') return c.status === 'ended';
      return true;
    })
    .filter((c) => state.audience === 'all' || (c.audience ?? []).includes(state.audience))
    .filter((c) => ignoreBroker || !state.broker || c.broker === state.broker)
    .sort(sorter);
}

function sorter(a, b) {
  if (state.sort === 'value') return (b.maxValue ?? -1) - (a.maxValue ?? -1) || byEnd(a, b);
  if (state.sort === 'broker') return orderOf.get(a.broker) - orderOf.get(b.broker) || byEnd(a, b);
  return byEnd(a, b);
}

// Ending soonest first, but campaigns with no known period sink rather than
// sorting as if they ended in the year 9999 at the top.
function byEnd(a, b) {
  const rank = { active: 0, upcoming: 1, unknown: 2, ended: 3 };
  const end = (c) => c.period?.end ?? '9999-12-31';
  const sign = a.status === 'ended' && b.status === 'ended' ? -1 : 1; // latest-ended first
  return rank[a.status] - rank[b.status] || sign * end(a).localeCompare(end(b));
}

/* ---------- header, leaf, digest, brokers ---------- */

function renderChrome() {
  const live = data.campaigns.filter((c) => c.status === 'active');
  const upcoming = data.campaigns.filter((c) => c.status === 'upcoming');
  const n = (s) => data.campaigns.filter((c) => c.status === s).length;

  // The leaf: today, torn off the wall calendar.
  const nextEnd = live.map((c) => c.period?.end).filter((d) => d && d >= TODAY).sort()[0];
  const leaf = document.getElementById('leaf');
  const [y, m, d] = TODAY.split('-').map(Number);
  leaf.innerHTML = `
    <p class="leaf-month">${y} 年 ${m} 月</p>
    <p class="leaf-day">${d}</p>
    <p class="leaf-weekday">${WEEKDAYS[new Date(`${TODAY}T00:00:00Z`).getUTCDay()]}</p>
    <p class="leaf-note">${nextEnd ? (nextEnd === TODAY ? '今天有活動到期' : `距 ${md(nextEnd)} 還有 ${daysBetween(TODAY, nextEnd)} 天`) : '近期沒有活動到期'}</p>`;

  // Headline: the next date on which campaigns run out, and the next to open.
  const head = document.getElementById('headline');
  const ending = nextEnd ? live.filter((c) => c.period?.end === nextEnd) : [];
  const nextStart = upcoming.map((c) => c.period?.start).filter(Boolean).sort()[0];
  const starting = nextStart ? upcoming.filter((c) => c.period?.start === nextStart) : [];
  const parts = [];
  if (ending.length > 1) parts.push(`${ending.length} 檔活動在 <em>${md(nextEnd)}</em> 同時到期`);
  else if (ending.length === 1) parts.push(`${esc(shortOf(ending[0].broker))}「${esc(trim(ending[0].title, 16))}」<em>${md(nextEnd)}</em> 到期`);
  else parts.push(live.length ? `${live.length} 檔活動進行中` : '目前沒有進行中的活動');
  if (starting.length) parts.push(`${starting.length} 檔 <em>${md(nextStart)}</em> 開跑`);
  head.innerHTML = parts.join('，');

  const empty = data.brokers.filter((b) => !data.campaigns.some((c) => c.broker === b.id && c.status !== 'ended'));
  const failed = sources.filter((s) => !s.ok);
  const tally = [
    `進行中 ${n('active')}`,
    `即將開始 ${n('upcoming')}`,
    `期間讀不到 ${n('unknown')}`,
    `已結束 ${n('ended')}`,
  ].join('・');
  const quiet = empty.filter((b) => !failed.some((f) => f.id === b.id));
  document.getElementById('tally').innerHTML =
    `<span>${tally}</span>` +
    (quiet.length ? `<span>目前沒抓到活動：${quiet.map((b) => esc(shortOf(b.id))).join('、')}</span>` : '') +
    (failed.length
      ? `<span class="is-bad">${ICON.fail}本輪抓取失敗：${failed.map((f) => esc(shortOf(f.id))).join('、')}（沿用上次資料）</span>`
      : '');

  // Header health line, and the footer's full record.
  const stamp = (iso) =>
    new Date(iso).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false, month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const ok = sources.filter((s) => s.ok).length;
  const hours = status?.checkedAt ? (Date.now() - new Date(status.checkedAt).getTime()) / 3600000 : null;
  // The board looking unchanged for a month is normal; the crawler having stopped
  // a month ago looks exactly the same from the outside. Only the check time can
  // tell those apart. The threshold allows for a weekend: the crawl runs on weekdays.
  const stale = hours != null && hours > 96;
  const health = document.getElementById('health');
  health.classList.toggle('is-bad', stale || failed.length > 0);
  health.innerHTML = stale
    ? `${ICON.warn}已經 ${Math.floor(hours / 24)} 天沒有成功抓取，內容可能過期`
    : `上次檢查 ${status?.checkedAt ? stamp(status.checkedAt) : '—'}・${ok}/${sources.length || data.brokers.length} 家成功`;

  document.getElementById('updated').textContent =
    `資料更新：${stamp(data.generatedAt)}（台北時間）` +
    (status?.checkedAt ? `　上次檢查：${stamp(status.checkedAt)}` : '') +
    `　來源：${ok}/${sources.length} 家抓取成功`;
}

function renderBrokers() {
  const nav = document.getElementById('brokers');
  const pool = visible({ ignoreBroker: true });
  nav.innerHTML = '';
  const all = el('button', 'broker-all');
  all.type = 'button';
  all.dataset.key = 'broker-all';
  all.innerHTML = `全部 13 家<b>${pool.length}</b>`;
  all.setAttribute('aria-pressed', String(!state.broker));
  all.addEventListener('click', () => {
    state.broker = null;
    render();
  });
  nav.append(all);

  for (const b of data.brokers) {
    const count = pool.filter((c) => c.broker === b.id).length;
    const failed = sources.find((s) => s.id === b.id && !s.ok);
    const btn = el('button', `broker${count ? '' : ' is-empty'}${failed ? ' is-failed' : ''}`);
    btn.type = 'button';
    btn.dataset.key = `broker-${b.id}`;
    btn.style.setProperty('--b', colourOf(b.id));
    btn.setAttribute('aria-pressed', String(state.broker === b.id));
    btn.title = failed ? `${b.name}：本輪抓取失敗，顯示的是上次的資料` : `${b.name}：${count} 檔`;
    btn.innerHTML = `<i></i>${esc(shortOf(b.id))}${failed ? ICON.fail : `<b>${count}</b>`}`;
    btn.addEventListener('click', () => {
      state.broker = state.broker === b.id ? null : b.id;
      render();
    });
    nav.append(btn);
  }
}

/* ---------- render ---------- */

function render() {
  // The DOM is rebuilt on every change; keep keyboard focus on the control that triggered it.
  const key = document.activeElement?.dataset?.key;
  renderBrokers();
  const list = visible();
  main.innerHTML = '';
  if (!list.length) main.append(emptyState());
  else if (state.view === 'calendar') main.append(calendar(list));
  else if (state.view === 'list') main.append(table(list));
  else main.append(cards(list));
  if (state.view === 'calendar') scrollToToday();
  if (key) document.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}

/** On narrow screens the calendar scrolls sideways; open it a few days before today, not at the 1st. */
function scrollToToday() {
  const box = main.querySelector('.cal-scroll');
  const line = box?.querySelector('.o-today');
  if (!line || box.scrollWidth <= box.clientWidth) return;
  const label = box.querySelector('.cal-corner')?.offsetWidth ?? 0;
  const days = Number(getComputedStyle(box.querySelector('.cal-grid')).getPropertyValue('--days')) || 90;
  const track = box.scrollWidth - label;
  const x = line.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft - label;
  box.scrollLeft = Math.max(0, x - (track / days) * 3);
}

function emptyState() {
  const box = el('div', 'empty');
  const who = state.broker ? `${nameOf.get(state.broker)}` : '13 家期貨商';
  const failed = state.broker && sources.find((s) => s.id === state.broker && !s.ok);
  box.append(
    el('p', 'empty-title', failed ? `${who}這一輪抓取失敗` : `${who}沒有符合條件的活動`),
    el(
      'p',
      '',
      failed
        ? '官網沒有回應，看板沿用上次抓到的資料；上次也沒有符合條件的活動。下一個上班日凌晨會再抓一次。'
        : state.status === 'live'
          ? '在官網上找不到進行中或即將開始的活動。可以改看「全部」，或換一家期貨商。'
          : '換個篩選條件看看。'
    )
  );
  const reset = el('button', 'btn', '清除所有篩選');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    Object.assign(state, { status: 'live', audience: 'all', broker: null });
    for (const g of document.querySelectorAll('#controls .seg')) press(g, g.querySelector('button'));
    render();
  });
  box.append(reset);
  return box;
}

/* ---------- calendar ---------- */

/**
 * Three months of the wall calendar. Each campaign is one row; its period is a
 * bar laid across the day columns, in the broker's colour. Weekends are tinted,
 * 期交所's monthly settlement day is a dashed rule, and today is the red line.
 */
function calendar(list) {
  const from = addMonths(`${TODAY.slice(0, 7)}-01`, state.offset);
  const to = monthEnd(addMonths(from, 2));
  const N = daysBetween(from, to) + 1;
  const at = (iso) => (daysBetween(from, iso) / N) * 100;
  const dayAt = (i) => addDays(from, i);

  const wrap = el('section', 'cal');
  wrap.setAttribute('aria-label', '活動月曆');
  wrap.style.setProperty('--days', N);

  // Navigation and legend.
  const nav = el('div', 'cal-nav');
  const prev = navButton(`${ICON.prev}<span>上個月</span>`, () => shift(-1), '往前一個月');
  const here = navButton('<span>回到本月</span>', () => shift(-state.offset), '回到本月');
  here.disabled = state.offset === 0;
  const next = navButton(`<span>下個月</span>${ICON.next}`, () => shift(1), '往後一個月');
  const range = el('p', 'cal-range', `${from.slice(0, 7).replace('-', '/')} – ${to.slice(0, 7).replace('-', '/')}`);
  const legend = el('p', 'cal-legend');
  legend.innerHTML =
    '<span><i class="k-today"></i>今天</span><span><i class="k-weekend"></i>週末</span>' +
    '<span><i class="k-settle"></i>期交所結算日</span><span><i class="k-open"></i>沒有結束日</span>';
  nav.append(prev, here, next, range, legend);
  wrap.append(nav);

  const scroll = el('div', 'cal-scroll');
  const grid = el('div', 'cal-grid');

  // Header: months, then day numbers.
  const head = el('div', 'cal-head');
  head.append(el('div', 'cal-corner', `期貨商・活動（${list.length}）`));
  const scale = el('div', 'cal-scale');
  const months = el('div', 'cal-months');
  for (let m = 0; m < 3; m++) {
    const start = addMonths(from, m);
    const last = monthEnd(start) < to ? monthEnd(start) : to;
    const block = el('div', 'cal-month');
    block.style.width = `${((daysBetween(start, last) + 1) / N) * 100}%`;
    block.append(el('span', '', `${Number(start.slice(5, 7))} 月${start.slice(5, 7) === '01' || m === 0 ? `　${start.slice(0, 4)}` : ''}`));
    months.append(block);
  }
  const daysRow = el('div', 'cal-days');
  const settle = settlementDays(from, to);
  for (const i of dayLabels(from, N)) {
    const iso = dayAt(i);
    const wd = new Date(`${iso}T00:00:00Z`).getUTCDay();
    const label = el('span', `${wd === 0 || wd === 6 ? 'is-weekend' : ''}${iso === TODAY ? ' is-today' : ''}`, String(Number(iso.slice(8))));
    label.style.left = `${(i / N) * 100}%`;
    daysRow.append(label);
  }
  scale.append(months, daysRow);
  head.append(scale);
  grid.append(head);

  // Body, with one overlay carrying the day grid behind every row.
  const body = el('div', 'cal-body');
  const overlay = el('div', 'cal-overlay');
  overlay.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < N; i++) {
    const wd = new Date(`${dayAt(i)}T00:00:00Z`).getUTCDay();
    if (wd === 0 || wd === 6) {
      const w = el('i', 'o-weekend');
      w.style.left = `${(i / N) * 100}%`;
      overlay.append(w);
    }
  }
  for (const s of settle) {
    const line = el('i', 'o-settle');
    line.style.left = `${((daysBetween(from, s) + 0.5) / N) * 100}%`;
    line.title = `期交所結算日 ${md(s)}`;
    overlay.append(line);
  }
  for (let m = 1; m < 3; m++) {
    const line = el('i', 'o-month');
    line.style.left = `${at(addMonths(from, m))}%`;
    overlay.append(line);
  }
  if (TODAY >= from && TODAY <= to) {
    const past = el('i', 'o-past');
    past.style.width = `${at(TODAY)}%`;
    const now = el('i', 'o-today');
    now.style.left = `${((daysBetween(from, TODAY) + 0.5) / N) * 100}%`;
    overlay.append(past, now);
  } else if (TODAY > to) {
    const past = el('i', 'o-past');
    past.style.width = '100%';
    overlay.append(past);
  }
  body.append(overlay);

  const dated = list.filter((c) => c.period?.start || c.period?.end);
  const undated = list.filter((c) => !c.period?.start && !c.period?.end);
  for (const c of dated) body.append(...calRow(c, { from, to, N, at }));
  if (undated.length) {
    const sep = el('div', 'cal-sep', `期間讀不到（${undated.length}）：活動辦法多在圖片裡，點活動名稱看詳情與原頁`);
    body.append(sep);
    for (const c of undated) body.append(...calRow(c, { from, to, N, at }));
  }

  grid.append(body);
  scroll.append(grid);
  wrap.append(scroll);
  return wrap;
}

function calRow(c, { from, to, N, at }) {
  const row = el('div', `cal-row is-${c.status}`);
  const id = `d-${c.id}`;

  const label = el('button', 'cal-label');
  label.type = 'button';
  label.dataset.key = `row-${c.id}`;
  label.setAttribute('aria-expanded', String(state.open === c.id));
  label.setAttribute('aria-controls', id);
  label.style.setProperty('--b', colourOf(c.broker));
  const flags = [c.suspect ? `<span class="flag is-warn" title="仍在首頁輪播，但讀到的期間已過">${ICON.warn}</span>` : '', (c.missing ?? []).length ? `<span class="flag" title="有欄位讀不到">${ICON.ask}</span>` : ''].join('');
  label.innerHTML = `<i></i><b>${esc(shortOf(c.broker))}</b><span class="t">${esc(c.title)}</span>${flags}`;
  label.title = `${c.title}\n${periodText(c)}`;
  label.addEventListener('click', () => {
    state.open = state.open === c.id ? null : c.id;
    render();
  });
  row.append(label);

  const track = el('div', 'cal-track');
  const start = c.period?.start;
  const end = c.period?.end;
  const text = c.maxValue ? `最高 ${money(c.maxValue)}` : (c.missing ?? []).includes('reward') ? '獎勵讀不到' : '';

  if (!start && !end) {
    const bar = el('div', 'bar is-unknown', '期間讀不到・看原頁');
    track.append(bar);
  } else if (end && end < from) {
    track.append(stub('is-before', `${ICON.prev}${md(end)} 已結束`));
  } else if (start && start > to) {
    track.append(stub('is-after', `${md(start)} 開始${ICON.next}`));
  } else {
    const a = start && start > from ? start : from;
    const z = end ? (end < to ? end : to) : to;
    const bar = el('div', 'bar');
    if (!end) bar.classList.add('is-open');
    if (c.status === 'ended') bar.classList.add('is-ended');
    if (c.suspect) bar.classList.add('is-suspect');
    if (c.ambiguousPeriod) bar.classList.add('is-ambiguous');
    if (!start || start < from) bar.classList.add('clip-l');
    if (!end || end > to) bar.classList.add('clip-r');
    bar.style.setProperty('--b', colourOf(c.broker));
    bar.style.left = `${at(a)}%`;
    bar.style.width = `${((daysBetween(a, z) + 1) / N) * 100}%`;
    bar.title = periodText(c);
    bar.innerHTML = `<span>${end ? esc(text) : `${esc(text ? `${text}・` : '')}沒有結束日`}</span>`;
    track.append(bar);
  }
  row.append(track);

  if (state.open !== c.id) return [row];
  const detail = el('div', 'cal-detail');
  detail.id = id;
  detail.append(card(c, { withBroker: true, wide: true }));
  return [row, detail];
}

function stub(cls, html) {
  const s = el('span', `stub ${cls}`);
  s.innerHTML = html;
  return s;
}

function navButton(html, onClick, label) {
  const b = el('button', 'btn');
  b.type = 'button';
  b.innerHTML = html;
  b.setAttribute('aria-label', label);
  b.dataset.key = `nav-${label}`;
  b.addEventListener('click', onClick);
  return b;
}

function shift(n) {
  state.offset += n;
  render();
}

/** Day numbers worth printing: today, each month's first day, then Mondays — never two within three days. */
function dayLabels(from, N) {
  const picks = [];
  const take = (i) => {
    if (i < 0 || i >= N || picks.some((p) => Math.abs(p - i) < 3)) return;
    picks.push(i);
  };
  take(daysBetween(from, TODAY));
  for (let i = 0; i < N; i++) if (addDays(from, i).slice(8) === '01') take(i);
  for (let i = 0; i < N; i++) if (new Date(`${addDays(from, i)}T00:00:00Z`).getUTCDay() === 1) take(i);
  return picks.sort((a, b) => a - b);
}

/** 期交所's monthly contracts settle on the third Wednesday. Holiday shifts are not modelled. */
function settlementDays(from, to) {
  const out = [];
  for (let m = 0; m < 4; m++) {
    const first = addMonths(`${from.slice(0, 7)}-01`, m);
    const wd = new Date(`${first}T00:00:00Z`).getUTCDay();
    const day = addDays(first, ((3 - wd + 7) % 7) + 14);
    if (day >= from && day <= to) out.push(day);
  }
  return out;
}

/* ---------- list ---------- */

function table(list) {
  const wrap = el('section', 'list');
  wrap.setAttribute('aria-label', '活動清單');
  const t = el('table');
  const sortable = { broker: '期貨商', end: '期間', value: '最高獎勵' };
  const th = (key, text, cls = '') => {
    if (!sortable[key]) return `<th scope="col" class="${cls}">${text}</th>`;
    const on = state.sort === key;
    return `<th scope="col" class="${cls}" aria-sort="${on ? (key === 'value' ? 'descending' : 'ascending') : 'none'}"><button type="button" data-sort="${key}" data-key="sort-${key}">${text}<span class="arrow" aria-hidden="true">${on ? ICON.down : ''}</span></button></th>`;
  };
  t.innerHTML = `<thead><tr>${th('broker', '期貨商')}<th scope="col">活動</th>${th('end', '期間')}<th scope="col">剩餘</th>${th('value', '最高獎勵', 'num')}<th scope="col">對象</th><th scope="col">提示</th></tr></thead>`;
  t.querySelector('thead').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-sort]');
    if (b) setSort(b.dataset.sort);
  });

  const tbody = el('tbody');
  for (const c of list) {
    const tr = el('tr', `is-${c.status}`);
    const notes = [
      c.suspect ? `<span class="flag is-warn">${ICON.warn}期間可能讀錯</span>` : '',
      (c.missing ?? []).length ? `<span class="flag">${ICON.ask}${missingText(c)}讀不到</span>` : '',
      c.ambiguousPeriod ? '<span class="flag">多組日期</span>' : '',
    ].join('');
    tr.innerHTML = `
      <td><span class="who" style="--b:${colourOf(c.broker)}"><i></i>${esc(shortOf(c.broker))}</span></td>
      <td class="title"><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}${ICON.out}</a></td>
      <td class="num nowrap">${rangeText(c)}</td>
      <td class="nowrap left ${c.status}">${remaining(c)}</td>
      <td class="num nowrap">${c.maxValue ? money(c.maxValue) : '<span class="dim">—</span>'}</td>
      <td class="dim">${esc((c.audience ?? []).join('、')) || '—'}</td>
      <td class="notes">${notes || `<span class="pill is-${c.status}">${STATUS_TEXT[c.status]}</span>`}</td>`;
    tbody.append(tr);
  }
  t.append(tbody);
  const scroll = el('div', 'list-scroll');
  scroll.append(t);
  wrap.append(scroll);
  return wrap;
}

function remaining(c) {
  if (c.status === 'active' && c.period?.end) {
    const n = daysBetween(TODAY, c.period.end);
    return n === 0 ? '今天到期' : `${n} 天`;
  }
  if (c.status === 'upcoming' && c.period?.start) return `${daysBetween(TODAY, c.period.start)} 天後開始`;
  if (c.status === 'ended') return '已結束';
  if (c.status === 'active') return '沒有結束日';
  return '—';
}

/* ---------- cards ---------- */

/**
 * Always grouped by broker, and the brokers always run in 筆劃 order — the same
 * order the 公告看板 uses. The sort control applies within each broker's block:
 * someone comparing campaigns wants one broker's offers side by side.
 */
function cards(list) {
  const frag = document.createDocumentFragment();
  for (const broker of data.brokers) {
    if (state.broker && broker.id !== state.broker) continue;
    const mine = list.filter((c) => c.broker === broker.id);
    const block = el('section', 'block');
    block.style.setProperty('--b', colourOf(broker.id));
    const head = el('header', 'block-head');
    head.innerHTML = `<i></i><h2>${esc(broker.name)}</h2><span>${mine.length ? `${mine.length} 檔` : '沒有活動'}</span>`;
    const source = sources.find((s) => s.id === broker.id);
    if (source && !source.ok) {
      const bad = el('span', 'is-bad');
      bad.innerHTML = `${ICON.fail}本輪抓取失敗，沿用上次資料`;
      bad.title = source.error ?? '';
      head.append(bad);
    }
    block.append(head);
    if (!mine.length) {
      block.append(el('p', 'block-empty', '目前在官網上找不到符合條件的活動。'));
    } else {
      const grid = el('div', 'grid');
      for (const c of mine) grid.append(card(c));
      block.append(grid);
    }
    frag.append(block);
  }
  return frag;
}

function card(c, { withBroker = false, wide = false } = {}) {
  const box = el('article', `card is-${c.status}${wide ? ' is-wide' : ''}`);
  box.style.setProperty('--b', colourOf(c.broker));

  if (c.pic) {
    const img = el('img', 'card-pic');
    img.src = c.pic;
    img.alt = `${c.title} 的活動 banner`;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => img.remove());
    box.append(img);
  }

  const body = el('div', 'card-body');
  const h3 = el('h3');
  h3.innerHTML = `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a>`;
  body.append(h3);

  const meta = el('p', 'meta');
  const tags = [];
  if (withBroker) tags.push(`<span class="who" style="--b:${colourOf(c.broker)}"><i></i>${esc(nameOf.get(c.broker) ?? c.broker)}</span>`);
  tags.push(`<span class="pill is-${c.status}">${STATUS_TEXT[c.status] ?? c.status}</span>`);
  if (c.maxValue) tags.push(`<span class="pill is-value">最高 ${money(c.maxValue)}</span>`);
  for (const a of c.audience ?? []) tags.push(`<span class="pill">${esc(a)}</span>`);
  for (const p of (c.products ?? []).slice(0, 3)) tags.push(`<span class="pill">${esc(p)}</span>`);
  if (c.kind === 'course') tags.push('<span class="pill">課程講座</span>');
  meta.innerHTML = tags.join('');
  body.append(meta);

  body.append(el('p', 'period', periodText(c)));

  if (c.suspect) {
    const n = el('p', 'note is-warn');
    n.innerHTML = `${ICON.warn}<span>這檔仍掛在該期貨商首頁輪播，但讀到的期間已經過去——可能是活動改版而期間讀錯，請以原頁面為準。</span>`;
    body.append(n);
  }
  if ((c.missing ?? []).length) {
    const n = el('p', 'note');
    n.innerHTML = `${ICON.ask}<span>${
      c.imageOnly
        ? `無法辨識${missingText(c)}：活動辦法以圖片呈現，請點入原頁面判讀。`
        : `無法辨識${missingText(c)}：原頁面未以文字寫明，請點入原頁面判讀。`
    }</span>`;
    body.append(n);
  }
  if (c.ambiguousPeriod) body.append(el('p', 'note', '原頁面出現多組日期，此處採用「活動期間」標示的那一組。'));
  if (c.note) body.append(el('p', 'note', c.note));

  const foot = el('div', 'card-foot');
  foot.append(
    el(
      'span',
      '',
      [c.manual ? '人工補登' : c.source === 'feed' ? '活動訊息' : '首頁 banner', c.confidence === 'low' ? '低信心' : '']
        .filter(Boolean)
        .join('・')
    )
  );
  const link = el('a', 'go');
  link.href = c.url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.innerHTML = `前往活動頁${ICON.out}`;
  foot.append(link);
  body.append(foot);

  box.append(body);
  return box;
}

const HAS_LABEL = /^(活動|報名|抽獎|競賽|任務|贈獎)(期間|時間|日期|起訖)/;

/**
 * The stored `raw` is whatever the campaign page actually wrote, and some pages
 * state the dates without ever labelling them. A bare date range is ambiguous, so
 * the label is added here rather than in the extractor.
 */
function periodText(c) {
  const raw = c.period?.raw;
  if (raw) return HAS_LABEL.test(raw) ? raw : `活動期間 ${raw}`;
  if (c.period?.start || c.period?.end) return `活動期間 ${c.period.start ?? '？'} ～ ${c.period.end ?? '？'}`;
  return '活動期間未標示';
}

function rangeText(c) {
  const { start, end } = c.period ?? {};
  if (!start && !end) return '<span class="dim">讀不到</span>';
  const f = (d) => (d ? (d.slice(0, 4) === TODAY.slice(0, 4) ? md(d) : `${d.slice(0, 4)}/${md(d)}`) : '？');
  return `${f(start)} – ${f(end)}`;
}

function missingText(c) {
  return (c.missing ?? []).map((m) => (m === 'period' ? '活動期間' : '獎勵金額')).join('、');
}

/* ---------- helpers ---------- */

function el(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
}

function trim(s, n) {
  return s.length > n ? `${s.slice(0, n)}…` : s;
}

function money(n) {
  return n >= 10000 ? `NT$${(n / 10000).toLocaleString('zh-TW')}萬` : `NT$${n.toLocaleString('zh-TW')}`;
}

function md(iso) {
  return `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
}

/** Today's date where the brokers are, not where the browser's UTC clock is. */
function taipeiDate(d) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

function daysBetween(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}

function addDays(iso, n) {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
}

function addMonths(iso, n) {
  const d = new Date(`${iso.slice(0, 7)}-01T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 10);
}

function monthEnd(iso) {
  const [y, m] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
}

/* ---------- start ---------- */

renderChrome();
render();
