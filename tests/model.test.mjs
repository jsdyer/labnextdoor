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

import { validReading, change } from '../web/model.mjs';
test('kept readings follow the instrument grid and conserve the sign', () => {
  const g = {min: -400, max: 400, step: 10};
  for (const x of [-400, 0, 120, 400]) assert(validReading(g, x));
  for (const x of [-401, NaN, 39, 490]) assert(!validReading(g, x));
  assert.equal(change('wind', 0, 120).n.toFixed(1), '4000.0');
  assert.equal(change('glider', -160, 0).n, -80);
  assert.equal(change('plate', 0, 80).n, 6400);
  assert.equal(change('muon', 62, 50).n, -0.24);
});
