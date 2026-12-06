import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";

// Texte repris à l'identique de la fenêtre « Mentions légales » du site d'origine.
// ⚠️ Les passages sur l'hébergeur (AXECIBLES) et les cookies concernent l'ancien prestataire :
// à mettre à jour avec le nouvel hébergeur une fois le site migré.
const MentionsLegales = () => (
  <ContentPage title="Mentions légales">
    <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Mentions légales" }]} />
    <PageTitle title="Mentions légales" />
    <p>Nom du site: <Link to="/">www.veterinaire-wyckmans.com</Link><br /> Directeur de la publication : Mme Wyckmans Valentine<br /> Email :</p>
    <p>Adresse : Avenue de mars, 66 Belgique<br /> 1200 - Woluwe-Saint-Lambert, <br /> Tél : +32 476.08.25.02<br /> Forme juridique : AP<br /> Raison sociale : VALENTINE WYCKMANS<br /> TVA Intracommunautaire : BE0774602903</p>
    <p>Hébergement : AXECIBLES, société par actions simplifiée au capital de 180.000 euros, dont le siège social est situé : Business Park 87, rue du Molinel BP 22058 59702 Marcq en Baroeul Cedex, immatriculée au Registre du Commerce et des Sociétés de LILLE METROPOLE sous le numéro 440 043 776 00028 Code NAF 6202B<br /> Tél. : 03.59.57.51.98</p>
    <p>L'utilisateur du site Internet reconnaît disposer de la compétence et des moyens nécessaires pour accéder et utiliser ce site. Il reconnaît également avoir pris connaissance de la présente notice légale et s'engage à la respecter.</p>
    <p>Pour retrouver l'ensemble des informations relatives à l'utilisation et au paramétrage des cookies, veuillez cliquer ici : « En savoir plus et paramétrer les cookies ».</p>
    <p>L'utilisateur est informé que lors de ses visites sur le site, un « cookie » peut s'installer automatiquement sur son logiciel de navigation. Un cookie est un élément qui ne permet pas d'identifier l'utilisateur mais sert à enregistrer des informations relatives à la navigation de celui-ci sur le site Internet (les pages qui ont été consultées, la date et l'heure de la consultation, etc.), qui pourront être lues soit par l'exploitant du site internet, soit par la société Axecibles lors des visites ultérieures de cet utilisateur. Ainsi, le visiteur n'a plus besoin, lors de sa prochaine visite, de remplir à nouveau le formulaire que l'exploitant du site internet lui a proposé.</p>
    <p>Le visiteur dispose du droit de s'opposer à l'enregistrement de "cookies" en configurant son navigateur. Chaque navigateur étant différent, le visiteur doit vérifier dans le menu « Aide » de son navigateur comment modifier les préférences en matière de cookies. Cependant certaines fonctionnalités du présent site Internet ne pourront plus être utilisées si le visiteur en refuse l'installation.</p>
    <p>Conformément à la loi applicable, l'utilisateur dispose d'un droit d'accès, de rectification, d'opposition et de suppression des données personnelles qui le concernent. Pour l'exercer, l'utilisateur peut s'adresser auprès du Directeur de la publication visé plus haut (coordonnées indiquées dans la rubrique « Contact » du présent site Internet).</p>
    <p>Afin de vous assurer un service à distance, l'exploitant du site internet est amené à enregistrer certains éléments vous concernant, tels que vos nom et prénom, votre adresse. Ces informations sont indispensables pour le traitement et l'acheminement de vos éventuelles commandes. Les informations ainsi recueillies sont exclusivement réservées à un usage interne. L'exploitant du site internet s'engage à ne jamais communiquer vos informations à un tiers.</p>
    <p>Toute reproduction ou représentation totale ou partielle de ce site, ou de l'un des éléments de ce site (dessin, modèle, logo, photo, etc.), par quelque procédé que ce soit, est interdite et constituerait une contrefaçon pouvant engager la responsabilité civile et pénale de son auteur. Il en est de même des éventuelles bases de données figurant sur le site Internet.</p>
    <p>Les marques de l'exploitant du site Internet et de ses partenaires, ainsi que les logos figurant sur le site sont des éléments protégés par les dispositions du droit de la propriété intellectuelle et ne peuvent faire l'objet, sans consentement du Directeur de la publication, d'aucune reproduction ni représentation partielle ou totale.</p>
    <p>Les liens hypertextes mis en place dans le cadre du site Internet en direction d'autres ressources présentes sur le réseau de l'Internet, et notamment vers ses partenaires ont fait l'objet d'une autorisation préalable expresse et écrite.</p>
    <p>Tout lien hypertexte renvoyant au présent site et utilisant les techniques du « framing» ou du « in-line linking » est formellement interdit.</p>
    <p>Les utilisateurs visiteurs du site Internet ne peuvent mettre en place un hyperlien en direction de ces sites sans l'autorisation expresse et préalable de l'exploitant du site Internet.</p>
    <p>Le présent site est la propriété de AXECIBLES, établissement situé au Business Park - 87, rue du Molinel - BP 22058 - 59702 Marcq-en-Baroeul Cedex -</p>
  </ContentPage>
);

export default MentionsLegales;
