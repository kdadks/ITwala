import { NextPage } from 'next';
import ServiceLandingTemplate from '@/components/consulting/ServiceLandingTemplate';

const CustomSoftwareDevelopmentPage: NextPage = () => (
  <ServiceLandingTemplate
    seoTitle="Custom Software Development | Ireland, UK & India | ITWala"
    seoDescription="Tailored enterprise software, cloud platforms, APIs, and business applications engineered for reliability, security, and scale."
    seoKeywords="Custom Software Development Ireland, enterprise software, API development, full-stack engineering"
    canonicalUrl="https://it-wala.com/services/custom-software-development"
    badge="Custom Software Development"
    headline="Scalable Software Built Around Your Business Operations"
    subheadline="We design, architect, and engineer custom web platforms, APIs, and internal systems that eliminate manual bottlenecks and grow with your organisation."
    primaryCtaText="Discuss Your Project"
    primaryCtaHref="/book-consultation?service=Project+%26+Product+Development"
    problems={[
      'Off-the-shelf software forces awkward workarounds and duplicate data entry',
      'Legacy tools are slow, brittle, or expensive to maintain and license',
      'Disconnected systems prevent real-time reporting and decision-making',
      'You need a dependable engineering partner with senior architecture oversight',
    ]}
    deliverables={[
      'Solution architecture & technical specification',
      'Full-stack production software with automated checks',
      'API & third-party payment / CRM / ERP integrations',
      'Cloud deployment, monitoring & handover documentation',
    ]}
    capabilities={[
      { title: 'Full-Stack Web Platforms', description: 'Modern TypeScript, React, Next.js, Node.js, and PostgreSQL applications.' },
      { title: 'API & Systems Integration', description: 'Secure REST/webhook integrations connecting payments, CRMs, ERPs, and cloud services.' },
      { title: 'Legacy Modernisation', description: 'Incremental migration from outdated tools to maintainable cloud architectures.' },
      { title: 'B2B Portals & Dashboards', description: 'Self-service ordering, booking, invoicing, and analytics portals for teams and clients.' },
      { title: 'Security & Performance', description: 'Role-based access, validation, auditability, and Core Web Vitals engineering.' },
      { title: 'Long-Term Ownership', description: 'Clean codebases, documentation, and optional managed application support.' },
    ]}
    faqs={[
      { q: 'How do you scope custom software projects?', a: 'We begin with a focused discovery phase to align requirements, architecture, milestones, and fixed or phased budget options before full engineering starts.' },
      { q: 'Who owns the source code?', a: 'You retain 100% ownership of your bespoke source code, intellectual property, and cloud accounts upon agreed milestone completion.' },
    ]}
  />
);

export default CustomSoftwareDevelopmentPage;
