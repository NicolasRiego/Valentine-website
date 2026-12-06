import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import TwoColumn from "@/components/site/TwoColumn";
import ContactCta from "@/components/site/ContactCta";
import RelatedLinks from "@/components/site/RelatedLinks";

// Contenu repris à l'identique de https://www.veterinaire-wyckmans.com/euthanasie.php
const Euthanasie = () => (
  <ContentPage
      title="Euthanasie animaux Woluwe-Saint-Lambert - Faire piquer son chien"
      description="Accompagnez votre animal dans ce moment difficile. Notre vétérinaire à Woluwe-Saint-Lambert propose des services d'euthanasie respectueux. Contactez-nous."
  >
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Euthanasie" }]} />
      <PageTitle title="Euthanasie pour animaux à Woluwe-Saint-Lambert," sub="Près d'Ixelles" />
      <p className="intro">Lorsque l’on adopte un animal de compagnie, on pense surtout aux bons moments que l’on veut passer avec, à voir un nouveau petit visage de poil dans la famille, ou bien comment celui-ci va s’approprier la maison et y jouer. Cependant, parfois, la vie de notre ami ne se passe pas toujours comme on le voudrait, et par malheur, une blessure grave ou une maladie incurable peuvent frapper.</p>
      <p>Dans ce cas, si vous le souhaitez, afin de ne pas voir votre ami souffrir et souffrir encore sans aller mieux, je serai aussi là pour <strong>euthanasier un animal de compagnie</strong>. Il s’agit toujours d’une décision difficile, que je vous laisserai prendre entre proches au vu de la situation, mais si c’est le choix que vous faites, vous pourrez vous adresser à moi pour cela. Je vous reçois au sein de mon <strong>cabinet vétérinaire</strong> à <strong>Woluwe-Saint-Lambert</strong>.</p>
      <TwoColumn>
        <div>
          <h2>Un accompagnement de fin de vie pour votre animal de compagnie</h2>
          <p>Dans toute vie, dans toute existence, animale ou autre, il existe toujours un risque de contracter une maladie, d’avoir un accident, qu’il sera impossible de guérir. S’il s’agit encore d’un sujet de société qui nous divise lorsque l’on parle des humains, l’<strong>euthanasie pour animaux</strong> est une pratique pour laquelle vous pourrez vous adresser à votre <Link to="/#consultation-veterinaire"><strong>vétérinaire près d'Ixelles</strong></Link>. Bien que cela ne soit jamais facile, je vous aiderai à aider votre ami à quatre pattes de cette manière, si sa condition de santé ne peut plus s’améliorer.</p>
          <p>Toute aussi animée par la passion des animaux et par la volonté de promouvoir le <strong>bien-être animal</strong> que vous, je tiendrai à faire cela de la manière la plus douce possible, aussi bien pour votre ami que pour vous, qui vous retrouvez forcés de prendre une telle décision. Vous serez ainsi assurés que les douleurs, les souffrances de votre animal de compagnie ne dureront pas, et qu’il sera bien accompagné jusqu’au dernier moment. Tous les produits utilisés sont conçus pour ne pas causer de stress ou de douleurs.</p>
        </div>
        <div>
          <img src="/images/photos/579x386/euthanasie1-min.jpg" alt="euthanasie animaux" loading="lazy" />
        </div>
      </TwoColumn>
      <ContactCta />
      <TwoColumn>
        <div>
          <img src="/images/photos/579x386/euthanasie2-min.jpg" alt="faire piquer son chien" loading="lazy" />
        </div>
        <div>
          <h2>Une fin de vie sans douleur pour votre compagnon à Woluwe-Saint-Lambert</h2>
          <p>Lorsque l’on décide de <strong>faire euthanasier un animal</strong>, il est rare d’être 100 % sûr de sa décision, même si le diagnostic vétérinaire est tristement formel quant aux chances de récupération de votre ami. Le deuil d’un animal de compagnie est, après tout, un deuil, lui aussi.</p>
          <p>Afin que votre ami ne se sente pas seul et perdu durant l’intervention, je vous inviterai, si vous le souhaitez, à me rejoindre pour ce moment, mais si vous ne vous sentez pas prêts à le faire, je le comprends, et n’insisterai pas. Lorsque l’on aime les animaux, le tact est nécessaire plus que jamais au moment de l’<strong>euthanasie d’un animal de compagnie</strong>, et j’espère en faire preuve lorsque je vous accompagnerai. Si vous avez des questions à ce sujet, je vous y répondrai et vous soutiendrai.</p>
        </div>
      </TwoColumn>
      <RelatedLinks links={[{ label: "Hospitalisation", to: "/hospitalisation" }, { label: "Ventes de produits vétérinaires", to: "/produits-veterinaires" }, { label: "Chirurgie vétérinaire", to: "/chirurgie-veterinaire" }]} />
  </ContentPage>
);

export default Euthanasie;
