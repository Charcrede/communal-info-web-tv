"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Placement = "home-top" | "home-feed" | "rubric" | "article-top" | "article-end";

interface Advertisement {
  id: string;
  title: string;
  image_url: string;
  target_url: string;
  placements: Placement[];
  starts_at: string;
  ends_at: string;
}

const AdvertisingContext = createContext<Advertisement[]>([]);
const api = process.env.NEXT_PUBLIC_API;

function webUrl(value: string) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function AdvertisingProvider({ children }: { children: ReactNode }) {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!api) return;
    const controller = new AbortController();
    async function refresh() {
      setNow(Date.now());
      try {
        const response = await fetch(api + "/advertising/active", { cache: "no-store", signal: controller.signal });
        if (!response.ok) return;
        const body = await response.json();
        if (!controller.signal.aborted && Array.isArray(body.data)) setAds(body.data);
      } catch {
        // Public pages continue to load when advertising is unavailable.
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 30000);
    return () => { controller.abort(); window.clearInterval(timer); };
  }, []);

  const visible = ads.filter(ad => Date.parse(ad.starts_at) <= now && now < Date.parse(ad.ends_at));

  const nextExpiry = visible.reduce((next, ad) => Math.min(next, Date.parse(ad.ends_at)), Infinity);

  useEffect(() => {
    if (!Number.isFinite(nextExpiry)) return;
    const timer = window.setTimeout(() => setNow(Date.now()), Math.min(nextExpiry - now, 30000));
    return () => window.clearTimeout(timer);
  }, [nextExpiry, now]);

  return <AdvertisingContext.Provider value={visible}>{children}</AdvertisingContext.Provider>;
}

export function AdSlot({ placement }: { placement: Placement }) {
  const ads = useContext(AdvertisingContext);
  const items = ads.flatMap(ad => {
    if (!ad.placements.includes(placement)) return [];
    const image = webUrl(ad.image_url);
    const target = webUrl(ad.target_url);
    return image && target ? [{ ...ad, image, target }] : [];
  });
  if (!items.length) return null;

  return (
    <aside className="public-ad-slot" aria-label="Publicité">
      <p>Publicité</p>
      <div>
        {items.map(item => (
          <a key={item.id} href={item.target} target="_blank" rel="sponsored noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.title} loading="lazy" />
          </a>
        ))}
      </div>
    </aside>
  );
}
