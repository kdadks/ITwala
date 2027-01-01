import { NextPage, GetServerSideProps } from 'next';
import Head from 'next/head';
import AcademyHero from '@/components/academy/AcademyHero';
import FeaturedCourses from '@/components/academy/FeaturedCourses';
import Categories from '@/components/academy/Categories';
import Testimonials from '@/components/home/Testimonials';
import CtaSection from '@/components/home/CtaSection';
import Locations from '@/components/about/Locations';
import SEOHead from '@/components/seo/SEOHead';
import { motion } from 'framer-motion';
import { useCMSData } from '@/lib/cms';
import { resolveCountryFromRequest, fromPagesReq } from '@/utils/countryDetection';

interface AcademyProps {
  initialCountry: string;
  initialCountryDetected: boolean;
}

const DEFAULT_ACADEMY_CMS = {
  hero: {
    badge: 'ITWala Academy · Official Learning Home',
    title: 'Welcome to ITWala Academy',
    subtitle: 'Practical AI education, crash courses, internships, and live workshops for students, young learners, and working professionals.',
    description: 'Build job-ready expertise in AI, Machine Learning, Agentic AI, Prompt Engineering, Product Management, and Software Development through hands-on projects and expert mentorship.',
    primaryCtaText: 'Browse Courses',
    primaryCtaLink: '/courses',
    secondaryCtaText: 'Free Resources',
    secondaryCtaLink: '/resources',
  },
  seo: {
    metaTitle: 'ITWala Academy | Practical AI & Software Training',
    metaDescription: 'Hands-on AI, machine learning, agentic AI and software courses, workshops and internships for students and professionals.',
    keywords: 'ITWala Academy, AI academy, AI crash course, AI for Business, AI for Young Champs, Agentic AI learning',
    ogImage: 'https://it-wala.com/images/itwala-academy-hero.jpg',
  },
};

const Academy: NextPage<AcademyProps> = ({ initialCountry, initialCountryDetected }) => {
  const { cmsData } = useCMSData('academy', DEFAULT_ACADEMY_CMS);
  const seo = cmsData?.seo || DEFAULT_ACADEMY_CMS.seo;

  return (
    <>
      <SEOHead
        title={seo.metaTitle}
        description={seo.metaDescription}
        keywords={seo.keywords}
        canonicalUrl="https://it-wala.com/academy"
        ogImage={seo.ogImage}
      />

      <main>
        <AcademyHero heroData={cmsData.hero} heroStats={cmsData.hero_stats} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Categories />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <FeaturedCourses
            initialCountry={initialCountry}
            initialCountryDetected={initialCountryDetected}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Testimonials testimonialsData={cmsData.testimonials} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <CtaSection ctaData={cmsData.cta} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Locations />
        </motion.div>
      </main>
    </>
  );
};

export default Academy;

export const getServerSideProps: GetServerSideProps<AcademyProps> = async (ctx) => {
  const resolution = resolveCountryFromRequest(fromPagesReq(ctx.req));
  return {
    props: {
      initialCountry: resolution.country,
      initialCountryDetected: resolution.detected,
    },
  };
};