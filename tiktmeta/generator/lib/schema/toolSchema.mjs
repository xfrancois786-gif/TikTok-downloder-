// Reusable JSON-LD schema builder for tool pages.
// Produces SoftwareApplication, BreadcrumbList, and (when visible) FAQPage nodes
// as an array of graph entries ready to be merged into a single @graph script tag.
export function buildToolJsonLd({ locale, origin, tool, breadcrumbs, faqs, features }) {
  const graph = [];

  // a) SoftwareApplication — only fields backed by visible page content.
  // No aggregateRating: no real user-rating system exists, and fabricated
  // ratings violate Google's structured-data spam policy (field is optional).
  graph.push({
    '@context': 'https://schema.org',
    '@id': tool.canonicalUrl + '#webapp',
    '@type': ['SoftwareApplication', 'WebApplication'],
    name: tool.name,
    description: tool.description,
    url: tool.canonicalUrl,
    inLanguage: locale,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    isAccessibleForFree: true,
    screenshot: origin + '/assets/img/og-image.webp',
    softwareHelp: { '@type': 'CreativeWork', url: locale && locale !== 'en' ? `${origin}/${locale}/` : `${origin}/` },
    publisher: { '@id': origin + '/#organization' },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    ...(Array.isArray(features) && features.length ? { featureList: features.filter(Boolean) } : {}),
  });

  // c) BreadcrumbList
  graph.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.url,
    })),
  });

  // b) FAQPage — only render when the page actually displays those exact Q&As visibly
  // (Google requires visible parity between JSON-LD and on-page content).
  if (faqs && faqs.length > 0) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return graph;
}
