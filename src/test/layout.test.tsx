import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "@/components/site/Layout";

const renderLayout = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Layout>
          <p>contenu</p>
        </Layout>
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("Layout", () => {
  it("affiche le menu principal d'origine", () => {
    renderLayout();
    const nav = screen.getByRole("navigation", { name: "Menu principal" });
    for (const label of ["Accueil", "Votre vétérinaire", "Actualités", "Contact"]) {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("affiche le menu des prestations d'origine", () => {
    renderLayout();
    const nav = screen.getByRole("navigation", { name: "Menu des prestations" });
    for (const label of [
      "Soins vétérinaires généraux", "Vaccination", "Analyses vétérinaires", "Chirurgie vétérinaire",
      "Stérilisation et castration", "Soins dentaires", "Hospitalisation", "Euthanasie",
      "Conseils avant adoption", "Éducation", "Ventes de produits vétérinaires",
    ]) {
      expect(within(nav).getAllByText(label).length).toBeGreaterThan(0);
    }
  });

  it("affiche les horaires et coordonnées dans le pied de page", () => {
    renderLayout();
    const footer = screen.getByRole("contentinfo");
    for (const day of ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]) {
      expect(within(footer).getByText(day)).toBeInTheDocument();
    }
    expect(within(footer).getAllByText("09:00-12:00, 13:00-17:30")).toHaveLength(4);
    expect(within(footer).getByText("sur RDV")).toBeInTheDocument();
    expect(within(footer).getByText(/BE0774602903/)).toBeInTheDocument();
    expect(within(footer).getAllByRole("link", { name: /\+32 25 80 13 30/ })[0]).toHaveAttribute("href", "tel:+3225801330");
  });
});

describe("Menu des prestations au clavier", () => {
  it("l'entrée « Conseils vétérinaires » peut recevoir le focus pour ouvrir son sous-menu", () => {
    renderLayout();
    const nav = screen.getByRole("navigation", { name: "Menu des prestations" });
    const trigger = within(nav).getByRole("button", { name: /Conseils vétérinaires/ });
    trigger.focus();
    expect(trigger).toHaveFocus();
  });
});
