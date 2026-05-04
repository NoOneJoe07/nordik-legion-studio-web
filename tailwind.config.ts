// =============================================================================
// TAILWIND CONFIG — Configuration de scan pour Tailwind v4
// -----------------------------------------------------------------------------
// En Tailwind v4, les couleurs et le thème sont déclarés dans globals.css
// via le bloc @theme (variables CSS natives). Ce fichier ne sert plus qu'à
// définir les chemins de contenu pour le scan des classes utilitaires.
// NE PAS redéfinir les couleurs ici : elles sont déjà dans @theme de globals.css.
// =============================================================================

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
};
