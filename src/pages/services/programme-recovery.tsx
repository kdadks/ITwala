import { NextPage } from 'next';
import StrategyRecoveryContent from '@/components/consulting/StrategyRecoveryContent';

const PROGRAMME_RECOVERY_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Programme Recovery & Delivery Assurance',
  serviceType: 'Programme Recovery',
  provider: { '@id': 'https://it-wala.com/#organization' },
  areaServed: ['IE', 'GB', 'IN'],
  url: 'https://it-wala.com/services/programme-recovery',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: 4000,
      maxPrice: 8000,
      priceCurrency: 'EUR',
      unitText: 'MONTH',
    },
  },
};

const ProgrammeRecoveryServicePage: NextPage = () => (
  <StrategyRecoveryContent
    seoTitle="Programme Recovery & Delivery Assurance | ITWala"
    seoDescription="Stabilise delayed or at-risk technology programmes with rapid diagnosis, re-baselined milestones and executive governance. Indicative €4,000–€8,000/month."
    canonicalUrl="https://it-wala.com/services/programme-recovery"
    schema={PROGRAMME_RECOVERY_SCHEMA}
  />
);

export default ProgrammeRecoveryServicePage;
