import { NextPage } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import { INDUSTRIES_DATA } from '@/data/consultingData';

const IndustriesIndexPage: NextPage = () => (
  <>
    <SEOHead
      title="Industries We Serve | ITWala Consulting & Development"
      description="Explore how ITWala delivers technology leadership, digital transformation, and custom software for healthcare, manufacturing, professional services, construction, and startups."
      keywords="IT consulting industries Ireland, healthcare software, manufacturing digital transformation, startup CTO"
      canonicalUrl="https://it-wala.com/industries"
    />
    <main>
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-primary-500" />
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                Sector Expertise
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-5">
              Industries We Serve
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Targeted technology leadership, software delivery, and automation grounded in real client outcomes across Ireland, UK, and India.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group bg-white rounded-2xl border border-gray-200 p-7 hover:border-primary-400 hover:shadow-lg transition-all flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary-700 mb-2">
                {ind.name}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">
                {ind.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 group-hover:gap-2 transition-all">
                Explore {ind.shortName} Solutions
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  </>
);

export default IndustriesIndexPage;
