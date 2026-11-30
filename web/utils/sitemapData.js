import { supabase } from '@/utils/supabase';
import { SITE_URL } from '@/utils/seo';
import { PIECE_SIZE } from '@/utils/sitemapXml';

// What the sitemap pieces list (app/sitemap.xml and app/sitemaps/[piece]):
// the same pages, priorities and dates the single sitemap had, read a piece
// at a time. utils/sitemapXml.js says why it is in pieces.
//
// /library is deliberately absent: it is per-visitor localStorage and carries
// robots.index = false, so listing it would ask Google to index an empty page.
// /admin is absent for the obvious reason.

// Local date in the YYYY-MM-DD form PostgREST compares a date column against.
function today() {
  return new Date().toISOString().slice(0, 10);
}

// Offerings are filtered to the live window the shelves themselves use:
// is_active, and either evergreen (no end_date) or not yet past it. An
// expired retreat's page still renders, but the site deliberately links to
// none of them, and a sitemap should not ask Google to crawl what the site
// has switched off. Recomputed per rebuild, so the window rolls forward.
const liveOfferings = (q) => q.eq('is_active', true).or(`end_date.is.null,end_date.gte.${today()}`);

// Profiles are the substance of the site and the pages worth ranking; subject
// pages shift whenever anything is tagged into them; catalogue rows rarely
// change once written, so a monthly hint spends crawl budget on the others.
const TABLES = {
  healers: { table: 'healers', key: 'healer_slug', path: '/healers/', priority: 0.9, changeFrequency: 'weekly' },
  subjects: { table: 'subjects', key: 'slug', path: '/subject/', priority: 0.8, changeFrequency: 'weekly' },
  books: { table: 'books', key: 'slug', path: '/books/', priority: 0.7, changeFrequency: 'monthly' },
  videos: { table: 'videos', key: 'slug', path: '/videos/', priority: 0.7, changeFrequency: 'monthly' },
  publishers: { table: 'publishers', key: 'slug', path: '/publishers/', priority: 0.7, changeFrequency: 'monthly' },
  offerings: { table: 'courses', key: 'slug', path: '/offerings/', priority: 0.7, changeFrequency: 'monthly', refine: liveOfferings },
  'free-resources': { table: 'free_resources', key: 'slug', path: '/free-resources/', priority: 0.7, changeFrequency: 'monthly' },
};

const entry = (path, priority, changeFrequency, lastModified) => ({
  url: `${SITE_URL}${path}`,
  lastModified,
  changeFrequency,
  priority,
});

// The homepage genuinely changes daily (the billboard reshuffles per request).
// Legal pages: move the date when the "Last updated" line on the page moves.
const PAGES = [
  entry('', 1, 'daily', new Date().toISOString()),
  entry('/affiliate-disclosure', 0.3, 'yearly', '2026-10-08'),
  entry('/terms', 0.3, 'yearly', '2026-10-09'),
  entry('/privacy', 0.3, 'yearly', '2026-11-16'),
  entry('/about', 0.5, 'yearly', '2026-11-16'),
];

// Rows per section, for the index. A row with no slug has no page, so it
// isn't counted (nor listed below).
export async function sectionCounts() {
  const counts = { pages: PAGES.length };
  await Promise.all(
    Object.entries(TABLES).map(async ([section, t]) => {
      const query = supabase.from(t.table).select('id', { count: 'exact', head: true }).not(t.key, 'is', null);
      const { count, error } = await (t.refine ? t.refine(query) : query);
      if (error) throw new Error(`[sitemap] counting ${t.table}: ${error.message}`);
      counts[section] = count || 0;
    })
  );
  return counts;
}

// PostgREST caps a response at 1,000 rows and returns the truncated set
// WITHOUT an error, so a piece is read 1,000 at a time. Ordered by `id`, not
// `created_at`: the bulk imports gave thousands of rows an identical
// created_at, and ties leave Postgres free to order differently per query,
// so pages would overlap and some rows never come back.
const READ = 1000;

// One piece's entries. A failed read throws, so the piece's rebuild fails and
// the last good copy is kept, rather than telling Google the missing URLs are
// gone.
export async function pieceEntries(section, page) {
  if (section === 'pages') return page === 1 ? PAGES : [];
  const t = TABLES[section];
  if (!t) return [];
  const start = (page - 1) * PIECE_SIZE;
  const rows = [];
  for (let from = start; from < start + PIECE_SIZE; from += READ) {
    let query = supabase.from(t.table).select(`${t.key}, created_at`).not(t.key, 'is', null);
    if (t.refine) query = t.refine(query);
    const { data, error } = await query.order('id', { ascending: true }).range(from, Math.min(from + READ, start + PIECE_SIZE) - 1);
    if (error) throw new Error(`[sitemap] ${t.table} at ${from}: ${error.message}`);
    rows.push(...(data || []));
    if (!data || data.length < READ) break;
  }
  return rows.map((row) => entry(`${t.path}${row[t.key]}`, t.priority, t.changeFrequency, row.created_at));
}
