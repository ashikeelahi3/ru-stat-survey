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
    <section
      id="how"
      style={{ padding: '6rem 3rem', borderTop: '1px solid var(--rule)' }}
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
            marginBottom: '3rem',
          }}
        >
          How it works
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
          }}
        >
          {steps.map((step, i) => (
            <div key={i} style={{ position: 'relative' }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '1.4rem',
                    left: 'calc(100% - 0.5rem)',
                    width: 'calc(100% - 1rem)',
                    height: '1px',
                    background: 'var(--rule)',
                    zIndex: 0,
                  }}
                />
              )}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div
                  className="font-playfair"
                  style={{
                    width: '2.75rem',
                    height: '2.75rem',
                    borderRadius: '50%',
                    border: '1.5px solid var(--teal-border)',
                    background: 'var(--teal-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: 'var(--teal)',
                    marginBottom: '1.25rem',
                  }}
                >
                  {i + 1}
                </div>
                <h3
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: 'var(--ink)',
                    marginBottom: '0.6rem',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.84rem',
                    lineHeight: 1.7,
                    color: 'var(--ink-light)',
                    fontWeight: 300,
                  }}
                >
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* After completion note */}
        <div
          style={{
            marginTop: '3rem',
            padding: '1.25rem 1.5rem',
            borderRadius: '12px',
            border: '1px solid var(--rule)',
            background: 'var(--surface)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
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
              marginTop: '0.15rem',
            }}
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
          <p
            style={{
              fontSize: '0.84rem',
              lineHeight: 1.65,
              color: 'var(--ink-mid)',
              fontWeight: 300,
            }}
          >
            After submitting, you'll receive your personal{' '}
            <strong style={{ fontWeight: 600, color: 'var(--ink)' }}>
              stress score
            </strong>{' '}
            and{' '}
            <strong style={{ fontWeight: 600, color: 'var(--ink)' }}>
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
