"use client";

import { useState } from "react";
import { Images } from "lucide-react";
import { Article } from "@/types/article";
import { articlePath, formatPublicationDate } from "@/lib/editorial";
import { extractYouTubeId } from "@/lib/utils";
import { AdSlot } from "./Advertising";
import ImageGallery from "./ImageGallery";
import AuthorByline from "./AuthorByline";
import SharerButtons from "./SharerButtons";

export default function ArticleCard({ article }: { article: Article }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const gallery = (article.media ?? []).filter(media => media.type === "image" || (media.type === "video" && !media.youtubeUrl));
  const cover = article.media?.[0];
  const videoId = cover?.youtubeUrl ? extractYouTubeId(cover.youtubeUrl) : "";
  const date = formatPublicationDate(article.publish_at ?? article.created_at, true);

  return (
    <article className="article-reader">
      <header>
        {article.rubric?.name && <p className="section-label">{article.rubric.name}</p>}
        <h1>{article.title}</h1>
        {article.head && <p className="article-deck">{article.head}</p>}
        <div className="article-byline">
          <AuthorByline name={article.creator?.name} />
          {date && <time dateTime={(article.publish_at ?? article.created_at)}>{date}</time>}
        </div>
      </header>
      <AdSlot placement="article-top" />
      {cover && (
        <figure className="article-cover">
          {cover.type === "image" && (
            <button type="button" onClick={() => setGalleryOpen(true)} aria-label="Agrandir la photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover.url} alt={cover.title || article.title} />
            </button>
          )}
          {videoId ? (
            <iframe src={"https://www.youtube.com/embed/" + videoId} title={cover.title || article.title} allowFullScreen />
          ) : cover.type === "video" ? (
            <video src={cover.url} controls preload="metadata" />
          ) : null}
          {cover.type === "audio" && <audio src={cover.url} controls preload="none" />}
          {gallery.length > 1 && (
            <button type="button" className="story-read gallery-control" onClick={() => setGalleryOpen(true)}>
              <Images size={17} /> Ouvrir la galerie
            </button>
          )}
        </figure>
      )}
      <SharerButtons path={articlePath(article)} title={article.title} />
      <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} />
      <AdSlot placement="article-end" />
      {galleryOpen && <ImageGallery images={gallery} isOpen onClose={() => setGalleryOpen(false)} initialIndex={0} />}
    </article>
  );
}
