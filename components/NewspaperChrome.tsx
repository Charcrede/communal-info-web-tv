"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { sections } from "@/lib/editorial";

const navigation = [{ name: "À la une", path: "/" }, ...sections];

export default function NewspaperChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="masthead">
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
          <Link href="/" className="footer-brand">Communal Info Web TV</Link>
          <nav aria-label="Rubriques en pied de page">
            {sections.map(({ name, path }) => <Link href={path} key={path}>{name}</Link>)}
          </nav>
        </div>
      </footer>
    </>
  );
}
