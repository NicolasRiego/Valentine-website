import { Link } from "react-router-dom";

/** Bloc « Consultez également : » en bas des pages internes */
const RelatedLinks = ({ links }: { links: { label: string; to: string }[] }) => (
  <section className="my-10">
    <p className="font-medium">Consultez également :</p>
    <ul className="list-disc pl-6 mt-2">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to}>{l.label}</Link>
        </li>
      ))}
    </ul>
  </section>
);

export default RelatedLinks;
