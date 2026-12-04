import {
  CANONICAL_ORIGIN,
  CANONICAL_URL,
  OG_IMAGE_URL,
  AUTHOR_NAME,
  PUBLISHED_ISO,
  MODIFIED_ISO,
  REFERRAL_CODE,
} from '../constants';
import { HOME_FAQS } from './faqs';
import { getGuideByPath, normalizePath } from './guides';

export const HOME_SEO = {
  path: '/',
  title: `Scaler NSET Referral Code 2026 – ₹500 Off | ${REFERRAL_CODE}`,
  description: `Looking for a Scaler NSET referral code? Check ${REFERRAL_CODE}, understand how referral discounts work, and follow our NSET registration guide.`,
  canonical: CANONICAL_URL,
  ogType: 'website',
  headline: `Scaler NSET Referral Code 2026 – ₹500 Off | ${REFERRAL_CODE}`,
  breadcrumbName: 'Scaler NSET Referral Code 2026',
  includeFaqSchema: true,
};

export function getSeoForPath(pathname) {
  const normalized = normalizePath(pathname);
  if (normalized === '/') {
    return HOME_SEO;
  }

  const guide = getGuideByPath(normalized);
  if (!guide) {
    return HOME_SEO;
  }

  return {
    path: guide.path,
    title: guide.title,
    description: guide.metaDescription,
    canonical: `${CANONICAL_ORIGIN}${guide.path}`,
    ogType: 'article',
    headline: guide.h1,
    breadcrumbName: guide.shortTitle,
    includeFaqSchema: Boolean(guide.includeFullFaq),
  };
}

export function buildStructuredData(pathname) {
  const seo = getSeoForPath(pathname);
  const websiteId = `${CANONICAL_ORIGIN}/#website`;
  const authorId = `${CANONICAL_ORIGIN}/#author`;
  const webpageId = `${seo.canonical}#webpage`;
  const articleId = `${seo.canonical}#article`;

  const graph = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: CANONICAL_URL,
      name: `Scaler NSET Referral Guide (${REFERRAL_CODE})`,
      description:
        'Independent student guide to the Scaler NSET referral code DEEP6F37, registration steps, exam pattern, and Scaler School of Technology experience.',
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': authorId,
      name: AUTHOR_NAME,
      url: `${CANONICAL_ORIGIN}/#why-trust`,
      description: 'First-year student at Scaler School of Technology in Bengaluru, India.',
      jobTitle: 'Undergraduate Student',
      homeLocation: {
        '@type': 'Place',
        name: 'Bengaluru, India',
      },
      knowsAbout: [
        'Scaler School of Technology',
        'National Scaler Entrance Test (NSET)',
        'Software Engineering',
      ],
    },
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': websiteId },
      inLanguage: 'en',
      datePublished: PUBLISHED_ISO,
      dateModified: MODIFIED_ISO,
    },
    {
      '@type': 'Article',
      '@id': articleId,
      isPartOf: { '@id': webpageId },
      headline: seo.headline,
      description: seo.description,
      inLanguage: 'en',
      mainEntityOfPage: { '@id': webpageId },
      datePublished: PUBLISHED_ISO,
      dateModified: MODIFIED_ISO,
      image: OG_IMAGE_URL,
      author: { '@id': authorId },
      publisher: { '@id': authorId },
      about: [
        {
          '@type': 'EducationalOrganization',
          name: 'Scaler School of Technology',
          url: 'https://www.scaler.com/school-of-technology',
        },
        {
          '@type': 'DefinedTerm',
          name: 'National Scaler Entrance Test (NSET)',
        },
      ],
    },
  ];

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Scaler NSET Referral Code',
      item: CANONICAL_URL,
    },
  ];

  if (seo.path !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: seo.breadcrumbName,
      item: seo.canonical,
    });
  }

  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${seo.canonical}#breadcrumb`,
    itemListElement: breadcrumbItems,
  });

  if (seo.includeFaqSchema) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${seo.canonical}#faq`,
      isPartOf: { '@id': webpageId },
      mainEntity: HOME_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
