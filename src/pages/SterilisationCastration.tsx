import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/sterilisation-castration.php
const SterilisationCastration = () => (
  <ContentPage
      title="Stérilisation animaux Woluwe-Saint-Lambert - Castrer son chien"
      description="Pensez à la stérilisation de vos animaux à Woluwe-Saint-Lambert. Notre vétérinaire propose la castration de votre chien par exemple. Contact par tel."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Chirurgie vétérinaire", to: "/chirurgie-veterinaire" }, { label: "Stérilisation et castration" }]} />
      <PageTitle title="Stérilisation animaux et castration à Woluwe-Saint-Lambert" sub="Près d'Ixelles" />
      <p className="intro">Vous venez d’adopter un animal, lapereau, chaton ou encore chiot, et souhaitez que celui-ci ne souffre pas de ses cycles si c’est une femelle, qu’il ne marque pas son territoire si c’est un mâle ? Vous avez le cœur brisé en entendant parler des abandons de portées d’animaux, et voulez faire une différence ?</p>
      <p>Pour cela, le meilleur moyen d’agir est de <strong>faire stériliser son animal de compagnie</strong>, ce qui permet non seulement votre confort, mais aussi le vôtre. En effet, en tant que <Link to="/chirurgie-veterinaire#operation-veterinaire"><strong>chirurgienne vétérinaire à Woluwe-Saint-Lambert</strong></Link>, comme mes consœurs et confrères, je tiens à vous encourager à faire cela pour votre animal. Ce sera en effet un bon moyen de le protéger des MST (plus fréquentes que ce que l’on croit chez les animaux), des grossesses que vous aurez du mal à gérer et de bien d’autres choses encore.</p>
      <TwoColumn>
        <div>
          <h2>Un atout pour le bien-être de votre compagnon à Woluwe-Saint-Lambert</h2>
          <p>M’engageant chaque jour non seulement pour la santé de vos amis de plume et de poil, mais aussi pour le <strong>bien-être animal</strong>, je ne pourrais assez le répéter : <strong>faites stériliser vos animaux</strong>. En plus des raisons déjà mentionnées, ce sont bien des souffrances que vous allez épargner à votre compagnon, comme la grossesse, qui peut être difficile voire dangereuse pour beaucoup de nos animaux de compagnie.</p>
          <p>L’un des principaux buts de cet acte est cependant de limiter les naissances de chiots et de chatons non désirés, voire sauvages. Que ceux-ci naissent dans un terrain vague ou dans la maison de quelqu’un qui n’est pas prêt à les garder et ne trouve pas à qui les donner, trouver comment s’en occuper est toujours un dilemme. C’est pour cela que je pratique, et encourage, la <strong>castration des animaux de compagnie</strong>.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/sterilisation-et-castration1-min.jpg" alt="stérilisation animaux" loading="lazy" />
        </div>
      </TwoColumn>
      <p>Pour cela, je me tiens à votre écoute, afin de répondre à toutes vos questions et inquiétudes à ce sujet. Je comprends qu’il ne s’agit pas d’une décision qui soit si facile que ça à prendre, et c’est pour cela que je vous accompagnerai et vous renseignerai. Est-ce qu’on peut faire stériliser un animal déjà adulte, voire âgé ? Est-ce qu’il existe une <strong>pilule contraceptive pour animaux </strong>? Je serai là pour vous informer.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/sterilisation-et-castration2-min.jpg" alt="castrer son chien" loading="lazy" />
        </div>
        <div>
          <h2>Faites stériliser votre animal en toute sécurité à Woluwe-Saint-Lambert</h2>
          <p>Mon objectif, lors de la <strong>stérilisation d’un chien</strong>, d’un chat ou de tout autre animal, sera de privilégier la sécurité et le confort de vie à long terme de votre compagnon. Cette opération sera donc faite d’une manière aussi peu invasive que possible, pour que votre animal puisse vite s’en remettre et reprendre sa vie de tous les jours. Je pourrai même pratiquer cette opération sur les hamsters, rats et autres petits animaux, étant spécialisée dans la prise en charge des rongeurs et autres petites espèces.</p>
          <p>Dans tous les cas, n’hésitez pas à vous adresser à moi pour tous vos besoins, toutes vos questions en <strong>stérilisation animale</strong>. Vous et votre compagnon de plume ou de poil serez les bienvenus dans mon <strong>cabinet vétérinaire en région bruxelloise</strong> où j’exerce, en fonction de vos disponibilités. Je me tiens à votre écoute à l’aide du formulaire de contact présent sur ce site, par téléphone et par e-mail.</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Chirurgie vétérinaire", to: "/chirurgie-veterinaire" }, { label: "Soins dentaires", to: "/soins-dentaires" }]} />
  </ContentPage>
);

export default SterilisationCastration;
