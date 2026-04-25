'use client';

export function Footer() {
  return (
    <footer className="py-6 sm:py-8 px-4 sm:px-8 lg:px-12 border-t border-slate-700 flex flex-col sm:flex-row items-center sm:items-center justify-between flex-wrap gap-4">
      <div className="text-center sm:text-left">
        <p className="font-mono-dm text-xs tracking-[0.15em] uppercase text-slate-400">
          Department of Statistics · Rajshahi University
        </p>
        <p className="font-mono-dm text-xs tracking-[0.1em] text-slate-600 mt-1">
          4th year undergraduate research · 2024–25
        </p>
      </div>
      <div className="flex gap-4 sm:gap-6">
        <a
          href="https://ashikeelahi3.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="ul-link font-mono-dm text-xs tracking-[0.12em] uppercase text-slate-400 no-underline"
        >
          About the researcher
        </a>
        <a
          href="/admin"
          className="ul-link font-mono-dm text-xs tracking-[0.12em] uppercase text-slate-400 no-underline"
        >
          Admin
        </a>
      </div>
    </footer>
  );
}
