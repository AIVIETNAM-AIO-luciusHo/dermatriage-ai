// Recall@3 of BM25 retrieval on data/eval/retrieval_questions.csv. Questions are a starting set written by the AI
// engineer: the team should add its own and have the expected chunk labelled by someone who did not write the chunk.
import { readFileSync } from 'node:fs';
import { loadChunks, search } from '../src/rag.js';
import { parseCsv } from '../src/csv.js';

export function recallAt3(chunks, rows) {
  const miss = rows.filter((r) => !search(chunks, r.question, 3).some((c) => c.id === r.expected));
  return { n: rows.length, hit: rows.length - miss.length, miss: miss.map((m) => m.question) };
}
if (process.argv[1].endsWith('eval-retrieval.mjs')) {
  const chunks = loadChunks(), r = recallAt3(chunks, parseCsv(readFileSync(new URL('../data/eval/retrieval_questions.csv', import.meta.url), 'utf8')));
  console.log(`chunks=${chunks.length} questions=${r.n} recall@3=${(r.hit / r.n).toFixed(2)}`);
  if (r.miss.length) console.log('missed:\n- ' + r.miss.join('\n- '));
  if (chunks.length < 30) console.log(`NOTE: with ${chunks.length} chunks recall@3 is nearly trivial (3 of ${chunks.length} returned); re-run when the corpus has 30+.`);
}
