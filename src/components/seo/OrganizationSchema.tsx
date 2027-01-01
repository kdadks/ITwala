import React from 'react';

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://it-wala.com/#organization',
  name: 'ITWala',
  alternateName: 'IT Wala',
  description:
    'Senior technology leadership and software delivery for SMEs across Ireland, the UK, Europe, and India: fractional CTO advisory, technology health checks, custom software, AI automation, and ITWala Academy.',
  url: 'https://it-wala.com',
  logo: 'https://it-wala.com/images/itwala-logo.png',
  image: 'https://it-wala.com/images/itwala-logo.png',
  sameAs: [
    'https://www.linkedin.com/company/itwala',
    'https://twitter.com/itwala',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dublin',
    addressCountry: 'IE',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+353-871673225',
    contactType: 'customer service',
    email: 'contact@it-wala.com',
    availableLanguage: ['English', 'Hindi'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'ITWala Services & Solutions',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Fractional CTO Services',
          description:
            'Part-time CTO leadership for growing SMEs: strategy, vendor oversight, risk and delivery governance.',
          provider: { '@id': 'https://it-wala.com/#organization' },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Technology Health Check',
          description:
            'A fixed-price, 1–2 week independent review of systems, vendors, spend, risks and AI opportunities.',
          provider: { '@id': 'https://it-wala.com/#organization' },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Software Development',
          description:
            'Custom web platforms, APIs, integrations and internal tools built around how your business operates.',
          provider: { '@id': 'https://it-wala.com/#organization' },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Integration & Business Automation',
          description:
            'Practical AI copilots, RAG assistants, document processing and workflow automation with human oversight.',
          provider: { '@id': 'https://it-wala.com/#organization' },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'EducationalOccupationalProgram',
          name: 'ITWala Academy',
          description:
            'Hands-on AI, machine learning, agentic AI and software courses, workshops and internships for students and professionals.',
          provider: { '@id': 'https://it-wala.com/#organization' },
        },
      },
    ],
  },
};

const OrganizationSchema: React.FC = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
  />
);

export default OrganizationSchema;
