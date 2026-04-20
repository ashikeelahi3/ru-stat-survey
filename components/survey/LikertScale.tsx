"use client";

interface LikertScaleProps {
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
  value: number | undefined;
  onChange: (val: number) => void;
}

export function LikertScale({ min, max, minLabel, maxLabel, value, onChange }: LikertScaleProps) {
  const options = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <div className="mt-4 sm:mt-5">
      <div className="grid grid-cols-7 gap-2 sm:gap-3 mb-3 sm:mb-4">
        {options.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base font-bold transition-all duration-150 focus:outline-none min-h-[48px] sm:min-h-[56px] active:scale-95 ${
              value === n
                ? "bg-teal-600 text-white shadow-lg shadow-teal-900/50 scale-105"
                : "bg-slate-700 text-slate-200 hover:bg-slate-600 border-2 border-slate-600 hover:border-slate-500"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="flex justify-between px-1 sm:px-2">
        <span className="text-xs sm:text-sm text-slate-400 font-semibold">{minLabel}</span>
        <span className="text-xs sm:text-sm text-slate-400 font-semibold">{maxLabel}</span>
      </div>
    </div>
  );
}

interface PSSScaleProps {
  scale: Record<string, string>;
  value: number | undefined;
  onChange: (val: number) => void;
}

export function PSSScale({ scale, value, onChange }: PSSScaleProps) {
  return (
    <div className="mt-4 sm:mt-5 flex flex-col gap-2.5 sm:gap-3">
      {Object.entries(scale).map(([num, label]) => {
        const n = Number(num);
        const selected = value === n;
        return (
          <button
            key={num}
            onClick={() => onChange(n)}
            className={`flex items-center gap-3 sm:gap-4 w-full px-4 sm:px-5 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 text-left transition-all duration-150 focus:outline-none min-h-[52px] sm:min-h-[56px] active:scale-[0.98] ${
              selected
                ? "border-teal-500 bg-teal-900/30 shadow-md shadow-teal-900/30"
                : "border-slate-700 bg-slate-800 hover:border-slate-600 hover:bg-slate-700"
            }`}
          >
            <span
              className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                selected
                  ? "border-teal-500 bg-teal-600"
                  : "border-slate-600 bg-slate-800"
              }`}
            >
              {selected && (
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </span>
            <span className={`text-sm sm:text-base font-semibold transition-colors ${selected ? "text-slate-100" : "text-slate-300"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
