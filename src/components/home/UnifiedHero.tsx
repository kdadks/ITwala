import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useCMSData } from '@/lib/cms';

const DEFAULT_HOME_CMS = {
  hero: {
    badge: 'Ireland, UK & India · Three Integrated Business Arms',
    title: 'Technology Leadership, Digital Innovation & AI Education Under One Roof.',
    subtitle:
      'ITWala helps businesses make smarter technology decisions, build scalable digital products and transform operations, while empowering the next generation of professionals through practical AI education.',
    subTagline: "IT, It's Simple · Consulting, Product Delivery & AI Academy",
    primaryCtaText: 'Explore Business Services',
    primaryCtaLink: '/services',
    secondaryCtaText: 'Explore ITWala Academy',
    secondaryCtaLink: '/academy',
    bgImage: '',
  },
  seo: {
    metaTitle: 'ITWala - Technology Consulting, Product Development & AI Academy',
    metaDescription:
      'Technology leadership, digital transformation, custom software development, and practical AI education across Ireland, UK, and India.',
  },
};

const PILLARS = [
  {
    image: '/images/Professional Team Brainstorming Session.jpeg',
    imageAlt: 'Executive technology consulting session',
    title: 'Technology Consulting',
    description:
      'Fractional CTO leadership, digital transformation, strategy, and programme recovery governance.',
    cta: 'Explore Consulting',
    href: '/services/fractional-cto',
    accentText: 'text-primary-600',
    accentBorder: 'hover:border-primary-300',
  },
  {
    image: '/images/Tech-Savvy Professional in a Multiscreen Workspace.jpeg',
    imageAlt: 'Software engineering and product development workspace',
    title: 'Project & Product Development',
    description:
      'Custom software, web and mobile apps, MVPs, AI workflow automation, and managed support.',
    cta: 'Explore Development',
    href: '/services/custom-software-development',
    accentText: 'text-secondary-600',
    accentBorder: 'hover:border-secondary-300',
  },
  {
    image: '/images/itwala-academy-hero.jpg',
    imageAlt: 'ITWala Academy AI education programme',
    title: 'ITWala Academy',
    description:
      'Practical AI education, crash courses, internships, workshops, and career-focused learning.',
    cta: 'Explore Academy',
    href: '/academy',
    accentText: 'text-accent-600',
    accentBorder: 'hover:border-accent-300',
  },
];

const UnifiedHero = () => {
  const { cmsData } = useCMSData('home', DEFAULT_HOME_CMS);
  const hero = (cmsData.hero || DEFAULT_HOME_CMS.hero) as any;

  const badgeText = hero.badge || DEFAULT_HOME_CMS.hero.badge;
  const title = hero.title || DEFAULT_HOME_CMS.hero.title;
  const subTagline = hero.subTagline || DEFAULT_HOME_CMS.hero.subTagline;
  const subtitle = hero.subtitle || DEFAULT_HOME_CMS.hero.subtitle;
  const primaryCtaText = hero.primaryCtaText || DEFAULT_HOME_CMS.hero.primaryCtaText;
  const primaryCtaLink = hero.primaryCtaLink || DEFAULT_HOME_CMS.hero.primaryCtaLink;
  const secondaryCtaText = hero.secondaryCtaText || DEFAULT_HOME_CMS.hero.secondaryCtaText;
  const secondaryCtaLink = hero.secondaryCtaLink || DEFAULT_HOME_CMS.hero.secondaryCtaLink;

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-primary-500/40 to-transparent hidden lg:block" />

      {hero.bgImage && (
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.bgImage} alt="Hero background" className="w-full h-full object-cover" />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-10 lg:pb-12 z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Core Message */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3.5 mb-5">
              <Image
                src="/images/IT-WALA-logo-64x64.png"
                alt="IT Wala Logo"
                width={44}
                height={44}
                className="object-contain rounded-xl"
                priority
              />
              <div className="flex items-center gap-2.5">
                <div className="h-px w-8 bg-primary-500 shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary-600">
                  {badgeText}
                </span>
              </div>
            </div>

            <h1 className="font-serif text-[1.9rem] sm:text-[2.25rem] lg:text-[2.45rem] xl:text-[2.65rem] leading-[1.12] text-gray-900 mb-5">
              {title === DEFAULT_HOME_CMS.hero.title ? (
                <>
                  Technology Leadership, Innovation
                  <br className="hidden sm:inline" />
                  {' '}&amp; AI Education Under One Roof.
                </>
              ) : (
                title
              )}
            </h1>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-[3px] h-8 bg-accent-500 rounded-full shrink-0" />
              <p className="text-[0.98rem] text-gray-700 font-medium leading-snug">
                {subTagline}
              </p>
            </div>

            <p className="text-[0.95rem] text-gray-600 leading-[1.75] max-w-[600px] mb-7">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={primaryCtaLink}
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white h-12 px-6 rounded-xl font-semibold text-sm shadow-md shadow-primary-500/20 transition-all duration-200"
              >
                {primaryCtaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={secondaryCtaLink}
                className="inline-flex items-center gap-2 h-12 px-6 rounded-xl border-2 border-accent-500 text-accent-700 hover:bg-accent-50 text-sm font-semibold transition-all duration-200"
              >
                <GraduationCap className="w-4 h-4" />
                {secondaryCtaText}
              </Link>
            </div>
          </motion.div>

          {/* Right: Three Executive Pillar Cards with Real Photography */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {PILLARS.map((pillar) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className={`group flex items-stretch overflow-hidden bg-white/95 backdrop-blur-sm border border-gray-200/90 ${pillar.accentBorder} rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300`}
              >
                <div className="relative w-28 sm:w-32 shrink-0 overflow-hidden bg-gray-100">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="128px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 pointer-events-none" />
                </div>

                <div className="p-4 flex flex-col justify-between min-w-0 flex-1">
                  <div>
                    <h2 className="text-[15px] font-bold text-gray-900 leading-snug mb-1 group-hover:text-primary-700 transition-colors">
                      {pillar.title}
                    </h2>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                      {pillar.description}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold mt-2.5 ${pillar.accentText}`}
                  >
                    {pillar.cta}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedHero;
