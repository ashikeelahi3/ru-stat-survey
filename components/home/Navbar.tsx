'use client';

import Link from 'next/link';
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
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 lg:px-12 py-3 sm:py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "border-b border-transparent bg-transparent"
      }`}
    >
      <Link
        href="/"
        className="font-mono-dm text-xs sm:text-sm tracking-widest uppercase text-teal-400 font-semibold"
      >
        RU · Statistics
      </Link>

      <ul className="hidden md:flex items-center gap-8 lg:gap-12">
        <li>
          <Link
            href="#about"
            className="text-sm sm:text-base font-medium text-slate-300 transition-colors hover:text-teal-400"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="#how"
            className="text-sm sm:text-base font-medium text-slate-300 transition-colors hover:text-teal-400"
          >
            How it works
          </Link>
        </li>
        <li>
          <Link
            href="https://ashikeelahi3.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm sm:text-base font-medium text-slate-300 transition-colors hover:text-teal-400"
          >
            About the researcher
          </Link>
        </li>
      </ul>

      <Link
        href="/survey"
        className="font-mono-dm text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-teal-600 px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg transition-opacity hover:opacity-85"
      >
        Participate
      </Link>
    </nav>
  );
}
