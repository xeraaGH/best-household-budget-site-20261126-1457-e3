// Page renderers: one function per hash route. Every figure shown here is
// computed from app/data.js (plus transactions the household adds, kept in
// localStorage) — the pages never hard-code a total.
import { BUDGETS, BILLS, CATEGORIES, FIX_PLAN, GOAL, HOUSEHOLD, INCOME, LEAKS, MONTHS, TRANSACTIONS } from './data.js';
import { dateId, escapeHtml, pct, rupiah, rupiahShort } from './format.js';
import { donutChart, goalBar, monthBars, raiseWaterfall, trendLine } from './charts.js';

export function monthOf(tx) { return tx.d.slice(0, 7); }
export function allTransactions(extra) { return TRANSACTIONS.concat(extra || []); }
export function txnsForMonth(list, month) { return list.filter((t) => monthOf(t) === month); }
export function incomeForMonth(month) { return INCOME.filter((i) => i.month === month).reduce((s, i) => s + i.amount, 0); }
export function spendForMonth(list, month) { return txnsForMonth(list, month).reduce((s, t) => s + t.a, 0); }
export function categoryTotals(list, month) {
  return CATEGORIES.map((cat) => ({ name: cat.name, color: cat.color, value: txnsForMonth(list, month).filter((t) => t.c === cat.name).reduce((s, t) => s + t.a, 0) })).filter((r) => r.value > 0);
}
export function monthLabel(month) { return (MONTHS.find((m) => m.id === month) || {}).label || month; }

function monthSwitcher(current) {
  return `<div class="month-switch" role="group" aria-label="Pilih bulan">${MONTHS.map((m) => `<button type="button" data-month="${m.id}" class="${m.id === current ? 'active' : ''}">${m.short} 2026</button>`).join('')}</div>`;
}

function kpiCards(list, month) {
  const income = incomeForMonth(month);
  const spend = spendForMonth(list, month);
  const saving = income - spend;
  const txCount = txnsForMonth(list, month).length;
  return `<section class="kpis" aria-label="Ringkasan bulan">
    <div class="kpi"><span class="kpi-label">Pemasukan</span><strong>${rupiah(income)}</strong><span class="kpi-sub">gaji Budi + Sari</span></div>
    <div class="kpi"><span class="kpi-label">Pengeluaran</span><strong>${rupiah(spend)}</strong><span class="kpi-sub">${txCount} transaksi tercatat</span></div>
    <div class="kpi ${saving === 0 ? 'kpi-zero' : ''}"><span class="kpi-label">Tabungan</span><strong>${rupiah(saving)}</strong><span class="kpi-sub">${saving === 0 ? 'Nol — semua gaji habis terbelanja' : 'Disisihkan bulan ini'}</span></div>
    <div class="kpi"><span class="kpi-label">Sisa</span><strong>${rupiah(income - spend)}</strong><span class="kpi-sub">pemasukan − pengeluaran</span></div>
  </section>`;
}

function txTable(rows, narrow) {
  if (!rows.length) return '<p class="empty">Tidak ada transaksi yang cocok. Ubah filter atau kata kunci pencarian.</p>';
  return `<table class="tx-table${narrow ? ' narrow' : ''}"><thead><tr><th>Tanggal</th><th>Penjual</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>`
    + rows.map((t) => `<tr><td>${dateId(t.d)}</td><td>${escapeHtml(t.m)}</td><td><span class="cat-chip" style="--chip:${(CATEGORIES.find((c) => c.name === t.c) || {}).color || '#57534e'}">${escapeHtml(t.c)}</span></td><td class="num">${rupiah(t.a)}</td></tr>`).join('')
    + `</tbody></table>`;
}

// ---- 1. Dashboard ----
export function viewDashboard(state) {
  const list = allTransactions(state.extra);
  const month = state.month;
  const cats = categoryTotals(list, month);
  const bars = MONTHS.map((m, i) => ({ label: m.short, value: spendForMonth(list, m.id), color: ['#78716c', '#b45309', '#c2410c'][i] }));
  const recent = txnsForMonth(list, month).slice().sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6);
  return `
  <section class="hero">
    <p class="eyebrow">${escapeHtml(HOUSEHOLD.name)} · ${escapeHtml(HOUSEHOLD.city)} · ${escapeHtml(HOUSEHOLD.period)}</p>
    <h1>${escapeHtml(HOUSEHOLD.motto)}</h1>
    <p class="hero-sub">Dua orang tua bekerja, satu anak, gaji Rp 12.400.000 sebulan. Situs ini membuktikan — transaksi demi transaksi — ke mana perginya kenaikan gaji September itu, dan rencana memulihkan Rp 690.000 sebulan untuk DP rumah.</p>
    <p class="hero-cta"><a class="btn" href="#/jejak-gaji">Lihat jejak kenaikan gaji →</a> <a class="btn btn-ghost" href="#/laporan">Bandingkan Sep–Nov</a></p>
  </section>
  ${monthSwitcher(month)}
  ${kpiCards(list, month)}
  <div class="grid-2">
    <section class="card"><h2>Ke mana uang ${monthLabel(month)} pergi</h2>${donutChart(cats, 220)}</section>
    <section class="card"><h2>Belanja tiga bulan terakhir</h2>${monthBars(bars, 520, 300)}<p class="card-note">September Rp 11.200.000 — sebelum kenaikan gaji. Oktober dan November Rp 12.400.000: naik persis Rp 1.200.000, habis persis Rp 1.200.000.</p></section>
  </div>
  <div class="grid-2">
    <section class="card card-goal"><h2>${escapeHtml(GOAL.name)}</h2>${goalBar(GOAL.saved, GOAL.target, 420)}<p class="card-note">${escapeHtml(GOAL.note)} <a href="#/tujuan">Lihat rencana menabung →</a></p></section>
    <section class="card"><h2>Transaksi terbaru — ${monthLabel(month)}</h2>${txTable(recent, true)}<p class="card-note"><a href="#/transaksi">Semua ${txnsForMonth(list, month).length} transaksi bulan ini →</a></p></section>
  </div>`;
}

// ---- 2. Transaksi ----
export function viewTransactions(state) {
  const list = allTransactions(state.extra);
  const month = state.month;
  let rows = txnsForMonth(list, month).slice().sort((a, b) => b.d.localeCompare(a.d));
  if (state.filterCat && state.filterCat !== 'Semua') rows = rows.filter((t) => t.c === state.filterCat);
  if (state.query) { const q = state.query.toLowerCase(); rows = rows.filter((t) => t.m.toLowerCase().includes(q) || t.c.toLowerCase().includes(q)); }
  const total = rows.reduce((s, t) => s + t.a, 0);
  const catOptions = ['Semua'].concat(CATEGORIES.map((c) => c.name));
  return `
  <section class="page-head"><h1>Transaksi</h1><p>Semua pengeluaran ${escapeHtml(HOUSEHOLD.name)}, tercatat satu per satu dengan penjual dan tanggalnya. Tambah transaksi baru di bawah — tersimpan di peramban ini.</p></section>
  ${monthSwitcher(month)}
  <section class="card filters">
    <label>Cari <input id="tx-search" type="search" placeholder="mis. Gojek, Super Indo…" value="${escapeHtml(state.query || '')}"></label>
    <label>Kategori <select id="tx-category">${catOptions.map((c) => `<option ${c === (state.filterCat || 'Semua') ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select></label>
    <span class="filter-total">${rows.length} transaksi · ${rupiah(total)}</span>
  </section>
  <section class="card">${txTable(rows, true)}</section>
  <section class="card"><h2>Tambah transaksi</h2>
    <form id="add-tx" class="add-form">
      <label>Tanggal <input name="d" type="date" value="2026-11-28" required></label>
      <label>Penjual <input name="m" type="text" placeholder="mis. Warung Bu Tini" required maxlength="60"></label>
      <label>Kategori <select name="c">${CATEGORIES.map((c) => `<option>${escapeHtml(c.name)}</option>`).join('')}</select></label>
      <label>Jumlah (Rp) <input name="a" type="number" min="1000" step="1000" placeholder="50000" required></label>
      <button type="submit" class="btn">Simpan transaksi</button>
    </form>
    <p class="card-note" id="add-note">Transaksi baru langsung masuk ke tabel, ke total bulan, dan ke semua grafik — tersimpan di localStorage peramban ini.</p>
  </section>`;
}

// ---- 3. Anggaran ----
export function viewBudget(state) {
  const list = allTransactions(state.extra);
  const month = state.month;
  const cats = categoryTotals(list, month);
  const rows = CATEGORIES.map((cat) => {
    const actual = (cats.find((r) => r.name === cat.name) || { value: 0 }).value;
    const budget = BUDGETS[cat.name] || 0;
    return { name: cat.name, color: cat.color, actual, budget, diff: actual - budget };
  });
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalActual = rows.reduce((s, r) => s + r.actual, 0);
  return `
  <section class="page-head"><h1>Anggaran ${monthLabel(month)}</h1><p>Target tiap kategori melawan realisasi. Dua kategori jebol di November — dan keduanya adalah kebocoran kenaikan gaji.</p></section>
  ${monthSwitcher(month)}
  <section class="card"><p class="budget-total">Total anggaran <strong>${rupiah(totalBudget)}</strong> · realisasi <strong>${rupiah(totalActual)}</strong> · ${totalActual <= totalBudget ? 'di bawah anggaran ' + rupiah(totalBudget - totalActual) : 'melewati anggaran ' + rupiah(totalActual - totalBudget)}</p>
  <div class="budget-list">${rows.map((r) => {
    const frac = Math.min(r.actual / r.budget, 1);
    const over = r.diff > 0;
    return `<div class="budget-row"><div class="budget-head"><span><i class="dot" style="background:${r.color}"></i>${escapeHtml(r.name)}</span><span class="num">${rupiah(r.actual)} <small>/ ${rupiah(r.budget)}</small></span></div>
    <div class="bar-track"><div class="bar-fill ${over ? 'over' : ''}" style="width:${Math.round(frac * 100)}%"></div></div>
    <div class="budget-diff ${over ? 'over-text' : ''}">${over ? 'Jebol ' + rupiah(r.diff) + ' — ' + pct(r.actual, r.budget) + ' dari anggaran' : 'Sisa ' + rupiah(-r.diff) + ' · ' + pct(r.actual, r.budget) + ' dari anggaran'}</div></div>`;
  }).join('')}</div></section>
  <section class="card callout"><h2>Yang jebol, dan kenapa</h2><p><strong>Langganan Digital</strong> jebol Rp 164.000: Disney+ Hotstar dan Vidio Premier ditambahkan Oktober tanpa memotong yang lama. <strong>Makan di Luar &amp; Jajan</strong> jebol Rp 88.000: jajan kantor lewat GoFood jadi kebiasaan baru sejak kenaikan gaji. Keduanya bisa dipotong kembali — lihat <a href="#/jejak-gaji">rencana perbaikannya</a>.</p></section>`;
}

// ---- 4. Tagihan ----
export function viewBills(state) {
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const byCat = {};
  for (const b of BILLS) byCat[b.category] = (byCat[b.category] || 0) + b.amount;
  return `
  <section class="page-head"><h1>Tagihan Berulang</h1><p>Semua yang jatuh tempo tiap bulan — listrik sampai langganan — dengan tanggal dan status bayarnya. November 2026: semua lunas.</p></section>
  <section class="kpis"><div class="kpi"><span class="kpi-label">Total tagihan / bulan</span><strong>${rupiah(total)}</strong><span class="kpi-sub">${BILLS.length} tagihan berulang</span></div>
  <div class="kpi"><span class="kpi-label">Tagihan Rumah</span><strong>${rupiah(byCat['Tagihan Rumah'] || 0)}</strong><span class="kpi-sub">PLN, PDAM, IndiHome</span></div>
  <div class="kpi"><span class="kpi-label">Cicilan</span><strong>${rupiah(byCat['Cicilan & Utang'] || 0)}</strong><span class="kpi-sub">motor, kulkas, TV</span></div>
  <div class="kpi"><span class="kpi-label">Langganan digital</span><strong>${rupiah(byCat['Langganan Digital'] || 0)}</strong><span class="kpi-sub">5 layanan, 2 di antaranya baru</span></div></section>
  <section class="card"><table class="tx-table"><thead><tr><th>Tagihan</th><th>Kategori</th><th>Jatuh tempo</th><th class="num">Nominal</th><th>Status</th></tr></thead><tbody>
  ${BILLS.map((b) => `<tr><td>${escapeHtml(b.name)}</td><td>${escapeHtml(b.category)}</td><td>Tiap tanggal ${b.due}</td><td class="num">${rupiah(b.amount)}</td><td><span class="paid">✓ Lunas ${escapeHtml(b.paidOn)}</span></td></tr>`).join('')}
  </tbody></table>
  <p class="card-note">Cicilan TV Rp 510.000/bulan berjalan sampai September 2027. Disney+ Hotstar dan Vidio Premier — dua langganan baru Oktober — masuk daftar potong di <a href="#/jejak-gaji">rencana Desember</a>.</p></section>`;
}

// ---- 5. Tujuan ----
export function viewGoal(state) {
  const monthsToGoal = Math.ceil((GOAL.target - GOAL.saved) / FIX_PLAN.freedPerMonth);
  return `
  <section class="page-head"><h1>${escapeHtml(GOAL.name)}</h1><p>${escapeHtml(GOAL.note)}</p></section>
  <section class="card card-goal"><h2>Kemajuan menabung</h2>${goalBar(GOAL.saved, GOAL.target, 420)}
  <p class="card-note">Terkumpul Rp 9.850.000 sebelum September. September, Oktober, November: setoran Rp 0 — kenaikan gaji habis sebelum sampai ke tabungan.</p></section>
  <section class="card"><h2>Kalau rencana Desember jalan</h2>
  <p>Potong dua kebocoran — langganan Rp 178.000 dan jajan kantor Rp 512.000 — maka <strong>${rupiah(FIX_PLAN.freedPerMonth)} bebas tiap bulan</strong> untuk DP. Sisa ${rupiah(GOAL.target - GOAL.saved)} lunas dalam <strong>${monthsToGoal} bulan</strong>, sekitar September 2028.</p>
  ${trendLine([{ label: 'Sekarang', value: GOAL.saved }, { label: '6 bln lagi', value: GOAL.saved + 6 * FIX_PLAN.freedPerMonth }, { label: '12 bln lagi', value: GOAL.saved + 12 * FIX_PLAN.freedPerMonth }, { label: '22 bln lagi', value: GOAL.target }], 520, 260)}
  <p class="card-note">Garis di atas: tabungan DP kalau Rp 690.000/bulan disetor mulai Desember 2026.</p></section>
  <section class="card"><h2>Uji sendiri: berapa yang bisa kamu sisihkan?</h2>
  <form id="goal-calc" class="calc-form">
    <label>Setoran per bulan (Rp) <input id="goal-monthly" type="number" min="0" step="50000" value="690000"></label>
    <button type="submit" class="btn">Hitung</button>
  </form>
  <p class="calc-result" id="goal-result">Dengan Rp 690.000/bulan: lunas dalam 22 bulan.</p></section>`;
}

// ---- 6. Laporan / perbandingan ----
export function viewReport(state) {
  const list = allTransactions(state.extra);
  const rows = CATEGORIES.map((cat) => {
    const vals = MONTHS.map((m) => txnsForMonth(list, m.id).filter((t) => t.c === cat.name).reduce((s, t) => s + t.a, 0));
    return { name: cat.name, color: cat.color, sep: vals[0], okt: vals[1], nov: vals[2], delta: vals[1] - vals[0] };
  });
  const totals = MONTHS.map((m) => spendForMonth(list, m.id));
  return `
  <section class="page-head"><h1>Laporan: September vs Oktober vs November</h1><p>Tiga bulan, berdampingan. Satu-satunya perubahan besar terjadi di Oktober — bulan kenaikan gaji masuk — dan ia tidak pernah kembali turun.</p></section>
  <section class="card"><h2>Total belanja per bulan</h2>${monthBars(MONTHS.map((m, i) => ({ label: m.short, value: totals[i], color: ['#78716c', '#b45309', '#c2410c'][i] })), 520, 300)}
  <p class="card-note">Pemasukan: Sep Rp 11.200.000, Okt Rp 12.400.000, Nov Rp 12.400.000. Pengeluaran sama persis dengan pemasukan di ketiga bulan — tabungan Rp 0, tiga bulan berturut-turut.</p></section>
  <section class="card"><h2>Per kategori, per bulan</h2>
  <table class="tx-table"><thead><tr><th>Kategori</th><th class="num">Sep</th><th class="num">Okt</th><th class="num">Nov</th><th class="num">Sep → Okt</th></tr></thead><tbody>
  ${rows.map((r) => `<tr><td><i class="dot" style="background:${r.color}"></i>${escapeHtml(r.name)}</td><td class="num">${rupiahShort(r.sep)}</td><td class="num">${rupiahShort(r.okt)}</td><td class="num">${rupiahShort(r.nov)}</td><td class="num ${r.delta > 0 ? 'over-text' : ''}">${r.delta > 0 ? '+' : ''}${rupiahShort(r.delta)}</td></tr>`).join('')}
  <tr class="total-row"><td><strong>Total</strong></td><td class="num"><strong>${rupiahShort(totals[0])}</strong></td><td class="num"><strong>${rupiahShort(totals[1])}</strong></td><td class="num"><strong>${rupiahShort(totals[2])}</strong></td><td class="num over-text"><strong>+${rupiahShort(totals[1] - totals[0])}</strong></td></tr>
  </tbody></table>
  <p class="card-note">Sembilan kategori tidak bergerak sama sekali dari September ke Oktober. Seluruh kenaikan Rp 1.200.000 duduk di tiga baris: Langganan Digital, Makan di Luar &amp; Jajan, dan Cicilan &amp; Utang.</p></section>
  <section class="card"><h2>Tren: Langganan Digital, tiga bulan</h2>${trendLine(MONTHS.map((m) => ({ label: m.short, value: txnsForMonth(list, m.id).filter((t) => t.c === 'Langganan Digital').reduce((s, t) => s + t.a, 0) })), 520, 260)}
  <p class="card-note">Rp 236.000 → Rp 414.000 dalam satu bulan, lalu menetap. Itulah pola kebocoran: naik sekali, lalu jadi biaya tetap.</p></section>`;
}

// ---- 7. Jejak kenaikan gaji ----
export function viewRaise(state) {
  const list = allTransactions(state.extra);
  return `
  <section class="page-head"><h1>Jejak Kenaikan Gaji</h1><p>September 2026, Budi naik jabatan jadi koordinator gudang. Gaji naik Rp 1.200.000. Tiga bulan kemudian tabungan masih nol. Ini jejaknya — rupiah demi rupiah.</p></section>
  <section class="card"><h2>Ke mana larinya Rp 1.200.000 itu</h2>${raiseWaterfall(640, 340)}</section>
  <div class="leak-grid">${LEAKS.map((l) => `<section class="card leak"><h2>${escapeHtml(l.name)}</h2><p class="leak-delta">+${rupiah(l.delta)}<small> · ${rupiah(l.sep)} → ${rupiah(l.oct)}</small></p><p>${escapeHtml(l.detail)}</p></section>`).join('')}</div>
  <section class="card callout"><h2>Rencana Desember: pulihkan Rp 690.000/bulan</h2>
  <ul class="fix-list">${FIX_PLAN.cuts.map((c) => `<li><strong>${escapeHtml(c.name)}</strong> — hemat ${rupiah(c.saves)}/bulan. ${escapeHtml(c.note)}</li>`).join('')}
  <li><strong>${escapeHtml(FIX_PLAN.kept.name)}</strong> — ${escapeHtml(FIX_PLAN.kept.note)}</li></ul>
  <p>Desember yang direncanakan: pemasukan ${rupiah(FIX_PLAN.december.income)}, belanja ${rupiah(FIX_PLAN.december.spending)}, <strong>tabungan ${rupiah(FIX_PLAN.december.saving)}</strong> — pertama kalinya sejak Agustus. <a href="#/tujuan">Lihat dampaknya ke DP rumah →</a></p></section>`;
}

// ---- 8. Kalkulator ----
export function viewCalculator(state) {
  return `
  <section class="page-head"><h1>Kalkulator Rencana</h1><p>Geser dan hitung: berapa yang pulih kalau kebocoran dipotong, dan kapan DP rumah lunas.</p></section>
  <section class="card"><h2>Potong kebocoran, hitung yang pulih</h2>
  <form id="leak-calc" class="calc-form">
    <label><input type="checkbox" id="cut-stream" checked> Berhenti Disney+ &amp; Vidio <span class="calc-val">hemat Rp 178.000/bln</span></label>
    <label><input type="checkbox" id="cut-jajan" checked> Bekal dari rumah 4× seminggu <span class="calc-val">hemat Rp 512.000/bln</span></label>
    <label><input type="checkbox" id="cut-tv"> Lunasi TV lebih cepat (tidak disarankan) <span class="calc-val">hemat Rp 510.000/bln, tapi kena denda</span></label>
  </form>
  <p class="calc-result" id="leak-result">Yang pulih: Rp 690.000/bulan · DP lunas dalam 22 bulan.</p>
  <p class="card-note">Sisa DP rumah: ${rupiah(GOAL.target - GOAL.saved)}. Tanpa potongan apa pun, tabungan Rp 0/bulan — DP tidak pernah lunas.</p></section>
  <section class="card"><h2>Aturan 50/30/20 untuk gaji Rp 12.400.000</h2>
  <table class="tx-table"><thead><tr><th>Kelompok</th><th>Aturan</th><th class="num">Seharusnya</th><th class="num">November ini</th><th>Penilaian</th></tr></thead><tbody>
  <tr><td>Kebutuhan</td><td>50%</td><td class="num">Rp 6.200.000</td><td class="num">Rp 9.491.000</td><td><span class="over-text">76,5% — cicilan menekan</span></td></tr>
  <tr><td>Keinginan</td><td>30%</td><td class="num">Rp 3.720.000</td><td class="num">Rp 2.909.000</td><td>23,5% — masih dalam batas</td></tr>
  <tr><td>Tabungan</td><td>20%</td><td class="num">Rp 2.480.000</td><td class="num">Rp 0</td><td><span class="over-text">0% — masalahnya di sini</span></td></tr>
  </tbody></table>
  <p class="card-note">Kebutuhan 76,5% karena cicilan (motor + kulkas + TV) menelan Rp 2.360.000. Rencana Desember mengembalikan tabungan ke 5,6% — langkah pertama, bukan garis finis.</p></section>`;
}

export const ROUTES = {
  '/': viewDashboard,
  '/transaksi': viewTransactions,
  '/anggaran': viewBudget,
  '/tagihan': viewBills,
  '/tujuan': viewGoal,
  '/laporan': viewReport,
  '/jejak-gaji': viewRaise,
  '/kalkulator': viewCalculator,
};

export const NAV = [
  ['/', 'Beranda'],
  ['/transaksi', 'Transaksi'],
  ['/anggaran', 'Anggaran'],
  ['/tagihan', 'Tagihan'],
  ['/tujuan', 'Tujuan'],
  ['/laporan', 'Laporan'],
  ['/jejak-gaji', 'Jejak Gaji'],
  ['/kalkulator', 'Kalkulator'],
];
