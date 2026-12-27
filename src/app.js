import { QUESTIONS, triage, isSafeText } from './engine.js';
import { quality } from './quality.js';
import { dueDay, trend } from './followup.js';

const $ = (id) => document.getElementById(id);
const form = $('form');
const KEY = 'dt.history'; // on-device only; photos are small JPEGs kept in the same browser storage
const history = JSON.parse(localStorage.getItem(KEY) || '[]');
const save = () => localStorage.setItem(KEY, JSON.stringify(history));
const LABEL = { GREEN: 'Xanh', YELLOW: 'Vàng', RED: 'Đỏ' };

function renderHistory() {
  const due = dueDay(history);
  $('hist').hidden = !history.length;
  $('hist').innerHTML = history.length ? `<h2>Lịch sử trên máy bạn</h2>
    ${due ? `<p class="bad"><b>Đã đến lúc theo dõi ngày ${due}:</b> hãy trả lời lại các câu hỏi bên trên và chụp ảnh cùng điều kiện.</p>` : ''}
    <div class="row">${history.map((h, i) => `<div class="${h.level} card"><b>${i ? 'Lần ' + i : 'Ngày 0'}</b><br>${new Date(h.t).toLocaleDateString('vi-VN')}<br>${LABEL[h.level]}${h.photo ? `<br><img src="${h.photo}" alt="Ảnh ${i}">` : ''}</div>`).join('')}</div>
    <button id="wipe" type="button">Xóa toàn bộ dữ liệu trên máy</button>` : '';
  const w = $('wipe');
  if (w) w.onclick = () => { if (confirm('Xóa toàn bộ lịch sử và ảnh?')) { localStorage.removeItem(KEY); location.reload(); } };
}

form.innerHTML = QUESTIONS.map((q) => `
  <fieldset data-id="${q.id}"><legend>${q.text}</legend>
  ${q.options.map(([v, t]) => `<label><input type="${q.type === 'multi' ? 'checkbox' : 'radio'}" name="${q.id}" value="${v}"> ${t}</label>`).join('')}
  </fieldset>`).join('') + '<button type="submit">Xem kết quả</button>';

function answers() {
  const a = {};
  for (const q of QUESTIONS) {
    const checked = [...form.querySelectorAll(`[name=${q.id}]:checked`)].map((e) => e.value);
    a[q.id] = q.type === 'multi' ? checked : checked[0];
  }
  return a;
}

function sync() { // hide follow-up questions that do not apply
  const a = answers();
  for (const q of QUESTIONS) if (q.when) form.querySelector(`[data-id=${q.id}]`).hidden = !q.when(a);
}
form.addEventListener('change', sync); sync(); renderHistory();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const a = answers();
  if (!a.exposure) return alert('Vui lòng trả lời câu về kem đã dùng.');
  const r = triage(a);
  const texts = [...r.reasons, r.next, r.disclaimer];
  if (!texts.every(isSafeText)) return alert('Lỗi nội dung, vui lòng thử lại.'); // guard should never trip with fixed texts
  const label = { GREEN: 'Xanh – theo dõi', YELLOW: 'Vàng – hỏi dược sĩ/bác sĩ', RED: 'Đỏ – nên đi khám da liễu' }[r.level];
  $('out').innerHTML = `<div class="card ${r.level}"><h2>${label}</h2><ul>${r.reasons.map((x) => `<li>${x}</li>`).join('')}</ul>
    <p><b>${r.next}</b></p><p class="note">${r.disclaimer}</p></div>`;
  const prev = history.at(-1);
  history.push({ t: Date.now(), level: r.level });
  save();
  if (prev) $('out').insertAdjacentHTML('beforeend', `<p><b>${trend(prev.level, r.level)}</b></p>`);
  renderHistory();
  explainMore(a);
  $('cam').hidden = false;
  $('out').scrollIntoView({ behavior: 'smooth' });
});

// Camera: capture + on-device quality gate. Pixels never uploaded.
let stream;
$('start').onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 1280 } });
  } catch { return ($('q').textContent = 'Không mở được camera. Bạn vẫn có thể dùng kết quả ở trên.'); }
  $('v').srcObject = stream; $('v').hidden = false; $('c').hidden = true; $('snap').hidden = false;
};
$('snap').onclick = () => {
  const v = $('v'), c = $('c'), s = 256; // downscale for fast on-device analysis
  c.width = s; c.height = Math.round(s * v.videoHeight / v.videoWidth) || s;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(v, 0, 0, c.width, c.height);
  const r = quality(ctx.getImageData(0, 0, c.width, c.height));
  $('q').className = r.ok ? 'ok' : 'bad';
  $('q').innerHTML = r.ok ? 'Ảnh đạt yêu cầu.' : r.issues.join('<br>') + '<br>Hãy chụp lại.';
  if (r.ok) { history.at(-1).photo = c.toDataURL('image/jpeg', 0.7); save(); renderHistory(); v.hidden = true; c.hidden = false; stream.getTracks().forEach((t) => t.stop()); $('snap').hidden = true; }
};

// Optional AI paraphrase. Only option ids are sent (no photo, no free text). If the server/LLM fails, the fixed card stays.
async function explainMore(a) {
  try {
    const r = await (await fetch('/api/explain', { method: 'POST', body: JSON.stringify(a), signal: AbortSignal.timeout(35000) })).json();
    if (!r.explanation || !isSafeText(r.explanation)) return;
    const src = r.sources.map((s) => (s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.source}</a>` : s.source) + (s.verified ? '' : ' (chưa xác minh)')).join('; ');
    $('out').insertAdjacentHTML('beforeend', `<div class="card"><b>Giải thích thêm (AI diễn giải, chỉ mang tính tham khảo)</b><p>${r.explanation.replace(/[<>&]/g, '')}</p><p class="note">Nguồn: ${src}</p></div>`);
  } catch { /* offline or no LLM: ignore */ }
}
