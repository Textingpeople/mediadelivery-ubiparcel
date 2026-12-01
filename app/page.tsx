import Image from 'next/image';
import Link from 'next/link';
import { Clock, Users, Shield, ArrowRight } from 'lucide-react';
import { colors } from '@/lib/siteConfig';
import { services } from '@/lib/services';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

const steps = [
  { n: '1', title: 'Sign in', body: 'Join with the Company ID from your employer.' },
  { n: '2', title: 'Send a request', body: 'Text or use the portal to tell us what you need.' },
  { n: '3', title: 'We coordinate', body: 'Your concierge researches options and sends them for your approval.' },
  { n: '4', title: 'Done', body: 'You approve, and we confirm the details.' },
];

const chat = [
  { from: 'employee', text: 'Can you find me a car service appointment this week?' },
  { from: 'concierge', text: 'Found 2 openings: Thu 10am or Fri 2pm at the shop you used last time. Which works?' },
  { from: 'employee', text: 'Thursday.' },
  { from: 'concierge', text: "Confirmed for Thursday at 10am. I'll text you a reminder the day before." },
];

const pillars = [
  { icon: Clock, title: 'Get time back', body: 'Hand off the calls, comparisons and scheduling.' },
  { icon: Users, title: 'Real people', body: 'A dedicated concierge team, available Monday – Friday, 8am – 8pm ET.' },
  { icon: Shield, title: 'Private by design', body: 'Your requests stay between you and your concierge. Employers never see what you ask for.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.primary }}>

      <Nav />

      {/* ── Hero: Split Layout ── */}
      <section style={{ background: colors.ivory }} className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left */}
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6" style={{ background: colors.accentBg, color: colors.primary }}>
                Employee Concierge Benefit
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: colors.primary, fontFamily: 'Georgia, serif', letterSpacing: '-0.02em' }}>
                Less time on hold.{' '}
                <span style={{ color: colors.accent }}>More time for what matters.</span>
              </h1>
              <p className="text-lg leading-relaxed mb-8 max-w-lg" style={{ color: colors.text }}>
                Ubiparcel gives employees a personal concierge for everyday tasks — scheduling, errands, home services, travel and event research. Send a request, approve the plan, and get on with your day.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/signup" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold text-white transition-all" style={{ background: colors.accent }}>
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/consultation" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold transition-all" style={{ border: `2px solid ${colors.primary}`, color: colors.primary, background: 'transparent' }}>
                  For Employers
                </Link>
              </div>
            </div>

            {/* Right: chat mockup */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-60" style={{ background: colors.accentBg }} />
              <div className="relative max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl" style={{ background: colors.primary }}>
                <div className="px-5 py-4 flex items-center justify-between gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                  <div className="flex items-center gap-3 min-w-0">
                    <Image src="/ubiparcel-icon.svg" alt="" width={28} height={28} className="flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">Your Concierge</p>
                      <p className="text-xs" style={{ color: `${colors.ivory}B3` }}>Ubiparcel</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0" style={{ background: 'rgba(245,158,11,0.15)', color: colors.amber }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: colors.amber }} />
                    Concierge update
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  {chat.map((m, i) => (
                    <div key={i} className={m.from === 'employee' ? 'flex justify-end' : 'flex justify-start'}>
                      <div
                        className="max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed"
                        style={
                          m.from === 'employee'
                            ? { background: '#fff', color: colors.primary }
                            : { background: 'rgba(255,255,255,0.1)', color: '#fff' }
                        }
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section style={{ background: '#fff', borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>How it works</h2>
            <p className="text-lg" style={{ color: colors.muted }}>Four simple steps from request to done</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.n} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-[calc(50%+2rem)] right-0 h-px" style={{ background: colors.border }} />
                )}
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold" style={{ background: colors.accentBg, color: colors.accent, border: `2px solid ${colors.accent}` }}>
                  {s.n}
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: colors.primary }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section style={{ background: colors.ivory }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>We handle life&apos;s everyday tasks</h2>
            <p className="text-lg" style={{ color: colors.muted }}>Send a request and your concierge coordinates the rest — you approve every step.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="rounded-2xl p-6 transition-all hover:-translate-y-1" style={{ background: '#fff', border: `1px solid ${colors.border}`, boxShadow: '0 2px 8px rgba(6,78,59,0.06)' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: colors.accentBg }}>
                  <Icon className="w-6 h-6" style={{ color: colors.accent }} />
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: colors.primary }}>{label}</h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why employees like it ── */}
      <section style={{ background: '#fff', borderTop: `1px solid ${colors.border}` }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>Why employees like it</h2>
            <p className="text-lg" style={{ color: colors.muted }}>Built around your time and your privacy</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: colors.accentBg }}>
                  <Icon className="w-8 h-8" style={{ color: colors.accent }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.primary }}>{title}</h3>
                <p className="leading-relaxed" style={{ color: colors.muted }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section style={{ background: colors.primary }} className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Bring Ubiparcel to your team
          </h2>
          <p className="text-lg mb-10" style={{ color: `${colors.ivory}CC` }}>
            Offer your employees a concierge benefit that gives them time back.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/consultation" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all" style={{ background: colors.accent, border: '2px solid rgba(255,255,255,0.35)' }}>
              For Employers <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all" style={{ border: '2px solid rgba(255,255,255,0.35)' }}>
              Already have a Company ID?
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

