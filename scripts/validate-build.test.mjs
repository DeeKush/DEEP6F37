import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';

import { REFERRALS, hasReferralCode } from '../src/data/referrals.js';
import { GUIDE_ROUTES, getGuideByPath } from '../src/data/guides.js';
import { getSeoForPath } from '../src/data/seo.js';
import { CANONICAL_ORIGIN } from '../src/constants.js';

const routes = ['/', ...GUIDE_ROUTES.map((guide) => guide.path)];
const oldRoutes = [
  '/', '/scaler-nset-referral-code/', '/nset-registration-guide/',
  '/scaler-nset-exam-guide/', '/scaler-school-of-technology-review/',
  '/scaler-admission-guide/', '/scaler-nset-faq/',
];

const readHtml = (route) => fs.readFile(path.join('dist', route.slice(1), 'index.html'), 'utf8');

test('only the seven existing NSET routes are published', () => {
  assert.deepEqual(new Set(routes), new Set(oldRoutes));
  assert.equal(routes.length, oldRoutes.length);
  for (const guide of GUIDE_ROUTES) {
    for (const related of guide.relatedPaths || []) assert.ok(getGuideByPath(related), related);
  }
});

test('referral availability and code configuration', async () => {
  assert.equal(REFERRALS.sst.code, 'DEEP6F37');
  assert.equal(hasReferralCode('sst'), true);
  assert.match(REFERRALS.sst.verifiedBenefit, /50% off the NSET application fee for eligible referrals/);
  assert.match(REFERRALS.sst.correction, /60% discount for any NSET referral code are incorrect, regardless of website or platform/);
  for (const route of ['/', REFERRALS.sst.referralPath, '/scaler-nset-faq/']) {
    const page = await readHtml(route);
    assert.match(page, /50% off the NSET application fee for eligible referrals/i);
    assert.match(page, /60% discount for any NSET referral code are incorrect, regardless of website or platform/);
  }
  const homepage = await readHtml('/');
  assert.match(homepage, /<title>Scaler NSET Referral Code 2027 [|] 50% Off [|] DEEP6F37<\/title>/);
  assert.doesNotMatch(homepage, /<title>[^<]*60%/i);
  const html = await readHtml(REFERRALS.sst.referralPath);
  assert.match(html, /Copy code DEEP6F37/);
  assert.match(html, /scaler\.com\/school-of-technology\/application/);
  for (const route of ['/scaler-sst/', '/nset-preparation/', '/the-delta/', '/the-delta/referral-code/', '/scaler-ssb/', '/scaler-ssb/ssat-referral-code/', '/blog/', '/about/', '/contact/']) {
    assert.equal(getGuideByPath(route), null);
    await assert.rejects(readHtml(route), { code: 'ENOENT' });
  }

});

test('generated HTML, route metadata, links and structured data', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const route of routes) {
    const html = await readHtml(route);
    const seo = getSeoForPath(route);
    const meta = (name, attr = 'name') => new RegExp(String.raw`<meta ${attr}="${name}" content="([^"]+)"`).exec(html)?.[1];
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
    const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
    assert.ok(title && !titles.has(title), route);
    titles.add(title);
    const description = meta('description');
    assert.ok(description && !descriptions.has(description), route);
    descriptions.add(description);
    assert.equal(canonical, CANONICAL_ORIGIN + route, route);
    assert.equal(meta('og:url', 'property'), canonical);
    assert.equal(meta('og:title', 'property'), title);
    assert.equal(meta('og:description', 'property'), description);
    assert.equal(meta('og:image', 'property'), seo.image);
    assert.equal(meta('twitter:image'), seo.image);
    assert.equal(meta('robots'), 'index, follow');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, route);
    assert.doesNotMatch(html, /<div id="root"><\/div>/);
    assert.doesNotMatch(html, /120-minute|120 minutes|₹500 Off/i);
    assert.doesNotMatch(html, /LifeBeyondJEE|DEEP2894|the-delta|scaler-ssb|life-og\.png/i);

    const json = JSON.parse(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/.exec(html)[1]);
    assert.equal(json['@context'], 'https://schema.org');
    assert.ok(json['@graph'].some((node) => node['@type'] === 'WebPage' && node.url === canonical));
    assert.ok(json['@graph'].some((node) => node['@type'] === 'WebSite' && node.name === 'Scaler NSET Referral Guide'));
    if (route !== '/') {
      const crumbs = json['@graph'].find((node) => node['@type'] === 'BreadcrumbList');
      assert.equal(crumbs.itemListElement.at(-1).item, canonical);
    }
    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)) {
      const href = match[1];
      if (href.startsWith('/')) assert.ok(routes.includes(href), `${route} → ${href}`);
    }
    await fs.access(path.join('dist', new URL(seo.image).pathname.slice(1)));
  }
});

test('sitemap and robots match indexable routes', async () => {
  const sitemap = await fs.readFile('dist/sitemap.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(urls, routes.map((route) => CANONICAL_ORIGIN + route));
  assert.doesNotMatch(sitemap, /ssat-referral-code/);
  const robots = await fs.readFile('dist/robots.txt', 'utf8');
  assert.match(robots, /User-agent: \*\s+Allow: \//);
  assert.ok(robots.includes('Sitemap: ' + CANONICAL_ORIGIN + '/sitemap.xml'));
  const llms = await fs.readFile('dist/llms.txt', 'utf8');
  assert.match(llms, /^# Scaler NSET Referral Guide/);
  for (const route of routes) assert.ok(llms.includes(`](${CANONICAL_ORIGIN}${route})`), route);
  assert.match(llms, /DEEP6F37.*50%|50%.*DEEP6F37/);
});
