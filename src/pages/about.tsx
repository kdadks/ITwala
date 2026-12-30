import { NextPage } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Globe2,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import CompanyMission from '../components/about/CompanyMission';
import SEOHead from '@/components/seo/SEOHead';
import { useCMSData } from '@/lib/cms';

const DEFAULT_ABOUT_CMS = {
  hero: {
    badge: 'Our Story · Leadership & Mission',
    title: 'About ITWala',
    subtitle:
      'Three integrated business arms spanning Technology Consulting, Project & Product Development, and ITWala Academy across Ireland, UK, and India.',
    primaryCtaText: 'Our Story',
    primaryCtaLink: '#our-story',
  },
  seo: {
    metaTitle: 'About ITWala | 100+ Years Enterprise IT Transformation Leadership',
    metaDescription:
      'ITWala combines approximately 100+ years of collective leadership experience in large enterprise-scale IT transformation across Technology Consulting, Product Development, and AI Academy.',
    keywords:
      'About ITWala, enterprise IT transformation leadership, Fractional CTO Ireland, product development, AI academy',
    ogImage: '',
  },
};

const BUSINESS_ARMS = [
  {
    icon: Briefcase,
    title: 'Technology Consulting',
    description:
      'Fractional CTO leadership, digital transformation, technology strategy, health checks, and programme recovery backed by the ITWala Transform360™ framework.',
    href: '/fractional-cto-ireland',
    cta: 'Explore Consulting',
    accentBg: 'bg-primary-50',
    accentText: 'text-primary-600',
  },
  {
    icon: Code2,
    title: 'Project & Product Development',
    description:
      'Custom software engineering, web and mobile applications, MVP development, AI workflow automation, and managed application support.',
    href: '/services/custom-software-development',
    cta: 'Explore Development',
    accentBg: 'bg-secondary-50',
    accentText: 'text-secondary-600',
  },
  {
    icon: GraduationCap,
    title: 'ITWala Academy',
    description:
      'Practical AI education, crash courses, internships, workshops, and career programmes empowering students and working professionals.',
    href: '/academy',
    cta: 'Explore Academy',
    accentBg: 'bg-accent-50',
    accentText: 'text-accent-600',
  },
];

const LEADERSHIP_STATS = [
  { value: '100+ yrs', label: 'Combined Enterprise IT Transformation Experience' },
  { value: '3 Arms', label: 'Consulting, Development & Academy' },
  { value: '3 Markets', label: 'Ireland, United Kingdom & India' },
  { value: 'Transform360™', label: 'Structured Delivery Framework' },
];

const TEAM_EXPERTISE = [
  'AI Strategy',
  'AI Transformation',
  'Agentic Workflow Transformation',
  'SaaS Implementation',
  'Cyber Security',
  'Data Modeling',
  'Supply Chain',
  'Retail',
  'Healthcare',
  'Banking',
  'CRM',
  'Digital Transformation',
  'Enterprise Architecture',
  'Programme Recovery',
];

const About: NextPage = () => {
  const { cmsData } = useCMSData('about', DEFAULT_ABOUT_CMS);
  const hero = cmsData.hero || DEFAULT_ABOUT_CMS.hero;
  const seo = cmsData.seo || DEFAULT_ABOUT_CMS.seo;

  return (
    <>
      <SEOHead
        title={seo.metaTitle}
        description={seo.metaDescription}
        keywords={seo.keywords}
        canonicalUrl="https://it-wala.com/about"
        ogImage={seo.ogImage}
      />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-primary-500/40 to-transparent hidden lg:block" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-10 lg:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-primary-500 shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  {hero.badge || DEFAULT_ABOUT_CMS.hero.badge}
                </span>
              </div>
              <h1 className="font-serif text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] leading-[1.06] text-gray-900 mb-4">
                {hero.title || DEFAULT_ABOUT_CMS.hero.title}
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[3px] h-9 bg-accent-500 rounded-full shrink-0" />
                <p className="text-[1.02rem] text-gray-600 font-medium leading-snug">
                  {hero.subtitle || DEFAULT_ABOUT_CMS.hero.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#our-story"
                  className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white h-11 px-6 rounded-xl font-semibold text-sm shadow-sm transition-colors"
                >
                  Our Story &amp; Leadership
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-gray-300 bg-white text-gray-800 hover:border-primary-400 hover:text-primary-700 font-semibold text-sm transition-colors"
                >
                  Book a Consultation
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Leadership Experience Highlight */}
        <section className="py-10 md:py-12 bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-primary-100 shadow-sm p-6 sm:p-8 lg:p-10">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 text-[11px] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-full mb-4">
                    <Award className="w-3.5 h-3.5" />
                    Enterprise Leadership Pedigree
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                    Approximately 100+ Years of Combined Large Enterprise IT Transformation Experience
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                    ITWala&apos;s leadership team brings approximately 100+ years of combined experience leading complex, large enterprise-scale IT transformations, digital operating model changes, architecture governance, and mission-critical programme delivery across global organisations.
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Today, we bring that enterprise discipline directly to growing SMEs, startups, and institutions through accessible advisory, pragmatic engineering, and practical AI education.
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  {LEADERSHIP_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex flex-col justify-center"
                    >
                      <div className="text-xl sm:text-2xl font-extrabold text-primary-600 leading-tight">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-600 mt-1 leading-snug">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500 mb-3">
                  Core Team Expertise &amp; Domain Depth
                </h3>
                <div className="flex flex-wrap gap-2">
                  {TEAM_EXPERTISE.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-100 text-primary-800 text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Cards */}
        <CompanyMission missionData={cmsData.mission_cards} />

        {/* Three Business Arms */}
        <section className="py-10 md:py-12 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Three Integrated Business Arms
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Supporting business leaders, product teams, and future technologists under one unified platform.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BUSINESS_ARMS.map((arm) => {
                const Icon = arm.icon;
                return (
                  <div
                    key={arm.title}
                    className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${arm.accentBg} ${arm.accentText} flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{arm.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">
                      {arm.description}
                    </p>
                    <Link
                      href={arm.href}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${arm.accentText} hover:underline`}
                    >
                      {arm.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section id="our-story" className="py-10 md:py-12 bg-white scroll-mt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-5"
              >
                <div className="relative h-[280px] sm:h-[340px] rounded-2xl overflow-hidden bg-gray-50 border border-gray-200 shadow-sm p-6">
                  <Image
                    src={cmsData.our_story?.image || '/images/IT - WALA_logo (1).png'}
                    alt="ITWala"
                    fill
                    className="object-contain p-6"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  {cmsData.our_story?.title || 'Our Story'}
                </h2>
                <p className="text-primary-700 font-semibold text-sm mb-4">
                  {cmsData.our_story?.motto || 'Innovate today for a better tomorrow.'}
                </p>
                {(cmsData.our_story?.paragraphs || [
                  'ITWala operates as an integrated technology company uniting senior enterprise consulting, custom product development, and practical AI education.',
                  'Guided by leadership with approximately 100+ years of combined large enterprise-scale IT transformation experience, our Ireland-led engagement model delivers strategy, governance, and international execution across Ireland, the UK, and India.',
                  'Through ITWala Academy, we bridge the gap between learning and real-world industry delivery with hands-on AI, software engineering, and product programmes alongside active client projects.',
                ]).map((p: string, i: number) => (
                  <p key={i} className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3 last:mb-0">
                    {p}
                  </p>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="py-10 md:py-12 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600 mb-2">
                <Globe2 className="w-4 h-4" />
                Ireland-Led, Internationally Delivered
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                {cmsData.global_presence?.sectionTitle || 'Our Global Presence'}
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                {cmsData.global_presence?.sectionSubtitle ||
                  'Serving clients, partners, and learners across Ireland, the United Kingdom, and India.'}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {(cmsData.global_presence?.locations || [
                { country: 'Ireland', city: 'Dublin' },
                { country: 'United Kingdom', city: 'London' },
                { country: 'India', city: 'Bengaluru' },
                { country: 'India', city: 'Lucknow' },
              ]).map((loc: any, i: number) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm text-center"
                >
                  <MapPin className="w-6 h-6 text-primary-600 mx-auto mb-2.5" />
                  <h3 className="text-base font-bold text-gray-900">{loc.country}</h3>
                  <p className="text-sm text-gray-600">{loc.city}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm max-w-2xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 text-primary-600 font-semibold text-sm mb-3">
                <ShieldCheck className="w-4 h-4" />
                Get In Touch
              </div>
              <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm text-gray-600">
                <p>
                  <span className="font-semibold text-gray-900 block">Email</span>
                  {cmsData.global_presence?.contactInfo?.email || 'contact@it-wala.com'}
                </p>
                <p>
                  <span className="font-semibold text-gray-900 block">Phone</span>
                  {cmsData.global_presence?.contactInfo?.phone || '+353-871673225'}
                </p>
                <p>
                  <span className="font-semibold text-gray-900 block">Office Hours</span>
                  {cmsData.global_presence?.contactInfo?.officeHours || 'Mon to Fri: 9 AM to 5 PM'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
