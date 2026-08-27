export interface Interpretation {
  label: string;
  description: string;
}

// NOTE: `pfas` here refers to the *adapted* Financial Anxiety Scale (FAS;
// Archuleta, Dale, & Spann, 2013) — not a "Personal Financial Anxiety Scale".
export function interpretPfas(score: number): Interpretation {
  if (score <= 20) return { label: "Low", description: "Little to no financial anxiety." };
  if (score <= 35) return { label: "Moderate", description: "Some financial anxiety is affecting your daily life." };
  return { label: "High", description: "Significant financial anxiety that may require attention." };
}

export function interpretPss(score: number): Interpretation {
  if (score <= 13) return { label: "Low", description: "You are managing stress well with few signs of strain." };
  if (score <= 26) return { label: "Moderate", description: "You are experiencing a moderate level of perceived stress." };
  return { label: "High", description: "You are experiencing high levels of stress that may benefit from support." };
}
