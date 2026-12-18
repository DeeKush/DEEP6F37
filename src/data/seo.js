import {
  AUTHOR_NAME, CANONICAL_ORIGIN, CANONICAL_URL, OG_IMAGE_URL, SITE_NAME, REFERRAL_CODE,
} from '../constants.js';
import { REFERRAL_DISCOUNT_PERCENT, REFERRAL_REVIEW_DATE } from './referrals.js';
import { ADMISSION_YEAR } from './admissions.js';
import { getGuideByPath, normalizePath } from './guides.js';

export const HOME_SEO = {
  path: '/',
  title: `Scaler NSET Referral Code ${ADMISSION_YEAR} | ${REFERRAL_DISCOUNT_PERCENT}% Off | ${REFERRAL_CODE}`,
  description: `Use Scaler NSET referral code ${REFERRAL_CODE} for ${REFERRAL_DISCOUNT_PERCENT}% off the application fee if eligible. Verify the total and check official registration and exam details.`,
  canonical: CANONICAL_URL,
  ogType: 'website',
  image: OG_IMAGE_URL,
  imageAlt: 'Independent NSET student referral guide',
  lastModified: REFERRAL_REVIEW_DATE,
  indexable: true,
};

export function getSeoForPath(pathname) {
  const guide = getGuideByPath(pathname);
  if (!guide) {
    if (normalizePath(pathname) === '/') return HOME_SEO;
    return { ...HOME_SEO, title: 'Page not found | Scaler NSET Referral Guide', description: 'Explore the NSET applicant guides.', canonical: `${CANONICAL_ORIGIN}${normalizePath(pathname)}`, indexable: false };
  }
  const date = guide.lastReviewed;
  return {
    path: guide.path,
    title: guide.title,
    description: guide.metaDescription,
    canonical: `${CANONICAL_ORIGIN}${guide.path}`,
    ogType: 'article',
    image: OG_IMAGE_URL,
    imageAlt: 'Independent NSET student referral guide',
    lastModified: date,
    indexable: true,
    parentPath: guide.parentPath,
    headline: guide.h1,
    citations: guide.sources.map(source => source.url),
    breadcrumbName: guide.shortTitle,
  };
}

export function buildStructuredData(pathname) {
  const seo = getSeoForPath(pathname);
  const websiteId = `${CANONICAL_URL}#website`;
  const authorId = `${CANONICAL_URL}#author`;
  const webpageId = `${seo.canonical}#webpage`;
  const page = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: seo.canonical,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': websiteId },
    inLanguage: 'en-IN',
    dateModified: seo.lastModified,
  };

  const graph = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: CANONICAL_URL,
      name: SITE_NAME,
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Person',
      '@id': authorId,
      name: AUTHOR_NAME,
      url: `${CANONICAL_URL}#why-trust`,
    },
    page,
  ];

  if (!seo.indexable) return { '@context': 'https://schema.org', '@graph': [] };

  if (seo.path !== '/') {
    const breadcrumbId = `${seo.canonical}#breadcrumb`;
    page.breadcrumb = { '@id': breadcrumbId };
    if (seo.ogType === 'article') {
      graph.push({
        '@type': 'Article',
        '@id': `${seo.canonical}#article`,
        headline: seo.headline,
        citation: seo.citations,
        description: seo.description,
        mainEntityOfPage: { '@id': webpageId },
        dateModified: seo.lastModified,
        image: seo.image,
        author: { '@id': authorId },
        inLanguage: 'en-IN',
      });
    }

    const parents = [{ '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_URL }];
    if (seo.parentPath) {
      const parent = getGuideByPath(seo.parentPath);
      parents.push({ '@type': 'ListItem', position: 2, name: parent.shortTitle, item: `${CANONICAL_ORIGIN}${parent.path}` });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: [
        ...parents,
        { '@type': 'ListItem', position: parents.length + 1, name: seo.breadcrumbName, item: seo.canonical },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
