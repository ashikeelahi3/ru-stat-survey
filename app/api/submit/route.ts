import { NextResponse } from "next/server";
import { scorePfas } from "@/lib/scoring/pfas";
import { scorePss } from "@/lib/scoring/pss";
import { submitResponse } from "@/lib/supabase/queries";

export async function POST(req: Request) {
  const body = await req.json();
  const { version, studentInfo, answers } = body;

  const pfasScore = scorePfas(answers);
  const pssScore  = scorePss(answers);

  try {
    await submitResponse({ 
      version, 
      student_name: studentInfo.Name ?? "Unknown",
      student_address: studentInfo["Permanent Address"],
      student_age: parseInt(studentInfo.Age),
      student_department: studentInfo.Department,
      student_session: studentInfo.Session,
      answers, 
      pfas_score: pfasScore, 
      pss_score: pssScore 
    });
  } catch (err) {
    console.error("Database error:", err);
  }

  return NextResponse.json({ pfasScore, pssScore });
}
