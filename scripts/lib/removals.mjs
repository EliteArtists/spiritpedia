// Items an owner removed are never added back (owner, 30 Nov 2026, after
// Asha Carolyn Young removed her "Quantum-Touch Level 1 Virtual Workshop:
// Becoming Energized"). Before, a sprint skipped only the exact link. Now:
//
//   1. links are compared tidied (tidyLink): http or https, www., a trailing
//      slash, a #fragment, tracking tags and letter case don't matter; a
//      YouTube video is its id and an Amazon book its ASIN;
//   2. an item with the same title as one the owner removed from the same
//      listing is skipped too, whatever its link.
//
// Read through each script's own get(). Pure apart from that, so tested
// (removals.test.mjs).

const TRACKING = /^(utm_[a-z]+|fbclid|gclid|mc_cid|mc_eid|ref|ref_src|igshid|si)$/i;

export function tidyLink(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  const video = raw.match(/(?:youtube\.com\/.*[?&]v=|youtu\.be\/|youtube\.com\/(?:embed|shorts|live)\/)([A-Za-z0-9_-]{11})/i);
  if (video) return `youtube:${video[1]}`;
  const asin = raw.match(/amazon\.[a-z.]+\/(?:.*\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
  if (asin) return `amazon:${asin[1].toUpperCase()}`;
  let u;
  try {
    u = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return raw.toLowerCase();
  }
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const path = u.pathname.replace(/\/+$/, '');
  const params = [...u.searchParams.entries()]
    .filter(([k]) => !TRACKING.test(k))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('&');
  return `${host}${path}${params ? `?${params}` : ''}`.toLowerCase();
}

export const tidyTitle = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// rows: content_removals [{ url, title, healer_slug }] → a checker.
export function removalsFrom(rows) {
  const links = new Set();
  const titles = new Set();
  for (const r of rows || []) {
    if (r.url) links.add(tidyLink(r.url));
    if (r.title && r.healer_slug) titles.add(`${r.healer_slug}\n${tidyTitle(r.title)}`);
  }
  // → why it was removed, or null.
  return (slug, { url, title } = {}) => {
    if (url && links.has(tidyLink(url))) return 'the owner removed it (same link)';
    if (slug && title && titles.has(`${slug}\n${tidyTitle(title)}`)) return 'the owner removed it (same title on this listing)';
    return null;
  };
}

export async function ownerRemovals(get) {
  return removalsFrom(await get('content_removals?select=url,title,healer_slug'));
}
