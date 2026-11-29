import { useRef } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { GoClock } from "react-icons/go";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const TopBar = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Skip the animation for people who prefer reduced motion
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      // 1. The green bar slides in from the top
      tl.from(barRef.current, {
        yPercent: -100,
        duration: 1.2,
        clearProps: "transform",
      })
        // 2. Phone numbers slide in from the left
        .from(
          ".bar-left",
          {
            x: -80,
            opacity: 0,
            duration: 1.4,
            clearProps: "transform,opacity",
          },
          "-=0.5",
        )
        // 3. Opening hours slide in from the right, at the same time
        .from(
          ".bar-right",
          { x: 80, opacity: 0, duration: 1.4, clearProps: "transform,opacity" },
          "<",
        );
    },
    { scope: barRef },
  );

  return (
    <>
      {/* Outer bar: full-width green background; overflow-hidden stops the
          sideways slide from causing a horizontal scrollbar */}
      <div ref={barRef} className="w-full overflow-hidden bg-[#053724]">
        {/* Inner wrapper: a single row at every size */}
        <div className="flex min-h-9 w-full flex-row items-center justify-center px-3 py-2 sm:px-8 md:justify-between lg:px-14 xl:px-20 3xl:px-18">
          {/* Phone numbers: one row above 320px, stacked in a column at 320px and below.
              max-[320px]: applies only when the screen is 320px wide or narrower. */}
          <div className="bar-left flex flex-nowrap items-center justify-center gap-2 text-[clamp(8px,2.6vw,12px)] text-white sm:gap-3 sm:text-[12px] 3xl:text-[14px] max-[320px]:flex-col max-[320px]:gap-1 max-[320px]:text-[12px]">
            <div className="flex items-center gap-1 sm:gap-2">
              <FaPhoneAlt className="shrink-0" />
              <p className="semantic-link whitespace-nowrap font-medium">
                {" "}
                <span className="font-normal">Nigeria:</span>+234 805 727 5102
              </p>
            </div>

            {/* Divider is hidden when the numbers are stacked */}
            <p className="opacity-60 max-[320px]:hidden" aria-hidden="true">
              |
            </p>

            <div className="flex items-center gap-1 sm:gap-2">
              <FaPhoneAlt className="shrink-0" />
              <p className="semantic-link whitespace-nowrap">
                UK: +44 0208 090 8422
              </p>
            </div>
          </div>

          {/* Opening hours: hidden on phones, shown from tablet (768px) up */}
          <div className="bar-right hidden items-center gap-3 text-white md:flex">
            <GoClock className="shrink-0" />

            <p className="degular-text-demo whitespace-nowrap font-medium text-[12px] 3xl:text-[14px]">
              {" "}
              <span className="font-normal">Monday</span> to Friday, 09:00 AM to
              06:00 PM
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TopBar;
