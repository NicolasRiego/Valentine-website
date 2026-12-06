import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/produits-veterinaires.php
const ProduitsVeterinaires = () => (
  <ContentPage
      title="Produits vétérinaires Woluwe-Saint-Lambert - Nourriture animal"
      description="Découvrez nos produits vétérinaires à Woluwe-Saint-Lambert. Large gamme de nourriture et médicaments pour animaux. Contactez-nous afin d'en savoir plus"
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Ventes de produits vétérinaires" }]} />
      <PageTitle title="Produits vétérinaires pour animaux à Woluwe-Saint-Lambert" sub="Près d'Ixelles" />
      <p className="intro">Vous êtes à la recherche de croquettes ou d’une pâtée équilibrée pour votre chien qui se fait vieux, ou pour une chatte stérilisée ? Votre animal a besoin de prendre des médicaments pendant quelques semaines, ou c’est pour votre lapin et ses démangeaisons que vous avez besoin d’une crème spéciale ?</p>
      <p>Retrouvez tous les produits dont vous avez besoin dans les rayons de <strong>médicaments et nourriture pour animaux de compagnie</strong> votre <Link to="/cliniques-veterinaires#cabinet-veterinaire"><strong>clinique vétérinaire près de Bruxelles</strong></Link> où je travaille. Tous les aliments spécifiques, les cachets et autres crèmes dont vous pourrez avoir besoin y seront à votre disposition, ou peuvent être commandés en cas de rupture de stock. Vous pourrez ainsi vous occuper de vos amis à poils au quotidien, ou bien les aider à se remettre de leurs maladies et blessures.</p>
      <TwoColumn>
        <div>
          <h2>Des aliments adaptés à la santé de vos amis à Woluwe-Saint-Lambert</h2>
          <p>Des <strong>shampooings pour animaux</strong> aux aliments adaptés à tel ou tel régime ou état de santé chez votre compagnon, il existe de nombreux moyens de prendre soin de vos amis et de leur santé, en dehors de votre attention quotidienne et des efforts que vous faites pour eux. Engagée pour le <strong>bien-être animal</strong>, je vous guiderai dans le choix des croquettes, compléments alimentaires et produits vendus en cabinet.</p>
          <p>Vous pourrez ainsi trouver des <strong>aliments pour rongeurs,</strong> pour chats ou chiens qui répondront aux évolutions dans le corps de vos compagnons ailés ou à quatre pattes. Un chaton, un chat adulte et actif, et une chatte d’intérieur stérilisée et âgée n’auront en effet pas les mêmes besoins en termes de nutriments. De plus, il est important de tenir compte de leurs autres sources d’alimentation.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/ventes-de-medicaments-et-de-nourriture1.jpg" alt="produits vétérinaires" loading="lazy" />
        </div>
      </TwoColumn>
      <p>La plupart des carnivores, en effet, peuvent avoir besoin de <strong>compléments alimentaires vétérinaires</strong> pour compenser le fait qu’ils ne chassent pas, mais mangent des croquettes ou de la pâtée. Pas d’inquiétude : je vous aiderai à vous y retrouver dans les moyens d’optimiser la nutrition de vos amis.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/ventes-de-medicaments-et-de-nourriture2-min.jpg" alt="médicaments animaux" loading="lazy" />
        </div>
        <div>
          <h2>Prenez soin de la santé de votre animal de compagnie au quotidien</h2>
          <p>Dans le <strong>cabinet vétérinaire à Woluwe-Saint-Lambert</strong> où j’exerce, vous ne trouverez d’ailleurs pas que des aliments, mais aussi des <strong>médicaments pour animaux</strong>. Qu’il s’agisse de cachets destinés à guérir la maladie dont souffre votre ami ou de probiotiques et autres composés destinés à soutenir sa santé sans qu’il soit malade pour autant, je vous fournirai ce dont votre animal aurait besoin.</p>
          <p>En tant que <strong>vétérinaire près de Bruxelles</strong> expérimentée, je vous conseillerai aussi sur les moyens d’administrer les médicaments à vos animaux. Entre les crèmes à appliquer sur la peau, mais qui ne doivent pas être léchées, et les cachets que nos amis détestent prendre (parfois même dans une boulette de viande !), l’aide n’est jamais de trop lorsque l’on veut faire prendre son traitement à son animal.</p>
        </div>
      </TwoColumn>
      <p>Suite à un <strong>rendez-vous avec votre vétérinaire</strong> ou par votre initiative, venez donc profiter de la sélection d’aliments et de médicaments pour animaux que j’ai pensée pour vous et tous vos amis !</p>
      <RelatedLinks links={[{ label: "Votre vétérinaire", to: "/cliniques-veterinaires" }, { label: "Hospitalisation", to: "/hospitalisation" }, { label: "Soins dentaires", to: "/soins-dentaires" }]} />
  </ContentPage>
);

export default ProduitsVeterinaires;
