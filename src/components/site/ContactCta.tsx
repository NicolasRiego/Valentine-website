import { Link } from "react-router-dom";
import { site } from "@/data/site";

/** Encart « Contact / Besoin de nous appeler ? / Besoin d'une prestation ? » des pages internes */
const ContactCta = () => (
  <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 my-10 text-center">
    <div className="py-8 md:col-span-2 lg:col-span-1">
      <span className="material-icons text-4xl" aria-hidden>mail_outline</span>
      <div className="text-xl font-medium mt-2 mb-4">Contact</div>
      <Link to="/contact" title="Aller à la page Contact" className="btn">
        <span className="material-icons text-xl" aria-hidden>people</span>Contactez-nous
      </Link>
    </div>
    <div className="py-8">
      <span className="material-icons text-4xl" aria-hidden>phone</span>
      <div className="text-xl font-medium mt-2 mb-4">Besoin de nous appeler ?</div>
      <a href={site.phoneHref} title="Appeler ce numéro" className="!text-accent text-lg font-medium !no-underline">
        {site.phone}
      </a>
    </div>
    <div className="py-8">
      <span className="material-icons text-4xl" aria-hidden>text_snippet</span>
      <div className="text-xl font-medium mt-2 mb-4">Besoin d'une prestation ?</div>
      <Link to="/devis" title="Demander un devis" className="btn">
        Demande de devis
      </Link>
    </div>
  </section>
);

export default ContactCta;
