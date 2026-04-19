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
    <div className="mt-4">
      <div className="grid grid-cols-7 gap-2 mb-3">
        {options.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-full py-3 rounded-lg text-sm font-medium transition-all duration-150 focus:outline-none min-h-[44px] active:scale-95 ${
              value === n
                ? "bg-blue-600 text-white shadow-md"
                : "bg-slate-100 text-slate-900 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="flex justify-between px-1">
        <span className="text-xs text-slate-500 font-medium">{minLabel}</span>
        <span className="text-xs text-slate-500 font-medium">{maxLabel}</span>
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
    <div className="mt-4 flex flex-col gap-2.5">
      {Object.entries(scale).map(([num, label]) => {
        const n = Number(num);
        const selected = value === n;
        return (
          <button
            key={num}
            onClick={() => onChange(n)}
            className={`flex items-center gap-4 w-full px-4 py-3 rounded-lg border text-left transition-all duration-150 focus:outline-none min-h-[48px] active:scale-[0.98] ${
              selected
                ? "border-blue-600 bg-blue-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <span
              className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                selected
                  ? "border-blue-600 bg-blue-600"
                  : "border-slate-300 bg-white"
              }`}
            >
              {selected && (
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </span>
            <span className={`text-base font-medium transition-colors ${selected ? "text-slate-900" : "text-slate-700"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
