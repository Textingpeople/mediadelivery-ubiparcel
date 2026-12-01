'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { colors } from '@/lib/siteConfig';
import Logo from '@/app/components/Logo';

const inputStyle = {
  background: '#fff',
  border: `1px solid ${colors.border}`,
  color: colors.text,
  width: '100%',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '14px',
  outline: 'none',
};
const labelStyle = {
  color: colors.muted,
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [sent, setSent] = useState(false);

  // Nothing is persisted client-side and there is no redirect; the form only shows a confirmation.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ background: colors.ivory }}>
      <div className="w-full max-w-md">

        <div className="rounded-2xl overflow-hidden" style={{ background: '#fff', border: `1px solid ${colors.border}`, boxShadow: '0 4px 24px rgba(6,78,59,0.08)' }}>
          <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})` }} />

          <div className="p-8 sm:p-10">
            <div className="flex justify-center mb-8">
              <Logo />
            </div>

            {sent ? (
              <div className="text-center py-2" role="status">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: colors.accentBg }}>
                  <Mail className="w-8 h-8" style={{ color: colors.accent }} />
                </div>
                <h1 className="text-2xl font-bold mb-2" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>Check your email</h1>
                <p className="text-sm leading-relaxed" style={{ color: colors.text }}>
                  Check your email — we sent a secure sign-in link to <strong>{email}</strong>.
                </p>
              </div>
            ) : (
              <>
                <h1 className="text-2xl font-bold mb-1 text-center" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>Welcome back</h1>
                <p className="text-sm mb-8 text-center" style={{ color: colors.muted }}>Sign in to access your concierge portal.</p>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="email" className="block mb-1.5" style={labelStyle}>Work Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="companyId" className="block mb-1.5" style={labelStyle}>Company ID</label>
                    <input
                      id="companyId"
                      type="text"
                      required
                      value={companyId}
                      onChange={e => setCompanyId(e.target.value)}
                      placeholder="e.g. ACME-2026"
                      style={inputStyle}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2"
                    style={{ background: colors.accent }}
                  >
                    Email me a sign-in link
                  </button>
                </form>

                <div className="mt-6 pt-6 text-center" style={{ borderTop: `1px solid ${colors.border}` }}>
                  <p className="text-sm" style={{ color: colors.muted }}>
                    New here?{' '}
                    <Link href="/signup" className="font-semibold underline" style={{ color: colors.accent }}>
                      Create your account
                    </Link>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: colors.muted }}>
          <Link href="/" className="hover:underline">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}
