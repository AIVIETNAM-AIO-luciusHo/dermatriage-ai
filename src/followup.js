// Follow-up logic: pure functions over a history array [{t, level, photo?}], newest last. Stored on-device only.
export const SCHEDULE = [3, 7, 14]; // days after Day 0; starting values, not clinical evidence
const DAY = 864e5;
export const RANK = { GREEN: 0, YELLOW: 1, RED: 2 };

// Which follow-up (day number) is due now, or null. RED never waits: callers show the referral at once.
export function dueDay(history, now = Date.now()) {
  if (!history.length) return null;
  const next = SCHEDULE[history.length - 1];
  if (next === undefined) return null;
  return Math.floor((now - history[0].t) / DAY) >= next ? next : null;
}

// Wording avoids "improved/cured": a lower level is not a diagnosis (symptoms can return after days to weeks).
export function trend(prev, cur) {
  const d = RANK[cur] - RANK[prev];
  if (d > 0) return 'Mức độ cao hơn lần trước. Bạn nên hỏi dược sĩ hoặc bác sĩ sớm.';
  if (d < 0) return 'Mức độ thấp hơn lần trước. Hãy tiếp tục theo dõi, triệu chứng có thể quay lại sau vài ngày đến vài tuần.';
  return 'Mức độ giống lần trước. Hãy tiếp tục theo dõi.';
}
