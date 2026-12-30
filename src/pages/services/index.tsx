import { NextPage } from 'next';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  GraduationCap,
} from 'lucide-react';
import Transform360 from '@/components/consulting/Transform360';
import SEOHead from '@/components/seo/SEOHead';
import {
  DEFAULT_MANAGED_SERVICES,
  ManagedServiceItem,
} from '@/data/consultingData';

const ServicesIndex: NextPage = () => {
  const supabase = useSupabaseClient();
  const [services, setServices] = useState<ManagedServiceItem[]>(DEFAULT_MANAGED_SERVICES);

  useEffect(() => {
    let active = true;
    const loadServices = async () => {
      try {
        const { data } = await supabase
          .from('content_sections')
          .select('content')
          .eq('name', 'page_services_catalog')
          .maybeSingle();

        if (!data?.content) return;
        const parsed =
          typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
        if (active && Array.isArray(parsed) && parsed.length > 0) {
          setServices(parsed);
        }
      } catch {
        // Fall back to default catalog
      }
    };

    loadServices();
    return () => {
      active = false;
    };
  }, [supabase]);

  const activeServices = services
    .filter((s) => s.isActive !== false)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const consultingServices = activeServices.filter((s) => s.category === 'consulting');
  const developmentServices = activeServices.filter((s) => s.category === 'development');

  return (
    <>
      <SEOHead
        title="Services | Technology Consulting & Product Development | ITWala"
        description="Explore ITWala Technology Consulting (Fractional CTO, Digital Transformation, Health Checks, Programme Recovery) and Project & Product Development services."
        keywords="Technology Consulting Ireland, Fractional CTO, Digital Transformation, Custom Software Development, Product Development, AI Automation"
        canonicalUrl="https://it-wala.com/services"
      />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-primary-500/40 to-transparent hidden lg:block" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-primary-500 shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  Ireland, UK &amp; India · Business Services
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-4">
                Consulting &amp; Software Delivery Services
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
                Backed by approximately 100+ years of combined leadership experience in large enterprise-scale IT transformation, we deliver senior advisory alongside scalable software engineering.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  Book a Business Technology Review
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/academy"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-accent-300 bg-accent-50 text-accent-700 hover:bg-accent-100 text-sm font-semibold transition-colors"
                >
                  <GraduationCap className="w-4 h-4" />
                  Explore ITWala Academy
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pillar 1: Technology Consulting */}
        <section className="py-10 md:py-12 bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Technology Consulting
                </h2>
                <p className="text-sm text-gray-600">
                  Executive leadership, transformation strategy, risk reviews, and programme governance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {consultingServices.map((svc) => (
                <div
                  key={svc.id}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:border-primary-300 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">{svc.title}</h3>
                  </div>
                  {svc.pricingHint && (
                    <span className="self-start text-[11px] font-semibold bg-primary-50 text-primary-700 px-2.5 py-0.5 rounded-full mb-3">
                      Indicative: {svc.pricingHint}
                    </span>
                  )}
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{svc.description}</p>
                  {svc.highlights?.length > 0 && (
                    <ul className="space-y-1.5 mb-5 flex-1">
                      {svc.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={svc.href || '/book-consultation'}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 mt-auto"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pillar 2: Project & Product Development */}
        <section className="py-10 md:py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-secondary-50 text-secondary-600 flex items-center justify-center border border-secondary-100">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Project &amp; Product Development
                </h2>
                <p className="text-sm text-gray-600">
                  Custom applications, scalable MVPs, practical AI automation, and ongoing support.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {developmentServices.map((svc) => (
                <div
                  key={svc.id}
                  className="bg-gray-50 rounded-2xl border border-gray-200 p-6 hover:bg-white hover:border-secondary-300 hover:shadow-md transition-all flex flex-col"
                >
                  <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2">{svc.title}</h3>
                  {svc.pricingHint && (
                    <span className="self-start text-[11px] font-semibold bg-secondary-50 text-secondary-700 px-2.5 py-0.5 rounded-full mb-3">
                      Indicative: {svc.pricingHint}
                    </span>
                  )}
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{svc.description}</p>
                  {svc.highlights?.length > 0 && (
                    <ul className="space-y-1.5 mb-5 flex-1">
                      {svc.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-secondary-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={svc.href || '/book-consultation'}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-600 hover:text-secondary-700 mt-auto"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transform360 */}
        <Transform360 compact />

        {/* CTA */}
        <section className="py-10 md:py-12 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Not Sure Where to Start?
            </h2>
            <p className="text-white/90 text-sm sm:text-base mb-6">
              Book a no-obligation 30-minute discovery call to discuss your priorities and find the right engagement model.
            </p>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-7 py-3 bg-white text-primary-700 font-semibold rounded-xl shadow-md hover:bg-gray-100 transition-colors"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default ServicesIndex;
