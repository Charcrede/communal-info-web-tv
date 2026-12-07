import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/types/article";
import { articlePath, formatPublicationDate, sections } from "@/lib/editorial";

export default function Sidebar({ related = [] }: { related?: Article[] }) {
  return (
    <aside className="edition-sidebar">
      {related.length > 0 && (
        <section className="sidebar-headlines">
          <h2>Dans la même rubrique</h2>
          <ul>
            {related.map(article => (
              <li key={article.id}>
                <time className="story-time" dateTime={article.publish_at ?? article.created_at}>
                  {formatPublicationDate(article.publish_at ?? article.created_at)}
                </time>
                <Link href={articlePath(article)}>{article.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav aria-label="Explorer les rubriques">
        <h2>Rubriques</h2>
        <ul>
          {sections.map(({ name, path }) => (
            <li key={path}><Link href={path}>{name}<ArrowUpRight size={15} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
