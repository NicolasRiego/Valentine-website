import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import OpeningHours from "@/components/site/OpeningHours";
import SiteForm, { IdentityFields, MessageField } from "@/components/site/SiteForm";
import { site } from "@/data/site";

const consent =
  "En soumettant ce formulaire j'accepte que les informations saisies soient exploitées dans le cadre de la gestion de la relation commerciale et d’envoi de newsletter d’offre commerciale et d’information qui peut en découler.";

const Icon = ({ name }: { name: string }) => (
  <span className="material-icons bg-primary-light text-white rounded-full p-2" aria-hidden>
    {name}
  </span>
);

// Page reprise de https://www.veterinaire-wyckmans.com/contact.php
const Contact = () => (
  <Layout>
    <Seo
      title="Contact vétérinaire Woluwe-Saint-Lambert - Rendez-vous vétérinaire"
      description="Besoin d'un vétérinaire près de Bruxelles ? Prenez rendez-vous avec votre vétérinaire Wyckmans. Contactez-nous à Wolume-Saint-Lambert."
    />
    <section className="bg-primary text-white py-10">
      <div className="container">
        <nav aria-label="Fil d'Ariane" className="text-sm mb-6">
          Vous êtes ici :{" "}
          <Link to="/" title="Aller à la page d'accueil" className="text-white underline">
            Accueil
          </Link>{" "}
          {">"} Contact
        </nav>
        <h1 className="text-white text-xl">Contacter Valentine Wyckmans, vétérinaire à Ixelles et Woluwe-Saint-Lambert</h1>
        <p className="mt-4">
          Vous souhaitez avoir plus d'informations concernant nos services ou bien prendre un rendez-vous ?{" "}
          <span>Contactez-nous via les coordonnées ou le formulaire suivant :</span>
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:w-2/3 mt-8">
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Icon name="place" />
              <address className="not-italic">
                Avenue de mars, 66
                <br />
                12000 Woluwe-Saint-Lambert, Belgique
              </address>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="phone" />
              <address className="not-italic">
                <a href={site.phoneHref} title={`Téléphoner au ${site.phone}`} className="text-white no-underline">
                  {site.phone}
                </a>
              </address>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="info" />
              <div>Visites sur rdv</div>
            </li>
          </ul>
          <div className="flex items-stretch gap-3">
            <span className="material-icons bg-primary-light text-white rounded-full p-2 self-start" aria-hidden>
              access_time
            </span>
            <OpeningHours />
          </div>
        </div>
      </div>
    </section>

    <section className="container py-12">
      <div className="grid gap-8 lg:grid-cols-[6fr_5fr] lg:gap-[8.33%]">
        <div>
          <p className="font-bold">
            Si vous ne souhaitez pas être démarché commercialement par téléphone, vous pouvez vous inscrire sur la liste d'opposition au démarchage téléphonique.
          </p>
          <SiteForm name="contact" submitLabel="Envoyer votre message">
            <IdentityFields />
            <MessageField />
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" name="consentement" value={consent} className="mt-1" />
              {consent}
            </label>
          </SiteForm>
        </div>
        <div>
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps?q=Avenue%20de%20Mars%2066%2C%201200%20Woluwe-Saint-Lambert%2C%20Belgique&output=embed"
            className="w-full h-[400px] lg:h-[500px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
