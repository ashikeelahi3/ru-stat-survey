'use client';

export function CTASection() {
  return (
    <section
      style={{
        padding: '7rem 3rem',
        borderTop: '1px solid var(--rule)',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.3)',
      }}
    >
      <div style={{ maxWidth: '38rem', margin: '0 auto' }}>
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
            fontSize: '2.4rem',
            fontWeight: 700,
            lineHeight: 1.1,
            color: 'var(--ink)',
            marginBottom: '1.25rem',
          }}
        >
          Ready to participate?
        </h2>
        <p
          style={{
            fontSize: '0.95rem',
            lineHeight: 1.8,
            color: 'var(--ink-mid)',
            fontWeight: 300,
            marginBottom: '2.5rem',
          }}
        >
          Takes about 8 minutes. No login needed. You'll see your personal
          results as soon as you finish.
        </p>
        <a
          href="/survey"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '1rem 2.25rem',
            borderRadius: '14px',
            background: 'var(--teal)',
            color: 'white',
            fontSize: '0.95rem',
            fontWeight: 600,
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'opacity 0.2s, transform 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.88';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'none';
          }}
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
        <div
          style={{
            marginTop: '1.5rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
          }}
        >
          {['Anonymous', 'Confidential', '~8 minutes', 'No login'].map(
            (tag) => (
              <span
                key={tag}
                className="font-mono-dm"
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-light)',
                }}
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
