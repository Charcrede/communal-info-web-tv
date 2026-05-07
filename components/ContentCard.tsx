"use client";
import ArticleCard from "@/components/ArticleCard";
import MediaCard from "@/components/MediaCard";
import { Article, Media } from "@/types/article";

export type ContentItem = Article | Media;

interface ContentCardProps {
  item: ContentItem;
  index: number;
  showFullContent: boolean;
  onToggleContent: () => void;
}

const isMedia = (item: ContentItem): item is Media => {
  return !('content' in item);
};

export default function ContentCard({ item, index, showFullContent, onToggleContent }: ContentCardProps) {
  if (isMedia(item)) {
    return (
      <MediaCard
        media={item}
        index={index}
        showFullContent={showFullContent}
        onToggleContent={onToggleContent}
      />
    );
  }

  return (
    <ArticleCard
      article={item}
      index={index}
      showFullContent={showFullContent}
      onToggleContent={onToggleContent}
    />
  );
}
