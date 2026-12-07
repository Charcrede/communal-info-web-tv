import Link from "next/link";

export default function NotFound() {
  return (
    <section className="edition-width news-edition">
      <h1 className="news-divider">Page introuvable</h1>
      <Link href="/" className="story-read">Retour à l’accueil</Link>
    </section>
  );
}
