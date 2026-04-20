'use client';

export function CTASection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 border-t border-slate-700 text-center bg-slate-900/30">
      <div className="max-w-[38rem] mx-auto">
        <div className="ornament-rule">
          <span className="font-mono-dm text-sm tracking-[0.2em] text-teal-400">
            ◆
          </span>
        </div>
        <h2 className="font-playfair text-[2rem] sm:text-[2.4rem] font-bold leading-[1.1] text-slate-100 mb-4 sm:mb-5">
          Ready to participate?
        </h2>
        <p className="text-sm sm:text-base leading-[1.8] text-slate-300 font-light mb-8 sm:mb-10">
          Takes about 8 minutes. No login needed. You'll see your personal
          results as soon as you finish.
        </p>
        <a
          href="/survey"
          className="inline-flex items-center gap-2 sm:gap-2.5 px-7 sm:px-9 py-3 sm:py-4 rounded-xl sm:rounded-[14px] bg-teal-600 text-white text-sm sm:text-base font-semibold no-underline tracking-[0.01em] transition-all hover:opacity-90 hover:-translate-y-0.5"
        >
          Start the survey
          <svg width="15" height="15" fill="none" viewBox="0 0 15 15">
            <path
              d="M2 7.5h11M8 2.5l5 5-5 5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <div className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-4 sm:gap-6">
          {['Anonymous', 'Confidential', '~8 minutes', 'No login'].map(
            (tag) => (
              <span
                key={tag}
                className="font-mono-dm text-xs tracking-[0.12em] uppercase text-slate-400"
              >
                {tag}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
