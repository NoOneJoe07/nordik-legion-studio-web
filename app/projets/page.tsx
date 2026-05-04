// =============================================================================
// PAGE PROJETS — Catalogue des jeux du studio
// -----------------------------------------------------------------------------
// Route : /projets
// Presente les jeux en developpement, les titres publies et les DLC a venir.
// Cartes en placeholder — quand les projets seront definis, extraire les donnees
// dans lib/data/projets.ts pour separer contenu et presentation.
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nos projets",
  description:
    "Decouvrez les jeux en developpement, titres publies et DLC a venir de Nordik Legion Studio.",
};

export default function ProjetsPage() {
  return (
    <main className="py-40 px-6 max-w-6xl mx-auto text-center">

      <h1 className="text-5xl md:text-6xl font-bold text-nordik-glacier mb-10">
        Nos projets
      </h1>

      <p className="text-lg md:text-xl text-nordik-snow/80 leading-relaxed mb-20 max-w-3xl mx-auto">
        Decouvrez nos jeux en developpement, nos titres deja publies et les contenus additionnels a venir.
        Chaque projet est concu avec passion, discipline et une identite visuelle inspiree du Nord.
      </p>

      {/* Jeux en developpement — placeholders a remplacer par les donnees reelles */}
      <section className="mb-32">
        <h2 className="text-4xl font-bold text-nordik-glacier mb-10">
          En developpement
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-nordik-night/40 backdrop-blur-md p-6 rounded-xl border border-nordik-glacier/20 hover:border-nordik-glacier transition">
            <h3 className="text-2xl font-bold text-nordik-glacier mb-3">Projet 1</h3>
            <p className="text-nordik-snow/70 text-sm leading-relaxed">
              Description du jeu en developpement. Univers, gameplay, ambiance, inspirations...
            </p>
          </div>

          <div className="bg-nordik-night/40 backdrop-blur-md p-6 rounded-xl border border-nordik-glacier/20 hover:border-nordik-glacier transition">
            <h3 className="text-2xl font-bold text-nordik-glacier mb-3">Projet 2</h3>
            <p className="text-nordik-snow/70 text-sm leading-relaxed">
              Description du jeu en developpement. Univers, gameplay, ambiance, inspirations...
            </p>
          </div>

          <div className="bg-nordik-night/40 backdrop-blur-md p-6 rounded-xl border border-nordik-glacier/20 hover:border-nordik-glacier transition">
            <h3 className="text-2xl font-bold text-nordik-glacier mb-3">Projet 3</h3>
            <p className="text-nordik-snow/70 text-sm leading-relaxed">
              Description du jeu en developpement. Univers, gameplay, ambiance, inspirations...
            </p>
          </div>
        </div>
      </section>

      {/* Jeux publies — section vide, texte honnete envers les visiteurs */}
      <section className="mb-32">
        <h2 className="text-4xl font-bold text-nordik-glacier mb-10">
          Jeux publiés
        </h2>
        <p className="text-nordik-snow/60 mb-10">
          Aucun jeu publié pour le moment — mais ca s&apos;en vient.
        </p>
      </section>

      {/* DLC & contenus additionnels — annonces a venir */}
      <section className="mb-32">
        <h2 className="text-4xl font-bold text-nordik-glacier mb-10">
          DLC &amp; contenus a venir
        </h2>
        <p className="text-nordik-snow/60 mb-10">
          Les contenus additionnels seront annonces prochainement.
        </p>
      </section>

      {/* CTA — vers la page contact */}
      <Link
        href="/contact"
        className="inline-block mt-10 bg-nordik-glacier text-nordik-night font-bold px-8 py-4 rounded-lg text-xl hover:bg-white transition"
      >
        Nous contacter
      </Link>

    </main>
  );
}
