// =============================================================================
// PAGE RACINE — Landing page du site Nordik Legion Studio
// -----------------------------------------------------------------------------
// Point d'entree principal (route "/").
// Hero plein ecran avec logo et tagline, suivi d'une section de presentation
// courte avec CTA vers /projets.
// pt-0 sur le hero : voulu pour l'effet "plein ecran" immersif, le header
// fixe flotte au-dessus sans pousser le contenu vers le bas.
// =============================================================================

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "./LogoNordikLegion.svg";

export const metadata: Metadata = {
  title: "Nordik Legion Studio",
  description:
    "Studio de jeux video independant inspire du Nord. Experiences uniques entre mythologie, technologie et creativite.",
};

export default function Home() {
  return (
    <>
      {/* Hero — plein ecran, centre, avec logo et tagline */}
      <main
        id="hero"
        className="flex flex-col items-center justify-center min-h-screen text-center px-6 pt-0"
      >
        <h1 className="text-6xl md:text-8xl font-bold text-nordik-glacier mb-6">
          Nordik Legion Studio
        </h1>

        <Image
          src={Logo}
          alt="Logo Nordik Legion"
          width={500}
          height={500}
          priority
          loading="eager"
          className="block mb-2"
        />

        <p className="mt-0 text-lg md:text-xl text-nordik-snow/80 max-w-2xl">
          Studio independant avec des racines nordiques.
          Nous forgeons des experiences uniques entre mythologie, technologie et creativite.
        </p>
      </main>

      {/* Section presentation — accroche courte avant /projets */}
      <section
        id="presentation"
        className="py-6 px-6 max-w-4xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-nordik-glacier mb-6">
          Qui sommes-nous ?
        </h2>

        <p className="text-lg md:text-xl text-nordik-snow/80 leading-relaxed">
          Nordik Legion Studio est un collectif creatif independant base au Quebec,
          specialise dans la conception d&apos;experiences numeriques inspirees par
          l&apos;esthetique nordique, la mythologie et l&apos;innovation technologique.
          <br /><br />
          Notre objectif est de creer des univers immersifs, authentiques et
          visuellement marquants, en fusionnant l&apos;art, la narration et la technologie.
          Chaque projet est developpe avec rigueur, passion et une identite forte.
        </p>

        <Link
          href="/projets"
          className="inline-block mt-10 bg-nordik-glacier text-nordik-night font-bold px-8 py-4 rounded-lg text-xl hover:bg-white transition"
        >
          Explorer nos projets
        </Link>
      </section>
    </>
  );
}
