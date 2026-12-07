export const sections = [
  { name: "La Voix du Maire", path: "/la-voix-du-maire", rubric: "la-voix-du-maire", description: "Les messages des maires et les actualités des communes du Bénin." },
  { name: "La Voix du Conseil Communal", path: "/conseil", rubric: "la-voix-du-conseil-communal", description: "Les décisions, délibérations et projets des conseils communaux du Bénin." },
  { name: "La Voix du Conseiller Local", path: "/conseiller", rubric: "la-voix-du-conseiller-local", description: "Les initiatives et propositions des conseillers locaux du Bénin." },
  { name: "Publi-reportage", path: "/publi-reportage", rubric: "publi-reportage", description: "Les dossiers et reportages sponsorisés publiés par Communal Info Web TV." },
] as const;

const dayFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Porto-Novo",
});
const timeFormat = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit", minute: "2-digit", timeZone: "Africa/Porto-Novo",
});

export function formatPublicationDate(value: string, withTime = false) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return dayFormat.format(date) + (withTime ? " à " + timeFormat.format(date) : "");
}

export function articleSlug(title: string) {
  return title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 90).replace(/-+$/, "") || "actualite";
}

export function articlePath(article: { id: string | number; title: string }) {
  return "/article/" + encodeURIComponent(String(article.id)) + "/" + articleSlug(article.title);
}

export function pagePath(path: string, page: number) {
  return page > 1 ? path + "?page=" + page : path;
}

export function pageNumber(value?: string | string[]) {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9][0-9]*$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) && number <= 1_000_000 ? number : null;
}
