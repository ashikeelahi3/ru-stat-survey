import { NextResponse } from "next/server";
import { questionnaireData } from "@/data/questionnaire";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const version = searchParams.get("version") ?? "A";

  const [demographics, financialAnxiety, pss] = questionnaireData.surveySections;

  const ordered =
    version === "B"
      ? [demographics, financialAnxiety, pss]
      : [demographics, pss, financialAnxiety];

  return NextResponse.json(ordered);
}
