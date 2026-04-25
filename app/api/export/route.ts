import { NextResponse } from "next/server";
import { getResponses } from "@/lib/supabase/queries";
import { checkRole } from "@/utils/roles";
import { redirect } from "next/navigation";

export async function GET(req: Request) {
  // Check admin role
  if (!checkRole("admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const format = searchParams.get("format") ?? "json";

  try {
    const responses = await getResponses();

    if (format === "csv") {
      // Comprehensive CSV with all fields
      const headers = [
        "id",
        "version",
        "student_name",
        "student_address",
        "student_age",
        "student_department",
        "student_session",
        "gender",
        "residence_type",
        "family_income",
        "has_income_source",
        "cgpa_range",
        "family_size",
        "father_education",
        "mother_education",
        "father_occupation",
        "mother_occupation",
        "pfas_01",
        "pfas_02",
        "pfas_03",
        "pfas_04",
        "pfas_05",
        "pfas_06",
        "pfas_07",
        "pfas_total_score",
        "pss_01",
        "pss_02",
        "pss_03",
        "pss_04",
        "pss_05",
        "pss_06",
        "pss_07",
        "pss_08",
        "pss_09",
        "pss_10",
        "pss_total_score",
        "attention_check_passed",
        "attention_check_value",
        "submitted_at",
        "created_at",
      ];

      const rows = responses.map((r) => {
        return [
          r.id,
          r.version,
          `"${r.student_name}"`,
          `"${r.student_address || ""}"`,
          r.student_age,
          `"${r.student_department}"`,
          `"${r.student_session}"`,
          `"${r.gender || ""}"`,
          `"${r.residence_type || ""}"`,
          `"${r.family_income || ""}"`,
          `"${r.has_income_source || ""}"`,
          `"${r.cgpa_range || ""}"`,
          `"${r.family_size || ""}"`,
          `"${r.father_education || ""}"`,
          `"${r.mother_education || ""}"`,
          `"${r.father_occupation || ""}"`,
          `"${r.mother_occupation || ""}"`,
          r.pfas_01 ?? "",
          r.pfas_02 ?? "",
          r.pfas_03 ?? "",
          r.pfas_04 ?? "",
          r.pfas_05 ?? "",
          r.pfas_06 ?? "",
          r.pfas_07 ?? "",
          r.pfas_total_score ?? "",
          r.pss_01 ?? "",
          r.pss_02 ?? "",
          r.pss_03 ?? "",
          r.pss_04 ?? "",
          r.pss_05 ?? "",
          r.pss_06 ?? "",
          r.pss_07 ?? "",
          r.pss_08 ?? "",
          r.pss_09 ?? "",
          r.pss_10 ?? "",
          r.pss_total_score ?? "",
          r.attention_check_passed ?? "",
          r.attention_check_value ?? "",
          r.submitted_at,
          r.created_at,
        ].join(",");
      });

      const csv = [headers.join(","), ...rows].join("\n");
      return new Response(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename=responses-${new Date().toISOString().split("T")[0]}.csv`,
        },
      });
    }

    // JSON format
    return NextResponse.json(responses);
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Failed to export data" },
      { status: 500 }
    );
  }
}
