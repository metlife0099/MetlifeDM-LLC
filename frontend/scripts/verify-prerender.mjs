import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://www.metlifedm.com';
const priorityRoutes = ['/', '/services', '/miami-digital-marketing', '/about', '/industries', '/portfolio', '/blog'];
const failures = [];

const count = (html, pattern) => (html.match(pattern) || []).length;
const routeFile = (route) => route === '/'
  ? path.join(DIST_DIR, 'index.html')
  : path.join(DIST_DIR, route.slice(1), 'index.html');

const report = JSON.parse(await readFile(path.join(DIST_DIR, 'ssg-report.json'), 'utf8'));
const generatedRoutes = report.routes.map(({ route }) => route);

for (const route of generatedRoutes) {
  const html = await readFile(routeFile(route), 'utf8');
  const expectedCanonical = `${SITE_URL}${route}`;
  const checks = [
    [count(html, /<title\b/gi) === 1, 'must contain exactly one title'],
    [count(html, /<meta\b[^>]*name=["']description["']/gi) === 1, 'must contain exactly one meta description'],
    [html.includes(`href="${expectedCanonical}"`) && /rel="canonical"/.test(html), `must contain canonical ${expectedCanonical}`],
    [count(html, /<h1\b/gi) === 1, 'must contain exactly one H1'],
    [count(html, /<h2\b/gi) >= 1, 'must contain at least one H2'],
    [count(html, /<a\b[^>]*href=["']\//gi) >= 5, 'must contain crawlable internal links'],
    [html.includes('data-prerendered'), 'must contain the prerender marker'],
    [html.includes('__REACT_QUERY_STATE__'), 'must contain dehydrated query state'],
    [!html.includes('data-static-shell'), 'must not contain the obsolete fallback shell'],
  ];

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

  for (const [passed, message] of checks) {
    if (!passed) failures.push(`${route}: ${message}`);
  }

  if (route !== '/') {
    const flatHtml = await readFile(path.join(DIST_DIR, `${route.slice(1)}.html`), 'utf8');
    if (flatHtml !== html) failures.push(`${route}: flat Render document does not match its nested route document`);
  }
}

const servicesHtml = await readFile(routeFile('/services'), 'utf8');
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

const sitemap = await readFile(path.join(DIST_DIR, 'sitemap-fallback.xml'), 'utf8');
for (const route of priorityRoutes) {
  const url = `${SITE_URL}${route}`;
  if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`sitemap-fallback.xml: missing ${url}`);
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
  ['/sitemap.xml', 'https://api.metlifedm.com/api/v1/seo/sitemap.xml'],
  ['/robots.txt', 'https://api.metlifedm.com/api/v1/seo/robots.txt'],
]) {
  const routeRule = new RegExp(`source:\\s*${source.replaceAll('.', '\\.')}\\s+destination:\\s*${destination.replaceAll('.', '\\.')}`);
  if (!routeRule.test(renderConfig)) failures.push(`render.yaml: missing backend rewrite for ${source}`);
}
for (const route of generatedRoutes.filter((candidate) => candidate !== '/')) {
  const escapedRoute = route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const routeRule = new RegExp(`source:\\s*${escapedRoute}\\s+destination:\\s*${escapedRoute}\\.html`);
  if (!routeRule.test(renderConfig)) {
    failures.push(`render.yaml: missing explicit ${route} to ${route}.html rewrite`);
  }
}
if (/source:\s*\/\*[\s\S]*?destination:\s*\/index\.html/.test(renderConfig)) {
  failures.push('render.yaml: catch-all homepage rewrite would override route-specific SSG documents');
}

if (failures.length) {
  process.stderr.write(`SSG verification failed:\n- ${failures.join('\n- ')}\n`);
  process.exit(1);
}

process.stdout.write(`Verified genuine prerendered content, metadata, links, and schemas for ${generatedRoutes.length} public routes, plus sitemap entries for ${priorityRoutes.length} priority routes.\n`);
