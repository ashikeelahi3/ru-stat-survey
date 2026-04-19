'use client';

export function AboutSection() {
  return (
    <section id="about" style={{ padding: '6rem 3rem' }}>
      <div
        style={{
          maxWidth: '56rem',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: '4rem',
          alignItems: 'start',
        }}
      >
        {/* Left */}
        <div>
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
            }}
          >
            About the study
          </h2>
          <p
            style={{
              marginTop: '1rem',
              fontSize: '0.8rem',
              lineHeight: 1.7,
              color: 'var(--ink-light)',
              fontWeight: 300,
            }}
          >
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
        <div
          style={{
            fontSize: '1rem',
            lineHeight: 1.85,
            color: 'var(--ink-mid)',
            fontWeight: 300,
          }}
        >
          <p>
            Financial pressures and psychological stress are closely intertwined
            for university students — yet how they influence each other remains
            underexplored in the Bangladeshi academic context. This study
            investigates the relationship between{' '}
            <strong style={{ fontWeight: 600, color: 'var(--ink)' }}>
              financial anxiety
            </strong>{' '}
            and{' '}
            <strong style={{ fontWeight: 600, color: 'var(--ink)' }}>
              perceived stress
            </strong>{' '}
            among students at Rajshahi University.
          </p>
          <p style={{ marginTop: '1.25rem' }}>
            By completing this short questionnaire, you help build a clearer
            picture of student wellbeing. Results will be used exclusively for
            academic research and may contribute to future student support
            initiatives.
          </p>
          <p style={{ marginTop: '1.25rem' }}>
            Participation is entirely voluntary. You may stop at any time. No
            personally identifying information beyond basic academic details is
            collected.
          </p>

          {/* Dept note */}
          <div
            style={{
              marginTop: '2rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              padding: '0.9rem 1.1rem',
              borderRadius: '10px',
              border: '1px solid var(--teal-border)',
              background: 'var(--teal-light)',
            }}
          >
            <svg
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
              style={{
                color: 'var(--teal)',
                flexShrink: 0,
                marginTop: '0.1rem',
              }}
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
            <p
              style={{
                fontSize: '0.82rem',
                color: 'var(--teal)',
                lineHeight: 1.6,
              }}
            >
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
