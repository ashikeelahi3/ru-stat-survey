import type { Interpretation } from "@/lib/scoring/interpret";

interface ScoreCardProps {
  titleEn: string;
  titleBn: string;
  score: number;
  min: number;
  max: number;
  interpretation: Interpretation;
}

const BAND_STYLES: Record<string, { bar: string; badge: string; text: string; bg: string }> = {
  Low:      { bar: "bg-gradient-to-r from-emerald-500 to-emerald-600", badge: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20", text: "text-emerald-300", bg: "bg-emerald-950/30 border border-emerald-800/30" },
  Moderate: { bar: "bg-gradient-to-r from-amber-500 to-amber-600",   badge: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20",       text: "text-amber-300",  bg: "bg-amber-950/30 border border-amber-800/30"   },
  High:     { bar: "bg-gradient-to-r from-rose-500 to-rose-600",    badge: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20",           text: "text-rose-300",   bg: "bg-rose-950/30 border border-rose-800/30"    },
};

export default function ScoreCard({ titleEn, titleBn, score, min, max, interpretation }: ScoreCardProps) {
  const pct = Math.round(((score - min) / (max - min)) * 100);
  const style = BAND_STYLES[interpretation.label] ?? BAND_STYLES.Moderate;

  return (
    <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-xl px-5 sm:px-6 py-5 sm:py-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg sm:text-xl font-bold text-slate-100">{titleEn}</p>
          <p className="text-sm sm:text-base text-slate-400 mt-1">{titleBn}</p>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className="text-4xl sm:text-5xl font-black text-slate-100 leading-none">
            {score} <span className="text-lg sm:text-xl font-medium text-slate-500">/ {max}</span>
          </span>
          <span className={`text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full ${style.badge}`}>
            {interpretation.label}
          </span>
        </div>
      </div>

      {/* Bar */}
      <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${style.bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs sm:text-sm text-slate-500 font-semibold -mt-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>

      {/* Interpretation */}
      <div className={`${style.bg} rounded-xl px-4 py-3.5`}>
        <p className={`text-sm sm:text-base leading-relaxed font-medium ${style.text}`}>{interpretation.description}</p>
      </div>
    </div>
  );
}
