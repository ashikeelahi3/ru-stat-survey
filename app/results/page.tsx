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
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
        <p className="text-base text-slate-400">Results not found.</p>
      </div>
    );
  }

  const pssInterp  = interpretPss(pssScore);
  const pfasInterp = interpretPfas(pfasScore);

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header banner */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 px-4 sm:px-5 pt-12 sm:pt-16 pb-10 sm:pb-12 border-b border-slate-700">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 mb-4">
            <svg className="w-4 h-4 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-bold tracking-wide text-teal-400 uppercase">Survey Complete</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
            Your Results
          </h1>
          <p className="text-base sm:text-lg text-slate-400">
            আপনার ফলাফল · <span className="text-slate-300 font-semibold">Version {version}</span>
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-5 pt-8 sm:pt-10 pb-16 flex flex-col gap-6">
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

        <div className="flex justify-center sm:justify-end mt-2">
          <ShareButton />
        </div>

        <ScaleRationale />

        <div className="flex items-center justify-center gap-2 mt-4 pb-safe-bottom">
          <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
          </svg>
          <p className="text-sm text-slate-500 font-medium">
            Department of Statistics, Rajshahi University
          </p>
        </div>
      </div>
    </div>
  );
}
