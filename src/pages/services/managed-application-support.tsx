import { NextPage } from 'next';
import ServiceLandingTemplate from '@/components/consulting/ServiceLandingTemplate';

const ManagedApplicationSupportPage: NextPage = () => (
  <ServiceLandingTemplate
    seoTitle="Managed Application Support & Maintenance | ITWala"
    seoDescription="Proactive application maintenance, monitoring, bug fixes, security updates, and continuous enhancements for business-critical software."
    seoKeywords="Managed Application Support, software maintenance Ireland, web app support, SLA engineering"
    canonicalUrl="https://it-wala.com/services/managed-application-support"
    badge="Managed Application Support"
    headline="Keep Your Critical Applications Secure, Fast & Dependable"
    subheadline="Ongoing technical stewardship, monitoring, dependency updates, and incremental enhancements so your business never gets stalled by downtime or tech debt."
    primaryCtaText="Discuss Support Coverage"
    primaryCtaHref="/book-consultation?service=Project+%26+Product+Development"
    problems={[
      'No dedicated engineer to fix urgent bugs or production issues quickly',
      'Outdated dependencies and unpatched platforms increasing security risk',
      'Slow turnaround for small improvements and business requests',
      'Lost knowledge when previous contractors or agencies move on',
    ]}
    deliverables={[
      'Onboarding codebase & infrastructure health review',
      'Monitoring, uptime awareness & incident response',
      'Scheduled dependency, security & performance updates',
      'Monthly enhancement allocation & summary reporting',
    ]}
    capabilities={[
      { title: 'Proactive Maintenance', description: 'Keep frameworks, libraries, and integrations healthy before issues arise.' },
      { title: 'Bug Resolution & Fixes', description: 'Structured triage, root-cause analysis, and tested production patches.' },
      { title: 'Performance Tuning', description: 'Database query checks, caching, and Core Web Vitals improvements.' },
      { title: 'Incremental Enhancements', description: 'Steady delivery of new features, reports, and workflow tweaks.' },
      { title: 'Backup & Resilience Checks', description: 'Periodic verification of backups, environment configs, and recovery steps.' },
      { title: 'Transparent Reporting', description: 'Clear monthly summary of work completed, risks, and recommendations.' },
    ]}
    faqs={[
      { q: 'Can you take over an application built by another team?', a: 'Yes. We begin with a structured onboarding audit to document architecture, credentials, risks, and deployment pipelines before assuming support.' },
      { q: 'Are unlimited changes included?', a: 'No. Every retainer defines clear monthly capacity and response boundaries so priorities stay predictable and transparent.' },
    ]}
  />
);

export default ManagedApplicationSupportPage;
