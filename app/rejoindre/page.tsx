// =============================================================================
// PAGE REJOINDRE — Recrutement et candidatures spontanees
// -----------------------------------------------------------------------------
// Route : /rejoindre
// Proposition de valeur pour les futurs membres, coordonnees de recrutement
// et instructions pour postuler.
// Coordonnees actuellement partiellement factices — a mettre a jour avant
// la mise en ligne officielle du studio.
// =============================================================================

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nous rejoindre",
  description:
    "Rejoignez l&apos;equipe de Nordik Legion Studio — developpeurs, artistes, designers, tous les createurs passionnes sont les bienvenus.",
};

export default function RejoindrePage() {
  return (
    <main className="py-40 px-6 max-w-4xl mx-auto text-center">

      <h1 className="text-5xl md:text-6xl font-bold text-nordik-glacier mb-10">
        Nous rejoindre
      </h1>

      <p className="text-lg md:text-xl text-nordik-snow/80 leading-relaxed mb-16">
        Vous souhaitez rejoindre l&apos;aventure Nordik Legion Studio ?
        Que vous soyez developpeur, artiste, designer ou passionne de creation,
        nous serons heureux d&apos;echanger avec vous.
      </p>

      {/* Proposition de valeur — pourquoi rejoindre ce studio */}
      <section className="mb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-nordik-glacier mb-6">
          Pourquoi nous rejoindre ?
        </h2>
        <p className="text-lg text-nordik-snow/80 leading-relaxed">
          Nordik Legion Studio se construit autour de la passion, de la discipline
          et d&apos;une identite forte inspiree du Nord.
          Nous cherchons des personnes curieuses, engagees et pretes a batir des
          univers uniques avec nous.
        </p>
      </section>

      {/* Coordonnees recrutement — a mettre a jour avant mise en ligne officielle */}
      <section className="mb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-nordik-glacier mb-6">
          Coordonnées recrutement
        </h2>

        <div className="space-y-6 text-lg text-nordik-snow/80 leading-relaxed">
          <p>
            <strong className="text-nordik-glacier">Courriel :</strong><br />
            nordiklegion.recrutement@gmail.com
          </p>
          <p>
            <strong className="text-nordik-glacier">Telephone :</strong><br />
            555-666-7777
          </p>
          <p>
            <strong className="text-nordik-glacier">X (anciennement Twitter) :</strong><br />
            @NordikLegionStudio
          </p>
        </div>
      </section>

      {/* Instructions de candidature */}
      <section>
        <p className="text-lg text-nordik-snow/80 leading-relaxed">
          Envoyez-nous une courte presentation, votre profil et, si possible,
          quelques exemples de vos realisations.
          Nous prendrons le temps d&apos;etudier chaque candidature avec attention.
        </p>
      </section>

    </main>
  );
}
