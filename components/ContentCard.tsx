import Link from "next/link";
import AuthorByline from "@/components/AuthorByline";
import SharerButtons from "@/components/SharerButtons";
import MediaCard from "@/components/MediaCard";
import { articlePath, formatPublicationDate } from "@/lib/editorial";
import { Article, Media } from "@/types/article";

export type ContentItem = Article | Media;

export default function ContentCard({ item, compact = false, lead = false, rubric }: { item: ContentItem; compact?: boolean; lead?: boolean; rubric?: string }) {
  const variant = lead ? " rubric-lead" : compact ? " story-compact" : "";
  if (!("content" in item)) return <MediaCard media={item} variant={variant} rubric={rubric} compact={compact} />;

  const path = articlePath(item);
  const label = rubric || item.rubric?.name;
  const image = item.media?.find(media => media.type === "image" && media.url);
  const date = formatPublicationDate((item.publish_at ?? item.created_at));
  const summary = item.head || item.excerpt;

  return (
    <article className={"news-story article-teaser" + variant}>
      {image && (
        <Link href={path} className="story-image" aria-label={item.title}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.url} alt="" loading={lead ? "eager" : "lazy"} />
        </Link>
      )}
      <div className="story-copy">
        {label && <p className="section-label">{label}</p>}
        {lead ? <h2><Link href={path}>{item.title}</Link></h2> : <h3><Link href={path}>{item.title}</Link></h3>}
        {!compact && summary && <p className="story-summary">{summary}</p>}
        <div className="story-meta">
          {!compact && <AuthorByline name={item.creator?.name} />}
          {date && <time className="story-time" dateTime={(item.publish_at ?? item.created_at)}>{date}</time>}
        </div>
        {lead && <SharerButtons path={path} title={item.title} />}
      </div>
    </article>
  );
}
