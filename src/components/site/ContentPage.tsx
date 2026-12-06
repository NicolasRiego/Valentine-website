import { ReactNode } from "react";
import Layout from "./Layout";
import Seo from "./Seo";

/** Gabarit des pages internes : bandeau, conteneur et styles de texte */
const ContentPage = ({ title, description, children }: { title: string; description?: string; children: ReactNode }) => (
  <Layout>
    <Seo title={title} description={description} />
    <div className="container page-content pb-8">{children}</div>
  </Layout>
);

export default ContentPage;
