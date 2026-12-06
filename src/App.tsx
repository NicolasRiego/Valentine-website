import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Accueil from "./pages/Accueil";
import VotreVeterinaire from "./pages/VotreVeterinaire";
import Actualites from "./pages/Actualites";
import ArticleChatHyperthyroidie from "./pages/ArticleChatHyperthyroidie";
import ArticleBienvenue from "./pages/ArticleBienvenue";
import Contact from "./pages/Contact";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import SoinsVeterinaires from "./pages/SoinsVeterinaires";
import Vaccination from "./pages/Vaccination";
import AnalysesVeterinaires from "./pages/AnalysesVeterinaires";
import ChirurgieVeterinaire from "./pages/ChirurgieVeterinaire";
import SterilisationCastration from "./pages/SterilisationCastration";
import SoinsDentaires from "./pages/SoinsDentaires";
import Hospitalisation from "./pages/Hospitalisation";
import Euthanasie from "./pages/Euthanasie";
import ConseilsAdoption from "./pages/ConseilsAdoption";
import Education from "./pages/Education";
import ProduitsVeterinaires from "./pages/ProduitsVeterinaires";
import Devis from "./pages/Devis";
import PlanDuSite from "./pages/PlanDuSite";
import MentionsLegales from "./pages/MentionsLegales";
import NotFound from "./pages/NotFound";

const pages = [
  { path: "/", element: <Accueil /> },
  { path: "/cliniques-veterinaires", element: <VotreVeterinaire /> },
  { path: "/actualites", element: <Actualites /> },
  { path: "/actualites/mon-chat-de-12-ans-maigrit", element: <ArticleChatHyperthyroidie /> },
  { path: "/actualites/bienvenue-sur-le-nouveau-site", element: <ArticleBienvenue /> },
  { path: "/contact", element: <Contact /> },
  { path: "/politique-de-confidentialite", element: <PolitiqueConfidentialite /> },
  { path: "/soins-veterinaires", element: <SoinsVeterinaires /> },
  { path: "/vaccination", element: <Vaccination /> },
  { path: "/analyses-veterinaires", element: <AnalysesVeterinaires /> },
  { path: "/chirurgie-veterinaire", element: <ChirurgieVeterinaire /> },
  { path: "/sterilisation-castration", element: <SterilisationCastration /> },
  { path: "/soins-dentaires", element: <SoinsDentaires /> },
  { path: "/hospitalisation", element: <Hospitalisation /> },
  { path: "/euthanasie", element: <Euthanasie /> },
  { path: "/conseils-adoption", element: <ConseilsAdoption /> },
  { path: "/education", element: <Education /> },
  { path: "/produits-veterinaires", element: <ProduitsVeterinaires /> },
  { path: "/devis", element: <Devis /> },
  { path: "/plan-du-site", element: <PlanDuSite /> },
  { path: "/mentions-legales", element: <MentionsLegales /> },
];

/** Anciennes adresses du site d'origine → nouvelles adresses (pour garder le référencement et les liens existants) */
const legacyRedirects: Record<string, string> = {
  "/index.html": "/",
  "/index.php": "/",
  "/cliniques-veterinaires.php": "/cliniques-veterinaires",
  "/actualites_al.html": "/actualites",
  "/contact.php": "/contact",
  "/politique-de-confidentialite.php": "/politique-de-confidentialite",
  "/soins-veterinaires.php": "/soins-veterinaires",
  "/vaccination.php": "/vaccination",
  "/analyses-veterinaires.php": "/analyses-veterinaires",
  "/chirurgie-veterinaire.php": "/chirurgie-veterinaire",
  "/sterilisation-castration.php": "/sterilisation-castration",
  "/soins-dentaires.php": "/soins-dentaires",
  "/hospitalisation.php": "/hospitalisation",
  "/euthanasie.php": "/euthanasie",
  "/conseils-adoption.php": "/conseils-adoption",
  "/education.php": "/education",
  "/produits-veterinaires.php": "/produits-veterinaires",
  "/devis.php": "/devis",
  "/plan-site.php": "/plan-du-site",
  "/ressources/ajax/mentions_legales_box.php": "/mentions-legales",
  "/mon-chat-de-12-ans-maigrit-alors-qu---il-mange-beaucoup--que-dois-je-faire---_ad25.html": "/actualites/mon-chat-de-12-ans-maigrit",
  "/bienvenue-sur-le-nouveau-site-de-valentine-wyckmans--veterinaire-a-ixelles-et-wolume-saint-lambert_ad2.html":
    "/actualites/bienvenue-sur-le-nouveau-site",
};

export const AppRoutes = () => (
  <Routes>
    {pages.map((p) => (
      <Route key={p.path} path={p.path} element={p.element} />
    ))}
    {Object.entries(legacyRedirects).map(([from, to]) => (
      <Route key={from} path={from} element={<Navigate to={to} replace />} />
    ))}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
