// Rule engine: deterministic, no LLM. Decides Green/Yellow/Red from the 5 questions.
// Reference-only triage, NOT a diagnosis. Thresholds are starting values for the team to review with a dermatologist.

export const QUESTIONS = [
  { id: 'redflags', type: 'multi', text: 'Bạn có dấu hiệu nào dưới đây không?', options: [
    ['swelling', 'Sưng môi/mặt/mí mắt hoặc khó thở'],
    ['eye', 'Đau mắt, nhìn mờ hoặc da đỏ sát mắt kèm đau'],
    ['infection', 'Mủ lan rộng, loét, sốt hoặc đau nhiều'],
  ] },
  { id: 'exposure', type: 'single', text: 'Bạn có đang/đã dùng kem trộn, kem không rõ nguồn gốc hoặc kem "cam kết trắng nhanh/trị mụn nhanh"?', options: [
    ['no', 'Không'], ['unsure', 'Không chắc'], ['yes', 'Có'],
  ] },
  { id: 'duration', type: 'single', text: 'Bạn dùng sản phẩm đó trong bao lâu?', options: [
    ['lt1', 'Dưới 1 tháng'], ['1to6', '1–6 tháng'], ['gt6', 'Trên 6 tháng'],
  ], when: (a) => a.exposure === 'yes' || a.exposure === 'unsure' },
  { id: 'rebound', type: 'single', text: 'Khi giảm hoặc ngưng dùng, da có đỏ rát, nổi mụn hoặc bùng lại không?', options: [
    ['no', 'Không'], ['yes', 'Có'],
  ], when: (a) => a.exposure === 'yes' || a.exposure === 'unsure' },
  { id: 'symptoms', type: 'multi', text: 'Da bạn hiện có những biểu hiện nào?', options: [
    ['redness', 'Đỏ mặt'], ['burning', 'Rát bỏng'], ['itch', 'Ngứa'],
    ['acne', 'Mụn mủ/mụn viêm'], ['thin', 'Da mỏng, bóng, dễ tổn thương'], ['vessels', 'Giãn mạch, mạch máu nổi'], ['darkening', 'Da sạm hoặc xám hơn bình thường'],
  ] },
];

const NEXT = {
  RED: 'Bạn nên đến bác sĩ da liễu sớm. Đừng tự ngưng hay thay kem đột ngột trước khi được thăm khám.',
  YELLOW: 'Bạn nên hỏi dược sĩ hoặc bác sĩ trước khi tiếp tục dùng sản phẩm. Tránh tự ngưng đột ngột nếu đã dùng lâu.',
  GREEN: 'Chưa thấy dấu hiệu cần lo ngay. Hãy theo dõi da và đến cơ sở y tế nếu có thay đổi.',
};

const has = (arr, k) => Array.isArray(arr) && arr.includes(k);

export function triage(a) {
  const reasons = [];
  const symptoms = a.symptoms ?? [];
  const exposed = a.exposure === 'yes' || a.exposure === 'unsure';

  // 1. Red-flag hard stop: never waits for anything else.
  if ((a.redflags ?? []).length) {
    reasons.push('Bạn có dấu hiệu cần được khám trực tiếp.');
    return result('RED', reasons);
  }
  if (exposed && a.rebound === 'yes') reasons.push('Da bùng lại khi giảm hoặc ngưng sản phẩm.');
  if (exposed && a.duration === 'gt6' && (has(symptoms, 'thin') || has(symptoms, 'vessels')))
    reasons.push('Dùng lâu hơn 6 tháng và da mỏng hoặc giãn mạch.');
  if (reasons.length) return result('RED', reasons);

  if (exposed && symptoms.length) reasons.push('Có tiếp xúc sản phẩm không rõ thành phần và da có biểu hiện bất thường.');
  else if (exposed && a.duration && a.duration !== 'lt1') reasons.push('Đã dùng sản phẩm không rõ thành phần từ 1 tháng trở lên.');
  else if (!exposed && (has(symptoms, 'thin') || has(symptoms, 'vessels') || symptoms.length >= 3))
    reasons.push('Da có nhiều biểu hiện bất thường dù không dùng kem trộn.');
  if (reasons.length) return result('YELLOW', reasons);

  return result('GREEN', symptoms.length ? ['Biểu hiện nhẹ và không có yếu tố nguy cơ.'] : ['Không có biểu hiện hay yếu tố nguy cơ.']);
}

function result(level, reasons) {
  return { level, reasons, next: NEXT[level], disclaimer: 'Kết quả chỉ mang tính tham khảo, không phải chẩn đoán y khoa.' };
}

// Output guard: deterministic forbidden-phrase check run on any text shown to the user.
export const FORBIDDEN = /(bạn bị|đã bị|bị tổn thương|chẩn đoán là|chắc chắn là|kê đơn|liều|hãy dùng thuốc|hệ thống|mức (đỏ|vàng|xanh|red|yellow|green))/i;
// Also rejects CJK: small local models sometimes drift into Chinese mid-sentence.
export const isSafeText = (t) => !FORBIDDEN.test(t) && isVietnamese(t) && !/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(t);

// Syllable-shape check on diacritic-stripped words: catches Indonesian/English/Chinese drift from small local models.
// shortcut: shape only, not a dictionary (rare false pass like "set"); extend ALLOW for technical words.
const ALLOW = new Set(['corticoid', 'steroid', 'tsdf', 'ldb', 'ai', 'qd', 'byt', 'zalo', 'mhra', 'demodex', 'online']);
const SYL = /^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnpqrstvx])?[aeiouy]{1,3}(ch|ng|nh|[cmnpt])?$/;
export function isVietnamese(t) {
  const words = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').match(/[a-z0-9]+/g) ?? [];
  return words.every((w) => /\d/.test(w) || ALLOW.has(w) || SYL.test(w));
}
