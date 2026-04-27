export const PALETTE = [
  "#4f6ef7","#22c55e","#f59e0b","#ef4444",
  "#8b5cf6","#06b6d4","#ec4899","#14b8a6","#f97316","#6366f1",
];

export function colorFor(str = "") {
  let n = 0;
  for (let i = 0; i < str.length; i++) n += str.charCodeAt(i);
  return PALETTE[n % PALETTE.length];
}

export const MOCK_TIMES = ["agora","2 min","14 min","1 h","3 h","ontem","seg","ter"];
export const MOCK_TAGS  = ["Inbox","VIP","Trabalho","Pessoal","Urgente"];
export const mockTime   = (i) => MOCK_TIMES[i % MOCK_TIMES.length];
export const mockTag    = (i) => (i % 3 === 0 ? MOCK_TAGS[i % MOCK_TAGS.length] : null);
