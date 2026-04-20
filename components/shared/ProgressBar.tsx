"use client";

interface ProgressBarProps {
  totalSections: number;
  currentSection: number;
  answeredCount: number;
  totalCount: number;
  sectionOrder: number[];
  sectionTitles: string[];
}

export default function ProgressBar({
  currentSection,
  answeredCount,
  totalCount,
  sectionOrder,
  sectionTitles,
}: ProgressBarProps) {
  const pct = totalCount === 0 ? 0 : Math.round((answeredCount / totalCount) * 100);
  const shortName = (name: string) =>
    name === "Perceived Stress (PSS-10)" ? "PSS-10" : name;

  return (
    <div className="sticky top-0 z-10 bg-slate-800 border-b border-slate-700 px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 shadow-md">
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-1.5 sm:gap-2 mb-2 sm:mb-2.5">
          {sectionOrder.map((sIdx, i) => (
            <span
              key={i}
              className={`flex-1 text-center text-[0.65rem] sm:text-xs py-1.5 sm:py-2 rounded-md font-bold transition-all duration-300 ${
                i < currentSection
                  ? "bg-slate-700 text-slate-400"
                  : i === currentSection
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-900/50"
                  : "bg-slate-900 text-slate-500"
              }`}
            >
              {shortName(sectionTitles[sIdx])}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex-1 h-1.5 sm:h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs sm:text-sm font-bold text-slate-300 tabular-nums w-8 sm:w-10 text-right">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
