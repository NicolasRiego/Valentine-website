import { site } from "@/data/site";

declare global {
  interface Window {
    openScheduling?: (id: string) => void;
  }
}

/**
 * Bouton « Prenez rendez-vous » : ouvre le module de prise de rendez-vous en ligne MesRDV,
 * avec le même identifiant que sur le site d'origine (script chargé dans index.html).
 * Si le script n'est pas disponible, le bouton renvoie vers la page Contact.
 */
const AppointmentButton = () => (
  <button
    type="button"
    onClick={() => {
      if (window.openScheduling) window.openScheduling(site.mesRdvId);
      else window.location.href = "/contact";
    }}
    className="shrink-0 cursor-pointer rounded-md bg-[#123e49] px-6 py-2.5 text-lg font-semibold text-white hover:brightness-125 transition"
  >
    Prenez rendez-vous
  </button>
);

export default AppointmentButton;
