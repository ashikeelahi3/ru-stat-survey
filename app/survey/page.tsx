"use client";

import { useEffect, useState } from "react";
import SurveyShell from "@/components/survey/SurveyShell";

export default function SurveyPage() {
  const [version, setVersion] = useState<"A" | "B">("A");

  useEffect(() => {
    setVersion(Math.random() < 0.5 ? "A" : "B");
  }, []);

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <SurveyShell version={version} />
    </div>
  );
}
