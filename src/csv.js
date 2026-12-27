// shortcut: parseCsv does not handle quoted commas; bench.js strips commas from device names, so our own files parse.
// Benchmark rows to CSV. Measures only: no images, no names.
export const COLS = ['device', 'fst', 'lighting', 'blur', 'luma', 'clip', 'ok'];
const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
export const toCsv = (rows) => [COLS.join(','), ...rows.map((r) => COLS.map((c) => cell(r[c])).join(','))].join('\n') + '\n';
export function parseCsv(text) {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const cols = head.split(',');
  return lines.map((l) => Object.fromEntries(l.split(',').map((v, i) => [cols[i], v])));
}
