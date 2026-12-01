import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BsDot } from "react-icons/bs";
import { GoArrowDown } from "react-icons/go";
import Air from "../assets/Air freight.webp";
import sea from "../assets/Sea freight.webp";
import Aviation from "../assets/Aviation support.webp";
import packing from "../assets/pick.webp";
import ex from "../assets/ex.webp";
import cargo from "../assets/cargo.webp";
import { RxDotFilled } from "react-icons/rx";
import { IoIosArrowRoundForward } from "react-icons/io";

gsap.registerPlugin(useGSAP, ScrollTrigger);
// Stops phones re-measuring (and jumping) when the address bar shows or hides
ScrollTrigger.config({ ignoreMobileResize: true });

// ---------------------------------------------------------------------------
// Scroll animations. Each element is marked in the markup with a data attribute:
//   data-rv="name"       one of the entrances listed in EFFECTS below, or
//                        "fade" (lemon stripes), "parallax" (cargo picture),
//                        "open" (the cargo box opening)
//   data-stagger="pop"    its children appear one after another, popping in
//   data-stagger="random" its children appear one after another in random order
//   data-open-text        the text inside the cargo box, which appears after it opens
// ---------------------------------------------------------------------------

// false: parts that are already on screen when the page opens simply show, with no
//        animation. Only the parts you scroll down to animate.
// true:  the parts on the first screen also animate when the page loads.
const ANIMATE_FIRST_SCREEN = true;

// true:  people whose phone or computer is set to "reduce motion" (iOS: Reduce
//        Motion, Android: Remove animations, Windows: Show animations off) see
//        the page with no animation. This is the accessible choice.
// false: everyone sees the animations. Set it to false only to test on a phone
//        that has that setting turned on.
const RESPECT_REDUCED_MOTION = true;

type Effect = { from: gsap.TweenVars; to: gsap.TweenVars; start?: string };

const FULL = "inset(0% 0% 0% 0%)";

// Every entrance is different. "d" is true on desktop (1024px and up), where things
// slide sideways. On phones and tablets they come from below instead, so nothing
// pushes the page sideways.
const EFFECTS: Record<string, (d: boolean) => Effect> = {
  // Header
  "slide-left-soft": () => ({
    from: { x: -60, opacity: 0 },
    to: { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
    start: "top 90%",
  }),
  "blur-rise": () => ({
    from: { y: 60, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
    start: "top 90%",
  }),

  // Divider lines: each one draws itself from a different point
  "line-left": () => ({
    from: { scaleX: 0, transformOrigin: "left center" },
    to: { scaleX: 1, duration: 1.2, ease: "power2.out" },
    start: "top 95%",
  }),
  "line-center": () => ({
    from: { scaleX: 0, transformOrigin: "center center" },
    to: { scaleX: 1, duration: 1.2, ease: "power2.out" },
    start: "top 95%",
  }),
  "line-right": () => ({
    from: { scaleX: 0, transformOrigin: "right center" },
    to: { scaleX: 1, duration: 1.2, ease: "power2.out" },
    start: "top 95%",
  }),

  // Pictures revealed like curtains
  "wipe-left": () => ({
    from: { clipPath: "inset(0% 100% 0% 0%)" },
    to: { clipPath: FULL, duration: 1.1, ease: "power2.inOut" },
  }),
  "wipe-up": () => ({
    from: { clipPath: "inset(100% 0% 0% 0%)" },
    to: { clipPath: FULL, duration: 1.1, ease: "power2.inOut" },
  }),
  "wipe-center": () => ({
    from: { clipPath: "inset(0% 50% 0% 50%)" },
    to: { clipPath: FULL, duration: 1.1, ease: "power2.inOut" },
  }),

  // Pictures that turn into place
  "flip-y": (d) => ({
    from: {
      transformPerspective: 1000,
      transformOrigin: "left center",
      rotationY: 35,
      x: d ? 60 : 0,
      y: d ? 0 : 40,
      opacity: 0,
    },
    to: {
      rotationY: 0,
      x: 0,
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
    },
  }),
  "flip-x": () => ({
    from: {
      transformPerspective: 1000,
      transformOrigin: "center top",
      rotationX: 40,
      y: 50,
      opacity: 0,
    },
    to: { rotationX: 0, y: 0, opacity: 1, duration: 1.4, ease: "power3.out" },
  }),
  "tilt-in": (d) => ({
    from: {
      rotation: 8,
      x: d ? 100 : 0,
      y: d ? 0 : 40,
      scale: 0.85,
      opacity: 0,
      transformOrigin: "right bottom",
    },
    to: {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.4,
      ease: "back.out(1.2)",
    },
  }),

  // Text blocks
  "skew-right": (d) => ({
    from: { x: d ? 120 : 0, y: d ? 0 : 40, skewX: d ? -10 : 0, opacity: 0 },
    to: { x: 0, y: 0, skewX: 0, opacity: 1, duration: 1.3, ease: "power3.out" },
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
  "fall-in": () => ({
    from: { y: -80, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.4, ease: "bounce.out" },
  }),
  "zoom-focus": () => ({
    from: { scale: 1.12, opacity: 0 },
    to: { scale: 1, opacity: 1, duration: 1, ease: "power2.out" },
  }),
  "bounce-right": (d) => ({
    from: { x: d ? 100 : 0, y: d ? 0 : 40, opacity: 0 },
    to: { x: 0, y: 0, opacity: 1, duration: 1.3, ease: "back.out(1.6)" },
  }),
  "rise-skew": () => ({
    from: { y: 80, skewY: 4, opacity: 0 },
    to: { y: 0, skewY: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
  }),
};

// The cargo box opens in two smooth moves: a thin slit stretches across, then it opens up
const SLIT = "inset(49.6% 34% 49.6% 34% round 20px)";
const SLIT_WIDE = "inset(49.6% 0% 49.6% 0% round 20px)";
const OPEN = "inset(0% 0% 0% 0% round 20px)";

const Home = () => {
  interface FreightOption {
    id: number;
    label: string;
    target: string; // the id of the section this button scrolls to
  }

  // Mock "API" response: the 6 options, each pointing at its section below
  const freightOptions: FreightOption[] = [
    { id: 1, label: "Air freight", target: "air-freight" },
    { id: 2, label: "Sea freight", target: "sea-freight" },
    { id: 3, label: "Aviation freight", target: "aviation-support" },
    { id: 4, label: "Packing", target: "packing" },
    { id: 5, label: "Haulage", target: "haulage" },
    { id: 6, label: "Express courier service", target: "express-courier" },
  ];

  // Scrolls smoothly to a section. Each section has scroll-mt, so the sticky
  // navbar never covers the top of it. Reduced-motion users jump instantly.
  const scrollToSection = (id: string) => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  // Put this above the component (outside the return)
  const AIR_CAPABILITIES = [
    "Worldwide, cost-conscious door-to-door air freight",
    "End-to-end supply-chain coordination",
    "Direct door-to-airport air-freight options",
    "Consolidated shipments for better efficiency",
    "Consignment tracking and tracing",
  ];

  const AVIATION_CAPABILITIES = [
    // First row
    "We represent foreign airlines in all aviation support",
    "We provide flight operations from inception to final completion",
    "We provide flight clearance and handling cargo charter flights",
    // Second row
    "We provide and obtain over-flight and landing permits.",
    "We arrange and supply JET A1 and AVGAS to all types of aircraft.",
    "We assist in the payment of all airport fees and royalties.",
    // Third row
    "We supervise and monitor all ground handling equipments.",
    "We are also into freight forwarding both (Sea and Air) Worldwide.",
  ];

  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      // IMPORTANT: gsap.matchMedia() only runs the function below when at least
      // one of these conditions is true. "desktop" and "mobile" together cover
      // every possible screen width, so the animations always run: on phones,
      // tablets and desktops. (With only "desktop" and "reduceMotion", a phone
      // matched nothing, so nothing animated there at all.)
      // "desktop" is the same breakpoint as Tailwind's lg: (1024px).
      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023.98px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduceMotion } = context.conditions as Record<
            string,
            boolean
          >;

          // People who prefer reduced motion see the page with no animation
          if (reduceMotion && RESPECT_REDUCED_MOTION) return;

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

          // True when a part sits on the first screen of the page (past its trigger line
          // when the page is at the very top). Those parts are left alone when
          // ANIMATE_FIRST_SCREEN is false.
          // The position is measured from the top of the page, not from where the visitor
          // is scrolled right now, so arriving from a scrolled page changes nothing.
          const onScreenAtLoad = (el: Element, start: string) => {
            if (ANIMATE_FIRST_SCREEN) return false;
            const percent = Number(start.match(/(\d+)%/)?.[1] ?? 85) / 100;
            const topOfPage = el.getBoundingClientRect().top + window.scrollY;
            return topOfPage < window.innerHeight * percent;
          };

          q("[data-rv]").forEach((el) => {
            const name = el.dataset.rv ?? "";

            // Lemon stripes fade in when their section is scrolled to
            if (name === "fade") {
              const section = el.parentElement ?? el;
              if (onScreenAtLoad(section, "top 75%")) return;

              gsap.from(el, {
                opacity: 0,
                duration: 1.6,
                ease: "power2.out",
                scrollTrigger: trigger(section, "top 75%"),
              });
              return;
            }

            // Cargo picture drifts slowly while you scroll past (follows the scroll bar).
            // Runs on every screen size: a little more movement on desktop, a gentler
            // drift on phones and tablets. It only moves and scales (no repainting).
            if (name === "parallax") {
              const travel = desktop ? 5 : 3;
              const zoom = desktop ? 1.12 : 1.08;

              gsap.fromTo(
                el,
                { yPercent: -travel, scale: zoom },
                {
                  yPercent: travel,
                  scale: zoom,
                  force3D: true,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el.parentElement ?? el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5, // eases towards the scroll position
                  },
                },
              );
              return;
            }

            // Cargo box: a thin slit stretches across, then slides smoothly open.
            // The text appears one line after another as the box finishes opening.
            if (name === "open") {
              if (onScreenAtLoad(el, "top 80%")) return;

              const textEl = el.querySelector<HTMLElement>("[data-open-text]");
              const kids = textEl ? Array.from(textEl.children) : [];

              gsap
                .timeline({ scrollTrigger: trigger(el, "top 80%") })
                .fromTo(
                  el,
                  { clipPath: SLIT },
                  { clipPath: SLIT_WIDE, duration: 0.6, ease: "power2.inOut" },
                )
                .to(el, {
                  clipPath: OPEN,
                  duration: 1,
                  ease: "power2.inOut",
                  clearProps: "clipPath",
                })
                .fromTo(
                  kids,
                  { y: 40, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.12,
                    clearProps: "all",
                  },
                  "-=0.5",
                );
              return;
            }

            // Everything else: its own entrance from the EFFECTS list
            const effect = EFFECTS[name]?.(desktop);
            if (!effect) return;

            const start = effect.start ?? "top 85%";
            if (onScreenAtLoad(el, start)) return;

            gsap.fromTo(el, effect.from, {
              ...effect.to,
              clearProps: "all",
              scrollTrigger: trigger(el, start),
            });
          });

          // Children appear one after another (pills, cards)
          q("[data-stagger]").forEach((el) => {
            if (onScreenAtLoad(el, "top 90%")) return;

            const kids = Array.from(el.children);

            if (el.dataset.stagger === "random") {
              gsap.fromTo(
                kids,
                { y: 24, scale: 0.8, opacity: 0 },
                {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  stagger: { each: 0.08, from: "random" },
                  clearProps: "all",
                  scrollTrigger: trigger(el, "top 90%"),
                },
              );
              return;
            }

            // "pop": each one grows into place with a little overshoot
            gsap.fromTo(
              kids,
              { scale: 0.5, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.9,
                ease: "back.out(2.2)",
                stagger: 0.1,
                clearProps: "all",
                scrollTrigger: trigger(el, "top 90%"),
              },
            );
          });
        },
      );

      // Re-measure whenever something that changes the layout finishes loading, so every
      // trigger fires in the right place on every screen size: pictures, fonts, and the
      // window itself. Several loads close together cause only one re-measure.
      let alive = true;
      let timer = 0;
      const refresh = () => {
        if (!alive) return;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      };

      const images = Array.from(root.querySelectorAll("img"));
      images.forEach((img) => {
        if (!img.complete)
          img.addEventListener("load", refresh, { once: true });
      });

      // Fonts load late and change the text sizes, which moves everything below
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      // Turning the phone sideways changes the layout without always firing a resize
      window.addEventListener("orientationchange", refresh);
      // And once right after the page opens, after the scroll-to-top has happened
      refresh();

      return () => {
        alive = false;
        window.clearTimeout(timer);
        images.forEach((img) => img.removeEventListener("load", refresh));
        window.removeEventListener("load", refresh);
        window.removeEventListener("orientationchange", refresh);
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    <>
      {/* Centres the whole page and keeps it from stretching on wide screens.
          id="all-services": the Home page's "View all services" link scrolls here.
          scroll-mt keeps the sticky navbar from covering the top. */}
      <div
        ref={rootRef}
        id="all-services"
        className="mx-auto w-full max-w-[1656px] scroll-mt-16 px-4 sm:px-8 md:scroll-mt-20 lg:px-14 xl:px-16"
      >
        <div data-rv="slide-left-soft" className="flex gap-2.25 mt-6">
          <BsDot className="mt-1.5" />

          <h4 className="font-semibold text-[20px] text-[#085A3D]">
            Our expertise
          </h4>
        </div>

        <h1
          data-rv="blur-rise"
          className="font-medium text-4xl leading-tight text-[#123B2C] mt-4 sm:text-5xl lg:text-[62px]"
        >
          Explore our services.
        </h1>

        <div
          data-rv="line-left"
          className="border-[#E3EBE3] border mt-6 "
        ></div>

        {/* Each pill scrolls to its own section when clicked */}
        <div
          data-stagger="pop"
          className="flex flex-row gap-3 overflow-x-auto justify-start scrollbar-none [&::-webkit-scrollbar]:hidden py-5 mt-2"
        >
          {freightOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => scrollToSection(option.target)}
              className="flex shrink-0 cursor-pointer py-3 px-3.75 rounded-[999px] h-10 min-w-29.75 bg-[#E4ECDF] border-[#F5F9F4] items-center justify-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#085A3D]"
            >
              <span className="font-bold text-[#245942] text-[13.7px]">
                {option.label}
              </span>

              <GoArrowDown aria-hidden="true" className="text-[#245942]" />
            </button>
          ))}
        </div>

        <div
          data-rv="line-center"
          className="border-[#E3EBE3] border mt-2"
        ></div>

        {/* Section 1: Air freight (stacked on phones and tablets, two columns from 1024px) */}
        <div
          id="air-freight"
          className="relative mt-12 grid scroll-mt-24 md:scroll-mt-28 w-full max-w-[1528px] gap-8 border-b border-[#E4EBE4] py-8 lg:grid-cols-[minmax(0,655fr)_minmax(0,823fr)] lg:gap-x-[50px] lg:gap-y-[117.5px] lg:py-[50px]"
        >
          <div
            data-rv="wipe-left"
            className="relative h-72 w-full sm:h-96 lg:h-auto lg:min-h-[662.5px]"
          >
            <img
              src={Air}
              decoding="async"
              alt=""
              className="absolute inset-0 h-full w-full rounded-[20px] object-cover"
            />
          </div>

          {/* Text column: the stripes live inside it, so they never reach the image */}
          <div
            data-rv="skew-right"
            className="relative flex min-w-0 flex-col gap-y-3 lg:min-h-[662.5px]"
          >
            {/* Stripes at the top only: very faint on the left, a little more visible toward the right, fading downward */}
            <div
              data-rv="fade"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-8 h-72 bg-[repeating-linear-gradient(135deg,#E3F6D4_0_32px,transparent_32px_64px)] opacity-50 [-webkit-mask-composite:source-in] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,black,transparent),linear-gradient(to_right,transparent,black_75%)] lg:-top-[50px]"
            />

            <h5 className="relative mt-2 text-4xl font-normal leading-tight text-[#06472F] sm:text-5xl xl:text-[70px]">
              Air freight<span className="text-[#8DB89B]">.</span>
            </h5>

            <div className="relative flex flex-col mt-2">
              <p className="max-w-[823px] text-base font-medium text-[#637569] lg:text-lg xl:pr-12 xl:text-[20px] 2xl:pr-28">
                Wadoye Express Ltd arranges international air freight using
                flights operated by established cargo airlines. Its air-freight
                coordination is intended to help customers build efficient,
                flexible supply chains across global routes.
              </p>

              <p className="mt-2 max-w-[823px] text-base font-medium text-[#637569] lg:text-lg xl:pr-12 xl:text-[20px] 2xl:pr-28">
                With experience in worldwide air transport, the team considers
                each customer’s required transit time as well as the available
                collection and delivery arrangements. Routes and services are
                selected with particular attention to higher-risk trans-shipment
                points and to the balance between shipping cost and journey
                time.
              </p>

              <p className="mt-4 max-w-[823px] text-base font-medium text-[#637569] lg:text-lg xl:pr-12 xl:text-[20px] 2xl:pr-28">
                The company also emphasises its ability to secure the cargo
                capacity customers require, at the needed location and time.
              </p>
            </div>
            <div className="border-[#E3EBE3] border mt-2 lg:mt-auto"></div>

            {/* Capability cards: 3 on the first row, 2 on the second */}
            <div
              data-stagger="pop"
              className="relative mt-4 grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
            >
              {AIR_CAPABILITIES.map((item) => (
                <div
                  key={item}
                  className="flex h-full min-h-[48px] items-center rounded-lg border border-[#E2EDDB] bg-[#F5F9F2] px-[9px] py-2"
                >
                  <p className="text-[13px] font-bold leading-snug text-[#28523F]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stripes: only as wide as the image, directly under it.
      The first 13.4px of the pattern is clear, which cuts the top-left corner
      inward before the lemon starts. They sit on the container's bottom border. */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-8 w-full bg-[repeating-linear-gradient(135deg,transparent_0_13.4px,#F6FBEA_13.4px_47.4px,transparent_47.4px_67.9px)] [mask-image:linear-gradient(to_right,black,rgba(0,0,0,0.12))] lg:h-[50px] lg:w-[calc((100%_-_50px)_*_655_/_1478)]"
          />
        </div>

        {/* Section 2: Sea freight */}
        <div
          id="sea-freight"
          className="relative mt-12 grid scroll-mt-24 md:scroll-mt-28 lg:mt-34 w-full max-w-[1528px] gap-8 py-8 lg:grid-cols-[minmax(0,723fr)_minmax(0,655fr)] lg:items-center lg:gap-x-[50px] lg:py-[50px] lg:pr-[clamp(24px,6.5vw,100px)]"
        >
          {/* Lemon stripes, top right: strongest in the corner, fading left and down. Desktop only */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 hidden h-[310px] w-[47%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_26.5px,transparent_26.5px_60.4px,#F5FCE7_60.4px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] lg:block"
          />

          {/* Lemon stripes, bottom left: strongest in the corner, fading right and up */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 hidden h-[200px] w-[50%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_17.4px,transparent_17.4px_51.3px,#F5FCE7_51.3px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_0%_100%,black_40%,transparent_100%)] lg:block"
          />

          {/* Text column: vertically centred beside the image */}
          <div data-rv="swing-left" className="relative">
            <h4 className="text-4xl font-normal leading-[1.2] text-[#06472F] sm:text-5xl xl:text-[64px]">
              Sea freight<span className="text-[#8AB490]">.</span>
            </h4>

            <div className="mt-[21px] max-w-[711px] text-base font-medium leading-[31px] text-[#637569] xl:text-lg xl:leading-[31px]">
              <p>
                At Wadoye Express Ltd, we have comprehensive up to date first
                class vessel operators for all our sea freight services
                worldwide. Our strategy of cultivating long-term relationship
                with major shipping line operator means we can offer you
                regular, reliable links between all the world’s commercial
                centers.
              </p>
              <p className="mt-[15px]">
                At Wadoye Express Ltd, goods that do not fill a container are
                sent as consolidated shipment or less than Container Load (LCL)
                while goods that fill a container are sent as full container
                load (FCL). We also offer service on specialist vessels for
                consignments that are too large or not suitable for container
                transport. We can ensure that all your cargo is safe discharged
                from vessel due to the support of our personnel at all ports.
              </p>
            </div>
          </div>

          {/* Image: 655 x 662.5 at full width, keeping that shape as the screen shrinks */}
          <img
            data-rv="flip-y"
            src={sea}
            decoding="async"
            alt=""
            className="relative h-72 w-full rounded-[20px] object-cover max-lg:order-first shadow-[0_11px_27px_0_rgba(2,48,28,0.055)] sm:h-96 lg:aspect-[655/662.5] lg:h-auto"
          />
        </div>

        <div
          data-rv="line-right"
          className="border-[#E3EBE3] border mt-2 lg:mt-auto "
        ></div>

        {/* Section 3: Aviation support */}
        <div
          id="aviation-support"
          className="relative mt-12 grid scroll-mt-24 md:scroll-mt-28 lg:mt-22 w-full max-w-[1528px] gap-8 border-b border-[#E4EBE4] py-8 lg:grid-cols-[minmax(0,655fr)_minmax(0,823fr)] lg:gap-x-[50px] lg:py-[50px]"
        >
          {/* Image frame: does the rounding and shadow, and hides the empty space in the export */}
          <div
            data-rv="wipe-up"
            className="relative h-72 w-full overflow-hidden rounded-[20px] shadow-[0_11px_27px_0_rgba(2,48,28,0.055)] sm:h-96 lg:h-auto lg:min-h-[750px]"
          >
            <img
              src={Aviation}
              decoding="async"
              alt=""
              className="absolute left-[-4.12%] top-[-2.42%] h-[108.15%] w-[108.24%] max-w-none object-cover"
            />
          </div>

          {/* Text column: as tall as the image, with its content centred beside it */}
          <div
            data-rv="fall-in"
            className="relative flex min-w-0 flex-col lg:min-h-[750px] lg:justify-center"
          >
            {/* Stripes at the top only: very faint on the left, a little more visible toward the right, fading downward */}
            <div
              data-rv="fade"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-8 h-72 bg-[repeating-linear-gradient(135deg,#E3F6D4_0_32px,transparent_32px_64px)] opacity-50 [-webkit-mask-composite:source-in] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,black,transparent),linear-gradient(to_right,transparent,black_75%)] lg:-top-[50px]"
            />

            <h5 className="relative text-4xl font-normal leading-[1.2] text-[#06472F] sm:text-5xl xl:text-[70px]">
              Aviation support<span className="text-[#8DB89B]">.</span>
            </h5>
            {/* @container lets the text size follow the width of this column */}
            <div className="@container relative mt-6 w-full max-w-[823px]">
              <p className="text-base font-medium text-[#637569] lg:text-lg lg:leading-[31px] xl:whitespace-nowrap xl:text-[length:min(18px,2.18cqw)] xl:leading-[1.72]">
                We are an Independent Aviation Organisation in Nigeria,
                operating ground handling and <br className="hidden xl:block" />
                aviation support to both private and corporate foreign airlines.
                Our main objective in <br className="hidden xl:block" />
                Aviation industry is to satisfy our clients completely by
                providing the best services with{" "}
                <br className="hidden xl:block" />
                affordable prices.We have well experienced personnel, who have
                worked in various airlines <br className="hidden xl:block" />
                and aviation industry for many years with good relationship
                around the globe.
              </p>
            </div>
            <div className="relative mt-5 border-t border-[#E3EBE3]" />

            <h6 className="relative mt-6 text-[13px] font-bold leading-5 text-[#2C6749]">
              Our Services are listed below:
            </h6>

            {/* Capability cards: 3, then 3, then 2, all the same height */}
            <div
              data-stagger="random"
              className="relative mt-3 grid max-w-[823px] auto-rows-fr grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3"
            >
              {AVIATION_CAPABILITIES.map((item) => (
                <div
                  key={item}
                  className="flex h-full min-h-[48px] items-center rounded-lg border border-[#E2EDDB] bg-[#F5F9F2] px-[9px] py-2"
                >
                  <p className="text-xs font-bold leading-4 text-[#28523F]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stripes: cut off in a straight line at the image's left side,
      running from the bottom of the image down to the underline */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-8 w-full bg-[repeating-linear-gradient(135deg,transparent_0_15px,#F3F9EA_15px_53px,transparent_53px_76px)] [mask-image:linear-gradient(to_right,black,rgba(0,0,0,0.3))] lg:h-[50px] lg:w-[calc((100%_-_50px)_*_655_/_1478)]"
          />
        </div>

        {/* Section 4: Packing */}
        <div
          id="packing"
          className="relative mt-12 grid scroll-mt-24 md:scroll-mt-28 lg:mt-34 w-full max-w-[1528px] gap-8 py-8 lg:grid-cols-[minmax(0,723fr)_minmax(0,655fr)] lg:items-center lg:gap-x-[50px] lg:py-[50px] lg:pr-[clamp(24px,6.5vw,100px)]"
        >
          {/* Lemon stripes, top right: strongest in the corner, fading left and down. Desktop only */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 hidden h-[310px] w-[47%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_26.5px,transparent_26.5px_60.4px,#F5FCE7_60.4px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] lg:block"
          />

          {/* Lemon stripes, bottom left: strongest in the corner, fading right and up */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 hidden h-[200px] w-[50%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_17.4px,transparent_17.4px_51.3px,#F5FCE7_51.3px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_0%_100%,black_40%,transparent_100%)] lg:block"
          />

          {/* Text column: vertically centred beside the image */}
          <div data-rv="zoom-focus" className="relative">
            <h4 className="text-4xl font-normal leading-[1.2] text-[#06472F] sm:text-5xl xl:text-[64px]">
              Packing<span className="text-[#8AB490]">.</span>
            </h4>

            <div className="mt-[21px] flex max-w-[711px] flex-col gap-y-[31px] text-base font-medium leading-[31px] text-[#637569] xl:text-lg xl:leading-[31px]">
              <p>
                At Wadoye Express Ltd we provide complete crating and quality
                packing that <br className="hidden min-[1600px]:block" />
                gives your valuable goods the best possible protection during
                transit.
              </p>

              <p>
                We have experienced staff, all highly trained and licensed to
                pack dangerous <br className="hidden min-[1600px]:block" />
                goods.
              </p>
            </div>
          </div>

          {/* Image: 655 x 662.5 at full width, keeping that shape as the screen shrinks */}
          <img
            data-rv="tilt-in"
            src={packing}
            decoding="async"
            alt=""
            className="relative h-72 w-full rounded-[20px] object-cover max-lg:order-first shadow-[0_11px_27px_0_rgba(2,48,28,0.055)] sm:h-96 lg:aspect-[655/662.5] lg:h-auto"
          />
        </div>

        <div
          data-rv="line-left"
          className="border-[#E3EBE3] border mt-2 lg:mt-auto"
        ></div>

        {/* Section 5: Haulage */}
        <div
          id="haulage"
          className="relative mt-12 grid scroll-mt-24 md:scroll-mt-28 lg:mt-22 w-full max-w-[1528px] gap-8 border-b border-[#E4EBE4] py-8 lg:grid-cols-[minmax(0,655fr)_minmax(0,823fr)] lg:gap-x-[50px] lg:py-[50px]"
        >
          {/* Image frame: does the rounding and shadow, and hides the empty space in the export */}
          <div
            data-rv="wipe-center"
            className="relative h-72 w-full overflow-hidden rounded-[20px] shadow-[0_11px_27px_0_rgba(2,48,28,0.055)] sm:h-96 lg:h-auto lg:min-h-[750px]"
          >
            <img
              src={Aviation}
              decoding="async"
              alt=""
              className="absolute left-[-4.12%] top-[-2.42%] h-[108.15%] w-[108.24%] max-w-none object-cover"
            />
          </div>

          {/* Text column: as tall as the image, with its content centred beside it */}
          <div
            data-rv="bounce-right"
            className="relative flex min-w-0 flex-col lg:min-h-[750px] lg:justify-center"
          >
            {/* Stripes at the top only: very faint on the left, a little more visible toward the right, fading downward */}
            <div
              data-rv="fade"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-8 h-72 bg-[repeating-linear-gradient(135deg,#E3F6D4_0_32px,transparent_32px_64px)] opacity-50 [-webkit-mask-composite:source-in] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,black,transparent),linear-gradient(to_right,transparent,black_75%)] lg:-top-[50px]"
            />

            <h5 className="relative text-4xl font-normal leading-[1.2] text-[#06472F] sm:text-5xl xl:text-[70px]">
              Haulage<span className="text-[#8DB89B]">.</span>
            </h5>
            {/* @container lets the text size follow the width of this column */}
            <div className="@container w-full max-w-[711px]">
              <div className="flex flex-col gap-y-[31px] text-base font-medium leading-[31px] text-[#637569] xl:whitespace-nowrap xl:text-[length:min(18px,2.45cqw)] xl:leading-[1.72]">
                <p>
                  At Wadoye Express Ltd, we also engage in large movement of
                  inland goods <br className="hidden xl:block" />
                  from supplier to destination at affordable rate within a
                  designated time.
                </p>

                <p>
                  We have modern trucks all around with communication technology{" "}
                  <br className="hidden xl:block" />
                  system that give us upper hand to monitor our entire drivers
                  at all time.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom stripes: cut off in a straight line at the image's left side,
      running from the bottom of the image down to the underline */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-8 w-full bg-[repeating-linear-gradient(135deg,transparent_0_15px,#F3F9EA_15px_53px,transparent_53px_76px)] [mask-image:linear-gradient(to_right,black,rgba(0,0,0,0.3))] lg:h-[50px] lg:w-[calc((100%_-_50px)_*_655_/_1478)]"
          />
        </div>

        <div data-rv="line-center" className="border-[#E3EBE3] border "></div>

        {/* Section 6: Express courier service */}
        <div
          id="express-courier"
          className="relative mt-12 grid scroll-mt-24 md:scroll-mt-28 lg:mt-34 w-full max-w-[1528px] gap-8 py-8 lg:grid-cols-[minmax(0,723fr)_minmax(0,655fr)] lg:items-center lg:gap-x-[50px] lg:py-[50px] lg:pr-[clamp(24px,6.5vw,100px)]"
        >
          {/* Lemon stripes, top right: strongest in the corner, fading left and down. Desktop only */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 hidden h-[310px] w-[47%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_26.5px,transparent_26.5px_60.4px,#F5FCE7_60.4px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] lg:block"
          />

          {/* Lemon stripes, bottom left: strongest in the corner, fading right and up */}
          <div
            data-rv="fade"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 hidden h-[200px] w-[50%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_17.4px,transparent_17.4px_51.3px,#F5FCE7_51.3px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_0%_100%,black_40%,transparent_100%)] lg:block"
          />

          {/* Text column: vertically centred beside the image */}
          <div data-rv="rise-skew" className="relative -mt-24">
            <h4 className="text-4xl font-normal leading-[1.2] text-[#06472F] sm:text-5xl xl:text-[64px]">
              Express courier service<span className="text-[#8AB490]">.</span>
            </h4>

            <div className="mt-[21px] max-w-[711px] text-base font-medium leading-[31px] text-[#637569] xl:text-lg xl:leading-[31px]">
              {/* @container lets the text size follow the width of this column */}
              <div className="@container w-full max-w-[711px]">
                <div className="flex flex-col gap-y-[31px] text-base font-medium leading-[31px] text-[#637569] xl:whitespace-nowrap xl:text-[length:min(18px,2.45cqw)] xl:leading-[1.72]">
                  <p>
                    This involves an urgent distribution of dutiable or non
                    dutiable items up to 50% <br className="hidden xl:block" />
                    per package (document / parcel) to final destination within
                    a specific period of <br className="hidden xl:block" />
                    time.
                  </p>

                  <p>
                    Finally, as you can see from the above list of services,
                    Wadoye Express Ltd is a <br className="hidden xl:block" />
                    one-stop-shop, we Endeavour at all times to cover your
                    requirement. All these <br className="hidden xl:block" />
                    services are supported by experienced staff trained in the
                    Wadoye way.
                  </p>

                  <p>
                    The remarkable achievements of Wadoye Express Ltd has been
                    the result of the <br className="hidden xl:block" />
                    consistent delivery of exceptionally high standards of
                    services, and it is <br className="hidden xl:block" />
                    appreciated that critical to future success is the
                    continually development and{" "}
                    <br className="hidden xl:block" />
                    support of customer-focused staff.
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex h-[54px] w-[149px] shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border border-[#BAF1A2] bg-[#BAF1A2] text-[20px] font-semibold leading-none text-[#073D29] mt-10"
            >
              Read more
            </button>
          </div>

          {/* Image: 655 x 662.5 at full width, keeping that shape as the screen shrinks */}
          <img
            data-rv="flip-x"
            src={ex}
            decoding="async"
            alt=""
            className="relative h-72 w-full rounded-[20px] object-cover max-lg:order-first shadow-[0_11px_27px_0_rgba(2,48,28,0.055)] sm:h-96 lg:aspect-[655/662.5] lg:h-auto"
          />
        </div>

        <div
          data-rv="line-right"
          className="border-[#E3EBE3] border mt-2 lg:mt-auto "
        ></div>
        <div className="relative isolate mt-16 border border-[#F3F5F1] px-4 py-20 sm:p-8 md:p-12 lg:p-[100px]">
          {/* Grey background: stretches from the left edge of the screen to the right edge,
      behind everything. The box below is not affected by it. */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[#F3F5F1]"
          />

          {/* This box opens like a slit sliding apart when you scroll to it */}
          <div
            data-rv="open"
            className="relative mt-0 flex min-h-[26rem] w-full items-center overflow-hidden rounded-[20px] sm:min-h-[28rem] lg:mt-18 lg:min-h-[36rem]"
          >
            {/* The cargo image fills the whole box, behind the text */}
            <img
              data-rv="parallax"
              src={cargo}
              decoding="async"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark green overlay so the text stays readable on any part of the image */}
            <div className="absolute inset-0 bg-[#00221B]/60" />

            {/* Text sits on top of the image */}
            <div
              data-open-text
              className="relative flex w-full flex-col items-center justify-center px-4 py-10 text-white sm:px-10 sm:py-12 lg:px-16"
            >
              <div className="flex items-center justify-center gap-2.25">
                <RxDotFilled className="shrink-0" />
                <h5 className="text-base font-semibold text-[#B4E9BE] sm:text-lg lg:text-[20px]">
                  Get in touch
                </h5>
              </div>

              <h3 className="mt-4 max-w-[760px] text-center text-[1.75rem] font-normal leading-[1.2] sm:text-4xl md:text-5xl lg:text-[66px]">
                Let’s move your cargo forward.
              </h3>

              <p className="mt-4 max-w-xl text-center text-sm font-medium leading-normal text-[#D0E5D7] sm:text-base lg:mt-6 lg:text-[20px]">
                Connect with Wadoye Express for reliable freight and logistics
                solutions tailored to your shipping needs.
              </p>

              <div className="mt-6 flex h-11 w-40 items-center justify-center gap-3 rounded-[3px] border bg-[#BAF1A2] px-4 text-[#073D29] sm:mt-8 sm:h-12 sm:w-44 lg:h-13.5 lg:w-48 lg:gap-5.5 lg:px-6.25">
                <button className="text-base font-semibold sm:text-lg lg:text-[20px]">
                  Contact Us
                </button>

                <IoIosArrowRoundForward />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
