import { useEffect, useRef, useState, type RefObject } from "react";
import { NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import wadoye from "../assets/Wadoye.svg";
import {
  IoMdArrowForward,
  IoMdMenu,
  IoMdClose,
  IoIosArrowDown,
} from "react-icons/io";

gsap.registerPlugin(useGSAP);

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About us" },
  { to: "/contact", label: "Contact" },
];

// Dropdown items: add or remove entries here and they animate automatically.
// Each one goes to its own section on the Services page (the part after # is that section's id)
const services = [
  { to: "/services#air-freight", label: "Air Freight" },
  { to: "/services#sea-freight", label: "Sea Freight" },
  { to: "/services#haulage", label: "Road Haulage" },
  { to: "/services#express-courier", label: "Express Courier" },
];

/**
 * "Poured water" animation.
 * OPEN : the panel fills from the top, then items flow in from the right, one after another.
 * CLOSE: items slip away to the left like mud, one after another, then the panel
 *        drains away to the left.
 */
function usePour(
  open: boolean,
  panelRef: RefObject<HTMLElement | null>,
  itemSel: string,
  clip = true,
) {
  const hasOpened = useRef(false);

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;

      if (open) hasOpened.current = true;
      if (!open && !hasOpened.current) return; // nothing to animate on first render

      const items = gsap.utils.toArray<HTMLElement>(itemSel, panel);
      gsap.killTweensOf([panel, ...items]);

      // Respect reduced-motion settings: switch instantly, no movement
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (clip) {
          gsap.set(panel, {
            autoAlpha: open ? 1 : 0,
            clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
          });
        }
        gsap.set(items, { x: 0, opacity: open ? 1 : 0 });
        return;
      }

      const tl = gsap.timeline();

      if (open) {
        if (clip) {
          gsap.set(panel, { autoAlpha: 1 });
          tl.fromTo(
            panel,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.6,
              ease: "power2.out",
            },
          );
        }
        tl.fromTo(
          items,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.09,
            ease: "power3.out",
          },
          clip ? "-=0.35" : 0,
        );
      } else {
        tl.to(items, {
          x: -80,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.in",
        });
        if (clip) {
          tl.to(
            panel,
            {
              clipPath: "inset(0% 100% 0% 0%)",
              duration: 0.4,
              ease: "power2.inOut",
            },
            "-=0.15",
          ).set(panel, { autoAlpha: 0 });
        }
      }
    },
    { scope: panelRef, dependencies: [open] },
  );
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "font-bold" : "opacity-80 hover:opacity-100 font-semibold";

// Desktop: "Services" link + arrow + animated dropdown
const ServicesDropdown = () => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  usePour(open, panelRef, ".dd-item");

  // Hover opens it on mouse devices; tap/click/keyboard works everywhere
  const canHover = () => window.matchMedia("(hover: hover)").matches;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => canHover() && setOpen(true)}
      onMouseLeave={() => canHover() && setOpen(false)}
    >
      <div className="flex items-center gap-1.5">
        <NavLink to="/services" className={linkClass}>
          Services
        </NavLink>
        <button
          type="button"
          aria-label="Toggle services menu"
          aria-haspopup="true"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="opacity-80 hover:opacity-100"
        >
          <IoIosArrowDown
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* pt-5 keeps the hover area connected to the link (no gap to fall through) */}
      <div
        ref={panelRef}
        className="invisible absolute left-0 top-full pt-5"
        style={{ clipPath: "inset(0% 100% 0% 0%)" }}
      >
        {/* Near-solid green: a blur inside the blurred navbar wouldn't render */}
        <ul className="w-56 overflow-hidden rounded-[3px] border border-white/23 bg-[#053724]/95 py-2 text-white shadow-lg">
          {services.map((s) => (
            <li key={s.label} className="dd-item">
              <NavLink
                to={s.to}
                onClick={() => setOpen(false)}
                className="block px-5 py-3 text-xs font-semibold hover:bg-white/10"
              >
                {s.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `block flex-1 py-4 text-sm ${isActive ? "font-bold" : "font-semibold opacity-80"}`;

const NavBar = () => {
  // Mobile menu state
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLUListElement>(null);

  // The contact page gets a white navbar with dark text
  const { pathname } = useLocation();
  const isContact = pathname.replace(/\/+$/, "") === "/contact";

  usePour(menuOpen, menuRef, ".m-item");
  usePour(mobileServices, subRef, ".sub-item", false);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileServices(false);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    // sticky + negative bottom margin = the navbar stays at the top while
    // scrolling and the hero image sits underneath it (no gap)
    // On the contact page there is no hero, so there's no negative margin:
    // the page content starts below the white navbar
    <nav
      className={`sticky top-0 z-50 h-16 border-b md:h-20 ${
        isContact
          ? "border-transparent bg-white text-[#053724]"
          : "-mb-16 border-white/23 bg-[#053724]/20 text-white backdrop-blur-[10px] md:-mb-20"
      }`}
    >
      <div className="flex h-full items-center justify-between px-4 sm:px-8 lg:px-14 xl:px-20 3xl:px-18">
        {/* On mobile (every page) only the hamburger shows, on the left.
            The logo appears from 768px up */}
        <NavLink to="/" onClick={closeMenu} className="hidden md:block">
          {isContact ? (
            // Green logo: the SVG is used as a stencil over a green box.
            // The invisible img inside only gives the box the logo's size
            <span
              role="img"
              aria-label="Logo"
              className="block bg-[#004A25]"
              style={{
                maskImage: `url("${wadoye}")`,
                WebkitMaskImage: `url("${wadoye}")`,
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
              }}
            >
              <img
                src={wadoye}
                alt=""
                className="invisible h-8 w-auto md:h-10"
              />
            </span>
          ) : (
            <img src={wadoye} alt="Logo" className="h-8 w-auto md:h-10" />
          )}
        </NavLink>

        <div className="flex gap-9">
          <ul className="hidden items-center gap-9 text-xs md:flex">
            {links.map((l) =>
              l.label === "Services" ? (
                <ServicesDropdown key={l.to} />
              ) : (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      isActive
                        ? "font-bold"
                        : "opacity-80 hover:opacity-100 font-semibold"
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>

          {/* Hidden on mobile on every page: the same button is inside the mobile menu */}
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={`hidden md:flex h-11.5 w-35.75 items-center justify-center gap-3.5 rounded-[3px] px-4.75 py-[14.5px] text-center text-xs font-bold ${
              isContact ? "bg-[#06472F] text-white" : "bg-white text-[#053724]"
            }`}
          >
            Contact us{" "}
            <span>
              {" "}
              <IoMdArrowForward className="mt-0.5" />
            </span>
          </NavLink>

          {/* Mobile menu button: only below 768px, on the left of the bar */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            className={`flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-[3px] border text-xl md:hidden ${
              isContact ? "border-[#053724]/20" : "border-white/23"
            }`}
          >
            {menuOpen ? <IoMdClose /> : <IoMdMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel: drops from the navbar, full width, scrolls if the screen is short */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className="invisible absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/23 bg-[#053724]/95 text-white md:hidden"
        style={{ clipPath: "inset(0% 100% 0% 0%)" }}
      >
        <ul className="flex flex-col px-4 py-2 sm:px-8">
          <li className="m-item border-b border-white/10">
            <NavLink to="/" onClick={closeMenu} className={mobileLink}>
              Home
            </NavLink>
          </li>

          <li className="m-item border-b border-white/10">
            <div className="flex items-center justify-between">
              <NavLink
                to="/services"
                onClick={closeMenu}
                className={mobileLink}
              >
                Services
              </NavLink>
              <button
                type="button"
                aria-label="Toggle services list"
                aria-expanded={mobileServices}
                onClick={() => setMobileServices((o) => !o)}
                className="flex h-11 w-11 items-center justify-center opacity-80"
              >
                <IoIosArrowDown
                  className={`transition-transform duration-300 ${mobileServices ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {/* Accordion: collapses only after the items have slipped away */}
            <div
              className={`grid transition-[grid-template-rows] duration-500 ${
                mobileServices
                  ? "grid-rows-[1fr] delay-0"
                  : "grid-rows-[0fr] delay-500"
              }`}
            >
              <ul ref={subRef} className="min-h-0 overflow-hidden">
                {services.map((s) => (
                  <li key={s.label} className="sub-item opacity-0">
                    <NavLink
                      to={s.to}
                      tabIndex={mobileServices ? 0 : -1}
                      onClick={closeMenu}
                      className="block py-3 pl-4 text-xs font-semibold opacity-80"
                    >
                      {s.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li className="m-item border-b border-white/10">
            <NavLink to="/about" onClick={closeMenu} className={mobileLink}>
              About us
            </NavLink>
          </li>

          <li className="m-item">
            <NavLink to="/contact" onClick={closeMenu} className={mobileLink}>
              Contact
            </NavLink>
          </li>

          {/* The "Contact us" button lives inside the menu on every page */}
          <li className="m-item py-3">
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="flex h-11.5 w-full items-center justify-center gap-3.5 rounded-[3px] bg-white text-xs font-bold text-[#053724]"
            >
              Contact us
              <IoMdArrowForward aria-hidden="true" />
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
