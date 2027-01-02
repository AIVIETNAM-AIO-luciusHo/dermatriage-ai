import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { analyze, match, loadData } from '../src/combo.js';

const data = loadData();
const P = (name, inci) => ({ name, inci });
const labels = (r) => r.items.map((i) => i.label);

test('data files: every row has the header column count, no duplicate keys', () => {
  for (const f of readdirSync(new URL('../data/', import.meta.url)).filter((n) => n.endsWith('.csv'))) {
    const [head, ...rows] = readFileSync(new URL('../data/' + f, import.meta.url), 'utf8').trim().split('\n');
    rows.forEach((r, i) => assert.equal(r.split(',').length, head.split(',').length, `${f} row ${i + 2}`));
  }
  assert.equal(new Set(data.ingredients.map((r) => r.inci)).size, data.ingredients.length);
});
test('data files: every rule references a known group and has an evidence level', () => {
  const groups = new Set(data.ingredients.map((r) => r.group));
  for (const r of data.pairs) { assert.ok(groups.has(r.a) && groups.has(r.b), r.a + r.b); assert.ok(r.evidence); }
  for (const r of data.singles) assert.ok(groups.has(r.group) && r.evidence);
  assert.ok(data.ingredients.every((r) => r.source && r.evidence));
});
test('match: exact, alias with diacritics, parenthesis form, one typo, never a wild guess', () => {
  assert.equal(match('Retinol', data).group, 'retinoid');
  assert.equal(match('Vitamin C', data).group, 'vitc');
  assert.equal(match('Aqua (Water)', data).group, 'base');
  assert.equal(match('glycolic acd', data).group, 'aha');
  assert.equal(match('xyzabcdefg', data), null);
});
test('retinoid + AHA in two products: KHONG_NEN', () => {
  assert.ok(labels(analyze([P('A', 'Aqua, Retinol'), P('B', 'Aqua, Glycolic Acid')], data)).includes('KHONG_NEN'));
});
test('two retinoid products: TRUNG', () => {
  assert.ok(labels(analyze([P('A', 'Retinol'), P('B', 'Adapalene')], data)).includes('TRUNG'));
});
test('no sunscreen and no moisturizer: two NEN suggestions; with them: none', () => {
  assert.equal(labels(analyze([P('A', 'Salicylic Acid')], data)).filter((l) => l === 'NEN').length, 2);
  assert.equal(labels(analyze([P('A', 'Zinc Oxide, Glycerin, Ceramide NP')], data)).filter((l) => l === 'NEN').length, 0);
});
test('fragrance allergen flags KHONG_NEN; unknown ingredients are listed, not guessed', () => {
  const r = analyze([P('A', 'Aqua, Linalool, Mystery Extract Gold')], data);
  assert.ok(labels(r).includes('KHONG_NEN'));
  assert.deepEqual(r.unknown[0].ingredients, ['Mystery Extract Gold']);
});
test('low coverage warns; empty input does not crash', () => {
  assert.ok(analyze([P('A', 'foo, bar, baz, retinol')], data).warning);
  assert.deepEqual(analyze([], data).items, []);
});

import { openaiCompat, makeLlm } from '../src/rag.js';
test('openaiCompat: posts a chat request and returns the message text', async () => {
  const real = globalThis.fetch; let seen;
  globalThis.fetch = async (u, o) => { seen = [u, JSON.parse(o.body), o.headers.authorization]; return { json: async () => ({ choices: [{ message: { content: 'xin chào' } }] }) }; };
  try {
    assert.equal(await openaiCompat({ url: 'http://x/v1/', model: 'm', key: 'k' })('hi'), 'xin chào');
    assert.deepEqual([seen[0], seen[1].model, seen[2]], ['http://x/v1/chat/completions', 'm', 'Bearer k']);
    assert.equal(typeof makeLlm({}), 'function');
  } finally { globalThis.fetch = real; }
});

import { cases } from '../scripts/eval-explain.mjs';
import { recallAt3 } from '../scripts/eval-retrieval.mjs';
import { triage } from '../src/engine.js';
test('eval cases cover all three levels', () => {
  const lv = new Set(cases().map((a) => triage(a).level));
  assert.deepEqual([...lv].sort(), ['GREEN', 'RED', 'YELLOW']);
});
test('recallAt3 counts a miss', () => {
  const chunks = [{ id: 'a', text: 'kem chong nang' }, { id: 'b', text: 'sua rua mat' }];
  const r = recallAt3(chunks, [{ question: 'kem chong nang', expected: 'a' }, { question: 'kem chong nang', expected: 'b' }]);
  assert.deepEqual([r.n, r.hit], [2, 1]);
});

import { explain } from '../src/rag.js';
test('GREEN never calls the LLM; assertive wording ("da đã bị tổn thương") is rejected by the guard', async () => {
  let calls = 0;
  const r = await explain({ exposure: 'no', redflags: [], symptoms: [] }, { chunks: [{ id: 'x', text: 'corticoid da' }], llm: async () => { calls++; return 'x'; } });
  assert.equal([r.level, calls, r.explanation].join(), 'GREEN,0,');
  const { isSafeText } = await import('../src/engine.js');
  assert.equal(isSafeText('Da của bạn đã bị tổn thương do kem, bạn nên đi khám.'), false);
});

test('a corticosteroid in the ingredient list is flagged KHONG_NEN and named', () => {
  const r = analyze([P('Kem trộn', 'Aqua, Clobetasol Propionate, Glycerin')], data);
  assert.ok(r.items.some((i) => i.label === 'KHONG_NEN' && /corticoid/.test(i.reason)));
});
test('ingredient table has at least 100 rows', () => assert.ok(data.ingredients.length >= 100));
