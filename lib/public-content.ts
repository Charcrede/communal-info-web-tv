import type { Article, Media } from "@/types/article";

const api = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API)?.replace(/\/+$/, "");
const mediaOrigin = process.env.NEXT_PUBLIC_BASE_URL ?? process.env.NEXT_PUBLIC_API ?? api;
const missing = Symbol("missing");

async function read<T>(path: string) {
  if (!api) throw new Error("Adresse de l’API publique manquante.");
  const response = await fetch(api + path, { cache: "no-store" });
  if (response.status === 404) return missing;
  if (!response.ok) throw new Error(`API éditoriale indisponible (${response.status}).`);
  const body: { data?: T } = await response.json();
  if (body.data === undefined) throw new Error("Réponse éditoriale incomplète.");
  return body.data;
}

export function publicAsset(value: string) {
  try {
    const url = new URL(value, mediaOrigin);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

function withMedia<T extends { media?: Media[] }>(article: T): T {
  return { ...article, media: (article.media ?? []).map(media => ({ ...media, url: publicAsset(media.url) })) };
}

export interface ArticleFeed {
  data: Article[];
  media: Media[];
  totalPages: number;
}

export async function getFeed(page: number, params: Record<string, string> = {}): Promise<ArticleFeed> {
  const query = new URLSearchParams({ page: String(page), ...params });
  const feed = await read<{ data: Article[]; media?: Media[]; total_pages?: number; last_page?: number }>(
    "/articles?" + query.toString(),
  );
  if (feed === missing) throw new Error("Le flux éditorial est introuvable.");
  return {
    data: feed.data.map(withMedia),
    media: (feed.media ?? []).map(media => ({ ...media, url: publicAsset(media.url) })),
    totalPages: feed.total_pages ?? feed.last_page ?? 1,
  };
}

export async function getCurated() {
  const result = await read<Article[]>("/articles/selection/home");
  return result === missing ? [] : result.map(withMedia);
}

export async function getRelated(slug?: string, excludeId?: Article["id"]) {
  const params: Record<string, string> = { per_page: "5" };
  if (slug) params.rubric = slug;
  const feed = await getFeed(1, params);
  return feed.data.filter(article => article.id !== excludeId).slice(0, 4);
}

export async function getPublicArticle(id: string) {
  const result = await read<Article | null>("/articles/id/" + encodeURIComponent(id));
  return result === missing || !result ? null : withMedia(result);
}

export async function resolveLegacyTitle(title: string) {
  const query = new URLSearchParams({ title });
  const result = await read<Article | null>("/articles/resolve/title?" + query.toString());
  return result === missing || !result ? null : result;
}

export type IndexArticle = Pick<Article, "id" | "title" | "created_at" | "updated_at" | "publish_at">;

export async function getArticleIndex(page: number, news = false) {
  const result = await read<{ data: IndexArticle[]; total_pages: number }>(
    news ? "/articles/index/news" : "/articles/index/sitemap?page=" + page,
  );
  if (result === missing) throw new Error("L’index éditorial est introuvable.");
  return result;
}
