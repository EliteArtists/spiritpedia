import { SITE_URL } from '@/utils/seo';
import { sectionCounts } from '@/utils/sitemapData';
import { indexXml, pieceNames } from '@/utils/sitemapXml';

// /sitemap.xml: the index of the sitemap's pieces (utils/sitemapXml.js says
// why it is in pieces). The address robots.txt and Search Console already
// use. Rebuilt hourly, like the pieces.
export const revalidate = 3600;

export async function GET() {
  const names = pieceNames(await sectionCounts());
  return new Response(indexXml(names.map((name) => `${SITE_URL}/sitemaps/${name}.xml`)), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
