import { Fragment } from "react";
import { Link } from "react-router-dom";

export type Crumb = { label: string; to?: string };

/** Fil d'Ariane « Vous êtes ici : » */
const Breadcrumb = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Fil d'Ariane" className="text-sm my-8">
    <strong>Vous êtes ici :</strong>{" "}
    {items.map((c, i) => (
      <Fragment key={i}>
        {i > 0 && " > "}
        {c.to ? (
          <Link to={c.to} className="text-primary underline hover:no-underline">
            {c.label}
          </Link>
        ) : (
          c.label
        )}
      </Fragment>
    ))}
  </nav>
);

export default Breadcrumb;
