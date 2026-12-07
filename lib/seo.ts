import type { Metadata } from "next";
import sanitizeHtml from "sanitize-html";
import type { Article } from "@/types/article";
import { articlePath } from "@/lib/editorial";
import { absoluteUrl, indexable, siteDescription, siteImage, siteName } from "@/lib/site";

export const robotsPolicy: Metadata["robots"] = indexable
  ? { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
  : { index: false, follow: false };

export function pageMetadata(title: string, path: string, description = siteDescription): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: robotsPolicy,
    openGraph: { type: "website", locale: "fr_BJ", siteName, title, description, url: path, images: [siteImage] },
    twitter: { card: "summary_large_image", title, description, images: [siteImage.url] },
  };
}

export function safeArticleHtml(value: string) {
  return sanitizeHtml(value, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "figure", "figcaption"],
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      a: ["href", "title"],
      img: ["src", "alt", "width", "height", "loading"],
      "*": ["lang", "dir"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
  });
}

function descriptionFor(article: Article) {
  const value = sanitizeHtml(article.head || article.content, { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;|\u00a0/g, " ")
    .replace(/\s+/g, " ").trim();
  return value.length > 165 ? value.slice(0, 162).replace(/\s+\S*$/, "") + "…" : value || undefined;
}

export function isoDate(value?: string | null) {
  const date = value ? new Date(value) : null;
  return date && Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}

export function publishedDate(article: Pick<Article, "publish_at" | "created_at">) {
  return isoDate(article.publish_at) ?? isoDate(article.created_at);
}

export function articleMetadata(article: Article): Metadata {
  const url = articlePath(article);
  const description = descriptionFor(article);
  const cover = article.media?.find(media => media.type === "image" && media.url);
  return {
    title: article.title,
    description,
    authors: article.creator?.name ? [{ name: article.creator.name }] : undefined,
    alternates: { canonical: url },
    robots: robotsPolicy,
    openGraph: {
      type: "article", locale: "fr_BJ", siteName, url, title: article.title, description,
      section: article.rubric?.name, publishedTime: publishedDate(article), modifiedTime: isoDate(article.updated_at),
      authors: article.creator?.name ? [article.creator.name] : undefined,
      images: cover ? [{ url: cover.url, alt: cover.title || article.title }] : [siteImage],
    },
    twitter: { card: "summary_large_image", title: article.title, description, images: [cover?.url ?? siteImage.url] },
  };
}

export const publisher = {
  "@type": "NewsMediaOrganization",
  "@id": absoluteUrl("/#redaction"),
  name: siteName,
  url: absoluteUrl("/"),
  logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
};

export function articleSchema(article: Article) {
  const url = absoluteUrl(articlePath(article));
  const images = article.media?.filter(media => media.type === "image" && media.url).map(media => media.url);
  const published = publishedDate(article);
  const modified = isoDate(article.updated_at);
  return {
    "@context": "https://schema.org",
    "@type": article.rubric?.slug === "publi-reportage" ? "Article" : "NewsArticle",
    "@id": url + "#article",
    url,
    headline: article.title,
    description: descriptionFor(article),
    image: images?.length ? images : undefined,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: published,
    dateModified: modified && (!published || modified >= published) ? modified : published,
    inLanguage: "fr-BJ",
    articleSection: article.rubric?.name,
    author: article.creator?.name ? [{ "@type": "Person", name: article.creator.name }] : undefined,
    publisher,
  };
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.name, item: absoluteUrl(crumb.path),
    })),
  };
}
