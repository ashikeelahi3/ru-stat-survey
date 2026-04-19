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
  Low:      { bar: "bg-emerald-400", badge: "bg-emerald-50 text-emerald-700 ring-emerald-200", text: "text-emerald-800", bg: "bg-emerald-50" },
  Moderate: { bar: "bg-amber-400",   badge: "bg-amber-50 text-amber-700 ring-amber-200",       text: "text-amber-800",  bg: "bg-amber-50"   },
  High:     { bar: "bg-rose-400",    badge: "bg-rose-50 text-rose-700 ring-rose-200",           text: "text-rose-800",   bg: "bg-rose-50"    },
};

export default function ScoreCard({ titleEn, titleBn, score, min, max, interpretation }: ScoreCardProps) {
  const pct = Math.round(((score - min) / (max - min)) * 100);
  const style = BAND_STYLES[interpretation.label] ?? BAND_STYLES.Moderate;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-slate-900">{titleEn}</p>
          <p className="text-base text-slate-500 mt-0.5">{titleBn}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <span className="text-3xl font-black text-slate-900 leading-none">
            {score} <span className="text-base font-medium text-slate-400">/ {max}</span>
          </span>
          <span className={`text-sm font-bold px-2.5 py-1 rounded-full ring-1 ${style.badge}`}>
            {interpretation.label}
          </span>
        </div>
      </div>

      {/* Bar */}
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${style.bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-sm text-slate-400 font-medium -mt-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>

      {/* Interpretation */}
      <div className={`${style.bg} rounded-xl px-4 py-3`}>
        <p className={`text-sm leading-relaxed font-medium ${style.text}`}>{interpretation.description}</p>
      </div>
    </div>
  );
}
