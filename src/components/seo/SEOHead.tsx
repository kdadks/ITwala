import Head from 'next/head';
import OrganizationSchema from './OrganizationSchema';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'course';
  noIndex?: boolean;
  schema?: object;
  breadcrumbs?: Array<{ name: string; url: string }>;
  includeOrganizationSchema?: boolean;
}

const DEFAULT_OG_IMAGE = 'https://it-wala.com/images/itwala-logo.png';

function normalizeCanonical(url: string): string {
  const withoutQuery = (url || 'https://it-wala.com').split('?')[0].split('#')[0];
  if (withoutQuery === 'https://it-wala.com' || withoutQuery === 'https://it-wala.com/') {
    return 'https://it-wala.com';
  }
  return withoutQuery.replace(/\/+$/, '');
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noIndex = false,
  schema,
  breadcrumbs,
  includeOrganizationSchema = true,
}) => {
  const defaultTitle = 'ITWala | Fractional CTO & Software Delivery for SMEs';
  const defaultDescription =
    'Senior technology leadership and delivery for Irish, UK and europe SMEs: fractional CTO, technology health checks, custom software and AI automation.';

  const pageTitle = title
    ? title.includes('ITWala') || `${title} | ITWala`.length > 60
      ? title
      : `${title} | ITWala`
    : defaultTitle;
  const pageDescription = description || defaultDescription;
  const canonical = normalizeCanonical(canonicalUrl);
  const resolvedOgImage = ogImage || DEFAULT_OG_IMAGE;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <meta name="author" content="ITWala" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:image:alt" content="ITWala - Complete IT Solutions" />
      <meta property="og:site_name" content="ITWala" />
      <meta property="og:locale" content="en_IE" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={resolvedOgImage} />
      <meta name="twitter:image:alt" content="ITWala Logo" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />

      {/* Additional SEO tags */}
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

      {/* Organization JSON-LD (rendered once per page) */}
      {includeOrganizationSchema && <OrganizationSchema />}

      {/* Page-specific Schema.org Structured Data */}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}

      {/* Breadcrumb Schema */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: breadcrumbs.map((crumb, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: crumb.name,
                item: crumb.url,
              })),
            }),
          }}
        />
      )}
    </Head>
  );
};

export default SEOHead;
