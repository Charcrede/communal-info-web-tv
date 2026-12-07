import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";
import Sidebar from "@/components/Sidebar";
import TrackArticleView from "@/components/TrackArticleView";
import { articlePath, articleSlug, sections } from "@/lib/editorial";
import { getPublicArticle, getRelated } from "@/lib/public-content";
import { articleMetadata, articleSchema, breadcrumbSchema, safeArticleHtml } from "@/lib/seo";

type Props = { params: { id: string; slug: string } };

async function canonicalArticle({ id, slug }: Props["params"]) {
  const article = await getPublicArticle(id);
  if (!article) notFound();
  if (slug !== articleSlug(article.title) || id !== String(article.id)) permanentRedirect(articlePath(article));
  return article;
}

export async function generateMetadata({ params }: Props) {
  return articleMetadata(await canonicalArticle(params));
}

export default async function ArticlePage({ params }: Props) {
  const article = await canonicalArticle(params);
  const section = sections.find(section => section.rubric === article.rubric?.slug);
  const crumbs = [{ name: "Accueil", path: "/" }, ...(section ? [{ name: section.name, path: section.path }] : [])];
  const related = await getRelated(article.rubric?.slug, article.id).catch(() => []);

  return (
    <div className="edition-width news-edition">
      <JsonLd value={articleSchema(article)} />
      <JsonLd value={breadcrumbSchema([...crumbs, { name: article.title, path: articlePath(article) }])} />
      <TrackArticleView id={String(article.id)} />
      <nav className="article-breadcrumb" aria-label="Fil d’Ariane">
        <ol>{crumbs.map(crumb => <li key={crumb.path}><Link href={crumb.path}>{crumb.name}</Link></li>)}</ol>
      </nav>
      <div className="article-layout">
        <ArticleCard article={{ ...article, content: safeArticleHtml(article.content) }} />
        <Sidebar related={related} />
      </div>
    </div>
  );
}
