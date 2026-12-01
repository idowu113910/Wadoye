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
  // hash = the part after # (for example "#air-freight")
  // key changes on every navigation, so tapping the same link twice still scrolls
  const { pathname, hash, key } = useLocation();
  // Treat "/about/" the same as "/about"
  const path = pathname.replace(/\/+$/, "") || "/";
  const heroVariant = heroByPath[path];

  // No hash: scroll back to the top whenever the page changes.
  // With a hash (like /services#air-freight): scroll to that section instead.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // Start from the top so the glide always runs the same way, even when
    // coming from another page
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const id = decodeURIComponent(hash.slice(1));
    const goToSection = () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });

    // First try once the page has rendered. Second try after the pictures have
    // loaded, in case the layout shifted and the first scroll landed a little off.
    const first = window.setTimeout(goToSection, 150);
    const second = window.setTimeout(goToSection, 700);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
    };
  }, [pathname, hash, key]);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip">
      <TopBar />
      <NavBar />
      {heroVariant && <Hero variant={heroVariant} />}

      {/* flex-1 pushes the footer to the bottom on short pages */}
      <main className="w-full flex-1">
        <Outlet />
      </main>

      {/* shrink-0 stops the footer from being squeezed to zero height */}
      <div className="shrink-0">
        <Footer />
      </div>
    </div>
  );
}
