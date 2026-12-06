import { ReactNode } from "react";

/** Bloc deux colonnes (texte / image) des pages internes */
const TwoColumn = ({ children }: { children: ReactNode }) => (
  <section className="two-col grid gap-6 md:grid-cols-2 md:gap-8 items-start my-10">{children}</section>
);

export default TwoColumn;
