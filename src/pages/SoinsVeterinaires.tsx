import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/soins-veterinaires.php
const SoinsVeterinaires = () => (
  <ContentPage
      title="Soins vétérinaires Woluwe-Saint-Lambert - Animaux malades"
      description="Prenez soin de vos animaux à Woluwe-Saint-Lambert. Notre vétérinaire généraliste vous accueille. Réservez une consultation rapidement. "
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Soins vétérinaires généraux" }]} />
      <PageTitle title="Soins vétérinaires généraux à Woluwe-Saint-Lambert" sub="Vers Ixelles" />
      <p className="intro">Vous êtes à la recherche d’un <strong>vétérinaire</strong> pour aider votre chien, qui se gratte très souvent, et ce, jusqu’à perdre des poils ? C’est votre hamster ou lapin qui ne mange plus, et cela vous inquiète ? Ou bien, votre ami aux yeux qui brillent dans le noir souffre du <strong>coryza des chats</strong>, et vous ne savez pas quoi faire ?</p>
      <p>Dans ces cas et dans bien d’autres encore, prenez rendez-vous sans plus attendre dans mon <strong>cabinet vétérinaire à Woluwe-Saint-Lambert, près d'</strong><strong>Ixelles </strong>! Je vous y ferai profiter, vous et votre animal de compagnie, de <strong>soins vétérinaires généraux</strong>, allant du traitement des puces et autres tiques à la prise en charge des maladies de toute gravité ainsi qu'à la <Link to="/vaccination#vaccin-rage-chien"><strong>vaccination de vos animaux à Woluwe-Saint-Lambert</strong></Link>. Vous pourrez ainsi voir votre ami se sentir mieux, qu’il souffre d’une allergie, de la présence de parasites ou de la chaleur, et il n’y a rien de plus important !</p>
      <TwoColumn>
        <div>
          <h2>Confiez les petits bobos de vos amis à votre vétérinaire à Woluwe-Saint-Lambert</h2>
          <p>Il existe autant de raisons d’emmener les animaux voir un <strong>vétérinaire généraliste </strong>que pour nous de nous rendre chez un médecin généraliste. Une toux, un rhume qui ne passe pas, des brûlures suite à la marche pattes nues sur l’asphalte en été, des piqûres de guêpes : dans tous les cas, c’est chez moi que vous pourrez amener votre animal de compagnie. Il profitera alors d’un <strong>diagnostic par un vétérinaire</strong>.</p>
          <p>Une fois le problème dont souffre votre ami identifié, nous pourrons ensemble agir à sa source afin de l’aider à se sentir mieux. Je pourrai alors vous prescrire des <strong>médicaments pour animaux</strong>, réaliser des soins moi-même, ou bien vous donner des conseils de <strong>bien-être animal</strong>. Il se peut, en effet, que votre ami souffre du froid, du chaud, du stress, comme en cas d’événements inhabituels, ou même de l’ennui.</p>
        </div>
        <div>
          <img src="/images/photos/579x385/soins-veterinaires-generaux1.jpeg" alt="soins vétérinaires" loading="lazy" />
        </div>
      </TwoColumn>
      <p>Que ce problème puisse être résolu par des médicaments, par un changement dans vos habitudes de vie ou dans celles de votre compagnon, le premier pas sera le même : <strong>prendre rendez-vous chez votre vétérinaire</strong>. Je vous recevrai alors dans mon cabinet à Woluwe-Saint-Lambert, et pourrai m’occuper des chats et chiens, bien sûr, mais aussi de la plupart des petits animaux.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/soins-veterinaires-generaux2.jpeg" alt="animaux malades" loading="lazy" />
        </div>
        <div>
          <h2>Prenez rendez-vous pour les maladies de vos animaux à Woluwe-Saint-Lambert</h2>
          <p>Selon la situation et la gravité de ce dont souffre votre animal de compagnie, je pourrai vous orienter vers des <Link to="/analyses-veterinaires"><strong>analyses vétérinaires vers Ixelles</strong></Link> (prise de sang, d’urine…), voire vers une hospitalisation, mais cela ne sera souvent pas le cas. Beaucoup de maladies, chez le chien ou les chats pourront être soignées à l’aide des médicaments appropriés, et ce, depuis chez vous.</p>
          <p>Quel que soit le trouble de santé dont souffre votre compagnon, n’hésitez donc pas à me l’amener ! Je mettrai toute ma douceur, tout mon savoir-faire à votre disposition pour soigner votre ami, sans lui causer plus de stress que ce dont il souffre peut-être déjà. Dans tous les cas, j’aurai plaisir à voir votre animal de compagnie aller mieux, n’attendez donc pas pour venir avec lui dans mon<strong> cabinet vétérinaire à</strong> <strong>Woluwe-Saint-Lambert </strong>!</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Analyses vétérinaires", to: "/analyses-veterinaires" }, { label: "Vaccination", to: "/vaccination" }]} />
  </ContentPage>
);

export default SoinsVeterinaires;
