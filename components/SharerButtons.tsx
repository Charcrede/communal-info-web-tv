"use client";

import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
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
    { icon: "whatsapp", name: "WhatsApp", href: "https://api.whatsapp.com/send?text=" + encodeURIComponent(title + "\n\n" + link) },
    { icon: "facebook", name: "Facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + encodedLink },
    { icon: "twitter", name: "X", href: "https://twitter.com/intent/tweet?url=" + encodedLink + "&text=" + encodeURIComponent(title) },
  ] as const;

  return (
    <div className="share-tools" role="group" aria-label="Partager cette publication">
      {networks.map(({ icon, name, href }) => (
        <a key={name} data-network={icon} href={href} target="_blank" rel="noopener noreferrer"
          aria-label={"Partager sur " + name} title={"Partager sur " + name}>
          <SocialIcon name={icon} size={23} fill="currentColor" />
        </a>
      ))}
      <button type="button" aria-label="Copier le lien" title="Copier le lien" onClick={async () => {
        try {
          await navigator.clipboard.writeText(link);
          setFeedback("Lien copié");
        } catch {
          setFeedback("Impossible de copier le lien");
        }
      }}><Copy size={21} aria-hidden="true" /></button>
      <span role="status">{feedback}</span>
    </div>
  );
}
