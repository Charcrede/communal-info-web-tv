import { articlePath } from "@/lib/editorial";
import { getArticleIndex } from "@/lib/public-content";
import { publishedDate } from "@/lib/seo";
import { absoluteUrl, indexable, siteName } from "@/lib/site";
import { xml, xmlResponse, xmlUnavailable } from "@/lib/xml";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!indexable) return new Response(null, { status: 404 });
  try {
    const { data } = await getArticleIndex(1, true);
    const urls = data.flatMap(article => {
      const date = publishedDate(article);
      if (!date) return [];
      return ["<url><loc>" + xml(absoluteUrl(articlePath(article))) + "</loc><news:news>" +
        "<news:publication><news:name>" + xml(siteName) + "</news:name><news:language>fr</news:language></news:publication>" +
        "<news:publication_date>" + date + "</news:publication_date><news:title>" +
        xml(article.title) + "</news:title></news:news></url>"];
    });
    return xmlResponse('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' +
      urls.join("\n") + "\n</urlset>");
  } catch {
    return xmlUnavailable();
  }
}
