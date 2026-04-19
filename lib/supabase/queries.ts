import { supabaseServer } from "./server";
import type { SurveyResponse } from "@/lib/types/response";
import type { DbResponse } from "@/lib/types/db";

export async function getResponseById(id: string): Promise<DbResponse | null> {
  const supabase = await supabaseServer();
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
  const { error } = await supabase.from("responses").insert(data);
  if (error) throw error;
}

export async function getResponses(): Promise<DbResponse[]> {
  const supabase = await supabaseServer();
  const { data, error } = await supabase
    .from("responses")
    .select("*")
    .order("submitted_at", { ascending: false });
  if (error) throw error;
  return data;
}
