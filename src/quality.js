// Photo quality gate on RGBA pixels. Pure functions, run on-device; images never leave the phone.
// shortcut: Laplacian variance is the least fair blur metric across skin tones (Nadali et al. 2025);
// thresholds are unvalidated starting values. Upgrade to a Fourier-based metric after the mini-benchmark.

export const LIMITS = { blurMin: 60, lumaMin: 70, lumaMax: 200, clipMax: 0.08 };

export function quality({ data, width, height }) {
  const n = width * height;
  const g = new Float32Array(n);
  let sum = 0, clipped = 0;
  for (let i = 0; i < n; i++) {
    const y = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
    g[i] = y; sum += y;
    if (y < 8 || y > 247) clipped++;
  }
  const luma = sum / n, clip = clipped / n;
  let m = 0, m2 = 0, c = 0;
  for (let y = 1; y < height - 1; y++) for (let x = 1; x < width - 1; x++) {
    const i = y * width + x;
    const l = g[i - 1] + g[i + 1] + g[i - width] + g[i + width] - 4 * g[i];
    m += l; m2 += l * l; c++;
  }
  const blur = c ? m2 / c - (m / c) ** 2 : 0;

  const issues = [];
  if (blur < LIMITS.blurMin) issues.push('Ảnh bị mờ: hãy giữ chắc tay và chạm để lấy nét.');
  if (luma < LIMITS.lumaMin) issues.push('Ảnh quá tối: hãy chụp gần cửa sổ hoặc nơi sáng đều.');
  if (luma > LIMITS.lumaMax) issues.push('Ảnh quá sáng: tránh ánh nắng gắt trực tiếp.');
  if (clip > LIMITS.clipMax) issues.push('Có vùng cháy sáng hoặc tối đen: tránh đèn chiếu thẳng và bóng đổ.');
  return { ok: !issues.length, issues, metrics: { blur, luma, clip } };
}
