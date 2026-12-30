import { NextPage } from 'next';
import ServiceLandingTemplate from '@/components/consulting/ServiceLandingTemplate';

const WebMobileDevelopmentPage: NextPage = () => (
  <ServiceLandingTemplate
    seoTitle="Web & Mobile Application Development | ITWala"
    seoDescription="Fast, responsive web applications and cross-platform mobile apps using React, Next.js, and React Native."
    seoKeywords="Web Development Ireland, Mobile App Development, React Native, Next.js development"
    canonicalUrl="https://it-wala.com/services/web-mobile-development"
    badge="Web & Mobile Development"
    headline="High-Performance Web & Mobile Applications"
    subheadline="From customer-facing booking portals to iOS and Android apps with real-time tracking, payments, and cloud sync, built for reliability and growth."
    primaryCtaText="Discuss Your App Idea"
    primaryCtaHref="/book-consultation?service=Project+%26+Product+Development"
    problems={[
      'Slow or outdated websites losing mobile customers and search rankings',
      'Field teams or customers needing intuitive iOS and Android mobile experiences',
      'Fragile checkout, booking, or onboarding flows reducing conversions',
      'High cost of maintaining separate native codebases',
    ]}
    deliverables={[
      'Responsive UI/UX design system & interactive prototypes',
      'SEO-ready Next.js web applications',
      'Cross-platform React Native iOS & Android builds',
      'Payment, auth, notification & analytics integration',
    ]}
    capabilities={[
      { title: 'Next.js & React Web Apps', description: 'Fast, SEO-friendly web platforms engineered for Core Web Vitals.' },
      { title: 'React Native Mobile Apps', description: 'Shared-codebase iOS and Android applications with native performance.' },
      { title: 'E-Commerce & Booking Flows', description: 'Stripe, SumUp, invoicing, and automated appointment scheduling.' },
      { title: 'Accessibility (WCAG 2.2 AA)', description: 'Inclusive, keyboard-friendly interfaces built for every device.' },
      { title: 'Real-Time Features', description: 'Live GPS tracking, notifications, dashboards, and WebRTC sessions.' },
      { title: 'Launch & Release Support', description: 'CI/CD deployment pipelines and ongoing optimisation.' },
    ]}
    faqs={[
      { q: 'Do you build both iOS and Android apps?', a: 'Yes. Using React Native we deliver both iOS and Android from a single maintainable codebase, lowering cost and accelerating time to market.' },
      { q: 'Can you redesign and modernise an existing website?', a: 'Yes. We preserve existing SEO equity, URLs, and analytics while upgrading speed, mobile UX, and conversion paths.' },
    ]}
  />
);

export default WebMobileDevelopmentPage;
