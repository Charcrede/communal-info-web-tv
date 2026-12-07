import { articlePath } from "@/lib/editorial";
import { getFeed } from "@/lib/public-content";
import { publishedDate } from "@/lib/seo";
import { absoluteUrl, indexable, siteDescription, siteName } from "@/lib/site";
import { xml, xmlResponse, xmlUnavailable } from "@/lib/xml";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!indexable) return new Response(null, { status: 404 });
  try {
    const { data } = await getFeed(1, { per_page: "25" });
    const items = data.map(article => {
      const link = xml(absoluteUrl(articlePath(article)));
      const date = publishedDate(article);
      return "<item><title>" + xml(article.title) + "</title><link>" + link + "</link><guid>" + link + "</guid>" +
        (article.head ? "<description>" + xml(article.head) + "</description>" : "") +
        (date ? "<pubDate>" + new Date(date).toUTCString() + "</pubDate>" : "") + "</item>";
    });
    return xmlResponse('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>' + xml(siteName) +
      "</title><link>" + xml(absoluteUrl("/")) + "</link><description>" + xml(siteDescription) +
      '</description><language>fr-BJ</language><atom:link href="' + xml(absoluteUrl("/rss.xml")) +
      '" rel="self" type="application/rss+xml" />' + items.join("\n") + "</channel></rss>", "application/rss+xml");
  } catch {
    return xmlUnavailable();
  }
}
