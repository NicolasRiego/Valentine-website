import { Link } from "react-router-dom";
import { Info, Phone } from "lucide-react";
import Brand from "./Brand";
import OpeningHours from "./OpeningHours";
import { footerLinks, site } from "@/data/site";

const Footer = () => (
  <footer className="relative mt-8 lg:mt-[200px] text-white bg-[linear-gradient(134deg,#016CB4_0%,#01365A_100%)]">
    {/* Vague décorative au-dessus du pied de page (image d'origine) */}
    <div
      aria-hidden
      className="hidden lg:block absolute left-0 -top-[280px] h-[280px] w-full bg-cover"
      style={{ backgroundImage: "url(/images/footer-before.svg)" }}
    />
    <div className="lg:bg-cover py-16" style={{ backgroundImage: "url(/images/footer-bg.svg)" }}>
      <div className="container grid gap-8 lg:grid-cols-3 items-start">
        <div className="flex flex-col items-center lg:items-start gap-4">
          <Brand variant="white" />
          <address className="not-italic flex items-center gap-1 text-xl lg:pl-16">
            <Phone className="h-5 w-5" aria-hidden />
            <a href={site.phoneHref} title={`Téléphoner au ${site.phone}`} className="text-white no-underline">
              {site.phone}
            </a>
          </address>
          <div className="flex items-center gap-1 text-lg lg:pl-12">
            <Info className="h-5 w-5" aria-hidden />
            <p>{site.appointmentNote}</p>
          </div>
        </div>
        <div className="flex flex-col items-center lg:items-start">
          <p>
            {site.address.street}
            <br />
            {site.address.city}
          </p>
          <br />
          <OpeningHours />
        </div>
        <div className="flex flex-col lg:flex-row items-center lg:items-end lg:justify-end lg:self-end gap-5">
          <img src="/images/partenaire-01.jpg" alt="Logo Royal Canin" loading="lazy" className="h-[100px] lg:h-[50px] w-auto" />
          <img src="/images/partenaire-02.jpg" alt="Logo Hill's" loading="lazy" className="h-[100px] lg:h-[50px] w-auto" />
        </div>
      </div>
    </div>
    <div className="bg-[rgba(38,38,38,0.4)]">
      <div className="container flex flex-col lg:flex-row items-center justify-between gap-3 py-4">
        <div>
          <span>TVA Intracommunautaire :</span> {site.vat}
        </div>
        <nav aria-label="Liens légaux">
          <ul className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white no-underline hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
