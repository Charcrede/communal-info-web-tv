"use client";

import { useState } from "react";
import ImageGallery from "@/components/ImageGallery";
import SharerButtons from "@/components/SharerButtons";
import { formatPublicationDate } from "@/lib/editorial";
import { extractYouTubeId } from "@/lib/utils";
import { Media } from "@/types/article";

const labels = { image: "En images", video: "Web TV", audio: "Audio" };

export default function MediaCard({ media, variant }: { media: Media; variant: string }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const videoId = media.youtubeUrl ? extractYouTubeId(media.youtubeUrl) : "";
  const label = media.title || labels[media.type];
  const date = formatPublicationDate(media.created_at);

  return (
    <article className={"news-story media-story" + variant}>
      {videoId ? (
        <iframe className="story-image" src={"https://www.youtube.com/embed/" + videoId} title={label}
          loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; web-share" allowFullScreen />
      ) : media.type === "video" ? (
        <video className="story-image" src={media.url} preload="metadata" controls aria-label={label} />
      ) : media.type === "image" ? (
        <button className="story-image" type="button" onClick={() => setGalleryOpen(true)} aria-label={"Agrandir · " + label}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.url} alt="" loading="lazy" />
        </button>
      ) : null}
      <div className="story-copy">
        <p className="section-label">{labels[media.type]}</p>
        <h3>{label}</h3>
        {media.description && <p className="story-summary">{media.description}</p>}
        {date && <time className="story-time" dateTime={media.created_at}>{date}</time>}
        {media.type === "audio" && <audio className="story-audio" src={media.url} preload="none" controls aria-label={label} />}
        <SharerButtons path={media.youtubeUrl || media.url} title={label} />
      </div>
      {galleryOpen && <ImageGallery images={[media]} isOpen onClose={() => setGalleryOpen(false)} initialIndex={0} />}
    </article>
  );
}
