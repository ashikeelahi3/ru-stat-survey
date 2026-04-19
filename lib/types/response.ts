export interface Answer {
  questionId: string;
  value: number;
}

export interface SurveyResponse {
  version: "A" | "B";
  answers: Record<string, number>;
  pfasScore?: number;
  pssScore?: number;
}

export interface Score {
  pfas: number;
  pss: number;
}
