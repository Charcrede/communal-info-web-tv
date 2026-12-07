import { articlePath, pageNumber, sections } from "@/lib/editorial";
import { getArticleIndex } from "@/lib/public-content";
import { isoDate, publishedDate } from "@/lib/seo";
import { absoluteUrl, indexable } from "@/lib/site";
import { xml, xmlResponse, xmlUnavailable } from "@/lib/xml";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: { file: string } }) {
  const part = /^([1-9][0-9]*)\.xml$/.exec(params.file);
  const page = part ? pageNumber(part[1]) : null;
  if (!indexable || !page) return new Response(null, { status: 404 });

  try {
    const { data, total_pages } = await getArticleIndex(page);
    if (page > Math.max(1, total_pages)) return new Response(null, { status: 404 });
    const urls = (page === 1 ? ["/", ...sections.map(section => section.path)] : []).map(path => url(path));
    for (const article of data) {
      const published = publishedDate(article);
      const updated = isoDate(article.updated_at);
      const lastModified = updated && (!published || updated >= published) ? updated : published;
      urls.push(url(articlePath(article), lastModified));
    }
    return xmlResponse('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.join("\n") + "\n</urlset>");
  } catch {
    return xmlUnavailable();
  }
}

function url(path: string, lastModified?: string) {
  return "<url><loc>" + xml(absoluteUrl(path)) + "</loc>" +
    (lastModified ? "<lastmod>" + lastModified + "</lastmod>" : "") + "</url>";
}
