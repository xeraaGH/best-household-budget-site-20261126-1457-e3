// App shell: hash router, shared state, and every control's behaviour.
// State lives here; views.js only renders it. Transactions the household
// adds are kept in localStorage under "maheswari-extra-tx".
import { GOAL } from './data.js';
import { rupiah } from './format.js';
import { NAV, ROUTES, allTransactions, spendForMonth, incomeForMonth, monthLabel } from './views.js';

const STORE_KEY = 'maheswari-extra-tx';
const view = document.getElementById('view');
const nav = document.getElementById('nav');

const state = {
  month: '2026-11',
  filterCat: 'Semua',
  query: '',
  extra: loadExtra(),
};

function loadExtra() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((t) => t && t.d && t.m && t.c && Number.isFinite(t.a)) : [];
  } catch {
    return [];
  }
}

function saveExtra() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state.extra)); } catch { /* storage unavailable: session-only */ }
}

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  return ROUTES[path] ? path : '/';
}

function render() {
  const path = route();
  const fn = ROUTES[path];
  view.innerHTML = fn(state);
  nav.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === '#' + path);
    if (href === '#' + path) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const title = (NAV.find(([p]) => p === path) || ['/', 'Beranda'])[1];
  document.title = title + ' — Dompet Maheswari';
  bindControls(path);
  window.scrollTo(0, 0);
}

function bindControls(path) {
  // Month switcher, present on dashboard / transaksi / anggaran.
  view.querySelectorAll('[data-month]').forEach((btn) => {
    btn.addEventListener('click', () => { state.month = btn.dataset.month; render(); });
  });

  if (path === '/transaksi') {
    const search = document.getElementById('tx-search');
    const cat = document.getElementById('tx-category');
    if (search) search.addEventListener('input', () => {
      state.query = search.value;
      render();
      // Re-rendering replaces the input; focus the new one at the caret end.
      const fresh = document.getElementById('tx-search');
      if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
    });
    if (cat) cat.addEventListener('change', () => { state.filterCat = cat.value; render(); });
    const form = document.getElementById('add-tx');
    if (form) form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const tx = {
        d: String(data.get('d')),
        m: String(data.get('m')).trim(),
        c: String(data.get('c')),
        a: Math.round(Number(data.get('a'))),
      };
      if (!tx.m || !Number.isFinite(tx.a) || tx.a <= 0) return;
      state.extra.push(tx);
      saveExtra();
      state.month = tx.d.slice(0, 7);
      state.filterCat = 'Semua';
      state.query = '';
      render();
      const note = document.getElementById('add-note');
      if (note) note.textContent = 'Tersimpan: ' + tx.m + ' ' + rupiah(tx.a) + ' pada ' + tx.d + '. Total ' + monthLabel(state.month) + ' sekarang ' + rupiah(spendForMonth(allTransactions(state.extra), state.month)) + ' dari pemasukan ' + rupiah(incomeForMonth(state.month)) + '.';
    });
  }

  if (path === '/tujuan') {
    const form = document.getElementById('goal-calc');
    if (form) form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const monthly = Math.max(0, Math.round(Number(document.getElementById('goal-monthly').value) || 0));
      const result = document.getElementById('goal-result');
      if (!result) return;
      if (monthly <= 0) { result.textContent = 'Dengan setoran Rp 0/bulan, DP tidak pernah lunas — seperti tiga bulan terakhir.'; return; }
      const months = Math.ceil((GOAL.target - GOAL.saved) / monthly);
      result.textContent = 'Dengan ' + rupiah(monthly) + '/bulan: lunas dalam ' + months + ' bulan (kurang ' + rupiah(GOAL.target - GOAL.saved) + ' lagi).';
    });
  }

  if (path === '/kalkulator') {
    const form = document.getElementById('leak-calc');
    if (form) form.addEventListener('change', () => {
      const freed = (document.getElementById('cut-stream').checked ? 178000 : 0)
        + (document.getElementById('cut-jajan').checked ? 512000 : 0)
        + (document.getElementById('cut-tv').checked ? 510000 : 0);
      const result = document.getElementById('leak-result');
      if (!result) return;
      if (freed <= 0) { result.textContent = 'Yang pulih: Rp 0/bulan · DP tidak pernah lunas.'; return; }
      const months = Math.ceil((GOAL.target - GOAL.saved) / freed);
      result.textContent = 'Yang pulih: ' + rupiah(freed) + '/bulan · DP lunas dalam ' + months + ' bulan.';
    });
  }
}

window.addEventListener('hashchange', render);
render();
