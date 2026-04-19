import { interpretPfas, interpretPss } from "@/lib/scoring/interpret";
import ScoreCard from "@/components/results/ScoreCard";
import ScaleRationale from "@/components/results/ScaleRationale";
import ShareButton from "@/components/results/ShareButton";

interface Props {
  searchParams: Promise<{ pss?: string; pfas?: string; version?: string; id?: string }>;
}

export default async function ResultsPage({ searchParams }: Props) {
  const params = await searchParams;

  const pssScore  = params.pss  ? Number(params.pss)  : null;
  const pfasScore = params.pfas ? Number(params.pfas) : null;
  const version   = (params.version ?? "A") as "A" | "B";

  if (pssScore == null || pfasScore == null || isNaN(pssScore) || isNaN(pfasScore)) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <p className="text-base text-slate-500">Results not found.</p>
      </div>
    );
  }

  const pssInterp  = interpretPss(pssScore);
  const pfasInterp = interpretPfas(pfasScore);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header banner */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 px-5 pt-10 pb-8">
        <p className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-2">Survey Complete</p>
        <h1 className="text-3xl font-extrabold text-white leading-snug">Your Results</h1>
        <p className="text-base text-slate-400 mt-1">
          আপনার ফলাফল · <span className="text-slate-300 font-medium">Version {version}</span>
        </p>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-5 pb-16 flex flex-col gap-4">
        <ScoreCard
          titleEn="Perceived Stress Scale (PSS-10)"
          titleBn="অনুভূত চাপ পরিমাপ"
          score={pssScore}
          min={0}
          max={40}
          interpretation={pssInterp}
        />
        <ScoreCard
          titleEn="Financial Anxiety Scale (PFAS)"
          titleBn="আর্থিক উদ্বেগ পরিমাপ"
          score={pfasScore}
          min={7}
          max={49}
          interpretation={pfasInterp}
        />

        <div className="flex justify-end">
          <ShareButton />
        </div>

        <ScaleRationale />

        <p className="text-center text-xs text-slate-400 mt-2 pb-safe-bottom">
          Department of Statistics, Rajshahi University
        </p>
      </div>
    </div>
  );
}
