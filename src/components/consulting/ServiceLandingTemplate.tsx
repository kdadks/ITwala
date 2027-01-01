import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import { CASE_STUDIES_DATA } from '@/data/consultingData';

export interface ServiceLandingProps {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  canonicalUrl: string;
  badge: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  problems: string[];
  capabilities: { title: string; description: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

const ServiceLandingTemplate: React.FC<ServiceLandingProps> = ({
  seoTitle,
  seoDescription,
  seoKeywords,
  canonicalUrl,
  badge,
  headline,
  subheadline,
  primaryCtaText,
  primaryCtaHref,
  problems,
  capabilities,
  deliverables,
  faqs,
}) => {
  const featuredCases = CASE_STUDIES_DATA.slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: headline,
        serviceType: badge,
        description: seoDescription,
        provider: { '@id': 'https://it-wala.com/#organization' },
        areaServed: ['IE', 'GB', 'IN'],
        url: canonicalUrl,
      },
      ...(faqs && faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        canonicalUrl={canonicalUrl}
        schema={serviceSchema}
      />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6 flex items-center gap-2">
                <Link href="/" className="hover:text-primary-600">Home</Link>
                <span>/</span>
                <Link href="/services" className="hover:text-primary-600">Services</Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">{badge}</span>
              </nav>

              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-primary-500" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  {badge}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-5">
                {headline}
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">{subheadline}</p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
                >
                  {primaryCtaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 font-semibold text-sm hover:border-primary-400 hover:text-primary-700 transition-colors"
                >
                  Book a 30-minute scoping call
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Problems & Deliverables */}
        <section className="py-10 md:py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Challenges We Solve</h2>
              <ul className="space-y-3">
                {problems.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-gray-700 text-sm">
                    <span className="w-2 h-2 rounded-full bg-accent-500 mt-2 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">What You Receive</h2>
              <ul className="space-y-3">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-gray-700 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Core Capabilities</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-primary-300 transition-colors"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cap.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{cap.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-10 md:py-12 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Selected Outcomes</h2>
              <Link href="/case-studies" className="text-sm font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
                All Case Studies <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredCases.map((cs) => (
                <div key={cs.slug} className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 mb-2">
                    {cs.industry}
                  </span>
                  <h3 className="font-bold text-gray-900 mb-2">{cs.client}</h3>
                  <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3">{cs.solution}</p>
                  <div className="flex gap-4 pt-3 border-t border-gray-100">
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
        </section>

        {/* FAQs */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-gray-50 rounded-2xl border border-gray-200 p-6">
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

        {/* Final CTA */}
        <section className="py-10 md:py-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Discuss Your Requirements?</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Book a no-obligation 30-minute discovery call to explore scope, timelines, and expected outcomes.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-colors"
              >
                {primaryCtaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                Book a 30-minute scoping call
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ServiceLandingTemplate;
