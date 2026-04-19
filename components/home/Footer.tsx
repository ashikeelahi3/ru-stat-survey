'use client';

export function Footer() {
  return (
    <footer
      style={{
        padding: '2rem 3rem',
        borderTop: '1px solid var(--rule)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}
    >
      <div>
        <p
          className="font-mono-dm"
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--ink-light)',
          }}
        >
          Department of Statistics · Rajshahi University
        </p>
        <p
          className="font-mono-dm"
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.1em',
            color: 'var(--rule)',
            marginTop: '0.25rem',
          }}
        >
          4th year undergraduate research · 2024–25
        </p>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <a
          href="/about"
          className="ul-link font-mono-dm"
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink-light)',
            textDecoration: 'none',
          }}
        >
          About the researcher
        </a>
        <a
          href="/admin"
          className="ul-link font-mono-dm"
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink-light)',
            textDecoration: 'none',
          }}
        >
          Admin
        </a>
      </div>
    </footer>
  );
}
