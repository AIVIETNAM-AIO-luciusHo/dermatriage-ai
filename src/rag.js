// Retrieval + guarded LLM paraphrase. The LLM never decides the level: the rule engine re-runs on the server
// from option ids only (no free text from the client), and any failure falls back to the fixed card text.
import { readFileSync, readdirSync } from 'node:fs';
import { triage, isSafeText, QUESTIONS } from './engine.js';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').split(/[^a-z0-9]+/).filter((w) => w.length > 1);

export function loadChunks(dir = new URL('../knowledge/', import.meta.url)) {
  const chunks = JSON.parse(readFileSync(new URL('chunks.json', dir), 'utf8'));
  for (const f of readdirSync(new URL('sources/', dir)).filter((n) => n.endsWith('.txt') && n !== 'README.txt'))
    readFileSync(new URL('sources/' + f, dir), 'utf8').split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean)
      .forEach((text, i) => chunks.push({ id: `${f}#${i}`, verified: true, source: f, url: '', text }));
  return chunks;
}

// shortcut: BM25 over diacritic-stripped words, fine for a small corpus; switch to bge-m3 embeddings when the corpus grows.
export function search(chunks, query, k = 3) {
  const docs = chunks.map((c) => norm(c.text)), q = norm(query);
  const avg = docs.reduce((s, d) => s + d.length, 0) / (docs.length || 1);
  const df = (w) => docs.filter((d) => d.includes(w)).length;
  return chunks.map((c, i) => {
    let s = 0;
    for (const w of new Set(q)) {
      const tf = docs[i].filter((x) => x === w).length;
      if (tf) s += Math.log(1 + (docs.length - df(w) + 0.5) / (df(w) + 0.5)) * (tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * docs[i].length / avg));
    }
    return [s, c];
  }).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, k).map(([, c]) => c);
}

// Trust boundary: keep only known option ids.
export function cleanAnswers(raw = {}) {
  const a = {};
  for (const q of QUESTIONS) {
    const ok = new Set(q.options.map((o) => o[0]));
    a[q.id] = q.type === 'multi' ? (Array.isArray(raw[q.id]) ? raw[q.id].filter((v) => ok.has(v)) : []) : (ok.has(raw[q.id]) ? raw[q.id] : undefined);
  }
  return a;
}

const LABELS = Object.fromEntries(QUESTIONS.flatMap((q) => q.options));

export async function explain(raw, { chunks, llm }) {
  const a = cleanAnswers(raw);
  const r = triage(a);
  const terms = [...(a.symptoms ?? []), a.exposure, a.rebound, a.duration].filter(Boolean).map((k) => LABELS[k]).join(' ');
  const hits = search(chunks, `${terms} ${r.reasons.join(' ')} ngung dot ngot kham`);
  const out = { level: r.level, reasons: r.reasons, next: r.next, disclaimer: r.disclaimer, sources: hits.map(({ id, source, url, verified }) => ({ id, source, url, verified })), explanation: null };
  if (!hits.length || r.level === 'GREEN') return out; // GREEN: nothing to explain; the first eval run had the model telling GREEN users to see a doctor
  const prompt = `Bạn là trợ lý giải thích kết quả sàng lọc da. Chỉ viết bằng tiếng Việt có dấu. Nói trực tiếp với người dùng (xưng 'bạn'), tối đa 4 câu, giải thích vì sao nên hỏi bác sĩ hoặc dược sĩ, dựa chỉ vào tài liệu bên dưới. Không chẩn đoán, không kê đơn.\nTình trạng người dùng: ${r.reasons.join(' ')}\nTài liệu:\n${hits.map((h) => '- ' + h.text).join('\n')}`;
  for (let i = 0; i < 2 && !out.explanation; i++) { // one retry: the small model sometimes drifts language
    try {
      const t = (await llm(prompt))?.trim();
      if (t && t.length <= 700 && isSafeText(t)) out.explanation = t; // else retry, then fall back to fixed text
    } catch { break; /* LLM down or slow: fixed card text still works */ }
  }
  return out;
}

export const ollama = (model = process.env.OLLAMA_MODEL || 'qwen2.5:3b', url = process.env.OLLAMA_URL || 'http://localhost:11434') =>
  async (prompt) => {
    const res = await fetch(`${url}/api/generate`, { method: 'POST', body: JSON.stringify({ model, prompt, stream: false, options: { temperature: 0.2 } }), signal: AbortSignal.timeout(30000) });
    return (await res.json()).response;
  };

// Any OpenAI-compatible chat endpoint (e.g. NVIDIA NIM at https://integrate.api.nvidia.com/v1). Only option ids + public
// guideline text go into the prompt, so this is safe to point at a hosted model. Untested against a real endpoint without a key.
export const openaiCompat = ({ url, model, key }) => async (prompt) => {
  const res = await fetch(url.replace(/\/$/, '') + '/chat/completions', { method: 'POST', signal: AbortSignal.timeout(30000),
    headers: { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer ' + key } : {}) },
    body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }], temperature: 0.2, max_tokens: 400 }) });
  return (await res.json()).choices?.[0]?.message?.content;
};

// LLM_BACKEND=openai LLM_URL=... LLM_MODEL=... LLM_API_KEY=... ; default is local Ollama.
export const makeLlm = (env = process.env) => env.LLM_BACKEND === 'openai'
  ? openaiCompat({ url: env.LLM_URL, model: env.LLM_MODEL, key: env.LLM_API_KEY }) : ollama();
