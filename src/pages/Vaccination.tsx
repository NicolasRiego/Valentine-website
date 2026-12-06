import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/vaccination.php
const Vaccination = () => (
  <ContentPage
      title="Vaccination animaux Woluwe-Saint-Lambert - Vaccin chat"
      description="Protégez vos animaux grâce à la vaccination à Woluwe-Saint-Lambert. Notre vétérinaire propose des vaccins efficaces. Planifiez la vaccination de votre animal !"
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Soins vétérinaires généraux", to: "/soins-veterinaires" }, { label: "Vaccination" }]} />
      <PageTitle title="Vaccination animaux à Woluwe-Saint-Lambert" sub="Près d'Ixelles" />
      <p className="intro">Vous vous apprêtez à partir en voyage à l’étranger, et votre animal de compagnie a besoin d’un <strong>vaccin contre la rage</strong> pour cela ? Vous souhaitez laisser votre chat se promener autour de votre maison, mais vous voulez aussi qu’il reste en bonne santé, quelles que soient les rencontres qu’il fasse dehors ?</p>
      <p>La solution est simple : <strong>faites vacciner vos animaux</strong> contre les maladies qui les menacent. En tant que <strong>vétérinaire près de Bruxelles</strong>, je m’occupe des <Link to="/soins-veterinaires#sante-animal"><strong>soins vétérinaires à Woluwe-Saint-Lambert</strong></Link>, aussi rapidement et simplement que possible, pour que votre ami de poil ou de plume soit protégé contre ces maladies avant de remarquer la seringue ! Je recevrai vos animaux pour toutes leurs vaccinations dans mon <strong>cabinet vétérinaire à Woluwe-Saint-Lambert</strong>, et m’adapterai à vos besoins, à la personnalité de vos animaux…</p>
      <TwoColumn>
        <div>
          <h2>Protégez votre animal de compagnie des maladies</h2>
          <p>Tout comme nous, les animaux s’exposent tous les jours à bien des maladies, et si certaines sont tout à fait bénignes, d’autres pourraient être plus difficiles à vivre pour vos compagnons. C’est pour cela qu’il existe un grand nombre de <strong>vaccins pour animaux</strong>, que je pourrai réaliser pour vous. Je serai alors à même de <strong>vacciner un chien</strong>, un chat ou un cheval, bien sûr, mais aussi beaucoup de petits animaux.</p>
          <p>J’ai en effet beaucoup étudié la santé des rongeurs et des autres <strong>petits animaux de compagnie</strong>, tels que les furets ou encore les gerbilles, et serai donc là pour m’occuper de leur santé à eux aussi. Les seuls animaux que je ne pourrai pas prendre en charge sont les reptiles et les araignées, par les grandes différences entre leurs corps et ceux des mammifères. Les autres sont les bienvenus dans mon cabinet !</p>
        </div>
        <div>
          <img src="/images/photos/579x386/vaccination1.jpeg" alt="vaccination animaux" loading="lazy" />
        </div>
      </TwoColumn>
      <p>Ainsi, vous pourrez protéger votre chat qui aime sortir jeune, avec une <strong>vaccination du chaton</strong> contre le typhus, la rage, la leucose ou encore l’herpèsvirus félin. Les chiens, eux, pourront profiter d’un <strong>vaccin contre la maladie de Carré</strong> et l’hépatite canine, entre bien d’autres maladies. Même les oiseaux pourront être vaccinés contre la grippe aviaire ou bien contre le polyomavirus chez moi.</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x360/vaccination2.jpeg" alt="vaccin chat" loading="lazy" />
        </div>
        <div>
          <h2>Une préparation au voyage ou à la vie dans le jardin à Woluwe-Saint-Lambert</h2>
          <p>Si les <strong>vaccins pour animaux de compagnie</strong> sont nécessaires au moment de partir à l’étranger avec eux, il n’est pas nécessaire d’attendre de passer une frontière pour faire profiter son ami de la <strong>protection d’un vaccin</strong>. C’est là tout particulièrement le cas pour les animaux qui sont appelés à en rencontrer d’autres : les chiens que l’on emmène en promenade dans la nature, les chats qui sortent chasser… Je vous renseignerai avec plaisir sur les vaccins pertinents selon le mode de vie de vos compagnons.</p>
          <p>Une fois les vaccinations choisies, je pourrai procéder à la protection de vos animaux contre toutes ces maladies. La procédure se fera dans votre <strong>clinique vétérinaire près de Bruxelles</strong>, à <strong>Woluwe-Saint-Lambert</strong>. Je vous recevrai, vous et votre compagnon, pour une ou plusieurs injections, selon ce qui permettra de compléter le cycle de vaccination selon les besoins, l’âge, l’espèce de votre animal. Je me tiens alors à votre disposition !</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Soins vétérinaires généraux", to: "/soins-veterinaires" }, { label: "Analyses vétérinaires", to: "/analyses-veterinaires" }]} />
  </ContentPage>
);

export default Vaccination;
