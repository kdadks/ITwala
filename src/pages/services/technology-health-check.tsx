import { NextPage } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, FileCheck2, HelpCircle } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';

const ASSESSMENT_AREAS = [
  'Business stakeholder & leadership interviews',
  'Application inventory & integration mapping',
  'Vendor contracts, SLAs & spend review',
  'Operational workflow & manual bottleneck analysis',
  'Cyber-hygiene, resilience & key-person risk review',
  'AI & business automation opportunity scan',
];

const DELIVERABLES = [
  'Executive Technology Assessment Report',
  'Application & Vendor Landscape Matrix',
  'Technology Risk Register (Prioritised)',
  'Quick-Win & Automation Opportunity Register',
  '90-Day Prioritised Recommendations Roadmap',
];

const FAQS = [
  {
    q: 'How long does a Technology Health Check take?',
    a: 'Typically 1 to 2 weeks from kick-off to executive playback, depending on organisation size and number of systems.',
  },
  {
    q: 'Is this a formal security audit or certification?',
    a: 'No. The Health Check provides independent management recommendations and risk visibility. It is distinct from formal legal, regulatory, or cybersecurity certification audits.',
  },
  {
    q: 'What is the indicative investment?',
    a: 'Indicative pricing ranges from €2,000 to €4,000 depending on scope and system complexity.',
  },
];

const TECHNOLOGY_HEALTH_CHECK_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Technology Health Check',
      serviceType: 'Technology Health Check',
      provider: { '@id': 'https://it-wala.com/#organization' },
      areaServed: ['IE', 'GB', 'IN'],
      url: 'https://it-wala.com/services/technology-health-check',
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 2000,
          maxPrice: 4000,
          priceCurrency: 'EUR',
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

const TechnologyHealthCheckServicePage: NextPage = () => (
  <>
    <SEOHead
      title="Technology Health Check in 10 Days | ITWala"
      description="A fixed-price, 1–2 week independent review of your systems, vendors, spend, risks and AI opportunities. Indicative €2,000–€4,000."
      keywords="Technology Health Check Ireland, IT assessment, vendor review, technology risk register"
      canonicalUrl="https://it-wala.com/services/technology-health-check"
      schema={TECHNOLOGY_HEALTH_CHECK_SCHEMA}
    />
    <main>
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-primary-500" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                Rapid Diagnostic · 1–2 Weeks
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-5">
              Technology Health Check
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Get fast, independent clarity on what is working, where risks hide, and which technology investments will deliver the fastest return.
            </p>
            <div className="flex flex-wrap items-center gap-6 mb-8 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-gray-800">
                <Clock className="w-4 h-4 text-primary-600" /> Duration: 1–2 weeks
              </span>
              <span className="inline-flex items-center gap-2 font-semibold text-gray-800">
                <FileCheck2 className="w-4 h-4 text-primary-600" /> Indicative: €2,000–€4,000
              </span>
            </div>
            <Link
              href="/book-consultation?service=Technology+Health+Check"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
            >
              Request a Technology Health Check
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Assessment Areas</h2>
            <ul className="space-y-3">
              {ASSESSMENT_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Key Deliverables</h2>
            <ul className="space-y-3">
              {DELIVERABLES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <FileCheck2 className="w-5 h-5 text-secondary-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 flex items-start gap-2.5 mb-2">
                  <HelpCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-sm text-gray-600 pl-7 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Book Your Assessment</h2>
          <p className="text-white/90 mb-8">
            Start with a 30-minute scoping call to confirm objectives, systems in scope, and timeline.
          </p>
          <Link
            href="/book-consultation?service=Technology+Health+Check"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-colors"
          >
            Request a Technology Health Check
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  </>
);

export default TechnologyHealthCheckServicePage;
