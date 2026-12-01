import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BsDot } from "react-icons/bs";
import school from "../assets/building image.webp";
import mission from "../assets/mission.gif";
import missionn from "../assets/mission.svg";
import vision from "../assets/vision.svg";
import md from "../assets/MD.webp";
import integrity from "../assets/integrity.svg";
import excellence from "../assets/Excellence.svg";
import quality from "../assets/quality.svg";
import service from "../assets/Personalised customer service.svg";
import champ from "../assets/champion.svg";
import cubes from "../assets/background2.png";
import { VscDownload } from "react-icons/vsc";
import qpolicy from "../assets/Quality Policy.webp";
import dun from "../assets/Dun.webp";
import fdb from "../assets/FDB.webp";
import iata from "../assets/IATA.webp";
import elite from "../assets/Elite.webp";
import cert from "../assets/Cert.webp";
import code from "../assets/code.webp";
import bifa from "../assets/BIFA.webp";
import force from "../assets/force.webp";
import elitee from "../assets/Elite.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);
// Stops phones re-measuring (and jumping) when the address bar shows or hides
ScrollTrigger.config({ ignoreMobileResize: true });

// ---------------------------------------------------------------------------
// Scroll animations. Each element is marked in the markup with a data attribute:
//   data-rv="name"      one of the entrances in EFFECTS below, or
//                       "fade" (lemon stripes), "drift" (stripes slide while scrolling),
//                       "open" (a box that opens like a slit; data-radius = its corner radius)
//   data-stagger="name" its children appear one after another, in the style named in STAGGERS
// "d" is true on desktop (1024px and up), where things slide sideways. On phones and
// tablets they come from below, so nothing pushes the page sideways, and stacked
// cards each animate as you reach them.
// ---------------------------------------------------------------------------

type Effect = { from: gsap.TweenVars; to: gsap.TweenVars; start?: string };

const FULL = "inset(0% 0% 0% 0%)";

const EFFECTS: Record<string, (d: boolean) => Effect> = {
  "slide-left": (d) => ({
    from: { x: d ? -80 : 0, y: d ? 0 : 40, opacity: 0 },
    to: { x: 0, y: 0, opacity: 1, duration: 1.1, ease: "power3.out" },
    start: "top 88%",
  }),
  "swing-left": (d) => ({
    from: {
      x: d ? -90 : 0,
      y: d ? 0 : 40,
      rotation: -4,
      transformOrigin: "left bottom",
      opacity: 0,
    },
    to: {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 1.3,
      ease: "power3.out",
    },
  }),
  "swing-right": (d) => ({
    from: {
      x: d ? 90 : 0,
      y: d ? 0 : 40,
      rotation: 4,
      transformOrigin: "right bottom",
      opacity: 0,
    },
    to: {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 1.3,
      ease: "power3.out",
    },
  }),
  "rise-skew": () => ({
    from: { y: 80, skewY: 4, opacity: 0 },
    to: { y: 0, skewY: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
  }),
  drop: () => ({
    from: { y: -80, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.4, ease: "bounce.out" },
  }),
  zoom: () => ({
    from: { scale: 1.12, opacity: 0 },
    to: { scale: 1, opacity: 1, duration: 1, ease: "power2.out" },
  }),
  rise: () => ({
    from: { y: 50, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
  }),
  // Accreditations heading: grows while rising (no real blur, which can stutter)
  "blur-rise": () => ({
    from: { y: 40, scale: 0.92, opacity: 0, transformOrigin: "left bottom" },
    to: { y: 0, scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
    start: "top 90%",
  }),
  "wipe-up": () => ({
    from: { clipPath: "inset(100% 0% 0% 0%)" },
    to: { clipPath: FULL, duration: 1.2, ease: "power2.inOut" },
  }),
  "wipe-left": () => ({
    from: { clipPath: "inset(0% 100% 0% 0%)" },
    to: { clipPath: FULL, duration: 1.2, ease: "power2.inOut" },
  }),
  "spin-pop": () => ({
    from: { scale: 0, rotation: -180, opacity: 0 },
    to: {
      scale: 1,
      rotation: 0,
      opacity: 1,
      duration: 1,
      ease: "back.out(1.8)",
    },
    start: "top 95%",
  }),
};

// Children appearing one after another, each in its own style
const STAGGERS: Record<
  string,
  (d: boolean) => { from: gsap.TweenVars; to: gsap.TweenVars }
> = {
  // lines of text rise one by one
  cascade: () => ({
    from: { y: 40, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.15 },
  }),
  // cards slide in from the side with a little overshoot
  slide: (d) => ({
    from: { x: d ? 100 : 0, y: d ? 0 : 50, opacity: 0 },
    to: {
      x: 0,
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "back.out(1.4)",
      stagger: 0.2,
    },
  }),
  // cards pop in, in random order
  random: () => ({
    from: { y: 24, scale: 0.8, opacity: 0 },
    to: {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      stagger: { each: 0.08, from: "random" },
    },
  }),
  // a grid spreading out from its middle
  center: () => ({
    from: { scale: 0.6, y: 30, opacity: 0 },
    to: {
      scale: 1,
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      stagger: { each: 0.07, from: "center", grid: "auto" },
    },
  }),
};

const AboutUs = () => {
  interface InfoCard {
    id: number;
    title: string;
    text: string;
    icon: string;
  }

  // Mock "API" response: the 2 cards
  const cards: InfoCard[] = [
    {
      id: 1,
      title: "Mission",
      text: "To operate a reliable and efficient supply chain and logistics services with a reputation for prompt and safe delivery.",
      icon: missionn,
    },
    {
      id: 2,
      title: "Vision",
      text: "To be one of the top 10 freight forwarders on the globe, providing excellent Supply Chain and Logistics Services.",
      icon: vision,
    },
  ];

  interface CoreValue {
    id: number;
    title: string;
    icon: string;
    className: string; // desktop row height, and the full-width card
  }

  // Mock "API" response: the 5 core values
  const coreValues: CoreValue[] = [
    {
      id: 1,
      title: "Integrity",
      icon: integrity,
      className: "lg:min-h-[min(238.44px,13.8vw)]",
    },
    {
      id: 2,
      title: "Excellence",
      icon: excellence,
      className: "lg:min-h-[min(238.44px,13.8vw)]",
    },
    {
      id: 3,
      title: "Quality",
      icon: quality,
      className: "lg:min-h-[min(203px,11.75vw)]",
    },
    {
      id: 4,
      title: "Personalised customer service",
      icon: service,
      className: "lg:min-h-[min(203px,11.75vw)]",
    },
    {
      id: 5,
      title: "Commitment to community affairs, health, safety and environment",
      icon: champ,
      className: "sm:col-span-2 lg:min-h-[min(195px,11.3vw)]",
    },
  ];

  interface PolicyCard {
    id: number;
    title: string;
    icon: string;
  }

  // Mock "API" response: the 2 policy cards
  const policies: PolicyCard[] = [
    { id: 1, title: "QUALITY POLICY", icon: qpolicy },
    { id: 2, title: "CORPORATE OBJECTIVE", icon: qpolicy }, // replace the title and icon
  ];

  interface Accreditation {
    id: number;
    name: string;
    logo: string | null; // null = logo not added yet
  }

  // Mock "API" response: the 9 accreditation logos, in grid order (row by row)
  const accreditations: Accreditation[] = [
    { id: 1, name: "Dun & Bradstreet", logo: dun },
    { id: 2, name: "IATA", logo: iata },
    { id: 3, name: "Network (replace)", logo: elitee },
    { id: 4, name: "ISO certified", logo: cert },
    { id: 5, name: "Code", logo: code },
    { id: 6, name: "BIFA", logo: bifa },
    { id: 7, name: "Elite", logo: elite },
    { id: 8, name: "Force (replace)", logo: force },
    { id: 9, name: "FDB certified", logo: fdb },
  ];

  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          // Needed: GSAP only runs this function when at least one line here
          // matches. Without it, phones and tablets got no animation at all.
          smallScreen: "(max-width: 1023.98px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduceMotion } = context.conditions as Record<
            string,
            boolean
          >;

          // People who prefer reduced motion see the page with no animation
          if (reduceMotion) return;

          const q = (selector: string) =>
            gsap.utils.toArray<HTMLElement>(selector, root);

          // Plays once, when the element reaches this point of the screen
          const trigger = (
            el: Element,
            start = "top 85%",
          ): ScrollTrigger.Vars => ({
            trigger: el,
            start,
            toggleActions: "play none none none",
          });

          q("[data-rv]").forEach((el) => {
            const name = el.dataset.rv ?? "";

            // Lemon stripes fade in when their section is scrolled to
            if (name === "fade") {
              const section = el.parentElement ?? el;
              gsap.from(el, {
                opacity: 0,
                duration: 1.6,
                ease: "power2.out",
                scrollTrigger: trigger(section, "top 75%"),
              });
              return;
            }

            // Dark stripes slide sideways slowly, following the scroll bar
            if (name === "drift") {
              gsap.fromTo(
                el,
                { xPercent: -6 },
                {
                  xPercent: 6,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el.parentElement ?? el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
              return;
            }

            // A box that opens: a thin slit stretches across, then slides open
            if (name === "open") {
              const r = el.dataset.radius ?? "24px";

              // A tall box (stacked on a phone) opens downwards from its top edge,
              // because its middle can still be below the screen
              if (!desktop && el.offsetHeight > window.innerHeight * 0.7) {
                gsap.fromTo(
                  el,
                  { clipPath: `inset(0% 0% 100% 0% round ${r})` },
                  {
                    clipPath: `inset(0% 0% 0% 0% round ${r})`,
                    duration: 1.2,
                    ease: "power2.out",
                    clearProps: "clipPath",
                    scrollTrigger: trigger(el, "top 85%"),
                  },
                );
                return;
              }

              gsap
                .timeline({ scrollTrigger: trigger(el, "top 80%") })
                .fromTo(
                  el,
                  { clipPath: `inset(49.6% 34% 49.6% 34% round ${r})` },
                  {
                    clipPath: `inset(49.6% 0% 49.6% 0% round ${r})`,
                    duration: 0.6,
                    ease: "power2.inOut",
                  },
                )
                .to(el, {
                  clipPath: `inset(0% 0% 0% 0% round ${r})`,
                  duration: 1,
                  ease: "power2.inOut",
                  clearProps: "clipPath",
                });
              return;
            }

            // Everything else: its own entrance from the EFFECTS list
            const effect = EFFECTS[name]?.(desktop);
            if (!effect) return;

            gsap.fromTo(el, effect.from, {
              ...effect.to,
              clearProps: "all",
              scrollTrigger: trigger(el, effect.start ?? "top 85%"),
            });
          });

          // Children appearing one after another
          q("[data-stagger]").forEach((el) => {
            const def = STAGGERS[el.dataset.stagger ?? ""]?.(desktop);
            if (!def) return;

            const children = Array.from(el.children);

            // Desktop: the children are side by side, so one trigger starts them all
            if (desktop) {
              gsap.fromTo(children, def.from, {
                ...def.to,
                clearProps: "all",
                scrollTrigger: trigger(el, "top 88%"),
              });
              return;
            }

            // Phones and tablets: they are stacked, so each one animates when it
            // reaches the screen, not while it is still out of sight below
            children.forEach((child) => {
              gsap.fromTo(child, def.from, {
                ...def.to,
                stagger: 0,
                clearProps: "all",
                scrollTrigger: trigger(child, "top 92%"),
              });
            });
          });
        },
      );

      // Re-measure as pictures finish loading, so the triggers fire in the right places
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
    <div ref={rootRef} className="overflow-x-clip">
      {/* ABOUT THE COMPANY */}
      <section className="flex flex-col px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-8 lg:flex-row lg:justify-between lg:gap-12">
          <div className="flex flex-col gap-[15.98px] lg:w-[38%] lg:max-w-[560px]">
            <div className="flex items-center gap-2.25 text-[#085A3D]">
              <BsDot />

              <h5 className="text-base font-semibold sm:text-[20px]">
                About the company
              </h5>
            </div>

            <h1
              data-rv="slide-left"
              className="text-4xl font-medium leading-[1.13] text-[#123B2C] sm:text-5xl xl:text-[62px] xl:leading-[69.96px]"
            >
              About Wadoye Express Limited
            </h1>
          </div>

          <div
            data-stagger="cascade"
            className="flex flex-col gap-6.5 pt-[4.24px] lg:w-[52%] lg:max-w-[738.7px]"
          >
            <p className="text-base font-medium text-[#48544E] sm:text-lg xl:text-[21.4px]">
              We offer complete solution to the transport of freight within any
              major location across the world; covering dangerous goods, general
              merchandise, express and valuable cargo.
            </p>
            <p className="text-base font-medium text-[#48544E] sm:text-lg xl:text-[21.4px]">
              We pride ourselves on being large enough to offer a truly
              worldwide service whilst maintaining efficient and tailored
              service to all our customers. With our ongoing expansion, the
              emphasis on customer relation remains paramount.
            </p>
          </div>
        </div>

        <img
          data-rv="wipe-up"
          src={school}
          alt=""
          className="mx-auto mt-10 h-64 w-full max-w-[1528px] object-cover sm:h-96 lg:mt-12 lg:h-auto lg:aspect-[1528/640]"
        />
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#F3F5F1] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        {/* The picture box: 1528px wide at most, at least 590px tall on desktop.
            Stacked on phones and tablets, side by side from 1024px. */}
        <div
          data-rv="open"
          data-radius="28px"
          className="relative mx-auto flex w-full max-w-[1528px] flex-col gap-10 overflow-hidden rounded-[28px] px-5 py-10 sm:px-10 sm:py-12 lg:min-h-[590px] lg:flex-row lg:items-center lg:gap-10 lg:py-10 lg:pl-[65px] lg:pr-[51px]"
        >
          {/* Background picture fills the whole box */}
          <img
            src={mission}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark green overlay, drawn over the picture and under the text and cards */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,34,27,0.94)_0%,rgba(0,33,27,0.82)_45%,rgba(0,37,32,0.9)_100%)]" />

          {/* Left text */}
          <div data-rv="swing-left" className="relative shrink-0">
            <div className="flex items-center gap-2.25">
              <BsDot className="text-[#C8FA36]" />

              <h3 className="text-base font-semibold text-[#E5EFE7] sm:text-[20px]">
                Wadoye Express
              </h3>
            </div>

            {/* 90px at the design width, scaling down smoothly on smaller screens */}
            <h1 className="mt-3 text-[clamp(2.75rem,5.21vw,5.625rem)] font-medium leading-[0.95] text-white">
              Our
              <br />
              Mission
              <br />
              &amp; Vision
            </h1>
          </div>

          {/* Cards: stacked on phones, side by side from 640px, pushed to the right edge on desktop */}
          <div
            data-stagger="slide"
            className="relative flex w-full flex-col gap-4 sm:flex-row sm:gap-5 lg:ml-auto lg:max-w-[987px] lg:flex-1"
          >
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex w-full flex-col gap-[14.6px] rounded-[22px] border-t border-white/24 bg-white p-6 shadow-[0_18px_40px_0_rgba(0,0,0,0.09)] sm:w-auto sm:min-w-0 sm:flex-1 lg:min-h-[clamp(300px,23.6vw,408px)] lg:max-w-[484px] xl:p-8.75"
              >
                <img
                  src={card.icon}
                  alt=""
                  className="h-12 w-12 xl:h-16.25 xl:w-16.25"
                />

                <div className="flex flex-col">
                  <h4 className="text-[clamp(2rem,3.5vw,3.75rem)] font-semibold leading-[1.2] text-[#06472F]">
                    {card.title}
                  </h4>

                  <p className="max-w-[380px] text-base font-medium leading-[1.35] text-[#48544E] lg:text-[clamp(0.875rem,1.39vw,1.5rem)]">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANAGING DIRECTOR */}
      <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        {/* Lemon stripes, top right: strongest in the corner, fading left and down */}
        <div
          data-rv="fade"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[180px] w-[80%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_26.5px,transparent_26.5px_60.4px,#F5FCE7_60.4px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] sm:h-[240px] sm:w-[60%] lg:h-[310px] lg:w-[47%]"
        />

        {/* Lemon stripes, bottom left: strongest in the corner, fading right and up */}
        <div
          data-rv="fade"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[140px] w-[80%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_17.4px,transparent_17.4px_51.3px,#F5FCE7_51.3px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_0%_100%,black_40%,transparent_100%)] sm:h-[170px] sm:w-[60%] lg:h-[200px] lg:w-[50%]"
        />

        {/* Content sits above the stripes. Stacked on phones and tablets, side by side from 1024px */}
        <div className="relative flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-12.5">
          <img
            data-rv="wipe-left"
            src={md}
            alt=""
            className="h-auto w-64 sm:w-80 lg:w-[36.9vw] lg:max-w-[531px]"
          />

          <div
            data-rv="rise-skew"
            className="flex flex-col items-center gap-6.75 pt-[2.5px] text-center lg:items-start lg:text-left"
          >
            <div className="flex items-center gap-1">
              <BsDot className="text-[#C8FA36]" />

              <h2 className="text-base font-semibold text-[#085A3D] sm:text-[20px]">
                Managing Director
              </h2>
            </div>

            {/* 93.3px at the design width, scaling down smoothly on smaller screens */}
            <p className="text-[clamp(2.5rem,6.5vw,5.83rem)] font-bold leading-[1.05] text-[#06472F]">
              Mr. Haruna
              <br />
              Waidi <span className="font-medium text-[#719A82]">(MD)</span>
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES. The cubes image is the section's background; bg-blend-multiply mixes
          it with the #F6F8EE colour. */}
      <section
        className="w-full bg-[#F6F8EE] bg-blend-multiply bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25"
        style={{ backgroundImage: `url(${cubes})` }}
      >
        {/* Stacked on phones and tablets, side by side from 1024px */}
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-10 lg:flex-row lg:gap-14.5">
          {/* 112.3px at the design width, scaling down smoothly on smaller screens */}
          <h1
            data-rv="drop"
            className="text-[clamp(3rem,6.5vw,7.02rem)] font-semibold leading-[0.88] text-[#0A5A44] lg:w-[31.5vw] lg:max-w-[544px] lg:shrink-0"
          >
            Core
            <br />
            Values
          </h1>

          {/* Cards: one column on phones, two from 640px, the last card full width */}
          <div
            data-stagger="random"
            className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-[928px] lg:flex-1 lg:gap-[clamp(12px,1.5vw,26px)]"
          >
            {coreValues.map((value) => (
              <div
                key={value.id}
                className={`relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#DBE4D5] bg-white p-5 shadow-[0_8px_24px_0_rgba(0,38,24,0.03)] lg:p-[clamp(16px,1.62vw,28px)] ${value.className}`}
              >
                {/* Very faint lemon stripes in the corner of the card */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_14px,#F5FCE7_14px_30px)] opacity-70 [mask-image:radial-gradient(ellipse_70%_90%_at_100%_100%,black,transparent)]"
                />

                <img
                  src={value.icon}
                  alt=""
                  className="relative h-11 w-11 shrink-0 lg:h-[clamp(40px,3.2vw,55px)] lg:w-[clamp(40px,3.2vw,55px)]"
                />

                <p className="relative text-xl font-medium leading-snug text-[#0A5A44] sm:text-2xl xl:text-[30px]">
                  {value.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BASED IN LAGOS */}
      <section className="w-full bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        <div
          data-rv="open"
          data-radius="24px"
          className="relative isolate mx-auto flex min-h-[340px] w-full max-w-[1308px] items-center justify-center overflow-hidden rounded-3xl bg-[#001710] px-5 py-12 sm:min-h-[440px] sm:px-10 lg:min-h-[573px] lg:px-[70px]"
        >
          {/* Deep dark green stripes. Wider than the box, so they can slide sideways
              while you scroll without showing an edge. */}
          <div
            data-rv="drift"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -inset-x-[15%] -z-10 bg-[repeating-linear-gradient(315deg,#063D2B_0_60px,transparent_60px_120px)] lg:bg-[repeating-linear-gradient(315deg,#063D2B_0_95px,transparent_95px_190px)]"
          />

          <div className="flex flex-col items-center justify-center gap-2.5 text-center">
            <h1
              data-rv="zoom"
              className="text-3xl font-medium leading-tight text-white sm:text-5xl xl:text-[66px]"
            >
              We are based in Lagos, Nigeria
            </h1>
            <p
              data-rv="rise"
              className="max-w-[712px] text-base font-medium text-white sm:text-xl xl:text-[35px] xl:leading-snug"
            >
              We have the capability, skills and partnership to deliver a global
              service.
            </p>
          </div>
        </div>
      </section>

      {/* POLICIES */}
      <section className="w-full bg-[#063D2B4D] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        {/* One column on phones and tablets, two side by side from 1024px */}
        <div className="mx-auto grid w-full max-w-[1528px] grid-cols-1 gap-6.25 lg:grid-cols-2">
          {policies.map((policy, index) => (
            <div
              key={policy.id}
              data-rv={index === 0 ? "swing-left" : "swing-right"}
              className="flex min-h-[120px] items-center justify-between gap-4 rounded-[17px] border-t border-[#DCE8DA] bg-[linear-gradient(to_bottom,#FFFFFF,#F5FAF3)] px-5 py-6 sm:min-h-[178px] sm:px-9.5"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <img
                  src={policy.icon}
                  alt=""
                  className="h-12 w-auto shrink-0 sm:h-16"
                />

                <p className="text-lg font-semibold text-[#06472F] sm:text-2xl xl:text-[31px]">
                  {policy.title}
                </p>
              </div>

              <VscDownload
                data-rv="spin-pop"
                className="h-11.5 w-11.5 shrink-0 rounded-full border border-[#D1E2CE] bg-white p-3"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ACCREDITATIONS */}
      <section className="relative isolate w-full overflow-hidden bg-[#F6F9F5]">
        {/* Faint lemon stripes, top right, fading left and down */}
        <div
          data-rv="fade"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[260px] w-[45%] bg-[repeating-linear-gradient(135deg,#EAF5D6_0_34px,transparent_34px_68px)] opacity-60 [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] lg:block"
        />

        <div className="mx-auto w-full max-w-[1728px] px-4 py-16 sm:px-8 xl:px-[100px] xl:py-[100px]">
          <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-10.5">
            {/* Heading */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.25 text-[#085A3D]">
                <BsDot />
                <h2 className="text-base font-semibold xl:text-[20px]">
                  Credentials and affiliations
                </h2>
              </div>

              <h1
                data-rv="blur-rise"
                className="text-4xl font-medium leading-tight text-[#123B2C] sm:text-5xl xl:text-[62px] xl:leading-[62px]"
              >
                Accreditations.
              </h1>
            </div>

            {/* Logo cards: 1 column on phones, 2 on tablets, 3 on desktop */}
            <div
              data-stagger="center"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {accreditations.map((item) => (
                <div
                  key={item.id}
                  className="flex h-38 w-full items-center justify-center rounded-[20px] bg-white px-9 py-5.5 shadow-[0_4px_20px_0_rgba(0,0,0,0.05)]"
                >
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[100px] w-auto max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-sm font-medium text-[#637569]">
                      {item.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
