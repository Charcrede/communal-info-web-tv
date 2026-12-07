import { getArticleIndex } from "@/lib/public-content";
import { absoluteUrl, indexable } from "@/lib/site";
import { xml, xmlResponse, xmlUnavailable } from "@/lib/xml";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!indexable) return new Response(null, { status: 404 });
  try {
    const { total_pages } = await getArticleIndex(1);
    const links = Array.from({ length: Math.max(1, total_pages) }, (_, i) =>
      "<sitemap><loc>" + xml(absoluteUrl("/sitemaps/" + (i + 1) + ".xml")) + "</loc></sitemap>"
    );
    return xmlResponse('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      links.join("\n") + "\n</sitemapindex>");
  } catch {
    return xmlUnavailable();
  }
}
