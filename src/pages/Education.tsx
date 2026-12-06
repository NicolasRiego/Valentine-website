import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/education.php
const Education = () => (
  <ContentPage
      title="Éducation animaux Woluwe-Saint-Lambert - Éduquer un chien"
      description="Enseignez les bons comportements à vos animaux avec des séances d'éducation à Woluwe-Saint-Lambert. Dr Wyckmans vous accompagne. Tel : +3225801330."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Conseils vétérinaires", to: "/#" }, { label: "Éducation" }]} />
      <PageTitle title="Éducation pour animaux à Woluwe-Saint-Lambert," sub="Près d'Ixelles" />
      <p className="intro">Vous avez récemment accueilli un nouvel être de poil dans votre famille, mais n’avez pas toujours idée de ce qu’il lui faut, de comment le mettre à l’aise ? Suite à l’arrivée d’un enfant ou à un déménagement, votre ami ne se sent plus chez lui, et commence à avoir un comportement inhabituel ?</p>
      <p>Il est normal, dans ces situations, de demander de l’aide ; de l’aide comme celle de votre <Link to="/#soins-animaux"><strong>vétérinaire vers Ixelles</strong></Link>, à <strong>Woluwe-Saint-Lambert</strong>. En effet, je vous recevrai, vous et votre ami à quatre pattes, pour des séances de conseils d’<strong>éducation pour animaux</strong>. En effet, vous apprendrez à <strong>comprendre le langage de votre animal</strong>, celui-ci apprendra à être à l’aise dans son nouveau cadre de vie, et je vous guiderai vers un accord.</p>
      <TwoColumn>
        <div>
          <h2>L’aide d’une professionnelle pour éduquer votre animal domestique près de Bruxelles</h2>
          <p>Chaque animal a ses besoins, ses sensibilités, et pas que de par son espèce ou sa race. En effet, il n’y a que peu à voir entre ce qu’il faut à un lapin, à un poney et à un perroquet. Même entre un Yorkshire, un husky sibérien et un berger écossais, les différences sont assez notables. Mais ce que l’on oublie parfois de prendre en considération, c’est que chaque animal a sa personnalité, son passé, ses émotions.</p>
          <p>Mon but, en tant que vétérinaire qui s’engage au quotidien pour le <strong>bien-être animal</strong>, sera de vous aider à prendre en compte ces trois niveaux de différence entre les animaux durant leur éducation. Je vous recevrai, vous et votre ami, dans mon <strong>cabinet vétérinaire</strong><strong> près de Bruxelles</strong>, et je vous demanderai, bien sûr, des informations sur votre compagnon.</p>
        </div>
        <div>
          <img src="/images/photos/579x408/education1.jpg" alt="éduquer un chien" loading="lazy" />
        </div>
      </TwoColumn>
      <p>Ce n’est en effet pas parce qu’ils ne parlent pas comme nous qu’il n’existe pas un <strong>langage corporel des animaux</strong>, et je vous aiderai à le comprendre et à communiquer avec votre ami. Comme toutes les relations du monde, savoir se comprendre mutuellement est la clé de tout !</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/education2.jpg" alt="éducation animaux" loading="lazy" />
        </div>
        <div>
          <h2>Demander conseils à votre vétérinaire pour l’éducation et le bien-être de votre ami</h2>
          <p>Sur la base de ce que j’aurai appris ainsi, je pourrai identifier la raison des problèmes que vous avez dans son éducation. Peut-être que votre chat se sent chassé de sa zone de confort par un autre animal ou votre enfant, peut-être que votre chien a été maltraité à l’animalerie ou chez l’éleveur, et qu’il reste terrifié de certains actes et mouvements… Il existe mille facteurs qui peuvent compliquer la <strong>relation entre maître et animal</strong>, mais je chercherai avec vous et votre compagnon des solutions appropriées.</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Conseils avant adoption", to: "/conseils-adoption" }]} />
  </ContentPage>
);

export default Education;
