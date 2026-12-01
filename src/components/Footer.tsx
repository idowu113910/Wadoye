import { useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import wad from "../assets/wad.svg";
import officeNigeria from "../assets/Nigeria office.svg";
import officeTwo from "../assets/two.svg";
import officeFour from "../assets/three.svg";
import bus from "../assets/bus.svg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// On phones the bus picture is cropped to a taller strip so it shows larger.
// This sets which part of the picture stays in view. Change it to "object-left"
// or "object-right" if the bus sits on one side of the picture and gets cut off.
const BUS_FOCUS = "object-center";

const Footer = () => {
  interface Office {
    id: number;
    name: string;
    address: string;
    icon: string;
  }

  // Mock "API" response: the 4 offices
  const offices: Office[] = [
    {
      id: 1,
      name: "Nigeria office",
      address:
        "Wadoye Nigeria Ltd, Haruna House, KM 9, Lagos-Ibadan Expressway, Magboro, Nigeria",
      icon: officeNigeria,
    },
    {
      id: 2,
      name: "United Kingdom office",
      address:
        "39 Corsehill Crescent, Hamilton, ML3 8FD, Scotland, United Kingdom",
      icon: officeNigeria,
    },
    {
      id: 3,
      name: "NG: +234 805 727 5102",
      address: "UK: +44 0208 090 8422",
      icon: officeTwo,
    },
    {
      id: 4,
      name: "Emaail",
      address: "info@wadoye.com",
      icon: officeFour,
    },
  ];

  const { pathname } = useLocation();
  const busRef = useRef<HTMLDivElement>(null);
  const busImgRef = useRef<HTMLImageElement>(null);

  // Bus animation: the picture is revealed from left to right, like the bus driving in,
  // while it settles from slightly zoomed. It plays only when you scroll down to it,
  // and again on each page, because the footer is shared by every page.
  useGSAP(
    (_context, contextSafe) => {
      const wrap = busRef.current;
      const img = busImgRef.current;
      if (!wrap || !img) return;

      // Skip the animation for people who prefer reduced motion
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Hidden right away, so there is no flash before the animation is set up
      gsap.set(wrap, { clipPath: "inset(0% 100% 0% 0%)" });
      gsap.set(img, { scale: 1.2, transformOrigin: "left center" });

      // Set up a moment later, after the page has scrolled back to the top and settled,
      // so the trigger point is measured correctly
      const build = contextSafe!(() => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: wrap,
              start: "top 97%", // when the top of the bus picture comes into view
              toggleActions: "play none none none",
            },
          })
          .to(wrap, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 2,
            ease: "power3.inOut",
            clearProps: "clipPath",
          })
          .to(
            img,
            {
              scale: 1,
              duration: 2.6,
              ease: "power3.out",
              clearProps: "transform",
            },
            0,
          );
      });

      const timer = window.setTimeout(build, 150);

      // Re-measure once all images have loaded
      const refresh = () => ScrollTrigger.refresh();
      if (document.readyState !== "complete") {
        window.addEventListener("load", refresh, { once: true });
      }

      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("load", refresh);
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <>
      {/* Figma linear gradient (3 stops, top to bottom). Side padding matches the navbar and hero. */}
      <div className="bg-linear-to-b from-[#F2F5F8] via-[#EDF2F7] to-[#EAF0F6] px-4 pb-8 pt-12 sm:px-8 sm:pt-16 lg:px-14 lg:pt-20 xl:px-20 2xl:px-25">
        {/* Stacked on phones, tablets and small laptops. Side by side from 1280px */}
        <div className="flex flex-col gap-10 xl:flex-row xl:justify-between xl:gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-[23.5px]">
            <img
              src={wad}
              alt=""
              className="aspect-[305/82.3] w-56 max-w-full object-contain object-left sm:w-76.25"
            />

            <p className="w-full max-w-106.25 px-2 text-base font-medium text-[#4C5D61] sm:text-[18.5px]">
              Wadoye delivers freight and logistics solutions across air, sea,
              express and haulage—moving cargo safely, reliably and on time.
            </p>
          </div>

          {/* Link columns:
              phones: Company and Services side by side, Office & contact below.
              From 1024px: all three in a row, with a flexible gap that grows with the screen. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-1.25 sm:gap-x-10 lg:grid-cols-[auto_auto_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-[clamp(48px,6vw,152px)]">
            <div className="flex flex-col">
              <h4 className="pb-2 text-[20px] font-bold text-[#003E2A]">
                Company
              </h4>
              <div className="mt-3 flex flex-col gap-5">
                <p className="text-[16px] font-normal text-[#48544E]">Home</p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Services
                </p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  About Us
                </p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Contacts
                </p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Privacy Policy
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <h4 className="pb-2 text-[20px] font-bold text-[#003E2A]">
                Services
              </h4>
              <div className="mt-3 flex flex-col gap-5">
                <p className="text-[16px] font-normal text-[#48544E]">Home</p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Air Freight
                </p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Sea Freight
                </p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Express
                </p>
                <p className="text-[16px] font-normal text-[#48544E]">
                  Haulage
                </p>

                <p className="text-[16px] font-normal text-[#48544E]">
                  Aviation Support
                </p>

                <p className="text-[16px] font-normal text-[#48544E]">
                  Packaging
                </p>
              </div>
            </div>

            {/* Full width under the two columns on phones and tablets, its own column from 1024px */}
            <div className="col-span-2 flex min-w-0 flex-col lg:col-span-1">
              <h4 className="text-[20px] font-bold text-[#003E2A]">
                Office & contact
              </h4>

              <div className="flex flex-col">
                {offices.map((office) => (
                  <div key={office.id} className="mt-5.5 flex gap-5">
                    <img
                      src={office.icon}
                      alt=""
                      className="h-11.25 w-11.25 shrink-0"
                    />

                    <div className="flex min-w-0 flex-col gap-1">
                      <h6 className="text-[13px] font-bold text-[#0C513A]">
                        {office.name}
                      </h6>
                      <p className="w-full max-w-69.25 break-words text-sm font-normal text-[#526267] sm:text-[14.2px]">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 border border-[#06472F38]"></div>

        {/* Stacked on phones, one row from 640px */}
        <div className="flex flex-col gap-3 py-5.25 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13.4px] font-normal text-[#5A666B]">
            © 2026 Wadoye Express LTD. Independent
          </p>

          <div className="flex flex-wrap gap-x-[19px] gap-y-1 text-[13.5px] font-medium text-[#5A666B]">
            <p>Company No. 07895833</p>
            <p>VAT No. GB153729400</p>
          </div>
        </div>
      </div>

      {/* Bus picture. overflow-hidden keeps the animation inside the page edges.
          Phones: a taller strip, cropped to the sides, so the bus shows larger.
          From 768px: the full picture at its natural shape. */}
      <div ref={busRef} className="overflow-hidden">
        <img
          ref={busImgRef}
          src={bus}
          alt=""
          className={`block h-32 w-full object-cover sm:h-40 md:h-auto ${BUS_FOCUS}`}
        />
      </div>
    </>
  );
};

export default Footer;
