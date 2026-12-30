import { NextPage } from 'next';
import ServiceLandingTemplate from '@/components/consulting/ServiceLandingTemplate';

const AIAutomationPage: NextPage = () => (
  <ServiceLandingTemplate
    seoTitle="AI Integration & Business Automation | ITWala"
    seoDescription="Practical AI workflows, intelligent agents, document processing, and business process automation tailored for real ROI."
    seoKeywords="AI Integration Ireland, Business Automation, AI workflow automation, agentic AI consulting"
    canonicalUrl="https://it-wala.com/services/ai-automation"
    badge="AI Integration & Automation"
    headline="Practical AI & Automation That Saves Real Hours"
    subheadline="We move beyond hype to embed reliable AI assistants, automated workflows, and system integrations directly into your everyday business operations."
    primaryCtaText="Explore AI Opportunities"
    primaryCtaHref="/book-consultation?service=Technology+Transformation"
    problems={[
      'Teams spend hours each week on repetitive triage, reporting, and data entry',
      'Uncertainty over which AI tools are safe, accurate, and worth paying for',
      'Disconnected SaaS apps creating manual copy-paste workflows',
      'Concerns over privacy, hallucinations, and data governance',
    ]}
    deliverables={[
      'Prioritised AI & Automation Opportunity Assessment',
      'Production workflow automations & API integrations',
      'Human-in-the-loop AI copilots & knowledge assistants',
      'Team enablement & governance guidelines',
    ]}
    capabilities={[
      { title: 'Workflow Automation', description: 'Automate lead routing, invoicing, onboarding, notifications, and reporting.' },
      { title: 'RAG & Knowledge Assistants', description: 'Ground AI responses safely in your approved documents and data.' },
      { title: 'Document & Email Processing', description: 'Extract, classify, and route structured information from incoming requests.' },
      { title: 'AI Product Features', description: 'Embed smart search, recommendations, and comparison tools inside your SaaS.' },
      { title: 'Governance & Guardrails', description: 'Role-based access, validation, human approval steps, and cost monitoring.' },
      { title: 'Staff AI Enablement', description: 'Hands-on training delivered with ITWala Academy to drive adoption.' },
    ]}
    faqs={[
      { q: 'Where should a growing business start with AI?', a: 'Start with a high-frequency, low-risk internal workflow, such as enquiry triage, document drafting, or reporting, where time savings can be measured within weeks.' },
      { q: 'How do you handle data privacy?', a: 'We apply least-privilege access, minimise sensitive data sent to external models, and design clear human-in-the-loop controls aligned with GDPR principles.' },
    ]}
  />
);

export default AIAutomationPage;
