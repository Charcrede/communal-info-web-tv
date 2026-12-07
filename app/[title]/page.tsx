import { notFound, permanentRedirect } from "next/navigation";
import { articlePath } from "@/lib/editorial";
import { resolveLegacyTitle } from "@/lib/public-content";

export default async function LegacyArticle({ params }: { params: { title: string } }) {
  let article = await resolveLegacyTitle(params.title);
  if (!article) {
    let decoded = params.title;
    try { decoded = decodeURIComponent(params.title); } catch { /* Un titre peut contenir un signe %. */ }
    if (decoded !== params.title) article = await resolveLegacyTitle(decoded);
  }
  if (!article) notFound();
  permanentRedirect(articlePath(article));
}
