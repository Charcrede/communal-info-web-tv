import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ContentCard, { ContentItem } from "@/components/ContentCard";
import { AdSlot } from "@/components/Advertising";
import EditorialWelcome from "@/components/EditorialWelcome";
import { pagePath } from "@/lib/editorial";
import type { ArticleFeed } from "@/lib/public-content";
import type { Article } from "@/types/article";

interface ContentListProps {
  page: number;
  path: string;
  title: string;
  subtitle?: string;
  home: boolean;
  feed: ArticleFeed;
  curated: Article[];
}

export default function ContentList({ page, path, title, subtitle, home, feed, curated }: ContentListProps) {
  const firstEdition = home && page === 1;
  const dated = (item: ContentItem) => Date.parse(("content" in item ? item.publish_at : null) ?? item.created_at);
  const items = [...feed.data, ...(page === 1 ? feed.media : [])].sort((a, b) => dated(b) - dated(a));
  const selection = firstEdition
    ? curated.length ? curated : items.slice(0, Math.min(5, Math.max(0, items.length - 2)))
    : [];
  const [featured, ...briefs] = selection;
  const rubricLead = !home && page === 1 ? items[0] : undefined;
  const chosen = new Set((rubricLead ? [rubricLead] : selection).map(itemKey));
  const latest = items.filter(item => !chosen.has(itemKey(item)));

  return (
    <div className="edition-width news-edition">
      {firstEdition ? <EditorialWelcome /> : (
        <div className={home ? "section-heading" : "section-heading rubric-heading"}>
          {!home && <nav aria-label="Fil de navigation"><Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>}
          <h1>{title}{page > 1 && ` · Page ${page}`}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}
      <AdSlot placement={home ? "home-top" : "rubric"} />
      {rubricLead && <ContentCard item={rubricLead} lead rubric={title} />}
      {featured && (
        <section className="featured-edition" aria-labelledby="selection-edition">
          <h2 className="news-divider" id="selection-edition">À la une</h2>
          <div className="featured-edition-grid" data-size={selection.length}>
            <ContentCard item={featured} />
            {briefs.length > 0 && (
              <div className="featured-edition-briefs">
                {briefs.map(item => <ContentCard key={itemKey(item)} item={item} compact />)}
              </div>
            )}
          </div>
        </section>
      )}
      {home && <AdSlot placement="home-feed" />}
      <div className="edition-feed">
        <section aria-labelledby="dernieres-publications">
          <h2 className={home ? "news-divider" : "sr-only"} id="dernieres-publications">Dernières publications</h2>
          {latest.length > 0 && <div className="news-grid">
            {latest.map(item => <ContentCard key={itemKey(item)} item={item} />)}
          </div>}
          {!items.length && <p className="news-state">Aucune publication pour le moment.</p>}
          {(page > 1 || page < feed.totalPages) && (
            <nav className="news-pagination" aria-label="Pagination">
              {page > 1 && <Link className="news-button" href={pagePath(path, page - 1)}>
                <ArrowLeft size={16} aria-hidden="true" /> Publications précédentes
              </Link>}
              {page < feed.totalPages && <Link className="news-button" href={pagePath(path, page + 1)}>
                Voir plus de publications <ArrowRight size={16} aria-hidden="true" />
              </Link>}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}

function itemKey(item: ContentItem) {
  return ("content" in item ? "article-" : "media-") + item.id;
}
