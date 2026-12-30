import { contentApi, leadsApi, settingsApi } from '@/api/index.js';
import apiClient from '@/api/client.js';
import { DEFAULT_PUBLIC_SETTINGS } from '@/utils/publicSettings.js';
import { industryList, interiorDesign } from '@/content/industries.js';

const siteUrl = import.meta.env.VITE_SITE_URL || 'https://www.metlifedm.com';
if (!/^https?:\/\//i.test(apiClient.defaults.baseURL || '')) {
  apiClient.defaults.baseURL = new URL(apiClient.defaults.baseURL || '/api/v1', siteUrl).toString();
}

export const FALLBACK_SERVICES = [
  {
    _id: 'static-seo',
    title: 'SEO & Search Growth',
    slug: 'search-engine-optimization-seo',
    category: 'seo',
    icon: '⌕',
    shortDescription: 'Technical SEO, search-led content, local visibility and conversion paths designed to attract qualified organic demand.',
    seo: {
      metaTitle: 'SEO and Search Growth Services',
      metaDescription: 'Technical SEO, search-led content, local visibility and conversion improvements designed to help US businesses attract qualified organic demand.',
    },
  },
  {
    _id: 'static-paid-growth',
    title: 'Google Ads & Paid Growth',
    slug: 'google-ads-analytics-management',
    category: 'paid_media',
    icon: '↗',
    shortDescription: 'Accountable paid-search campaigns, focused landing pages and measurement systems built around lead quality.',
    seo: {
      metaTitle: 'Google Ads and Paid Search Management',
      metaDescription: 'Google Ads strategy, accountable paid-search campaigns, focused landing pages and measurement systems designed around lead quality and business goals.',
    },
  },
  {
    _id: 'static-social-growth',
    title: 'Social Growth',
    slug: 'social-media-marketing-advertising',
    category: 'social_media',
    icon: '◎',
    shortDescription: 'Content and campaign systems that turn audience attention into trust, enquiries and measurable customer journeys.',
    seo: {
      metaTitle: 'Social Media Growth and Campaign Services',
      metaDescription: 'Social media content and campaign systems designed to build useful audience attention, strengthen trust and support measurable customer journeys.',
    },
  },
  {
    _id: 'static-web-development',
    title: 'Website Development',
    slug: 'professional-website-development-services',
    category: 'web_development',
    icon: '◇',
    shortDescription: 'Fast, responsive websites and landing pages structured around clear offers, useful content and simple conversion paths.',
    seo: {
      metaTitle: 'Professional Website Development Services',
      metaDescription: 'Responsive websites and landing pages structured around clear offers, useful content, accessible experiences, performance and practical conversion paths.',
    },
  },
  {
    _id: 'static-analytics',
    title: 'Analytics & Conversion',
    slug: 'analytics-conversion-optimization',
    category: 'analytics',
    icon: '⌁',
    shortDescription: 'Consent-aware tracking and reporting that connect marketing activity with enquiries, sales and business outcomes.',
    seo: {
      metaTitle: 'Marketing Analytics and Conversion Services',
      metaDescription: 'Consent-aware analytics, conversion tracking and reporting that connect marketing activity with enquiries, sales, customer journeys and business outcomes.',
    },
  },
];

export const FALLBACK_INDUSTRIES = [
  interiorDesign,
  {
    _id: 'static-construction', name: 'Construction', slug: 'construction', icon: '◫',
    shortDescription: 'Digital marketing systems designed to help construction companies improve local visibility, explain their capabilities and generate qualified project enquiries.',
    seo: {
      metaTitle: 'Construction Digital Marketing Services',
      metaDescription: 'Digital marketing for construction companies, combining local SEO, clear service content, conversion-focused websites and qualified project enquiry paths.',
      keywords: ['construction marketing', 'construction company SEO', 'contractor digital marketing'],
    },
  },
  {
    _id: 'static-real-estate', name: 'Real Estate', slug: 'real-estate', icon: '⌂',
    shortDescription: 'Search, content, paid media and conversion journeys designed to help real estate businesses attract and qualify relevant property enquiries.',
    seo: {
      metaTitle: 'Real Estate Digital Marketing Services',
      metaDescription: 'Digital marketing for real estate businesses using search visibility, useful property content, paid campaigns and focused lead-conversion journeys.',
      keywords: ['real estate marketing', 'real estate SEO', 'property lead generation'],
    },
  },
  {
    _id: 'static-healthcare', name: 'Healthcare', slug: 'healthcare', icon: '+',
    shortDescription: 'Clear, accessible digital journeys that help healthcare organizations improve local visibility and guide prospective patients toward enquiries.',
    seo: {
      metaTitle: 'Healthcare Digital Marketing Services',
      metaDescription: 'Digital marketing for healthcare organizations focused on accessible content, local search visibility, clear patient journeys and appointment enquiries.',
      keywords: ['healthcare marketing', 'healthcare SEO', 'patient acquisition marketing'],
    },
  },
  {
    _id: 'static-legal', name: 'Legal Services', slug: 'legal-services', icon: '§',
    shortDescription: 'Trust-focused search, content and website journeys designed to help law firms explain their services and generate consultation enquiries.',
    seo: {
      metaTitle: 'Digital Marketing Services for Law Firms',
      metaDescription: 'Digital marketing for law firms using trust-focused content, local search visibility, clear practice-area pages and consultation enquiry paths.',
      keywords: ['law firm marketing', 'legal SEO services', 'law firm lead generation'],
    },
  },
  {
    _id: 'static-education', name: 'Education', slug: 'education', icon: '△',
    shortDescription: 'Campaign, content and website systems designed to explain programs clearly, support prospective learners and generate enrollment enquiries.',
    seo: {
      metaTitle: 'Education Digital Marketing Services',
      metaDescription: 'Digital marketing for education providers using clear program content, search visibility, focused campaigns and practical enrollment enquiry journeys.',
      keywords: ['education marketing', 'education SEO', 'student enrollment marketing'],
    },
  },
  {
    _id: 'static-hospitality', name: 'Hospitality & Tourism', slug: 'hospitality-tourism', icon: '✦',
    shortDescription: 'Search, content and conversion experiences designed to help hospitality and tourism businesses improve discovery and support direct bookings.',
    seo: {
      metaTitle: 'Hospitality and Tourism Digital Marketing',
      metaDescription: 'Digital marketing for hospitality and tourism businesses using search visibility, useful destination content, focused campaigns and direct-booking journeys.',
      keywords: ['hospitality marketing', 'tourism digital marketing', 'hotel SEO services'],
    },
  },
  {
    _id: 'static-ecommerce', name: 'Ecommerce', slug: 'ecommerce', icon: '□',
    shortDescription: 'Acquisition, product discovery and conversion systems designed to help ecommerce stores attract relevant shoppers and improve customer journeys.',
    seo: {
      metaTitle: 'Ecommerce Digital Marketing Services',
      metaDescription: 'Digital marketing for ecommerce stores using search visibility, paid acquisition, product content, analytics and conversion-focused customer journeys.',
      keywords: ['ecommerce marketing', 'ecommerce SEO', 'online store conversion optimization'],
    },
  },
];

const ensureMinimumServices = (services) => {
  const normalized = services.filter((service) => (
    service
    && typeof service.slug === 'string'
    && typeof service.title === 'string'
    && typeof service.shortDescription === 'string'
    && service.shortDescription.trim().length >= 40
  ));
  const slugs = new Set(normalized.map((service) => service.slug));

  for (const fallback of FALLBACK_SERVICES) {
    if (normalized.length >= 5) break;
    if (!slugs.has(fallback.slug)) {
      normalized.push(fallback);
      slugs.add(fallback.slug);
    }
  }

  return normalized;
};

const attempt = async (name, loader, fallback, validate = (value) => value != null) => {
  try {
    const value = await loader();
    if (!validate(value)) throw new TypeError(`Unexpected ${name} response shape.`);
    return { name, value, source: 'api' };
  } catch {
    return { name, value: fallback, source: 'fallback' };
  }
};

let buildContentPromise;

export const loadBuildContent = () => {
  if (!buildContentPromise) {
    buildContentPromise = Promise.all([
      attempt('settings', settingsApi.getPublic, { settings: DEFAULT_PUBLIC_SETTINGS }, (value) => Boolean(value?.settings && typeof value.settings === 'object')),
      attempt(
        'services',
        () => contentApi
          .listServices({ limit: 30, sortBy: 'order', sortOrder: 'asc' })
          .then((result) => ensureMinimumServices(result.data)),
        FALLBACK_SERVICES,
        (value) => Array.isArray(value) && value.length >= 5,
      ),
      attempt('industries', () => contentApi.listIndustries({ limit: 30, sortBy: 'order', sortOrder: 'asc' }).then(industryList), FALLBACK_INDUSTRIES, Array.isArray),
      attempt('testimonials', () => contentApi.listTestimonials({ featured: 'true', limit: 6 }).then((result) => result.data), [], Array.isArray),
      attempt('faqs', () => contentApi.listFaqs({ featured: 'true', limit: 6 }), [], Array.isArray),
      attempt('portfolio', () => contentApi.listPortfolio({ limit: 24 }).then((result) => result.data), [], Array.isArray),
      attempt('portfolioCategories', () => contentApi.getPortfolioCategories(), [], Array.isArray),
      attempt('caseStudies', () => contentApi.listCaseStudies({ limit: 24 }).then((result) => result.data), [], Array.isArray),
      attempt('caseStudyCategories', () => contentApi.getCaseStudyCategories(), [], Array.isArray),
      attempt('posts', () => contentApi.listPosts({ status: 'published', limit: 30 }).then((result) => result.data), [], Array.isArray),
      attempt('blogCategories', () => contentApi.getBlogCategories(), [], Array.isArray),
      attempt(
        'careers',
        () => leadsApi.listCareers({ status: 'open', limit: 30 }).then((result) => result.data),
        [],
        Array.isArray,
      ),
    ]).then((entries) => Object.fromEntries(entries.map((entry) => [entry.name, entry])));
  }
  return buildContentPromise;
};

const set = (queryClient, key, entry, fallback) => {
  queryClient.setQueryData(key, entry?.value ?? fallback);
};

export const seedRouteQueries = async (queryClient, route) => {
  const content = await loadBuildContent();
  set(queryClient, ['settings', 'public'], content.settings, { settings: DEFAULT_PUBLIC_SETTINGS });

  const industryDetailMatch = route.match(/^\/industries\/([^/]+)$/);
  if (industryDetailMatch) {
    const slug = decodeURIComponent(industryDetailMatch[1]);
    const summary = (content.industries?.value || FALLBACK_INDUSTRIES)
      .find((item) => item?.slug === slug);
    const industry = summary && content.industries.source === 'api' && summary !== interiorDesign
      ? (await attempt('industryDetail', () => contentApi.getIndustryBySlug(slug).then((data) => data.industry), summary, (item) => item?.slug === slug)).value
      : summary;
    if (industry) {
      queryClient.setQueryData(['industry', slug], {
        industry,
        relatedCaseStudies: industry.caseStudies || [],
        recommendedServices: industry.recommendedServices || [],
      });
    }
  }

  const detailCollections = [
    { pattern: /^\/services\/([^/]+)$/, entry: content.services, fallback: FALLBACK_SERVICES, key: 'service', result: 'service' },
    { pattern: /^\/portfolio\/([^/]+)$/, entry: content.portfolio, fallback: [], key: 'portfolio', result: 'portfolio' },
    { pattern: /^\/case-studies\/([^/]+)$/, entry: content.caseStudies, fallback: [], key: 'case-study', result: 'caseStudy' },
    { pattern: /^\/blog\/([^/]+)$/, entry: content.posts, fallback: [], key: 'blog', result: 'post' },
    { pattern: /^\/careers\/([^/]+)$/, entry: content.careers, fallback: [], key: 'career', result: 'job' },
  ];
  for (const collection of detailCollections) {
    const match = route.match(collection.pattern);
    if (!match) continue;
    const slug = decodeURIComponent(match[1]);
    const item = (collection.entry?.value || collection.fallback).find((candidate) => candidate?.slug === slug);
    if (item) {
      const related = collection.result === 'post' ? { related: [], comments: [] } : {};
      const reviews = collection.result === 'service' ? { reviews: [] } : {};
      queryClient.setQueryData([collection.key, slug], { [collection.result]: item, ...related, ...reviews });
    }
  }

  if (route === '/') {
    set(
      queryClient,
      ['services', 'home'],
      { ...content.services, value: (content.services?.value || FALLBACK_SERVICES).slice(0, 5) },
      FALLBACK_SERVICES,
    );
    set(queryClient, ['industries', 'home-outcomes'], content.industries, FALLBACK_INDUSTRIES);
    set(queryClient, ['testimonials', 'featured'], content.testimonials, []);
    set(queryClient, ['faqs', 'featured'], content.faqs, []);
  }
  if (route === '/services') set(queryClient, ['services', 'list', ''], content.services, FALLBACK_SERVICES);
  if (route === '/about') set(queryClient, ['testimonials', 'featured'], content.testimonials, []);
  if (route === '/industries') set(queryClient, ['industries', 'list'], content.industries, FALLBACK_INDUSTRIES);
  if (route === '/portfolio') {
    set(queryClient, ['portfolio', 'list', ''], content.portfolio, []);
    set(queryClient, ['portfolio', 'categories'], content.portfolioCategories, []);
  }
  if (route === '/case-studies') {
    set(queryClient, ['case-studies', 'list', ''], content.caseStudies, []);
    set(queryClient, ['case-studies', 'categories'], content.caseStudyCategories, []);
  }
  if (route === '/blog') {
    set(queryClient, ['blog', 'list', '', ''], content.posts, []);
    set(queryClient, ['blog', 'categories'], content.blogCategories, []);
  }
  if (route === '/careers') set(queryClient, ['careers', 'list', 'all'], content.careers, []);

  return Object.fromEntries(Object.entries(content).map(([key, entry]) => [key, entry.source]));
};

export const getPrerenderedDetailRoutes = async () => {
  const content = await loadBuildContent();
  const collections = [
    ['/services', content.services?.value || FALLBACK_SERVICES],
    ['/industries', content.industries?.value || FALLBACK_INDUSTRIES],
    ['/portfolio', content.portfolio?.value || []],
    ['/case-studies', content.caseStudies?.value || []],
    ['/blog', content.posts?.value || []],
    ['/careers', content.careers?.value || []],
  ];
  const retiredServiceSlugs = new Set(['pay-per-click-ppc-advertising']);
  return collections.flatMap(([base, items]) => items
    .filter((item) => (
      typeof item?.slug === 'string'
      && item.slug.trim()
      && !(base === '/services' && retiredServiceSlugs.has(item.slug))
    ))
    .map((item) => `${base}/${item.slug}`));
};
