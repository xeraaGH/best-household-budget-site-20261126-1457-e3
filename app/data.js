// Data Keluarga Maheswari — Yogyakarta, September–November 2026.
//
// The story the numbers tell: in September Budi Maheswari's pay rose by
// Rp 1.200.000 (from Rp 11.200.000 to Rp 12.400.000 take-home), yet the
// family's saving stayed exactly Rp 0. The raise was eaten, to the rupiah,
// by three named leaks: langganan streaming +Rp 178.000, jajan & ojek
// kantor +Rp 512.000, and a new cicilan +Rp 510.000. Every month below
// reconciles exactly: pemasukan = pengeluaran + tabungan (tabungan Rp 0
// in Sep, Oct and Nov). Category totals are the sums of the transactions
// listed here — no figure is invented on the page.

export const HOUSEHOLD = {
  name: 'Keluarga Maheswari',
  city: 'Yogyakarta',
  members: 'Budi (ayah) · Sari (ibu) · Kirana (anak, 8 th)',
  motto: 'Gaji naik Rp 1,2 juta, tabungan tetap nol — ke mana larinya kenaikan gaji itu?',
  period: 'September – November 2026',
};

export const MONTHS = [
  { id: '2026-09', label: 'September 2026', short: 'Sep' },
  { id: '2026-10', label: 'Oktober 2026', short: 'Okt' },
  { id: '2026-11', label: 'November 2026', short: 'Nov' },
];

// Gaji (take-home, per bulan). Kenaikan Rp 1.200.000 masuk di gaji Budi
// mulai Oktober 2026; gaji Sari tidak berubah.
export const INCOME = [
  { month: '2026-09', who: 'Gaji Budi — staf gudang, PT Sinar Logistik', amount: 7400000 },
  { month: '2026-09', who: 'Gaji Sari — admin, Toko Batik Laras', amount: 3800000 },
  { month: '2026-10', who: 'Gaji Budi — naik jabatan jadi koordinator gudang', amount: 8600000 },
  { month: '2026-10', who: 'Gaji Sari — admin, Toko Batik Laras', amount: 3800000 },
  { month: '2026-11', who: 'Gaji Budi — koordinator gudang', amount: 8600000 },
  { month: '2026-11', who: 'Gaji Sari — admin, Toko Batik Laras', amount: 3800000 },
];

export const CATEGORIES = [
  { name: 'Belanja Harian', color: '#c2410c' },
  { name: 'Makan di Luar & Jajan', color: '#d97706' },
  { name: 'Transport & Ojek', color: '#0f766e' },
  { name: 'Tagihan Rumah', color: '#1d4ed8' },
  { name: 'Cicilan & Utang', color: '#9d174d' },
  { name: 'Langganan Digital', color: '#7c3aed' },
  { name: 'Pendidikan Anak', color: '#4d7c0f' },
  { name: 'Kesehatan', color: '#be185d' },
  { name: 'Pakaian & Perawatan', color: '#92400e' },
  { name: 'Hiburan & Rekreasi', color: '#0369a1' },
  { name: 'Rumah Tangga', color: '#57534e' },
  { name: 'Lain-lain', color: '#a16207' },
];

// Anggaran November 2026 (target per kategori). Dua kategori jebol —
// persis dua kebocoran yang memakan kenaikan gaji.
export const BUDGETS = {
  'Belanja Harian': 2950000,
  'Makan di Luar & Jajan': 1500000,
  'Transport & Ojek': 1050000,
  'Tagihan Rumah': 1300000,
  'Cicilan & Utang': 2360000,
  'Langganan Digital': 250000,
  'Pendidikan Anak': 1450000,
  'Kesehatan': 300000,
  'Pakaian & Perawatan': 400000,
  'Hiburan & Rekreasi': 450000,
  'Rumah Tangga': 250000,
  'Lain-lain': 150000,
};

// Tujuan: DP rumah di Sleman. Terkumpul Rp 9.850.000 dari tabungan lama
// (sebelum September); sejak September tabungan bulanan Rp 0, jadi angka
// ini tidak bergerak selama tiga bulan — itulah masalahnya.
export const GOAL = {
  name: 'DP Rumah di Sleman',
  target: 25000000,
  saved: 9850000,
  note: 'Rumah tipe 36 di Sleman, DP Rp 25.000.000. Tabungan beku sejak September: tiga bulan tanpa setoran.',
};

// Tagihan berulang — jatuh tempo tiap bulan, nominal November 2026.
export const BILLS = [
  { name: 'Listrik PLN', due: '6', amount: 498000, category: 'Tagihan Rumah', status: 'Lunas', paidOn: '6 Nov 2026' },
  { name: 'Air PDAM', due: '7', amount: 227000, category: 'Tagihan Rumah', status: 'Lunas', paidOn: '7 Nov 2026' },
  { name: 'Internet IndiHome', due: '8', amount: 540000, category: 'Tagihan Rumah', status: 'Lunas', paidOn: '8 Nov 2026' },
  { name: 'SPP SD Tunas Bangsa', due: '4', amount: 950000, category: 'Pendidikan Anak', status: 'Lunas', paidOn: '4 Nov 2026' },
  { name: 'Les Matematika Kirana', due: '12', amount: 500000, category: 'Pendidikan Anak', status: 'Lunas', paidOn: '12 Nov 2026' },
  { name: 'Cicilan Motor Honda', due: '10', amount: 1150000, category: 'Cicilan & Utang', status: 'Lunas', paidOn: '10 Nov 2026' },
  { name: 'Cicilan Kulkas', due: '15', amount: 700000, category: 'Cicilan & Utang', status: 'Lunas', paidOn: '15 Nov 2026' },
  { name: 'Cicilan TV Baru', due: '12', amount: 510000, category: 'Cicilan & Utang', status: 'Lunas', paidOn: '12 Nov 2026' },
  { name: 'Netflix', due: '1', amount: 88000, category: 'Langganan Digital', status: 'Lunas', paidOn: '1 Nov 2026' },
  { name: 'Spotify', due: '1', amount: 69000, category: 'Langganan Digital', status: 'Lunas', paidOn: '1 Nov 2026' },
  { name: 'Google One', due: '1', amount: 79000, category: 'Langganan Digital', status: 'Lunas', paidOn: '1 Nov 2026' },
  { name: 'Disney+ Hotstar', due: '3', amount: 99000, category: 'Langganan Digital', status: 'Lunas', paidOn: '3 Nov 2026' },
  { name: 'Vidio Premier', due: '5', amount: 79000, category: 'Langganan Digital', status: 'Lunas', paidOn: '5 Nov 2026' },
];

// Setiap transaksi: tanggal, penjual, kategori, jumlah (Rp).
// Jumlah per kategori per bulan = total kategori pada bulan itu.
export const TRANSACTIONS = [
  // ---- September 2026: total Rp 11.200.000 ----
  { d: '2026-09-03', m: 'Super Indo', c: 'Belanja Harian', a: 612000 },
  { d: '2026-09-10', m: 'Pasar Beringharjo', c: 'Belanja Harian', a: 486000 },
  { d: '2026-09-17', m: 'Indomaret', c: 'Belanja Harian', a: 523000 },
  { d: '2026-09-24', m: 'Super Indo', c: 'Belanja Harian', a: 689000 },
  { d: '2026-09-29', m: 'Tukang Sayur Keliling', c: 'Belanja Harian', a: 540000 },
  { d: '2026-09-05', m: 'Warung Bu Tini', c: 'Makan di Luar & Jajan', a: 385000 },
  { d: '2026-09-14', m: 'Kopi Jos Malioboro', c: 'Makan di Luar & Jajan', a: 296000 },
  { d: '2026-09-22', m: 'Ayam Geprek Mas Budi', c: 'Makan di Luar & Jajan', a: 439000 },
  { d: '2026-09-02', m: 'Gojek — ojek kantor', c: 'Transport & Ojek', a: 540000 },
  { d: '2026-09-16', m: 'SPBU Pertamina', c: 'Transport & Ojek', a: 440000 },
  { d: '2026-09-06', m: 'PLN', c: 'Tagihan Rumah', a: 486000 },
  { d: '2026-09-07', m: 'PDAM', c: 'Tagihan Rumah', a: 214000 },
  { d: '2026-09-08', m: 'IndiHome', c: 'Tagihan Rumah', a: 540000 },
  { d: '2026-09-10', m: 'Cicilan Motor Honda', c: 'Cicilan & Utang', a: 1150000 },
  { d: '2026-09-15', m: 'Cicilan Kulkas', c: 'Cicilan & Utang', a: 700000 },
  { d: '2026-09-01', m: 'Netflix', c: 'Langganan Digital', a: 88000 },
  { d: '2026-09-01', m: 'Spotify', c: 'Langganan Digital', a: 69000 },
  { d: '2026-09-01', m: 'Google One', c: 'Langganan Digital', a: 79000 },
  { d: '2026-09-04', m: 'SPP SD Tunas Bangsa', c: 'Pendidikan Anak', a: 950000 },
  { d: '2026-09-12', m: 'Les Matematika Kirana', c: 'Pendidikan Anak', a: 500000 },
  { d: '2026-09-19', m: 'Apotek K-24', c: 'Kesehatan', a: 320000 },
  { d: '2026-09-20', m: 'Matahari Dept. Store', c: 'Pakaian & Perawatan', a: 410000 },
  { d: '2026-09-27', m: 'Bioskop XXI', c: 'Hiburan & Rekreasi', a: 380000 },
  { d: '2026-09-13', m: 'Toko Bangunan Sinar Jaya', c: 'Rumah Tangga', a: 240000 },
  { d: '2026-09-25', m: 'Parkir & Tol', c: 'Lain-lain', a: 124000 },
  // ---- Oktober 2026: total Rp 12.400.000 ----
  { d: '2026-10-03', m: 'Super Indo', c: 'Belanja Harian', a: 598000 },
  { d: '2026-10-09', m: 'Pasar Beringharjo', c: 'Belanja Harian', a: 512000 },
  { d: '2026-10-16', m: 'Indomaret', c: 'Belanja Harian', a: 477000 },
  { d: '2026-10-23', m: 'Super Indo', c: 'Belanja Harian', a: 703000 },
  { d: '2026-10-30', m: 'Tukang Sayur Keliling', c: 'Belanja Harian', a: 560000 },
  { d: '2026-10-05', m: 'Warung Bu Tini', c: 'Makan di Luar & Jajan', a: 402000 },
  { d: '2026-10-11', m: 'Kopi Jos Malioboro', c: 'Makan di Luar & Jajan', a: 318000 },
  { d: '2026-10-18', m: 'Ayam Geprek Mas Budi', c: 'Makan di Luar & Jajan', a: 441000 },
  { d: '2026-10-26', m: 'GoFood — jajan kantor', c: 'Makan di Luar & Jajan', a: 471000 },
  { d: '2026-10-02', m: 'Gojek — ojek kantor', c: 'Transport & Ojek', a: 545000 },
  { d: '2026-10-17', m: 'SPBU Pertamina', c: 'Transport & Ojek', a: 435000 },
  { d: '2026-10-06', m: 'PLN', c: 'Tagihan Rumah', a: 492000 },
  { d: '2026-10-07', m: 'PDAM', c: 'Tagihan Rumah', a: 208000 },
  { d: '2026-10-08', m: 'IndiHome', c: 'Tagihan Rumah', a: 540000 },
  { d: '2026-10-10', m: 'Cicilan Motor Honda', c: 'Cicilan & Utang', a: 1150000 },
  { d: '2026-10-15', m: 'Cicilan Kulkas', c: 'Cicilan & Utang', a: 700000 },
  { d: '2026-10-12', m: 'Cicilan TV Baru', c: 'Cicilan & Utang', a: 510000 },
  { d: '2026-10-01', m: 'Netflix', c: 'Langganan Digital', a: 88000 },
  { d: '2026-10-01', m: 'Spotify', c: 'Langganan Digital', a: 69000 },
  { d: '2026-10-01', m: 'Google One', c: 'Langganan Digital', a: 79000 },
  { d: '2026-10-03', m: 'Disney+ Hotstar', c: 'Langganan Digital', a: 99000 },
  { d: '2026-10-05', m: 'Vidio Premier', c: 'Langganan Digital', a: 79000 },
  { d: '2026-10-04', m: 'SPP SD Tunas Bangsa', c: 'Pendidikan Anak', a: 950000 },
  { d: '2026-10-12', m: 'Les Matematika Kirana', c: 'Pendidikan Anak', a: 500000 },
  { d: '2026-10-19', m: 'Apotek K-24', c: 'Kesehatan', a: 320000 },
  { d: '2026-10-20', m: 'Matahari Dept. Store', c: 'Pakaian & Perawatan', a: 410000 },
  { d: '2026-10-27', m: 'Bioskop XXI', c: 'Hiburan & Rekreasi', a: 380000 },
  { d: '2026-10-13', m: 'Toko Bangunan Sinar Jaya', c: 'Rumah Tangga', a: 240000 },
  { d: '2026-10-25', m: 'Parkir & Tol', c: 'Lain-lain', a: 124000 },
  // ---- November 2026: total Rp 12.400.000 ----
  { d: '2026-11-03', m: 'Super Indo', c: 'Belanja Harian', a: 624000 },
  { d: '2026-11-10', m: 'Pasar Beringharjo', c: 'Belanja Harian', a: 498000 },
  { d: '2026-11-17', m: 'Indomaret', c: 'Belanja Harian', a: 551000 },
  { d: '2026-11-24', m: 'Super Indo', c: 'Belanja Harian', a: 677000 },
  { d: '2026-11-28', m: 'Tukang Sayur Keliling', c: 'Belanja Harian', a: 560000 },
  { d: '2026-11-05', m: 'Warung Bu Tini', c: 'Makan di Luar & Jajan', a: 396000 },
  { d: '2026-11-12', m: 'Kopi Jos Malioboro', c: 'Makan di Luar & Jajan', a: 304000 },
  { d: '2026-11-19', m: 'Ayam Geprek Mas Budi', c: 'Makan di Luar & Jajan', a: 428000 },
  { d: '2026-11-26', m: 'GoFood — jajan kantor', c: 'Makan di Luar & Jajan', a: 460000 },
  { d: '2026-11-02', m: 'Gojek — ojek kantor', c: 'Transport & Ojek', a: 560000 },
  { d: '2026-11-16', m: 'SPBU Pertamina', c: 'Transport & Ojek', a: 445000 },
  { d: '2026-11-06', m: 'PLN', c: 'Tagihan Rumah', a: 498000 },
  { d: '2026-11-07', m: 'PDAM', c: 'Tagihan Rumah', a: 227000 },
  { d: '2026-11-08', m: 'IndiHome', c: 'Tagihan Rumah', a: 540000 },
  { d: '2026-11-10', m: 'Cicilan Motor Honda', c: 'Cicilan & Utang', a: 1150000 },
  { d: '2026-11-15', m: 'Cicilan Kulkas', c: 'Cicilan & Utang', a: 700000 },
  { d: '2026-11-12', m: 'Cicilan TV Baru', c: 'Cicilan & Utang', a: 510000 },
  { d: '2026-11-01', m: 'Netflix', c: 'Langganan Digital', a: 88000 },
  { d: '2026-11-01', m: 'Spotify', c: 'Langganan Digital', a: 69000 },
  { d: '2026-11-01', m: 'Google One', c: 'Langganan Digital', a: 79000 },
  { d: '2026-11-03', m: 'Disney+ Hotstar', c: 'Langganan Digital', a: 99000 },
  { d: '2026-11-05', m: 'Vidio Premier', c: 'Langganan Digital', a: 79000 },
  { d: '2026-11-04', m: 'SPP SD Tunas Bangsa', c: 'Pendidikan Anak', a: 950000 },
  { d: '2026-11-12', m: 'Les Matematika Kirana', c: 'Pendidikan Anak', a: 500000 },
  { d: '2026-11-19', m: 'Apotek K-24', c: 'Kesehatan', a: 285000 },
  { d: '2026-11-20', m: 'Matahari Dept. Store', c: 'Pakaian & Perawatan', a: 385000 },
  { d: '2026-11-27', m: 'Bioskop XXI', c: 'Hiburan & Rekreasi', a: 402000 },
  { d: '2026-11-13', m: 'Toko Bangunan Sinar Jaya', c: 'Rumah Tangga', a: 216000 },
  { d: '2026-11-25', m: 'Parkir & Tol', c: 'Lain-lain', a: 120000 },
];

// Tiga kebocoran yang memakan kenaikan gaji — selisih kategori Sep → Okt.
export const LEAKS = [
  {
    name: 'Langganan streaming baru',
    detail: 'Disney+ Hotstar Rp 99.000 + Vidio Premier Rp 79.000, mulai 3–5 Oktober. Netflix, Spotify dan Google One tidak berubah.',
    sep: 236000, oct: 414000, delta: 178000,
  },
  {
    name: 'Jajan & ojek kantor',
    detail: 'GoFood jajan kantor Rp 471.000 muncul pertama kali 26 Oktober, plus makan siang di luar naik. September: Rp 1.120.000.',
    sep: 1120000, oct: 1632000, delta: 512000,
  },
  {
    name: 'Cicilan TV baru',
    detail: 'TV 43 inci dibeli kredit 12 bulan, cicilan pertama 12 Oktober. Cicilan motor dan kulkas tidak berubah.',
    sep: 1850000, oct: 2360000, delta: 510000,
  },
];

// Rencana perbaikan Desember 2026: potong dua kebocoran, cicilan dibiarkan
// karena terikat kontrak. Rp 178.000 + Rp 512.000 = Rp 690.000/bulan bebas.
export const FIX_PLAN = {
  freedPerMonth: 690000,
  cuts: [
    { name: 'Berhenti Disney+ Hotstar & Vidio Premier', saves: 178000, note: 'Kembali ke Netflix + Spotify saja, seperti September.' },
    { name: 'Bekal dari rumah 4 hari seminggu', saves: 512000, note: 'Jajan kantor kembali ke Rp 1.120.000 seperti September.' },
  ],
  kept: { name: 'Cicilan TV Rp 510.000/bulan', note: 'Tetap jalan sampai September 2027 — kontrak 12 bulan.' },
  december: { income: 12400000, spending: 11710000, saving: 690000 },
};
