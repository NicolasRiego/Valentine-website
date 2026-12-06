import { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentPage from "./ContentPage";
import Breadcrumb from "./Breadcrumb";
import PageTitle from "./PageTitle";
import { news, NewsItem } from "@/data/news";

/** Gabarit d'un article d'actualité (date, image, contenu, « Autres actualités ») */
const ArticleLayout = ({ item, children }: { item: NewsItem; children: ReactNode }) => {
  const others = news.filter((n) => n.slug !== item.slug);
  return (
    <ContentPage title={item.title} description={item.description}>
      <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Actualités", to: "/actualites" }, { label: item.title }]} />
      <PageTitle title={item.title} />
      <div className="grid gap-8 lg:grid-cols-[8fr_3fr] lg:gap-[8.33%]">
        <article>
          <div className="text-sm">Le {item.date}</div>
          <img src={item.image} alt={item.title} title={item.title} className="my-4 max-w-[640px]" />
          {children}
        </article>
        <aside>
          <span className="text-xl font-medium">Autres actualités</span>
          <ul className="!list-none !pl-0">
            {others.map((n) => (
              <li key={n.slug}>
                <span className="block font-medium mt-2">{n.month}</span>
                <ul className="!list-disc">
                  <li>
                    <Link to={`/actualites/${n.slug}`}>{n.title}</Link>
                  </li>
                </ul>
              </li>
            ))}
          </ul>
          <Link to="/actualites" title="Voir toutes les actualités" className="btn !bg-transparent !text-primary border border-primary mt-4 !no-underline">
            Voir toutes les actualités
          </Link>
        </aside>
      </div>
    </ContentPage>
  );
};

export default ArticleLayout;
