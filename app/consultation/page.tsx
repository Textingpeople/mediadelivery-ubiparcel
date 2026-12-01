'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { colors } from '@/lib/siteConfig';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

const inputStyle = {
  border: `1px solid ${colors.border}`,
  color: colors.text,
  background: colors.ivory,
};
const inputClass = 'w-full px-4 py-3 rounded-xl text-sm outline-none transition-all';
const labelClass = 'block text-xs font-semibold uppercase tracking-widest mb-1.5';

const covers = [
  { title: 'Full Service Overview', desc: 'See exactly what your concierge team helps with — from everyday scheduling and errands to travel and event research.' },
  { title: 'Live Portal Demo', desc: "We'll walk you through the employee experience — how to submit requests, track progress and message your concierge." },
  { title: 'Pricing & Plans', desc: 'Understand the benefit structure and how to roll it out as an employee perk at your organization.' },
  { title: 'Q&A Session', desc: 'Ask anything. Our team will answer your questions about implementation, privacy and customization.' },
];

export default function ConsultationPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.primary }}>
      <Nav />

      {/* Hero banner */}
      <div className="py-14 px-4 text-center" style={{ background: colors.primary }}>
        <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5" style={{ background: 'rgba(245,158,11,0.15)', color: colors.amber }}>
          No Commitment Required
        </span>
        <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Georgia, serif' }}>Book Your Free Demo</h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: `${colors.ivory}CC` }}>
          Offer Ubiparcel as an employee benefit.
        </p>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: Form */}
          <div className="rounded-2xl p-8" style={{ background: '#fff', border: `1px solid ${colors.border}`, boxShadow: '0 4px 24px rgba(6,78,59,0.08)' }}>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: colors.accentBg }}>
                  <CheckCircle2 className="w-8 h-8" style={{ color: colors.accent }} />
                </div>
                <h2 className="text-xl font-bold mb-2" style={{ color: colors.primary }}>Thank you</h2>
                <p style={{ color: colors.text }}>Thanks — our team will reach out within one business day.</p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold mb-6" style={{ color: colors.primary }}>Schedule Your Free Demo</h2>
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className={labelClass} style={{ color: colors.muted }}>Name *</label>
                    <input id="name" name="name" type="text" placeholder="Jane Smith" required className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass} style={{ color: colors.muted }}>Work Email *</label>
                    <input id="email" name="email" type="email" placeholder="jane@company.com" required className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelClass} style={{ color: colors.muted }}>Company *</label>
                    <input id="company" name="company" type="text" placeholder="Acme Corporation" required className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass} style={{ color: colors.muted }}>Phone Number (optional)</label>
                    <input id="phone" name="phone" type="tel" placeholder="(000) 000-0000" className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="employees" className={labelClass} style={{ color: colors.muted }}>Number of Employees</label>
                    <select id="employees" name="employees" className={inputClass} style={{ ...inputStyle, appearance: 'none' }}>
                      <option value="">Select company size</option>
                      <option>1 – 50 employees</option>
                      <option>51 – 200 employees</option>
                      <option>201 – 500 employees</option>
                      <option>501 – 1,000 employees</option>
                      <option>1,000+ employees</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="besttime" className={labelClass} style={{ color: colors.muted }}>Best Time to Connect</label>
                    <select id="besttime" name="besttime" className={inputClass} style={{ ...inputStyle, appearance: 'none' }}>
                      <option value="">Select a time preference</option>
                      <option>Morning (9am – 12pm)</option>
                      <option>Afternoon (12pm – 3pm)</option>
                      <option>Late Afternoon (3pm – 5pm)</option>
                      <option>I&apos;m flexible</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="questions" className={labelClass} style={{ color: colors.muted }}>Questions or Comments</label>
                    <textarea id="questions" name="questions" rows={3} placeholder="Tell us what you're looking for..." className={`${inputClass} resize-none`} style={inputStyle} />
                  </div>
                  <button type="submit" className="w-full py-4 rounded-xl text-base font-semibold text-white" style={{ background: colors.accent }}>
                    Schedule My Free Demo
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Right: What to expect */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>What we&apos;ll cover</h2>
            <div className="space-y-5">
              {covers.map(({ title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: colors.accent }} />
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: colors.primary }}>{title}</p>
                    <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

