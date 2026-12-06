import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import { news } from "@/data/news";

// Liste des actualités, reprise de https://www.veterinaire-wyckmans.com/actualites_al.html
const Actualites = () => (
  <ContentPage
    title="Actualités clinique vétérinaire Ixelles - Conseils animaux Bruxelles"
    description="Restez informé des dernières actualités de notre clinique vétérinaire à Ixelles. Trouvez des précieux conseils pour prendre soin de vos animaux."
  >
    <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Actualités" }]} />
    <PageTitle title="Actualités" />
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {news.map((item) => (
        <article key={item.slug}>
          <Link to={`/actualites/${item.slug}`} title={item.title}>
            <img src={item.thumbnail} alt="" className="h-[230px] w-full object-cover rounded-[3px]" loading="lazy" />
          </Link>
          <div className="relative -top-[25px] w-[85%] bg-white p-4 rounded-tr-[3px] shadow-[3px_3px_6px_#59C3D64C]">
            <div className="mb-3 h-[6em] overflow-hidden">
              <Link
                to={`/actualites/${item.slug}`}
                title={item.title}
                className="!no-underline !text-foreground hover:!text-primary font-semibold text-xl transition"
              >
                {item.title}
              </Link>
            </div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <div>Le {item.date}</div>
              <Link to={`/actualites/${item.slug}`} title={item.title}>
                Lire la suite
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  </ContentPage>
);

export default Actualites;
