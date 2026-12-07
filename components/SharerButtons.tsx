"use client";

import { useEffect, useState } from "react";
import SocialIcon from "./SocialIcons";

export default function SharerButtons({ path, title }: { path: string; title: string }) {
  const [origin, setOrigin] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => setOrigin(window.location.origin), []);
  if (!origin || !path) return null;

  let link: string;
  try {
    const url = new URL(path, origin);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    link = url.href;
  } catch {
    return null;
  }

  const encodedLink = encodeURIComponent(link);
  const networks = [
    { icon: "facebook", name: "Facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + encodedLink },
    { icon: "twitter", name: "X", href: "https://twitter.com/intent/tweet?url=" + encodedLink + "&text=" + encodeURIComponent(title) },
    { icon: "whatsapp", name: "WhatsApp", href: "https://api.whatsapp.com/send?text=" + encodeURIComponent(title + "\n\n" + link) },
  ] as const;

  return (
    <div className="share-tools" aria-label="Partager cette publication">
      <button type="button" onClick={async () => {
        try {
          await navigator.clipboard.writeText(link);
          setFeedback("Lien copié");
        } catch {
          setFeedback("Impossible de copier le lien");
        }
      }}>Copier le lien <SocialIcon name="share" fill="currentColor" /></button>
      {networks.map(({ icon, name, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={"Partager sur " + name}>
          <SocialIcon name={icon} fill="currentColor" />
        </a>
      ))}
      <span role="status">{feedback}</span>
    </div>
  );
}
