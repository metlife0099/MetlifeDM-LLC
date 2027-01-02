import test from 'node:test';
import assert from 'node:assert/strict';
import { contractorCosts } from './contractorCosts.js';

const example = { spend: '1200', leads: '24', estimates: '12', jobs: '4' };

test('tracks one group of inquiries through estimates and bookings', () => {
  assert.deepEqual(contractorCosts(example), { perLead: 50, perEstimate: 100, perJob: 300, bookingRate: 4/24 });
  assert.equal(contractorCosts({ ...example, spend: '4.50' }).perJob, 1.125);
});

test('distinguishes zero cost from missing outcomes', () => {
  assert.equal(contractorCosts({ ...example, spend: '0' }).perJob, 0);
  assert.deepEqual(contractorCosts({ ...example, leads: '0', estimates: '0', jobs: '0' }),
    { perLead: null, perEstimate: null, perJob: null, bookingRate: null });
  assert.equal(contractorCosts({ ...example, jobs: '0' }).bookingRate, 0);
});

test('rejects impossible counts and incomplete or negative numbers', () => {
  for (const change of [{ jobs: '13' }, { estimates: '25' }, { jobs: '1.5' }, { leads: '-1' },
    { spend: '0.001' }, { spend: '' }, { jobs: '' }, { spend: '-10' }]) {
    assert.ok(contractorCosts({ ...example, ...change }).error);
  }
});
