"use client";

import { LikertScale, PSSScale } from "./LikertScale";

interface DemographicsQuestion {
  id: string;
  question: string;
  options: string[];
}

interface BilingualQuestion {
  id: string;
  questionEn: string;
  questionBn: string;
}

interface QuestionCardProps {
  question: DemographicsQuestion | BilingualQuestion;
  sectionType: string;
  scale?: Record<string, string> | { min: number; max: number; minLabel: string; maxLabel: string };
  index: number;
  answer: number | string | undefined;
  onAnswer: (val: number | string) => void;
}

function DemographicsOptions(
  {
    options,
    value,
    onChange,
  }: {
    options: string[];
    value: string | undefined;
    onChange: (val: string) => void;
  }
) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-5">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold transition-all duration-150 focus:outline-none min-h-[44px] sm:min-h-[48px] active:scale-95 ${
            value === opt
              ? "bg-teal-600 text-white shadow-lg shadow-teal-900/50"
              : "bg-slate-700 text-slate-200 hover:bg-slate-600 border-2 border-slate-600 hover:border-slate-500"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export default function QuestionCard({ question, sectionType, scale, index, answer, onAnswer }: QuestionCardProps) {
  const isAnswered = answer !== undefined && answer !== null;

  return (
    <div className={`bg-slate-800 rounded-lg sm:rounded-xl border-2 px-4 sm:px-7 py-4 sm:py-7 transition-all duration-200 shadow-sm hover:shadow-md ${
      isAnswered
        ? "border-teal-500 bg-teal-900/20"
        : "border-slate-700 hover:border-slate-600"
    }`}>
      {sectionType === "Demographics" ? (
        <>
          <p className="text-lg sm:text-xl font-semibold text-slate-100 leading-relaxed mb-4 sm:mb-5">
            {(question as DemographicsQuestion).question}
          </p>
          <DemographicsOptions
            options={(question as DemographicsQuestion).options}
            value={answer as string}
            onChange={onAnswer as (val: string) => void}
          />
        </>
      ) : (
        <>
          <p className="text-lg sm:text-xl font-semibold text-slate-100 leading-relaxed mb-2 sm:mb-3">
            {(question as BilingualQuestion).questionEn}
          </p>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed mb-5 sm:mb-6">
            {(question as BilingualQuestion).questionBn}
          </p>
          {sectionType === "Financial Anxiety" ? (
            <LikertScale
              {...(scale as { min: number; max: number; minLabel: string; maxLabel: string })}
              value={answer as number}
              onChange={onAnswer as (val: number) => void}
            />
          ) : (
            <PSSScale
              scale={scale as Record<string, string>}
              value={answer as number}
              onChange={onAnswer as (val: number) => void}
            />
          )}
        </>
      )}
    </div>
  );
}
