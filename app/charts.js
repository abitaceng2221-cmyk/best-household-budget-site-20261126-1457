// Small SVG charts, drawn with code only — no chart library.
// Both functions return an SVG string the views drop into the page.

function barChart(rows, width, height) {
  // rows: [{ label, value, color }]. Horizontal bars, longest bar = full width.
  const max = Math.max.apply(null, rows.map((r) => r.value).concat([1]));
  const barHeight = 22;
  const gap = 10;
  const labelWidth = 110;
  const chartWidth = width - labelWidth - 70;
  let y = 8;
  let parts = '';
  for (const row of rows) {
    const barWidth = Math.max(2, Math.round((row.value / max) * chartWidth));
    parts += '<text x="0" y="' + (y + 15) + '" class="chart-label">' + escapeHtml(row.label) + '</text>';
    parts += '<rect x="' + labelWidth + '" y="' + y + '" width="' + barWidth + '" height="' + barHeight + '" rx="4" fill="' + row.color + '"></rect>';
    parts += '<text x="' + (labelWidth + barWidth + 8) + '" y="' + (y + 15) + '" class="chart-value">' + money(row.value) + '</text>';
    y += barHeight + gap;
  }
  const totalHeight = Math.max(height, y + 4);
  return '<svg viewBox="0 0 ' + width + ' ' + totalHeight + '" width="100%" role="img" aria-label="Spending by category chart">' + parts + '</svg>';
}

function donutChart(segments, size) {
  // segments: [{ label, value, color }]. A ring chart with a hole in the middle.
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = size / 2 - 12;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  let circles = '';
  for (const seg of segments) {
    const fraction = seg.value / total;
    const length = fraction * circumference;
    circles += '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + radius + '" fill="none" stroke="' + seg.color + '" stroke-width="26" stroke-dasharray="' + length.toFixed(1) + ' ' + (circumference - length).toFixed(1) + '" stroke-dashoffset="' + (-offset).toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"></circle>';
    offset += length;
  }
  const center = '<text x="50%" y="47%" text-anchor="middle" class="donut-total">' + money(total) + '</text>'
    + '<text x="50%" y="60%" text-anchor="middle" class="donut-caption">spent in November</text>';
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" role="img" aria-label="Spending split chart">' + circles + center + '</svg>';
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
