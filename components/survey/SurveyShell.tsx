"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questionnaireData } from "@/data/questionnaire";
import ProgressBar from "@/components/shared/ProgressBar";
import QuestionCard from "./QuestionCard";
import StudentInfoForm from "./StudentInfoForm";

const VERSION_ORDER: Record<string, number[]> = { A: [0, 2, 1], B: [0, 1, 2] };

const SECTION_ACCENT: Record<string, { bg: string; text: string; dot: string }> = {
  Demographics:               { bg: "bg-violet-50",  text: "text-violet-700", dot: "bg-violet-400" },
  "Financial Anxiety":        { bg: "bg-amber-50",   text: "text-amber-700",  dot: "bg-amber-400"  },
  "Perceived Stress (PSS-10)":{ bg: "bg-sky-50",     text: "text-sky-700",    dot: "bg-sky-400"    },
};

const sectionTitles = questionnaireData.surveySections.map((s) => s.sectionTitle);
const totalQs = questionnaireData.surveySections.reduce((s, sec) => s + sec.questions.length, 0);

export default function SurveyShell({ version }: { version: "A" | "B" }) {
  const router = useRouter();
  const sectionOrder = VERSION_ORDER[version];
  const [studentInfo, setStudentInfo] = useState<Record<string, string> | null>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (!studentInfo) return <StudentInfoForm onSubmit={setStudentInfo} />;

  const sectionIdx = sectionOrder[currentSection];
  const section = questionnaireData.surveySections[sectionIdx];
  const questions = section.questions;

  const sectionAnswered = questions.filter(
    (q) => answers[`${sectionIdx}-${q.id}`] !== undefined
  ).length;
  const allAnswered = sectionAnswered === questions.length;
  const isLastSection = currentSection === sectionOrder.length - 1;
  const accent = SECTION_ACCENT[section.sectionTitle] ?? { bg: "bg-slate-50", text: "text-slate-700", dot: "bg-slate-400" };

  function handleAnswer(questionId: string, val: number | string) {
    setAnswers((prev) => ({ ...prev, [`${sectionIdx}-${questionId}`]: val }));
  }

  function handleNext() {
    if (!isLastSection) {
      setCurrentSection((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    if (currentSection > 0) {
      setCurrentSection((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version, answers }),
      });
      const { pfasScore, pssScore } = await res.json();
      router.push(`/results?pss=${pssScore}&pfas=${pfasScore}&version=${version}`);
    } catch {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <ProgressBar
        totalSections={sectionOrder.length}
        currentSection={currentSection}
        answeredCount={Object.keys(answers).length}
        totalCount={totalQs}
        sectionOrder={sectionOrder}
        sectionTitles={sectionTitles}
      />

      <div className="max-w-3xl mx-auto px-6 sm:px-8 pt-8 pb-32">
        {/* Section header */}
        <div className={`${accent.bg} rounded-lg px-6 py-6 mb-10 border-l-4 border-blue-600`}>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            {section.sectionTitle}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            {section.instructions}
          </p>
        </div>

        {/* Question cards */}
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={q.id}>
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
                Question {i + 1}
              </div>
              <QuestionCard
                question={q}
                sectionType={section.sectionTitle}
                scale={"scale" in section ? section.scale : undefined}
                index={i}
                answer={answers[`${sectionIdx}-${q.id}`]}
                onAnswer={(val) => handleAnswer(q.id, val)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Fixed bottom nav */}
      <div className="fixed bottom-0 inset-x-0 z-20 bg-white border-t border-slate-200 px-6 sm:px-8 py-4" style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}>
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          {/* Progress dots */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    answers[`${sectionIdx}-${q.id}`] !== undefined
                      ? "bg-blue-600"
                      : "bg-slate-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-slate-600 ml-2">
              <span className="font-semibold text-slate-900">{sectionAnswered}</span>/{questions.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {currentSection > 0 && (
              <button
                onClick={handleBack}
                className="px-6 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-900 hover:bg-slate-50 active:scale-95 transition-all focus:outline-none"
              >
                Back
              </button>
            )}
            <button
              onClick={isLastSection ? handleSubmit : handleNext}
              disabled={!allAnswered || submitting}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all focus:outline-none active:scale-95 ${
                allAnswered && !submitting
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {isLastSection ? (submitting ? "Submitting…" : "Submit") : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
