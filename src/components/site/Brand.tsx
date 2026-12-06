import { Link } from "react-router-dom";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = { variant?: "color" | "white"; className?: string };

/** Logo + nom, comme dans l'en-tête et le pied de page d'origine */
const Brand = ({ variant = "color", className }: Props) => (
  <Link to="/" title="Aller à la page d'accueil" className={cn("flex items-center gap-3 no-underline", className)}>
    <img
      src={variant === "white" ? "/images/logo-white.png" : "/images/logo.png"}
      alt={site.logoAlt}
      width={70}
      height={70}
      className="h-[70px] w-[70px]"
    />
    <div className="leading-tight">
      <div className={cn("text-lg", variant === "white" ? "text-white" : "text-primary")}>{site.name}</div>
      <div className={cn("text-xs uppercase tracking-[2px] mt-1", variant === "white" ? "text-white" : "text-foreground")}>
        {site.baseline}
      </div>
    </div>
  </Link>
);

export default Brand;
