import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSeoDescription, buildSeoTitle, SEO_META_LIMITS } from './seoMeta.js';

test('SEO metadata preserves valid titles and descriptions', () => {
  const title = buildSeoTitle({
    title: 'Digital Marketing Services in Miami',
    siteName: 'MetlifeDM LLC',
    pathname: '/services',
  });
  const description = buildSeoDescription({
    description: "Explore digital marketing services in Miami, including SEO, PPC, Google Ads, social media marketing and website development. Get a strategy built for your business.",
    pathname: '/services',
    pageTitle: title,
  });

  assert.equal(title, 'Digital Marketing Services in Miami · MetlifeDM LLC');
  assert.equal(description.length >= SEO_META_LIMITS.description.min, true);
  assert.equal(description.length <= SEO_META_LIMITS.description.max, true);
});

test('SEO metadata fits long CMS values within verified limits', () => {
  const title = buildSeoTitle({
    title: 'Grand Health Institute Healthcare Appointment and Patient Services Digital Platform',
    siteName: 'MetlifeDM LLC',
    pathname: '/portfolio/grand-health-institute',
  });
  const description = buildSeoDescription({
    description: 'A very long client project description '.repeat(12),
    pathname: '/portfolio/grand-health-institute',
    pageTitle: title,
  });

  assert.equal(title.length >= SEO_META_LIMITS.title.min, true);
  assert.equal(title.length <= SEO_META_LIMITS.title.max, true);
  assert.match(title, /Project/);
  assert.equal(description.length >= SEO_META_LIMITS.description.min, true);
  assert.equal(description.length <= SEO_META_LIMITS.description.max, true);
});

test('SEO metadata expands short CMS values with route-specific context', () => {
  const title = buildSeoTitle({ title: 'Healthcare', siteName: 'MetlifeDM LLC', pathname: '/industries/healthcare' });
  const description = buildSeoDescription({
    description: 'Marketing support for healthcare teams.',
    pathname: '/industries/healthcare',
    pageTitle: title,
  });

  assert.match(title, /Digital Marketing Services/);
  assert.match(title, /Industry/);
  assert.equal(title.length >= SEO_META_LIMITS.title.min, true);
  assert.equal(description.length >= SEO_META_LIMITS.description.min, true);
  assert.equal(description.length <= SEO_META_LIMITS.description.max, true);
});
