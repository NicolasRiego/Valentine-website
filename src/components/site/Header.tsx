import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Brand from "./Brand";
import AppointmentButton from "./AppointmentButton";
import { mainNav, servicesNav, site } from "@/data/site";
import { cn } from "@/lib/utils";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn("px-2 py-1 text-[15px] no-underline hover:text-primary", isActive ? "text-primary" : "text-foreground");

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-background shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
      <div className="container py-3 lg:py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Menu principal (ordinateur) */}
          <nav aria-label="Menu principal" className="hidden lg:block flex-1">
            <ul className="flex flex-wrap gap-2">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end className={navLinkClass} onClick={close}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Brand />

          <div className="hidden lg:flex flex-1 items-center justify-end gap-4 text-accent">
            <address className="not-italic flex items-center gap-1">
              <Phone className="h-4 w-4" aria-hidden />
              <a href={site.phoneHref} title={`Téléphoner au ${site.phone}`} className="no-underline text-accent">
                {site.phone}
              </a>
            </address>
            <AppointmentButton />
          </div>

          <button
            type="button"
            className="lg:hidden p-2 text-primary"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Menu des prestations (ordinateur) */}
        <nav aria-label="Menu des prestations" className="hidden lg:block mt-3">
          <ul className="flex flex-wrap items-center justify-center gap-x-3">
            {servicesNav.map((item) => (
              <li key={item.label} className="group relative">
                {item.to ? (
                  <NavLink to={item.to} className={navLinkClass}>
                    {item.label}
                    {item.children && <ChevronDown className="inline h-3 w-3 ml-1" aria-hidden />}
                  </NavLink>
                ) : (
                  <button type="button" aria-haspopup="true" className="px-2 py-1 text-[15px] cursor-default bg-transparent">
                    {item.label}
                    <ChevronDown className="inline h-3 w-3 ml-1" aria-hidden />
                  </button>
                )}
                {item.children && (
                  <ul className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition absolute left-0 top-full z-50 min-w-[240px] bg-white shadow-lg rounded py-2">
                    {item.children.map((child) => (
                      <li key={child.to}>
                        <NavLink to={child.to} className={({ isActive }) => cn("block px-4 py-2 no-underline hover:bg-muted", isActive ? "text-primary" : "text-foreground")}>
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="lg:hidden border-t bg-background max-h-[80vh] overflow-y-auto">
          <ul>
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={close} className="block px-[5%] py-3 border-b border-[#ebebeb] no-underline text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            {servicesNav.map((item) => (
              <li key={item.label}>
                {item.to ? (
                  <Link to={item.to} onClick={close} className="block px-[5%] py-3 border-b border-[#ebebeb] no-underline text-foreground">
                    {item.label}
                  </Link>
                ) : (
                  <span className="block px-[5%] py-3 border-b border-[#ebebeb]">{item.label}</span>
                )}
                {item.children?.map((child) => (
                  <Link key={child.to} to={child.to} onClick={close} className="block pl-[10%] pr-[5%] py-3 border-b border-[#ebebeb] no-underline text-foreground">
                    {child.label}
                  </Link>
                ))}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-3 py-4 text-accent">
            <a href={site.phoneHref} className="flex items-center gap-1 no-underline text-accent">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone}
            </a>
            <AppointmentButton />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
