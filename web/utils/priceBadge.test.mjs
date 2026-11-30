import { test } from 'node:test';
import assert from 'node:assert/strict';
import { badgePrice } from './priceBadge.js';

test('a price that fits is shown as written', () => {
  for (const p of ['£120', '£20/month', 'Free', 'By donation', '$350 – $500']) assert.equal(badgePrice(p), p);
});

test('a long price shows its first amount', () => {
  assert.equal(badgePrice('$350 for new comers; $175 to repeat the course.'), '$350');
  assert.equal(badgePrice('£1,200 including meals and accommodation'), '£1,200');
  assert.equal(badgePrice('From 450 EUR for the full week, shared room'), '450 EUR');
  assert.equal(badgePrice('Sliding scale, suggested US$40 per session'), 'US$40');
  assert.equal(badgePrice('Early bird €95. Full price €120 after 1 March'), '€95');
});

test('a long price with no amount, or none at all', () => {
  assert.equal(badgePrice('Pay what you can, whatever feels right'), 'Pay what you can, whatever feels right');
  assert.equal(badgePrice(''), null);
  assert.equal(badgePrice(null), null);
});
