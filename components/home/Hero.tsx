'use client';

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-16 sm:pb-20 relative overflow-hidden">
      {/* Faint horizontal grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{
        backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px)',
        backgroundSize: '100% 88px',
      }} />

      {/* Large decorative letter */}
      <div
        className="font-playfair absolute right-[-2rem] top-1/2 -translate-y-1/2 text-[clamp(12rem,28vw,34rem)] font-bold leading-none text-teal-500 opacity-[0.04] pointer-events-none select-none tracking-[-0.05em]"
      >
        S
      </div>

      <div className="relative max-w-[56rem]">
        {/* Eyebrow */}
        <div className="reveal d0 flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <span className="font-mono-dm text-xs sm:text-sm tracking-[0.2em] uppercase text-teal-400">
            Research Study · 2024–25
          </span>
          <div className="flex-1 h-px bg-slate-700" />
          <span className="font-mono-dm text-xs sm:text-sm tracking-[0.15em] uppercase text-slate-400 hidden sm:inline">
            Rajshahi University
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-playfair reveal d1 text-[clamp(1.75rem,7vw,5.2rem)] font-bold leading-[1.1] tracking-[-0.02em] text-slate-100">
          Financial Anxiety
          <br />
          <span className="italic text-teal-400">&amp; Stress</span>
          <br />
          Among University
          <br />
          Students
        </h1>

        {/* Subtitle */}
        <p className="reveal d2 mt-5 sm:mt-7 max-w-[38rem] text-base sm:text-lg leading-[1.8] text-slate-300 font-light">
          A short bilingual survey (English &amp; Bengali) exploring how
          financial concerns and stress interact in the lives of university
          students. Your participation directly contributes to ongoing academic
          research.
        </p>

        {/* Confidentiality badge */}
        <div className="reveal d3 mt-6 sm:mt-8 inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-[10px] border border-teal-800 bg-teal-950/50">
          <svg
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 14 14"
            className="text-teal-400 shrink-0"
          >
            <path
              d="M7 1C4.8 1 3 2.8 3 5v.75H2.5A.75.75 0 001.75 6.5v5.75c0 .414.336.75.75.75h9a.75.75 0 00.75-.75V6.5a.75.75 0 00-.75-.75H11V5c0-2.2-1.8-4-4-4zm2.5 4.75H4.5V5a2.5 2.5 0 015 0v.75z"
              fill="currentColor"
            />
          </svg>
          <span className="text-xs sm:text-sm text-teal-300 leading-[1.5]">
            Responses are completely confidential and used for research purposes only
          </span>
        </div>

        {/* CTA row */}
        <div className="reveal d4 mt-8 sm:mt-10 flex items-center gap-4 sm:gap-6 flex-wrap">
          <a
            href="/survey"
            className="inline-flex items-center gap-2 sm:gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg sm:rounded-xl bg-teal-600 text-white text-sm sm:text-base font-semibold no-underline tracking-[0.01em] transition-all hover:opacity-90 hover:-translate-y-px"
          >
            Take the survey
            <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path
                d="M2 7h10M7 2l5 5-5 5"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#about"
            className="ul-link text-sm sm:text-base text-slate-300 font-light no-underline"
          >
            Learn more about the study
          </a>
        </div>
      </div>

      {/* Scroll nudge */}
      <div className="nudge absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600">
        <span className="font-mono-dm text-xs tracking-[0.2em] uppercase">
          scroll
        </span>
        <svg width="12" height="16" fill="none">
          <path
            d="M6 1v12M1 9l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
