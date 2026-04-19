export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;1,8..60,300&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --paper: #f5f2ec;
    --ink: #12110f;
    --ink-mid: #3d3a34;
    --ink-light: #8a8478;
    --teal: #1a6b5a;
    --teal-mid: #2d8a74;
    --teal-light: #e6f2ef;
    --teal-border: #b8d8d2;
    --rule: #d8d3c8;
    --surface: rgba(255,255,255,0.55);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--paper);
    color: var(--ink);
    font-family: 'Source Serif 4', Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }

  /* Subtle grain */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }

  /* Staggered reveal */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .reveal { opacity: 0; animation: fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) forwards; }
  .d0 { animation-delay: 0.05s; }
  .d1 { animation-delay: 0.18s; }
  .d2 { animation-delay: 0.32s; }
  .d3 { animation-delay: 0.46s; }
  .d4 { animation-delay: 0.60s; }
  .d5 { animation-delay: 0.74s; }
  .d6 { animation-delay: 0.88s; }

  .font-playfair { font-family: 'Playfair Display', Georgia, serif; }
  .font-mono-dm  { font-family: 'DM Mono', monospace; }

  /* Horizontal rule with ornament */
  .ornament-rule {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: var(--rule);
    margin-bottom: 1.5rem;
  }
  .ornament-rule::before,
  .ornament-rule::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--rule);
  }

  /* Scroll bounce */
  @keyframes nudge {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(5px); }
  }
  .nudge { animation: nudge 2s ease-in-out infinite; }

  /* Card hover lift */
  .lift {
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }
  .lift:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 28px rgba(18,17,15,0.08);
  }

  /* Underline link animation */
  .ul-link {
    position: relative;
    display: inline-block;
  }
  .ul-link::after {
    content: '';
    position: absolute;
    bottom: -1px; left: 0; right: 0;
    height: 1.5px;
    background: var(--teal);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s cubic-bezier(0.22,1,0.36,1);
  }
  .ul-link:hover::after { transform: scaleX(1); }

  /* Navbar blur */
  .nav-scrolled {
    border-bottom: 1px solid var(--rule) !important;
    background: rgba(245,242,236,0.92) !important;
    backdrop-filter: blur(10px);
  }
`;
