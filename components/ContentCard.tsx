import Link from "next/link";
import MediaCard from "@/components/MediaCard";
import { articlePath, formatPublicationDate } from "@/lib/editorial";
import { Article, Media } from "@/types/article";

export type ContentItem = Article | Media;

export default function ContentCard({ item, compact = false }: { item: ContentItem; compact?: boolean }) {
  const variant = compact ? " story-compact" : "";
  if (!("content" in item)) return <MediaCard media={item} variant={variant} />;

  const path = articlePath(item);
  const image = item.media?.find(media => media.type === "image" && media.url);
  const date = formatPublicationDate((item.publish_at ?? item.created_at));
  const summary = item.head || item.excerpt;

  return (
    <article className={"news-story article-teaser" + variant}>
      {image && (
        <div className="story-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.url} alt="" loading="lazy" />
        </div>
      )}
      <div className="story-copy">
        {item.rubric?.name && <p className="section-label">{item.rubric.name}</p>}
        <h3><Link href={path}>{item.title}</Link></h3>
        {!compact && summary && <p className="story-summary">{summary}</p>}
        <div className="story-meta">
          {!compact && item.creator?.name && <span>{item.creator.name}</span>}
          {date && <time className="story-time" dateTime={(item.publish_at ?? item.created_at)}>{date}</time>}
        </div>
      </div>
    </article>
  );
}
