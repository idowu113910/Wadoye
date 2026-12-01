import { Link } from "react-router-dom";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BsDot } from "react-icons/bs";
import { IoIosArrowRoundForward } from "react-icons/io";
import air from "../assets/Air freight.webp";
import seacard from "../assets/Sea freight.webp";
import excard from "../assets/ex.webp";
import haulage from "../assets/pick.webp";
import image from "../assets/Wadoye image.webp";
import {
  MdArrowForward,
  MdCalendarMonth,
  MdOutlineInventory2,
  MdOutlineLocationOn,
} from "react-icons/md";
import dun from "../assets/Dun.webp";
import fdb from "../assets/FDB.webp";
import iata from "../assets/IATA.webp";
import elite from "../assets/Elite.webp";
import cert from "../assets/Cert.webp";
import code from "../assets/code.webp";
import bifa from "../assets/BIFA.webp";
import force from "../assets/force.webp";
import elitee from "../assets/Elite4.svg";
import cargo from "../assets/cargo.webp";
import { RxDotFilled } from "react-icons/rx";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ServiceCard {
  id: number;
  title: string;
  description: string;
  image: string;
}

// Mock "API" response: the 4 service cards
const services: ServiceCard[] = [
  {
    id: 1,
    title: "Air freight",
    description:
      "We create an efficient and flexible Air Freight service to meet your criteria for transit time, choice of pick-up and delivery.",
    image: air,
  },
  {
    id: 2,
    title: "Sea freight",
    description:
      "Our long-term relationship with major shipping line operator means we can offer our clients regular and reliable global shipping service.",
    image: seacard,
  },
  {
    id: 3,
    title: "Express",
    description:
      "This involves an urgent distribution of dutiable or non dutiable items to your destination within a specific period of time.",
    image: excard,
  },
  {
    id: 4,
    title: "Haulage",
    description:
      "At Wadoye Express, we engage in large movement of inland goods from supplier to destination within a designated time at an affordable rate.",
    image: haulage,
  },
];

interface Stat {
  id: number;
  value: string;
  label: string;
  icon: ReactNode;
}

// Mock "API" response: the 3 company stats
const stats: Stat[] = [
  {
    id: 1,
    value: "1992",
    label: "Company founding year",
    icon: <MdCalendarMonth />,
  },
  {
    id: 2,
    value: "06",
    label: "Listed service categories",
    icon: <MdOutlineInventory2 />,
  },
  {
    id: 3,
    value: "02",
    label: "Countries with listed offices",
    icon: <MdOutlineLocationOn />,
  },
];

// Faint stack of white blocks in the bottom-right corner of each stat card
const Cube = ({ x, y }: { x: number; y: number }) => (
  <g>
    <polygon
      points={`${x},${y} ${x + 40},${y + 23} ${x},${y + 46} ${x - 40},${y + 23}`}
      fill="#FFFFFF"
    />
    <polygon
      points={`${x - 40},${y + 23} ${x},${y + 46} ${x},${y + 86} ${x - 40},${y + 63}`}
      fill="#ECEEEC"
    />
    <polygon
      points={`${x},${y + 46} ${x + 40},${y + 23} ${x + 40},${y + 63} ${x},${y + 86}`}
      fill="#F4F6F4"
    />
  </g>
);

// ---------------------------------------------------------------------------
// SCROLL ANIMATIONS
// An element marked data-anim="name" enters using ANIMATIONS["name"] below.
// Each name is used once, so no two parts of a section arrive the same way.
// Only movement, fading and clipping are used (no blur), to keep scrolling smooth.
// ---------------------------------------------------------------------------
const OPEN = "inset(0% 0% 0% 0%)";

const ANIMATIONS: Record<string, gsap.TweenVars> = {
  // Section 1: services
  "s1-label": { x: -80, opacity: 0, duration: 0.8 },
  "s1-words": { yPercent: 110, rotation: 8, opacity: 0, stagger: 0.1 },
  "s1-link": { x: 90, opacity: 0, ease: "back.out(2)", delay: 0.4 },
  "card-air": { y: -120, rotation: -8, opacity: 0, ease: "back.out(1.4)" },
  "card-sea": { y: 120, opacity: 0, delay: 0.15 },
  "card-express": { scale: 0.4, opacity: 0, ease: "back.out(1.7)", delay: 0.3 },
  "card-haulage": { x: 160, skewX: -12, opacity: 0, delay: 0.45 },

  // Section 2: about
  "s2-photo": { clipPath: "inset(0% 100% 0% 0%)", duration: 1.2 },
  "s2-card": { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1 },
  "s2-label": { scale: 0, transformOrigin: "left center", ease: "back.out(3)" },
  "s2-title": {
    rotationX: -90,
    transformOrigin: "center bottom",
    transformPerspective: 800,
    opacity: 0,
  },
  "s2-text-one": { x: -70, opacity: 0, delay: 0.2 },
  "s2-text-two": { x: 70, opacity: 0, delay: 0.35 },
  "s2-button": { y: 60, scale: 0.6, opacity: 0, ease: "elastic.out(1, 0.5)" },

  // Section 3: numbers
  "s3-background": { xPercent: -100, duration: 1.4, ease: "power2.inOut" },
  "s3-label": { y: -50, opacity: 0, ease: "bounce.out" },
  "s3-letters": { y: 40, opacity: 0, stagger: 0.04, ease: "back.out(2.5)" },
  "stat-one": {
    rotationY: -90,
    transformOrigin: "left center",
    transformPerspective: 900,
    opacity: 0,
  },
  "stat-two": { scaleY: 0, transformOrigin: "center bottom", delay: 0.2 },
  "stat-three": {
    rotationY: 90,
    transformOrigin: "right center",
    transformPerspective: 900,
    opacity: 0,
    delay: 0.4,
  },
  "icon-one": { rotation: -360, scale: 0, delay: 0.5 },
  "icon-two": { y: -90, opacity: 0, ease: "bounce.out", delay: 0.7 },
  "icon-three": { scale: 2.5, opacity: 0, delay: 0.9 },
  "label-one": { x: -50, opacity: 0, delay: 0.6 },
  "label-two": { y: 30, opacity: 0, delay: 0.8 },
  "label-three": { x: 50, opacity: 0, delay: 1 },

  // Section 4: accreditations
  "s4-label": { clipPath: "inset(0% 100% 0% 0%)", ease: "none" },
  "s4-title": { scale: 1.6, opacity: 0, transformOrigin: "left center" },
  "logo-dun": { x: -100, rotation: -180, opacity: 0 },
  "logo-fdb": { y: -90, opacity: 0, ease: "bounce.out", delay: 0.1 },
  "logo-iata": { scale: 0, opacity: 0, ease: "back.out(3)", delay: 0.2 },
  "logo-elite": { rotationY: 180, opacity: 0, delay: 0.3 },
  "logo-cert": { y: 90, opacity: 0, delay: 0.4 },
  "logo-code": { skewX: 35, x: 80, opacity: 0, delay: 0.5 },
  "logo-bifa": { rotationX: 180, scale: 0.5, opacity: 0, delay: 0.6 },
  "logo-force": { rotationX: 180, scale: 0.5, opacity: 0, delay: 0.6 },
  "logo-elitee": { rotationX: 180, scale: 0.5, opacity: 0, delay: 0.6 },
};

// Order matches the four service cards, three stats and seven logos
const CARD_ANIMS = ["card-air", "card-sea", "card-express", "card-haulage"];
const STAT_ANIMS = ["stat-one", "stat-two", "stat-three"];
const ICON_ANIMS = ["icon-one", "icon-two", "icon-three"];
const LABEL_ANIMS = ["label-one", "label-two", "label-three"];

// Every logo has its own anim name, which is also used as its React key, so no
// two logos ever share a key. Change the alt text to match what each logo shows.
const logos = [
  { src: dun, alt: "Dun accreditation", anim: "logo-dun" },
  { src: fdb, alt: "FDB accreditation", anim: "logo-fdb" },
  { src: iata, alt: "IATA accreditation", anim: "logo-iata" },
  { src: elite, alt: "Elite accreditation", anim: "logo-elite" },
  { src: cert, alt: "Certification", anim: "logo-cert" },
  { src: code, alt: "Code accreditation", anim: "logo-code" },
  { src: bifa, alt: "BIFA accreditation", anim: "logo-bifa" },
  { src: force, alt: "Force accreditation", anim: "logo-force" },
  { src: elitee, alt: "Elite member accreditation", anim: "logo-elitee" },
];

const Home = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      // People who prefer reduced motion get the page without animation
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const all = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector, root);

        // 1. Entrances: each plays once when its element scrolls into view
        all("[data-anim]").forEach((el) => {
          const name = el.dataset.anim ?? "";
          const vars = ANIMATIONS[name];
          if (!vars) return;

          // Headings split into words or letters animate their pieces
          const split = name.endsWith("words") || name.endsWith("letters");

          const letters = el.querySelectorAll("[data-letter]");
          const targets = letters.length
            ? letters
            : split
              ? Array.from(el.children)
              : el;
          const settings: gsap.TweenVars = {
            duration: 1,
            ease: "power3.out",
            clearProps: "transform,opacity,clipPath",
            ...vars,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          };

          // A clip needs both a start and an end shape; the rest only need a start
          if (vars.clipPath) {
            gsap.fromTo(
              targets,
              { clipPath: vars.clipPath },
              { ...settings, clipPath: OPEN },
            );
          } else {
            gsap.from(targets, settings);
          }
        });

        // 2. Numbers count up to their value
        const restore: Array<() => void> = [];
        all("[data-count]").forEach((el) => {
          const text = el.firstChild;
          const final = el.dataset.count ?? "";
          if (!text) return;

          const end = Number(final);
          const counter = { value: end > 1000 ? end - 100 : 0 };
          const show = () => {
            text.nodeValue = String(Math.round(counter.value)).padStart(
              final.length,
              "0",
            );
          };
          show();
          restore.push(() => {
            text.nodeValue = final;
          });

          gsap.to(counter, {
            value: end,
            duration: 2.2,
            ease: "power1.out",
            onUpdate: show,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // 3. Decorations that move with the scroll bar, each in its own direction
        const scrub = (
          selector: string,
          from: gsap.TweenVars,
          to: gsap.TweenVars,
        ) => {
          all(selector).forEach((el) => {
            gsap.fromTo(el, from, {
              ...to,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section"),
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            });
          });
        };

        scrub('[data-scrub="stripes-top"]', { x: 120 }, { x: -60 });
        scrub('[data-scrub="stripes-bottom"]', { y: 90 }, { y: -50 });
        scrub('[data-scrub="stripes-about"]', { opacity: 0 }, { opacity: 1 });
        scrub('[data-scrub="cubes"]', { y: 50 }, { y: -15 });
        scrub(
          '[data-scrub="stripes-logos"]',
          { xPercent: 30 },
          { xPercent: 0 },
        );

        // 4. Contact box: opens from a slit, then its contents arrive one by one
        const box = root.querySelector<HTMLElement>("[data-box]");
        if (box) {
          const part = (name: string) =>
            box.querySelector(`[data-part="${name}"]`);

          gsap
            .timeline({
              defaults: { ease: "power3.out", duration: 0.7 },
              scrollTrigger: { trigger: box, start: "top 80%", once: true },
            })
            .fromTo(
              box,
              { clipPath: "inset(49% 30% 49% 30% round 20px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 20px)",
                duration: 1.2,
                ease: "power3.inOut",
                clearProps: "clipPath",
              },
            )
            .from(part("video"), { scale: 1.3, duration: 1.8 }, 0.2)
            .from(part("shade"), { opacity: 0, duration: 1 }, 0.4)
            .from(part("label"), { y: -40, opacity: 0 }, 0.9)
            .from(part("title"), { scale: 0.6, opacity: 0 }, "-=0.45")
            .fromTo(
              part("text"),
              { clipPath: "inset(0% 50% 0% 50%)" },
              { clipPath: OPEN, clearProps: "clipPath" },
              "-=0.35",
            )
            .from(
              part("button"),
              { y: 50, rotation: 10, opacity: 0, ease: "back.out(2)" },
              "-=0.3",
            )
            // The button then pulses twice to draw the eye
            .to(part("button"), {
              scale: 1.08,
              duration: 0.35,
              yoyo: true,
              repeat: 3,
              ease: "sine.inOut",
            });
        }

        return () => restore.forEach((fn) => fn());
      });

      // Re-measure as pictures load, so every trigger fires in the right place
      let timer = 0;
      const refresh = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      };
      const images = Array.from(root.querySelectorAll("img"));
      images.forEach((img) => {
        if (!img.complete)
          img.addEventListener("load", refresh, { once: true });
      });

      return () => {
        window.clearTimeout(timer);
        images.forEach((img) => img.removeEventListener("load", refresh));
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    // overflow-x-clip: things sliding in from the sides never cause sideways scrolling
    <div ref={rootRef} className="overflow-x-clip">
      {/* SECTION 1: full-width background (edge to edge), content centred inside */}
      <section className="relative isolate w-full overflow-hidden bg-white">
        {/* Lemon stripes, top right: behind "View all services" */}
        <div
          data-scrub="stripes-top"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[290px] w-[40%] bg-[repeating-linear-gradient(135deg,#F3FBE2_0_34px,transparent_34px_68px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] lg:block"
        />

        {/* Lemon stripes, bottom left */}
        <div
          data-scrub="stripes-bottom"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 hidden h-[260px] w-[520px] bg-[repeating-linear-gradient(45deg,transparent_0_34px,#F3FBE2_34px_68px)] bg-[length:96.17px_96.17px] [mask-image:radial-gradient(ellipse_100%_100%_at_0%_100%,black_45%,transparent_100%)] lg:block"
        />

        {/* Centred content */}
        <div className="mx-auto w-full max-w-[1728px] px-4 py-16 sm:px-8 lg:px-14 lg:py-[100px] xl:px-[100px]">
          <div className="mx-auto w-full max-w-[1528px]">
            <div
              data-anim="s1-label"
              className="flex items-center gap-2.25 text-[#085A3D]"
            >
              <BsDot />
              <h4 className="text-base font-semibold sm:text-[20px]">
                What we do
              </h4>
            </div>

            <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h1
                data-anim="s1-words"
                aria-label="Our freight and logistics services."
                className="w-full max-w-[579px] text-4xl font-medium leading-[1.13] text-[#123B2C] sm:text-5xl lg:text-[62px]"
              >
                {"Our freight and logistics services."
                  .split(" ")
                  .map((word) => (
                    <span
                      key={word}
                      aria-hidden="true"
                      className="mr-[0.25em] inline-block"
                    >
                      {word}
                    </span>
                  ))}
              </h1>

              {/* Goes to the first section of the Services page (id="all-services"),
                  where all the services are displayed.
                  Hover: the arrow slides across from the right side to the left side */}
              <Link
                data-anim="s1-link"
                to="/services#all-services"
                className="group shrink-0 self-start pb-2 text-[15px] font-bold text-[#053724] sm:self-auto"
              >
                {/* The extra 38px holds the arrow, so nothing around the link moves */}
                <span className="relative flex items-center pr-9.5">
                  {/* The words glide right to make room on the left */}
                  <span className="transition-[translate] duration-1000 ease-in-out group-hover:translate-x-9.5 group-focus-visible:translate-x-9.5 motion-reduce:transition-none">
                    View all services
                  </span>

                  {/* One arrow that travels the whole way: right edge to left edge */}
                  <IoIosArrowRoundForward
                    aria-hidden="true"
                    className="absolute left-[calc(100%-1.5rem)] text-2xl transition-[left] duration-1000 ease-in-out group-hover:left-0 group-focus-visible:left-0 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service, index) => (
                // The outer box takes the scroll animation, the inner box takes the hover,
                // so the two never fight over the same element
                <article
                  key={service.id}
                  data-anim={CARD_ANIMS[index]}
                  className="relative h-full hover:z-10"
                >
                  {/* Hover: card zooms in, turns white and gets a soft green border.
                      Only size and colour change, so nothing else on the page is moved */}
                  <div className="group flex h-full flex-col overflow-hidden rounded-[5px] border border-[#E1E7E2] bg-[#F5F5F5] shadow-[0_1px_20px_0_rgba(0,0,0,0.1)] transition-[scale,background-color,border-color] duration-300 ease-out hover:scale-[1.04] hover:border-[#B5DDBE] hover:bg-white motion-reduce:transition-none xl:min-h-[464px]">
                    {/* The frame stays still while the picture zooms inside it */}
                    <div className="h-52 w-full shrink-0 overflow-hidden min-[400px]:h-[243px]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-[scale] duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none"
                      />
                    </div>

                    <div className="px-5 py-6 sm:px-6">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-xl font-bold text-[#123B2C] sm:text-[24px]">
                          {service.title}
                        </h4>

                        {/* Hover: green circle, white arrow that turns to the top right */}
                        <span className="flex h-8.75 w-8.75 shrink-0 items-center justify-center rounded-full border border-[#C8D9CE] text-[#123B2C] transition-colors duration-300 group-hover:border-[#06472F] group-hover:bg-[#06472F] group-hover:text-white motion-reduce:transition-none">
                          <IoIosArrowRoundForward
                            aria-hidden="true"
                            className="h-6 w-6 transition-[rotate] duration-300 ease-out group-hover:-rotate-45 motion-reduce:transition-none"
                          />
                        </span>
                      </div>

                      <p className="mt-3 text-base font-normal leading-[25px] text-[#48544E]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: full-width grey background (edge to edge), content centred inside */}
      <section className="w-full bg-[#F3F5F1] xl:pb-29">
        <div className="mx-auto w-full max-w-[1728px] px-4 py-16 sm:px-8 xl:px-25 xl:pb-[108px] xl:pt-[77px]">
          <div className="relative mx-auto w-full max-w-[1528px]">
            {/* Building photo: sits behind the card, top-left */}
            <img
              data-anim="s2-photo"
              src={image}
              alt="Wadoye head office"
              className="h-72 w-full object-cover sm:h-96 xl:absolute xl:left-0 xl:top-0 xl:aspect-[765/651] xl:h-auto xl:w-[50%]"
            />

            {/* Frosted card: see-through white + backdrop blur, so the photo
                shows through it softly where the two overlap */}
            <div
              data-anim="s2-card"
              className="relative z-10 mx-2 -mt-12 flex flex-col justify-center overflow-hidden bg-white/60 px-5 py-8 shadow-[0_11px_27px_0_rgba(5,55,36,0.06)] backdrop-blur-[20px] sm:mx-8 sm:-mt-20 sm:px-10 sm:py-10 xl:top-24 xl:mr-0 xl:ml-[39.8%] xl:mt-[10%] xl:min-h-[641px] xl:w-[60.2%] xl:px-16 xl:py-[60px]"
            >
              {/* Lemon stripes, top right: strongest in the corner, fading left and down */}
              <div
                data-scrub="stripes-about"
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 hidden h-[200px] w-[45%] bg-[repeating-linear-gradient(135deg,#EAF5D6_0_28px,transparent_28px_56px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] sm:block"
              />

              <div className="relative ">
                <div
                  data-anim="s2-label"
                  className="flex items-center gap-2.25"
                >
                  <BsDot className="text-[#085A3D]" />
                  <h5 className="text-base font-semibold text-[#085A3D]">
                    About us
                  </h5>
                </div>

                <h1
                  data-anim="s2-title"
                  className="mt-3 text-3xl font-medium leading-[1.2] text-[#123B2C] sm:text-5xl xl:text-[50px]"
                >
                  Global reach.
                  <br />
                  Personal service.
                </h1>

                <div className="mt-6 flex max-w-[711px] flex-col gap-y-5 text-base font-medium leading-7 text-[#48544E] xl:text-[18px] xl:leading-[31px]">
                  <p data-anim="s2-text-one">
                    We offer complete solution to the transport of freight
                    across the globe; covering Project Logistics, General
                    merchandise, Express Shipments, and Valuable Cargo.
                  </p>

                  <p data-anim="s2-text-two">
                    We pride ourselves on being large enough to offer a truly
                    worldwide service whilst maintaining efficient and tailored
                    services to all our customers; with our successful
                    expansion, the emphasis on customer relation remains
                    paramount.
                  </p>
                </div>

                <button
                  data-anim="s2-button"
                  type="button"
                  className="mt-8 inline-flex h-[54px] w-full max-w-[231px] items-center justify-center gap-[22px] rounded-[3px] bg-[#06472F] text-[15px] font-bold text-white"
                >
                  Learn more about us
                  <MdArrowForward />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Wadoye in numbers (full-width dark green with diagonal stripes) */}
      <section className="relative isolate w-full overflow-hidden bg-[#002217] ">
        {/* Diagonal stripes across the whole section */}
        <div
          data-anim="s3-background"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-linear-gradient(135deg,#0B2E1D_0_110px,#002217_110px_220px)]"
        />

        <div className="mx-auto w-full max-w-[1728px] px-4 py-16 sm:px-8 lg:px-14 lg:py-20 xl:px-[100px] xl:py-[100px]">
          {/* Heading */}
          <div className="flex flex-col">
            <div
              data-anim="s3-label"
              className="flex items-center gap-2.25 text-base font-semibold text-white xl:text-[20px]"
            >
              <BsDot />
              <h2>Our company at a glance</h2>
            </div>

            <h1
              data-anim="s3-letters"
              aria-label="Wadoye in numbers."
              className="mt-3 text-4xl font-medium leading-[1.13] text-white sm:text-5xl xl:text-[62px]"
            >
              {/* Letters are grouped by word, so a word never breaks in half */}
              {"Wadoye in numbers.".split(" ").map((word) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className="mr-[0.25em] inline-block whitespace-nowrap"
                >
                  {Array.from(word).map((letter, index) => (
                    <span key={index} data-letter className="inline-block">
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>

          {/* Stat cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:mt-11">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                data-anim={STAT_ANIMS[index]}
                // Figma: fill #FFFFFF, 10px inner border #BAF1A2, two drop shadows:
                //   X0 Y3 blur 9 spread 0 #001C11 at 7%
                //   X0 Y18 blur 34 spread 0 #00150C at 17%
                className="relative flex min-h-[260px] flex-col justify-between gap-8 sm:min-h-[300px] sm:last:col-span-2 lg:last:col-span-1 overflow-hidden rounded-lg border-[10px] border-[#BAF1A2] bg-white px-6 py-6 sm:px-[33px] sm:py-[33px] shadow-[0_3px_9px_0_rgba(0,28,17,0.07),0_18px_34px_0_rgba(0,21,12,0.17)] xl:h-[333.98px]"
              >
                {/* Block decoration, bottom right, behind the text */}
                <svg
                  data-scrub="cubes"
                  aria-hidden="true"
                  viewBox="0 0 220 150"
                  className="pointer-events-none absolute -bottom-2 -right-2 h-auto w-[200px] opacity-80"
                >
                  <Cube x={130} y={60} />
                  <Cube x={190} y={30} />
                  <Cube x={90} y={95} />
                </svg>

                {/* Icon tile */}
                <div
                  data-anim={ICON_ANIMS[index]}
                  className="relative flex h-[65px] w-[65px] items-center justify-center rounded-lg border border-[#D5F0C8] bg-[#E6F7DD] text-[32px] text-[#1E9B3A]"
                >
                  {stat.icon}
                </div>

                <div className="relative flex flex-col gap-3">
                  <h1
                    data-count={stat.value}
                    className="text-5xl font-semibold leading-none text-[#06472F] sm:text-6xl xl:text-[79.4px] xl:leading-[83.64px]"
                  >
                    {stat.value}
                  </h1>

                  <p
                    data-anim={LABEL_ANIMS[index]}
                    className="text-base font-normal text-[#557364] xl:text-[20px]"
                  >
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#FFFFFF] px-4 py-16 sm:px-8 lg:px-14 lg:py-25 xl:px-25">
        {/* Lemon stripes, top right: fading downward and to the left */}
        <div
          data-scrub="stripes-logos"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 h-[220px] w-full bg-[repeating-linear-gradient(135deg,#F3FBE2_0_34px,transparent_34px_68px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] lg:w-[50%]"
        />

        <div className="mx-auto w-full max-w-[1528px]">
          <div className="flex flex-col gap-4">
            <div data-anim="s4-label" className="flex items-center gap-2.25">
              <BsDot />

              <h4 className="text-base font-semibold text-[#085A3D] sm:text-[20px]">
                Credentials and affiliations
              </h4>
            </div>

            <h1
              data-anim="s4-title"
              className="text-4xl font-medium text-[#123B2C] sm:text-5xl lg:text-[62px]"
            >
              Accreditations.
            </h1>
          </div>

          {/* Logos scroll non-stop. There are two identical rows: as the first one
              leaves on the left, the second takes its place, so there is no jump.
              Speed: change 16s below (a bigger number is slower). */}
          <style>
            {"@keyframes logo-scroll { to { transform: translateX(-100%); } }"}
          </style>
          <div className="mt-4 flex w-full overflow-hidden py-6 sm:mt-10">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className={`flex min-w-full shrink-0 animate-[logo-scroll_16s_linear_infinite] items-center justify-around gap-10 pr-10 will-change-transform motion-reduce:animate-none motion-reduce:shrink motion-reduce:flex-wrap sm:gap-16 sm:pr-16 ${
                  copy === 1 ? "motion-reduce:hidden" : ""
                }`}
              >
                {logos.map((logo) => (
                  <img
                    key={logo.anim}
                    // Only the first row plays the one-time entrance animations
                    data-anim={copy === 0 ? logo.anim : undefined}
                    src={logo.src}
                    alt={copy === 0 ? logo.alt : ""}
                    className="h-auto max-h-[120px] w-auto max-w-[130px] shrink-0 object-contain sm:max-w-[170px] xl:max-w-[190px]"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate mt-8 sm:mt-16 border border-[#F3F5F1] px-4 py-12 sm:px-8 md:py-16 lg:py-[100px]">
        {/* Grey background: stretches from the left edge of the screen to the right edge,
      behind everything. The box below is not affected by it. */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[#F3F5F1]"
        />

        {/* This box opens like a slit sliding apart when you scroll to it.
              1308 x 574 on large screens, centred.
              bg-[#06301F] is the dark green that shows until the picture has loaded,
              so the box is never grey. */}
        <div
          data-box
          className="relative mx-auto flex min-h-[24rem] w-full max-w-[1308px] items-center overflow-hidden rounded-[20px] bg-[#06301F] sm:min-h-[26rem] lg:min-h-[574px]"
        >
          {/* The cargo picture fills the box, behind the text. It is an animated .webp,
              which an <img> plays by itself (a <video> tag cannot play a .webp, which is
              why the box looked grey before). data-part="video" is kept, so the zoom
              animation still finds it. object-cover fills the box on every screen size. */}
          <img
            data-part="video"
            src={cargo}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark green overlay so the text stays readable on any part of the image */}
          <div data-part="shade" className="absolute inset-0 bg-[#00221B]/30" />

          {/* Text sits on top of the image */}
          <div className="relative flex w-full flex-col items-center justify-center px-4 py-10 text-white sm:px-10">
            <div
              data-part="label"
              className="flex items-center justify-center gap-2.25 text-[#B4E9BE]"
            >
              <RxDotFilled className="shrink-0" />
              <h5 className="text-base font-semibold lg:text-lg">
                Get in touch
              </h5>
            </div>

            <h3
              data-part="title"
              className="mt-4 max-w-[640px] text-center text-[1.75rem] font-normal leading-[1.15] sm:text-4xl md:text-5xl lg:text-[60px]"
            >
              Let’s move your cargo forward.
            </h3>

            <p
              data-part="text"
              className="mt-4 max-w-[500px] text-center text-sm font-medium leading-normal text-[#D0E5D7] sm:text-base lg:mt-6 lg:text-lg"
            >
              Connect with Wadoye Express for reliable freight and logistics
              solutions tailored to your shipping needs.
            </p>

            <button
              data-part="button"
              type="button"
              className="mt-6 flex h-11 w-40 items-center justify-center gap-5 rounded-[3px] bg-[#BAF1A2] text-base font-semibold text-[#073D29] sm:mt-8 sm:h-12 sm:w-44 lg:h-13.5 lg:w-48 lg:text-lg"
            >
              Contact Us
              <IoIosArrowRoundForward />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
