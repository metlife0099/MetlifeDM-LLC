const TITLE_MIN = 30;
const TITLE_MAX = 65;
const DESCRIPTION_MIN = 120;
const DESCRIPTION_TARGET = 158;
const DESCRIPTION_MAX = 170;

const collapseWhitespace = (value = '') => String(value)
  .replace(/<[^>]*>/g, ' ')
  .replace(/&/g, 'and')
  .replace(/\s+/g, ' ')
  .trim();

const trimAtWord = (value, maximum, ending = '') => {
  const clean = collapseWhitespace(value);
  if (clean.length <= maximum) return clean;
  const available = maximum - ending.length;
  const slice = clean.slice(0, available + 1);
  const boundary = slice.lastIndexOf(' ');
  const shortened = slice.slice(0, boundary >= Math.floor(available * 0.7) ? boundary : available);
  return `${shortened.replace(/[\s,;:|\-â€“â€”]+$/g, '')}${ending}`;
};

const titleContext = (pathname) => {
  if (pathname.startsWith('/services/')) return 'Digital Marketing Service';
  if (pathname.startsWith('/industries/')) return 'Digital Marketing Services';
  if (pathname.startsWith('/portfolio/')) return 'Client Project';
  if (pathname.startsWith('/case-studies/')) return 'Case Study';
  if (pathname.startsWith('/blog/')) return 'Marketing Guide';
  if (pathname.startsWith('/careers/')) return 'Career Opportunity';
  return 'Digital Marketing';
};

const detailQualifier = (pathname) => {
  if (pathname.startsWith('/services/')) return ' | USA';
  if (pathname.startsWith('/industries/')) return ' | Industry';
  if (pathname.startsWith('/portfolio/')) return ' | Project';
  if (pathname.startsWith('/case-studies/')) return ' | Case Study';
  if (pathname.startsWith('/blog/')) return ' | Insights';
  if (pathname.startsWith('/careers/')) return ' | Careers';
  return '';
};

const descriptionContext = (pathname, pageTitle) => {
  const subject = collapseWhitespace(pageTitle) || 'this solution';
  if (pathname.startsWith('/services/')) {
    return `Learn how ${subject} supports qualified leads, measurable performance and sustainable business growth.`;
  }
  if (pathname.startsWith('/industries/')) {
    return 'Explore practical strategy, campaigns and digital experiences designed for organizations in this industry.';
  }
  if (pathname.startsWith('/portfolio/')) {
    return 'See how MetlifeDM approached the strategy, digital experience, execution and business goals for this client project.';
  }
  if (pathname.startsWith('/case-studies/')) {
    return 'Review the challenge, strategy, implementation and measurable outcomes delivered through this MetlifeDM client engagement.';
  }
  if (pathname.startsWith('/blog/')) {
    return 'Read practical guidance from MetlifeDM for improving digital visibility, customer journeys and sustainable business growth.';
  }
  if (pathname.startsWith('/careers/')) {
    return 'Explore the role, responsibilities, requirements, benefits and application process for joining the MetlifeDM team.';
  }
  return 'Explore the strategy, implementation and measurable outcomes MetlifeDM delivers for growing businesses.';
};

export const buildSeoTitle = ({ title, absoluteTitle, siteName, pathname = '/' }) => {
  if (!absoluteTitle && pathname.startsWith('/blog/') && title) {
    const article = collapseWhitespace(title).replace(/\s*[|·-]\s*MetlifeDM( LLC)?$/i, '');
    const branded = `${article} | MetlifeDM`;
    if (branded.length >= TITLE_MIN && branded.length <= TITLE_MAX) return branded;
    if (article.length >= TITLE_MIN && article.length <= TITLE_MAX) return article;
  }
  const brand = collapseWhitespace(siteName) || 'MetlifeDM LLC';
  const suffix = ` · ${brand}`;
  const qualifier = absoluteTitle ? '' : detailQualifier(pathname);
  let pageTitle = collapseWhitespace(absoluteTitle || title || brand);
  let combined = absoluteTitle ? pageTitle : `${pageTitle}${qualifier}${suffix}`;

  const unqualifiedLength = absoluteTitle ? combined.length : `${pageTitle}${suffix}`.length;
  if (unqualifiedLength < TITLE_MIN) {
    pageTitle = `${pageTitle} ${titleContext(pathname)}`;
    combined = absoluteTitle ? pageTitle : `${pageTitle}${qualifier}${suffix}`;
  }

  if (combined.length > TITLE_MAX) {
    if (absoluteTitle) return trimAtWord(combined, TITLE_MAX);
    pageTitle = trimAtWord(pageTitle, TITLE_MAX - suffix.length - qualifier.length);
    combined = `${pageTitle}${qualifier}${suffix}`;
  }

  return combined;
};

export const buildSeoDescription = ({ description, fallback, pathname = '/', pageTitle = '' }) => {
  let value = collapseWhitespace(description || fallback);
  const addition = descriptionContext(pathname, pageTitle);

  if (value.length < DESCRIPTION_MIN) value = `${value.replace(/[.!?]+$/g, '')}. ${addition}`;
  if (value.length < DESCRIPTION_MIN) value = `${value} Discover a focused approach built around clear commercial goals.`;
  if (value.length > DESCRIPTION_MAX) value = trimAtWord(value, DESCRIPTION_TARGET, '.');

  return value;
};

export const SEO_META_LIMITS = {
  title: { min: TITLE_MIN, max: TITLE_MAX },
  description: { min: DESCRIPTION_MIN, max: DESCRIPTION_MAX },
};
