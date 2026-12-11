/**
 * Zero-dependency Responsive SVG Charts Renderer for Enterprise Admin
 */
import { escapeHtml } from '../../utils/html.js';

export function formatInr(val) {
  const num = Number(val || 0);
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

export function renderEmptyChart(message = 'No records in selected date window') {
  return `<div style="padding:28px 12px;text-align:center;color:var(--ea-muted);font-size:0.84rem;border:1px dashed var(--ea-border);border-radius:8px;">${escapeHtml(message)}</div>`;
}

export function renderBarChartSvg(items, { labelKey, valueKey, formatVal = (v) => v, color = '#4f46e5', maxBars = 10 } = {}) {
  const rows = (items || []).slice(0, maxBars);
  if (!rows.length) return renderEmptyChart();

  const maxVal = Math.max(...rows.map((r) => Number(r[valueKey] || 0)), 1);
  const w = 420;
  const h = 210;
  const padB = 42;
  const padT = 16;
  const chartH = h - padB - padT;
  const slotW = w / rows.length;
  const barW = Math.max(12, Math.min(34, slotW * 0.62));

  const bars = rows.map((row, idx) => {
    const val = Number(row[valueKey] || 0);
    const barH = Math.max(2, (val / maxVal) * chartH);
    const x = idx * slotW + (slotW - barW) / 2;
    const y = padT + chartH - barH;
    const rawLbl = String(row[labelKey] || '');
    const shortLbl = rawLbl.length > 9 ? `${rawLbl.slice(0, 8)}..` : rawLbl;
    return `
      <g>
        <title>${escapeHtml(rawLbl)}: ${escapeHtml(String(formatVal(val)))}</title>
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" fill="${color}" opacity="0.9"></rect>
        <text x="${(x + barW / 2).toFixed(1)}" y="${h - 22}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.72">${escapeHtml(shortLbl)}</text>
      </g>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;max-height:220px;display:block;color:var(--ea-text);">
      <line x1="8" y1="${padT + chartH}" x2="${w - 8}" y2="${padT + chartH}" stroke="var(--ea-border)" stroke-width="1"></line>
      ${bars}
    </svg>`;
}

export function renderLineChartSvg(items, { labelKey, valueKey, secondaryKey = null, formatVal = (v) => v, color = '#059669', secondaryColor = '#d97706' } = {}) {
  const rows = items || [];
  if (!rows.length) return renderEmptyChart();

  const w = 420;
  const h = 200;
  const padX = 24;
  const padT = 16;
  const padB = 34;
  const chartW = w - padX * 2;
  const chartH = h - padT - padB;

  const vals = rows.map((r) => Number(r[valueKey] || 0));
  const secVals = secondaryKey ? rows.map((r) => Number(r[secondaryKey] || 0)) : [];
  const maxVal = Math.max(...vals, ...secVals, 1);

  const toPoints = (arr) =>
    arr.map((v, idx) => {
      const x = rows.length === 1 ? w / 2 : padX + (idx / (rows.length - 1)) * chartW;
      const y = padT + chartH - (v / maxVal) * chartH;
      return { x, y, v };
    });

  const pts = toPoints(vals);
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = pts
    .map((p, i) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${color}"><title>${escapeHtml(String(rows[i][labelKey]))}: ${escapeHtml(String(formatVal(p.v)))}</title></circle>`)
    .join('');

  let secMarkup = '';
  if (secondaryKey && secVals.length) {
    const sPts = toPoints(secVals);
    const sPoly = sPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    secMarkup = `<polyline fill="none" stroke="${secondaryColor}" stroke-width="2" stroke-dasharray="4 3" points="${sPoly}"></polyline>`;
  }

  const firstLbl = String(rows[0][labelKey] || '');
  const lastLbl = String(rows[rows.length - 1][labelKey] || '');

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;max-height:210px;display:block;color:var(--ea-text);">
      <line x1="${padX}" y1="${padT + chartH}" x2="${w - padX}" y2="${padT + chartH}" stroke="var(--ea-border)" stroke-width="1"></line>
      ${pts.length > 1 ? `<polyline fill="none" stroke="${color}" stroke-width="2.5" points="${poly}"></polyline>` : ''}
      ${secMarkup}
      ${dots}
      <text x="${padX}" y="${h - 10}" font-size="9" fill="currentColor" opacity="0.7">${escapeHtml(firstLbl)}</text>
      <text x="${w - padX}" y="${h - 10}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.7">${escapeHtml(lastLbl)}</text>
    </svg>`;
}

export function renderHorizontalProgressList(items, { labelKey, valueKey, formatVal = (v) => v, color = '#4f46e5', maxItems = 8 } = {}) {
  const rows = (items || []).slice(0, maxItems);
  if (!rows.length) return renderEmptyChart();
  const maxVal = Math.max(...rows.map((r) => Number(r[valueKey] || 0)), 1);

  return rows
    .map((r) => {
      const val = Number(r[valueKey] || 0);
      const pct = Math.min(100, Math.round((val / maxVal) * 100));
      return `
        <div style="margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;font-size:0.79rem;margin-bottom:3px;gap:8px;">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(String(r[labelKey] || ''))}</span>
            <strong>${escapeHtml(String(formatVal(val)))}</strong>
          </div>
          <div style="height:7px;background:var(--ea-surface-alt);border-radius:999px;overflow:hidden;border:1px solid var(--ea-border);">
            <div style="width:${pct}%;height:100%;background:${color};border-radius:999px;"></div>
          </div>
        </div>`;
    })
    .join('');
}

const DONUT_PALETTE = ['#4f46e5', '#059669', '#d97706', '#dc2626', '#0ea5e9', '#8b5cf6', '#ec4899'];

export function renderDonutChartSvg(items, { labelKey, valueKey, formatVal = (v) => v } = {}) {
  const rows = (items || []).filter((r) => Number(r[valueKey] || 0) > 0);
  if (!rows.length) return renderEmptyChart();
  const total = rows.reduce((acc, r) => acc + Number(r[valueKey] || 0), 0) || 1;
  const radius = 52;
  const circ = 2 * Math.PI * radius;
  let offset = 0;

  const segments = rows.map((r, idx) => {
    const val = Number(r[valueKey] || 0);
    const dash = (val / total) * circ;
    const color = DONUT_PALETTE[idx % DONUT_PALETTE.length];
    const seg = `
      <circle cx="72" cy="72" r="${radius}" fill="transparent"
        stroke="${color}" stroke-width="18"
        stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 72 72)">
        <title>${escapeHtml(String(r[labelKey]))}: ${escapeHtml(String(formatVal(val)))}</title>
      </circle>`;
    offset += dash;
    return seg;
  }).join('');

  const legend = rows
    .map((r, idx) => {
      const color = DONUT_PALETTE[idx % DONUT_PALETTE.length];
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.78rem;">
          <span style="display:flex;align-items:center;gap:6px;"><span style="width:9px;height:9px;border-radius:2px;background:${color};display:inline-block;"></span>${escapeHtml(String(r[labelKey]))}</span>
          <strong>${escapeHtml(String(formatVal(Number(r[valueKey] || 0))))}</strong>
        </div>`;
    })
    .join('');

  return `
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
      <svg width="144" height="144" viewBox="0 0 144 144" style="flex-shrink:0;">
        ${segments}
        <text x="72" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ea-text)">${escapeHtml(String(rows.length))} grp</text>
      </svg>
      <div style="flex:1;min-width:140px;display:flex;flex-direction:column;gap:5px;">
        ${legend}
      </div>
    </div>`;
}
