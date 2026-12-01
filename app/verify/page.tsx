'use client';

import { useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import { Check } from 'lucide-react';
import { colors } from '@/lib/siteConfig';
import Logo from '@/app/components/Logo';

const MISSING_DESTINATION = 'Invalid verification link. Destination is missing.';

function VerifyPageContent() {
  const searchParams = useSearchParams();
  // Phone starts from the ?phone query param (if present).
  const [phone, setPhone] = useState<string>(() => searchParams.get('phone') ?? '');
  const [isRedirecting, setIsRedirecting] = useState(false);

  const destination = searchParams.get('destination');
  const hasDestination = Boolean(destination && destination.trim());

  const handleVerify = () => {
    if (!destination || !hasDestination) return;
    setIsRedirecting(true);

    // Carry over every query param except "phone".
    const params = new URLSearchParams();
    searchParams.forEach((value, key) => {
      if (key !== 'phone') params.append(key, value);
    });
    const qs = params.toString();
    window.location.href = qs ? `${destination}?${qs}` : destination;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10" style={{ background: colors.ivory }}>
      <div className="w-full max-w-md">
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: '#fff', border: `1px solid ${colors.border}`, boxShadow: '0 4px 24px rgba(6,78,59,0.08)' }}
        >
          <div className="h-1 w-full" style={{ background: colors.accent }} />

          <div className="p-8 sm:p-10 text-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: colors.primary }}
            >
              <Check className="w-8 h-8 text-white" strokeWidth={3} />
            </div>

            <h1 className="text-2xl font-bold mb-6" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>
              Validate your number.
            </h1>

            {!hasDestination ? (
              <p
                role="alert"
                className="text-sm font-medium rounded-lg p-3 text-red-800"
                style={{ background: '#fef2f2', border: '1px solid #fecaca' }}
              >
                {MISSING_DESTINATION}
              </p>
            ) : (
              <>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  aria-label="Phone number"
                  className="w-full rounded-xl text-xl font-semibold text-center outline-none mb-6"
                  style={{
                    background: colors.ivory,
                    color: colors.primary,
                    border: `2px solid ${colors.border}`,
                    padding: '14px 16px',
                    letterSpacing: '0.05em',
                  }}
                />
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={isRedirecting}
                  className="w-full py-4 rounded-xl text-base font-semibold text-white transition-all"
                  style={{
                    background: colors.accent,
                    cursor: isRedirecting ? 'not-allowed' : 'pointer',
                    opacity: isRedirecting ? 0.8 : 1,
                  }}
                >
                  {isRedirecting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Redirecting...
                    </span>
                  ) : (
                    'Verify'
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Logo size={28} />
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ background: colors.ivory }}>
          <div
            className="w-12 h-12 rounded-full border-2 border-transparent animate-spin"
            style={{ borderTopColor: colors.primary, borderRightColor: colors.accent }}
          />
        </div>
      }
    >
      <VerifyPageContent />
    </Suspense>
  );
}
