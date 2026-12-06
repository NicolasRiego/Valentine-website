import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";

const NotFound = () => (
  <ContentPage title="Page introuvable">
    <div className="py-16 text-center">
      <h1 className="text-5xl mb-4">404</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  </ContentPage>
);

export default NotFound;
