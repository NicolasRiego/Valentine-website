import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/analyses-veterinaires.php
const AnalysesVeterinaires = () => (
  <ContentPage
      title="Analyses vétérinaires Ixelles - Prise de sang chien Bruxelles"
      description="Obtenez des analyses médicales vétérinaires à Woluwe-Saint-Lambert. Vérifiez l'état de santé de vos animaux avec une prise de sang. Prenez rdv rapidement !"
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Soins vétérinaires généraux", to: "/soins-veterinaires" }, { label: "Analyses vétérinaires" }]} />
      <PageTitle title="Analyses vétérinaires à Woluwe-Saint-Lambert," sub="Près d'Ixelles" />
      <p className="intro">Vous vous inquiétez de l’état de santé de votre <strong>animal de compagnie</strong>, et celui-ci aura besoin de réaliser un test d’urine pour savoir de quelle maladie il souffre ? Votre ami se fait vieux, et vous avez peur qu’il soit affecté par le <strong>diabète sucré chez le chien</strong> ou le chat, surtout avec la prise de poids qu’il a connu ?</p>
      <p>Rendez-moi visite avec votre compagnon à quatre pattes dans mon <strong>cabinet vétérinaire près de Bruxelles</strong>. Parmi les <Link to="/soins-veterinaires#medecine-veterinaire"><strong>soins vétérinaires à Woluwe-Saint-Lambert</strong></Link> que je propose, je pourrai réaliser toutes les <strong>analyses médicales pour animaux</strong> dont il ou elle aura besoin pour trouver ce qui lui pose un problème et retrouver la santé. Je dispose pour cela du matériel qui sera nécessaire, et pourrai aussi tirer les conclusions des résultats des tests et prescrire un traitement.</p>
      <TwoColumn>
        <div>
          <h2>Confiez-moi votre animal pour ses analyses d’urine, de sang vers Ixelles</h2>
          <p>Que votre petit compagnon soit malade ou que vous vous prépariez à voyager à l’étranger avec lui, il est parfois nécessaire de <strong>faire une prise de sang sur un animal</strong>. Mon cabinet vétérinaire vous est alors ouvert, et votre rongeur, oiseau, chien, chat ou cheval pourra faire cette profiter de cette partie de sa prise en charge. Je m’assurerai de faire cela de manière à ne pas lui causer de stress ou de douleur.</p>
          <p>S’il est parfois nécessaire de passer un petit coup de tondeuse sur la patte de votre ami pour mieux voir sa peau (un problème en moins pour les amateurs des chats sphinx !), la procédure sera aussi rapide et simple que chez nous, afin que les soins ne soient pas trop longs pour votre compagnon. La <strong>clinique vétérinaire </strong>dispose des outils et aiguilles adaptés à la taille de votre animal.</p>
        </div>
        <div>
          <img src="/images/photos/578x386/analysesmedicales1-min.jpg" alt="analyses vétérinaires" loading="lazy" />
        </div>
      </TwoColumn>
      <p>L’une de mes spécialités est en effet les <strong>soins aux petits animaux</strong>, comme les rats, les cochons d’Inde ou encore les hamsters. Si ces adorables petites bêtes peuvent profiter d’une prise de sang chez votre <strong>vétérinaire vers Ixelles</strong>, à <strong>Woluwe-Saint-Lambert</strong>, votre grand chat de gouttière ou votre labrador peut aussi ! Ne vous inquiétez donc pas pour votre ami, qui bénéficiera d’une approche appropriée.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/analysesmedicales2-min.jpeg" alt="prise de sang animal" loading="lazy" />
        </div>
        <div>
          <h2>Préparez un voyage, une opération pour votre animal de compagnie à Woluwe-Saint-Lambert</h2>
          <p>Bien sûr, je ne m’adapterai pas, dans mon approche, qu’aux besoins de votre animal, mais aussi aux vôtres. Par exemple, si vous souhaitez <strong>faire un titrage sérique antirabique</strong> avant de partir en voyage, je réaliserai le test nécessaire, et vous pourrez bientôt tous deux montrer patte blanche à la frontière. Il sera aussi possible de faire le <strong>suivi de santé d’un animal</strong> qui devient vieux, comme chez un humain.</p>
          <p>En faisant appel à votre <strong>vétérinaire près de Bruxelles</strong>, vous pourrez donc faire effectuer tous les tests médicaux dont votre animal de compagnie a besoin. Je m’occuperai personnellement non seulement de toutes les <strong>prises de sang</strong> et autres prélèvements, mais aussi de leurs analyses et de l’interprétation des résultats. Vous profiterez donc, vous et votre ami, d’une prise en charge de A à Z dans la <strong>clinique vétérinaire </strong>où j’exerce ! N’attendez donc pas pour prendre rendez-vous, en ligne ou par téléphone.</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Soins vétérinaires généraux", to: "/soins-veterinaires" }, { label: "Vaccination", to: "/vaccination" }]} />
  </ContentPage>
);

export default AnalysesVeterinaires;
