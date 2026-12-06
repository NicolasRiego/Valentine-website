import { openingHours } from "@/data/site";

/** Tableau des horaires (repris du site d'origine) */
const OpeningHours = ({ className }: { className?: string }) => (
  <table className={className}>
    <tbody>
      {openingHours.map(({ day, hours }) => (
        <tr key={day} className={day === "Dimanche" ? "font-bold" : undefined}>
          <td className="pr-4 py-0.5">{day}</td>
          <td className="py-0.5">{hours}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default OpeningHours;
