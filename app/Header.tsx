// =============================================================================
// HEADER — Composant de navigation principal
// -----------------------------------------------------------------------------
// Present sur toutes les pages via le layout racine.
// Gere la navigation desktop (liens + CTA) et mobile (menu hamburger).
// Marque "use client" car il contient un etat React local (open/ferme).
// Utilise <Link> de next/link pour la navigation interne — routage client
// sans rechargement complet de la page ni reinitialisation des animations.
// =============================================================================

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "./LogoNordikLegion.svg";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full py-6 px-10 flex flex-col fixed top-0 left-0 z-50 bg-nordik-night/40 backdrop-blur-md">

      {/* Ligne du haut : logo + hamburger */}
      <div className="flex items-center justify-between">

        {/* Logo — retour a la racine du site */}
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          <Image
            src={Logo}
            alt="Logo Nordik Legion"
            width={60}
            height={60}
            className="block"
          />
          <span className="text-xl font-bold text-nordik-glacier">
            Nordik Legion
          </span>
        </Link>

        {/* Menu desktop */}
        <nav className="hidden md:flex gap-10 text-nordik-snow/80 text-lg">
          <Link href="/accueil" className="hover:text-nordik-glacier transition">Accueil</Link>
          <Link href="/projets" className="hover:text-nordik-glacier transition">Projets</Link>
          <Link href="/studio" className="hover:text-nordik-glacier transition">Studio</Link>
          <Link href="/contact" className="hover:text-nordik-glacier transition">Contacts</Link>
        </nav>

        {/* CTA desktop — appel a l'action principal vers la page recrutement */}
        <Link
          href="/rejoindre"
          className="hidden md:block bg-nordik-glacier text-nordik-night font-bold px-6 py-3 rounded-lg hover:bg-white transition"
        >
          Nous rejoindre
        </Link>

        {/* Hamburger mobile — aria-label pour les lecteurs d'ecran */}
        <button
          className="md:hidden text-nordik-snow text-4xl"
          onClick={() => setOpen(!open)}
          aria-label="Ouvrir le menu de navigation"
          aria-expanded={open}
        >
          &#9776;
        </button>
      </div>

      {/* Menu mobile — visible uniquement sur petits ecrans quand open === true */}
      {open && (
        <nav className="md:hidden mt-6 bg-nordik-night/80 backdrop-blur-md rounded-lg p-6 flex flex-col gap-4 text-lg text-nordik-snow/90">
          <Link href="/accueil" className="hover:text-white transition">Accueil</Link>
          <Link href="/projets" className="hover:text-white transition">Projets</Link>
          <Link href="/studio" className="hover:text-white transition">Studio</Link>
          <Link href="/contact" className="hover:text-white transition">Contacts</Link>
          <Link
            href="/rejoindre"
            className="bg-nordik-glacier text-nordik-night font-bold px-4 py-2 rounded-lg hover:bg-white transition text-center"
          >
            Nous rejoindre
          </Link>
        </nav>
      )}
    </header>
  );
}
