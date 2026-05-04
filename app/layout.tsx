// =============================================================================
// LAYOUT RACINE — Enveloppe commune a toutes les pages
// -----------------------------------------------------------------------------
// Definit la structure HTML globale : polices, fond anime (ciel + aurore),
// Header fixe, zone de contenu avec decalage pt-32 pour compenser le header,
// et Footer commun.
// Le title template permet a chaque page d'exporter uniquement son titre court
// — Next.js compose automatiquement : "Studio — Nordik Legion Studio".
// =============================================================================

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import Logo from "./LogoNordikLegion.svg";
import Header from "./Header";

// Polices Google — chargees via next/font pour eviter le layout shift (CLS)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadonnees par defaut — le template s'applique aux pages enfants qui exportent metadata
export const metadata: Metadata = {
  title: {
    template: "%s — Nordik Legion Studio",
    default: "Nordik Legion Studio",
  },
  description:
    "Studio de jeux video independant inspire du Nord, forgeant des experiences uniques entre mythologie, technologie et creativite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-transparent text-nordik-snow">

        {/* Ciel de nuit + etoiles — couche fixe derriere tout le contenu */}
        <div className="night-sky"></div>

        {/* Aurore boreale animee — couche fixe, mix-blend-mode: screen */}
        <div className="aurora-band"></div>

        {/* Header fixe — occupe 8rem (pt-32) en hauteur, compense sur le contenu */}
        <Header />

        {/* Zone de contenu — pt-32 compense le header fixe de 8rem */}
        <div className="pt-32">
          {children}
        </div>

        {/* Footer commun — identite, navigation, contacts departementaux */}
        <footer className="bg-nordik-night/60 backdrop-blur-md text-nordik-snow/80 py-12 mt-20 border-t border-nordik-snow/10">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

            {/* Bloc Identite */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src={Logo} alt="Logo Nordik Legion" width={50} height={50} />
                <span className="text-xl font-bold text-nordik-glacier">Nordik Legion</span>
              </div>
              <p className="text-sm">
                Studio independant base au Quebec.
                Nous forgeons des experiences inspirees du Nord.
              </p>
            </div>

            {/* Bloc Navigation — miroir du Header pour accessibilite et SEO */}
            <div>
              <h3 className="text-lg font-bold text-nordik-glacier mb-3">Navigation</h3>
              <ul className="space-y-2">
                <li><Link href="/accueil" className="hover:text-white transition">Accueil</Link></li>
                <li><Link href="/projets" className="hover:text-white transition">Projets</Link></li>
                <li><Link href="/studio" className="hover:text-white transition">Studio</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                <li><Link href="/rejoindre" className="hover:text-white transition">Nous rejoindre</Link></li>
              </ul>
            </div>

            {/* Bloc Contact — adresses par departement */}
            <div>
              <h3 className="text-lg font-bold text-nordik-glacier mb-3">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>Développement : dev@nordiklegion.com</li>
                <li>Artistique : art@nordiklegion.com</li>
                <li>Recrutement : jobs@nordiklegion.com</li>
                <li>Support : support@nordiklegion.com</li>
              </ul>
            </div>

          </div>

          {/* Copyright */}
          <div className="border-t border-nordik-snow/20 mt-12 pt-6 text-center text-sm">
            &copy; 2026 Nordik Legion Studio — Tous droits réservés.
          </div>
        </footer>

      </body>
    </html>
  );
}
