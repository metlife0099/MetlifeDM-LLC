import test from 'node:test';
import assert from 'node:assert/strict';
import Industry from '../src/models/Industry.model.js';
import { addInteriorDesignOnce, interiorDesign } from '../src/jobs/interiorDesign.js';

test('industry workflow validates labels, actions and step limits', () => {
  const step = { title: 'Scope', description: 'Review the design brief' };
  const record = new Industry({ ...interiorDesign, workflow: [step], modelingWorkflow: [{ ...step, title: 'Render' }] });
  assert.equal(record.validateSync(), undefined);
  assert.equal(record.workflow[0].title, 'Scope');
  assert.equal(record.modelingWorkflow[0].title, 'Render');
  for (const invalid of [
    { workflow: [null] }, { workflow: [{ ...step, title: ' ' }] }, { workflow: Array(7).fill(step) },
    { modelingWorkflow: Array(7).fill(step) }, { modelingWorkflow: [{ title: 'Incomplete' }] },
    { ctaPath: 'https://example.org' }, { coverMode: 'invalid' },
  ]) {
    assert.ok(new Industry({ ...interiorDesign, ...invalid }).validateSync(), JSON.stringify(invalid));
  }
});

test('the migration only inserts missing data and respects later deletion', async (t) => {
  let migrated = false;
  const db = { collection: () => ({
    findOne: async () => migrated,
    updateOne: async () => { migrated = true; },
  }) };
  const update = t.mock.method(Industry, 'updateOne', async () => ({}));
  await addInteriorDesignOnce(db);
  await addInteriorDesignOnce(db);
  assert.equal(update.mock.callCount(), 1);
  const [filter, changes, options] = update.mock.calls[0].arguments;
  assert.deepEqual(filter.$or, [{ slug: 'interior-design' }, { name: 'Interior Design' }]);
  assert.deepEqual(Object.keys(changes), ['$setOnInsert']);
  assert.equal(options.timestamps, false);
  assert.equal(options.upsert, true);
});
