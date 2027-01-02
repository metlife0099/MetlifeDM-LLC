import { PUBLIC_PRICING_VISIBLE } from './constants.js';

// The CMS includes a separate fee-credit paragraph in each diagnostic overview.
export function serviceOverview({ slug, description = '' }) {
  const text = description.replace(/\bMedlifeDM\b/g, 'MetlifeDM');
  if (PUBLIC_PRICING_VISIBLE || !slug.endsWith('-diagnostic')) return text;
  return text.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (paragraph, body) =>
    /\$\s*\d|diagnostic fee/i.test(body) ? '' : paragraph
  );
}
