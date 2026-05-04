// =============================================================================
// PAGE ACCUEIL — Vision, mission et valeurs du studio
// -----------------------------------------------------------------------------
// Route : /accueil
// Page de presentation approfondie : hero, qui sommes-nous, vision, mission,
// valeurs. Sert de page "A propos" etendue.
// Pas de pt-32 sur le hero : le layout racine applique deja pt-32 sur la div
// englobante, ce qui compense le header fixe. Ajouter un deuxieme pt-32 ici
// creait un double espacement (bug corrige).
// =============================================================================

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "../LogoNordikLegion.svg";

export const metadata: Metadata = {
  title: "Accueil",
  description:
    "Decouvrez la vision, la mission et les valeurs de Nordik Legion Studio — collectif creatif independant base au Quebec.",
};

export default function AccueilPage() {
  return (
    <>
      {/* Hero — plein ecran avec logo. Pas de pt-32 : deja applique par le layout */}
      <main
        id="hero"
        className="flex flex-col items-center justify-center min-h-screen text-center px-6"
      >
        <h1 className="text-6xl md:text-8xl font-bold text-nordik-glacier mb-4">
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

        <p className="mt-2 text-lg md:text-xl text-nordik-snow/80 max-w-2xl">
          Studio independant inspire du Nord.
          Nous forgeons des experiences uniques entre mythologie, technologie et creativite.
        </p>
      </main>

      {/* Section presentation */}
      <section
        id="presentation"
        className="py-12 px-6 max-w-4xl mx-auto text-center"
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
      </section>

      {/* Section vision */}
      <section className="py-12 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-nordik-glacier mb-10">
          Notre vision
        </h2>

        <p className="text-lg md:text-xl text-nordik-snow/80 leading-relaxed mb-20">
          Nous nous inspirons des terres nordiques, de la mythologie et de la
          technologie moderne pour creer des experiences numeriques uniques,
          immersives et profondement artistiques.
        </p>

        <h3 className="text-4xl font-bold text-nordik-glacier mb-6">
          Notre mission
        </h3>
        <p className="text-lg text-nordik-snow/80 leading-relaxed mb-20">
          Forger des univers authentiques ou se rencontrent narration,
          esthetique nordique et innovation technologique.
          <br /><br />
          Chaque projet est concu avec rigueur, passion et une identite visuelle
          forte, afin d&apos;offrir des experiences memorables et intemporelles.
        </p>

        <h3 className="text-4xl font-bold text-nordik-glacier mb-6">
          Nos valeurs
        </h3>

        <div className="space-y-10 text-lg text-nordik-snow/80 leading-relaxed">
          <p>
            <strong className="text-nordik-glacier">Authenticite : </strong>
            Nous creons des mondes qui respectent l&apos;essence du Nord et ses inspirations culturelles.
          </p>
          <p>
            <strong className="text-nordik-glacier">Innovation : </strong>
            Nous explorons constamment de nouvelles technologies pour repousser les limites de l&apos;experience interactive.
          </p>
          <p>
            <strong className="text-nordik-glacier">Discipline : </strong>
            Chaque projet est developpe avec une methodologie claire, une structure solide et une vision long terme.
          </p>
          <p>
            <strong className="text-nordik-glacier">Creativite : </strong>
            L&apos;art, la narration et l&apos;imaginaire nordique sont au coeur de notre identite.
          </p>
        </div>
      </section>

      {/* CTA — redirection vers la page projets */}
      <div className="text-center pb-32">
        <Link
          href="/projets"
          className="inline-block mt-10 bg-nordik-glacier text-nordik-night font-bold px-8 py-4 rounded-lg text-xl hover:bg-white transition"
        >
          Explorer nos projets
        </Link>
      </div>
    </>
  );
}
