import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://www.metlifedm.com').replace(/\/$/, '');
const DIST_DIR = path.resolve('dist');
const SSR_ENTRY = path.resolve('dist-ssr/entry-server.js');

const publicRoutes = [
  '/',
  '/about',
  '/services',
  '/services/search-engine-optimization-seo',
  '/services/google-ads-analytics-management',
  '/services/professional-website-development-services',
  '/services/social-media-marketing-advertising',
  '/local-seo-services-for-small-business',
  '/contractor-lead-cost-calculator',
  '/miami-digital-marketing',
  '/diagnostic',
  '/pasco',
  '/control',
  '/customer-service',
  '/projects',
  '/portfolio',
  '/portfolio/aurelia',
  '/case-studies',
  '/industries',
  '/partners',
  '/blog',
  '/testimonials',
  '/faq',
  '/careers',
  '/contact',
  '/consultation',
  '/verify',
  '/privacy',
  '/terms',
  '/cookies',
];

const privateRoutes = {
  '/cart': ['Cart', 'Review services saved in your cart.'],
  '/checkout': ['Checkout', 'Complete your MetlifeDM order securely.'],
  '/order-success': ['Order status', 'Review the current status of your MetlifeDM order.'],
  '/login': ['Log in', 'Log in to your MetlifeDM account.'],
  '/register': ['Create account', 'Create a MetlifeDM customer account.'],
  '/verify-email': ['Verify email', 'Verify your MetlifeDM account email address.'],
  '/forgot-password': ['Forgot password', 'Request a secure password reset.'],
  '/reset-password': ['Reset password', 'Set a new password for your MetlifeDM account.'],
  '/403': ['Access forbidden', 'You do not have permission to view this page.'],
};

const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const serializeJson = (value) => JSON.stringify(value)
  .replace(/</g, '\\u003c')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');

const stripTemplateSeo = (html) => html
  .replace(/\s*<title>[\s\S]*?<\/title>/i, '')
  .replace(/\s*<link\s+rel=["']canonical["'][^>]*>/i, '')
  .replace(/\s*<meta\s+(?:name|property)=["'](?:description|keywords|author|robots|googlebot|twitter:[^"']+|og:[^"']+)["'][^>]*>/gi, '');

const injectSsg = (template, { body, head, dehydratedState }) => {
  // React 19 emits hoisted metadata at the beginning of a prerendered fragment.
  // Only move that prefix, leaving page content and JSON-LD in the React tree.
  const prefix = body.match(/^(?:<link\b[^>]*>|<meta\b[^>]*>|<title>[^<]*<\/title>)+/i)?.[0] || '';
  let clean = stripTemplateSeo(template);
  if (prefix.includes('name="theme-color"')) clean = clean.replace(/\s*<meta name="theme-color"[^>]*>/i, '');
  const withHead = clean.replace('</head>', () => `  ${head}${prefix}\n</head>`);
  const root = `<div id="root" data-prerendered>${body.slice(prefix.length)}</div>`;
  const state = `<script id="__REACT_QUERY_STATE__" type="application/json">${serializeJson(dehydratedState)}</script>`;
  return withHead.replace('<div id="root"></div>', () => `${root}\n  ${state}`);
};

const replaceMeta = (html, attribute, key, value) => {
  const matcher = new RegExp(`<meta\\s+${attribute}=["']${key}["'][^>]*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `  ${tag}\n</head>`);
};

const renderClientOnly = (template, route, title, description) => {
  const canonical = `${SITE_URL}${route}`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)} | MetlifeDM</title>`)
    .replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
  html = replaceMeta(html, 'name', 'description', description);
  html = replaceMeta(html, 'name', 'robots', 'noindex, nofollow');
  html = replaceMeta(html, 'name', 'googlebot', 'noindex, nofollow');
  return html;
};

const renderClientShell = (template, { title, description, noindex = false }) => {
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const head = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="googlebot" content="${robots}" />`,
  ].join('\n  ');
  return stripTemplateSeo(template).replace('</head>', `  ${head}\n</head>`);
};

const writeRoute = async (route, html) => {
  if (route === '/') {
    await writeFile(path.join(DIST_DIR, 'index.html'), html);
    return;
  }
  const relative = route.slice(1);
  const directory = path.join(DIST_DIR, relative);
  await mkdir(directory, { recursive: true });
  await Promise.all([
    writeFile(path.join(directory, 'index.html'), html),
    writeFile(path.join(DIST_DIR, `${relative}.html`), html),
  ]);
};

const template = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
const { getPrerenderedDetailRoutes, renderRoute } = await import(pathToFileURL(SSR_ENTRY).href);
const detailRoutes = await getPrerenderedDetailRoutes();
const generatedPublicRoutes = [...new Set([...publicRoutes, ...detailRoutes])];
const reports = [];

for (const route of generatedPublicRoutes) {
  const rendered = await renderRoute(route);
  await writeRoute(route, injectSsg(template, rendered));
  reports.push({ route, dataSources: rendered.dataSources });
}

for (const [route, [title, description]] of Object.entries(privateRoutes)) {
  await writeRoute(route, renderClientOnly(template, route, title, description));
}

await Promise.all([
  writeFile(
    path.join(DIST_DIR, 'public-shell.html'),
    renderClientShell(template, {
      title: 'MetlifeDM LLC',
      description: 'Digital marketing services, industry solutions, practical insights and client project stories from MetlifeDM LLC.',
    }),
  ),
  writeFile(
    path.join(DIST_DIR, 'private-shell.html'),
    renderClientShell(template, {
      title: 'MetlifeDM account',
      description: 'Secure MetlifeDM account area.',
      noindex: true,
    }),
  ),
]);

const notFound = await renderRoute('/404');
let notFoundHtml = injectSsg(template, notFound);
notFoundHtml = replaceMeta(notFoundHtml, 'name', 'robots', 'noindex, nofollow');
notFoundHtml = replaceMeta(notFoundHtml, 'name', 'googlebot', 'noindex, nofollow');
await writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml);

await writeFile(
  path.join(DIST_DIR, 'ssg-report.json'),
  `${JSON.stringify({ generatedAt: new Date().toISOString(), routes: reports }, null, 2)}\n`,
);

// Render serves an existing static resource before evaluating rewrite rules.
// Preserve the emergency files without letting them shadow the DB-backed SEO endpoints.
await Promise.all([
  rename(path.join(DIST_DIR, 'sitemap.xml'), path.join(DIST_DIR, 'sitemap-fallback.xml')),
  rename(path.join(DIST_DIR, 'robots.txt'), path.join(DIST_DIR, 'robots-fallback.txt')),
]);

await rm(path.resolve('dist-ssr'), { recursive: true, force: true });

process.stdout.write(`Prerendered ${generatedPublicRoutes.length} public routes with the React application tree; generated ${Object.keys(privateRoutes).length} noindex client routes.\n`);
