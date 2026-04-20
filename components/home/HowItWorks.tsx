'use client';

const steps = [
  {
    n: '01',
    title: 'Fill in your details',
    body: 'A short form — name, department, year, and a few background questions. Takes under a minute.',
  },
  {
    n: '02',
    title: 'Answer the questionnaire',
    body: 'Three sections of straightforward questions. Each question appears in English with a Bengali translation.',
  },
  {
    n: '03',
    title: 'See your results',
    body: `After submitting, you'll immediately see your personal stress and financial anxiety scores with a plain-language interpretation.`,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-700">
      <div className="max-w-[56rem] mx-auto">
        <div className="ornament-rule">
          <span className="font-mono-dm text-sm tracking-[0.2em] text-teal-400">
            ◆
          </span>
        </div>
        <h2 className="font-playfair text-[1.5rem] sm:text-[1.85rem] font-semibold leading-[1.2] text-slate-100 italic text-center mb-8 sm:mb-12">
          How it works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden sm:block absolute top-[1.4rem] left-[calc(100%-0.5rem)] w-[calc(100%-1rem)] h-px bg-slate-700 z-0" />
              )}
              <div className="relative z-10">
                <div className="font-playfair w-11 h-11 rounded-full border-[1.5px] border-teal-700 bg-teal-950/50 flex items-center justify-center text-[0.95rem] font-bold text-teal-400 mb-5">
                  {i + 1}
                </div>
                <h3 className="text-base font-semibold text-slate-100 mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm leading-[1.7] text-slate-400 font-light">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* After completion note */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-5 rounded-xl border border-slate-700 bg-slate-800/50 flex items-start gap-3">
          <svg
            width="16"
            height="16"
            fill="none"
            viewBox="0 0 16 16"
            className="text-teal-400 shrink-0 mt-1"
          >
            <path
              d="M13.5 8A5.5 5.5 0 112.5 8a5.5 5.5 0 0111 0z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M5.5 8.5l2 2 3-4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-sm leading-[1.65] text-slate-300 font-light">
            After submitting, you'll receive your personal{' '}
            <strong className="font-semibold text-slate-100">
              stress score
            </strong>{' '}
            and{' '}
            <strong className="font-semibold text-slate-100">
              financial anxiety score
            </strong>{' '}
            immediately, along with a plain-language interpretation of what each
            score means.
          </p>
        </div>
      </div>
    </section>
  );
}
