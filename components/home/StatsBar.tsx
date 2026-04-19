'use client';

const stats = [
  { value: '22', label: 'Questions', sub: 'across 3 short sections' },
  { value: '~8', label: 'Minutes', sub: 'estimated completion time' },
  { value: '2', label: 'Scales', sub: 'PSS-10 · Financial Anxiety' },
  { value: '100%', label: 'Anonymous', sub: 'no account required' },
];

export function StatsBar() {
  return (
    <section
      style={{
        borderTop: '1px solid var(--rule)',
        borderBottom: '1px solid var(--rule)',
        padding: '3rem',
      }}
    >
      <div
        style={{
          maxWidth: '56rem',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            className="lift"
            style={{
              padding: '1.5rem',
              borderRadius: '16px',
              border: '1px solid var(--rule)',
              background: 'var(--surface)',
              textAlign: 'center',
            }}
          >
            <div
              className="font-playfair"
              style={{
                fontSize: '2.4rem',
                fontWeight: 700,
                color: 'var(--teal)',
                lineHeight: 1,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--ink)',
                marginTop: '0.4rem',
              }}
            >
              {s.label}
            </div>
            <div
              className="font-mono-dm"
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.08em',
                color: 'var(--ink-light)',
                marginTop: '0.2rem',
              }}
            >
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
