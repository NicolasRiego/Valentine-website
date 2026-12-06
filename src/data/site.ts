// Informations reprises telles quelles du site d'origine veterinaire-wyckmans.com

export const site = {
  name: "Valentine Wyckmans",
  baseline: "Vétérinaire",
  logoAlt: "Logo Valentine Wyckmans, vétérinaire à Ixelles et Wolume-Saint-Lambert",
  phone: "+32 25 80 13 30",
  phoneHref: "tel:+3225801330",
  address: {
    street: "Avenue de mars, 66",
    city: "1200 Woluwe-Saint-Lambert",
  },
  appointmentNote: "Uniquement sur rdv",
  vat: "BE0774602903",
  /** Identifiant du module de prise de rendez-vous en ligne MesRDV utilisé sur le site d'origine */
  mesRdvId: "pJNUmwqhtdycG8yH4Tux3CU5fR03rfQHEg3zsdgVM40=",
};

export const openingHours: { day: string; hours: string }[] = [
  { day: "Lundi", hours: "09:00-12:00, 13:00-17:30" },
  { day: "Mardi", hours: "/" },
  { day: "Mercredi", hours: "09:00-12:00, 13:00-17:30" },
  { day: "Jeudi", hours: "09:00-12:00, 13:00-17:30" },
  { day: "Vendredi", hours: "09:00-12:00, 13:00-17:30" },
  { day: "Samedi", hours: "sur RDV" },
  { day: "Dimanche", hours: "/" },
];

export type NavItem = { label: string; to: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "Accueil", to: "/" },
  { label: "Votre vétérinaire", to: "/cliniques-veterinaires" },
  { label: "Actualités", to: "/actualites" },
  { label: "Contact", to: "/contact" },
];

export const servicesNav: NavItem[] = [
  {
    label: "Soins vétérinaires généraux",
    to: "/soins-veterinaires",
    children: [
      { label: "Vaccination", to: "/vaccination" },
      { label: "Analyses vétérinaires", to: "/analyses-veterinaires" },
    ],
  },
  {
    label: "Chirurgie vétérinaire",
    to: "/chirurgie-veterinaire",
    children: [
      { label: "Stérilisation et castration", to: "/sterilisation-castration" },
      { label: "Soins dentaires", to: "/soins-dentaires" },
    ],
  },
  { label: "Hospitalisation", to: "/hospitalisation" },
  { label: "Euthanasie", to: "/euthanasie" },
  {
    label: "Conseils vétérinaires",
    to: "",
    children: [
      { label: "Conseils avant adoption", to: "/conseils-adoption" },
      { label: "Éducation", to: "/education" },
    ],
  },
  { label: "Ventes de produits vétérinaires", to: "/produits-veterinaires" },
];

export const footerLinks: { label: string; to: string }[] = [
  { label: "Plan du site", to: "/plan-du-site" },
  { label: "Mentions légales", to: "/mentions-legales" },
  { label: "Politique de confidentialité", to: "/politique-de-confidentialite" },
];

/**
 * Adresse d'envoi des formulaires Contact et Devis.
 * Le site d'origine envoyait les formulaires vers le serveur de l'ancien prestataire, qui ne sera plus disponible.
 * Renseigner ici l'URL d'un service de formulaires (ex. Formspree) ou d'une fonction back-end (ex. Lovable Cloud),
 * ou la variable d'environnement VITE_FORM_ENDPOINT. Tant que c'est vide, le formulaire affiche un message d'erreur.
 */
export const formEndpoint: string = import.meta.env.VITE_FORM_ENDPOINT ?? "";
