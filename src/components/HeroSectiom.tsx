import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { IoMdArrowForward } from "react-icons/io";

// Images: now used as the poster, the frame shown while a video loads,
// and inside the About puzzle pieces
import servicesBg from "../assets/background.webp";
import homeBg from "../assets/home background.webp";
import aboutBg from "../assets/About Us.webp";

// Videos: these replace the images once they load
import servicesVideo from "../assets/services.mp4";
import homeVideo from "../assets/home.mp4";
import aboutVideo from "../assets/about.mp4";

gsap.registerPlugin(useGSAP);

export type HeroVariant = "home" | "services" | "about";

type HeroContent = {
  animation: "none" | "splash" | "puzzle";
  image: string; // poster frame + puzzle pieces
  video: string; // plays in place of the image
  imagePosition: string; // Tailwind class: which part of the picture stays visible
  title: ReactNode;
  text?: ReactNode; // optional paragraph under the heading
  button?: { to: string; label: string }; // optional button under the text
};

const HEROES: Record<HeroVariant, HeroContent> = {
  home: {
    animation: "none",
    image: homeBg,
    video: homeVideo,
    imagePosition: "object-center",
    title: (
      <>
        Global freight
        <br />
        forwarder and
        <br />
        logistics provider.
      </>
    ),
    text: <>We deliver safely and intact.</>,
    button: { to: "/services", label: "Explore our services" },
  },

  // Your current design, unchanged
  services: {
    animation: "splash",
    image: servicesBg,
    video: servicesVideo,
    imagePosition: "object-right",
    title: (
      <>
        Our freight and
        <br className="hidden md:block" /> logistics services.
      </>
    ),
    text: (
      <>
        From air and sea freight to aviation support, packing,
        <br className="hidden md:block" /> haulage and express courier services.
      </>
    ),
  },

  about: {
    animation: "puzzle",
    image: aboutBg,
    video: aboutVideo,
    imagePosition: "object-center",
    title: "About us",
  },
};

// Where the "water" hits the wall (x% y%), shared by the splash and the droplets
const IMPACT = { x: 50, y: 35 };

// Splash speed: 1 = base speed. Raise it to speed up, lower it to slow down.
const SPEED = 1.35;

// Home text height: bigger bottom padding = text sits higher (try pb-16 to pb-40)
const HOME_TEXT_LIFT = "pb-8";

// About "puzzle" settings
const PUZZLE_COLS = 5;
const PUZZLE_ROWS = 4;
const PUZZLE_DURATION = 1.2; // seconds each piece travels: raise = slower
const PUZZLE_GAP = 0.15; // seconds between one piece and the next

// Heading size and weight
const TITLE_STYLE =
  "text-[clamp(1.75rem,9vw,2.75rem)] font-normal leading-[1.2] sm:text-5xl lg:text-6xl xl:text-[80px]";

// About us heading: 120px on screens 1280px and wider, smaller below that
const ABOUT_TITLE_STYLE =
  "text-[clamp(2.5rem,12vw,3.5rem)] font-semibold leading-[1.2] sm:text-7xl lg:text-8xl xl:text-[120px]";

// Remembers which pages have already animated, even after a refresh.
// sessionStorage: forgotten when the browser tab is closed.
// To remember it for good, change both "sessionStorage" below to "localStorage".
const playedKey = (variant: HeroVariant) => `hero-played-${variant}`;

const hasPlayed = (variant: HeroVariant) => {
  try {
    return sessionStorage.getItem(playedKey(variant)) === "yes";
  } catch {
    return false; // storage is blocked: just play the animation
  }
};

const markPlayed = (variant: HeroVariant) => {
  try {
    sessionStorage.setItem(playedKey(variant), "yes");
  } catch {
    // storage is blocked: nothing to remember
  }
};

// Droplet count by screen width: phones / tablets / desktops
const getDropCount = () => {
  const w = window.innerWidth;
  if (w >= 1024) return 160;
  if (w >= 768) return 90;
  return 36;
};

// Services: water splash, droplets, text floating into focus
const playSplash = (hero: HTMLDivElement) => {
  const drops = gsap.utils.toArray<HTMLElement>(".hero-drop");
  gsap.set(drops, { x: 0, y: 0, scale: 0, opacity: 0 });

  // Drops travel in proportion to the hero's width, so bigger screens get a wider splash
  const width = hero.offsetWidth;
  const minReach = width * 0.05;
  const maxReach = width * 0.3;

  const tl = gsap.timeline();
  tl.timeScale(SPEED);

  // 1. The splash: the picture spreads out from the impact point
  tl.fromTo(
    ".hero-bg",
    { clipPath: `circle(0% at ${IMPACT.x}% ${IMPACT.y}%)` },
    {
      clipPath: `circle(140% at ${IMPACT.x}% ${IMPACT.y}%)`,
      duration: 4,
      ease: "power2.out",
      clearProps: "clipPath",
    },
    0,
  )
    // 2. The picture settles back gently from slightly zoomed
    .from(".hero-img", { scale: 1.2, duration: 6, ease: "power2.out" }, 0);

  // 3. Droplets drift out from the impact point, then sink and fade.
  // All of them launch within about 2 seconds, however many there are.
  drops.forEach((el, i) => {
    const rad = (gsap.utils.random(-175, -5) * Math.PI) / 180;
    const dist = gsap.utils.random(minReach, maxReach);
    tl.to(
      el,
      {
        keyframes: [
          {
            x: Math.cos(rad) * dist,
            y: Math.sin(rad) * dist,
            scale: gsap.utils.random(0.5, 1.4),
            opacity: 1,
            duration: 1.6,
            ease: "sine.out",
          },
          {
            x: `+=${gsap.utils.random(-25, 25)}`,
            y: `+=${gsap.utils.random(120, 300)}`,
            opacity: 0,
            duration: 2.6,
            ease: "sine.in",
          },
        ],
      },
      0.2 + (i / drops.length) * 2,
    );
  });

  // 4. The text floats down and comes into focus, one block after another
  tl.from(
    ".hero-text",
    {
      y: -40,
      opacity: 0,
      filter: "blur(6px)",
      duration: 2.4,
      ease: "power2.out",
      stagger: 0.5,
      clearProps: "transform,opacity,filter",
    },
    1.2,
  );
};

// About: the picture is put together from scattered pieces, one by one
const playPuzzle = (hero: HTMLDivElement) => {
  const whole = hero.querySelector(".hero-bg");
  const puzzle = hero.querySelector(".hero-puzzle");
  const pieces = gsap.utils.toArray<HTMLElement>(".hero-piece", hero);
  const { offsetWidth: width, offsetHeight: height } = hero;

  // Show the broken pieces instead of the whole picture
  gsap.set(whole, { autoAlpha: 0 });
  gsap.set(puzzle, { autoAlpha: 1 });

  // Time at which the last piece lands
  const finished = PUZZLE_DURATION + PUZZLE_GAP * (pieces.length - 1);

  gsap.from(pieces, {
    x: () => gsap.utils.random(-0.5, 0.5) * width,
    y: () => gsap.utils.random(-0.6, 0.6) * height,
    rotation: () => gsap.utils.random(-60, 60),
    scale: 0.7, // smaller while loose, so each piece is easy to see
    opacity: 0,
    duration: PUZZLE_DURATION,
    ease: "power3.out",
    stagger: { each: PUZZLE_GAP, from: "random" },
    // Complete: swap back to the real picture (the video), so no seams are left
    onComplete: () => {
      gsap.set(whole, { autoAlpha: 1 });
      gsap.set(puzzle, { autoAlpha: 0 });
    },
  });

  // The text appears as the last pieces fall into place
  gsap.from(".hero-text", {
    y: 24,
    opacity: 0,
    duration: 0.8,
    delay: finished - 0.6,
    stagger: 0.2,
    clearProps: "transform,opacity",
  });
};

const Hero = ({
  variant,
  animation,
  image,
  video,
  imagePosition,
  title,
  text,
  button,
}: HeroContent & { variant: HeroVariant }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [dropCount] = useState(getDropCount);
  const isHome = variant === "home";
  const isSplash = animation === "splash";
  const isPuzzle = animation === "puzzle";

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      // Skip the animation for people who prefer reduced motion
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Already seen in this tab: show the finished hero without animating
      if (hasPlayed(variant)) return;

      if (animation === "none") return;

      if (isPuzzle) playPuzzle(hero);
      else playSplash(hero);

      // Remember it shortly after it starts. The short delay stops React's
      // StrictMode double run (in development) from cancelling the first play.
      gsap.delayedCall(0.1, () => markPlayed(variant));
    },
    { scope: heroRef },
  );

  // The picture and its overlays.
  // useVideo = true: the real background, which plays the video.
  // useVideo = false: the still image, used for the 20 puzzle pieces
  // (20 videos playing at once would make the page stutter).
  const renderPicture = (useVideo: boolean) => (
    <>
      {useVideo ? (
        <video
          src={video}
          poster={image}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className={`hero-img absolute inset-0 h-full w-full object-cover ${imagePosition}`}
        />
      ) : (
        <img
          src={image}
          alt=""
          className={`hero-img absolute inset-0 h-full w-full object-cover ${imagePosition}`}
        />
      )}

      {/* Green overlays: Services only. Home and About show the plain picture */}
      {variant === "services" && (
        <>
          {/* Phones and small tablets: even dark green overlay, because the text
              spans the full width and needs contrast everywhere */}
          <div className="absolute inset-0 bg-[#00221B]/65 md:hidden" />

          {/* Tablets and up: Figma gradient, 4 green stops fading from 91% to 10% opacity */}
          <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(0,34,27,0.91),rgba(0,33,27,0.77),rgba(0,37,32,0.34),rgba(0,38,33,0.1))] md:block" />
        </>
      )}
    </>
  );

  return (
    <div
      ref={heroRef}
      className={`relative flex min-h-[clamp(24rem,45vw,46rem)] items-center overflow-hidden ${
        // About: dark green shows behind the loose puzzle pieces
        isPuzzle ? "bg-[#00221B]" : ""
      }`}
    >
      {/* Background group: the video and its overlays move together */}
      <div className="hero-bg absolute inset-0">{renderPicture(true)}</div>

      {/* Puzzle pieces: About only, visible just while the puzzle is being fixed.
          Each piece is a full copy of the background, cut down to one rectangle */}
      {isPuzzle && (
        <div
          aria-hidden="true"
          className="hero-puzzle invisible absolute inset-0"
        >
          {Array.from({ length: PUZZLE_COLS * PUZZLE_ROWS }).map((_, i) => {
            const col = i % PUZZLE_COLS;
            const row = Math.floor(i / PUZZLE_COLS);
            const w = 100 / PUZZLE_COLS;
            const h = 100 / PUZZLE_ROWS;

            return (
              <div
                key={i}
                className="hero-piece absolute inset-0"
                style={{
                  clipPath: `inset(${row * h}% ${100 - (col + 1) * w}% ${100 - (row + 1) * h}% ${col * w}%)`,
                  transformOrigin: `${(col + 0.5) * w}% ${(row + 0.5) * h}%`,
                }}
              >
                {renderPicture(false)}
              </div>
            );
          })}
        </div>
      )}

      {/* Droplets: only for the splash, invisible until the animation starts */}
      {isSplash && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{ left: `${IMPACT.x}%`, top: `${IMPACT.y}%` }}
        >
          {Array.from({ length: dropCount }).map((_, i) => (
            <span
              key={i}
              className="hero-drop absolute rounded-full bg-white/70 opacity-0"
              style={{ width: 4 + ((i * 7) % 11), height: 4 + ((i * 7) % 11) }}
            />
          ))}
        </div>
      )}

      <div
        className={`relative w-full px-4 pt-20 text-white sm:px-8 lg:px-14 xl:px-20 3xl:px-18 ${
          isHome ? HOME_TEXT_LIFT : "pb-10 md:pb-0"
        }`}
      >
        {/* clamp: 28px on a 320px phone, growing smoothly to 44px */}
        <h1
          className={`hero-text ${variant === "about" ? ABOUT_TITLE_STYLE : TITLE_STYLE}`}
        >
          {title}
        </h1>

        {text && (
          <p className="hero-text mt-4 max-w-md text-sm font-medium leading-normal sm:text-base md:mt-8 md:max-w-none lg:text-lg">
            {text}
          </p>
        )}

        {/* Optional button */}
        {button && (
          <div className="hero-text mt-6 md:mt-10">
            <Link
              to={button.to}
              className="inline-flex h-9 items-center gap-3 rounded-[3px] bg-[#BBF3A4] px-4 text-[11px] font-bold text-[#053724] transition-colors hover:bg-white sm:h-11 sm:gap-4 sm:px-5 sm:text-xs lg:h-12 lg:gap-6 lg:px-6 xl:h-14 xl:text-sm"
            >
              {button.label}
              <IoMdArrowForward aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

// key={variant} gives each page a fresh hero
const HeroSectiom = ({ variant = "services" }: { variant?: HeroVariant }) => (
  <Hero key={variant} variant={variant} {...HEROES[variant]} />
);

export default HeroSectiom;
