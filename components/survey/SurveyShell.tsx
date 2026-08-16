"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { questionnaireData } from "@/data/questionnaire";
import ProgressBar from "@/components/shared/ProgressBar";
import QuestionCard from "./QuestionCard";
import StudentInfoForm from "./StudentInfoForm";

const VERSION_ORDER: Record<string, number[]> = { A: [0, 2, 1], B: [0, 1, 2] };

const SECTION_ACCENT: Record<string, { bg: string; text: string; dot: string }> = {
  Demographics:               { bg: "bg-violet-900/30",  text: "text-violet-300", dot: "bg-violet-400" },
  "Financial Anxiety":        { bg: "bg-indigo-900/30",   text: "text-indigo-300",  dot: "bg-amber-400"  },
  "Perceived Stress (PSS-10)":{ bg: "bg-sky-900/30",     text: "text-sky-300",    dot: "bg-sky-400"    },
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
  const [shuffledQuestions, setShuffledQuestions] = useState<Record<number, any[]>>({});

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("survey_response");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.version === version) {
        setStudentInfo(data.studentInfo || null);
        setCurrentSection(data.currentSection || 0);
        setAnswers(data.answers || {});
        setShuffledQuestions(data.shuffledQuestions || {});
      }
    }
    
    // Initialize shuffled questions for Financial Anxiety section if not already done
    if (!saved || !JSON.parse(saved).shuffledQuestions) {
      const financialAnxietyIdx = 1; // Index in surveySections array
      const section = questionnaireData.surveySections[financialAnxietyIdx];
      const questions = [...section.questions];
      
      // Find attention check and regular questions
      const attentionCheckIdx = questions.findIndex(q => 'attentionCheck' in q && q.attentionCheck);
      if (attentionCheckIdx !== -1) {
        const [attentionCheck] = questions.splice(attentionCheckIdx, 1);
        // Insert at random position (not first or last)
        const randomPos = Math.floor(Math.random() * (questions.length - 1)) + 1;
        questions.splice(randomPos, 0, attentionCheck);
      }
      
      setShuffledQuestions({ [financialAnxietyIdx]: questions });
    }
  }, [version]);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (studentInfo || Object.keys(answers).length > 0) {
      localStorage.setItem("survey_response", JSON.stringify({
        version,
        studentInfo,
        currentSection,
        answers,
        shuffledQuestions
      }));
    }
  }, [version, studentInfo, currentSection, answers, shuffledQuestions]);

  if (!studentInfo) return <StudentInfoForm onSubmit={setStudentInfo} />;

  const sectionIdx = sectionOrder[currentSection];
  const section = questionnaireData.surveySections[sectionIdx];
  const questions = shuffledQuestions[sectionIdx] || section.questions;

  const sectionAnswered = questions.filter(
    (q) => answers[`${sectionIdx}-${q.id}`] !== undefined
  ).length;
  const allAnswered = sectionAnswered === questions.length;
  const isLastSection = currentSection === sectionOrder.length - 1;
  const accent = SECTION_ACCENT[section.sectionTitle] ?? { bg: "bg-slate-800/30", text: "text-slate-300", dot: "bg-slate-400" };

  function handleAnswer(questionId: string, val: number | string) {
    setAnswers((prev) => ({ ...prev, [`${sectionIdx}-${questionId}`]: val }));
  }

  function handleNext() {
    if (!isLastSection) {
      setCurrentSection((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function handleBack() {
    if (currentSection > 0) {
      setCurrentSection((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version, studentInfo, answers }),
      });
      const { pfasScore, pssScore } = await res.json();
      localStorage.removeItem("survey_response");
      router.push(`/results?pss=${pssScore}&pfas=${pfasScore}`);
    } catch {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 lg:flex lg:items-start">
      <ProgressBar
        totalSections={sectionOrder.length}
        currentSection={currentSection}
        answeredCount={Object.keys(answers).length}
        totalCount={totalQs}
        sectionOrder={sectionOrder}
        sectionTitles={sectionTitles}
      />

      <div className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-12 pt-4 sm:pt-6 lg:pt-12 pb-20 sm:pb-24 lg:pb-32">
        {/* Section header */}
        <div className={`${accent.bg} rounded-lg sm:rounded-xl px-4 sm:px-6 py-4 sm:py-5 mb-6 sm:mb-8 border-l-4 border-teal-500 shadow-sm`}>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-100 mb-2 sm:mb-3">
            {section.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {section.instructions}
          </p>
        </div>

        {/* Question cards */}
        <div className="space-y-4 sm:space-y-6">
          {questions.map((q, i) => {
            const isAttentionCheck = 'attentionCheck' in q && q.attentionCheck;
            return (
              <div key={q.id}>
                {!isAttentionCheck && (
                  <div className="text-[0.65rem] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Question {i + 1 - questions.slice(0, i + 1).filter(q => 'attentionCheck' in q && q.attentionCheck).length}
                  </div>
                )}
                <QuestionCard
                  question={q}
                  sectionType={section.sectionTitle}
                  scale={"scale" in section ? section.scale : undefined}
                  index={i}
                  answer={answers[`${sectionIdx}-${q.id}`]}
                  onAnswer={(val) => handleAnswer(q.id, val)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Fixed bottom nav */}
      <div className="fixed bottom-0 inset-x-0 lg:left-72 z-20 bg-slate-800 border-t border-slate-700 px-3 sm:px-4 py-2 sm:py-2.5 shadow-2xl" style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}>
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          {/* Progress dots */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="flex gap-1">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                    answers[`${sectionIdx}-${q.id}`] !== undefined
                      ? "bg-teal-500 scale-110"
                      : "bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-slate-300">
              <span className="font-bold text-slate-100">{sectionAnswered}</span>/{questions.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {currentSection > 0 && (
              <button
                onClick={handleBack}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-md sm:rounded-lg border border-slate-600 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-slate-700 active:scale-95 transition-all focus:outline-none"
              >
                Back
              </button>
            )}
            <button
              onClick={isLastSection ? handleSubmit : handleNext}
              disabled={!allAnswered || submitting}
              className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-bold transition-all focus:outline-none active:scale-95 ${
                allAnswered && !submitting
                  ? "bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-900/50"
                  : "bg-slate-700 text-slate-500 cursor-not-allowed"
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
