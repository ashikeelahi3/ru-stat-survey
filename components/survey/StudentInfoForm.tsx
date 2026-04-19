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

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* Hero header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-10">
        <span className="inline-block text-sm sm:text-base font-bold tracking-widest text-emerald-400 uppercase mb-3">
          {questionnaireData.header.department}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug mb-4">
          {questionnaireData.header.title}
        </h1>
        <div className="flex gap-2.5 items-start bg-white/10 rounded-xl px-4 py-3">
          <span className="text-base mt-0.5 flex-shrink-0">🔒</span>
          <p className="text-base text-slate-200 leading-relaxed">
            {questionnaireData.header.confidentialityNote}
          </p>
        </div>
      </div>

      {/* Form body */}
      <div className="max-w-lg w-full mx-auto px-4 pt-6 pb-32 flex-1">
        <p className="text-base font-extrabold text-slate-900 uppercase tracking-widest mb-4">
          Your Information
        </p>

        <div className="flex flex-col gap-3">
          {fields.map(({ label, optional }) => {
            const isFocused = focused === label;
            const isFilled = !!values[label]?.trim();
            return (
              <div
                key={label}
                className={`bg-white rounded-2xl border px-4 py-4 transition-all duration-200 ${
                  isFocused
                    ? "border-emerald-400 shadow-lg shadow-emerald-50 ring-2 ring-emerald-100"
                    : isFilled
                    ? "border-emerald-300 shadow-sm"
                    : "border-slate-200 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl flex-shrink-0">{FIELD_ICONS[label] ?? "✏️"}</span>
                  <div className="flex-1 min-w-0">
                    <label className="block text-sm font-extrabold text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      {label}
                      {optional && (
                        <span className="normal-case font-normal text-slate-400 tracking-normal">(optional)</span>
                      )}
                    </label>
                    <input
                      type="text"
                      value={values[label] ?? ""}
                      onChange={(e) => handleChange(label, e.target.value)}
                      onFocus={() => setFocused(label)}
                      onBlur={() => setFocused(null)}
                      placeholder={`Enter your ${label.toLowerCase()}`}
                      className="w-full text-lg font-medium text-slate-900 placeholder-slate-300 bg-transparent border-none outline-none"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="words"
                    />
                  </div>
                  {isFilled && (
                    <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 16 16">
                      <circle cx="8" cy="8" r="8" fill="#10b981" opacity="0.15" />
                      <path d="M5 8l2.5 2.5 4-4" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fixed footer — safe area aware */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 shadow-lg px-4 pt-3 pb-safe-bottom" style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}>
        <div className="max-w-lg mx-auto flex items-center justify-between pb-1">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              {fields.map((f, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    values[f.label]?.trim() ? "bg-emerald-500" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-base font-bold text-slate-700">{filledCount}/{fields.length}</span>
          </div>
          <button
            onClick={() => allFilled && onSubmit(values)}
            disabled={!allFilled}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-lg font-bold transition-all duration-200 min-h-[48px] ${
              allFilled
                ? "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95 shadow-md shadow-emerald-100"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            Start Survey →
          </button>
        </div>
      </div>
    </div>
  );
}
