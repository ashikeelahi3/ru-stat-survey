import { NextResponse } from "next/server";
import { getResponses } from "@/lib/supabase/queries";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const format = searchParams.get("format") ?? "json";

  const responses = await getResponses();

  if (format === "csv") {
    const headers = ["id", "version", "pfas_score", "pss_score", "submitted_at"];
    const rows = responses.map((r) =>
      [r.id, r.version, r.pfas_score, r.pss_score, r.submitted_at].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=responses.csv",
      },
    });
  }

  return NextResponse.json(responses);
}
