'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { colors } from '@/lib/siteConfig';
import Logo from './Logo';

const NAV_LINKS = [
  { href: '/product', label: 'Product' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50"
      style={{ background: '#fff', borderBottom: `1px solid ${colors.border}` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Logo onClick={() => setOpen(false)} />

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium transition-opacity hover:opacity-70"
                style={{ color: colors.primary }}
              >
                {l.label}
              </Link>
            ))}
            <div className="w-px h-5" style={{ background: colors.border }} />
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold"
              style={{ border: `2px solid ${colors.primary}`, color: colors.primary }}
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
              style={{ background: colors.accent }}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            style={{ color: colors.primary }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-5 pt-2" style={{ borderTop: `1px solid ${colors.border}`, background: '#fff' }}>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium"
                style={{ color: colors.primary }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3 mt-3">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="px-5 py-3 rounded-lg text-sm font-semibold text-center"
              style={{ border: `2px solid ${colors.primary}`, color: colors.primary }}
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="px-5 py-3 rounded-lg text-sm font-semibold text-center text-white"
              style={{ background: colors.accent }}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
