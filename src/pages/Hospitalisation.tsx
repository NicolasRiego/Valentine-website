import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/hospitalisation.php
const Hospitalisation = () => (
  <ContentPage
      title="Hospitalisation vétérinaire Woluwe-Saint-Lambert - Hôpital animal"
      description="Notre hôpital vétérinaire à Woluwe-Saint-Lambert propose des services d'hospitalisation pour animaux. Prise en charge jour et nuit pour opérer votre animal."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Hospitalisation" }]} />
      <PageTitle title="Hospitalisation vétérinaire à Woluwe-St-Lambert" sub="Près d'Ixelles" />
      <p className="intro">Votre animal de compagnie a été victime d’un accident, d’une infection grave ? Il n’est pas en état de rester chez vous, soit parce que l’anesthésie générale est obligatoire, soit pour des raisons de sécurité (maladie contagieuse, risque de blessure) ? Votre compagnon est considéré comme contagieux ?</p>
      <p>Dans ces situations, l’<strong>hospitalisation d’un animal</strong> est nécessaire, et je pourrai l’assurer pour votre ami, ainsi que tous les soins dont il pourrait avoir besoin. Que la raison en soit une opération plus complexe que prévu, une maladie grave ou tout autre besoin de prise en charge, votre ami sera le bienvenu dans les <strong>cliniques vétérinaires</strong> où je travaille, à <strong>Woluwe-Saint-Lambert</strong>, près d'Ixelles. N’hésitez donc pas à me contacter si votre animal de compagnie a besoin de soins intensifs.</p>
      <TwoColumn>
        <div>
          <h2>Des soins intensifs pour votre animal de compagnie sur Bruxelles</h2>
          <p>Pour le traitement de certaines maladies, ou pour aider votre animal de compagnie à se remettre d’une grave blessure, il peut être nécessaire de l’anesthésier et de l’hospitaliser. En tant que votre <Link to="/#veterinaire-chien-chat"><strong>vétérinaire près d'Ixelles</strong></Link>, à<strong> Woluwe-Saint-Lambert</strong>, je serai au rendez-vous si c’est de cela que votre chien ou votre lapin a besoin. Je dispose en effet de tout le matériel nécessaire à leur bonne prise en charge.</p>
          <p>Avec des anesthésiques adaptés à différentes familles d’animaux et une posologie calculée pour tous, je serai à même d’offrir une <strong>anesthésie générale pour animaux</strong> à votre compagnon, pour que celui-ci puisse être opéré ou guérir sans problème. Étant aussi spécialiste des plus petits des animaux de compagnie, je pourrai m’adapter à tous !</p>
        </div>
        <div>
          <img src="/images/photos/579x385/hospitalisation1.jpg" alt="Hospitalisation vétérinaire" loading="lazy" />
        </div>
      </TwoColumn>
      <p>En effet, je dispose du savoir-faire, de la formation, de l’expérience et du matériel nécessaires, avec la précision et la mesure adaptés à la sensibilité des plus petits de nos amis. Pour <strong>faire opérer un animal</strong>, quel qu’il soit, je serai au rendez-vous.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x360/hospitalisation2-min.jpg" alt="hopital animaux" loading="lazy" />
        </div>
        <div>
          <h2>Faites appel à votre vétérinaire pour toute opération importante à Woluwe-Saint-Lambert</h2>
          <p><strong>Hospitaliser votre animal de compagnie</strong> est un recours que je vous proposerai uniquement lorsque cela est nécessaire : après tout, les animaux, contrairement à nous, ne peuvent pas appeler ou voir leurs proches lorsqu’ils sont hospitalisés, et se sentent donc naturellement perdus. Il s’agit d’un stress certain pour nos amis à quatre pattes, et je n’opterai donc pas pour cette option à la légère en cas de maladie.</p>
          <p>Cependant, même si la situation est difficile pour votre compagnon, le <strong>bien-être animal</strong> reste l’une de mes grandes priorités au sein de mon<strong> cabinet vétérinaire</strong>. Je m’assurerai donc que vos amis ne manquent de rien, et vous écouterai présenter leurs habitudes, leurs goûts, pour m’adapter à eux.</p>
        </div>
      </TwoColumn>
      <p>N’hésitez donc pas à partager avec moi tous les détails, toutes vos idées pour faciliter le séjour à l’hôpital de votre animal de compagnie : alimentation, doudous, choses rassurantes et stressantes… Je suis, après tout, moi aussi, passionnée par les animaux, et tiens à les voir se sentir mieux de toutes les manières possibles. Si l’<strong>hospitalisation d’un animal</strong> est nécessaire, n’hésitez donc pas à me la confier.</p>
      <RelatedLinks links={[{ label: "Éducation", to: "/education" }, { label: "Ventes de produits vétérinaires", to: "/produits-veterinaires" }, { label: "Votre vétérinaire", to: "/cliniques-veterinaires" }]} />
  </ContentPage>
);

export default Hospitalisation;
