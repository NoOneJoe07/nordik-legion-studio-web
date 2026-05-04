@AGENTS.md

# Contexte Cowork — Site web Nordik Legion Studio

**Projet :** Site web vitrine de Nordik Legion Studio  
**Role :** Vitrine du studio ET demonstration de competence pour attirer des clients web  
**Phase globale :** Support des phases 1-2 (voir VISION_GLOBALE.md a la racine du Studio)  
**URL cible :** nordiklegionstudio.ca (domaine a securiser sur Namecheap)  
**Deploiement cible :** Vercel

---

## Stack

| Element | Version |
|---|---|
| Next.js | 16.2.3 (App Router) |
| React | 19 |
| TypeScript | Oui |
| Tailwind CSS | v4 (syntaxe @theme dans globals.css) |
| ESLint | Config Next.js stricte |

---

## Etat du projet (apres audit session 1-2)

- OK : Toutes les pages ont export const metadata avec title template
- OK : Navigation 100% via Link next/link (plus de a href pour routes internes)
- OK : Images LCP avec priority + loading eager
- OK : ESLint 0 erreur, 1 warning cosmetique (postcss.config.mjs)
- OK : Tailwind couleurs definies dans globals.css via @theme uniquement
- OK : Annotations Groupe Supernova sur tous les fichiers
- TODO : Contenu reel a remplir (projets, membres d equipe)
- TODO : Domaine a securiser sur Namecheap
- TODO : Deploiement Vercel

---

## Regles imperatives

- Link uniquement pour navigation interne -- jamais a href
- Couleurs Tailwind custom (nordik-glacier, nordik-snow, nordik-night) dans globals.css
- Ne pas modifier tailwind.config.ts pour les couleurs -- absentes intentionnellement
- Chaque nouveau fichier recoit un header annotation Groupe Supernova
- Tester ESLint avant commit : npx next lint
- Si Turbopack panic : rm -rf .next && npm run dev

---

## Pages existantes

| Route | Fichier | Contenu |
|---|---|---|
| / | app/page.tsx | Landing page, hero + CTA |
| /accueil | app/accueil/page.tsx | Vision, mission, valeurs |
| /projets | app/projets/page.tsx | Projets du studio (placeholder) |
| /studio | app/studio/page.tsx | Histoire + equipe (placeholders) |
| /contact | app/contact/page.tsx | Coordonnees |
| /rejoindre | app/rejoindre/page.tsx | Recrutement |
| 404 | app/not-found.tsx | Page 404 nordique |
