// PSS-10: items 4,5,7,8 are reverse-scored (0→4, 1→3, 2→2, 3→1, 4→0). Range: 0–40.
// Perceived Stress is surveySections index 2, so answers are keyed as "2-01" etc.
const REVERSE_ITEMS = new Set(["04", "05", "07", "08"]);

export function scorePss(answers: Record<string, number>): number {
  const ids = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"];
  return ids.reduce((sum, id) => {
    const raw = answers[`2-${id}`] ?? 0;
    return sum + (REVERSE_ITEMS.has(id) ? 4 - raw : raw);
  }, 0);
}
