"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";
import AuthorByline from "@/components/AuthorByline";
import ImageGallery from "@/components/ImageGallery";
import SharerButtons from "@/components/SharerButtons";
import { formatPublicationDate } from "@/lib/editorial";
import { extractYouTubeId } from "@/lib/utils";
import type { Media } from "@/types/article";

const labels = { image: "En images", video: "Web TV", audio: "Audio" };

export default function MediaCard({ media, variant, compact, rubric }: { media: Media; variant: string; compact?: boolean; rubric?: string }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const videoId = extractYouTubeId(media.youtubeUrl || media.url || "");
  const isVideo = Boolean(videoId || (media.type === "video" && media.url));
  const category = isVideo ? labels.video : labels[media.type];
  const rawTitle = media.title?.trim();
  const title = rawTitle?.toLowerCase() === "titre du média" ? undefined : rawTitle;
  const date = formatPublicationDate(media.created_at);
  const shareUrl = videoId ? "https://www.youtube.com/watch?v=" + videoId : media.youtubeUrl || media.url;

  return (
    <article className={"news-story media-story" + variant}>
      {isVideo ? (
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <button className="story-image media-preview" type="button" aria-label={title ? "Lire · " + title : "Lire la vidéo"}>
              {videoId && !previewFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={"https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg"} alt="" loading="lazy"
                  onError={() => setPreviewFailed(true)} />
              ) : !videoId && !previewFailed ? (
                <video src={media.url.split("#")[0] + "#t=0.1"} preload="metadata" muted playsInline
                  aria-hidden="true" onError={() => setPreviewFailed(true)} />
              ) : null}
              <span className="media-play" aria-hidden="true"><Play size={20} fill="currentColor" /></span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="media-dialog-overlay" />
            <Dialog.Content className="media-dialog" aria-describedby={undefined}>
              <header>
                <Dialog.Title>{title || "Web TV"}</Dialog.Title>
                <Dialog.Close type="button" aria-label="Fermer la vidéo"><X size={23} aria-hidden="true" /></Dialog.Close>
              </header>
              {videoId ? (
                <iframe src={"https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1"}
                  title={title || "Vidéo YouTube"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              ) : (
                <video src={media.url} controls autoPlay playsInline aria-label={title || "Vidéo"} />
              )}
              {videoId && <a href={shareUrl} target="_blank" rel="noopener noreferrer">Voir sur YouTube</a>}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      ) : media.type === "image" && media.url ? (
        <button className="story-image media-preview" type="button" onClick={() => setGalleryOpen(true)}
          aria-label={title ? "Agrandir · " + title : "Agrandir l’image"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.url} alt="" loading="lazy" />
        </button>
      ) : null}
      <div className="story-copy">
        <div className="media-meta">
          <p className="section-label">{rubric || media.rubric?.name || category}</p>
          {date && <time className="story-time" dateTime={media.created_at}>{date}</time>}
        </div>
        {title && (rubric ? <h2>{title}</h2> : <h3>{title}</h3>)}
        {media.description?.trim() && <p className="story-summary">{media.description}</p>}
        {media.type === "audio" && <audio className="story-audio" src={media.url} preload="none" controls aria-label={title || category} />}
        <AuthorByline name={media.creator?.name} />
        {!compact && <SharerButtons path={shareUrl} title={title || category} />}
      </div>
      {galleryOpen && <ImageGallery images={[media]} isOpen onClose={() => setGalleryOpen(false)} initialIndex={0} />}
    </article>
  );
}
