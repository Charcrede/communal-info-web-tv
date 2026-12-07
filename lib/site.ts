export const siteName = "Communal Info Web TV";
export const siteDescription = "L’actualité des communes du Bénin, les décisions des élus, les initiatives locales et les reportages de Communal Info Web TV.";

const configuredSite = new URL(process.env.SITE_URL || "https://www.communalinfoweb.bj");
if (!["https:", "http:"].includes(configuredSite.protocol) || configuredSite.username || configuredSite.password) {
  throw new Error("SITE_URL doit être une adresse HTTP ou HTTPS valide.");
}
export const siteUrl = new URL(configuredSite.origin);
export const indexable = process.env.SITE_INDEXABLE !== "false" && process.env.VERCEL_ENV !== "preview";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export const siteImage = { url: "/vie-communale.webp", width: 1080, height: 720, alt: "Illustration de la vie communale" };
