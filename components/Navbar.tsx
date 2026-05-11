'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = `text-sm font-medium transition ${
    scrolled
      ? 'text-slate-700 hover:text-slate-900'
      : 'text-white/90 hover:text-white drop-shadow'
  }`;

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'nav-glass py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Dinja Studio"
              className={`h-10 w-auto transition-all duration-500 ${
                scrolled ? '' : 'brightness-0 invert'
              }`}
            />
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className={linkClass}>About</a>
            <a href="#services" className={linkClass}>Services</a>
            <a href="#work" className={linkClass}>Work</a>
            <a href="#process" className={linkClass}>Process</a>
            <a href="#contact" className="btn-primary text-sm py-2.5 px-5">
              Get a Quote
            </a>
          </div>
          <div
            className={`hamburger md:hidden ${menuOpen ? 'active' : ''} ${scrolled ? '' : 'hamburger-light'}`}
            id="burger"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div
        className={`mob-drawer ${menuOpen ? 'open' : ''}`}
        id="mobMenu"
        onClick={() => setMenuOpen(false)}
      >
        <a href="#about" className="mob-link" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#services" className="mob-link" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#work" className="mob-link" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#process" className="mob-link" onClick={() => setMenuOpen(false)}>Process</a>
        <a href="#contact" className="mob-link" onClick={() => setMenuOpen(false)}>Contact</a>
        <a
          href="https://wa.me/917597676766"
          target="_blank"
          className="btn-white mt-4"
          rel="noopener noreferrer"
        >
          Chat on WhatsApp
        </a>
      </div>
    </>
  );
}
