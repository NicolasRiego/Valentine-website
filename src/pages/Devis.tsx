import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import RelatedLinks from "@/components/site/RelatedLinks";
import SiteForm, { IdentityFields, MessageField } from "@/components/site/SiteForm";

const prestations = [
  "Vaccination",
  "Analyses médicales",
  "Stérilisation et castration",
  "Soins dentaires",
  "Hospitalisation",
  "Euthanasie",
  "Conseils avant adoption",
  "Éducation",
  "Ventes de médicaments et de nourriture",
];

// Page reprise de https://www.veterinaire-wyckmans.com/devis.php
const Devis = () => (
  <ContentPage
    title="Devis consultation vétérinaire Woluwe-Saint-Lambert - Soin animal"
    description="Obtenez un devis précis pour une intervention vétérinaire à Woluwe-Saint-Lambert. Estimez votre budget pour les soins de votre animal. Contactez-nous !"
  >
    <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Devis" }]} />
    <PageTitle title="Devis" />
    <SiteForm name="devis" submitLabel="Envoyer votre demande">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <IdentityFields />
        </div>
        <div>
          <fieldset className="my-4">
            <legend className="mb-1">
              Type de prestation <span className="text-red-600">*</span>
            </legend>
            <ul className="!list-none !pl-0 !my-0">
              {prestations.map((p) => (
                <li key={p}>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="prestations" value={p} />
                    {p}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
          <MessageField />
        </div>
      </div>
    </SiteForm>
    <RelatedLinks
      links={[
        { label: "Vaccination", to: "/vaccination" },
        { label: "Euthanasie", to: "/euthanasie" },
        { label: "Chirurgie vétérinaire", to: "/chirurgie-veterinaire" },
      ]}
    />
  </ContentPage>
);

export default Devis;
