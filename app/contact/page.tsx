'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { colors, siteConfig, noSharingSentence } from '@/lib/siteConfig';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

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
const labelClass = 'block text-xs font-semibold uppercase tracking-widest mb-1.5';
const labelColor = { color: colors.muted };

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  // Front-end only: nothing is sent or stored.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.text }}>
      <Nav />

      {/* Header */}
      <section className="py-16" style={{ background: colors.ivory }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6" style={{ background: colors.accentBg, color: colors.primary }}>
            Contact Us
          </span>
          <h1 className="text-4xl font-bold mb-4" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>
            We&apos;re here to help.
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: colors.text }}>
            Have a question about our service, your account, or how to get your company enrolled? Reach out and we&apos;ll get back to you within one business day.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-10">

            {/* Left column */}
            <div className="md:col-span-2 space-y-6">
              <div className="rounded-2xl p-6" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                <h2 className="font-bold text-base mb-4" style={{ color: colors.primary }}>Contact information</h2>
                <div className="space-y-3 text-sm" style={{ color: colors.text }}>
                  <p className="font-semibold" style={{ color: colors.primary }}>{siteConfig.dba}</p>
                  <div>
                    <p className="font-semibold text-xs uppercase tracking-widest mb-1" style={{ color: colors.accent }}>Mailing address</p>
                    <p>{siteConfig.addressLine1}</p>
                    <p>{siteConfig.addressLine2}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-xs uppercase tracking-widest mb-1" style={{ color: colors.accent }}>Phone</p>
                    <a href={siteConfig.phoneHref} className="underline" style={{ color: colors.accent }}>{siteConfig.phoneDisplay}</a>
                  </div>
                  <div>
                    <p className="font-semibold text-xs uppercase tracking-widest mb-1" style={{ color: colors.accent }}>Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="underline" style={{ color: colors.accent }}>{siteConfig.email}</a>
                  </div>
                  <div>
                    <p className="font-semibold text-xs uppercase tracking-widest mb-1" style={{ color: colors.accent }}>Hours</p>
                    <p>{siteConfig.hours}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-6" style={{ background: colors.accentBg, border: `1px solid ${colors.accent}33` }}>
                <h2 className="text-sm font-semibold mb-2" style={{ color: colors.primary }}>Text messaging</h2>
                <p className="text-sm leading-relaxed" style={{ color: colors.text }}>
                  To stop text messages, reply STOP to any message. For help, reply HELP or email {siteConfig.email}.
                </p>
              </div>

              <div className="rounded-2xl p-6" style={{ background: colors.accentBg, border: `1px solid ${colors.accent}33` }}>
                <p className="text-sm font-semibold mb-2" style={{ color: colors.primary }}>For employers</p>
                <p className="text-sm mb-4" style={{ color: colors.text }}>Interested in offering Ubiparcel as an employee benefit? Book a free demo with our team.</p>
                <Link href="/consultation" className="inline-block px-4 py-2.5 rounded-lg text-sm font-semibold text-white" style={{ background: colors.accent }}>
                  Book a Demo →
                </Link>
              </div>
            </div>

            {/* Right column */}
            <div className="md:col-span-3 space-y-6">
              {submitted ? (
                <div className="rounded-2xl p-10 text-center" role="status" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: colors.accentBg }}>
                    <CheckCircle2 className="w-8 h-8" style={{ color: colors.accent }} />
                  </div>
                  <h2 className="text-xl font-bold mb-2" style={{ color: colors.primary }}>Message received</h2>
                  <p style={{ color: colors.text }}>
                    Thanks — we&apos;ll get back to you within one business day. If it&apos;s urgent, call us at {siteConfig.phoneDisplay}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl p-8 space-y-5" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                  <h2 className="font-bold text-base mb-2" style={{ color: colors.primary }}>Send us a message</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className={labelClass} style={labelColor}>Name</label>
                      <input id="name" type="text" required placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass} style={labelColor}>Email</label>
                      <input id="email" type="email" required placeholder="jane@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inputStyle} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass} style={labelColor}>Message</label>
                    <textarea id="message" required rows={5} placeholder="Tell us how we can help…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} />
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: colors.muted }}>
                    By submitting this form, you agree to our{' '}
                    <Link href="/privacy" className="underline" style={{ color: colors.accent }}>Privacy Policy</Link> and{' '}
                    <Link href="/terms" className="underline" style={{ color: colors.accent }}>Terms of Service</Link>.
                  </p>

                  <button type="submit" className="w-full py-3.5 rounded-xl text-base font-semibold text-white" style={{ background: colors.accent }}>
                    Send Message
                  </button>
                </form>
              )}

              <div className="rounded-2xl p-6" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                <h2 className="font-bold text-base mb-2" style={{ color: colors.primary }}>Your privacy</h2>
                <p className="text-sm leading-relaxed" style={{ color: colors.text }}>{noSharingSentence}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

