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
    <div className="flex flex-wrap gap-3 mt-5">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 focus:outline-none min-h-[40px] active:scale-95 ${
            value === opt
              ? "bg-blue-600 text-white shadow-md"
              : "bg-slate-100 text-slate-900 hover:bg-slate-200 border border-slate-200"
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
    <div className={`bg-white rounded-lg border-2 px-6 py-6 transition-all duration-200 ${
      isAnswered
        ? "border-blue-200 bg-blue-50"
        : "border-slate-200 hover:border-slate-300"
    }`}>
      {sectionType === "Demographics" ? (
        <>
          <p className="text-lg font-semibold text-slate-900 leading-relaxed mb-4">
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
          <p className="text-lg font-semibold text-slate-900 leading-relaxed mb-2">
            {(question as BilingualQuestion).questionEn}
          </p>
          <p className="text-sm text-slate-800 font-medium leading-relaxed mb-5">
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
