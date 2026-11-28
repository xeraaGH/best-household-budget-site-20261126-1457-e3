[![Bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/xeraaGH/best-household-budget-site-20261126-1457-e3/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/xeraaGH/best-household-budget-site-20261126-1457-e3/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# Dompet Maheswari — Anggaran Keluarga

Anggaran Keluarga Maheswari, Yogyakarta: dua orang tua bekerja, satu anak, gaji Rp 12.400.000 sebulan. Situs ini membuktikan — transaksi demi transaksi — ke mana perginya kenaikan gaji September 2026 (Rp 1.200.000, habis persis oleh tiga kebocoran bernama), dan rencana memulihkan Rp 690.000 sebulan untuk DP rumah di Sleman.

## Yang ada di dalam

- **Beranda** — tesis, ringkasan bulan (pemasukan = pengeluaran + tabungan, tabungan Rp 0), donat kategori, batang tiga bulan, progres DP rumah, transaksi terbaru.
- **Transaksi** — 83 transaksi bertanggal Sep–Nov 2026 dengan nama penjual, filter bulan/kategori, pencarian, dan form tambah transaksi yang benar-benar menyimpan (localStorage) dan mengubah semua total.
- **Anggaran** — target vs realisasi per kategori, November 2026; dua kategori jebol, keduanya kebocoran kenaikan gaji.
- **Tagihan** — 13 tagihan berulang dengan jatuh tempo dan status lunas.
- **Tujuan** — DP Rumah di Sleman Rp 25.000.000, terkumpul Rp 9.850.000 (39,4%), proyeksi 22 bulan, kalkulator setoran.
- **Laporan** — Sep vs Okt vs Nov berdampingan, per kategori, plus tren Langganan Digital.
- **Jejak Gaji** — waterfall "ke mana larinya Rp 1.200.000 itu": streaming +Rp 178.000, jajan & ojek +Rp 512.000, cicilan TV +Rp 510.000.
- **Kalkulator** — potong kebocoran dan hitung yang pulih, plus aturan 50/30/20 untuk gaji Rp 12.400.000.

Semua angka saling cocok: setiap bulan, pemasukan = pengeluaran + tabungan (tabungan Rp 0 di Sep, Okt, dan Nov). Semua grafik digambar tangan sebagai SVG dari data yang sama dengan tabelnya.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Situs statis tanpa build step dan tanpa permintaan jaringan: `app/index.html` dibuka di desktop Chrome maupun di ponsel. Entri make.fun: `main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis `dossier.json`.

## Bounty

[Make the best household budget site — make.fun](https://make.fun/c/best-household-budget-site-20261126-1457)
