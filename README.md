# DermaTriage AI

Reference-only skin triage (Green/Yellow/Red) for people suspecting corticoid-containing creams. Not a diagnosis.

- `src/engine.js` – deterministic rule engine + forbidden-phrase output guard
- `src/quality.js` – on-device photo quality gate (blur, brightness, clipping)
- `src/app.js`, `index.html` – no-build web UI (camera needs localhost or HTTPS)

```
npm test        # rule + quality tests
npm start       # http://localhost:8000
```

Status: quality thresholds and rules are starting values, to be reviewed with a dermatologist and the mini-benchmark. Follow-up (Day 3/7/14) is stored on-device only (`src/followup.js`). Not yet: RAG, LLM paraphrase.
