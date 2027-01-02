import test from 'node:test';
import assert from 'node:assert/strict';
import { consultationDates, formatConsultationDate } from './consultationDates.js';
import { trackEvent } from './analytics.js';
import { buildSeoTitle } from './seoMeta.js';
import { serviceOverview } from './serviceOverview.js';

test('diagnostic copy keeps the scope and omits fee promotions while pricing is hidden', () => {
  const description = '<p>MedlifeDM reviews landing pages.</p><p>The $199 diagnostic fee is credited.</p>';
  assert.equal(serviceOverview({ slug: 'metlifedm-seo-diagnostic', description }), '<p>MetlifeDM reviews landing pages.</p>');
});

test('consultation choices survive a weekend, DST and time zone changes', () => {
  const dates = consultationDates('America/Los_Angeles', new Date('2027-03-12T22:00:00Z'));
  assert.equal(dates.length, 10);
  assert.equal(dates[0], '2027-03-15');
  assert.equal(formatConsultationDate(dates[0]), 'Monday, March 15, 2027');
  assert.equal(dates[9], '2027-03-26');
  assert.equal(new Set(dates).size, dates.length);
});

test('the frontend never sends a date rejected as past at UTC midnight', () => {
  const now = new Date('2027-01-05T02:30:00Z');
  assert.equal(consultationDates('America/New_York', now)[0], '2027-01-06');
});

test('a successful inquiry can only be tracked with analytics consent', (t) => {
  const calls = [];
  const previous = globalThis.window;
  t.after(() => {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
  });
  let analytics = false;
  globalThis.window = {
    localStorage: { getItem: () => JSON.stringify({ version: 1, analytics }) },
    gtag: (...args) => calls.push(args),
  };
  const parameters = { lead_source: 'consultation_form', form_name: 'consultation_form' };
  assert.equal(trackEvent('generate_lead', parameters), false);
  analytics = true;
  assert.equal(trackEvent('generate_lead', parameters), true);
  assert.deepEqual(calls, [['event', 'generate_lead', parameters]]);
});

test('an article title retains its topic instead of repeating a branded suffix', () => {
  const title = 'Why Every Business Needs Digital Marketing in 2026';
  const result = buildSeoTitle({ title: title + ' | MetlifeDM LLC', pathname: '/blog/guide' });
  assert.equal(result, title + ' | MetlifeDM');
});
