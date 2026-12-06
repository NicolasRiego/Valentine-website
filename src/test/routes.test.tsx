import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AppRoutes } from "@/App";

const renderAt = (path: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </HelmetProvider>,
  );

// [nouvelle URL, ancienne URL, début du titre H1 d'origine]
const pages: [string, string, string][] = [
  ["/", "/index.html", "Vétérinaire à Woluwe-Saint-Lambert"],
  ["/cliniques-veterinaires", "/cliniques-veterinaires.php", "Cliniques vétérinaires à Woluwe-Saint-Lambert"],
  ["/actualites", "/actualites_al.html", "Actualités"],
  ["/contact", "/contact.php", "Contacter Valentine Wyckmans"],
  ["/politique-de-confidentialite", "/politique-de-confidentialite.php", "Politique de confidentialité"],
  ["/soins-veterinaires", "/soins-veterinaires.php", "Soins vétérinaires"],
  ["/vaccination", "/vaccination.php", "Vaccination animaux à Woluwe-Saint-Lambert"],
  ["/analyses-veterinaires", "/analyses-veterinaires.php", "Analyses"],
  ["/chirurgie-veterinaire", "/chirurgie-veterinaire.php", "Chirurgie"],
  ["/sterilisation-castration", "/sterilisation-castration.php", "Stérilisation"],
  ["/soins-dentaires", "/soins-dentaires.php", "Vétérinaire dentiste"],
  ["/hospitalisation", "/hospitalisation.php", "Hospitalisation"],
  ["/euthanasie", "/euthanasie.php", "Euthanasie"],
  ["/conseils-adoption", "/conseils-adoption.php", "Conseils"],
  ["/education", "/education.php", "Éducation"],
  ["/produits-veterinaires", "/produits-veterinaires.php", "Produits vétérinaires"],
  ["/devis", "/devis.php", "Devis"],
  ["/plan-du-site", "/plan-site.php", "Plan du site"],
  ["/mentions-legales", "/ressources/ajax/mentions_legales_box.php", "Mentions légales"],
  ["/actualites/mon-chat-de-12-ans-maigrit", "/mon-chat-de-12-ans-maigrit-alors-qu---il-mange-beaucoup--que-dois-je-faire---_ad25.html", "Mon chat de 12 ans maigrit"],
  ["/actualites/bienvenue-sur-le-nouveau-site", "/bienvenue-sur-le-nouveau-site-de-valentine-wyckmans--veterinaire-a-ixelles-et-wolume-saint-lambert_ad2.html", "Bienvenue sur le nouveau site"],
];

describe("routes", () => {
  it.each(pages)("%s affiche son titre d'origine", (path, _old, h1) => {
    renderAt(path);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(new RegExp("^\\s*" + h1));
  });

  it.each(pages)("l'ancienne adresse de %s redirige vers la nouvelle page", (_path, old, h1) => {
    renderAt(old);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(new RegExp("^\\s*" + h1));
  });

  it("un lien avec ancre ouvre la page", () => {
    renderAt("/chirurgie-veterinaire#masse-cutanee-chien");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/^\s*Chirurgie/);
  });

  it("une adresse inconnue affiche une page 404 avec lien vers l'accueil", () => {
    renderAt("/page-qui-n-existe-pas");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
    expect(screen.getByRole("link", { name: /Retour à l'accueil/ })).toHaveAttribute("href", "/");
  });
});
