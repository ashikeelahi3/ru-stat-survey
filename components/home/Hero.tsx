'use client';

export function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '8rem 3rem 5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Faint horizontal grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: 'linear-gradient(var(--rule) 1px, transparent 1px)',
          backgroundSize: '100% 88px',
          opacity: 0.3,
        }}
      />

      {/* Large decorative letter */}
      <div
        className="font-playfair"
        style={{
          position: 'absolute',
          right: '-2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 'clamp(18rem, 28vw, 34rem)',
          fontWeight: 700,
          lineHeight: 1,
          color: 'var(--teal)',
          opacity: 0.04,
          pointerEvents: 'none',
          userSelect: 'none',
          letterSpacing: '-0.05em',
        }}
      >
        S
      </div>

      <div style={{ position: 'relative', maxWidth: '56rem' }}>
        {/* Eyebrow */}
        <div
          className="reveal d0"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <span
            className="font-mono-dm"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--teal)',
            }}
          >
            Research Study · 2024–25
          </span>
          <div style={{ flex: 1, height: '1px', background: 'var(--rule)' }} />
          <span
            className="font-mono-dm"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--ink-light)',
            }}
          >
            Rajshahi University
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-playfair reveal d1"
          style={{
            fontSize: 'clamp(2.6rem, 5.5vw, 5.2rem)',
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
          }}
        >
          Financial Anxiety
          <br />
          <span style={{ fontStyle: 'italic', color: 'var(--teal)' }}>
            &amp; Stress
          </span>
          <br />
          Among University
          <br />
          Students
        </h1>

        {/* Subtitle */}
        <p
          className="reveal d2"
          style={{
            marginTop: '1.75rem',
            maxWidth: '38rem',
            fontSize: '1.05rem',
            lineHeight: 1.8,
            color: 'var(--ink-mid)',
            fontWeight: 300,
          }}
        >
          A short bilingual survey (English &amp; Bengali) exploring how
          financial concerns and stress interact in the lives of university
          students. Your participation directly contributes to ongoing academic
          research.
        </p>

        {/* Confidentiality badge */}
        <div
          className="reveal d3"
          style={{
            marginTop: '2rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.6rem 1rem',
            borderRadius: '10px',
            border: '1px solid var(--teal-border)',
            background: 'var(--teal-light)',
          }}
        >
          <svg
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 14 14"
            style={{ color: 'var(--teal)', flexShrink: 0 }}
          >
            <path
              d="M7 1C4.8 1 3 2.8 3 5v.75H2.5A.75.75 0 001.75 6.5v5.75c0 .414.336.75.75.75h9a.75.75 0 00.75-.75V6.5a.75.75 0 00-.75-.75H11V5c0-2.2-1.8-4-4-4zm2.5 4.75H4.5V5a2.5 2.5 0 015 0v.75z"
              fill="currentColor"
            />
          </svg>
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--teal)',
              lineHeight: 1.5,
            }}
          >
            Responses are completely confidential and used for research purposes
            only
          </span>
        </div>

        {/* CTA row */}
        <div
          className="reveal d4"
          style={{
            marginTop: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="/survey"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.85rem 1.75rem',
              borderRadius: '12px',
              background: 'var(--teal)',
              color: 'white',
              fontSize: '0.9rem',
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'opacity 0.2s, transform 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '0.88';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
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
            className="ul-link"
            style={{
              fontSize: '0.88rem',
              color: 'var(--ink-mid)',
              fontWeight: 300,
              textDecoration: 'none',
            }}
          >
            Learn more about the study
          </a>
        </div>
      </div>

      {/* Scroll nudge */}
      <div
        className="nudge"
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--rule)',
        }}
      >
        <span
          className="font-mono-dm"
          style={{
            fontSize: '0.55rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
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
