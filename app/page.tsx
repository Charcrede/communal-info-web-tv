"use client";
import ContentList from "@/components/ContentList";

export default function HomePage() {
  return (
    <ContentList
      rubric=""
      title="ACTUALITÉS COMMUNALES, POLITIQUES, SPORTIVES ET AUTRES"
      subtitle="Restez informés de l'actualité de votre commune"
      showSidebar={false}
    />
  );
}
