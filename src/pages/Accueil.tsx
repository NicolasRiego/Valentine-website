import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import { PaymentCash, PaymentQrCode, PaymentTransfer } from "@/components/site/PaymentIcons";

const strengths = ["Disponible", "À l'écoute", "Professionnelle", "Horaires flexibles", "Parle français et anglais"];

const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      className="relative bg-cover bg-center sm:h-[75vh] min-h-[320px]"
      style={{ backgroundImage: "url(/images/slider/slide-01.jpg)", backgroundPositionY: "-20px" }}
    >
      {/* Motifs décoratifs d'origine (cercles hachurés) */}
      <div
        aria-hidden
        className="hidden sm:block absolute inset-0 z-[1] bg-cover"
        style={{ backgroundImage: "url(/images/hero-before.svg)", backgroundPositionY: "-50px" }}
      />
      <div className="container relative z-[2] flex h-full items-center py-12">
        <div className="max-w-[600px]">
          <h1 className="text-[1.6rem] md:text-5xl">
            Vétérinaire à Woluwe-Saint-Lambert <span className="block mt-2 text-black text-xl md:text-2xl font-normal">Près d'Ixelles</span>
          </h1>
          <div className="mt-6 hidden sm:block">
            <Link to="/devis" title="Demander un devis" className="btn">
              Demande de devis
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Accueil = () => (
  <Layout hero={<Hero />}>
    <Seo
      title="Vétérinaire Ixelles - Chirurgie animale Woluwe-Saint-Lambert | Vétérinaire WYCKMANS"
      description="Découvrez votre vétérinaire Valentine Wyckmans à Woluwe-Saint-Lambert. Consultation sur rendez-vous.  Contact au +32 25 80 13 30 !"
    />

    {/* POINTS FORTS */}
    <section id="points-forts" className="container py-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {strengths.map((s) => (
          <div key={s} className="flex items-center gap-2 lg:justify-center max-w-[250px] mx-auto lg:max-w-none">
            <img src="/images/check.svg" alt="Logo Validé" width={25} height={30} />
            {s}
          </div>
        ))}
      </div>
    </section>

    {/* BLOC 1 */}
    <section id="bloc-01" className="container page-content py-12">
      <div className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-[8.33%] items-start">
        <div className="relative">
          <div
            aria-hidden
            className="hidden lg:block absolute -top-5 -left-20 h-[170px] w-[300px] bg-contain bg-no-repeat"
            style={{ backgroundImage: "url(/images/bloc-01-before.svg)" }}
          />
          <img
            src="/images/bloc-01.jpg"
            alt="Deux veterinaires avec un chien"
            width={960}
            height={640}
            loading="lazy"
            className="relative rounded-[100px_3px_100px_3px]"
          />
        </div>
        <div>
          <p>Vous recevant, vous et vos amis à poil, dans mon <strong>cabinet vétérinaire</strong>, je m’implique chaque jour pour la santé des animaux. Avec la capacité de fournir des soins comme une prise en charge d’un problème grave, des infections de puces à la <Link to="/chirurgie-veterinaire#masse-cutanee-chien"><strong>chirurgie vétérinaire près d'Ixelles</strong></Link>, j’apporterai une solution à tous les troubles de la santé de vos compagnons.</p>
          <p>Je m’occuperai, d’ailleurs, aussi bien des chats que des chiens, en ma qualité de<strong> vétérinaire</strong>. Je saurai m’adapter aux besoins, afin que vous puissiez vite être rassurés et voir votre compagnon en bonne santé. Je propose d’ailleurs la prise en charge des petits animaux.</p>
          <p>Grâce à ma formation, que je ne cesse jamais de perfectionner, à mon expérience et à mon partenariat avec des références de la <strong>nourriture pour animaux de compagnie</strong> et de leurs accessoires, je saurai vous apporter toute l’aide dont vous auriez besoin. Par exemple, vous pourrez vous compter sur moi pour <strong>faire perdre du poids à un chat</strong> ou à un chien, et même pour des<strong> conseils d’éducation animale</strong>.</p>
          <p>Mon objectif est simple : que vos animaux vivent longtemps et heureux. C’est pour cela que je vous aiderai à en prendre bien soin, qu’il s’agisse de leur santé ou de leur bien-être au quotidien. Dans tous les cas, que votre ami à quatre pattes souffre ou que vous vouliez être sûrs de lui donner un bon cadre de vie, n’hésitez pas à prendre rendez-vous avec votre<strong> vétérinaire à Woluwe-Saint-Lambert</strong>.</p>
        </div>
      </div>
    </section>

    {/* BLOC 2 : tarif + texte */}
    <section id="bloc-02" className="container page-content py-12">
      <div className="grid gap-8 lg:grid-cols-[7fr_4fr] lg:gap-[8.33%] items-stretch">
        <div className="lg:order-1">
          <h2>Faites appel à votre vétérinaire, des petits bobos aux opérations près d'Ixelles</h2>
          <p>En tant que vétérinaire pour chiens, chats, je suis prête à prendre en charge tous les troubles de la santé de vos animaux de compagnie. Vous pourrez ainsi vous adresser à moi en cas de <strong>coryza du chat</strong> ou si vous avez trouvé des puces ou<strong> des tiques sur un chien</strong>. C’est aussi moi qui serai à votre disposition pour la <Link to="/sterilisation-castration#steriliser-animal"><strong>stérilisation de vos animaux vers Ixelles</strong></Link>, un acte que tous les professionnels de la santé animale vous recommandent. C’est là la seule solution aux chiots et chatons abandonnés !</p>
          <p>C’est aussi à mon <strong>cabinet vétérinaire à Woluwe-Saint-Lambert</strong> que vous pourrez vous rendre pour tout grave problème de santé chez votre animal de compagnie. Ainsi, si votre chien a été percuté par une voiture, que votre chat est tombé du balcon, rendez-vous immédiatement, chez votre<strong> vétérinaire </strong>qui propose également la chirurgie! Je pourrai apporter les premiers soins pour stabiliser l’état de votre ami, et ferai ensuite tout ce qui est en mon pouvoir pour lui rendre la santé qu’il mérite tant.</p>
          <h3>Consultez votre vétérinaire pour les problèmes de tous vos animaux</h3>
          <p>En dehors des chats, chiens et lapins, vous pourrez aussi vous adresser à moi pour tous les <strong>soins pour vos animaux de compagnie</strong> dont vous et vos amis pourraient avoir besoin. Que vous soyez à la recherche d’une <strong>vétérinaire</strong>, c’est à moi que vous pourrez vous adresser, afin de profiter d’une prise en charge adaptée. Les seuls animaux que je ne serai pas à même de prendre en charge, par leurs spécificités.</p>
          <p>Tous les autres seront les bienvenus chez votre <strong>vétérinaire près d'Ixelles</strong> ! . Vous avez un doute ? Contactez-moi pour vous renseigner. Mon équipe ou moi vous répondrons, et vous saurez si vous pouvez me confier votre compagnon ou non. Je serai heureuse de pouvoir vous aider, vous et votre ami, à continuer à être heureux ensemble ! N’attendez donc pas pour prendre un rendez-vous.</p>
        </div>
        <aside className="relative lg:order-2 bg-tarif rounded-[100px_3px] px-1 py-12 text-primary">
          <div
            aria-hidden
            className="hidden lg:block absolute -top-20 -right-20 h-[150px] w-[150px] bg-contain bg-no-repeat"
            style={{ backgroundImage: "url(/images/tarif-before.svg)" }}
          />
          <div className="flex flex-col items-center text-center text-[2.8rem] font-bold italic leading-tight">
            35€ <span className="text-[1.4rem] not-italic font-medium">Consulation de base</span>
          </div>
          <div className="mx-auto mt-6 mb-10 h-[2.5px] w-2/5 bg-primary" />
          <div className="mx-auto w-[90%] text-center font-bold text-[1.2rem]">
            <div>Moyen de paiements acceptés :</div>
            <div className="grid grid-cols-3 text-[0.9rem]">
              <div className="flex flex-col items-center">
                <PaymentQrCode className="mt-6 mb-4" />
                QR code <span className="text-[0.7rem]">avec téléphone</span>
              </div>
              <div className="flex flex-col items-center">
                <PaymentTransfer className="mt-6 mb-4" />
                Virement
              </div>
              <div className="flex flex-col items-center">
                <PaymentCash className="mt-6 mb-4" />
                Cash
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>

    {/* BLOC 3 */}
    <section id="bloc-03" className="container page-content py-12">
      <div className="grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-[8.33%] items-start">
        <div className="lg:order-2">
          <h2>Un coup de pouce avant et après l’adoption d’un animal vers Ixelles</h2>
          <p>Le<strong> bien-être animal</strong>, ce n’est pas que de la santé, mais aussi un cadre de vie, des comportements et des habitudes à adopter pour mettre votre compagnon à l’aise. Pour cela aussi, vous pourrez profiter de tous les <strong>conseils avant d’adopter un animal</strong> de votre vétérinaire. Je vous renseignerai sur les besoins et sur le <strong>langage corporel du chat et du chien</strong>, sur les spécificités de telle ou telle race, avant l’adoption. En tant que passionnée de de petits animaux, je vous aiderai à savoir les comprendre.</p>
          <p>Même après avoir accueilli un nouveau membre à poil dans votre famille, vous pourrez faire appel à votre <strong>vétérinaire près de Bruxelles</strong> pour vous aider à le faire se sentir chez lui. Pour cela, je vous aiderai dans l’<strong>éducation d’un animal de compagnie</strong>. Attention, il s’agit d’un travail à faire à deux ! Ce sera autant vous qui apprendrez des choses que votre compagnon ailé ou à quatre pattes !</p>
          <p>Dans tous les cas, que vous ayez besoin de<strong> soins vétérinaires</strong> ou de conseils pour mettre votre nouvel ami à l’aise chez vous, je serai heureuse de pouvoir vous aider. Voir des animaux se sentir mieux, être compris et acceptés de leur famille d’adoption, est ma meilleure récompense ! N’hésitez donc pas à me contacter par téléphone, par mail, ou bien via le formulaire que vous retrouverez sur ce site.</p>
        </div>
        <div className="relative lg:order-1">
          <img
            src="/images/bloc-03.jpg"
            alt="Chien blessé à la patte"
            width={960}
            height={640}
            loading="lazy"
            className="relative z-[1] rounded-[3px_100px_3px_100px]"
          />
          <div
            aria-hidden
            className="hidden lg:block absolute -bottom-[70px] -left-20 h-[170px] w-[300px] bg-contain bg-no-repeat"
            style={{ backgroundImage: "url(/images/bloc-03-before.svg)" }}
          />
        </div>
      </div>
    </section>
  </Layout>
);

export default Accueil;
