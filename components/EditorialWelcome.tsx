import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function EditorialWelcome() {
  return (
    <section className="editorial-welcome">
      <div className="editorial-welcome-copy">
        <h1>L’actualité au cœur des communes.</h1>
        <p>Suivez les décisions locales, les initiatives citoyennes et les reportages de Communal Info Web TV.</p>
        <div className="welcome-actions">
          <a href="#dernieres-publications">Découvrir l’actualité <ArrowDown size={16} /></a>
          <Link href="/publi-reportage">Les publi-reportages</Link>
        </div>
      </div>
      <Image src="/vie-communale.webp" alt="" width={1080} height={720} priority />
    </section>
  );
}
