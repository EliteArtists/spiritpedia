import { test } from 'node:test';
import assert from 'node:assert/strict';
import { removalsFrom, tidyLink } from './removals.mjs';

test('links compare tidied', () => {
  const a = tidyLink('https://www.ashashealingarts.com/quantum-touch.html');
  for (const b of [
    'http://ashashealingarts.com/quantum-touch.html',
    'https://ASHASHEALINGARTS.com/quantum-touch.html/',
    'https://www.ashashealingarts.com/quantum-touch.html#level-1',
    'https://www.ashashealingarts.com/quantum-touch.html?utm_source=x&fbclid=y',
    'www.ashashealingarts.com/quantum-touch.html',
  ]) assert.equal(tidyLink(b), a, b);
  assert.notEqual(tidyLink('https://ashashealingarts.com/sessions.html'), a);
  assert.notEqual(tidyLink('https://example.com/event?id=1'), tidyLink('https://example.com/event?id=2'));
});

test('a YouTube video is its id, an Amazon book its ASIN', () => {
  assert.equal(tidyLink('https://youtu.be/abcdefghijk'), 'youtube:abcdefghijk');
  assert.equal(tidyLink('https://www.youtube.com/watch?v=abcdefghijk&t=30'), 'youtube:abcdefghijk');
  assert.equal(tidyLink('https://www.amazon.co.uk/Some-Book/dp/0123456789/ref=sr_1'), 'amazon:0123456789');
  assert.equal(tidyLink('https://www.amazon.com/dp/0123456789'), 'amazon:0123456789');
});

test('skipped by link anywhere, or by title on the same listing', () => {
  const removed = removalsFrom([
    { url: 'https://www.ashashealingarts.com/quantum-touch.html', title: 'Quantum-Touch Level 1 Virtual Workshop: Becoming Energized', healer_slug: 'asha-carolyn-young' },
  ]);
  assert.match(removed('someone-else', { url: 'http://ashashealingarts.com/quantum-touch.html/' }), /same link/);
  assert.match(
    removed('asha-carolyn-young', { url: 'https://quantumtouch.com/events/123', title: 'Quantum Touch Level 1 Virtual Workshop — Becoming Energized' }),
    /same title/
  );
  assert.equal(removed('someone-else', { url: 'https://quantumtouch.com/events/123', title: 'Quantum-Touch Level 1 Virtual Workshop: Becoming Energized' }), null);
  assert.equal(removed('asha-carolyn-young', { url: 'https://quantumtouch.com/events/456', title: 'Quantum-Touch Level 2' }), null);
});
