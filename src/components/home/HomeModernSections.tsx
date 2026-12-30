import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CHALLENGES, INDUSTRIES_DATA } from '@/data/consultingData';
import { RESOURCES_DATA } from '@/data/resourcesData';

export const BusinessChallengesSection = () => (
  <section className="py-10 md:py-12 bg-white border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center mb-8">
        <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600 bg-primary-50 px-3.5 py-1 rounded-full mb-3">
          How Can We Help?
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Solve the Challenge Holding You Back
        </h2>
        <p className="text-gray-600 text-base">
          Choose the path that matches your immediate business or learning priority.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BUSINESS_CHALLENGES.map((item, idx) => {
          const isAcademy = item.arm === 'Academy';
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-2xl p-6 border flex flex-col transition-all hover:shadow-md ${
                isAcademy
                  ? 'bg-accent-50/40 border-accent-200 hover:border-accent-400'
                  : 'bg-gray-50 border-gray-200 hover:border-primary-300'
              }`}
            >
              <span
                className={`self-start text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3 ${
                  isAcademy
                    ? 'bg-accent-100 text-accent-700'
                    : 'bg-primary-100 text-primary-700'
                }`}
              >
                {item.arm}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">
                {item.description}
              </p>
              <Link
                href={item.href}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                  isAcademy
                    ? 'text-accent-700 hover:text-accent-800'
                    : 'text-primary-600 hover:text-primary-700'
                }`}
              >
                {item.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export const IndustriesAndDeliverySection = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollIndustries = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -300 : 300;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
  <section className="py-10 md:py-12 bg-gray-50 border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Industries — single horizontal scrollable row */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600 mb-2">
              Industries We Serve
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Tailored Experience Across Key Sectors
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollIndustries('left')}
                aria-label="Scroll industries left"
                className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary-400 hover:text-primary-600 transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollIndustries('right')}
                aria-label="Scroll industries right"
                className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary-400 hover:text-primary-600 transition-colors shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <Link
              href="/industries"
              className="text-sm font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 whitespace-nowrap"
            >
              All Industries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-2"
        >
          {INDUSTRIES_DATA.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group w-[240px] sm:w-[270px] shrink-0 snap-start bg-white rounded-2xl border border-gray-200 p-5 hover:border-primary-400 hover:shadow-md transition-all flex flex-col"
            >
              <Building2 className="w-5 h-5 text-primary-600 mb-3" />
              <h3 className="font-bold text-gray-900 text-sm mb-1.5 group-hover:text-primary-700">
                {ind.shortName}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 flex-1">{ind.tagline}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-600">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* How We Work */}
      <div className="bg-white rounded-3xl border border-gray-200 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center shadow-sm">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600 mb-3">
            <Globe2 className="w-4 h-4" />
            How We Work
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ireland-Led Advisory with Scalable International Delivery
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            Backed by approximately 100+ years of combined leadership experience in large enterprise-scale IT transformation, our Ireland-led engagement model delivers strategy, architecture governance, and accountability supported by an international engineering team serving Ireland, the UK, and India.
          </p>
          <Link
            href="/digital-transformation-consulting"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            Explore ITWala Transform360™ <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
            <ShieldCheck className="w-5 h-5 text-primary-600 mb-2" />
            <div className="font-bold text-gray-900 text-sm mb-1">Senior Accountability</div>
            <p className="text-xs text-gray-600">Clear governance, RAID controls, and executive reporting.</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
            <Sparkles className="w-5 h-5 text-accent-600 mb-2" />
            <div className="font-bold text-gray-900 text-sm mb-1">Pragmatic Speed</div>
            <p className="text-xs text-gray-600">Fast diagnostics and measurable value from week one.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export const AcademySpotlightAndInsights = () => {
  const latestInsights = RESOURCES_DATA.slice(0, 3);

  return (
    <section className="py-10 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Academy Spotlight */}
        <div className="rounded-3xl bg-gradient-to-br from-accent-50 via-white to-primary-50 border border-accent-200 p-8 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-accent-700 bg-accent-100 px-3 py-1 rounded-full mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              ITWala Academy Spotlight
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Practical AI Education for Students, Professionals &amp; Businesses
            </h2>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-5">
              From AI for Young Champs and Agentic AI to Prompt Engineering, Product Management, Software Development, internships, and live workshops, ITWala Academy equips learners with real-world skills.
            </p>
            <div className="flex flex-wrap gap-2">
              {['AI for Business', 'Agentic AI & ML', 'Prompt Engineering', 'AI for Young Champs', 'Internships & Workshops'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white border border-accent-200 rounded-full text-xs font-semibold text-gray-800"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              href="/academy"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-semibold text-sm shadow-sm transition-colors"
            >
              Explore Academy Programmes
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/courses"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white border border-gray-300 text-gray-800 font-semibold text-sm hover:border-accent-400 transition-colors"
            >
              Browse All Courses
            </Link>
          </div>
        </div>

        {/* Latest Insights */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600 mb-2">
                Latest Insights
              </span>
              <h2 className="text-3xl font-bold text-gray-900">
                Articles &amp; AI Learning Guides
              </h2>
            </div>
            <Link
              href="/insights"
              className="text-sm font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
            >
              View All Insights <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestInsights.map((article) => (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className="group bg-gray-50 rounded-2xl border border-gray-200 p-6 hover:border-primary-400 hover:bg-white hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-primary-700 mb-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-2">
                  {article.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600">
                  <BookOpen className="w-4 h-4" />
                  Read Guide
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Final Dual CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-700 text-white p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Move Your Business or Career Forward?
          </h2>
          <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto mb-8">
            Whether you need senior technology leadership, a digital product built, or practical AI training, we are ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book-consultation"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-xl shadow-md hover:bg-gray-100 transition-colors"
            >
              Book a Business Technology Review
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/academy"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
            >
              Discover Our Learning Programmes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
