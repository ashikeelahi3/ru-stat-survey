'use client';

const scales = [
  {
    code: 'PSS-10',
    full: 'Perceived Stress Scale',
    author: 'Cohen, Kamarck & Mermelstein, 1983',
    items: '10 items · Scale 0–4',
    desc: 'A globally validated instrument measuring how often you have felt stressed, overwhelmed, or out of control over the past month.',
    accent: 'border-sky-700 bg-sky-900/30',
    badge: 'bg-sky-900/50 text-sky-300',
  },
  {
    code: 'Adapted FAS',
    full: 'Financial Anxiety Scale (adapted)',
    author: 'Adapted from Archuleta, Dale & Spann, 2013',
    items: '7 items · Scale 1–7',
    desc: 'Measures the degree to which financial concerns cause anxiety, tension, and worry in your day-to-day life.',
    accent: 'border-indigo-700 bg-indigo-900/30',
    badge: 'bg-indigo-900/50 text-indigo-300',
  },
];

export function ScalesSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-slate-900/40 border-t border-slate-700">
      <div className="max-w-[56rem] mx-auto">
        <div className="ornament-rule">
          <span className="font-mono-dm text-sm tracking-[0.2em] text-teal-400">
            ◆
          </span>
        </div>
        <h2 className="font-playfair text-[1.5rem] sm:text-[1.85rem] font-semibold leading-[1.2] text-slate-100 italic text-center mb-3">
          What you'll be asked
        </h2>
        <p className="text-center text-sm sm:text-base text-slate-400 font-light mb-8 sm:mb-12">
          Two validated academic scales, presented in English and Bengali
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {scales.map((s) => (
            <div
              key={s.code}
              className={`lift rounded-xl sm:rounded-2xl border p-5 sm:p-7 ${s.accent}`}
            >
              <span
                className={`font-mono-dm text-xs font-medium px-2.5 py-1 rounded-md tracking-[0.1em] ${s.badge}`}
              >
                {s.code}
              </span>
              <h3 className="font-playfair text-base sm:text-[1.15rem] font-semibold text-slate-100 leading-[1.25] mt-3 mb-1">
                {s.full}
              </h3>
              <p className="font-mono-dm text-xs text-slate-400 tracking-[0.08em] mb-4">
                {s.author}
              </p>
              <p className="font-mono-dm text-xs text-slate-400 tracking-[0.05em] mb-4">
                {s.items}
              </p>
              <p className="text-sm leading-[1.7] text-slate-300 font-light">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bilingual note */}
        <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 sm:gap-3 py-3 sm:py-4 px-4 sm:px-5 rounded-[10px] border border-slate-700 bg-slate-800/70">
          <span className="font-mono-dm text-xs font-medium py-1 px-2 rounded bg-slate-700 text-slate-300">
            EN
          </span>
          <span className="text-slate-600">+</span>
          <span className="font-mono-dm text-xs font-medium py-1 px-2 rounded bg-slate-700 text-slate-300">
            বাংলা
          </span>
          <p className="text-sm text-slate-300 font-light w-full sm:w-auto sm:flex-1 mt-2 sm:mt-0">
            Every question is shown in both English and Bengali. Answer in
            whichever language feels most natural.
          </p>
        </div>
      </div>
    </section>
  );
}
