"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Careers", href: "/category/career-survival" },
  { label: "Assessment", href: "/#assessment" },
  { label: "Resources", href: "/category/human-skills" },
  { label: "Blog", href: "/#blog" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-surface-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xl font-bold text-brand-blue tracking-tight">
              ReSkill
            </span>
            <span className="hidden sm:inline-block text-xs text-surface-400 border border-surface-200 rounded px-1.5 py-0.5 font-medium">
              Est. 2031
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-surface-800 hover:bg-surface-100 rounded transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link
              href="/#assessment"
              className="text-sm font-medium text-brand-blue hover:text-brand-dark transition-colors"
            >
              Check Your Risk
            </Link>
            <Link
              href="/#"
              className="px-4 py-2 bg-brand-blue text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors"
            >
              Get Started — Free
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded text-surface-600 hover:text-surface-800 hover:bg-surface-100"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-surface-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-surface-600 hover:text-surface-800 hover:bg-surface-100 rounded"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-surface-200 mt-2">
            <Link
              href="/#"
              className="block w-full text-center px-4 py-2.5 bg-brand-blue text-white text-sm font-semibold rounded-lg"
            >
              Get Started — Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
