import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validate } from '../validate.js';
const sample = () => JSON.parse(readFileSync(new URL('../examples/feed-page.json', import.meta.url)));
test('accepts the sample page', () => assert.ok(validate(sample()), JSON.stringify(validate.errors)));
test('rejects a text total score', () => {
  const p = sample(); p.messages[0].data.score.totalHomeScore = 'one';
  assert.ok(!validate(p));
});
