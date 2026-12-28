# DermaTriage AI

Reference-only skin triage (Green/Yellow/Red) for people suspecting corticoid-containing creams. Not a diagnosis.

- `src/engine.js` – deterministic rule engine + forbidden-phrase output guard
- `src/quality.js` – on-device photo quality gate (blur, brightness, clipping)
- `src/app.js`, `index.html` – no-build web UI (camera needs localhost or HTTPS)

```
npm test        # rule + quality tests
npm start       # http://localhost:8000 (static UI + POST /api/explain)
```

Status: quality thresholds and rules are starting values, to be reviewed with a dermatologist and the mini-benchmark. Follow-up (Day 3/7/14) is stored on-device only (`src/followup.js`). Not yet: RAG, LLM paraphrase.

## RAG + LLM explanation (optional layer)

`src/rag.js`: BM25 retrieval over `knowledge/`, then a local Ollama model (default `qwen2.5:3b`, set `OLLAMA_MODEL`/`OLLAMA_URL`) paraphrases the result.
The rule engine re-runs on the server from option ids only; the LLM cannot change the level. Unsafe, slow or missing LLM output falls back to the fixed card.

**Knowledge status:** `knowledge/chunks.json` holds 5 paraphrased notes from secondary sources, all `verified: false`. They are NOT QĐ 4416 text:
the decision number and content could not be confirmed (no official source found). Paste verified text into `knowledge/sources/*.txt` (blank-line separated paragraphs) and it is loaded as verified.

## Guards on LLM text
`isSafeText` rejects forbidden phrases (diagnosis, dose, "hệ thống", level names), CJK, and non-Vietnamese syllable shapes (the 3B local model drifts into Indonesian/Chinese). Rejected output is retried once, then the fixed card is used.
Browser smoke test: `test/e2e.mjs` (optional, needs Playwright + Chrome).

## Mini-benchmark (photo quality fairness)
Open `/bench.html` on each phone, pick the volunteer's self-reported tone (Fitzpatrick groups), press "Đo" a few times per lighting, then "Tải CSV". Only numbers are recorded, never images.
Then: `node scripts/analyze-bench.mjs bench-*.csv` shows the reject rate per tone group. A big gap means the blur/brightness thresholds in `src/quality.js` need review. CSV files are git-ignored.

## Combo checker + evaluation
`src/combo.js` reads `data/ingredients.csv`, `pair_rules.csv`, `single_rules.csv` (every row has a source and evidence level; `reviewed=no` until a pharmacist/dermatologist signs off). Page: `/combo.html`, API: `POST /api/combo`. No LLM involved; unknown ingredients are reported, never guessed.
`LLM_BACKEND=openai LLM_URL=... LLM_MODEL=... LLM_API_KEY=...` swaps Ollama for any OpenAI-compatible endpoint (e.g. NVIDIA NIM; only stub-tested).
`node scripts/eval-explain.mjs 40 out.csv` and `node scripts/eval-retrieval.mjs` measure the explanation layer and retrieval; results and caveats in `docs/EVAL_RESULTS.md`.
