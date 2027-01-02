import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import { Service, Blog, Portfolio, CaseStudy, Industry, Page, Redirect, Settings } from '../models/index.js';
import { config } from '../config/index.js';

const escapeXml = (s = '') =>
  String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

const urlEntry = (loc, lastmod, changefreq = 'weekly', priority = 0.8) => `
  <url>
    <loc>${escapeXml(loc)}</loc>
    ${lastmod ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

/* GET /sitemap.xml */
export const sitemap = asyncHandler(async (req, res) => {
  const base = config.urls.client.replace(/\/+$/, '');
  const retiredPageSlugs = new Set(['seo', 'google-ads', 'social-growth', 'growth-solutions']);
  const staticUrls = [
    { path: '/', priority: 1.0, changefreq: 'daily' },
    { path: '/about', priority: 0.7 },
    { path: '/services', priority: 0.9, changefreq: 'daily' },
    { path: '/industries', priority: 0.7 },
    { path: '/portfolio', priority: 0.7 },
    { path: '/portfolio/aurelia', priority: 0.7, changefreq: 'monthly' },
    { path: '/case-studies', priority: 0.8 },
    { path: '/partners', priority: 0.8 },
    { path: '/blog', priority: 0.9, changefreq: 'daily' },
    { path: '/miami-digital-marketing', priority: 0.9, changefreq: 'weekly' },
    { path: '/local-seo-services-for-small-business', priority: 0.9, changefreq: 'weekly' },
    { path: '/contractor-lead-cost-calculator', priority: 0.7, changefreq: 'monthly' },
    { path: '/services/search-engine-optimization-seo', priority: 0.9, changefreq: 'weekly' },
    { path: '/services/google-ads-analytics-management', priority: 0.9, changefreq: 'weekly' },
    { path: '/services/professional-website-development-services', priority: 0.9, changefreq: 'weekly' },
    { path: '/services/social-media-marketing-advertising', priority: 0.9, changefreq: 'weekly' },
    { path: '/contact', priority: 0.7 },
    { path: '/consultation', priority: 0.7 },
    { path: '/careers', priority: 0.5 },
    // Supporting product and diagnostic pages
    { path: '/customer-service', priority: 0.8, changefreq: 'weekly' },
    { path: '/projects', priority: 0.8, changefreq: 'weekly' },
    { path: '/diagnostic', priority: 0.8, changefreq: 'weekly' },
    { path: '/pasco', priority: 0.8, changefreq: 'weekly' },
    { path: '/control', priority: 0.6, changefreq: 'monthly' },
    { path: '/verify', priority: 0.5, changefreq: 'monthly' },
  ];

  const [services, blogs, portfolios, caseStudies, industries, pages] = await Promise.all([
    Service.find({ isPublished: true, slug: { $type: 'string', $ne: '' } }).select('slug updatedAt').lean(),
    Blog.find({ status: 'published', 'seo.noIndex': { $ne: true }, slug: { $type: 'string', $ne: '' } })
      .select('slug updatedAt').lean(),
    Portfolio.find({ isPublished: true, slug: { $type: 'string', $ne: '' } }).select('slug updatedAt').lean(),
    CaseStudy.find({ isPublished: true, slug: { $type: 'string', $ne: '' } }).select('slug updatedAt').lean(),
    Industry.find({ isPublished: true, slug: { $type: 'string', $ne: '' } }).select('slug updatedAt').lean(),
    Page.find({ isPublished: true, 'seo.noIndex': { $ne: true }, slug: { $type: 'string', $ne: '' } })
      .select('slug updatedAt').lean(),
  ]);

  const entries = [
    ...staticUrls.map((u) => ({ loc: `${base}${u.path}`, changefreq: u.changefreq || 'weekly', priority: u.priority })),
    ...services.map((item) => {
      const canonicalSlug = item.slug === 'pay-per-click-ppc-advertising'
        ? 'google-ads-analytics-management'
        : item.slug;
      return { loc: `${base}/services/${canonicalSlug}`, lastmod: item.updatedAt, priority: 0.8 };
    }),
    ...blogs.map((item) => ({ loc: `${base}/blog/${item.slug}`, lastmod: item.updatedAt, priority: 0.7 })),
    ...portfolios.map((item) => ({ loc: `${base}/portfolio/${item.slug}`, lastmod: item.updatedAt, changefreq: 'monthly', priority: 0.6 })),
    ...caseStudies.map((item) => ({ loc: `${base}/case-studies/${item.slug}`, lastmod: item.updatedAt, changefreq: 'monthly', priority: 0.7 })),
    ...industries.map((item) => ({ loc: `${base}/industries/${item.slug}`, lastmod: item.updatedAt, changefreq: 'monthly', priority: 0.6 })),
    ...pages
      .filter((item) => !retiredPageSlugs.has(item.slug))
      .map((item) => ({ loc: `${base}/${item.slug}`, lastmod: item.updatedAt, changefreq: 'monthly', priority: 0.5 })),
  ];
  const uniqueEntries = [...new Map(entries.map((entry) => [entry.loc, entry])).values()];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueEntries.map((entry) => urlEntry(
    entry.loc,
    entry.lastmod,
    entry.changefreq || 'weekly',
    entry.priority
  )).join('')}
</urlset>`;

  res
    .set('Content-Type', 'application/xml; charset=utf-8')
    .set('Cache-Control', 'public, max-age=300, stale-while-revalidate=3600')
    .send(xml.trim());
});

/* GET /robots.txt */
export const robots = asyncHandler(async (req, res) => {
  const settings = await Settings.getGlobal();
  const custom = settings.seo?.robotsTxt || `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api`;
  const withSitemap = `${custom}\n\nSitemap: ${config.urls.client}/sitemap.xml`;
  res.header('Content-Type', 'text/plain').send(withSitemap);
});

/* Redirects */
export const redirects = {
  list: asyncHandler(async (req, res) => {
    const items = await Redirect.find().sort({ createdAt: -1 });
    return ApiResponse.ok(res, items, 'Redirects');
  }),
  create: asyncHandler(async (req, res) => {
    const r = await Redirect.create({ ...req.body, createdBy: req.user._id });
    return ApiResponse.created(res, { redirect: r }, 'Redirect created');
  }),
  update: asyncHandler(async (req, res) => {
    const r = await Redirect.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!r) throw ApiError.notFound('Redirect not found');
    return ApiResponse.ok(res, { redirect: r }, 'Updated');
  }),
  remove: asyncHandler(async (req, res) => {
    const r = await Redirect.findByIdAndDelete(req.params.id);
    if (!r) throw ApiError.notFound('Redirect not found');
    return ApiResponse.ok(res, null, 'Deleted');
  }),
  check: asyncHandler(async (req, res) => {
    const r = await Redirect.findOne({ from: req.query.path, isActive: true });
    if (!r) return ApiResponse.ok(res, null, 'No redirect');
    Redirect.updateOne({ _id: r._id }, { $inc: { hitCount: 1 }, lastHitAt: new Date() }).catch(() => {});
    return ApiResponse.ok(res, { to: r.to, statusCode: r.statusCode }, 'Redirect');
  }),
};
