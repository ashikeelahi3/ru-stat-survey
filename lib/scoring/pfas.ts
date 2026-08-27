// Adapted Financial Anxiety Scale (FAS; Archuleta, Dale, & Spann, 2013).
// NOTE: This is an *adapted* FAS (2 original items verbatim, 5 substituted —
// see project.md §2.5.1 / Appendix A). It is NOT the "Personal Financial
// Anxiety Scale"; the `pfas` identifier is kept only for internal/DB naming.
// Sum 7 items, each scored 1–7. Range: 7–49.
// Financial Anxiety is surveySections index 1, so answers are keyed as "1-01" etc.
// Excludes attention check question (ID "AC")
export function scorePfas(answers: Record<string, number>): number {
  const ids = ["01", "02", "03", "04", "05", "06", "07"];
  return ids.reduce((sum, id) => sum + (answers[`1-${id}`] ?? 0), 0);
}
