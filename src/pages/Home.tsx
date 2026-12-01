import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TbHeadsetFilled } from "react-icons/tb";
import email from "../assets/contact email.svg";
import phone from "../assets/contact phone.svg";
import clock from "../assets/hours.svg";
import form from "../assets/form.svg";
import {
  IoIosArrowRoundForward,
  IoMdCheckmarkCircle,
  IoMdClose,
} from "react-icons/io";
import contact from "../assets/contact us.png";
import { SlLocationPin } from "react-icons/sl";
import nigeria from "../assets/nigeria  map2.svg";
import uk from "../assets/uk map.svg";
import warehouse from "../assets/warehouse map.svg";
import { RxArrowTopRight } from "react-icons/rx";
import flag from "../assets/nigeria flag.svg";
import ukk from "../assets/ukk.svg";

gsap.registerPlugin(useGSAP, ScrollTrigger);
// Stops phones re-measuring (and jumping) when the address bar shows or hides
ScrollTrigger.config({ ignoreMobileResize: true });

// ---------------------------------------------------------------------------
// SCROLL ANIMATIONS (all screen sizes)
// An element marked data-anim="name" enters using ANIMATIONS["name"] below, when
// it reaches the screen. Each element has its own trigger, so on phones, where
// things are stacked, nothing animates while it is still out of sight.
// Only movement, size, fading and clipping are used (no blur), to stay smooth.
// ---------------------------------------------------------------------------
// End shapes for the two wipe effects (they must match the shape of their start)
const OPEN = "inset(0% 0% 0% 0%)";
const OPEN_ROUNDED = "inset(0% 0% 0% 0% round 24px)";

const ANIMATIONS: Record<string, gsap.TweenVars> = {
  // Contact information card
  "info-card": { clipPath: "inset(0% 0% 100% 0% round 24px)", duration: 1.2 },
  "info-label": { x: -50, opacity: 0, delay: 0.3 },
  "info-title": {
    scale: 0.6,
    opacity: 0,
    transformOrigin: "left center",
    ease: "back.out(2)",
    delay: 0.4,
  },
  "item-email": { x: -70, opacity: 0, delay: 0.5 },
  "item-nigeria": { y: 60, opacity: 0, delay: 0.6 },
  "item-uk": { scale: 0.7, opacity: 0, ease: "back.out(1.7)", delay: 0.7 },
  "item-hours": {
    rotationX: -90,
    transformPerspective: 700,
    transformOrigin: "center top",
    opacity: 0,
    delay: 0.8,
  },

  // Enquiry form
  "form-card": { y: 90, opacity: 0 },
  "form-label": { y: -30, opacity: 0, ease: "bounce.out", delay: 0.2 },
  "form-title": { clipPath: "inset(0% 100% 0% 0%)", duration: 1.1, delay: 0.3 },
  "form-name": { x: -50, opacity: 0 },
  "form-email": { x: 50, opacity: 0, delay: 0.15 },
  "form-message": { scaleY: 0, opacity: 0, transformOrigin: "center top" },
  "form-button": { y: 40, scale: 0.7, opacity: 0, ease: "elastic.out(1, 0.5)" },
  "form-note": { x: 40, opacity: 0, delay: 0.25 },

  // Offices
  "office-label": { y: -60, opacity: 0, ease: "bounce.out" },
  "office-title": { y: 60, skewY: 6, opacity: 0 },
  "office-countries": { x: 70, opacity: 0, delay: 0.2 },
  "card-nigeria": {
    x: -80,
    rotation: -6,
    transformOrigin: "left bottom",
    opacity: 0,
  },
  "card-uk": { y: 100, scale: 0.9, opacity: 0, delay: 0.15 },
  "card-warehouse": {
    x: 80,
    rotation: 6,
    transformOrigin: "right bottom",
    opacity: 0,
    delay: 0.3,
  },
  "flag-nigeria": { rotation: -360, scale: 0, duration: 1.1, delay: 0.3 },
  "flag-uk": { y: -40, opacity: 0, ease: "bounce.out", delay: 0.4 },
  "flag-warehouse": { rotationY: 180, opacity: 0, delay: 0.5 },
  "map-button-nigeria": { x: -40, opacity: 0, delay: 0.2 },
  "map-button-uk": { scale: 0, ease: "back.out(2.5)", delay: 0.35 },
  "map-button-warehouse": { y: 30, opacity: 0, delay: 0.5 },
};

// Order matches the contact items and the office cards
const ITEM_ANIMS = ["item-email", "item-nigeria", "item-uk", "item-hours"];
const CARD_ANIMS = ["card-nigeria", "card-uk", "card-warehouse"];
const FLAG_ANIMS = ["flag-nigeria", "flag-uk", "flag-warehouse"];
const BUTTON_ANIMS = [
  "map-button-nigeria",
  "map-button-uk",
  "map-button-warehouse",
];

interface ContactLine {
  label?: string; // small caption above the value, e.g. "Admin Office"
  value: string;
}

interface ContactInfo {
  id: number;
  title: string;
  icon: string;
  lines: ContactLine[];
}

// Mock "API" response: the 4 contact items
const contactInfo: ContactInfo[] = [
  {
    id: 1,
    title: "Email",
    icon: email,
    lines: [{ value: "info@wadoye.com" }],
  },
  {
    id: 2,
    title: "Nigeria",
    icon: phone,
    lines: [
      { label: "Admin Office", value: "+234 805 727 5102" },
      { label: "Logistics Office", value: "+234 805 727 5104" },
    ],
  },
  {
    id: 3,
    title: "United Kingdom",
    icon: phone,
    lines: [{ value: "+44 0208 090 8422" }],
  },
  {
    id: 4,
    title: "Working hours",
    icon: clock,
    lines: [{ value: "Monday to Friday" }, { value: "09:00 AM - 06:00 PM" }],
  },
];

interface OfficeCard {
  id: number;
  name: string;
  address: string;
  image: string;
  flag: string;
}

// Mock "API" response: the 3 offices
const offices: OfficeCard[] = [
  {
    id: 1,
    name: "Nigeria office",
    address:
      "Wadoye Nigeria Ltd, Haruna House, KM 9, Lagos-Ibadan Expressway, Magboro, Nigeria",
    image: nigeria,
    flag: flag,
  },
  {
    id: 2,
    name: "UK office",
    address:
      "39 Corsehill Crescent, Hamilton, ML3 8FD, Scotland, United Kingdom",
    image: uk,
    flag: ukk,
  },
  {
    id: 3,
    name: "Warehouse address",
    address:
      "Wadoye Express Ltd, Unit 3B Falcon Way, North Feltham Trading Estate, Middlesex, TW14 0UQ, United Kingdom",
    image: warehouse,
    flag: ukk,
  },
];

interface EnquiryData {
  name: string;
  email: string;
  enquiry: string;
}

// How long the success message stays on screen (in milliseconds)
const TOAST_DURATION = 5000;

// This is the one place that "sends" the enquiry. For now it opens an email draft
// addressed to info@wadoye.com (as the note under the button says), filled in with
// what the visitor typed. To send it from the website itself instead, replace the
// body of this function with a call to your backend or an email service.
const sendEnquiry = (data: EnquiryData) => {
  const subject = `Website enquiry from ${data.name}`;
  const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.enquiry}`;

  window.location.href = `mailto:info@wadoye.com?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
};

const ContactUs = () => {
  const [toastOpen, setToastOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      // Runs on every screen size. Only people who prefer reduced motion skip it.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector, root);

        q("[data-anim]").forEach((el) => {
          const vars = ANIMATIONS[el.dataset.anim ?? ""];
          if (!vars) return;

          const settings: gsap.TweenVars = {
            duration: 1,
            ease: "power3.out",
            clearProps: "transform,opacity,clipPath",
            ...vars,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          };

          // A clip needs both a start and an end shape; the rest only need a start
          if (vars.clipPath) {
            const rounded = String(vars.clipPath).includes("round");
            gsap.fromTo(
              el,
              { clipPath: vars.clipPath },
              { ...settings, clipPath: rounded ? OPEN_ROUNDED : OPEN },
            );
          } else {
            gsap.from(el, settings);
          }
        });

        // Lemon stripes move with the scroll bar, in two different directions
        const scrub = (
          selector: string,
          from: gsap.TweenVars,
          to: gsap.TweenVars,
        ) => {
          q(selector).forEach((el) => {
            gsap.fromTo(el, from, {
              ...to,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            });
          });
        };

        scrub('[data-scrub="stripes-top"]', { x: 90 }, { x: 0 });
        scrub('[data-scrub="stripes-bottom"]', { y: 80 }, { y: 0 });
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

  // Hide the toast by itself after a few seconds
  useEffect(() => {
    if (!toastOpen) return;
    const timer = window.setTimeout(() => setToastOpen(false), TOAST_DURATION);
    return () => window.clearTimeout(timer);
  }, [toastOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // The browser has already checked the required fields by the time we get here
    e.preventDefault();

    const formEl = e.currentTarget;
    const data = new FormData(formEl);

    sendEnquiry({
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      enquiry: String(data.get("enquiry") ?? "").trim(),
    });

    formEl.reset();
    setToastOpen(true);
  };

  return (
    // overflow-x-clip: things sliding in from the sides never cause sideways scrolling
    <div ref={rootRef} className="overflow-x-clip">
      {/* SUCCESS TOAST: slides in at the top of the screen, closes by itself.
          The wrapper is always on the page so screen readers announce the message. */}
      <style>
        {
          "@keyframes toast-in { from { opacity: 0; transform: translateY(-16px); } to { opacity: 1; transform: translateY(0); } }"
        }
      </style>
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 top-20 z-[60] flex justify-center sm:inset-x-auto sm:right-6 sm:top-24 sm:justify-end"
      >
        {toastOpen && (
          <div className="pointer-events-auto flex w-full max-w-sm animate-[toast-in_0.3s_ease-out] items-start gap-3 rounded-xl border border-[#BAF1A2] bg-[#06472F] p-4 text-white shadow-[0_18px_34px_0_rgba(0,21,12,0.25)] motion-reduce:animate-none sm:w-96">
            <IoMdCheckmarkCircle
              aria-hidden="true"
              className="mt-0.5 h-6 w-6 shrink-0 text-[#BAF1A2]"
            />

            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold">Enquiry sent successfully</p>
              <p className="mt-1 text-sm font-normal text-[#D0E5D7]">
                Thank you for reaching out. We will get back to you shortly.
              </p>
            </div>

            <button
              type="button"
              aria-label="Close message"
              onClick={() => setToastOpen(false)}
              className="shrink-0 rounded p-1 text-lg text-white/80 hover:text-white"
            >
              <IoMdClose />
            </button>
          </div>
        )}
      </div>

      {/* CONTACT CARD + ENQUIRY FORM */}
      <section className="bg-linear-to-b from-[#F8FBF6] via-[#F4F9F0] to-[rgb(234,246,229)] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        {/* Stacked on phones and tablets, side by side from 1280px */}
        <div className="mx-auto flex w-full max-w-[1528px] flex-col gap-7 xl:flex-row">
          {/* The contact image is this card's background */}
          <div
            data-anim="info-card"
            className="relative isolate w-full overflow-hidden rounded-3xl bg-[#053A28] bg-cover bg-center bg-no-repeat px-5 pb-10 pt-11.5 sm:px-11 xl:w-[47.2%] xl:shrink-0"
            style={{ backgroundImage: `url(${contact})` }}
          >
            <div className="flex flex-col">
              <div
                data-anim="info-label"
                className="flex items-center gap-2.25"
              >
                <TbHeadsetFilled className="shrink-0 text-white" />

                <h2 className="text-base font-semibold text-[#DDF1DD] sm:text-[20px]">
                  Contact information
                </h2>
              </div>

              <h1
                data-anim="info-title"
                className="mt-4 text-4xl font-medium text-white sm:text-[52px]"
              >
                Get in touch.
              </h1>
            </div>

            <div className="mt-10 flex flex-col">
              {contactInfo.map((item, index) => (
                <div
                  key={item.id}
                  data-anim={ITEM_ANIMS[index]}
                  className="group flex gap-4.75 pt-6 first:pt-0"
                >
                  <img src={item.icon} alt="" className="shrink-0 self-start" />

                  {/* The divider belongs to the text column, so it starts beside the icon */}
                  <div className="flex min-w-0 flex-1 flex-col border-b border-white/10 pb-6 group-last:border-b-0 group-last:pb-0">
                    <h4 className="text-base font-semibold text-[#B4DCC0] sm:text-[20px]">
                      {item.title}
                    </h4>

                    {item.lines.map((line) => (
                      <div
                        key={line.value}
                        className={line.label ? "mt-3 first:mt-0" : ""}
                      >
                        {line.label && (
                          <p className="text-[14px] font-medium text-[#B4DCC0]">
                            {line.label}
                          </p>
                        )}
                        <p className="break-words text-lg font-semibold text-white sm:text-[24px]">
                          {line.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            data-anim="form-card"
            onSubmit={handleSubmit}
            className="w-full rounded-3xl border border-[#E3EBE3] bg-white px-5 pb-10 pt-11 shadow-[0_11px_27px_0_rgba(7,59,34,0.08)] sm:px-11.5 sm:pb-[50.56px] xl:flex-1"
          >
            <div>
              <div
                data-anim="form-label"
                className="flex items-center gap-2.25"
              >
                <img src={form} alt="" />

                <h4 className="text-base font-semibold text-[#4D8963] sm:text-[20px]">
                  Enquiry form
                </h4>
              </div>

              <h1
                data-anim="form-title"
                className="mt-8 text-4xl font-medium leading-tight text-[#06472F] sm:text-[52px] sm:leading-13.5"
              >
                Send us a message.
              </h1>
            </div>

            <div className="mt-8 flex flex-col">
              {/* Name and Email: stacked on phones, side by side from 640px */}
              <div className="flex flex-col gap-5 sm:flex-row">
                <div
                  data-anim="form-name"
                  className="flex min-w-0 flex-1 flex-col gap-2.5"
                >
                  <label
                    htmlFor="enquiry-name"
                    className="text-base font-bold text-[#1F4A36] sm:text-[18px]"
                  >
                    Name *
                  </label>

                  <input
                    id="enquiry-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="h-15.25 w-full rounded-xl border border-[#DCE9DA] bg-[#F8FBF7] px-4.5 font-normal text-[#1F4A36] placeholder:text-[#91A49A]"
                  />
                </div>

                <div
                  data-anim="form-email"
                  className="flex min-w-0 flex-1 flex-col gap-2.5"
                >
                  <label
                    htmlFor="enquiry-email"
                    className="text-base font-bold text-[#1F4A36] sm:text-[18px]"
                  >
                    Email *
                  </label>

                  <input
                    id="enquiry-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="h-15.25 w-full rounded-xl border border-[#DCE9DA] bg-[#F8FBF7] px-4.5 font-normal text-[#1F4A36] placeholder:text-[#91A49A]"
                  />
                </div>
              </div>

              <div
                data-anim="form-message"
                className="mt-8 flex flex-col gap-2.25"
              >
                <label
                  htmlFor="enquiry-message"
                  className="text-base font-bold text-[#1F4A36] sm:text-[18px]"
                >
                  Enquiry *
                </label>

                <textarea
                  id="enquiry-message"
                  name="enquiry"
                  required
                  placeholder="Tell us about your freight or logistics enquiry"
                  className="h-48 w-full resize-none rounded-xl border border-[#DCE9DA] bg-[#F8FBF7] px-4.5 py-4 font-normal text-[#1F4A36] placeholder:text-[#91A49A] sm:h-67"
                />
              </div>
            </div>

            <div className="mt-6 flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                data-anim="form-button"
                type="submit"
                className="flex h-13.5 w-full shrink-0 items-center justify-center gap-5.5 rounded-lg border border-[#00000000] bg-[#06472F] px-6.25 py-4.25 text-[15px] font-bold text-white sm:w-72 lg:w-106.75"
              >
                Send enquiry
                <IoIosArrowRoundForward />
              </button>

              <p
                data-anim="form-note"
                className="text-[15px] font-normal text-[#839288] sm:max-w-[280px]"
              >
                Opens an email draft addressed to{" "}
                <span className="font-bold underline">info@wadoye.com</span>.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* FIND OUR OFFICES */}
      <section className="relative isolate w-full overflow-hidden bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 2xl:p-25">
        {/* Lemon stripes, top right: strongest in the corner, fading left and down */}
        <div
          data-scrub="stripes-top"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 h-[200px] w-[80%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_26.5px,transparent_26.5px_60.4px,#F5FCE7_60.4px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_100%_0%,black_40%,transparent_100%)] sm:h-[240px] sm:w-[60%] lg:h-[300px] lg:w-[45%]"
        />

        {/* Lemon stripes, bottom left: strongest in the corner, fading right and up */}
        <div
          data-scrub="stripes-bottom"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[160px] w-[80%] bg-[repeating-linear-gradient(135deg,#F5FCE7_0_17.4px,transparent_17.4px_51.3px,#F5FCE7_51.3px_67.9px)] [mask-image:radial-gradient(ellipse_100%_100%_at_0%_100%,black_40%,transparent_100%)] sm:h-[190px] sm:w-[60%] lg:h-[230px] lg:w-[40%]"
        />

        <div className="mx-auto flex w-full max-w-[1528px] flex-col">
          {/* Heading */}
          <div
            data-anim="office-label"
            className="flex items-center gap-2.25 text-[#27744C]"
          >
            <SlLocationPin className="shrink-0" />

            <h4 className="text-base font-semibold sm:text-[20px]">
              Our locations
            </h4>
          </div>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h1
              data-anim="office-title"
              className="text-4xl font-semibold leading-[1.13] text-[#06472F] sm:text-5xl xl:text-[62px]"
            >
              Find our offices.
            </h1>

            <p
              data-anim="office-countries"
              className="text-lg font-medium text-[#799084] sm:pb-2 sm:text-xl xl:text-[24px]"
            >
              Nigeria &amp; United Kingdom
            </p>
          </div>

          {/* Cards: a row from 1024px up; stacked on phones and tablets */}
          <div className="mt-10 flex flex-col gap-6.25 lg:flex-row">
            {offices.map((office, index) => (
              <div
                key={office.id}
                data-anim={CARD_ANIMS[index]}
                className="flex w-full flex-col overflow-hidden rounded-[13px] border border-[#E2E8DD] bg-[#F4F6F1] lg:min-h-[585.51px] lg:max-w-[493.33px] lg:flex-1"
              >
                {/* The zoom buttons (+ and -) are drawn inside the map picture, so it must
                    not be cropped at the top:
                    - phones: the picture keeps its own shape (493 x 265), nothing is cut off
                    - from 640px: a fixed height, anchored to the top (object-top), so only
                      the bottom of the map is ever trimmed */}
                <img
                  src={office.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[493/265] h-auto w-full shrink-0 object-cover object-top sm:aspect-auto sm:h-56 lg:h-[265px]"
                />

                <div className="flex flex-1 flex-col px-5 pb-8 pt-7 sm:px-7.25">
                  <div className="flex items-center gap-3 pb-4.5">
                    <img
                      data-anim={FLAG_ANIMS[index]}
                      src={office.flag}
                      alt=""
                      className="h-5.25 w-7.5 shrink-0"
                    />

                    <h4 className="text-xl font-semibold text-[#06472F] sm:text-2xl xl:text-[29.4px]">
                      {office.name}
                    </h4>
                  </div>

                  <p className="text-base font-medium leading-[31px] text-[#385348] xl:text-[18px]">
                    {office.address}
                  </p>

                  {/* mt-auto pins the button to the bottom, so it lines up across the cards */}
                  <div className="mt-auto pt-10">
                    <button
                      data-anim={BUTTON_ANIMS[index]}
                      type="button"
                      className="inline-flex h-13.5 items-center gap-3 rounded-lg bg-[#B9F19D] px-5 text-[17px] font-bold text-[#063C28]"
                    >
                      Open map
                      <RxArrowTopRight />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
