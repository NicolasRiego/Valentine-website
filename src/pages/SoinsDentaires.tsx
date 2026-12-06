import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/soins-dentaires.php
const SoinsDentaires = () => (
  <ContentPage
      title="Vétérinaire dentiste Ixelles - Dentition chien Woluwe-Saint-Lambert"
      description="Prenez soin de la dentition de vos animaux avec notre vétérinaire dentiste. Valentine Wyckmans intervient Woluwe-Saint-Lambert. Contactez-nous rapidement."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Chirurgie vétérinaire", to: "/chirurgie-veterinaire" }, { label: "Soins dentaires" }]} />
      <PageTitle title="Vétérinaire dentiste à Woluwe-St-Lambert," sub="Près d'Ixelles" />
      <p className="intro">Votre chien s’est cassé une dent suite à un choc, ou en essayant de mordre un objet dur ? C’est votre chat qui a l’air de souffrir d’une carie, et a du mal à manger ? Ou encore, votre lapin, rat ou hamster ne peut plus ronger comme il en a besoin, car ses dents sont abîmées ou lui font mal d’une autre manière ?</p>
      <p>Pour cela, la solution est simple : venir consulter votre <strong>vétérinaire dentiste à Woluwe-Saint-Lambert</strong>, près d'<strong>Ixelles</strong>. Je vous recevrai avec votre animal de compagnie dans l’un de mes deux cabinets, selon ce qui sera le plus pratique pour vous, et lui ferai alors profiter de <strong>soins dentaires pour animaux</strong> adaptés à sa situation. J’interviens alors sur tous les animaux dotés de dents (sauf les reptiles), des carnivores comme les chats, chiens et furets aux herbivores comme les chevaux, en passant par tous les rongeurs.</p>
      <TwoColumn>
        <div>
          <h2>Un dentiste pour vos animaux de compagnie à Woluwe-Saint-Lambert</h2>
          <p>Les dents de nos animaux de compagnie sont l’un de leurs organes les plus importants : bien sûr, elles leur permettent de manger, mais sont aussi un moyen de se défendre, d’attraper des choses… Leur santé est donc primordiale, que votre animal de compagnie soit un rongeur, un carnivore ou que brouter lui soit nécessaire. C’est pour cela que je propose des <strong>soins de dentisterie vétérinaire sur Bruxelles</strong>.</p>
          <p>Dans la métropole, vous aurez donc quelqu’un à qui confier les dents de votre lapin, chat, chèvre ou autre si celles-ci ont un problème. D’ailleurs, en parlant de rongeurs, ils sont ma spécialité ! Je saurai donc aussi bien m’adapter à leur petite taille et à leur sensibilité qu’aux besoins spécifiques de leurs dents. C’est en cela que j'interviens en <Link to="/chirurgie-veterinaire#service-chirurgie-animaux"><strong>chirurgie vétérinaire à Woluwe-Saint-Lambert</strong></Link>.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/soins-dentaires1-min.jpg" alt="vétérinaire dentiste" loading="lazy" />
        </div>
      </TwoColumn>
      <p>Je pourrai aussi vous renseigner si vous pensez que votre animal a peut-être un problème de dents, mais que vous n’en êtes pas sûrs. Une <strong>consultation chez votre vétérinaire</strong> me permettra vite de déterminer la cause du malaise de votre animal, qu’il s’agisse d’un problème de santé bucco-dentaire ou d’autre chose encore. Dans tous les cas, cependant, je pourrai assurer la prise en charge de votre compagnon !</p>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/578x386/soins-dentaires2-min.jpg" alt="dentition chien" loading="lazy" />
        </div>
        <div>
          <h2>Prenons soin ensemble de la santé bucco-dentaire de votre animal près de Bruxelles</h2>
          <p><strong>Bien s’occuper des dents d’un animal</strong> étant crucial pour son bien-être, c’est un sujet duquel je pourrai vous parler si vous le souhaitez. En effet, j’aime savoir que les animaux sont compris par leurs maîtres, et pour cela, la bonne volonté ne suffit pas : il faut aussi comprendre le langage corporel de votre ami. Je serai donc à votre écoute si vous ne reconnaissez pas un comportement, et pourrai aussi vous aider à identifier ce qui peut montrer une <strong>douleur dans les dents chez le chien</strong>, le chat ou un autre animal.</p>
          <p>Pour la <strong>santé bucco-dentaire animale</strong>, n’hésitez donc pas à prendre rendez-vous avec moi, dans mon <strong>cabinet </strong><strong>vétérinaire près de Bruxelles</strong> où j’exerce. Tous vos animaux de compagnie y seront les bienvenus, et je saurai m’adapter à leurs spécificités : espèce et race, mode de vie… Je prendrai aussi en compte leurs préférences, qu’ils aiment plutôt manger des aliments durs ou humides, qu’ils soient joueurs ou bagarreurs ou non, afin de les aider au mieux.</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Chirurgie vétérinaire", to: "/chirurgie-veterinaire" }, { label: "Stérilisation et castration", to: "/sterilisation-castration" }]} />
  </ContentPage>
);

export default SoinsDentaires;
