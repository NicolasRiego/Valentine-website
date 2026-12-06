# Copie du site Wyckmans — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reproduire veterinaire-wyckmans.com en application Vite/React/TS/Tailwind importable dans Lovable.

**Architecture:** SPA `react-router-dom`, une page = un composant `src/pages/*.tsx` avec ses textes en JSX, composants
partagés dans `src/components/site/`, données transverses (coordonnées, horaires, menu) dans `src/data/site.ts`.

**Tech Stack:** Vite 5, React 18, TypeScript, Tailwind CSS 3, react-router-dom 6, react-helmet-async, Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-06-copie-site-wyckmans-design.md`

## Global Constraints
- Aucun texte inventé : chaque phrase visible provient de l'original capturé le 06/12/2026.
- Couleurs : primaire `hsl(204 99% 35%)` (#016cb4), accent `hsl(160 89% 25%)`, texte `hsl(0 0% 15%)`, fond `hsl(0 0% 98%)`.
- Polices : Red Hat Display (titres et texte), Roboto (secondaire), Material Icons.
- Téléphone `+32 25 80 13 30` (`tel:+3225801330`), TVA `BE0774602903`, identifiant MesRDV `pJNUmwqhtdycG8yH4Tux3CU5fR03rfQHEg3zsdgVM40=`.

## Review Focus
- Ancienne URL (`/vaccination.php`, `/actualites_al.html`, article `_ad25.html`) → doit afficher la bonne page (test de redirection).
- Lien vers une ancre (`/chirurgie-veterinaire#masse-cutanee-chien`) → la page s'ouvre (test de route).
- URL inconnue → page 404 avec lien vers l'accueil, pas d'écran blanc.
- Envoi d'un formulaire sans service configuré → message clair, aucune perte silencieuse.
- Mobile < 993 px → menu burger utilisable.

---

### Task 1: Socle Lovable (Vite + React + TS + Tailwind + shadcn config)
**Files:** `package.json`, `vite.config.ts`, `tsconfig*.json`, `tailwind.config.ts`, `postcss.config.js`, `components.json`,
`index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/lib/utils.ts`, `public/images/**`.
- [ ] Créer le socle, copier les images d'origine dans `public/images/` (mêmes noms).
- [ ] `npm run build` passe. Commit.

### Task 2: Mise en page commune
**Files:** `src/data/site.ts`, `src/components/site/{Header,Footer,Layout,Breadcrumb,ContactCta,TwoColumn,RelatedLinks,PageTitle,Seo}.tsx`
**Produces:** `<Layout home?>`, `<Breadcrumb items={{label,to?}[]}>`, `<TwoColumn image={{src,alt}} imageSide="left"|"right">`, `<RelatedLinks links={{label,to}[]}>`, `<PageTitle title sub?>`, `<Seo title description>`.
- [ ] Test : le header contient les 4 liens principaux et les 8 entrées du menu prestations ; le footer contient les 7 jours d'horaires.
- [ ] Implémenter, tests verts, commit.

### Task 3: Pages
**Files:** `src/pages/*.tsx` (Accueil, VotreVeterinaire, Actualites, Article×2, Contact, Devis, PlanDuSite, MentionsLegales,
Politique, 11 pages prestations), `src/App.tsx` (routes + redirections `.php/.html`), `NotFound.tsx`.
- [ ] Test `routes.test.tsx` : chaque route affiche son H1 d'origine ; chaque ancienne URL redirige.
- [ ] Implémenter, tests verts, commit.

### Task 4: Vérification de fidélité
**Files:** `scripts/check-fidelity.mjs` (hors app, lit les captures d'origine passées en argument).
- [ ] Pour chaque page, chaque paragraphe/titre d'origine doit se retrouver dans le rendu ; rapport des écarts.
- [ ] Corriger les écarts, `npm run build && npm test` verts, commit, PR.
