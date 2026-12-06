import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/conseils-adoption.php
const ConseilsAdoption = () => (
  <ContentPage
      title="Conseil adopter animal - Préparer l'arrivée chiot Bruxelles"
      description="Obtenez des conseils pour l'adoption d'un animal à Woluwe-Saint-Lambert. Préparez l'arrivée de votre chiot ou chaton. Contactez-nous dès maintenant !"
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Conseils vétérinaires", to: "/#" }, { label: "Conseils avant adoption" }]} />
      <PageTitle title="Conseils avant d’adopter un animal à Woluwe-Saint-Lambert," sub="Près d'Ixelles" />
      <p className="intro">Vous n’avez jamais eu d’animal de compagnie, mais voulez découvrir la magie d’accueillir un petit ami de plume ou de poil chez vous ? Vous allez bientôt adopter le premier chat ou chien de votre vie, même si vous avez déjà eu d’autres animaux ? Vous allez emménager avec un partenaire qui a un animal ?</p>
      <p>N’hésitez pas à me contacter : je vous recevrai et partagerai avec vous mes <strong>conseils avant d’adopter un animal</strong> à <strong>Woluwe-Saint-Lambert</strong>. Si vous prévoyez de recueillir chez vous un animal, quel qu’il soit – chat ou chien, bien sûr, je vous aiderai à tout mettre en place pour lui. Mes conseils porteront à la fois sur le langage corporel, les besoins spécifiques et autres des animaux que sur vos obligations légales en tant que son propriétaire.</p>
      <TwoColumn>
        <div>
          <h2>Les « secrets » de la vie avec un animal à Woluwe-Saint-Lambert</h2>
          <p>Lorsque l’on souhaite <strong>adopter un animal</strong>, il faut en effet se poser une question clé : suis-je à même de tout mettre en place pour accueillir cet animal chez moi ? Chaque espèce, chaque race d’animal a en effet des besoins et sensibilités spécifiques, et doit être abordée dans le respect de son langage corporel. Mon travail, en tant que votre <Link to="/#bien-etre-animal"><strong>vétérinaire près d'Ixelles</strong></Link>, sera de vous renseigner à ce sujet.</p>
          <p>Cela ira des besoins en termes de literie, de nourriture et d’espace personnel à des choses auxquelles on ne penserait pas forcément : par exemple, les caresses qui plaisent à un chien seraient perçues comme une agression par un chat. De nombreux <strong>problèmes de comportement des animaux</strong> viennent en effet d’une incompréhension entre l’animal et le maître, et ce même si les deux parties sont de bonne foi.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/conseils-avant-adoption1.jpg" alt="adopter un animal" loading="lazy" />
        </div>
      </TwoColumn>
      <p>Grâce aux <strong>conseils pour adopter un animal</strong> de votre vétérinaire, vous serez donc prêts à accueillir un nouveau membre dans votre famille, et à le comprendre, animaux encore. Je pourrais vous conseiller pour l'adoption d'un animal.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/euthanasie2-min-1.jpg" alt="préparer l'arrivée d'un chiot" loading="lazy" />
        </div>
        <div>
          <h2>Mettez votre nouvel ami à l’aise chez vous dès ses premiers jours chez vous à Ixelles</h2>
          <p>Une fois ces informations obtenues, je vous dirai aussi quelles sont vos obligations du point de vue de la loi si vous avez décidé d’adopter un animal. Certaines vaccinations pourront être obligatoires (ou fortement conseillées), tout comme l’<strong>identification par puce électronique</strong>. Pour certains animaux, il est aussi nécessaire de les faire disposer d’un certain espace, de lieux où se reposer ou courir, afin de permettre leur bien-être. Attention, les priver de cela peut être considéré comme de la maltraitance !</p>
          <p>Que vous ayez décidé d’adopter un oiseau, un chat ou un chien, vous pourrez compter sur mes conseils en tant que <strong>vétérinaire près de Bruxelles</strong> pour l’accueillir. Lorsque l’on se retrouve à adopter notre premier animal de compagnie, ou notre premier chat, chien ou autre, il est normal de ne pas avoir toutes les informations : c’est pour cela que je vous les fournirai.</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Éducation", to: "/education" }]} />
  </ContentPage>
);

export default ConseilsAdoption;
