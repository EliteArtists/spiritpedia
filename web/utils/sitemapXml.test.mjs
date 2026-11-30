import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PIECE_SIZE, indexXml, parsePiece, pieceNames, urlsetXml } from './sitemapXml.js';

test('pieces: one per PIECE_SIZE rows, at least one per section', () => {
  const names = pieceNames({ healers: 4000, videos: PIECE_SIZE * 2 + 1, offerings: PIECE_SIZE });
  assert.deepEqual(names, [
    'pages-1',
    'healers-1',
    'subjects-1',
    'books-1',
    'videos-1',
    'videos-2',
    'videos-3',
    'publishers-1',
    'offerings-1',
    'free-resources-1',
  ]);
});

test('a piece name back to its section and page', () => {
  assert.deepEqual(parsePiece('videos-2'), { section: 'videos', page: 2 });
  assert.deepEqual(parsePiece('free-resources-1.xml'), { section: 'free-resources', page: 1 });
  assert.equal(parsePiece('videos-0'), null);
  assert.equal(parsePiece('admin-1'), null);
  assert.equal(parsePiece('../etc'), null);
});

test('the XML escapes and keeps what each entry gives', () => {
  const xml = urlsetXml([
    { url: 'https://www.spiritpedia.co/books/a&b', lastModified: '2026-11-30T12:00:00Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.spiritpedia.co/', changeFrequency: 'daily', priority: 1 },
  ]);
  assert.match(xml, /<loc>https:\/\/www\.spiritpedia\.co\/books\/a&amp;b<\/loc><lastmod>2026-11-30T12:00:00\.000Z<\/lastmod><changefreq>monthly<\/changefreq><priority>0\.7<\/priority>/);
  assert.match(xml, /<loc>https:\/\/www\.spiritpedia\.co\/<\/loc><changefreq>daily<\/changefreq><priority>1<\/priority>/);
  assert.match(indexXml(['https://www.spiritpedia.co/sitemaps/pages-1.xml']), /<sitemapindex[^>]*>\n<sitemap><loc>https:\/\/www\.spiritpedia\.co\/sitemaps\/pages-1\.xml<\/loc><\/sitemap>/);
});
