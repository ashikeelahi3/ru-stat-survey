'use client';

import { useState, useEffect } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav
      className={scrolled ? 'nav-scrolled' : ''}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '1rem 3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid transparent',
        background: 'transparent',
        transition: 'background 0.3s, border-color 0.3s',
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
        RU · Statistics
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <a
          href="#about"
          className="ul-link font-mono-dm"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink-light)',
          }}
        >
          About
        </a>
        <a
          href="#how"
          className="ul-link font-mono-dm"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink-light)',
          }}
        >
          How it works
        </a>
        <a
          href="/survey"
          style={{
            fontSize: '0.72rem',
            fontFamily: "'DM Mono', monospace",
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'white',
            background: 'var(--teal)',
            padding: '0.5rem 1.1rem',
            borderRadius: '8px',
            transition: 'opacity 0.2s',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          Participate
        </a>
      </div>
    </nav>
  );
}
