// Usage: node scripts/analyze-bench.mjs bench-*.csv
// Reports per skin-tone group how often the current quality gate rejects, to spot unfair thresholds.
import { readFileSync } from 'node:fs';
import { parseCsv } from '../src/csv.js';

export function analyze(rows) {
  const g = {};
  for (const r of rows) {
    const k = r.fst; g[k] ??= { n: 0, rejected: 0, blur: 0 };
    g[k].n++; g[k].rejected += r.ok === '1' ? 0 : 1; g[k].blur += Number(r.blur);
  }
  const out = Object.entries(g).map(([fst, v]) => ({ fst, n: v.n, rejectRate: v.rejected / v.n, meanBlur: v.blur / v.n }));
  const rates = out.map((o) => o.rejectRate);
  return { groups: out, gap: Math.max(...rates) - Math.min(...rates) };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const rows = process.argv.slice(2).flatMap((f) => parseCsv(readFileSync(f, 'utf8')));
  const { groups, gap } = analyze(rows);
  console.table(groups);
  console.log(`Reject-rate gap between groups: ${(gap * 100).toFixed(0)} points. ${gap > 0.15 ? 'Large gap: thresholds may be unfair, review blurMin/lumaMin.' : 'Small gap (with so few samples, treat as a hint only).'}`);
}
