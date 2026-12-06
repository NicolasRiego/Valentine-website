import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo(0, 0);
      } catch {
        /* jsdom */
      }
    }
  }, [pathname, hash]);
  return null;
};

const Layout = ({ children, hero }: { children: ReactNode; hero?: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <ScrollToTop />
    <Header />
    {hero}
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export default Layout;
