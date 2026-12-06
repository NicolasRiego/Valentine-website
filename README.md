# Site de Valentine Wyckmans, vétérinaire à Woluwe-Saint-Lambert

Copie fidèle du site **https://www.veterinaire-wyckmans.com/** (contenu récupéré le 6 décembre 2026),
reconstruite en **Vite + React + TypeScript + Tailwind CSS** (la pile utilisée par Lovable), pour pouvoir
être hébergée sans l'abonnement de l'ancien prestataire et modifiée ensuite dans Lovable.

## Lancer le site en local

```sh
npm install
npm run dev      # http://localhost:8080
npm test         # vérifie que toutes les pages et les anciennes adresses fonctionnent
npm run build    # version de production dans dist/
```

## Où modifier quoi

| Je veux changer…                          | Fichier                                   |
| ----------------------------------------- | ----------------------------------------- |
| Téléphone, adresse, horaires, menus, TVA  | `src/data/site.ts`                        |
| Le texte d'une page                       | `src/pages/<NomDeLaPage>.tsx`             |
| Les actualités (liste)                    | `src/data/news.ts` + `src/pages/Article*.tsx` |
| En-tête / pied de page                    | `src/components/site/Header.tsx`, `Footer.tsx` |
| Couleurs et polices                       | `src/index.css`, `tailwind.config.ts`     |
| Images                                    | `public/images/` (mêmes noms qu'avant)    |

## Pages reprises (21)

Accueil, Votre vétérinaire, Actualités (+ 2 articles), Contact, Devis, Soins vétérinaires généraux, Vaccination,
Analyses vétérinaires, Chirurgie vétérinaire, Stérilisation et castration, Soins dentaires, Hospitalisation,
Euthanasie, Conseils avant adoption, Éducation, Ventes de produits vétérinaires, Plan du site, Mentions légales,
Politique de confidentialité, plus une page 404.

Les anciennes adresses (`/vaccination.php`, `/contact.php`, `/actualites_al.html`, …) redirigent vers les nouvelles,
pour ne pas casser les liens existants ni le référencement Google.

## Hébergement

Lovable gère tout seul l'hébergement des sites d'une seule page. Pour un autre hébergeur, `public/_redirects`
(Netlify) et `vercel.json` (Vercel) contiennent les redirections 301 des anciennes adresses et le renvoi de toutes
les adresses vers l'application. Chez Lovable, les anciennes adresses sont redirigées par l'application elle-même.

## Points à vérifier avant la mise en ligne

Rien n'a été inventé : les textes, coquilles comprises, sont ceux du site d'origine. Voici ce qui n'a pas pu être
reproduit tel quel ou qui mérite une décision :

1. **Formulaires Contact et Devis** : mêmes champs qu'avant, mais l'ancien site envoyait les messages au serveur du
   prestataire. Il faut brancher un service d'envoi (variable `VITE_FORM_ENDPOINT` ou `formEndpoint` dans
   `src/data/site.ts`, par exemple Formspree, ou le back-end de Lovable). En attendant, le formulaire affiche
   « Le message n'a pas pu être envoyé. Merci de nous appeler au +32 25 80 13 30. »
2. **Mentions légales** : elles nomment l'hébergeur **AXECIBLES** et disent que le site est « la propriété de
   AXECIBLES ». C'est le texte d'origine, à mettre à jour avec le nouvel hébergeur. Le champ « Email : » est vide
   sur l'original, et le téléphone indiqué (+32 476.08.25.02) diffère du numéro du cabinet.
3. **Politique de confidentialité** : deux phrases renvoient à une adresse e-mail qui est vide sur l'original
   (« en nous contactant à l'adresse suivante », « n'hésitez pas à nous contacter à ou par courrier »).
4. **Coquilles d'origine conservées** : code postal « 12000 » sur la page Contact (1200 ailleurs),
   « Consulation de base », « Wolume-Saint-Lambert », « passionnée de de petits animaux ».
5. **Prise de rendez-vous en ligne** : le bouton « Prenez rendez-vous » ouvre le même module **MesRDV** que
   l'ancien site (même identifiant). Vérifier que cet abonnement MesRDV n'est pas inclus dans le contrat à résilier.
6. **Photos** : plusieurs photos semblent venir d'une banque d'images (ex. « adobestock_… ») fournie par l'ancien
   prestataire. Vérifier que Valentine a le droit de les réutiliser, sinon les remplacer.
7. **Nom de domaine** `veterinaire-wyckmans.com` : vérifier qui en est propriétaire (souvent le prestataire) avant
   de résilier, pour pouvoir le pointer vers le nouveau site.
8. **Fonctions de l'ancien CMS non reprises** (elles dépendaient du serveur du prestataire) : gestion des cookies
   (« Gestion des cookies »), inscription à la lettre d'information, recherche dans les actualités et flux RSS,
   boutons de partage Twitter/Facebook. Le nouveau site ne dépose pas de cookies de suivi.
9. **Carte Google Maps** de la page Contact : remplacée par une carte Google Maps intégrée à la même adresse.

Textes ajoutés (nécessaires au fonctionnement, absents de l'original) : messages de succès / d'erreur des
formulaires et page 404.

## Méthode

Conçu avec les compétences *superpowers* (brainstorming → design → plan → exécution avec tests) :
voir `docs/superpowers/specs/` et `docs/superpowers/plans/`.
