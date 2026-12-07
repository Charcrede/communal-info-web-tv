"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="edition-width news-edition">
      <h1 className="news-divider">Page temporairement indisponible</h1>
      <button type="button" className="news-button" onClick={reset}>Réessayer</button>
    </section>
  );
}
