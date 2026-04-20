'use client';

const stats = [
  { value: '22', label: 'Questions', sub: 'across 3 short sections' },
  { value: '~8', label: 'Minutes', sub: 'estimated completion time' },
  { value: '2', label: 'Scales', sub: 'PSS-10 · Financial Anxiety' },
  { value: '100%', label: 'Anonymous', sub: 'no account required' },
];

export function StatsBar() {
  return (
    <section className="border-t border-b border-slate-700 py-8 sm:py-12 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[56rem] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="lift p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-700 bg-slate-800/50 text-center"
          >
            <div className="font-playfair text-[2rem] sm:text-[2.4rem] font-bold text-teal-400 leading-none">
              {s.value}
            </div>
            <div className="text-sm sm:text-base font-medium text-slate-100 mt-1.5">
              {s.label}
            </div>
            <div className="font-mono-dm text-[0.65rem] sm:text-xs tracking-[0.08em] text-slate-400 mt-0.5">
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
