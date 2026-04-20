"use client";

import { useState } from "react";
import { questionnaireData } from "@/data/questionnaire";

interface StudentInfoFormProps {
  onSubmit: (info: Record<string, string>) => void;
}

const FIELD_ICONS: Record<string, string> = {
  "Name": "👤",
  "Permanent Address": "📍",
  "Age": "🎂",
  "Department": "🏛️",
  "Year/Semester": "📅",
};

export default function StudentInfoForm({ onSubmit }: StudentInfoFormProps) {
  const fields = questionnaireData.studentInformation;
  const [values, setValues] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);

  const requiredFields = fields.filter((f) => !f.optional);
  const filledCount = fields.filter((f) => values[f.label]?.trim()).length;
  const allFilled = requiredFields.every((f) => values[f.label]?.trim());

  function handleChange(field: string, val: string) {
    setValues((prev) => ({ ...prev, [field]: val }));
  }

  function handleSubmit() {
    if (allFilled) {
      onSubmit(values);
      // Scroll to top when starting survey
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 0);
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">

      {/* Hero header */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 px-4 sm:px-5 pt-10 sm:pt-12 pb-8 sm:pb-10 lg:pt-16 lg:pb-12">
        <span className="inline-block text-sm sm:text-base lg:text-lg font-bold tracking-widest text-teal-400 uppercase mb-3 sm:mb-4">
          {questionnaireData.header.department}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-snug mb-4 sm:mb-5">
          {questionnaireData.header.title}
        </h1>
        <div className="flex gap-2.5 sm:gap-3 items-start bg-white/10 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4">
          <span className="text-base sm:text-lg mt-0.5 flex-shrink-0">🔒</span>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {questionnaireData.header.confidentialityNote}
          </p>
        </div>
      </div>

      {/* Form body */}
      <div className="max-w-lg w-full mx-auto px-3 sm:px-4 pt-6 sm:pt-8 pb-24 sm:pb-32 flex-1">
        <p className="text-sm sm:text-base font-extrabold text-slate-200 uppercase tracking-widest mb-4 sm:mb-5">
          Your Information
        </p>

        <div className="flex flex-col gap-3 sm:gap-4">
          {fields.map(({ label, optional }) => {
            const isFocused = focused === label;
            const isFilled = !!values[label]?.trim();
            return (
              <div
                key={label}
                className={`bg-slate-800 rounded-xl sm:rounded-2xl border-2 px-4 sm:px-5 py-4 sm:py-5 transition-all duration-200 ${
                  isFocused
                    ? "border-teal-500 shadow-xl shadow-teal-900/30 ring-4 ring-teal-900/30"
                    : isFilled
                    ? "border-teal-600 shadow-md"
                    : "border-slate-700 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="text-xl sm:text-2xl flex-shrink-0">{FIELD_ICONS[label] ?? "✏️"}</span>
                  <div className="flex-1 min-w-0">
                    <label className="block text-xs sm:text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-1 sm:mb-1.5 flex items-center gap-1.5">
                      {label}
                      {optional && (
                        <span className="normal-case font-normal text-slate-500 tracking-normal">(optional)</span>
                      )}
                    </label>
                    <input
                      type="text"
                      value={values[label] ?? ""}
                      onChange={(e) => handleChange(label, e.target.value)}
                      onFocus={() => setFocused(label)}
                      onBlur={() => setFocused(null)}
                      placeholder={`Enter your ${label.toLowerCase()}`}
                      className="w-full text-base sm:text-lg font-semibold text-slate-100 placeholder-slate-600 bg-transparent border-none outline-none"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="words"
                    />
                  </div>
                  {isFilled && (
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-teal-500 flex-shrink-0" fill="none" viewBox="0 0 16 16">
                      <circle cx="8" cy="8" r="8" fill="#14b8a6" opacity="0.2" />
                      <path d="M5 8l2.5 2.5 4-4" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fixed footer — safe area aware */}
      <div className="fixed bottom-0 inset-x-0 bg-slate-800 border-t-2 border-slate-700 shadow-2xl px-3 sm:px-4 pt-3 sm:pt-4 pb-safe-bottom" style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}>
        <div className="max-w-lg mx-auto flex items-center justify-between pb-1">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex gap-1.5 sm:gap-2">
              {fields.map((f, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                    values[f.label]?.trim() ? "bg-teal-500 scale-110" : "bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm sm:text-base font-bold text-slate-300">{filledCount}/{fields.length}</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!allFilled}
            className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl text-base sm:text-lg font-bold transition-all duration-200 min-h-[44px] sm:min-h-[52px] ${
              allFilled
                ? "bg-teal-600 text-white hover:bg-teal-700 active:scale-95 shadow-lg shadow-teal-900/50"
                : "bg-slate-700 text-slate-500 cursor-not-allowed"
            }`}
          >
            Start Survey →
          </button>
        </div>
      </div>
    </div>
  );
}
