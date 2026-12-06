import { site } from "@/data/site";

declare global {
  interface Window {
    openScheduling?: (id: string) => void;
  }
}

/**
 * Bouton « Prenez rendez-vous » : module de prise de rendez-vous en ligne MesRDV
 * (même module et même identifiant que sur le site d'origine, script chargé dans index.html).
 */
const AppointmentButton = () => (
  <button
    type="button"
    onClick={() => window.openScheduling?.(site.mesRdvId)}
    className="shrink-0 cursor-pointer border-0 bg-transparent p-0"
    aria-label="Prenez rendez-vous"
  >
    <img src="https://client.mesrdv.com/web/img/scheduling_fr.gif" alt="Prenez rendez-vous" />
  </button>
);

export default AppointmentButton;
