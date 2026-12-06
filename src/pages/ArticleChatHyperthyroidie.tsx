import { Link } from "react-router-dom";
import ArticleLayout from "@/components/site/ArticleLayout";
import { news } from "@/data/news";

// Article repris à l'identique du site d'origine (publié le 14 décembre 2023)
const ArticleChatHyperthyroidie = () => (
  <ArticleLayout item={news.find((n) => n.slug === "mon-chat-de-12-ans-maigrit")!}>
    <p>Si votre chat a<strong> plus de 10 ans</strong> et qu’il présente ces symptômes, une <strong>prise de sang</strong> est nécessaire afin de détecter une éventuelle hyperthyroïdie.</p>
    <h2>L’hyperthyroïdie qu’est-ce-que c’est ?</h2>
    <p>C’est un trouble endocrinien qui se caractérise par une augmentation des hormones thyroïdiennes produites par la <strong>glande thyroïde</strong>. C’est une maladie qui touche principalement les chats âgés de plus de 10 ans.</p>
    <h3>Quels sont les symptômes ?</h3>
    <p>Les symptômes les plus marquants pour les propriétaires sont que ce sont des chats qui <strong>mangent beaucoup mais qui maigrissent</strong> et que ces chats <strong>miaulent beaucoup</strong>. Ces chats peuvent également présenter des vomissements, de la diarrhée, des problèmes cutanés, de la tachycardie, une <strong>augmentation de la boisson et de l’urine</strong>,...</p>
    <h3>Comment diagnostiquer cette maladie ?</h3>
    <p>Cette maladie se diagnostique à l’aide d’un <strong>examen clinique</strong> et d’une <Link to="/analyses-veterinaires">prise de sang</Link> que je peux réaliser dans mes cabinets à <strong>Ixelles et Woluwé</strong>.</p>
    <h3>Peut-on traiter cette maladie ?</h3>
    <p>Un traitement existe sous forme de <strong>sirop</strong> ou de <strong>comprimés</strong>. Il permet de ramener les hormones thyroïdiennes dans les normes et d’ainsi faire disparaitre les symptômes. Ce traitement est à donner<strong> à vie</strong>.</p>
    <p>L’hyperthyroïdie est donc une maladie fréquente chez le chat âgé de plus de 10 ans. Il existe un traitement donc si vous remarquez ces symptômes chez votre chat, n’hésitez pas à m’appeler au <strong>+32 25 80 13 30</strong> pour réaliser une prise de sang ou à me contacter<Link to="/contact"> par mail</Link>. Je peux réaliser les examens nécessaires dans mes cabinets à<strong> Ixelles et Woluwé</strong>. Un chat qui mange beaucoup n’est pas toujours un chat en bonne santé.</p>
  </ArticleLayout>
);

export default ArticleChatHyperthyroidie;
