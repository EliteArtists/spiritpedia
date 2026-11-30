import { pieceEntries } from '@/utils/sitemapData';
import { parsePiece, urlsetXml } from '@/utils/sitemapXml';

// /sitemaps/<section>-<n>.xml: one piece of the sitemap, at most 5,000 URLs
// (utils/sitemapXml.js). Built on first request, then rebuilt hourly.
export const revalidate = 3600;

// None built ahead: each piece is made on its first request and kept for the
// hour, rather than rebuilt on every request.
export async function generateStaticParams() {
  return [];
}

export async function GET(_request, { params }) {
  const piece = parsePiece((await params).piece);
  if (!piece) return new Response('Not found', { status: 404 });
  return new Response(urlsetXml(await pieceEntries(piece.section, piece.page)), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
