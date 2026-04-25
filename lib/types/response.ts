export interface Answer {
  questionId: string;
  value: number;
}

export interface SurveyResponse {
  version: "A" | "B";
  student_name: string;
  student_address?: string;
  student_age: number;
  student_department: string;
  student_session: string;
  answers: Record<string, number | string>;
  pfas_score?: number;
  pss_score?: number;
}

export interface Score {
  pfas: number;
  pss: number;
}
