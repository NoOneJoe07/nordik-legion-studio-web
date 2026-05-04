// =============================================================================
// PAGE 404 — Erreur "page non trouvee"
// -----------------------------------------------------------------------------
// Rendue automatiquement par Next.js App Router pour toute route inexistante.
// Ton nordique maintenu : message d'erreur thematise et lien de retour vers "/".
// =============================================================================

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-6xl font-bold text-nordik-glacier mb-4">
        404
      </h1>

      <p className="text-xl text-nordik-snow/80 max-w-xl mb-8">
        Vous avez quitte les sentiers balises.<br />
        Le blizzard a efface cette page.
      </p>

      <Link
        href="/"
        className="bg-nordik-glacier text-nordik-night font-bold px-6 py-3 rounded-lg hover:bg-white transition"
      >
        Retour a l&apos;accueil
      </Link>

      <div className="mt-16 text-nordik-snow/40 text-sm">
        Le Nord est vaste... certaines routes disparaissent.
      </div>
    </div>
  );
}
