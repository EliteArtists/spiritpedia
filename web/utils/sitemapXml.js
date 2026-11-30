// THE SITEMAP IN PIECES (owner, 30 Nov 2026). One /sitemap.xml had grown to
// 4.9 MB (24,000 URLs), past the 4.5 MB a Vercel function may return, so its
// hourly rebuild stopped landing and the 27 Nov copy was served for days.
// /sitemap.xml is now an index of small pieces (/sitemaps/<section>-<n>.xml),
// each at most PIECE_SIZE URLs (about 1 MB), which Google reads the same way.
//
// Pure, so the naming and the XML are tested (sitemapXml.test.mjs).

export const PIECE_SIZE = 5000;

// The order the index lists them in.
export const SECTIONS = ['pages', 'healers', 'subjects', 'books', 'videos', 'publishers', 'offerings', 'free-resources'];

// counts: { section: rows } → ['pages-1', 'healers-1', 'videos-1', 'videos-2', …].
// Every section has at least one piece, so an empty one is an empty urlset
// rather than a 404 in the index.
export function pieceNames(counts) {
  const names = [];
  for (const section of SECTIONS) {
    const pieces = Math.max(1, Math.ceil((counts[section] || 0) / PIECE_SIZE));
    for (let n = 1; n <= pieces; n += 1) names.push(`${section}-${n}`);
  }
  return names;
}

// 'videos-2' → { section: 'videos', page: 2 }, or null for anything else.
export function parsePiece(name) {
  const match = /^([a-z-]+)-(\d+)(?:\.xml)?$/.exec(String(name || ''));
  if (!match || !SECTIONS.includes(match[1])) return null;
  const page = Number(match[2]);
  return page >= 1 ? { section: match[1], page } : null;
}

const escapeXml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);

const day = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : null;
};

// entries: [{ url, lastModified, changeFrequency, priority }], as the old
// metadata sitemap took them.
export function urlsetXml(entries) {
  const rows = entries.map(({ url, lastModified, changeFrequency, priority }) => {
    const lastmod = day(lastModified);
    return [
      '<url>',
      `<loc>${escapeXml(url)}</loc>`,
      lastmod ? `<lastmod>${lastmod}</lastmod>` : '',
      changeFrequency ? `<changefreq>${changeFrequency}</changefreq>` : '',
      priority !== undefined ? `<priority>${priority}</priority>` : '',
      '</url>',
    ].join('');
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

export function indexXml(urls) {
  const rows = urls.map((url) => `<sitemap><loc>${escapeXml(url)}</loc></sitemap>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>\n`;
}
