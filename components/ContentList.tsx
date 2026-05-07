"use client";
import { useEffect, useState } from "react";
import { ArrowDown, Clock, Loader2 } from "lucide-react";
import axios from "axios";
import ContentCard, { ContentItem } from "@/components/ContentCard";
import Sidebar from "@/components/Sidebar";
import { Article, Media } from "@/types/article";

interface ContentListProps {
  rubric: string;
  title: string;
  subtitle: string;
  currentCategory?: string;
  toExclude?: string;
  showSidebar?: boolean;
}

const parseItems = <T,>(response: any): T[] => {
  if (!response) return [];
  const data = response?.data;
  return data?.data?.data ?? data?.data ?? data ?? [];
};

const getHasMore = (response: any, pageNum: number) => {
  if (!response) {
    return pageNum < 3;
  }

  const data = response?.data?.data ?? response?.data;
  if (data?.current_page != null && data?.last_page != null) {
    return data.current_page < data.last_page;
  }

  return pageNum < 3;
};

export default function ContentList({ rubric, title, subtitle, currentCategory, toExclude, showSidebar = true }: ContentListProps) {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const apiUrl = process.env.NEXT_PUBLIC_API;

  const fetchContent = async (pageNum: number = 1) => {
    setLoading(true);

    const queryParams = rubric ? `?rubric=${rubric}&page=${pageNum}` : `?page=${pageNum}`;
    const articleRequest = axios.get(`${apiUrl}/articles/${queryParams}`);
    const mediaRequest = axios.get(`${apiUrl}/media/${queryParams}`);

    const [articleResult, mediaResult] = await Promise.allSettled([articleRequest, mediaRequest]);

    const articleResponse = articleResult.status === "fulfilled" ? articleResult.value : null;
    const mediaResponse = mediaResult.status === "fulfilled" ? mediaResult.value : null;

    const articleItems = parseItems<Article>(articleResponse);
    const mediaItems = parseItems<Media>(mediaResponse);

    const mergedItems = [...articleItems, ...mediaItems].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    if (pageNum === 1) {
      setItems(mergedItems);
    } else {
      setItems(prev => [...prev, ...mergedItems]);
    }

    const articleHasMore = getHasMore(articleResponse, pageNum);
    const mediaHasMore = getHasMore(mediaResponse, pageNum);
    setHasMore(articleHasMore || mediaHasMore);
    setLoading(false);
  };

  useEffect(() => {
    fetchContent();
  }, [rubric]);

  const fetchMore = async () => {
    const nextPage = page + 1;
    setPage(nextPage);
    await fetchContent(nextPage);
  };

  const toggleItemExpansion = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block">
            <h1 className="lg:text-5xl text-3xl font-bold text-[#074020] dark:text-[#4ade80] mb-4 tracking-wide">
              {title}
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-[#074020] to-[#940806] mx-auto rounded-full"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg">{subtitle}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            {loading && items.length === 0 ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-[#074020] dark:text-[#4ade80]" />
              </div>
            ) : (
              <div className="space-y-8">
                {items.map((item, index) => (
                  <ContentCard
                    key={`${String(item.id)}-${index}`}
                    item={item}
                    index={index}
                    showFullContent={expandedItems.has(String(item.id))}
                    onToggleContent={() => toggleItemExpansion(String(item.id))}
                  />
                ))}

                {loading && items.length > 0 && (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-[#074020] dark:text-[#4ade80]" />
                  </div>
                )}

                {!hasMore && items.length > 0 ? (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-sm">
                      <Clock className="w-4 h-4" />
                      <span>Vous avez vu tout le contenu</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <button
                      onClick={() => {
                        fetchMore();
                      }}
                      className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-sm"
                    >
                      <ArrowDown className="w-4 h-4" />
                      <span>Voir plus de contenus</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {showSidebar && currentCategory ? (
            <Sidebar currentCategory={currentCategory} toExclude={toExclude ?? ""} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
