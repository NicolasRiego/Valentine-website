import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/chirurgie-veterinaire.php
const ChirurgieVeterinaire = () => (
  <ContentPage
      title="Chirurgie vétérinaires Woluwe-Saint-Lambert - Opération chien"
      description="Confiez l'opération de votre animal à votre chirurgienne vétérinaire Valentine Wyckmans à Woluwe-Saint-Lambert. Prenez rdv ou venez directement en clinique."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Chirurgie vétérinaire" }]} />
      <PageTitle title="Chirurgie vétérinaire à Woluwe-Saint-Lambert," sub="Près d'Ixelles" />
      <p className="intro">Vous avez remarqué une grosseur qui n’était pas là avant sous la peau de votre animal de compagnie ? Votre ami a du mal à manger et mauvaise haleine, et vous soupçonnez une carie ? C’est suite à une chute ou à une bagarre avec un autre animal que votre animal a été blessé, qu’il s’est cassé une patte ?</p>
      <p>Pas de temps à perdre dans ces cas : prenez rendez-vous chez votre <strong>chirurgienne vétérinaire à</strong> <strong>Woluwe-Saint-Lambert</strong>. Je vous accueillerai, vous et votre ami de poil, et vous ferai profiter de soins appropriés, en <strong>urgence vétérinaire</strong> s’il le faut. Pour cela, prenez rendez-vous à l’un de mes deux cabinets, si la situation est grave. Je m’engagerai alors à tout mettre en place pour que votre compagnon profite d’une prise en charge adaptée et se sente mieux.</p>
      <TwoColumn>
        <div>
          <h2>Confiez toute opération pour la santé de votre compagnon à votre vétérinaire près de Bruxelles</h2>
          <p>En tant que <strong>chirurgienne vétérinaire près de Bruxelles</strong>, je serai là pour apporter tous les soins dont votre ami pourrait avoir besoin ; qu’il ait été piqué par un essaim de guêpes ou d’abeille, qu’un autre animal l’ait mordu ou griffé au sang, qu’il ait été percuté par une voiture, je serai là pour l’aider.</p>
          <p>Il est en effet important, dans ces cas, d’intervenir de manière urgente, afin de stabiliser l’état de santé de votre animal de compagnie, puis de commencer les soins à proprement parler. Je prendrai en charge toute l’opération, afin que vous puissiez bientôt retrouver votre ami en parfaite santé. Bien sûr, je dispose pour cela de tout le matériel nécessaire aux <strong>opérations chirurgicales sur les animaux</strong>.</p>
          <p>De plus, en tant que <Link to="/soins-dentaires#extraction-dentaire"><strong>vétérinaire dentiste vers Ixelles</strong></Link>, je m'occupe de la santé bucco-dentaire de vos animaux.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/chirurgieveterinaire1--1--min.jpg" alt="chirurgie vétérinaire" loading="lazy" />
        </div>
      </TwoColumn>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/chirurgieveterinaire2-min.jpg" alt="opération chien" loading="lazy" />
        </div>
        <div>
          <h2>Tous les soins dont vos amis ont besoin à Woluwe-Saint-Lambert</h2>
          <p>Les <strong>soins chirurgicaux pour animaux </strong>que je pratique pour vos amis sont nombreux, mais il en existe deux catégories qui reviennent souvent. La première est la <Link to="/sterilisation-castration#steriliser-chien"><strong>stérilisation d’animaux à Woluwe-Saint-Lambert</strong><strong> </strong></Link>: en effet, afin de ne pas exposer vos amis à certaines maladies, et à des grossesses potentiellement difficiles pour les femelles, tous les vétérinaires recommandent de castrer ou stériliser vos compagnons. De plus, cela permet aussi de lutter contre les abandons de chiots, de chatons et d’autres portées non désirées.</p>
          <p>La seconde est la <strong>chirurgie dentaire pour animaux :</strong> la plupart de nos amis à quatre pattes étant des carnivores, leurs dents sont aussi vitales qu’exposées à des aliments et autres choses dures sur lesquelles elles peuvent s’abîmer.</p>
        </div>
      </TwoColumn>
      <p>De plus, personne n’est à l’abri des caries et autres maladies de la santé bucco-dentaire, nos animaux non plus ! Je me tiens donc à votre disposition, et à celle de vos compagnons, pour toute <strong>dent cassée chez le chat</strong> ou le chien, toute carie, gingivite…</p>
      <p>Dans le cadre de ces deux grandes catégories de <strong>chirurgie vétérinaire</strong> ou pour d’autres soins, je me tiens à votre écoute, et vous ferai profiter de mon savoir-faire et de mon matériel. Si votre ami a besoin d’une opération, quelle qu’elle soit, n’hésitez donc pas à prendre rendez-vous avec moi. Je vous reçois dans mon <strong>cabinet vétérinaire près de Bruxelles</strong>. N’oubliez pas non plus que je pratique la prise en charge des petits animaux.</p>
      <RelatedLinks links={[{ label: "Stérilisation et castration", to: "/sterilisation-castration" }, { label: "Soins dentaires", to: "/soins-dentaires" }]} />
  </ContentPage>
);

export default ChirurgieVeterinaire;
