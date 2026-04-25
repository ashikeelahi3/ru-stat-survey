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
  
  // Student Information
  student_name: string;
  student_address: string | null;
  student_age: number;
  student_department: string;
  student_session: string;
  
  // Demographics
  gender: string | null;
  residence_type: string | null;
  family_income: string | null;
  has_income_source: string | null;
  cgpa_range: string | null;
  family_size: string | null;
  father_education: string | null;
  mother_education: string | null;
  father_occupation: string | null;
  mother_occupation: string | null;
  
  // Financial Anxiety Individual Items (1-7)
  pfas_01: number | null;
  pfas_02: number | null;
  pfas_03: number | null;
  pfas_04: number | null;
  pfas_05: number | null;
  pfas_06: number | null;
  pfas_07: number | null;
  
  // Perceived Stress Individual Items (0-4)
  pss_01: number | null;
  pss_02: number | null;
  pss_03: number | null;
  pss_04: number | null;
  pss_05: number | null;
  pss_06: number | null;
  pss_07: number | null;
  pss_08: number | null;
  pss_09: number | null;
  pss_10: number | null;
  
  // Total Scores
  pfas_total_score: number | null;
  pss_total_score: number | null;
  
  // Attention Check
  attention_check_passed: boolean | null;
  attention_check_value: number | null;
  
  // Metadata
  submitted_at: string;
  created_at: string;
}

export interface PublicStatistics {
  version: "A" | "B";
  total_responses: number;
  avg_pfas_score: number;
  stddev_pfas_score: number;
  min_pfas_score: number;
  max_pfas_score: number;
  avg_pss_score: number;
  stddev_pss_score: number;
  min_pss_score: number;
  max_pss_score: number;
  valid_responses: number;
  failed_attention_check: number;
}

export interface DepartmentStatistics {
  student_department: string;
  total_responses: number;
  avg_pfas_score: number;
  avg_pss_score: number;
  valid_responses: number;
}
