import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Code2, GraduationCap, CheckCircle2 } from 'lucide-react';

interface ServiceShowcaseProps {
  showcaseData?: any;
}

const THREE_ARMS = [
  {
    icon: Briefcase,
    title: 'Technology Consulting',
    tagline: 'Senior Leadership & Governance',
    description:
      'Fractional CTO advisory, digital transformation, architecture assessments, and programme recovery backed by 100+ years of combined leadership experience in large enterprise IT transformation.',
    highlights: [
      'Fractional CTO & executive governance',
      'Transform360™ strategy & roadmaps',
      'Technology health checks & risk reviews',
    ],
    ctaText: 'Explore Consulting',
    ctaLink: '/services/fractional-cto',
    accentBg: 'bg-primary-50',
    accentText: 'text-primary-600',
    accentBorder: 'border-primary-100 hover:border-primary-300',
    btnClass: 'bg-primary-600 hover:bg-primary-700 text-white',
  },
  {
    icon: Code2,
    title: 'Project & Product Development',
    tagline: 'Scalable Engineering Delivery',
    description:
      'End-to-end software engineering, custom web and mobile applications, MVPs, practical AI integrations, and managed support built for long-term reliability.',
    highlights: [
      'Custom software, web & mobile apps',
      'Product discovery & rapid MVPs',
      'AI workflow automation & support',
    ],
    ctaText: 'Explore Development',
    ctaLink: '/services/custom-software-development',
    accentBg: 'bg-secondary-50',
    accentText: 'text-secondary-600',
    accentBorder: 'border-secondary-100 hover:border-secondary-300',
    btnClass: 'bg-secondary-600 hover:bg-secondary-700 text-white',
  },
  {
    icon: GraduationCap,
    title: 'ITWala Academy',
    tagline: 'AI Education & Career Growth',
    description:
      'Hands-on AI courses, Agentic AI programmes, prompt engineering, product management, internships, and live workshops for students and professionals.',
    highlights: [
      'AI, ML & Agentic AI programmes',
      'AI for Business & Young Champs',
      'Internships, workshops & certifications',
    ],
    ctaText: 'Explore Academy',
    ctaLink: '/academy',
    accentBg: 'bg-accent-50',
    accentText: 'text-accent-600',
    accentBorder: 'border-accent-100 hover:border-accent-300',
    btnClass: 'bg-accent-600 hover:bg-accent-700 text-white',
  },
];

const ServiceShowcase: React.FC<ServiceShowcaseProps> = ({ showcaseData }) => {
  const sectionTitle = showcaseData?.sectionTitle || 'Three Pillars of IT Excellence';
  const sectionSubtitle =
    showcaseData?.sectionSubtitle ||
    'Whether you need executive technology leadership, a digital product built, or practical AI training, we support every stage of your journey.';

  return (
    <section className="py-10 md:py-12 bg-gray-50 relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto">
            {sectionSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {THREE_ARMS.map((arm, idx) => {
            const Icon = arm.icon;
            return (
              <motion.div
                key={arm.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`bg-white rounded-2xl p-6 sm:p-7 border ${arm.accentBorder} shadow-sm hover:shadow-md transition-all flex flex-col`}
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl ${arm.accentBg} ${arm.accentText} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">{arm.title}</h3>
                    <p className={`text-xs font-semibold ${arm.accentText}`}>{arm.tagline}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-5">{arm.description}</p>

                <ul className="space-y-2 mb-6 flex-1">
                  {arm.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className={`w-4 h-4 ${arm.accentText} shrink-0 mt-0.5`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={arm.ctaLink}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm transition-colors ${arm.btnClass}`}
                >
                  {arm.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceShowcase;
