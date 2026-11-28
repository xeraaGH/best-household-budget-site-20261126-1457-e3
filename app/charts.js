// Hand-rolled SVG charts — no library, every chart is drawn from the
// site's own numbers so the pictures and the tables can never disagree.
import { rupiah, rupiahShort } from './format.js';

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}">`;
}

// Donut: share of spending per category in one month.
export function donutChart(rows, size) {
  const total = rows.reduce((s, r) => s + r.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.62;
  let a0 = -Math.PI / 2;
  let parts = '';
  for (const row of rows) {
    const frac = row.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    parts += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${row.color}"><title>${row.name}: ${rupiah(row.value)}</title></path>`;
    a0 = a1;
  }
  const legend = rows.map((row) => `<span class="legend-item"><i style="background:${row.color}"></i>${row.name} · ${rupiahShort(row.value)}</span>`).join('');
  return `<div class="chart-wrap"><div class="donut">${svgOpen(size, size, 'Donat kategori pengeluaran')}${parts}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${rupiahShort(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">total belanja</text></svg></div><div class="legend">${legend}</div></div>`;
}

// Grouped bars: total spending per month, Sep vs Okt vs Nov.
export function monthBars(months, width, height) {
  const max = Math.max(...months.map((m) => m.value)) * 1.12;
  const padL = 8, padB = 34, padT = 26, bw = 74;
  const gap = (width - padL * 2 - bw * months.length) / (months.length + 1);
  let bars = '';
  months.forEach((m, i) => {
    const h = (m.value / max) * (height - padB - padT);
    const x = padL + gap * (i + 1) + bw * i;
    const y = height - padB - h;
    bars += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="6" fill="${m.color}"><title>${m.label}: ${rupiah(m.value)}</title></rect>`
      + `<text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" class="bar-value">${rupiahShort(m.value)}</text>`
      + `<text x="${x + bw / 2}" y="${height - 12}" text-anchor="middle" class="bar-label">${m.label}</text>`;
  });
  return `<div class="chart-wrap">${svgOpen(width, height, 'Batang belanja per bulan')}${bars}</svg></div>`;
}

// Line: one category's spending across the three months, with dots.
export function trendLine(points, width, height) {
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals) * 0.94, max = Math.max(...vals) * 1.06;
  const padL = 64, padR = 16, padT = 24, padB = 30;
  const x = (i) => padL + i * (width - padL - padR) / (points.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const line = points.map((p, i) => (i ? 'L' : 'M') + ' ' + x(i).toFixed(1) + ' ' + y(p.value).toFixed(1)).join(' ');
  const dots = points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="5" fill="#c2410c"><title>${p.label}: ${rupiah(p.value)}</title></circle><text x="${x(i)}" y="${y(p.value) - 12}" text-anchor="middle" class="bar-value">${rupiahShort(p.value)}</text><text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="bar-label">${p.label}</text>`).join('');
  const grid = [0, 0.5, 1].map((f) => {
    const v = min + f * (max - min);
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" class="grid"/><text x="${padL - 8}" y="${gy + 4}" text-anchor="end" class="grid-label">${rupiahShort(v)}</text>`;
  }).join('');
  return `<div class="chart-wrap">${svgOpen(width, height, 'Tren tiga bulan')}${grid}<path d="${line}" fill="none" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>${dots}</svg></div>`;
}

// Waterfall: where the Rp 1.200.000 raise went, Sep → Okt.
// Drawn as the delta alone (0 → +1.200.000 → three leaks → 0): the full
// salary scale would shrink the leaks to invisible slivers, so the chart
// starts at the raise itself and the page text carries the Rp 11.200.000
// September base. Every bar is labelled with its exact rupiah figure.
export function raiseWaterfall(width, height) {
  const steps = [
    { label: 'Kenaikan gaji', value: 1200000, kind: 'up' },
    { label: 'Streaming baru', value: -178000, kind: 'down' },
    { label: 'Jajan & ojek', value: -512000, kind: 'down' },
    { label: 'Cicilan TV', value: -510000, kind: 'down' },
    { label: 'Tabungan', value: 0, kind: 'zero' },
  ];
  const max = 1200000 * 1.18;
  const padL = 8, padB = 40, padT = 30;
  const bw = 72;
  const gap = (width - padL * 2 - bw * steps.length) / (steps.length + 1);
  const y = (v) => padT + (1 - v / max) * (height - padB - padT);
  let level = 0;
  let out = '';
  steps.forEach((s, i) => {
    const x = padL + gap * (i + 1) + bw * i;
    let top, h, fill;
    if (s.kind === 'up') { top = y(level + s.value); h = y(level) - top; fill = '#15803d'; }
    else if (s.kind === 'down') { top = y(level); h = y(level + s.value) - top; fill = '#c2410c'; }
    else { top = y(0) - 2; h = 4; fill = '#a8a29e'; }
    out += `<rect x="${x}" y="${top}" width="${bw}" height="${Math.max(h, 2)}" rx="5" fill="${fill}"><title>${s.label}: ${rupiah(s.value)}</title></rect>`;
    const valLabel = s.kind === 'zero' ? 'Rp 0' : (s.value > 0 ? '+' : '−') + rupiahShort(Math.abs(s.value));
    out += `<text x="${x + bw / 2}" y="${top - 8}" text-anchor="middle" class="bar-value">${valLabel}</text>`;
    out += `<text x="${x + bw / 2}" y="${height - 14}" text-anchor="middle" class="bar-label">${s.label}</text>`;
    // Dashed connector from this bar's end level to the next bar's start.
    if (i < steps.length - 1) {
      const nextLevel = level + s.value;
      out += `<line x1="${x + bw}" y1="${y(nextLevel)}" x2="${x + bw + gap}" y2="${y(nextLevel)}" class="grid" stroke-dasharray="4 4"/>`;
    }
    level += s.value;
  });
  // Baseline at Rp 0.
  out += `<line x1="${padL}" y1="${y(0)}" x2="${width - padL}" y2="${y(0)}" stroke="#292524" stroke-width="1.5"/>`;
  return `<div class="chart-wrap">${svgOpen(width, height, 'Ke mana larinya kenaikan gaji')}${out}</svg>`
    + `<p class="chart-note">Gaji naik Rp 1.200.000 — streaming +Rp 178.000, jajan &amp; ojek +Rp 512.000, cicilan TV +Rp 510.000. Jumlahnya pas: Rp 1.200.000. Sisa untuk tabungan: Rp 0.</p></div>`;
}

// Progress bar for the house-deposit goal.
export function goalBar(saved, target, width) {
  const frac = Math.min(saved / target, 1);
  const filled = Math.round(frac * width);
  return `<div class="goalbar" role="img" aria-label="Terkumpul ${rupiah(saved)} dari ${rupiah(target)}"><div class="goalbar-track" style="width:${width}px"><div class="goalbar-fill" style="width:${filled}px"></div></div><div class="goalbar-text"><strong>${rupiah(saved)}</strong> dari ${rupiah(target)} · ${(frac * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}% · kurang ${rupiah(target - saved)}</div></div>`;
}
