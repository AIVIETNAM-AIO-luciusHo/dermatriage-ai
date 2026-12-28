// Static files + POST /api/explain. No dependencies. Bind to localhost only.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { explain, loadChunks, ollama } from './src/rag.js';

const root = new URL('.', import.meta.url).pathname, chunks = loadChunks(), llm = ollama();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json' };

createServer(async (req, res) => {
  const send = (code, body, type = 'application/json') => { res.writeHead(code, { 'content-type': type }); res.end(body); };
  if (req.method === 'POST' && req.url === '/api/explain') {
    let body = ''; for await (const c of req) { body += c; if (body.length > 5000) return send(413, '{}'); }
    try { return send(200, JSON.stringify(await explain(JSON.parse(body), { chunks, llm }))); } catch { return send(400, '{}'); }
  }
  if (req.url === '/favicon.ico') return send(204, '');
  const p = req.url.split('?')[0] === '/' ? 'index.html' : normalize(req.url.split('?')[0]).replace(/^(\.\.[/\\])+/, '');
  if (!/^(index\.html|bench\.html|src\/[\w.]+\.js)$/.test(p.replace(/^\//, ''))) return send(404, 'not found', 'text/plain');
  try { send(200, await readFile(join(root, p)), TYPES[extname(p)]); } catch { send(404, 'not found', 'text/plain'); }
}).listen(process.env.PORT || 8000, '127.0.0.1', () => console.log('http://localhost:' + (process.env.PORT || 8000)));
