import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ADMISSION_URL, OFFICIAL_FAQ_URL, SITE_NAME } from '../src/constants.js';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function injectRouteMetadata(template, { html, seo, structuredData }) {
  const titleEscaped = escapeHtmlAttr(seo.title);
  const descAttr = escapeHtmlAttr(seo.description);
  const titleAttr = escapeHtmlAttr(seo.title);
  const canonicalAttr = escapeHtmlAttr(seo.canonical);
  const ogTypeAttr = escapeHtmlAttr(seo.ogType);
  const jsonLd = JSON.stringify(structuredData).replaceAll('<', '\\u003c');

  let output = template;
  output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEscaped}</title>`);
  output = output.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${descAttr}" />`,
  );
  output = output.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalAttr}" />`,
  );
  output = output.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${ogTypeAttr}" />`,
  );
  output = output.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalAttr}" />`,
  );
  output = output.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${titleAttr}" />`,
  );
  output = output.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${descAttr}" />`,
  );
  output = output.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${canonicalAttr}" />`,
  );
  output = output.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${titleAttr}" />`,
  );
  output = output.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${descAttr}" />`,
  );
  for (const [kind, value] of [
    ['og:image', seo.image],
    ['og:image:alt', seo.imageAlt],
    ['twitter:image', seo.image],
    ['twitter:image:alt', seo.imageAlt],
  ]) {
    const attribute = kind.startsWith('og:') ? 'property' : 'name';
    output = output.replace(
      new RegExp(String.raw`<meta ${attribute}="${kind}" content="[^"]*"\s*/?>`),
      `<meta ${attribute}="${kind}" content="${escapeHtmlAttr(value)}" />`,
    );
  }
  output = output.replace(
    /<script type="application\/ld\+json"><\/script>/,
    `<script type="application/ld+json">${jsonLd}</script>`,
  );
  output = output.replace('<div id="root"></div>', `<div id="root" data-prerender-path="${escapeHtmlAttr(seo.path)}">${html}</div>`);

  return output;
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');
  const serverEntry = await import(pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href);

  const sitemapEntries = [];
  const guideEntries = [];
  for (const route of serverEntry.ALL_ROUTES) {
    const rendered = serverEntry.renderRoute(route);
    const fullHtml = injectRouteMetadata(template, rendered);
    sitemapEntries.push(
      `  <url><loc>${escapeHtmlAttr(rendered.seo.canonical)}</loc><lastmod>${rendered.seo.lastModified}</lastmod></url>`,
    );
    guideEntries.push(`- [${rendered.seo.title}](${rendered.seo.canonical}): ${rendered.seo.description}`);

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\/|\/$/g, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, fullHtml, 'utf-8');
    console.log(`Prerendered: ${route} -> ${path.relative(ROOT_DIR, outPath)}`);
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf-8');
  const llms = [
    `# ${SITE_NAME}`,
    '',
    '> Independent student resource for Scaler School of Technology NSET applicants. Verify fees, eligibility and referral benefits with Scaler before paying.',
    '',
    '## Applicant guides',
    '',
    ...guideEntries,
    '',
    '## Official sources',
    '',
    `- [Scaler admissions](${ADMISSION_URL}): Dates, application fees, selection process and eligibility.`,
    `- [Scaler FAQ](${OFFICIAL_FAQ_URL}): Referral policy and preparation materials.`,
    '',
  ].join('\n');
  await fs.writeFile(path.join(DIST_DIR, 'llms.txt'), llms, 'utf-8');

  await fs.rm(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
