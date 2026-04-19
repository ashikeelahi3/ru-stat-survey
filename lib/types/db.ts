export interface DbQuestion {
  id: string;
  section: "demographics" | "financial_anxiety" | "pss";
  order_index: number;
  question_en: string;
  question_bn: string | null;
  options: string[] | null;
  created_at: string;
}

export interface DbResponse {
  id: string;
  version: "A" | "B";
  answers: Record<string, number>;
  pfas_score: number | null;
  pss_score: number | null;
  submitted_at: string;
}
