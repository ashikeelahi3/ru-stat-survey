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
    <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 sm:px-8 pt-safe-top pb-4 shadow-sm">
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-3 mb-4">
          {sectionOrder.map((sIdx, i) => (
            <span
              key={i}
              className={`flex-1 text-center text-sm py-2 rounded-lg font-medium transition-all duration-300 ${
                i < currentSection
                  ? "bg-slate-100 text-slate-600"
                  : i === currentSection
                  ? "bg-blue-600 text-white"
                  : "bg-slate-50 text-slate-500"
              }`}
            >
              {shortName(sectionTitles[sIdx])}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-sm font-medium text-slate-600 tabular-nums w-10 text-right">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
