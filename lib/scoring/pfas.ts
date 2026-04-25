// Sum 7 items, each scored 1–7. Range: 7–49.
// Financial Anxiety is surveySections index 1, so answers are keyed as "1-01" etc.
// Excludes attention check question (ID "AC")
export function scorePfas(answers: Record<string, number>): number {
  const ids = ["01", "02", "03", "04", "05", "06", "07"];
  return ids.reduce((sum, id) => sum + (answers[`1-${id}`] ?? 0), 0);
}
