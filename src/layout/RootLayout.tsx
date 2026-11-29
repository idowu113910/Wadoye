import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Hero, { type HeroVariant } from "../components/HeroSectiom";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import NavBar from "../components/NavBar";

// Which hero each page shows. Pages not listed here get no hero.
const heroByPath: Record<string, HeroVariant> = {
  "/": "home",
  "/services": "services",
  "/about": "about",
};

export default function RootLayout() {
  const { pathname } = useLocation();
  // Treat "/about/" the same as "/about"
  const path = pathname.replace(/\/+$/, "") || "/";
  const heroVariant = heroByPath[path];

  // Scroll back to the top whenever the page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <NavBar />
      {heroVariant && <Hero variant={heroVariant} />}

      {/* flex-1 pushes the footer to the bottom on short pages */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
