import { NextPage } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldAlert, Compass } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import Transform360 from '@/components/consulting/Transform360';

const STRATEGY_ITEMS = [
  'Current-state architecture & dependency mapping',
  'Target-state architecture & cloud strategy',
  'Build-versus-buy & vendor selection analysis',
  'AI & automation opportunity prioritisation',
  'Investment business case & phased roadmap',
];

const RECOVERY_ITEMS = [
  'Rapid programme health & root-cause assessment',
  'Recovery roadmap & milestone re-baselining',
  'Governance cadence & RAID log controls',
  'Vendor accountability & contract management',
  'Executive reporting & delivery assurance',
];

const TechnologyStrategyRecoveryPage: NextPage = () => (
  <>
    <SEOHead
      title="Technology Strategy & Programme Recovery | ITWala"
      description="Architecture assessments, technology roadmaps, programme recovery, and delivery assurance to get critical initiatives back on track."
      keywords="IT Programme Recovery, Technology Strategy Consulting, Delivery Assurance, Architecture Assessment Ireland"
      canonicalUrl="https://it-wala.com/technology-strategy-programme-recovery"
    />
    <main>
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-primary-500" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                Strategy, Architecture &amp; Turnaround
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-5">
              Technology Strategy &amp; Programme Recovery
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Whether you are designing a target-state architecture before major investment or rescuing a delayed delivery programme, ITWala brings calm, senior governance.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book-consultation?service=Programme+Recovery"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
              >
                Discuss Your Technology Challenge
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/technology-health-check"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-800 font-semibold text-sm hover:border-primary-400 transition-colors"
              >
                Technology Health Check
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Technology Strategy &amp; Architecture</h2>
            <p className="text-sm text-gray-500 mb-5">Indicative: €4,500–€8,000 · 3–5 weeks</p>
            <ul className="space-y-3">
              {STRATEGY_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <div className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Programme Recovery &amp; Delivery Assurance</h2>
            <p className="text-sm text-gray-500 mb-5">Indicative: €4,000–€8,000 per month</p>
            <ul className="space-y-3">
              {RECOVERY_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-accent-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Transform360 compact />

      <section className="py-10 md:py-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Restore Confidence in Your Roadmap</h2>
          <p className="text-white/90 mb-8">
            Speak confidentially with a senior technology advisor about your current programme or architecture challenge.
          </p>
          <Link
            href="/book-consultation?service=Programme+Recovery"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-colors"
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  </>
);

export default TechnologyStrategyRecoveryPage;
