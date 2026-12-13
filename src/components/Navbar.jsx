import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Services', path: '/services' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Batch Maker', path: '/batch-maker' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-[#1A1B21]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* BRAND LOGO */}
        <Link to="/" className="flex items-center gap-3 shrink-0" onClick={() => setMenuOpen(false)}>
          <span
            className="w-9 h-9 rounded-md bg-[#D91E2A] text-white border-2 border-[#1A1B21] flex items-center justify-center font-mono text-xs font-bold"
            style={{ boxShadow: '2px 2px 0px #1A1B21' }}
          >
            UK
          </span>
          <span className="font-headline text-xl text-[#1A1B21] tracking-wide">
            UK <span className="text-[#D91E2A]">WEBS</span>
          </span>
        </Link>

        {/* DESKTOP PILL NAV */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 bg-[#F3F3FA] p-1 rounded-full border-2 border-[#1A1B21]"
        >
          {navLinks.map((link) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#D91E2A] text-white'
                    : 'text-[#1A1B21] hover:text-[#B10019]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA & MOBILE MENU TOGGLE */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#D91E2A] text-white border-2 border-[#1A1B21] text-xs sm:text-sm font-bold hover:-translate-y-0.5 transition-transform shrink-0"
            style={{ boxShadow: '2px 2px 0px #1A1B21' }}
          >
            <span>Launch Project</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_outward
            </span>
          </Link>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full bg-[#F3F3FA] border-2 border-[#1A1B21] flex items-center justify-center text-[#1A1B21]"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {menuOpen && (
        <div className="lg:hidden border-t-2 border-[#1A1B21] bg-white px-4 py-3 flex flex-wrap gap-2">
          {navLinks.map((link) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#1A1B21] ${
                  active
                    ? 'bg-[#D91E2A] text-white'
                    : 'bg-[#F3F3FA] text-[#1A1B21]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}