import { notFound, permanentRedirect } from "next/navigation";
import { articlePath } from "@/lib/editorial";
import { getPublicArticle } from "@/lib/public-content";

export default async function SharedArticle({ params }: { params: { id: string } }) {
  const article = await getPublicArticle(params.id);
  if (!article) notFound();
  permanentRedirect(articlePath(article));
}
