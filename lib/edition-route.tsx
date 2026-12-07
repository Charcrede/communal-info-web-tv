import { notFound } from "next/navigation";
import ContentList from "@/components/ContentList";
import JsonLd from "@/components/JsonLd";
import { pageNumber, pagePath, sections } from "@/lib/editorial";
import { getCurated, getFeed } from "@/lib/public-content";
import { breadcrumbSchema, pageMetadata, publisher } from "@/lib/seo";
import { absoluteUrl, siteDescription, siteName } from "@/lib/site";

type Props = { searchParams: { page?: string | string[] } };

export function createEditionRoute(section?: typeof sections[number]) {
  const path = section?.path ?? "/";
  const title = section?.name ?? "Actualités des communes du Bénin";
  const description = section?.description ?? siteDescription;

  function readPage(value?: string | string[]) {
    const page = pageNumber(value);
    if (page === null) notFound();
    return page;
  }

  return {
    generateMetadata({ searchParams }: Props) {
      const page = readPage(searchParams.page);
      const metadata = pageMetadata(page > 1 ? `${title} · Page ${page}` : title, pagePath(path, page), description);
      if (!section && page === 1) {
        metadata.alternates = { ...metadata.alternates, types: { "application/rss+xml": "/rss.xml" } };
      }
      return metadata;
    },

    async Page({ searchParams }: Props) {
      const page = readPage(searchParams.page);
      const [feed, featured] = await Promise.all([
        getFeed(page, section ? { rubric: section.rubric } : {}),
        !section && page === 1 ? getCurated().catch(() => []) : Promise.resolve([]),
      ]);
      if (page > Math.max(1, feed.totalPages)) notFound();

      return (
        <>
          {!section && page === 1 && <JsonLd value={{
            "@context": "https://schema.org",
            "@graph": [publisher, {
              "@type": "WebSite", "@id": absoluteUrl("/#site"), name: siteName, url: absoluteUrl("/"),
              description: siteDescription, inLanguage: "fr-BJ", publisher: { "@id": publisher["@id"] },
            }],
          }} />}
          {section && <JsonLd value={breadcrumbSchema([
            { name: "Accueil", path: "/" }, { name: title, path: pagePath(path, page) },
          ])} />}
          <ContentList page={page} path={path} title={title} subtitle={section?.description}
            home={!section} feed={feed} curated={featured} />
        </>
      );
    },
  };
}
