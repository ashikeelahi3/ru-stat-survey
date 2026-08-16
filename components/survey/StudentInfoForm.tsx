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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);

  const requiredFields = fields.filter((f) => !f.optional);
  const filledCount = fields.filter((f) => values[f.label]?.trim()).length;
  const allFilled = requiredFields.every((f) => values[f.label]?.trim());
  const hasErrors = Object.keys(errors).length > 0;

  function validateField(field: typeof fields[0], value: string): string | null {
    if (!field.optional && !value.trim()) {
      return `${field.label} is required`;
    }
    
    if (value.trim() && field.validation) {
      const { min, max, pattern, message } = field.validation;
      
      if (field.type === "number") {
        const num = Number(value);
        if (isNaN(num)) return "Please enter a valid number";
        if (min !== undefined && num < min) return message || `Minimum value is ${min}`;
        if (max !== undefined && num > max) return message || `Maximum value is ${max}`;
      }
      
      if (pattern && !new RegExp(pattern).test(value)) {
        return message || "Invalid format";
      }
    }
    
    return null;
  }

  function handleChange(field: typeof fields[0], val: string) {
    setValues((prev) => ({ ...prev, [field.label]: val }));
    
    // Clear error when user starts typing
    if (errors[field.label]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field.label];
        return newErrors;
      });
    }
  }

  function handleBlur(field: typeof fields[0]) {
    const value = values[field.label] || "";
    const error = validateField(field, value);
    
    if (error) {
      setErrors((prev) => ({ ...prev, [field.label]: error }));
    }
  }

  function handleSubmit() {
    // Validate all fields
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const value = values[field.label] || "";
      const error = validateField(field, value);
      if (error) {
        newErrors[field.label] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (allFilled) {
      onSubmit(values);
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
      {/* <div className="max-w-lg w-full mx-auto px-3 sm:px-4 pt-6 sm:pt-8 pb-24 sm:pb-32 flex-1 overflow-y-auto" style={{ paddingBottom: "max(96px, calc(96px + env(safe-area-inset-bottom)))" }}> */}
        <p className="text-sm sm:text-base font-extrabold text-slate-200 uppercase tracking-widest mb-4 sm:mb-5">
          Your Information
        </p>

        <div className="flex flex-col gap-3 sm:gap-4">
          {fields.map((field) => {
            const { label, optional, type } = field;
            const isFocused = focused === label;
            const isFilled = !!values[label]?.trim();
            const hasError = !!errors[label];
            return (
              <div key={label}>
                <div
                  className={`bg-slate-800 rounded-xl sm:rounded-2xl border-2 px-4 sm:px-5 py-4 sm:py-5 transition-all duration-200 ${
                    hasError
                      ? "border-red-500 shadow-xl shadow-red-900/30"
                      : isFocused
                      ? "border-teal-500 shadow-xl shadow-teal-900/30 ring-4 ring-teal-900/30"
                      : isFilled
                      ? "border-teal-600 shadow-md"
                      : "border-slate-700 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="text-xl sm:text-2xl flex-shrink-0">{FIELD_ICONS[label] ?? "✏️"}</span>
                    <div className="flex-1 min-w-0">
                      <label className="block text-xs sm:text-sm font-extrabold text-slate-200 uppercase tracking-widest mb-1 sm:mb-1.5 flex items-center gap-1.5">
                        {label}
                        {optional && (
                          <span className="normal-case font-normal text-slate-300 tracking-normal">(optional)</span>
                        )}
                      </label>
                      <input
                        type={type === "number" ? "text" : "text"}
                        inputMode={type === "number" ? "numeric" : "text"}
                        value={values[label] ?? ""}
                        onChange={(e) => handleChange(field, e.target.value)}
                        onFocus={() => setFocused(label)}
                        onBlur={() => {
                          setFocused(null);
                          handleBlur(field);
                        }}
                        placeholder={`Enter your ${label.toLowerCase()}`}
                        className="w-full text-base sm:text-lg font-semibold text-slate-100 placeholder-slate-500 bg-transparent border-none outline-none"
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="words"
                      />
                    </div>
                    {isFilled && !hasError && (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-teal-500 flex-shrink-0" fill="none" viewBox="0 0 16 16">
                        <circle cx="8" cy="8" r="8" fill="#14b8a6" opacity="0.2" />
                        <path d="M5 8l2.5 2.5 4-4" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {hasError && (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 16 16">
                        <circle cx="8" cy="8" r="8" fill="#ef4444" opacity="0.2" />
                        <path d="M8 5v3m0 2v1" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                  </div>
                </div>
                {hasError && (
                  <p className="text-xs sm:text-sm text-red-400 mt-1.5 ml-1 flex items-center gap-1.5">
                    <span>⚠️</span>
                    {errors[label]}
                  </p>
                )}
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
            disabled={!allFilled || hasErrors}
            className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl text-base sm:text-lg font-bold transition-all duration-200 min-h-[44px] sm:min-h-[52px] ${
              allFilled && !hasErrors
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
