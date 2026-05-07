"use client";
import ContentList from "@/components/ContentList";

export default function PubliReportagePage() {
  return (
    <ContentList
      rubric="publi-reportage"
      title="PUBLI-REPORTAGE"
      subtitle="Contenus sponsorisés et publi-reportages"
      currentCategory="publi-reportage"
      toExclude="publi-reportage"
    />
  );
}
