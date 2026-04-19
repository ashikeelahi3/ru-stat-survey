'use client';

const scales = [
  {
    code: 'PSS-10',
    full: 'Perceived Stress Scale',
    author: 'Cohen, Kamarck & Mermelstein, 1983',
    items: '10 items · Scale 0–4',
    desc: 'A globally validated instrument measuring how often you have felt stressed, overwhelmed, or out of control over the past month.',
    accent: 'border-sky-200 bg-sky-50/60',
    badge: 'bg-sky-100 text-sky-700',
  },
  {
    code: 'PFAS',
    full: 'Personal Financial Anxiety Scale',
    author: 'Archuleta, Dale & Spann, 2013',
    items: '7 items · Scale 1–7',
    desc: 'Measures the degree to which financial concerns cause anxiety, tension, and worry in your day-to-day life.',
    accent: 'border-amber-200 bg-amber-50/60',
    badge: 'bg-amber-100 text-amber-700',
  },
];

export function ScalesSection() {
  return (
    <section
      style={{
        padding: '6rem 3rem',
        background: 'rgba(255,255,255,0.38)',
        borderTop: '1px solid var(--rule)',
      }}
    >
      <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
        <div className="ornament-rule">
          <span
            className="font-mono-dm"
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              color: 'var(--teal)',
            }}
          >
            ◆
          </span>
        </div>
        <h2
          className="font-playfair"
          style={{
            fontSize: '1.85rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: 'var(--ink)',
            fontStyle: 'italic',
            textAlign: 'center',
            marginBottom: '0.75rem',
          }}
        >
          What you'll be asked
        </h2>
        <p
          style={{
            textAlign: 'center',
            fontSize: '0.9rem',
            color: 'var(--ink-light)',
            fontWeight: 300,
            marginBottom: '3rem',
          }}
        >
          Two validated academic scales, presented in English and Bengali
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.5rem',
          }}
        >
          {scales.map((s) => (
            <div
              key={s.code}
              className={`lift rounded-2xl border p-7 ${s.accent}`}
            >
              <span
                className={`font-mono-dm text-xs font-medium px-2.5 py-1 rounded-md ${s.badge}`}
                style={{ fontSize: '0.65rem', letterSpacing: '0.1em' }}
              >
                {s.code}
              </span>
              <h3
                className="font-playfair"
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: 'var(--ink)',
                  lineHeight: 1.25,
                  marginTop: '0.75rem',
                  marginBottom: '0.3rem',
                }}
              >
                {s.full}
              </h3>
              <p
                className="font-mono-dm"
                style={{
                  fontSize: '0.6rem',
                  color: 'var(--ink-light)',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem',
                }}
              >
                {s.author}
              </p>
              <p
                className="font-mono-dm"
                style={{
                  fontSize: '0.68rem',
                  color: 'var(--ink-light)',
                  letterSpacing: '0.05em',
                  marginBottom: '1rem',
                }}
              >
                {s.items}
              </p>
              <p
                style={{
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                  color: 'var(--ink-mid)',
                  fontWeight: 300,
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bilingual note */}
        <div
          style={{
            marginTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.9rem 1.25rem',
            borderRadius: '10px',
            border: '1px solid var(--rule)',
            background: 'rgba(245,242,236,0.7)',
          }}
        >
          <span
            className="font-mono-dm"
            style={{
              fontSize: '0.68rem',
              fontWeight: 500,
              padding: '0.15rem 0.5rem',
              borderRadius: '4px',
              background: 'var(--rule)',
              color: 'var(--ink-mid)',
            }}
          >
            EN
          </span>
          <span style={{ color: 'var(--rule)' }}>+</span>
          <span
            className="font-mono-dm"
            style={{
              fontSize: '0.68rem',
              fontWeight: 500,
              padding: '0.15rem 0.5rem',
              borderRadius: '4px',
              background: 'var(--rule)',
              color: 'var(--ink-mid)',
            }}
          >
            বাংলা
          </span>
          <p
            style={{
              fontSize: '0.84rem',
              color: 'var(--ink-mid)',
              fontWeight: 300,
            }}
          >
            Every question is shown in both English and Bengali. Answer in
            whichever language feels most natural.
          </p>
        </div>
      </div>
    </section>
  );
}
