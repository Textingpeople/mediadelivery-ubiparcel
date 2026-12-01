import Link from 'next/link';
import {
  Users, MessageSquare, Bell, CheckCircle2, ArrowRight, Clock, Shield, LayoutDashboard, HeartHandshake,
} from 'lucide-react';
import { colors, disclaimer } from '@/lib/siteConfig';
import { services } from '@/lib/services';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';

const features = [
  {
    icon: Users,
    title: 'Dedicated concierge team',
    desc: 'A remote team of real people who research, schedule and coordinate your everyday requests.',
  },
  {
    icon: MessageSquare,
    title: 'Text or portal requests',
    desc: 'Send a request by text or through your portal — whichever is easier in the moment.',
  },
  {
    icon: Bell,
    title: 'Smart notifications',
    desc: 'Optional text messages for confirmations and updates you opt into. Reply STOP any time to opt out.',
  },
  {
    icon: LayoutDashboard,
    title: 'Task tracking portal',
    desc: 'See every active and completed request, review options and message your concierge in one place.',
  },
  {
    icon: Clock,
    title: 'Real-time updates',
    desc: 'Your concierge keeps you informed as requests progress and reaches out when something needs your input.',
  },
  {
    icon: Shield,
    title: 'Private & confidential',
    desc: 'Your requests stay between you and your concierge. Employers never see what you ask for.',
  },
];

const steps = [
  { n: '01', title: 'Log in to your portal', desc: 'Sign in to your personal concierge dashboard.' },
  { n: '02', title: 'Submit a request', desc: 'Describe what you need by text or in the portal.' },
  { n: '03', title: 'Your concierge coordinates it', desc: 'Your concierge researches options, gathers details and sends them to you.' },
  { n: '04', title: 'You approve and get notified', desc: 'You approve each step, and we let you know when the details are confirmed.' },
];

export default function ProductPage() {
  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.primary }}>

      <Nav />

      {/* Hero */}
      <section className="py-20" style={{ background: colors.ivory }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6" style={{ background: colors.accentBg, color: colors.primary }}>
            The Product
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>
            A concierge for every employee
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto mb-10" style={{ color: colors.text }}>
            Everyday tasks, coordinated by real people and tracked in one portal.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold text-white" style={{ background: colors.accent }}>
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/consultation" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold" style={{ border: `2px solid ${colors.primary}`, color: colors.primary }}>
              For Employers
            </Link>
          </div>
        </div>
      </section>

      {/* Concierge team — split layout */}
      <section style={{ background: '#fff', borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }} className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>
                Real people, working for you.
              </h2>
              <p className="leading-relaxed mb-6" style={{ color: colors.text }}>
                Your concierge works remotely by phone, email and online research to coordinate everyday tasks. You stay in control: nothing moves forward until you approve it, and you pay any provider directly.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: Users, title: 'Dedicated to you', desc: 'Your concierge learns your preferences and handles requests the way you like them done.' },
                  { icon: CheckCircle2, title: 'You approve every step', desc: 'Options come to you first. You choose, and then your concierge confirms the details.' },
                  { icon: HeartHandshake, title: 'You pay providers directly', desc: 'Ubiparcel never makes payments on your behalf.' },
                ].map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: colors.accentBg }}>
                      <Icon className="w-5 h-5" style={{ color: colors.accent }} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-0.5" style={{ color: colors.primary }}>{title}</p>
                      <p className="text-sm" style={{ color: colors.muted }}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Portal mockup */}
            <div className="rounded-2xl overflow-hidden shadow-xl" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
              <div className="px-5 py-4 flex items-center justify-between" style={{ background: colors.primary }}>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: colors.amber }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.35)' }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
                </div>
                <span className="text-xs font-medium" style={{ color: `${colors.ivory}B3` }}>My Concierge Portal</span>
                <div />
              </div>
              <div className="p-5 space-y-3" style={{ background: colors.ivory }}>
                <div className="rounded-xl p-4" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.accent }}>In Progress</span>
                    <span className="text-xs" style={{ color: colors.muted }}>Today</span>
                  </div>
                  <p className="text-sm font-semibold mb-1" style={{ color: colors.primary }}>Home services — gathering quotes</p>
                  <p className="text-xs" style={{ color: colors.muted }}>Your concierge is collecting quotes from providers you chose. You&apos;ll review them before anything is scheduled.</p>
                </div>
                <div className="rounded-xl p-4" style={{ background: '#fff', border: `1px solid ${colors.border}`, borderLeft: `4px solid ${colors.amber}` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Bell className="w-3.5 h-3.5" style={{ color: colors.accent }} />
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.primary }}>Needs Your Decision</span>
                  </div>
                  <p className="text-sm font-semibold mb-1" style={{ color: colors.primary }}>Travel research — options ready</p>
                  <p className="text-xs" style={{ color: colors.muted }}>Your concierge found flight options within your budget. Review and choose; you book and pay.</p>
                  <span className="inline-block mt-2 text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style={{ background: colors.accent }}>Review Options →</span>
                </div>
                <div className="rounded-xl p-4" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" style={{ color: colors.accent }} />
                      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.accent }}>Completed</span>
                    </div>
                    <span className="text-xs" style={{ color: colors.muted }}>Yesterday</span>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: colors.primary }}>Car service appointment confirmed — Thursday, 10am</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services */}
      <section style={{ background: colors.ivory }} className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>What your concierge can help with</h2>
            <p className="text-lg" style={{ color: colors.muted }}>Send a request and your concierge coordinates the rest — you approve every step.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="rounded-2xl p-6" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: colors.accentBg }}>
                  <Icon className="w-5 h-5" style={{ color: colors.accent }} />
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: colors.primary }}>{label}</h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section style={{ background: '#fff', borderTop: `1px solid ${colors.border}` }} className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>Everything included</h2>
            <p className="text-lg" style={{ color: colors.muted }}>No tiers, no add-ons — your employer covers the benefit.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl p-6" style={{ background: colors.ivory, border: `1px solid ${colors.border}` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: colors.accentBg }}>
                  <Icon className="w-5 h-5" style={{ color: colors.accent }} />
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: colors.primary }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* How it works */}
      <section style={{ background: colors.ivory, borderTop: `1px solid ${colors.border}` }} className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>From request to done</h2>
            <p style={{ color: colors.muted }}>Here&apos;s what happens after you submit a request.</p>
          </div>
          <div className="space-y-4">
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="flex gap-5 items-start rounded-2xl p-5" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                <div className="text-2xl font-bold flex-shrink-0 w-10 text-right" style={{ color: colors.accent, fontFamily: 'Georgia, serif' }}>{n}</div>
                <div>
                  <p className="font-bold text-base mb-1" style={{ color: colors.primary }}>{title}</p>
                  <p className="text-sm" style={{ color: colors.muted }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we don't do */}
      <section style={{ background: '#fff', borderTop: `1px solid ${colors.border}` }} className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl p-8" style={{ background: colors.accentBg, border: `1px solid ${colors.accent}33` }}>
            <h2 className="text-xl font-bold mb-3" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>What we don&apos;t do</h2>
            <p className="leading-relaxed" style={{ color: colors.text }}>
              Ubiparcel doesn&apos;t make payments for you, schedule medical appointments, handle insurance or benefits claims, provide childcare, or send anyone into your home.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: colors.primary }} className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Ready to try it?
          </h2>
          <p className="text-lg mb-10" style={{ color: `${colors.ivory}CC` }}>
            Employees can create an account with their Company ID. Employers can book a demo to see how it works for your team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white" style={{ background: colors.accent, border: '2px solid rgba(255,255,255,0.35)' }}>
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/consultation" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white" style={{ border: '2px solid rgba(255,255,255,0.35)' }}>
              For Employers
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8" style={{ background: colors.ivory }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs leading-relaxed text-center" style={{ color: colors.muted }}>{disclaimer}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

