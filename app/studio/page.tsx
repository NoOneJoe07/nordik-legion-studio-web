// =============================================================================
// PAGE STUDIO — Presentation de l'equipe et de l'histoire du studio
// -----------------------------------------------------------------------------
// Route : /studio
// Historique du studio et membres de l'equipe.
// Cartes membres en placeholder — extraire dans lib/data/equipe.ts
// quand l'equipe sera definie.
// =============================================================================

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Le studio",
  description:
    "Decouvrez l&apos;histoire et l&apos;equipe de Nordik Legion Studio — collectif creatif independant base au Quebec.",
};

export default function StudioPage() {
  return (
    <main className="py-40 px-6 max-w-5xl mx-auto text-center">

      <h1 className="text-5xl md:text-6xl font-bold text-nordik-glacier mb-10">
        Le studio
      </h1>

      <p className="text-lg md:text-xl text-nordik-snow/80 leading-relaxed mb-20 max-w-3xl mx-auto">
        Nordik Legion Studio est un collectif creatif independant base au Quebec.
        Nous unissons developpeurs, artistes, designers et createurs autour d&apos;une
        vision commune : batir des univers inspires du Nord, ou se rencontrent
        narration, esthetique et innovation technologique.
      </p>

      {/* Histoire — contexte de fondation et ADN du studio */}
      <section className="mb-32">
        <h2 className="text-4xl font-bold text-nordik-glacier mb-6">
          Notre histoire
        </h2>

        <p className="text-lg text-nordik-snow/80 leading-relaxed max-w-3xl mx-auto">
          Fonde avec la volonte de creer des experiences numeriques uniques,
          Nordik Legion Studio s&apos;inspire des paysages nordiques, de la mythologie
          et de la culture quebecoise.
          <br /><br />
          Le studio a grandi autour d&apos;une idee simple : offrir des univers
          immersifs, authentiques et visuellement marquants, tout en respectant
          une discipline de travail rigoureuse et une identite artistique forte.
        </p>
      </section>

      {/* Equipe — placeholders a remplacer par les vrais membres */}
      <section className="mb-32">
        <h2 className="text-4xl font-bold text-nordik-glacier mb-10">
          Notre équipe
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-nordik-night/40 backdrop-blur-md p-6 rounded-xl border border-nordik-glacier/20 hover:border-nordik-glacier transition">
            <h3 className="text-2xl font-bold text-nordik-glacier mb-2">Membre 1</h3>
            <p className="text-nordik-snow/70 text-sm mb-2">Role</p>
            <p className="text-nordik-snow/60 text-sm leading-relaxed">
              Breve description du membre, son expertise, son role dans le studio.
            </p>
          </div>

          <div className="bg-nordik-night/40 backdrop-blur-md p-6 rounded-xl border border-nordik-glacier/20 hover:border-nordik-glacier transition">
            <h3 className="text-2xl font-bold text-nordik-glacier mb-2">Membre 2</h3>
            <p className="text-nordik-snow/70 text-sm mb-2">Role</p>
            <p className="text-nordik-snow/60 text-sm leading-relaxed">
              Breve description du membre, son expertise, son role dans le studio.
            </p>
          </div>

          <div className="bg-nordik-night/40 backdrop-blur-md p-6 rounded-xl border border-nordik-glacier/20 hover:border-nordik-glacier transition">
            <h3 className="text-2xl font-bold text-nordik-glacier mb-2">Membre 3</h3>
            <p className="text-nordik-snow/70 text-sm mb-2">Role</p>
            <p className="text-nordik-snow/60 text-sm leading-relaxed">
              Breve description du membre, son expertise, son role dans le studio.
            </p>
          </div>
        </div>
      </section>

      {/* CTA — invite les visiteurs interesses a rejoindre l'equipe */}
      <Link
        href="/rejoindre"
        className="inline-block mt-10 bg-nordik-glacier text-nordik-night font-bold px-8 py-4 rounded-lg text-xl hover:bg-white transition"
      >
        Nous rejoindre
      </Link>

    </main>
  );
}
