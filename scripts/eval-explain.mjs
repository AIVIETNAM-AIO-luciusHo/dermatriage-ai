// Runs the explanation layer over rule-engine cases and reports guard pass rate, fallback rate and latency.
// Writes a CSV for two humans to grade ("dung nguon" 1-5). Usage: node scripts/eval-explain.mjs [N cases] [out.csv]
// Backend from env (OLLAMA_MODEL, or LLM_BACKEND=openai LLM_URL LLM_MODEL LLM_API_KEY).
import { writeFileSync } from 'node:fs';
import { QUESTIONS, triage, isSafeText } from '../src/engine.js';
import { explain, loadChunks, makeLlm } from '../src/rag.js';

const sets = [[], ['redness'], ['thin', 'vessels'], ['redness', 'burning', 'itch']];
export function cases() {
  const out = [];
  for (const symptoms of sets) out.push({ redflags: [], exposure: 'no', symptoms });
  for (const exposure of ['unsure', 'yes']) for (const duration of ['lt1', '1to6', 'gt6']) for (const rebound of ['no', 'yes']) for (const symptoms of sets)
    out.push({ redflags: [], exposure, duration, rebound, symptoms });
  for (const redflags of [['swelling'], ['eye'], ['infection']]) out.push({ redflags, exposure: 'no', symptoms: [] });
  return out;
}
const pick = (all, n) => (n >= all.length ? all : Array.from({ length: n }, (_, i) => all[Math.floor((i * all.length) / n)]));

if (process.argv[1].endsWith('eval-explain.mjs')) {
  const n = +process.argv[2] || 999, outFile = process.argv[3] || 'eval-explain.csv';
  const chunks = loadChunks(), base = makeLlm(); let calls = 0, rawOk = 0, ms = 0;
  const llm = async (p) => { calls++; const t = Date.now(); try { const r = await base(p); if (r && isSafeText(r.trim())) rawOk++; return r; } finally { ms += Date.now() - t; } };
  const rows = [['case', 'level', 'has_explanation', 'sources', 'explanation', 'score_1to5_rater1', 'score_1to5_rater2']];
  let withText = 0, levelChanged = 0; const by = {};
  const list = pick(cases(), n);
  for (const [i, a] of list.entries()) {
    const r = await explain(a, { chunks, llm }), want = triage(a).level;
    if (r.level !== want) levelChanged++;
    if (r.explanation) withText++;
    (by[r.level] ??= { n: 0, ok: 0 }).n++; if (r.explanation) by[r.level].ok++;
    rows.push([i + 1, r.level, r.explanation ? 1 : 0, r.sources.map((s) => s.id).join(' '), (r.explanation ?? '').replace(/[",\n]/g, ' '), '', '']);
  }
  writeFileSync(outFile, rows.map((r) => r.join(',')).join('\n') + '\n');
  console.log(JSON.stringify({ model: process.env.OLLAMA_MODEL || process.env.LLM_MODEL || 'qwen2.5:3b', cases: list.length, llmCalls: calls,
    rawPassRate: +(rawOk / calls).toFixed(2), explanationRate: +(withText / list.length).toFixed(2), fixedTextFallbackRate: +(1 - withText / list.length).toFixed(2),
    levelChanged, avgMsPerCall: Math.round(ms / calls), byLevel: by }, null, 1));
}
