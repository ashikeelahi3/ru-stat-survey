'use client';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[56rem] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 items-start">
        {/* Left */}
        <div>
          <div className="ornament-rule">
            <span className="font-mono-dm text-sm tracking-[0.2em] text-teal-400">
              ◆
            </span>
          </div>
          <h2 className="font-playfair text-[1.5rem] sm:text-[1.85rem] font-semibold leading-[1.2] text-white italic">
            About the study
          </h2>
          <p className="mt-4 text-sm leading-[1.7] text-slate-200 font-light">
            <a 
              href="https://ashikeelahi3.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-teal-300 underline transition-colors"
            >
              Ashik E Elahi
            </a>
            <br />
            4th year undergraduate research
            <br />
            Dept. of Statistics
            <br />
            Rajshahi University
            <br />
            Academic year 2024–25
          </p>
        </div>

        {/* Right */}
        <div className="text-sm sm:text-base leading-[1.85] text-slate-100 font-light">
          <p>
            Financial pressures and psychological stress are closely intertwined
            for university students — yet how they influence each other remains
            underexplored in the Bangladeshi academic context. This study
            investigates the relationship between{' '}
            <strong className="font-semibold text-slate-100">
              financial anxiety
            </strong>{' '}
            and{' '}
            <strong className="font-semibold text-slate-100">
              perceived stress
            </strong>{' '}
            among students at Rajshahi University.
          </p>
          <p className="mt-5">
            By completing this short questionnaire, you help build a clearer
            picture of student wellbeing. Results will be used exclusively for
            academic research and may contribute to future student support
            initiatives.
          </p>
          <p className="mt-5">
            Participation is entirely voluntary. You may stop at any time. No
            personally identifying information beyond basic academic details is
            collected.
          </p>

          {/* Dept note */}
          <div className="mt-8 flex items-start gap-3 p-4 rounded-[10px] border border-teal-800 bg-teal-950/50">
            <svg
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
              className="text-teal-400 shrink-0 mt-0.5"
            >
              <circle
                cx="8"
                cy="8"
                r="7"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M8 5v4M8 11v.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <p className="text-sm text-teal-200 leading-[1.6]">
              All responses are completely confidential and will only be used
              for research purposes within the Department of Statistics,
              Rajshahi University.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
