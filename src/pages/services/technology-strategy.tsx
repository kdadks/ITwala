import { NextPage } from 'next';
import StrategyRecoveryContent from '@/components/consulting/StrategyRecoveryContent';

const TECHNOLOGY_STRATEGY_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Technology Strategy & Architecture Assessment',
  serviceType: 'Technology Strategy',
  provider: { '@id': 'https://it-wala.com/#organization' },
  areaServed: ['IE', 'GB', 'IN'],
  url: 'https://it-wala.com/services/technology-strategy',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: 4500,
      maxPrice: 8000,
      priceCurrency: 'EUR',
    },
  },
};

const TechnologyStrategyServicePage: NextPage = () => (
  <StrategyRecoveryContent
    seoTitle="Technology Strategy & Architecture | ITWala"
    seoDescription="Target architecture, build-vs-buy decisions and a costed technology roadmap, delivered in weeks for growing organisations. Indicative €4,500–€8,000."
    canonicalUrl="https://it-wala.com/services/technology-strategy"
    schema={TECHNOLOGY_STRATEGY_SCHEMA}
  />
);

export default TechnologyStrategyServicePage;
