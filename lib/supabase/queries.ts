import { supabaseServer, supabaseAdmin } from "./server";
import type { SurveyResponse } from "@/lib/types/response";
import type { DbResponse } from "@/lib/types/db";

export async function getResponseById(id: string): Promise<DbResponse | null> {
  const supabase = await supabaseAdmin();
  const { data, error } = await supabase
    .from("responses")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}


export async function submitResponse(data: SurveyResponse) {
  const supabase = await supabaseServer();
  
  // Parse answers into separate columns
  const dbData = {
    version: data.version,
    student_name: data.student_name,
    student_address: data.student_address || null,
    student_age: data.student_age,
    student_department: data.student_department,
    student_session: data.student_session,
    
    // Demographics (Section 0 uses single-digit IDs: 1, 2, 3...)
    gender: (data.answers['0-1'] as string) ?? null,
    residence_type: (data.answers['0-2'] as string) ?? null,
    family_income: (data.answers['0-3'] as string) ?? null,
    has_income_source: (data.answers['0-4'] as string) ?? null,
    cgpa_range: (data.answers['0-5'] as string) ?? null,
    family_size: (data.answers['0-6'] as string) ?? null,
    father_education: (data.answers['0-7'] as string) ?? null,
    mother_education: (data.answers['0-8'] as string) ?? null,
    father_occupation: (data.answers['0-9'] as string) ?? null,
    mother_occupation: (data.answers['0-10'] as string) ?? null,
    
    // Financial Anxiety Items (Section 1 uses two-digit IDs: 01, 02...)
    pfas_01: (data.answers['1-01'] as number) ?? null,
    pfas_02: (data.answers['1-02'] as number) ?? null,
    pfas_03: (data.answers['1-03'] as number) ?? null,
    pfas_04: (data.answers['1-04'] as number) ?? null,
    pfas_05: (data.answers['1-05'] as number) ?? null,
    pfas_06: (data.answers['1-06'] as number) ?? null,
    pfas_07: (data.answers['1-07'] as number) ?? null,
    
    // Perceived Stress Items (Section 2 uses two-digit IDs: 01, 02...)
    pss_01: (data.answers['2-01'] as number) ?? null,
    pss_02: (data.answers['2-02'] as number) ?? null,
    pss_03: (data.answers['2-03'] as number) ?? null,
    pss_04: (data.answers['2-04'] as number) ?? null,
    pss_05: (data.answers['2-05'] as number) ?? null,
    pss_06: (data.answers['2-06'] as number) ?? null,
    pss_07: (data.answers['2-07'] as number) ?? null,
    pss_08: (data.answers['2-08'] as number) ?? null,
    pss_09: (data.answers['2-09'] as number) ?? null,
    pss_10: (data.answers['2-10'] as number) ?? null,
    
    // Total Scores
    pfas_total_score: data.pfas_score ?? null,
    pss_total_score: data.pss_score ?? null,
    
    // Attention Check
    attention_check_value: (data.answers['1-AC'] as number) ?? null,
  };
  
  const { error } = await supabase.from("responses").insert(dbData);
  if (error) {
    console.error("Supabase insert error:", error);
    throw error;
  }
}

export async function getResponses(): Promise<DbResponse[]> {
  const supabase = await supabaseAdmin();
  const { data, error } = await supabase
    .from("responses")
    .select("*")
    .order("submitted_at", { ascending: false });
  
  if (error) {
    console.error("Supabase error fetching responses:", error);
    throw error;
  }
  
  return data || [];
}
