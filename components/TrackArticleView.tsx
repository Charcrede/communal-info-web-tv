"use client";

import { useEffect, useRef } from "react";

export default function TrackArticleView({ id }: { id: string }) {
  const tracked = useRef<string | null>(null);

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API?.replace(/\/+$/, "");
    if (!api) return;

    function track() {
      if (document.visibilityState !== "visible" || tracked.current === id) return;
      tracked.current = id;
      void fetch(api + "/articles/id/" + encodeURIComponent(id) + "/views", { method: "POST", keepalive: true }).catch(() => {});
    }

    track();
    document.addEventListener("visibilitychange", track);
    return () => document.removeEventListener("visibilitychange", track);
  }, [id]);

  return null;
}
