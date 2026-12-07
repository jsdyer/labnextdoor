import test from 'node:test';
import assert from 'node:assert/strict';
import { measure } from '../web/model.mjs';
import { draw } from '../web/art.mjs';
test('force scales with speed squared', () =>
  assert.equal(measure('wind', 100).n, 4 * measure('wind', 50).n));
test('geometry and detector totals', () => {
  assert.equal(measure('glider', -160).n, 200);
  assert.equal(measure('muon', 50).n, 0);
  assert.equal(measure('plate', 40).n, 3200);
  assert.throws(() => measure('missing', 0));
});
test('draw both ends', () => {
  for (const [id, max] of Object.entries({
    plate: 80,
    muon: 100,
    glider: 400,
    wind: 120,
  }))
    for (const v of [0, max]) assert.doesNotMatch(draw[id](v), /NaN|undefined/);
});
