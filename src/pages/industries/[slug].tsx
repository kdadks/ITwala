import { NextPage, GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import { INDUSTRIES_DATA, CASE_STUDIES_DATA, IndustryItem } from '@/data/consultingData';

interface IndustryDetailProps {
  industry: IndustryItem;
}

const INDUSTRY_SEO: Record<string, { title: string; description: string }> = {
  healthcare: {
    title: 'Technology for Healthcare & Clinics | ITWala',
    description:
      'Booking, patient management, payments, invoicing, SEO and AI automation for clinics and healthcare providers in Ireland and the UK.',
  },
  construction: {
    title: 'Technology for Construction & Field Services | ITWala',
    description:
      'Websites, mobile coordination, quoting, dispatch visibility and programme assurance for construction and field-service firms.',
  },
  'professional-services': {
    title: 'Technology for Professional Services | ITWala',
    description:
      'Workflow automation, client portals and AI assistants for advisory, legal, accounting and other professional-service firms.',
  },
  'manufacturing-distribution': {
    title: 'Technology for Manufacturing & Distribution | ITWala',
    description:
      'B2B ordering portals, catalogue platforms, integrations and workflow automation for manufacturers and distributors.',
  },
  charity: {
    title: 'Digital Platforms for Charities | ITWala',
    description:
      'Accessible, low-maintenance websites, booking, payments and member platforms for registered charities in Ireland.',
  },
  education: {
    title: 'Technology for Education & EdTech | ITWala',
    description:
      'Custom LMS platforms, live classrooms, assessments, payments and student portals for education providers.',
  },
  startups: {
    title: 'Technology for Startups & Scale-ups | ITWala',
    description:
      'Product strategy, MVP delivery, fractional CTO guidance and AI integration for founders and growing tech businesses.',
  },
};

const IndustryDetailPage: NextPage<IndustryDetailProps> = ({ industry }) => {
  const relatedCases = CASE_STUDIES_DATA.filter((cs) =>
    industry.relatedCaseStudySlugs.includes(cs.slug)
  );
  const seo = INDUSTRY_SEO[industry.slug];

  return (
    <>
      <SEOHead
        title={seo?.title || `${industry.name} | ITWala`}
        description={seo?.description || industry.description.slice(0, 155)}
        keywords={`${industry.name}, digital transformation, custom software, Fractional CTO Ireland`}
        canonicalUrl={`https://it-wala.com/industries/${industry.slug}`}
      />
      <main>
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
            <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6 flex items-center gap-2">
              <Link href="/" className="hover:text-primary-600">Home</Link>
              <span>/</span>
              <Link href="/industries" className="hover:text-primary-600">Industries</Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">{industry.shortName}</span>
            </nav>

            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-primary-500" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  Industry Focus
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-4">
                {industry.name}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {industry.description}
              </p>
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
              >
                Book a Business Technology Review
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Common Challenges</h2>
              <ul className="space-y-3">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="w-2 h-2 rounded-full bg-accent-500 mt-2 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">How ITWala Helps</h2>
              <ul className="space-y-3">
                {industry.solutions.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Recommended Services</h2>
              <div className="flex flex-wrap gap-3">
                {industry.recommendedServices.map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-50 border border-primary-100 text-primary-700 text-sm font-semibold hover:bg-primary-100 transition-colors"
                  >
                    {svc.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>

            {relatedCases.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Case Studies</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedCases.map((cs) => (
                    <div key={cs.slug} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="relative w-11 h-11 rounded-xl bg-white border border-gray-200 p-1.5 flex items-center justify-center shrink-0">
                          {cs.logo ? (
                            <Image
                              src={cs.logo}
                              alt={`${cs.client} logo`}
                              width={36}
                              height={36}
                              className="object-contain max-h-8 w-auto"
                              unoptimized={cs.logo.endsWith('.svg')}
                            />
                          ) : (
                            <span className="text-xs font-extrabold text-primary-700">
                              {cs.client
                                .split(' ')
                                .map((w) => w[0])
                                .slice(0, 2)
                                .join('')}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">{cs.client}</h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 flex-1">{cs.solution}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="flex gap-4">
                          {cs.outcomes.slice(0, 2).map((o) => (
                            <div key={o.label}>
                              <div className="text-sm font-bold text-primary-600">{o.value}</div>
                              <div className="text-[10px] text-gray-500">{o.label}</div>
                            </div>
                          ))}
                        </div>
                        <a
                          href={cs.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-primary-600"
                          aria-label={`Visit ${cs.client}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: INDUSTRIES_DATA.map((ind) => ({ params: { slug: ind.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<IndustryDetailProps> = async ({ params }) => {
  const industry = INDUSTRIES_DATA.find((ind) => ind.slug === params?.slug);
  if (!industry) return { notFound: true };
  return { props: { industry } };
};

export default IndustryDetailPage;
