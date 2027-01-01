import { NextPage } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { ArrowRight, ExternalLink, Quote } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import { CASE_STUDIES_DATA, CaseStudyItem } from '@/data/consultingData';
import { trackEvent } from '@/utils/analytics';

const CaseStudiesPage: NextPage = () => {
  const supabase = useSupabaseClient();
  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>(CASE_STUDIES_DATA);
  const [category, setCategory] = useState('All');
  const viewedRef = useRef(false);

  useEffect(() => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    trackEvent(supabase, 'case_study_view', {
      page_path: '/case-studies',
      category: 'All',
    });
  }, [supabase]);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const [{ data }, { data: seamusMedia }] = await Promise.all([
          supabase
            .from('content_sections')
            .select('content')
            .eq('name', 'page_case_studies_catalog')
            .maybeSingle(),
          supabase
            .from('media_assets')
            .select('public_url, original_name')
            .eq('type', 'image')
            .or('original_name.ilike.%seamus%,original_name.ilike.%foy%')
            .limit(1)
            .maybeSingle(),
        ]);

        let list: CaseStudyItem[] = CASE_STUDIES_DATA;
        if (data?.content) {
          const parsed =
            typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
          if (Array.isArray(parsed) && parsed.length > 0) list = parsed;
        }

        if (seamusMedia?.public_url) {
          list = list.map((cs) =>
            !cs.logo && cs.slug.includes('seamus')
              ? { ...cs, logo: seamusMedia.public_url }
              : cs
          );
        }

        if (active) setCaseStudies(list);
      } catch {
        // Keep default fallback list
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, [supabase]);

  const categories = ['All', ...Array.from(new Set(caseStudies.map((c) => c.category)))];
  const filtered =
    category === 'All'
      ? caseStudies
      : caseStudies.filter((cs) => cs.category === category);

  const caseStudiesSchema = {
    '@context': 'https://schema.org',
    '@graph': caseStudies.map((cs) => ({
      '@type': 'CreativeWork',
      '@id': `https://it-wala.com/case-studies#${cs.slug}`,
      name: cs.title,
      headline: cs.title,
      description: cs.solution,
      about: {
        '@type': 'Thing',
        name: `${cs.client} — ${cs.industry}`,
      },
      creator: {
        '@id': 'https://it-wala.com/#organization',
      },
      url: `https://it-wala.com/case-studies#${cs.slug}`,
      ...(cs.technologies?.length ? { keywords: cs.technologies.join(', ') } : {}),
    })),
  };

  return (
    <>
      <SEOHead
        title="Client Case Studies | ITWala"
        description="Real technology outcomes for clients in Ireland, the UK and India, plus the products we build and operate ourselves."
        keywords="ITWala case studies, client outcomes, software delivery examples, digital transformation case studies"
        canonicalUrl="https://it-wala.com/case-studies"
        schema={caseStudiesSchema}
      />
      <main>
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-primary-500" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  Proven Delivery
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-5">
                Client Case Studies
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Real challenges solved, modern technologies applied, and measurable outcomes delivered across Ireland, UK, and India.
              </p>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Browse Full Interactive Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    trackEvent(supabase, 'case_study_view', {
                      page_path: '/case-studies',
                      category: cat,
                    });
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    category === cat
                      ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-8">
              {filtered.map((cs) => (
                <article
                  key={cs.slug}
                  className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden"
                >
                  <div className="h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500" />
                  <div className="p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="relative w-14 h-14 rounded-2xl bg-gray-50 border border-gray-200 p-2 flex items-center justify-center shrink-0">
                          {cs.logo ? (
                            <Image
                              src={cs.logo}
                              alt={`${cs.client} logo`}
                              width={44}
                              height={44}
                              className="object-contain max-h-10 w-auto"
                              unoptimized={cs.logo.endsWith('.svg')}
                            />
                          ) : (
                            <span className="text-sm font-extrabold text-primary-700">
                              {cs.client
                                .split(' ')
                                .map((w) => w[0])
                                .slice(0, 2)
                                .join('')}
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-primary-600">
                            {cs.industry} · {cs.category}
                          </div>
                          <h2 className="text-2xl font-bold text-gray-900">{cs.title}</h2>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Business Challenge
                          </h3>
                          <p className="text-sm text-gray-700 leading-relaxed">{cs.challenge}</p>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                            Solution Delivered
                          </h3>
                          <p className="text-sm text-gray-700 leading-relaxed">{cs.solution}</p>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Approach &amp; Technology
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">{cs.approach}</p>
                        <div className="flex flex-wrap gap-2">
                          {cs.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg border border-gray-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {cs.testimonial && (
                        <blockquote className="bg-primary-50/60 border-l-4 border-primary-500 rounded-r-xl p-4 text-sm text-gray-700 italic flex gap-3">
                          <Quote className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                          <div>
                            &ldquo;{cs.testimonial.quote}&rdquo;
                            <footer className="not-italic text-xs font-semibold text-gray-900 mt-1.5">
                             , {cs.testimonial.author}, {cs.testimonial.role}
                            </footer>
                          </div>
                        </blockquote>
                      )}
                    </div>

                    <div className="lg:col-span-4 flex flex-col justify-between bg-gray-50 rounded-2xl border border-gray-200 p-6">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                          Verified Outcomes
                        </h3>
                        <div className="space-y-4">
                          {cs.outcomes.map((o) => (
                            <div key={o.label} className="pb-3 border-b border-gray-200 last:border-0 last:pb-0">
                              <div className="text-2xl font-extrabold text-primary-600 leading-none">
                                {o.value}
                              </div>
                              <div className="text-xs text-gray-600 mt-1">{o.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 space-y-2">
                        <a
                          href={cs.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-gray-300 text-gray-800 text-sm font-semibold hover:border-primary-400 hover:text-primary-700 transition-colors"
                        >
                          Visit Live Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <Link
                          href="/book-consultation"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
                        >
                          Discuss a Similar Project
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default CaseStudiesPage;
