import { useEffect, useRef } from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HelpCircle, ShieldCheck, Compass, Layers, Users, TrendingUp, Cpu, Briefcase } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import { trackEvent } from '@/utils/analytics';
import {
  FRACTIONAL_CTO_PACKAGES,
  INDUSTRIES_DATA,
  CASE_STUDIES_DATA,
} from '@/data/consultingData';

const RESPONSIBILITIES = [
  { icon: Compass, title: 'Technology Strategy', desc: 'Align your technology roadmap, architecture, and investments directly with commercial goals.' },
  { icon: Layers, title: 'Architecture & Platform Decisions', desc: 'Make confident build-vs-buy, cloud, data, and scalability decisions without vendor bias.' },
  { icon: Briefcase, title: 'Vendor Management', desc: 'Hold agencies, SaaS suppliers, and delivery partners accountable to quality, cost, and SLAs.' },
  { icon: Users, title: 'Engineering & Product Governance', desc: 'Establish delivery cadence, quality standards, documentation, and engineering oversight.' },
  { icon: ShieldCheck, title: 'Technology Risk Management', desc: 'Maintain an active technology risk register covering security posture, resilience, and key-person risk.' },
  { icon: TrendingUp, title: 'Budget & Investment Oversight', desc: 'Eliminate wasted software spend and build clear business cases for major initiatives.' },
  { icon: Cpu, title: 'AI & Automation Strategy', desc: 'Identify practical, ROI-driven AI and workflow automation opportunities across operations.' },
];

const PLAN_90_DAYS = [
  {
    phase: 'Days 1–30',
    title: 'Understand',
    items: [
      'Stakeholder interviews across leadership & operations',
      'Technology landscape & application assessment',
      'Vendor, contract, and supplier review',
      'Budget, investment, and risk assessment',
    ],
    deliverable: 'Technology Health Assessment',
  },
  {
    phase: 'Days 31–60',
    title: 'Plan',
    items: [
      'Target-state architecture definition',
      'Prioritised 12-month technology roadmap',
      'Investment priorities & budget alignment',
      'Vendor, resource, and delivery KPI framework',
    ],
    deliverable: '12-Month Technology Roadmap',
  },
  {
    phase: 'Days 61–90',
    title: 'Execute',
    items: [
      'Governance cadence implementation',
      'Initiative prioritisation & delivery oversight',
      'Risk and issue (RAID) controls',
      'Executive & board-ready progress reporting',
    ],
    deliverable: 'Technology Governance Framework & Progress Report',
  },
];

const FAQS = [
  {
    q: 'What is a Fractional CTO?',
    a: 'A Fractional CTO provides senior, executive-level technology leadership on a part-time retained basis, giving your business the strategy, governance, and oversight of a CTO without the full-time salary and overhead.',
  },
  {
    q: 'How is this different from hiring a development agency?',
    a: 'A development agency executes tasks you specify. A Fractional CTO sits on your side of the table, helping you decide what to build, overseeing vendors, controlling costs, managing risks, and aligning technology with revenue.',
  },
  {
    q: 'What is the minimum engagement commitment?',
    a: 'An initial three-month engagement is recommended so we can complete discovery, establish a 12-month roadmap, and embed sustainable governance. Monthly retainers are billed in advance with clear capacity boundaries.',
  },
  {
    q: 'Are consulting and software delivery kept separate?',
    a: 'Yes. Advisory scope covers leadership, governance, reviews, and oversight. Any additional custom software development or implementation work is transparently scoped and approved separately.',
  },
];

const FRACTIONAL_CTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Fractional CTO Services',
      serviceType: 'Fractional CTO',
      provider: { '@id': 'https://it-wala.com/#organization' },
      areaServed: ['IE', 'GB', 'IN'],
      url: 'https://it-wala.com/services/fractional-cto',
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 1500,
          maxPrice: 6000,
          priceCurrency: 'EUR',
          unitText: 'MONTH',
        },
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};

const FractionalCTOServicePage: NextPage = () => {
  const supabase = useSupabaseClient();
  const pricingSectionRef = useRef<HTMLElement | null>(null);
  const pricingViewedRef = useRef(false);
  const featuredCases = CASE_STUDIES_DATA.slice(0, 3);

  useEffect(() => {
    const el = pricingSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !pricingViewedRef.current) {
          pricingViewedRef.current = true;
          trackEvent(supabase, 'pricing_view', {
            page_path: '/services/fractional-cto',
            service: 'Fractional CTO',
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [supabase]);

  return (
    <>
      <SEOHead
        title="Fractional CTO Services | ITWala"
        description="Part-time CTO leadership for growing SMEs: strategy, vendor oversight, risk and delivery governance. Indicative retainers from €1,500–€6,000/month."
        keywords="Fractional CTO Ireland, CTO as a Service Ireland, Fractional CTO services, technology leadership, IT strategy advisory"
        canonicalUrl="https://it-wala.com/services/fractional-cto"
        schema={FRACTIONAL_CTO_SCHEMA}
      />

      <main>
        {/* 1. Hero */}
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-primary-500" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  Technology Consulting · Ireland, UK &amp; India
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-gray-900 mb-5">
                Your Business Needs a CTO. It Doesn&apos;t Necessarily Need a Full-Time One.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Access experienced technology leadership to guide your technology strategy, oversee engineering and suppliers, manage digital investments, and ensure your technology supports business growth.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services/technology-health-check"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
                >
                  Start with a Technology Health Check
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-800 font-semibold text-sm hover:border-primary-400 hover:text-primary-700 transition-colors"
                >
                  Book a 30-minute scoping call
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2 & 3. What is it & When You Need One */}
        <section className="py-10 md:py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Senior Technology Leadership Without the Full-Time CTO Cost
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Growing SMEs, founders, and operations leaders frequently face high-stakes technology decisions, architecture, suppliers, AI adoption, cloud costs, and delivery risks, without an experienced CTO on the executive team.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                ITWala bridges that gap with structured, part-time executive leadership tailored to your business stage and pace.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                When a Business Needs a Fractional CTO
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-700">
                {[
                  'Technology projects are delayed, over budget, or lack accountability',
                  'You rely on external vendors but have no independent senior oversight',
                  'You are planning an MVP, platform modernisation, or AI initiative',
                  'Manual processes and fragmented tools are slowing company growth',
                  'The board or investors need clear technology governance and roadmaps',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Seven Core Responsibilities */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Seven Core Responsibilities</h2>
              <p className="text-gray-600 text-sm md:text-base">
                Practical executive accountability across strategy, architecture, vendors, delivery, and AI.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {RESPONSIBILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-primary-300 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1.5">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Engagement Packages */}
        <section
          ref={pricingSectionRef}
          className="py-10 md:py-12 bg-gray-50 border-y border-gray-100"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Engagement Packages</h2>
              <p className="text-gray-600 text-sm md:text-base">
                Indicative Ireland &amp; UK monthly retainers with transparent capacity boundaries.
              </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-6 items-stretch">
              {FRACTIONAL_CTO_PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`rounded-2xl p-7 flex flex-col bg-white border-2 transition-shadow ${
                    pkg.highlighted
                      ? 'border-primary-500 shadow-xl'
                      : 'border-gray-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  {pkg.highlighted && (
                    <span className="self-start text-[10px] font-bold uppercase tracking-widest bg-primary-600 text-white px-3 py-1 rounded-full mb-3">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                  <div className="mt-3 mb-2">
                    <span className="text-3xl font-extrabold text-gray-900">{pkg.priceRange}</span>
                    <span className="text-sm text-gray-500 ml-1.5">{pkg.cadence}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-6">{pkg.idealFor}</p>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {pkg.scope.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/book-consultation?service=${encodeURIComponent(pkg.serviceValue)}`}
                    className={`block text-center py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
                      pkg.highlighted
                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-md hover:shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-primary-50 hover:text-primary-700'
                    }`}
                  >
                    {pkg.ctaText}
                  </Link>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 text-center mt-6 max-w-3xl mx-auto">
              Indicative pricing subject to scope validation. Initial 3-month engagement recommended; billed monthly in advance with explicit capacity boundaries. Additional development or implementation work is separately scoped.
            </p>
          </div>
        </section>

        {/* 6. First 90-Day Plan */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">First 90-Day Delivery Framework</h2>
              <p className="text-gray-600 text-sm md:text-base">
                Clear milestones and executive deliverables from day one.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {PLAN_90_DAYS.map((step) => (
                <div key={step.phase} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-2">
                    {step.phase}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <ul className="space-y-2 mb-6 flex-1">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-gray-200">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block mb-1">
                      Deliverable
                    </span>
                    <span className="text-sm font-semibold text-gray-900">{step.deliverable}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Industries & Case Studies */}
        <section className="py-10 md:py-12 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Industries We Support</h2>
              <div className="flex flex-wrap gap-2.5">
                {INDUSTRIES_DATA.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-800 hover:border-primary-400 hover:text-primary-700 transition-colors"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Relevant Case Studies</h2>
                <Link href="/case-studies" className="text-sm font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {featuredCases.map((cs) => (
                  <div key={cs.slug} className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 mb-1">
                      {cs.industry}
                    </span>
                    <h3 className="font-bold text-gray-900 mb-2">{cs.client}</h3>
                    <p className="text-sm text-gray-600 mb-4 flex-1">{cs.solution}</p>
                    <div className="flex gap-5 pt-3 border-t border-gray-100">
                      {cs.outcomes.slice(0, 2).map((o) => (
                        <div key={o.label}>
                          <div className="text-base font-bold text-primary-600">{o.value}</div>
                          <div className="text-[11px] text-gray-500">{o.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQs */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div key={faq.q} className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 flex items-start gap-2.5 mb-2">
                    <HelpCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    {faq.q}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed pl-7">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Final CTA */}
        <section className="py-10 md:py-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Put Senior Technology Leadership on Your Side?</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Book a no-obligation 30-minute CTO discovery call to discuss your priorities, risks, and roadmap.
            </p>
            <Link
              href="/book-consultation?service=Fractional+CTO"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-colors"
            >
              Book a CTO Discovery Call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default FractionalCTOServicePage;
