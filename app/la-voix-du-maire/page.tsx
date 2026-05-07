"use client";
import ContentList from "@/components/ContentList";

export default function LaVoixDuMairePage() {
  return (
    <ContentList
      rubric="la-voix-du-maire"
      title="LA VOIX DU MAIRE"
      subtitle="Messages et actualités directement du bureau du maire"
      currentCategory="la-voix-du-maire"
      toExclude="la-voix-du-maire"
    />
  );
}
