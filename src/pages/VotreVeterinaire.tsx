import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/cliniques-veterinaires.php
const VotreVeterinaire = () => (
  <ContentPage
      title="Clinique vétérinaire Ixelles - Hôpital animaux Woluwe-Saint-Lambert"
      description="Trouvez une clinique vétérinaire à Woluwe-Saint-Lambert. Valentine Wyckmans intervient sur vos animaux de compagnies. Contactez-moi par téléphone."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Votre vétérinaire" }]} />
      <PageTitle title="Cliniques vétérinaires à Woluwe-Saint-Lambert" sub="Près d'Ixelles" />
      <p className="intro">Je me présente : Valentine Wyckmans, <strong>vétérinaire à </strong><strong>Woluwe-Saint-Lambert, près d'Ixelles</strong>. Je vous reçois dans ces deux cliniques, vous et vos animaux de compagnie, pour toutes sortes de soins et d’aides à l’éducation des animaux. Je m’adresse aussi bien aux propriétaires de chats, chiens et lapins. Dans tous les cas, mon but sera le même : que votre <strong>animal</strong> passe toute sa vie heureux avec vous !</p>
      <p>Pour cela, je pratiquerai aussi bien les petits soins du quotidien, comme en cas d’<strong>allergies animales</strong> ou d’invasions de puces, que la <Link to="/chirurgie-veterinaire#operation-animal"><strong>chirurgie vétérinaire près d'Ixelles</strong></Link> dans les situations les plus graves. Tout sera fait pour que votre ami à quatre pattes ou ailé vous retrouve bientôt en parfaite santé ! C’est, entre autres pour cela, pour que <strong>prendre rendez-vous avec un vétérinaire</strong> soit plus simple pour vous, que j’exerce dans deux villes de la <strong>région de Bruxelles</strong>. N’hésitez donc pas à me contacter pour tous vos besoins !</p>
      <TwoColumn>
        <div>
          <h2>Un parcours et une passion de tous les jours pour aider vos animaux de compagnie à Woluwe-Saint-Lambert</h2>
          <p>Comme souvent, lorsque l’on devient <strong>vétérinaire</strong>, il y a une histoire de passion derrière tout cela : j’ai, comme beaucoup de mes consœurs et confrères, rêvé d’exercer ce métier depuis l’enfance. Moi-même <strong>passionnée</strong> de chats, de chiens et de petits animaux – hamsters, rats et autres cochons d’Inde – il était impossible d’imaginer laisser nos amis être malades sans mon aide. C’est pour cela que j’ai poursuivi les études appropriées à Louvain et à Liège, avant de m’installer comme <strong>vétérinaire sur Bruxelles</strong>.</p>
          <p>Aujourd’hui, je fais de la polyvalence et de la disponibilité mes principales forces dans ce métier, afin de venir en aide à tous les animaux et à leurs maîtres. Vous pourrez donc aussi bien vous adresser à moi si vous êtes à la recherche d’un <strong>vétérinaire</strong> qui saura prendre en charge votre chat ou votre lapin. Ce sera mon plaisir de vous aider, tous deux, à aller mieux et à vivre ensemble ! Je vous fournirai aussi mes conseils en <strong>bien-être animal</strong>.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/votre-veterinaire1.jpeg" alt="cliniques vétérinaires" loading="lazy" />
        </div>
      </TwoColumn>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/votre-veterinaire2.jpeg" alt="animaux domestiques" loading="lazy" />
          <ul>
            <li>Vente de médicaments et d’aliments adaptés pour tous les animaux de compagnie</li>
            <li>Euthanasie des animaux de compagnie, un sujet dur à aborder mais parfois nécessaire</li>
          </ul>
        </div>
        <div>
          <h2>Une vétérinaire polyvalente à votre disposition près de Bruxelles</h2>
          <p>Afin de répondre à autant de vos demandes que possible, je me suis formée – et continue à me former – à de nombreux actes et soins, de la prise en charge de certaines maladies à la <strong>chirurgie vétérinaire</strong>. Que ce soit pour un chat ou un chien, je pourrai vous accueillir, vous et votre ami, pour vous faire profiter de ces services :</p>
          <ul>
            <li>Soins vétérinaires généraux : analyses médicales de sang, d’urine et autres, vaccination. Bien sûr, je serai aussi là pour tous les petits bobos : pattes brûlées l’été, tiques, démangeaisons…</li>
            <li>Chirurgie vétérinaire, y compris les <strong>soins dentaires des animaux</strong>, mais aussi tout ce qui touche à la castration et à la stérilisation en général. On sous-estime trop l’importance de cet acte !</li>
            <li>Conseils avant et après l’adoption d’un animal, pour vous aider à bien accueillir votre ami</li>
            <li>Hospitalisation des animaux, pour des soins intensifs devant durer plusieurs jours</li>
          </ul>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Stérilisation et castration", to: "/sterilisation-castration" }, { label: "Conseils avant adoption", to: "/conseils-adoption" }, { label: "Ventes de produits vétérinaires", to: "/produits-veterinaires" }]} />
  </ContentPage>
);

export default VotreVeterinaire;
