/**
 * Pure SVG interactive data visualization charts for the Admin Platform section.
 * Zero CDN dependencies and clearly labeled as Illustrative Demonstration Views (no fake live claims).
 */

export function renderBarChart({ title, subtitle, labels, values, unit = "", color = "#2563EB", highlightIndex = -1 }) {
  const maxVal = Math.max(...values, 1) * 1.18;
  const w = 440;
  const h = 190;
  const padL = 38;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const barSlot = innerW / labels.length;
  const barW = Math.min(38, barSlot * 0.56);

  const gridLines = [0, 0.33, 0.66, 1].map((f) => {
    const y = padT + innerH - f * innerH;
    const val = Math.round(f * maxVal);
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748B" font-size="10" font-family="Inter, sans-serif">${val}</text>
    `;
  }).join("");

  const bars = values.map((v, i) => {
    const barH = Math.max(4, (v / maxVal) * innerH);
    const x = padL + i * barSlot + (barSlot - barW) / 2;
    const y = padT + innerH - barH;
    const fill = i === highlightIndex ? "#22D3EE" : color;
    return `
      <g class="chart-bar-group">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="6" fill="${fill}" opacity="0.92">
          <title>${labels[i]}: ${v}${unit}</title>
        </rect>
        <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="600" font-family="Inter, sans-serif">${v}${unit}</text>
        <text x="${(x + barW / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" fill="#475569" font-size="10.5" font-family="Inter, sans-serif">${labels[i]}</text>
      </g>
    `;
  }).join("");

  return `
    <div class="chart-card">
      <div class="chart-card-head">
        <div>
          <h4>${title}</h4>
          <p>${subtitle}</p>
        </div>
        <span class="mini-demo-badge">Illustrative</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="svg-chart" role="img" aria-label="${title}">
        ${gridLines}
        ${bars}
      </svg>
    </div>
  `;
}

export function renderLineChart({ title, subtitle, labels, values, unit = "", color = "#0E7490" }) {
  const maxVal = Math.max(...values, 1) * 1.2;
  const minVal = Math.min(...values, 0) * 0.8;
  const span = Math.max(maxVal - minVal, 1);
  const w = 440;
  const h = 190;
  const padL = 38;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const pts = values.map((v, i) => {
    const x = padL + (i / Math.max(labels.length - 1, 1)) * innerW;
    const y = padT + innerH - ((v - minVal) / span) * innerH;
    return { x, y, v, label: labels[i] };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;
  const gradId = `lineGrad_${title.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12)}`;

  const gridLines = [0, 0.5, 1].map((f) => {
    const y = padT + innerH - f * innerH;
    const val = (minVal + f * span).toFixed(0);
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748B" font-size="10" font-family="Inter, sans-serif">${val}</text>
    `;
  }).join("");

  const dots = pts.map((p) => `
    <g>
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="${color}" stroke-width="2.5">
        <title>${p.label}: ${p.v}${unit}</title>
      </circle>
      <text x="${p.x.toFixed(1)}" y="${h - 12}" text-anchor="middle" fill="#475569" font-size="10.5" font-family="Inter, sans-serif">${p.label}</text>
    </g>
  `).join("");

  return `
    <div class="chart-card">
      <div class="chart-card-head">
        <div>
          <h4>${title}</h4>
          <p>${subtitle}</p>
        </div>
        <span class="mini-demo-badge">Illustrative</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" class="svg-chart" role="img" aria-label="${title}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaD}" fill="url(#${gradId})"/>
        <path d="${lineD}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
      </svg>
    </div>
  `;
}

export function renderHorizontalMetricBars({ title, subtitle, items }) {
  const rows = items.map((item) => `
    <div class="hmetric-row">
      <div class="hmetric-meta">
        <span>${item.label}</span>
        <strong>${item.valueLabel}</strong>
      </div>
      <div class="hmetric-track">
        <div class="hmetric-fill" style="width:${item.pct}%; background:${item.color};"></div>
      </div>
    </div>
  `).join("");

  return `
    <div class="chart-card">
      <div class="chart-card-head">
        <div>
          <h4>${title}</h4>
          <p>${subtitle}</p>
        </div>
        <span class="mini-demo-badge">Illustrative</span>
      </div>
      <div class="hmetric-list">
        ${rows}
      </div>
    </div>
  `;
}
