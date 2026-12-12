"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { sections } from "@/lib/editorial";

const navigation = [{ name: "À la une", path: "/" }, ...sections];

export default function NewspaperChrome({ children, description }: { children: React.ReactNode; description: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header id="haut-de-page" className="masthead">
        <div className="edition-width masthead-inner">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" width={70} height={70} />
            <span>Communal Info<span className="brand-tv">Web TV</span></span>
          </Link>
          <div className="masthead-controls">
            <ThemeToggle />
            <button className="edition-menu" type="button" aria-expanded={open}
            aria-controls="rubriques" aria-label={open ? "Fermer les rubriques" : "Ouvrir les rubriques"}
            onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        <nav id="rubriques" className="edition-navigation" data-open={open} aria-label="Rubriques">
          <ul className="edition-width">
            {navigation.map(({ name, path }) => (
              <li key={path}>
                <Link href={path} aria-current={pathname === path ? "page" : undefined}
                  onClick={() => setOpen(false)}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="contenu" tabIndex={-1}>{children}</main>
      <footer className="edition-footer">
        <div className="edition-width">
          <div className="footer-columns">
            <div className="footer-identity">
              <Link href="/" className="footer-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.png" alt="" width={64} height={64} loading="lazy" />
                <span>Communal Info <span className="footer-brand-tv">Web TV</span></span>
              </Link>
              <p>{description}</p>
            </div>
            <nav aria-labelledby="footer-journal">
              <h2 id="footer-journal">Le journal</h2>
              <ul>
                <li><Link href="/">À la une</Link></li>
                <li><Link href="/#dernieres-publications">Dernières publications</Link></li>
              </ul>
            </nav>
            <nav aria-labelledby="footer-rubriques">
              <h2 id="footer-rubriques">Les rubriques</h2>
              <ul>
                {sections.map(({ name, path }) => <li key={path}><Link href={path}>{name}</Link></li>)}
              </ul>
            </nav>
            <nav aria-labelledby="footer-informations">
              <h2 id="footer-informations">Informations</h2>
              <ul>
                <li><a href="/rss.xml">Flux RSS</a></li>
                <li><a href="https://communal-admin.vercel.app/login">Espace rédaction</a></li>
              </ul>
            </nav>
          </div>
          <div className="footer-bottom">
            <small>© Communal Info Web TV</small>
            <a href="#haut-de-page">Retour en haut <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
