import { Helmet } from "react-helmet-async";

/** Balises <title> et description reprises de chaque page d'origine */
const Seo = ({ title, description }: { title: string; description?: string }) => (
  <Helmet>
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
  </Helmet>
);

export default Seo;
