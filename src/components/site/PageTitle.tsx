/** Titre H1 des pages internes, avec la ligne « Près d'Ixelles » quand elle existe */
const PageTitle = ({ title, sub }: { title: string; sub?: string }) => (
  <h1 className="text-[1.6rem] md:text-[32px] mb-8">
    {title} {sub && <span className="block mt-4">{sub}</span>}
  </h1>
);

export default PageTitle;
