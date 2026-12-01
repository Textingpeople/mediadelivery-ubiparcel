'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { colors } from '@/lib/siteConfig';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

type Step = 1 | 2;

const VALID_COMPANY_ID = '1234';
const COMPANY_ID_ERROR = 'Invalid Company ID. Please check with your HR team and try again.';
const PHONE_ERROR = 'Enter a valid mobile number to receive texts.';
const TERMS_ERROR = 'Please agree to the Terms of Service and Privacy Policy to continue.';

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
const linkStyle = { color: colors.accent };

// 10 digits, or 11 digits with a leading US country code "1".
function isValidMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function LegalLinks() {
  return (
    <>
      <Link href="/terms" target="_blank" rel="noopener noreferrer" className="underline" style={linkStyle}>Terms of Service</Link>
      {' and '}
      <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="underline" style={linkStyle}>Privacy Policy</Link>
    </>
  );
}

function ConsentCheckbox({
  id, checked, onChange, title, children,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="mt-1 w-5 h-5 flex-shrink-0 cursor-pointer"
        style={{ accentColor: colors.accent }}
      />
      <label htmlFor={id} className="text-sm leading-relaxed cursor-pointer" style={{ color: colors.text }}>
        {title && <strong className="block mb-1" style={{ color: colors.primary }}>{title}</strong>}
        {children}
      </label>
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  const items = [{ n: 1, label: 'Your info' }, { n: 2, label: 'Preferences' }];
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {items.map((s, i) => (
        <div key={s.n} className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{
                background: step >= s.n ? colors.primary : '#f3f4f6',
                color: step >= s.n ? '#fff' : colors.muted,
                border: step === s.n ? `2px solid ${colors.accent}` : '2px solid transparent',
              }}
            >
              {step > s.n ? <CheckCircle2 className="w-4 h-4" /> : s.n}
            </div>
            <span className="text-xs mt-1" style={{ color: step >= s.n ? colors.primary : colors.muted }}>{s.label}</span>
          </div>
          {i < items.length - 1 && (
            <div className="w-10 h-px mb-4" style={{ background: step > s.n ? colors.accent : colors.border }} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function SignupPage() {
  const [step, setStep] = useState<Step>(1);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState({ fullName: '', workEmail: '', companyId: '' });
  const [prefs, setPrefs] = useState({
    phone: '',
    smsTransactional: false,
    smsPromotional: false,
    termsAccepted: false,
  });

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!info.fullName.trim() || !info.workEmail.trim() || !info.companyId.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (!isValidEmail(info.workEmail)) {
      setError('Please enter a valid work email.');
      return;
    }
    if (info.companyId.trim() !== VALID_COMPANY_ID) {
      setError(COMPANY_ID_ERROR);
      return;
    }
    setStep(2);
  };

  // Front-end only: nothing is stored or sent, and there is no redirect.
  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const wantsTexts = prefs.smsTransactional || prefs.smsPromotional;
    if (wantsTexts && !isValidMobile(prefs.phone)) {
      setError(PHONE_ERROR);
      return;
    }
    if (!prefs.termsAccepted) {
      setError(TERMS_ERROR);
      return;
    }
    setDone(true);
  };

  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.text }}>
      <Nav />

      <section className="py-12" style={{ background: '#fff', borderBottom: `1px solid ${colors.border}` }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>
            Create your Ubiparcel account
          </h1>
          <p className="text-lg" style={{ color: colors.muted }}>Your employer provides your Company ID.</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 py-10 pb-20">
        <div className="rounded-2xl overflow-hidden" style={{ background: '#fff', border: `1px solid ${colors.border}`, boxShadow: '0 4px 24px rgba(6,78,59,0.08)' }}>
          <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})` }} />

          <div className="p-6 sm:p-10">
            {done ? (
              <div className="text-center py-4" role="status">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: colors.accentBg }}>
                  <CheckCircle2 className="w-8 h-8" style={{ color: colors.accent }} />
                </div>
                <h2 className="text-xl font-bold mb-2" style={{ color: colors.primary }}>Request received</h2>
                <p className="text-sm mb-6" style={{ color: colors.text }}>
                  Thanks! Your Ubiparcel account request has been received. Check your email for next steps.
                </p>
                <Link href="/" className="inline-block px-6 py-3 rounded-xl text-sm font-semibold text-white" style={{ background: colors.accent }}>
                  Back to home
                </Link>
              </div>
            ) : (
              <>
                <Stepper step={step} />

                {error && (
                  <div role="alert" className="mb-5 px-4 py-3 rounded-xl text-sm text-red-800" style={{ background: '#fef2f2', border: '1px solid #fecaca' }}>
                    {error}
                  </div>
                )}

                {step === 1 && (
                  <form onSubmit={handleStep1} noValidate className="space-y-4">
                    <div>
                      <h2 className="text-xl font-bold mb-1" style={{ color: colors.primary }}>Your info</h2>
                      <p className="text-sm mb-2" style={{ color: colors.muted }}>Tell us who you are to get started.</p>
                    </div>
                    <div>
                      <label htmlFor="fullName" className="block mb-1.5" style={labelStyle}>Full Name</label>
                      <input id="fullName" type="text" autoComplete="name" value={info.fullName} onChange={e => setInfo({ ...info, fullName: e.target.value })} placeholder="Jane Smith" style={inputStyle} />
                    </div>
                    <div>
                      <label htmlFor="workEmail" className="block mb-1.5" style={labelStyle}>Work Email</label>
                      <input id="workEmail" type="email" autoComplete="email" value={info.workEmail} onChange={e => setInfo({ ...info, workEmail: e.target.value })} placeholder="jane@company.com" style={inputStyle} />
                    </div>
                    <div>
                      <label htmlFor="companyId" className="block mb-1.5" style={labelStyle}>Company ID</label>
                      <input id="companyId" type="text" value={info.companyId} onChange={e => setInfo({ ...info, companyId: e.target.value })} placeholder="Enter your Company ID" style={inputStyle} />
                      <p className="text-xs mt-1" style={{ color: colors.muted }}>Provided by your HR department or benefits administrator.</p>
                    </div>
                    <button type="submit" className="w-full py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2" style={{ background: colors.accent }}>
                      Continue <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}


                {step === 2 && (
                  <form onSubmit={handleStep2} noValidate className="space-y-5">
                    <div>
                      <h2 className="text-xl font-bold mb-1" style={{ color: colors.primary }}>Communication preferences</h2>
                      <p className="text-sm" style={{ color: colors.muted }}>
                        Choose how you&apos;d like to receive concierge updates. Text messages are optional — you can create your account without them.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block mb-1.5" style={labelStyle}>Mobile number (only needed for text messages)</label>
                      <input id="phone" type="tel" autoComplete="tel" value={prefs.phone} onChange={e => setPrefs({ ...prefs, phone: e.target.value })} placeholder="(000) 000-0000" style={inputStyle} />
                    </div>

                    <div className="rounded-xl p-4" style={{ background: colors.accentBg, border: `1px solid ${colors.accent}30` }}>
                      <ConsentCheckbox
                        id="smsTransactional"
                        checked={prefs.smsTransactional}
                        onChange={checked => setPrefs({ ...prefs, smsTransactional: checked })}
                        title="Transactional Account Notification"
                      >
                        I agree to receive account notification text messages from Ubiparcel, such as request confirmations, appointment reminders and status updates on my concierge requests, at the mobile number provided. Message frequency varies. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out at any time. Consent is optional and not a condition of purchase. See our <LegalLinks />.
                      </ConsentCheckbox>
                    </div>

                    <div className="rounded-xl p-4" style={{ background: colors.accentBg, border: `1px solid ${colors.accent}30` }}>
                      <ConsentCheckbox
                        id="smsPromotional"
                        checked={prefs.smsPromotional}
                        onChange={checked => setPrefs({ ...prefs, smsPromotional: checked })}
                        title="Promotional Marketing"
                      >
                        I agree to receive promotional text messages from Ubiparcel, such as new service announcements and seasonal concierge tips, at the mobile number provided. Message frequency varies. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out at any time. Consent is optional and not a condition of purchase. See our <LegalLinks />.
                      </ConsentCheckbox>
                    </div>

                    <div className="pt-1">
                      <ConsentCheckbox
                        id="termsAccepted"
                        checked={prefs.termsAccepted}
                        onChange={checked => setPrefs({ ...prefs, termsAccepted: checked })}
                      >
                        I agree to the Ubiparcel{' '}
                        <Link href="/terms" target="_blank" rel="noopener noreferrer" className="underline" style={linkStyle}>Terms of Service</Link>
                        {' and '}
                        <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="underline" style={linkStyle}>Privacy Policy</Link>.
                      </ConsentCheckbox>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => { setError(''); setStep(1); }} className="flex-1 py-4 rounded-xl text-base font-semibold" style={{ background: '#fff', border: `1px solid ${colors.border}`, color: colors.muted }}>
                        ← Back
                      </button>
                      <button type="submit" className="flex-1 py-4 rounded-xl text-base font-semibold text-white" style={{ background: colors.accent }}>
                        Create account
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-8 pt-6 text-center" style={{ borderTop: `1px solid ${colors.border}` }}>
                  <p className="text-sm" style={{ color: colors.muted }}>
                    Already have an account?{' '}
                    <Link href="/login" className="font-semibold underline" style={linkStyle}>Sign in →</Link>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

