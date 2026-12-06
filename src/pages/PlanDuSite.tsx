import { Link } from "react-router-dom";
import ContentPage from "@/components/site/ContentPage";
import Breadcrumb from "@/components/site/Breadcrumb";
import PageTitle from "@/components/site/PageTitle";
import { mainNav, servicesNav } from "@/data/site";

// Page reprise de https://www.veterinaire-wyckmans.com/plan-site.php
const PlanDuSite = () => (
  <ContentPage title="Plan du site">
    <Breadcrumb items={[{ label: "Accueil", to: "/" }, { label: "Plan du site" }]} />
    <PageTitle title="Plan du site" />
    <div className="grid gap-8 lg:grid-cols-3">
      <ul>
        {mainNav.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <ul>
        <li>
          <Link to="/mentions-legales">Mentions légales</Link>
        </li>
        {servicesNav.map((item) => (
          <li key={item.label}>
            {item.to ? <Link to={item.to}>{item.label}</Link> : item.label}
            {item.children && (
              <ul className="!my-1">
                {item.children.map((child) => (
                  <li key={child.to}>
                    <Link to={child.to}>{child.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  </ContentPage>
);

export default PlanDuSite;
