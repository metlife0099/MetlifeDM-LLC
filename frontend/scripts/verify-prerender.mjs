import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://www.metlifedm.com';
const priorityRoutes = [
  '/',
  '/services',
  '/services/search-engine-optimization-seo',
  '/services/google-ads-analytics-management',
  '/services/professional-website-development-services',
  '/services/social-media-marketing-advertising',
  '/local-seo-services-for-small-business',
  '/contractor-lead-cost-calculator',
  '/miami-digital-marketing',
  '/about',
  '/industries',
  '/portfolio',
  '/portfolio/aurelia',
  '/blog',
];
const failures = [];
const titles = new Map();
const descriptions = new Map();
const primaryHeadings = new Map();

const count = (html, pattern) => (html.match(pattern) || []).length;
const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(?:[a-z]+|#\d+);/gi, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const routeFile = (route) => route === '/'
  ? path.join(DIST_DIR, 'index.html')
  : path.join(DIST_DIR, route.slice(1), 'index.html');

const report = JSON.parse(await readFile(path.join(DIST_DIR, 'ssg-report.json'), 'utf8'));
const generatedRoutes = report.routes.map(({ route }) => route);

for (const route of generatedRoutes) {
  const html = await readFile(routeFile(route), 'utf8');
  const head = html.split('</head>')[0];
  const expectedCanonical = `${SITE_URL}${route}`;
  const isDetailRoute = route.split('/').filter(Boolean).length > 1;
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1].replace(/<[^>]+>/g, '').trim() || '';
  const description = html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)/i)?.[1].trim() || '';
  const headings = [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
  const primaryHeading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() || '';
  const hasHeadingSkip = headings.some((level, index) => index > 0 && level - headings[index - 1] > 1);

  if (!titles.has(title)) titles.set(title, []);
  titles.get(title).push(route);
  if (!descriptions.has(description)) descriptions.set(description, []);
  descriptions.get(description).push(route);
  if (!primaryHeadings.has(primaryHeading)) primaryHeadings.set(primaryHeading, []);
  primaryHeadings.get(primaryHeading).push(route);

  const checks = [
    [head.includes('<title>') && head.includes('name="description"') && head.includes('rel="canonical"'), 'page metadata must be in the document head'],
    [count(html, /<title\b/gi) === 1, 'must contain exactly one title'],
    [title.length >= 30 && title.length <= 65, `title must contain 30-65 characters, found ${title.length}`],
    [count(html, /<meta\b[^>]*name=["']description["']/gi) === 1, 'must contain exactly one meta description'],
    [description.length >= 120 && description.length <= 170, `meta description must contain 120-170 characters, found ${description.length}`],
    [html.includes(`href="${expectedCanonical}"`) && /rel="canonical"/.test(html), `must contain canonical ${expectedCanonical}`],
    [count(html, /<link\b[^>]*rel=["']canonical["']/gi) === 1, 'must contain exactly one canonical link'],
    [count(html, /<h1\b/gi) === 1, 'must contain exactly one H1'],
    [isDetailRoute || count(html, /<h2\b/gi) >= 1, 'must contain at least one H2'],
    [!isDetailRoute || count(html, /<p\b/gi) >= 1, 'detail page must contain visible descriptive content'],
    [!hasHeadingSkip, 'heading hierarchy must not skip levels'],
    [count(html, /<a\b[^>]*href=["']\//gi) >= 5, 'must contain crawlable internal links'],
    [html.includes('href="/"'), 'must contain a crawlable homepage link'],
    [html.includes('href="/services"'), 'must contain a crawlable Services hub link'],
    [count(html, /<meta\b[^>]*property=["']og:title["']/gi) === 1, 'must contain exactly one Open Graph title'],
    [count(html, /<meta\b[^>]*property=["']og:description["']/gi) === 1, 'must contain exactly one Open Graph description'],
    [count(html, /<meta\b[^>]*property=["']og:url["']/gi) === 1, 'must contain exactly one Open Graph URL'],
    [count(html, /<meta\b[^>]*name=["']twitter:title["']/gi) === 1, 'must contain exactly one Twitter title'],
    [count(html, /<meta\b[^>]*name=["']twitter:description["']/gi) === 1, 'must contain exactly one Twitter description'],
    [count(html, /<meta\b[^>]*name=["']robots["']/gi) === 1, 'must contain exactly one robots directive'],
    [html.includes('data-prerendered'), 'must contain the prerender marker'],
    [html.includes('__REACT_QUERY_STATE__'), 'must contain dehydrated query state'],
    [!html.includes('data-static-shell'), 'must not contain the obsolete fallback shell'],
    [!/<template\s+id=["']B:/i.test(html), 'must not leave lazy route content behind a Suspense fallback'],
    [!html.includes('$RB=') && !html.includes('$RC=') && !html.includes('$RV='), 'must not require React streaming scripts to reveal static content'],
    [!/lorem ipsum|coming soon|placeholder content/i.test(html), 'must not contain placeholder content'],
  ];

  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (route.startsWith('/blog/')) {
    const article = main.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] || '';
    checks.push([visibleText(article).length > 0, 'article body missing from initial HTML']);
  }
  if (route.startsWith('/case-studies/')) {
    for (const step of ['The challenge', 'The solution', 'The result']) {
      checks.push([main.includes(`>${step}</h3>`), `missing case study section "${step}"`]);
    }
  }
  if (route.startsWith('/services/') && main.includes('Discuss this service')) {
    const overview = main.match(/data-service-description=""[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
    checks.push([visibleText(overview).length > 0, 'service description missing from initial HTML']);
    checks.push([!visibleText(overview).includes('MedlifeDM'), 'incorrect brand name in service overview']);
    if (route.endsWith('-diagnostic')) {
      checks.push([!/\$\s*\d/.test(visibleText(overview)), 'unexpected diagnostic pricing in public copy']);
    }
  }
  if (route === '/portfolio' || route === '/industries/real-estate') {
    checks.push([html.includes('href="/portfolio/aurelia"'), 'must link to the Aurelia tour']);
  }
  if (route === '/portfolio/aurelia') {
    const frame = html.match(/<iframe\b[^>]*>/i)?.[0] || '';
    checks.push([frame.includes('src="/Aurelia.html"') && /allowfullscreen/i.test(frame), 'must embed the local fullscreen tour']);
    checks.push([html.includes('href="/Aurelia.html"'), 'must offer a standalone tour link']);
    for (const file of ['Aurelia.html', 'images/aurelia-640.webp', 'images/aurelia-1280.webp']) {
      await access(path.join(DIST_DIR, file));
    }
  }
  if (route === '/industries/interior-design') {
    const page = html.split('<script id="__REACT_QUERY_STATE__"')[0];
    for (const id of ['studio-website', 'room-model']) {
      checks.push([page.includes(`id="${id}"`) && page.includes(`href="/contact?project=${id}"`), `missing service section or inquiry link for ${id}`]);
    }
    checks.push([count(page, /"@type":"Service"/g) === 2, 'must describe both design services']);
    checks.push([count(page, /"@type":"FAQPage"/g) === 1 && count(page, /<summary\b/g) >= 6, 'must include the visible studio FAQ']);
  }
  const schemaMatches = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  const schemaTypes = [];
  for (const match of schemaMatches) {
    try {
      const parsed = JSON.parse(match[1]);
      (Array.isArray(parsed) ? parsed : [parsed]).forEach((item) => schemaTypes.push(item?.['@type']));
    } catch {
      checks.push([false, 'contains invalid JSON-LD']);
    }
  }
  checks.push([schemaTypes.filter((type) => type === 'Organization').length === 1, 'must contain exactly one Organization schema']);
  checks.push([
    route === '/' || schemaTypes.filter((type) => type === 'BreadcrumbList').length === 1,
    'must contain exactly one BreadcrumbList schema',
  ]);

  for (const [passed, message] of checks) {
    if (!passed) failures.push(`${route}: ${message}`);
  }

  if (route !== '/') {
    const flatHtml = await readFile(path.join(DIST_DIR, `${route.slice(1)}.html`), 'utf8');
    if (flatHtml !== html) failures.push(`${route}: flat Render document does not match its nested route document`);
  }
}

for (const [title, routes] of titles) {
  if (!title || routes.length > 1) failures.push(`duplicate or empty title "${title}" on ${routes.join(', ')}`);
}
for (const [description, routes] of descriptions) {
  if (!description || routes.length > 1) failures.push(`duplicate or empty meta description on ${routes.join(', ')}`);
}
for (const [heading, routes] of primaryHeadings) {
  if (!heading || routes.length > 1) failures.push(`duplicate or empty H1 "${heading}" on ${routes.join(', ')}`);
}

const servicesHtml = await readFile(routeFile('/services'), 'utf8');
const homepageHtml = await readFile(routeFile('/'), 'utf8');
for (const [html, href, label, message] of [
  [homepageHtml, '/services', 'Explore Our Digital Marketing Services', '/: missing prominent Services hub link'],
  [homepageHtml, '/services/search-engine-optimization-seo', 'SEO Services for Small Businesses', '/: missing SEO service link'],
  [homepageHtml, '/services/google-ads-analytics-management', 'Google Ads Management Services', '/: missing paid media service link'],
  [homepageHtml, '/services/social-media-marketing-advertising', 'Social Media Marketing Services for Small Businesses', '/: missing social media service link'],
  [homepageHtml, '/services/professional-website-development-services', 'Website Design and SEO Services', '/: missing website development link'],
  [homepageHtml, '/local-seo-services-for-small-business', 'Local SEO Services for Small Business', '/: missing local SEO service link'],
  [servicesHtml, '/', 'Discover MetlifeDM', '/services: missing contextual homepage link'],
  [servicesHtml, '/services', 'All Digital Marketing Services', '/services: missing footer Services hub link'],
]) {
  if (!html.includes(`href="${href}"`) || !html.includes(label)) failures.push(message);
}

const serviceCards = [...servicesHtml.matchAll(/<article\b[^>]*data-ssg-service-card=["'][^"']+["'][^>]*>([\s\S]*?)<\/article>/gi)];
const serviceDescriptions = serviceCards.map((card) => {
  const description = card[1].match(/<p\b[^>]*data-ssg-service-description(?:=["'][^"']*["'])?[^>]*>([\s\S]*?)<\/p>/i);
  return description?.[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() || '';
});

if (serviceCards.length < 5) {
  failures.push(`/services: expected at least 5 statically rendered service cards, found ${serviceCards.length}`);
}
if (serviceDescriptions.filter((description) => description.length >= 40).length < 5) {
  failures.push('/services: expected at least 5 complete visible service descriptions of 40 or more characters');
}
if (new Set(serviceDescriptions.filter(Boolean)).size < 5) {
  failures.push('/services: expected at least 5 unique visible service descriptions');
}

const constructionHtml = await readFile(routeFile('/industries/construction'), 'utf8');
const calculator = await readFile(routeFile('/contractor-lead-cost-calculator'), 'utf8');
if (!constructionHtml.includes('href="/contractor-lead-cost-calculator"') ||
    !calculator.includes('href="/contractor-lead-worksheet.csv"') ||
    !visibleText(calculator).includes('Cost per booked job') ||
    !calculator.includes('href="/industries/construction"')) {
  failures.push('Contractor calculator needs initial results, worksheet and links to and from construction');
}
await readFile(path.join(DIST_DIR, 'contractor-lead-worksheet.csv'), 'utf8');
const constructionChecks = [
  [constructionHtml.includes('<title>Digital Marketing for Construction Companies | MetlifeDM</title>'), 'must use the approved construction SEO title'],
  [constructionHtml.includes('content="Grow your construction business with SEO, Google Ads, website development and lead generation strategies designed to attract more qualified project enquiries."'), 'must use the approved construction meta description'],
  [constructionHtml.includes('Digital Marketing That Helps Construction Companies Generate More Leads'), 'must use the approved construction H1'],
  [count(constructionHtml, /<h1\b/gi) === 1, 'must contain exactly one construction H1'],
  [count(constructionHtml, /<h2\b/gi) >= 6, 'must contain complete construction content sections'],
  [constructionHtml.includes('href="/services/search-engine-optimization-seo"'), 'must link to construction SEO services'],
  [constructionHtml.includes('href="/services/google-ads-analytics-management"'), 'must link to Google Ads management services'],
  [constructionHtml.includes('href="/services/professional-website-development-services"'), 'must link to website development services'],
  [constructionHtml.includes('href="/consultation"'), 'must link to the construction consultation'],
  [constructionHtml.includes('building-a-digital-presence-that-generates-qualified-construction-leads'), 'must link to the genuine construction case study'],
  [constructionHtml.includes('Construction professionals planning a building project on site'), 'must include descriptive construction image alt text'],
  [count(constructionHtml, /"@type":"FAQPage"/g) === 1, 'must contain exactly one visible FAQ schema'],
];
for (const [passed, message] of constructionChecks) {
  if (!passed) failures.push(`/industries/construction: ${message}`);
}

const researchedPages = [
  {
    route: '/',
    title: 'Digital Marketing Services for Small Business | MetlifeDM',
    h1: 'Digital Marketing Services for Small Businesses Across the US',
    phrase: 'digital marketing services for small businesses',
  },
  {
    route: '/services',
    title: 'Affordable Digital Marketing Services | MetlifeDM',
    h1: 'Affordable Digital Marketing Agency Services for Small Business Owners',
    phrase: 'affordable digital marketing agency services for small business owners',
  },
  {
    route: '/services/search-engine-optimization-seo',
    title: 'SEO Services for Small Businesses | MetlifeDM',
    h1: 'SEO Services for Small Businesses That Turn Searches into Leads',
    phrase: 'SEO services for small businesses',
  },
  {
    route: '/services/google-ads-analytics-management',
    title: 'Google Ads Management Services | MetlifeDM',
    h1: 'Google Ads Management Services That Track Every Dollar',
    phrase: 'Google Ads management services',
  },
  {
    route: '/services/social-media-marketing-advertising',
    title: 'Social Media Marketing Services for Small Businesses',
    h1: 'Social Media Marketing Services for Small Businesses',
    phrase: 'social media marketing services for small businesses',
  },
  {
    route: '/services/professional-website-development-services',
    title: 'Website Design and SEO Services | MetlifeDM',
    h1: 'Website Design and SEO Services Built to Convert',
    phrase: 'Website design and SEO services',
  },
  {
    route: '/local-seo-services-for-small-business',
    title: 'Local SEO Services for Small Business | MetlifeDM',
    h1: 'Local SEO Services for Small Businesses',
    phrase: 'Local SEO services for small businesses',
  },
];
for (const page of researchedPages) {
  const html = await readFile(routeFile(page.route), 'utf8');
  const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const heroEnd = html.indexOf('</section>');
  const openingContent = heroEnd > 0 ? html.slice(0, heroEnd) : html;
  const pageH1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() || '';
  const pageChecks = [
    [html.includes(`<title>${page.title}</title>`), `must use researched title ${page.title}`],
    [pageH1 === page.h1, `must use researched H1 ${page.h1}`],
    [openingContent.toLowerCase().includes(page.phrase.toLowerCase()), `must use ${page.phrase} in the opening content`],
    [count(html, /<h1\b/gi) === 1, 'must contain exactly one H1'],
    [mainHtml.includes('<h1'), 'must render the H1 visibly inside main without JavaScript'],
    [visibleText(mainHtml).split(/\s+/).filter(Boolean).length >= 800, 'must contain at least 800 words of visible main content'],
  ];
  for (const [passed, message] of pageChecks) {
    if (!passed) failures.push(`${page.route}: ${message}`);
  }
}

const googleAdsHtml = await readFile(routeFile('/services/google-ads-analytics-management'), 'utf8');
for (const phrase of ['Google Ads management service', 'Google Ad management services']) {
  if (!googleAdsHtml.toLowerCase().includes(phrase.toLowerCase())) {
    failures.push(`/services/google-ads-analytics-management: missing related phrase ${phrase}`);
  }
}

const sitemap = await readFile(path.join(DIST_DIR, 'sitemap-fallback.xml'), 'utf8');
for (const route of priorityRoutes) {
  const url = `${SITE_URL}${route}`;
  if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`sitemap-fallback.xml: missing ${url}`);
}
for (const retiredRoute of ['/seo', '/google-ads', '/social-growth', '/growth-solutions', '/services/pay-per-click-ppc-advertising']) {
  if (sitemap.includes(`<loc>${SITE_URL}${retiredRoute}</loc>`)) {
    failures.push(`sitemap-fallback.xml: retired URL must be removed: ${retiredRoute}`);
  }
}

for (const edgePath of ['sitemap.xml', 'robots.txt']) {
  try {
    await access(path.join(DIST_DIR, edgePath));
    failures.push(`${edgePath}: static build output would shadow its production backend rewrite`);
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
}

const renderConfig = await readFile(path.resolve('../render.yaml'), 'utf8');
for (const [source, destination] of [
  ['/sitemap.xml', 'https://metlifedm-llc-backend.onrender.com/api/v1/seo/sitemap.xml'],
  ['/robots.txt', 'https://metlifedm-llc-backend.onrender.com/api/v1/seo/robots.txt'],
]) {
  const routeRule = new RegExp(`source:\\s*${source.replaceAll('.', '\\.')}\\s+destination:\\s*${destination.replaceAll('.', '\\.')}`);
  if (!routeRule.test(renderConfig)) failures.push(`render.yaml: missing backend rewrite for ${source}`);
}
for (const [source, destination] of [
  ['/seo', '/services/search-engine-optimization-seo'],
  ['/google-ads', '/services/google-ads-analytics-management'],
  ['/services/pay-per-click-ppc-advertising', '/services/google-ads-analytics-management'],
  ['/social-growth', '/services/social-media-marketing-advertising'],
  ['/growth-solutions', '/services/professional-website-development-services'],
]) {
  const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapedDestination = destination.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const routeRule = new RegExp(`type:\\s*redirect\\s+source:\\s*${escapedSource}\\s+destination:\\s*${escapedDestination}`);
  if (!routeRule.test(renderConfig)) failures.push(`render.yaml: missing permanent redirect from ${source} to ${destination}`);
}
for (const route of generatedRoutes.filter((candidate) => candidate !== '/' && candidate.split('/').filter(Boolean).length === 1)) {
  const escapedRoute = route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const routeRule = new RegExp(`source:\\s*${escapedRoute}\\s+destination:\\s*${escapedRoute}\\.html`);
  if (!routeRule.test(renderConfig)) {
    failures.push(`render.yaml: missing explicit ${route} to ${route}.html rewrite`);
  }
}
for (const route of priorityRoutes.filter((candidate) => candidate.split('/').filter(Boolean).length > 1)) {
  const escapedRoute = route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const routeRule = new RegExp(`source:\\s*${escapedRoute}\\s+destination:\\s*${escapedRoute}\\.html`);
  if (!routeRule.test(renderConfig)) failures.push(`render.yaml: missing explicit prerender rewrite for ${route}`);
}
if (/source:\s*\/\*[\s\S]*?destination:\s*\/index\.html/.test(renderConfig)) {
  failures.push('render.yaml: catch-all homepage rewrite would override route-specific SSG documents');
}

const publicShell = await readFile(path.join(DIST_DIR, 'public-shell.html'), 'utf8');
const privateShell = await readFile(path.join(DIST_DIR, 'private-shell.html'), 'utf8');
for (const [name, shell] of [['public-shell.html', publicShell], ['private-shell.html', privateShell]]) {
  if (!shell.includes('<div id="root"></div>')) failures.push(`${name}: must contain an empty React root`);
  if (shell.includes('data-prerendered') || shell.includes('__REACT_QUERY_STATE__')) {
    failures.push(`${name}: must use client rendering rather than hydration`);
  }
  if (shell.includes('href="https://www.metlifedm.com/"')) {
    failures.push(`${name}: must not leak the homepage canonical URL`);
  }
}
if (/name="robots" content="noindex/i.test(publicShell)) {
  failures.push('public-shell.html: public detail routes must remain indexable after client rendering');
}
if (!/name="robots" content="noindex, nofollow"/i.test(privateShell)) {
  failures.push('private-shell.html: authenticated routes must be noindex');
}
for (const family of ['services', 'portfolio', 'case-studies', 'industries', 'blog', 'careers']) {
  const routeRule = new RegExp(`source:\\s*\\/${family}\\/\\*\\s+destination:\\s*\\/public-shell\\.html`);
  if (!routeRule.test(renderConfig)) failures.push(`render.yaml: /${family}/* must use public-shell.html`);
}
if (/source:\s*\/(?:services|portfolio|case-studies|industries|blog|careers)\/\*[\s\S]*?destination:\s*\/index\.html/.test(renderConfig)) {
  failures.push('render.yaml: dynamic public routes must never hydrate the prerendered homepage');
}

if (failures.length) {
  process.stderr.write(`SSG verification failed:\n- ${failures.join('\n- ')}\n`);
  process.exit(1);
}

process.stdout.write(`Verified genuine prerendered content, metadata, links and schemas for ${generatedRoutes.length} public routes, plus sitemap entries for ${priorityRoutes.length} priority routes.\n`);
