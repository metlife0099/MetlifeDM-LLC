import { contentApi, settingsApi } from '@/api/index.js';
import apiClient from '@/api/client.js';
import { DEFAULT_PUBLIC_SETTINGS } from '@/utils/publicSettings.js';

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
    shortDescription: 'Technical SEO, search-led content, local visibility, and conversion paths designed to attract qualified organic demand.',
  },
  {
    _id: 'static-paid-growth',
    title: 'Google Ads & Paid Growth',
    slug: 'pay-per-click-ppc-advertising',
    category: 'paid_media',
    icon: '↗',
    shortDescription: 'Accountable paid-search campaigns, focused landing pages, and measurement systems built around lead quality.',
  },
  {
    _id: 'static-social-growth',
    title: 'Social Growth',
    slug: 'social-media-marketing-advertising',
    category: 'social_media',
    icon: '◎',
    shortDescription: 'Content and campaign systems that turn audience attention into trust, enquiries, and measurable customer journeys.',
  },
  {
    _id: 'static-web-development',
    title: 'Website Development',
    slug: 'professional-website-development-services',
    category: 'web_development',
    icon: '◇',
    shortDescription: 'Fast, responsive websites and landing pages structured around clear offers, useful content, and simple conversion paths.',
  },
  {
    _id: 'static-analytics',
    title: 'Analytics & Conversion',
    slug: 'analytics-conversion-optimization',
    category: 'analytics',
    icon: '⌁',
    shortDescription: 'Consent-aware tracking and reporting that connect marketing activity with enquiries, sales, and business outcomes.',
  },
];

export const FALLBACK_INDUSTRIES = [
  { _id: 'static-construction', name: 'Construction', slug: 'construction', icon: '◫', shortDescription: 'Digital systems designed to help construction companies generate more qualified project enquiries.' },
  { _id: 'static-real-estate', name: 'Real Estate', slug: 'real-estate', icon: '⌂', shortDescription: 'Search, content, and conversion journeys designed to generate qualified property leads.' },
  { _id: 'static-healthcare', name: 'Healthcare', slug: 'healthcare', icon: '+', shortDescription: 'Clear patient journeys that support local visibility and appointment enquiries.' },
  { _id: 'static-legal', name: 'Legal Services', slug: 'legal-services', icon: '§', shortDescription: 'Trust-focused digital journeys designed to help law firms generate consultation enquiries.' },
  { _id: 'static-education', name: 'Education', slug: 'education', icon: '△', shortDescription: 'Campaign and website systems designed to support enrollment enquiries.' },
  { _id: 'static-hospitality', name: 'Hospitality & Tourism', slug: 'hospitality-tourism', icon: '✦', shortDescription: 'Search and conversion experiences designed to support direct bookings.' },
  { _id: 'static-ecommerce', name: 'Ecommerce', slug: 'ecommerce', icon: '□', shortDescription: 'Acquisition and conversion systems that help stores turn more visitors into customers.' },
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
      attempt('industries', () => contentApi.listIndustries({ limit: 30, sortBy: 'order', sortOrder: 'asc' }).then((result) => result.data), FALLBACK_INDUSTRIES, Array.isArray),
      attempt('testimonials', () => contentApi.listTestimonials({ featured: 'true', limit: 6 }).then((result) => result.data), [], Array.isArray),
      attempt('faqs', () => contentApi.listFaqs({ featured: 'true', limit: 6 }), [], Array.isArray),
      attempt('portfolio', () => contentApi.listPortfolio({ limit: 24 }).then((result) => result.data), [], Array.isArray),
      attempt('portfolioCategories', () => contentApi.getPortfolioCategories(), [], Array.isArray),
      attempt('posts', () => contentApi.listPosts({ status: 'published', limit: 30 }).then((result) => result.data), [], Array.isArray),
      attempt('blogCategories', () => contentApi.getBlogCategories(), [], Array.isArray),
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
    const industry = (content.industries?.value || FALLBACK_INDUSTRIES)
      .find((item) => item?.slug === slug);
    if (industry) {
      queryClient.setQueryData(['industry', slug], {
        industry,
        relatedCaseStudies: industry.caseStudies || [],
        recommendedServices: industry.recommendedServices || [],
      });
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
  if (route === '/blog') {
    set(queryClient, ['blog', 'list', '', ''], content.posts, []);
    set(queryClient, ['blog', 'categories'], content.blogCategories, []);
  }

  return Object.fromEntries(Object.entries(content).map(([key, entry]) => [key, entry.source]));
};

export const getPrerenderedDetailRoutes = async () => {
  const content = await loadBuildContent();
  const industries = content.industries?.value || FALLBACK_INDUSTRIES;
  return industries
    .filter((industry) => typeof industry?.slug === 'string' && industry.slug.trim())
    .map((industry) => `/industries/${industry.slug}`);
};
