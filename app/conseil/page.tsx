"use client";
import ContentList from "@/components/ContentList";

export default function ConseilPage() {
  return (
    <ContentList
      rubric="la-voix-du-conseil-communal"
      title="LA VOIX DU CONSEIL COMMUNAL"
      subtitle="Décisions et délibérations du conseil municipal"
      currentCategory="conseil"
      toExclude="la-voix-du-conseil"
    />
  );
}
