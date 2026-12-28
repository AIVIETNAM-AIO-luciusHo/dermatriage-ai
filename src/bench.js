import { quality } from './quality.js';
import { toCsv } from './csv.js';

const $ = (id) => document.getElementById(id);
const rows = [];
let stream;
$('start').onclick = async () => {
  stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 1280 } });
  $('v').srcObject = stream;
};
$('snap').onclick = () => {
  const v = $('v'), c = $('c'), s = 256;
  c.width = s; c.height = Math.round(s * v.videoHeight / v.videoWidth) || s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(v, 0, 0, c.width, c.height);
  const q = quality(ctx.getImageData(0, 0, c.width, c.height));
  ctx.clearRect(0, 0, c.width, c.height); // nothing is kept: only the numbers below
  rows.push({ device: $('device').value.replace(/[",\n]/g, ' ').trim() || 'unknown', fst: $('fst').value, lighting: $('light').value,
    blur: q.metrics.blur.toFixed(1), luma: q.metrics.luma.toFixed(1), clip: q.metrics.clip.toFixed(3), ok: q.ok ? 1 : 0 });
  $('n').textContent = `${rows.length} lượt đo. Lượt cuối: ${q.ok ? 'đạt' : q.issues.join(' ')}`;
};
$('dl').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv' }));
  a.download = `bench-${Date.now()}.csv`; a.click();
};
