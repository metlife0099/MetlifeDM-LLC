import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { industryCover, industryList, industryWorkflow, interiorDesign, modelingWorkflow, withInteriorDefaults } from './industries.js';

test('Interior Design keeps independent marketing and modeling workflows and respects editor changes', () => {
  const model = [{ title: 'Check the plan', description: 'Mark fixed features.' }];
  const custom = { ...interiorDesign, shortDescription: 'Studio copy', seo: { metaTitle: 'Custom studio title' }, modelingWorkflow: model };
  assert.deepEqual(withInteriorDefaults(custom), custom);
  assert.equal(industryWorkflow(custom).length, 3);
  assert.deepEqual(modelingWorkflow(custom), model);
  assert.deepEqual(modelingWorkflow({ ...custom, hideWorkflow: true }), []);
  assert.equal(modelingWorkflow({ ...custom, modelingWorkflow: [] }).length, 3);
  const legacy = { ...custom, seo: { metaTitle: 'Digital Marketing for Interior Designers' } };
  assert.match(withInteriorDefaults(legacy).seo.metaTitle, /3D Models/);
});

test('only the legacy catalog gets a missing Interior Design entry', () => {
  assert.deepEqual(industryList({ data: [], meta: { catalogVersion: 2 } }), []);
  assert.deepEqual(industryList({ data: [] }), [interiorDesign]);
  assert.deepEqual(industryList({ data: [interiorDesign] }), [interiorDesign]);
});

test('each industry has an optimized cover and a distinct three-step plan', () => {
  const plans = new Set();
  for (const slug of ['construction', 'real-estate', 'healthcare', 'ecommerce', 'hospitality-tourism', 'education', 'legal-services', 'interior-design']) {
    const cover = industryCover({ slug });
    assert.ok(cover.alt);
    for (const size of [600, 1200]) {
      const path = '/images/industries/' + slug + '-' + size + '.webp';
      assert.ok(cover.srcSet.includes(path));
      assert.ok(existsSync(new URL('../../public' + path, import.meta.url)));
    }
    const steps = industryWorkflow({ slug });
    assert.equal(steps.length, 3);
    plans.add(steps[0].title);
  }
  assert.equal(plans.size, 8);
});

test('custom artwork, step order and workflow visibility are respected', () => {
  const workflow = [{ title: 'Research', description: 'Check the brief' }];
  const industry = { ...interiorDesign, workflow, heroImage: { url: '/photo.jpg' }, coverMode: 'upload', imageAlt: 'Studio' };
  assert.deepEqual(industryCover(industry), { src: '/photo.jpg', alt: 'Studio' });
  assert.deepEqual(industryWorkflow(industry), workflow);
  assert.deepEqual(industryWorkflow({ ...industry, hideWorkflow: true }), []);
  assert.equal(industryWorkflow({ ...industry, workflow: [] }).length, 3);
});
