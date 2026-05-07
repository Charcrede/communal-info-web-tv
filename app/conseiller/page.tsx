"use client";
import ContentList from "@/components/ContentList";

export default function ConseillerPage() {
  return (
    <ContentList
      rubric="la-voix-du-conseiller-local"
      title="LA VOIX DU CONSEILLER LOCAL"
      subtitle="Initiatives et propositions des conseillers municipaux"
      currentCategory="conseiller"
      toExclude="la-voix-du-conseiller-local"
    />
  );
}
