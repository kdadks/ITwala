import { useEffect, useRef } from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import Transform360 from '@/components/consulting/Transform360';
import { TRANSFORMATION_PACKAGES, INDUSTRIES_DATA, CASE_STUDIES_DATA } from '@/data/consultingData';
import { trackEvent } from '@/utils/analytics';

const CORE_AREAS = [
  'Business process transformation',
  'Legacy technology modernisation',
  'Business application integration',
  'AI and workflow automation',
  'Technology programme recovery',
  'Digital operating model transformation',
  'Technology governance & investment planning',
];

const TRANSFORMATION_TIMELINE = [
  { phase: 'Assessment & Planning', duration: '4–6 weeks' },
  { phase: 'Pilot Implementation', duration: '8–12 weeks' },
  { phase: 'Full Rollout', duration: '6–12 months' },
  { phase: 'Optimisation', duration: 'Ongoing' },
];

const EXPECTED_OUTCOMES = [
  { value: '30%', label: 'Cost Reduction', detail: 'Indicative operational cost savings through automation' },
  { value: '50%', label: 'Faster Processes', detail: 'Improvement in manual process execution time' },
  { value: '25%', label: 'Revenue Growth', detail: 'Typical uplift from digitised commercial workflows' },
  { value: '90%', label: 'User Satisfaction', detail: 'Employee and customer satisfaction improvement' },
];

const FAQS = [
  {
    q: 'How do we start a digital transformation engagement?',
    a: 'Most clients begin with a focused 1–2 week Technology Health Check to assess current systems, risks, and high-ROI opportunities before committing to a larger roadmap or programme.',
  },
  {
    q: 'Can you work alongside our existing IT staff and vendors?',
    a: 'Yes. We collaborate closely with internal teams, suppliers, and stakeholders to provide architecture guidance, delivery governance, and execution support.',
  },
  {
    q: 'How do you measure transformation success?',
    a: 'Every Transform360 engagement defines measurable KPIs up front, such as reduced manual effort, faster order turnaround, improved reliability, or organic enquiry growth.',
  },
];

const DIGITAL_TRANSFORMATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Digital Transformation Consulting',
      serviceType: 'Digital Transformation',
      provider: { '@id': 'https://it-wala.com/#organization' },
      areaServed: ['IE', 'GB', 'IN'],
      url: 'https://it-wala.com/services/digital-transformation',
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: 15000,
          maxPrice: 40000,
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

const DigitalTransformation: NextPage = () => {
  const supabase = useSupabaseClient();
  const pricingSectionRef = useRef<HTMLElement | null>(null);
  const pricingViewedRef = useRef(false);

  useEffect(() => {
    const el = pricingSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !pricingViewedRef.current) {
          pricingViewedRef.current = true;
          trackEvent(supabase, 'pricing_view', {
            page_path: '/services/digital-transformation',
            service: 'Digital Transformation',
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
        title="Digital Transformation Consulting | Transform360 | ITWala"
        description="Turn technology challenges into business transformation. ITWala delivers strategic assessments, legacy modernisation, AI workflow automation, and programme recovery using the Transform360 method."
        keywords="digital transformation consulting, Transform360, business modernization, cloud transformation, legacy modernisation, workflow automation"
        canonicalUrl="https://it-wala.com/services/digital-transformation"
        schema={DIGITAL_TRANSFORMATION_SCHEMA}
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
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-primary-500" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  Technology Transformation Consulting
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-gray-900 mb-5">
                Turn Technology Challenges Into Business Transformation.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Strategic assessment, transformation planning, programme leadership, and implementation oversight, powered by our proprietary ITWala Transform360™ methodology.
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

        {/* Core Areas */}
        <section className="py-10 md:py-12 bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Transformation Focus Areas</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {CORE_AREAS.map((area) => (
                <div key={area} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">{area}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Transformation Timeline (Directional)</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TRANSFORMATION_TIMELINE.map((item) => (
                  <div key={item.phase} className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-1">
                      {item.phase}
                    </div>
                    <div className="text-lg font-bold text-gray-900">{item.duration}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Transform360 */}
        <Transform360 />

        {/* Packages */}
        <section
          ref={pricingSectionRef}
          className="py-10 md:py-12 bg-gray-50 border-y border-gray-100"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Engagement Models</h2>
              <p className="text-gray-600 text-sm md:text-base">
                Start small with a diagnostic assessment or scale to end-to-end transformation delivery.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {TRANSFORMATION_PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`bg-white rounded-2xl p-7 border-2 flex flex-col ${
                    pkg.highlighted ? 'border-primary-500 shadow-lg' : 'border-gray-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                    <span className="text-xs font-semibold bg-primary-50 text-primary-700 px-3 py-1 rounded-full shrink-0">
                      {pkg.cadence}
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-primary-600 mb-2">{pkg.priceRange}</div>
                  <p className="text-sm text-gray-600 mb-5">{pkg.idealFor}</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {pkg.scope.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/book-consultation?service=${encodeURIComponent(pkg.serviceValue)}`}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gray-900 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                  >
                    {pkg.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expected Outcomes */}
        <section className="py-10 md:py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Expected Outcomes</h2>
              <p className="text-gray-600 text-sm md:text-base">
                Typical operational improvements targeted across Transform360™ programmes.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {EXPECTED_OUTCOMES.map((outcome) => (
                <div key={outcome.label} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-extrabold text-primary-600 mb-2">{outcome.value}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">{outcome.label}</h3>
                  <p className="text-xs text-gray-600">{outcome.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries & Outcomes */}
        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Industries Served</h2>
              <div className="flex flex-wrap gap-2.5">
                {INDUSTRIES_DATA.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm font-medium text-gray-800 hover:border-primary-400 hover:text-primary-700 transition-colors"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {CASE_STUDIES_DATA.slice(0, 3).map((cs) => (
                <div key={cs.slug} className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 mb-1">
                    {cs.industry}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{cs.client}</h3>
                  <p className="text-sm text-gray-600 mb-4">{cs.solution}</p>
                  <div className="flex gap-5 pt-3 border-t border-gray-200">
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
        <section className="py-10 md:py-12 bg-gray-50 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div key={faq.q} className="bg-white border border-gray-200 rounded-2xl p-6">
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

        {/* CTA */}
        <section className="py-10 md:py-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Plan Your Next Stage of Growth</h2>
            <p className="text-white/90 mb-8">
              Book a discovery call to map out your transformation priorities and timeline.
            </p>
            <Link
              href="/book-consultation?service=Technology+Transformation"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-colors"
            >
              Discuss Your Transformation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default DigitalTransformation;
