# Copie du site veterinaire-wyckmans.com — design

## Intention
Nicolas veut recréer à l'identique le site de Valentine Wyckmans (vétérinaire, Woluwe-Saint-Lambert) pour qu'elle
arrête de payer un abonnement cher. Le site doit pouvoir être repris ensuite dans **Lovable**.

## Objectifs
- Mêmes pages, mêmes textes, mêmes coordonnées, horaires, images et structure de navigation que l'original.
- Rendu visuel fidèle (couleurs, polices Red Hat Display / Roboto, formes arrondies, fond du footer).
- Stack native Lovable : Vite + React + TypeScript + Tailwind CSS (+ shadcn/ui), structure de projet standard.
- Site 100 % statique, hébergeable gratuitement.

## Non-objectifs / anti-objectifs
- **Ne rien inventer** : aucun texte, chiffre ou info ajouté. Ce qui ne peut pas être reproduit est signalé (README).
- Pas de refonte graphique ni de réécriture des textes (même les coquilles d'origine sont conservées et listées).
- Pas de back-end : l'ancien CMS (formulaires PHP, newsletter, recherche d'actualités, cookies tarteaucitron) n'est pas recopié.

## Contraintes
- Contenu récupéré depuis le site en ligne le 06/12/2026 (HTML + images téléchargés via le navigateur).
- Les formulaires Contact et Devis envoyaient vers le serveur du prestataire : on garde les mêmes champs,
  mais l'envoi doit être rebranché (choix laissé à Nicolas/Lovable : service de formulaire ou backend Lovable).

## Approches envisagées
1. **React + pages JSX écrites à la main, contenu dans les composants (retenue)** — chaque page est un composant
   `src/pages/*.tsx` contenant ses textes en JSX. C'est ce que Lovable génère lui-même, donc il l'édite le mieux
   (édition visuelle des textes incluse).
2. Contenu dans un fichier de données (`content.ts`, HTML en chaînes) + un gabarit unique — moins de code, mais
   Lovable édite mal le HTML en chaînes.
3. Copie HTML statique (aspiration) — la plus fidèle au pixel, mais inutilisable dans Lovable. Écartée.

## Design
- Routage `react-router-dom` avec des URL propres (`/vaccination`, …) **et** redirections depuis les anciennes
  URL `.php` / `.html` pour ne pas perdre le référencement.
- Composants partagés : `Header` (menu principal + menu prestations + téléphone + bouton « Prenez rendez-vous »
  MesRDV d'origine), `Footer` (adresse, horaires, partenaires, TVA, liens légaux), `ContactCta` (encart
  Contact / Appel / Devis), `TwoColumn`, `Breadcrumb`, `RelatedLinks` (« Consultez également »), `PageTitle`.
- Titres et descriptions `<title>`/meta reprises de l'original (via `react-helmet-async`).
- Images dans `public/images/` avec les noms d'origine.
- Mentions légales : page `/mentions-legales` (était une popup).
