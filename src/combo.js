// Combo checker: INCI list(s) -> function groups -> rule table -> labels NEN / KHONG_NEN / TRUNG.
// Rule-based only, no LLM. Rules live in data/*.csv with an evidence level; they are expert-opinion seeds until reviewed.
import { readFileSync } from 'node:fs';
import { parseCsv } from './csv.js';

const rd = (f) => parseCsv(readFileSync(new URL('../data/' + f, import.meta.url), 'utf8'));
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

export function loadData() {
  const index = new Map(), ingredients = rd('ingredients.csv');
  for (const r of ingredients) for (const n of [r.inci, ...(r.alias ? r.alias.split(';') : [])]) index.set(norm(n), r);
  return { index, ingredients, pairs: rd('pair_rules.csv'), singles: rd('single_rules.csv') };
}

const lev = (a, b) => { // edit distance, small strings only
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};

// Exact match first (also inside "x (y)"), then a unique edit-distance-1 match for names >= 8 chars (typos). Never guesses further.
export function match(token, { index }) {
  const m = token.match(/^(.*?)\((.*)\)$/);
  const forms = [token, ...(m ? [m[1], m[2]] : [])].map(norm).filter(Boolean);
  for (const f of forms) if (index.has(f)) return index.get(f);
  for (const f of forms) if (f.length >= 8) {
    const near = new Set([...index].filter(([k]) => Math.abs(k.length - f.length) <= 1 && lev(k, f) <= 1).map(([, v]) => v));
    if (near.size === 1) return [...near][0];
  }
  return null;
}

export function analyze(products, data = loadData()) {
  const per = products.map((p) => {
    const tokens = String(p.inci ?? '').split(/[,;\n]+/).map((t) => t.trim()).filter(Boolean).slice(0, 80);
    const hits = tokens.map((t) => [t, match(t, data)]);
    return { name: String(p.name || 'Sản phẩm').slice(0, 60), groups: new Set(hits.filter(([, r]) => r).map(([, r]) => r.group)),
      unknown: hits.filter(([, r]) => !r).map(([t]) => t.slice(0, 60)), known: hits.filter(([, r]) => r).length, total: tokens.length };
  });
  const items = [], seen = new Set();
  const add = (label, reason, evidence, names) => { const k = label + reason + names.join('|'); if (!seen.has(k)) { seen.add(k); items.push({ label, reason, evidence, products: names }); } };

  for (const p of per) for (const s of data.singles) if (p.groups.has(s.group)) add(s.label, s.reason, s.evidence, [p.name]);
  for (let i = 0; i < per.length; i++) for (let j = i + 1; j < per.length; j++)
    for (const r of data.pairs) {
      const hit = (x, y) => per[i].groups.has(x) && per[j].groups.has(y);
      if (hit(r.a, r.b) || hit(r.b, r.a)) add(r.label, r.reason, r.evidence, [per[i].name, per[j].name]);
    }
  const all = new Set(per.flatMap((p) => [...p.groups]));
  if (per.some((p) => p.known) && !all.has('sunscreen')) add('NEN', 'Chưa thấy kem chống nắng trong các sản phẩm bạn nhập; nên cân nhắc thêm kem chống nắng dịu nhẹ, không hương liệu', 'aad-rosacea-guidance', []);
  if (per.some((p) => p.known) && !['humectant', 'emollient', 'ceramide'].some((g) => all.has(g))) add('NEN', 'Chưa thấy kem dưỡng ẩm/phục hồi hàng rào da; nên cân nhắc thêm', 'expert-opinion', []);

  const known = per.reduce((s, p) => s + p.known, 0), total = per.reduce((s, p) => s + p.total, 0);
  return { items, unknown: per.map((p) => ({ product: p.name, ingredients: p.unknown })).filter((u) => u.ingredients.length),
    coverage: total ? known / total : 0,
    warning: total && known / total < 0.5 ? 'Bảng thành phần hiện nhận diện được dưới một nửa danh sách bạn nhập, nên kết quả chưa đầy đủ.' : null,
    note: 'Chỉ phân tích sự có mặt của thành phần, không biết nồng độ. Quy tắc là bản khởi đầu, chưa được bác sĩ/dược sĩ duyệt.' };
}
