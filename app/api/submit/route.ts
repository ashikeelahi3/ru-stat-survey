import { NextResponse } from "next/server";
import { scorePfas } from "@/lib/scoring/pfas";
import { scorePss } from "@/lib/scoring/pss";
// import { submitResponse } from "@/lib/supabase/queries";

export async function POST(req: Request) {
  const body = await req.json();
  const { version, answers } = body;

  const pfasScore = scorePfas(answers);
  const pssScore  = scorePss(answers);

  // TODO: uncomment when DB is connected
  // try {
  //   await submitResponse({ version, answers, pfasScore, pssScore });
  // } catch {
  //   // DB not connected yet — scores still returned to client
  // }

  return NextResponse.json({ pfasScore, pssScore });
}
