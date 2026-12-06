import ArticleLayout from "@/components/site/ArticleLayout";
import { news } from "@/data/news";

// Article repris à l'identique du site d'origine (publié le 23 mai 2023)
const ArticleBienvenue = () => (
  <ArticleLayout item={news.find((n) => n.slug === "bienvenue-sur-le-nouveau-site")!}>
    <p>Retrouvez ici les prochaines actualités de votre vétérinaire près de Bruxelles ainsi que ses conseils pour animaux.</p>
  </ArticleLayout>
);

export default ArticleBienvenue;
