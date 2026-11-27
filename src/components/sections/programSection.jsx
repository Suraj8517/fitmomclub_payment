/**
 * Plans.jsx – "scroll down, plans move sideways" section, styled with Tailwind utility classes.
 * Look: cream page, Anton headlines, yellow pill buttons with hard shadows, tilted stickers, spinning badge.
 *
 * Tailwind v3.4+ (or v4). Everything is utilities / arbitrary values. The only plain CSS is the small
 * <style> block at the top: Google Fonts import, two keyframes (px-spin, px-nudge) and the custom
 * scrollbar for the expanded list (pseudo-elements Tailwind can't target cleanly).
 *
 * Usage:  import Plans from "./components/Plans";
 *         <Plans onChoose={(planName, months) => ...} help={{ href: "#contact", label: "Talk to us" }} />
 *
 * Layouts:
 *  - Desktop / tablet (>= 768px): the section is as tall as the sideways distance plus one screen. A sticky
 *    panel stays pinned while vertical scroll is turned into horizontal movement.
 *  - Mobile (< 768px): same scroll effect, but each slide (intro, each plan, outro) fills the screen so only
 *    ONE card is visible at a time. Scrolling down moves to the next card; a short pause snaps it into place.
 *    Prev/next buttons and dots sit at the bottom of the pinned panel.
 *  - "Reduce motion" (any width): no scroll effect, just a normal swipeable row.
 */
import { useCallback, useEffect, useRef, useState } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Gabarito:wght@400;500;600;700&family=Inter:wght@500;600&display=swap');
@keyframes px-spin{to{transform:rotate(360deg)}}
@keyframes px-nudge{50%{transform:translateX(8px)}}
.px-scroll{
  scrollbar-width:thin;scrollbar-color:#231f20 transparent;
  -webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 22px),transparent);
          mask-image:linear-gradient(to bottom,#000 calc(100% - 22px),transparent);
}
.px-scroll::-webkit-scrollbar{width:8px}
.px-scroll::-webkit-scrollbar-track{background:rgba(35,31,32,.12);border-radius:999px;margin:4px 0}
.px-scroll::-webkit-scrollbar-thumb{background:#231f20;border-radius:999px;border:2px solid transparent;background-clip:padding-box}
.px-scroll::-webkit-scrollbar-button{display:none;width:0;height:0}
.px-track{scrollbar-width:none}
.px-track::-webkit-scrollbar{display:none}
`;

// shared class strings
const DISPLAY = "font-['Anton',Impact,'Arial_Narrow',sans-serif] font-normal uppercase";
const BODY = "font-['Gabarito',system-ui,sans-serif]";
const FOCUS = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#231f20]";
const BTN =
  "inline-flex items-center justify-center gap-2.5 px-6 border-2 border-[#231f20] rounded-full bg-[#f6e23e] text-[#231f20] " +
  "shadow-[4px_4px_0_#231f20] font-['Inter',system-ui,sans-serif] font-semibold uppercase no-underline whitespace-nowrap cursor-pointer " +
  "transition-[transform,box-shadow] duration-[120ms] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#231f20] " + FOCUS;

const ICONS = {
  Heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  Activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  User: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  Stethoscope: "M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4M22 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0z",
  Dumbbell: "M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11",
  Check: "M20 6 9 17l-5-5",
  Arrow: "M5 12h14M13 6l6 6-6 6",
  Back: "M19 12H5M11 6l-6 6 6 6",
};
const Icon = ({ name, className = "w-full h-full block" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
);

const CALLS = "Input call + induction call + 3 review calls with nutrition experts (1st month)";
const FIT = "Induction call + post-plan call + 2 review calls with fitness experts (1st month)";
export const defaultPlans = [
  { icon: "Heart", name: "Prenatal Care", group: "Weight management", tag: "Blossom", bg: "#f7b3e8", for: "Expecting mothers", stat: ["36+", "live group prenatal workout sessions"],
    features: [CALLS, FIT, "Customised diet plan with periodic revisions", "36+ live group prenatal workout sessions", "Diet & fitness review calls, twice monthly", "Meal plate review and progress follow-up on WhatsApp", "Access to recipe vault"] },
  { icon: "Activity", name: "Postnatal Care", group: "Weight management", tag: "Queen", bg: "#ffcf8a", for: "New mothers, incl. diastasis recti", stat: ["41+", "live group postnatal & DR workout sessions"],
    features: [CALLS, FIT, "Customised diet plan with periodic revisions", "41+ live group postnatal & DR workout sessions", "Diet & fitness review calls, twice monthly", "Meal plate review and progress follow-up on WhatsApp", "Monthly revisions to diet plan", "Access to recipe vault"] },
  { icon: "User", name: "No Health Conditions", group: "Weight management", tag: "Pro", bg: "#8fcdf1", for: "Healthy adults", stat: ["23+", "live group workout sessions"],
    features: [CALLS, "Customised diet plan with periodic revisions", "23+ live group workout sessions", "Diet review calls, twice monthly", "Daily meal plate review and progress follow-up on WhatsApp", "Access to recipe vault"] },
  { icon: "Stethoscope", name: "With Health Conditions", group: "Weight management", tag: "Elite", bg: "#8fe3ac", for: "Managing a medical condition", stat: ["41+", "live group workout sessions"],
    features: [CALLS, FIT, "Customised diet & workout plan with periodic revisions", "41+ live group workout sessions", "Diet & fitness review calls, twice monthly", "Daily meal plate review and progress follow-up on WhatsApp", "Access to recipe vault"] },
  { icon: "Dumbbell", name: "Fitness-Based Body Toning Program", group: "Body toning", tag: "Tone", bg: "#f6e23e", btn: "#fff", for: "Building strength & shape", stat: ["1:1", "video consultations with your coach"],
    features: ["Smart nutrition guidance", "Exclusive 1:1 video consultations", "Expert-guided fitness training", "Progress monitoring"] },
];

function PlanCard({ plan, index, k, flat, onChoose }) {
  const [months, setMonths] = useState("12");
  const [open, setOpen] = useState(false);
  const shown = open ? plan.features : plan.features.slice(0, 4);
  return (
    <div
      className={"flex-none flex justify-center " + (flat ? "w-full snap-center snap-always md:w-auto" : "w-screen md:w-auto")}
      data-card
      data-slide
    >
      <div style={flat ? undefined : { zoom: k, "--k": k }}>
      <article
        className={
          (flat
            ? "w-full max-w-[540px] mx-auto md:w-[min(90vw,540px)] "
            : "w-[calc((100vw-32px)/var(--k))] md:w-[min(90vw,540px)] ") +
          "p-5 sm:p-8 border-[3px] border-[#231f20] rounded-[26px] sm:rounded-[32px] " +
          "shadow-[6px_6px_0_#231f20] sm:shadow-[10px_10px_0_#231f20] rotate-[var(--r)] " +
          "transition-transform duration-[250ms] hover:rotate-0 hover:-translate-y-1.5 focus-within:rotate-0 focus-within:-translate-y-1.5 motion-reduce:transition-none"
        }
        style={{ background: plan.bg, "--r": index % 2 ? "1.2deg" : "-1.6deg" }}
        aria-label={plan.name}
      >
        <div className="flex items-center justify-between">
          <span className="w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] rounded-[15px] sm:rounded-[18px] bg-[#231f20] text-[#f5f1ec] flex items-center justify-center">
            <span className="block w-7 h-7 sm:w-8 sm:h-8"><Icon name={plan.icon} /></span>
          </span>
          <span className="bg-white border-2 border-[#231f20] px-4 py-1.5 sm:px-[18px] sm:py-2 rounded-full font-bold text-sm sm:text-base uppercase tracking-[.04em] rotate-3">{plan.tag}</span>
        </div>

        <h3 className={`${DISPLAY} mt-4 sm:mt-5 text-[34px] sm:text-[50px] leading-[1.06]`}>{plan.name}</h3>
        <p className="mt-1.5 sm:mt-2 text-base sm:text-lg font-semibold opacity-75">{plan.group} · {plan.for}</p>

        <div className="flex items-center gap-3 sm:gap-4 mt-4 sm:mt-5 px-4 py-3 sm:px-5 sm:py-3.5 bg-white/65 border-2 border-[#231f20] rounded-[16px] sm:rounded-[18px]">
          <b className={`${DISPLAY} text-[48px] sm:text-[68px] leading-none`}>{plan.stat[0]}</b>
          <span className="text-base sm:text-lg leading-tight font-semibold">{plan.stat[1]}</span>
        </div>

        <div className="flex gap-2 sm:gap-2.5 mt-4 sm:mt-[18px]" role="group" aria-label={`${plan.name} plan length`}>
          {["6", "9", "12"].map((m) => (
            <button
              key={m}
              aria-pressed={months === m}
              onClick={() => setMonths(m)}
              className={`flex-1 h-11 sm:h-12 rounded-full border-2 border-[#231f20] font-bold text-[15px] sm:text-lg ${BODY} cursor-pointer transition-colors duration-150 ${FOCUS} ` +
                (months === m ? "bg-[#231f20] text-white" : "bg-transparent text-[#231f20]")}
            >
              {m} months
            </button>
          ))}
        </div>

        <ul
          className={"list-none mt-4 sm:mt-5 p-0 grid gap-2.5 sm:gap-3 text-base sm:text-lg leading-[1.3] font-medium " +
            (open ? "px-scroll max-h-[300px] overflow-y-auto overflow-x-hidden pr-2.5 pb-[18px] overscroll-contain" : "")}
        >
          {shown.map((f) => (
            <li key={f} className="flex gap-3">
              <span className="flex-none w-[22px] h-[22px] sm:w-[25px] sm:h-[25px] mt-px rounded-full bg-[#231f20] text-white flex items-center justify-center">
                <Icon name="Check" className="w-[13px] h-[13px] sm:w-[15px] sm:h-[15px]" />
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {plan.features.length > 4 && (
          <button
            className={`mt-3 inline-flex items-center gap-1.5 bg-transparent border-0 p-0 font-bold text-[16px] sm:text-[17px] ${BODY} underline underline-offset-[3px] text-[#231f20] cursor-pointer ${FOCUS}`}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Show less" : `Show all ${plan.features.length} inclusions`}
          </button>
        )}

        <button
          className={`${BTN} w-full mt-5 sm:mt-[22px] h-14 sm:h-16 text-lg sm:text-xl`}
          style={plan.btn ? { background: plan.btn } : undefined}
          onClick={() => onChoose(plan.name, months)}
        >
          Choose {plan.tag}
          <span className="block w-5 h-5 sm:w-[22px] sm:h-[22px]"><Icon name="Arrow" /></span>
        </button>
      </article>
      </div>
    </div>
  );
}

function Badge({ text }) {
  return (
    <svg className="w-full h-full block" viewBox="0 0 148 148" role="img" aria-label={text}>
      <circle cx="74" cy="74" r="74" fill="#ff5a0a" />
      <defs><path id="px-circle" d="M74 74m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" /></defs>
      <g className="origin-[74px_74px] animate-[px-spin_22s_linear_infinite] motion-reduce:animate-none">
        <text fill="#231f20" fontFamily="Gabarito, sans-serif" fontWeight="700" fontSize="15">
          <textPath href="#px-circle" textLength="322" lengthAdjust="spacing">{text}</textPath>
        </text>
      </g>
      <circle cx="74" cy="74" r="14" fill="#231f20" />
    </svg>
  );
}

export default function Plans({
  plans = defaultPlans,
  onChoose = () => {},
  headline = ["Pick the plan", "that fits where", "you are today"],
  sticker = "Weight management + body toning",
  lede = "Plans for pregnancy, life after birth and everyday goals, plus a body toning program. Every plan runs for 6, 9 or 12 months.",
  badgeText = "6 · 9 · 12 MONTHS · COACH-LED ·",
  help = { href: "#contact", label: "Talk to us" },
}) {
  const sec = useRef(null), track = useRef(null), dist = useRef(0), flatRef = useRef(false), mobileRef = useRef(false), totalRef = useRef(0), factorRef = useRef(1), snapT = useRef(0);
  const [d, setD] = useState(0);
  const [k, setK] = useState(1);
  const [reduced, setReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [active, setActive] = useState(0);

  // "flat" = normal horizontal swipe row (mobile or reduced motion). Otherwise sticky scroll-jacking.
  const flat = reduced;
  const total = plans.length + 2; // intro + plans + outro
  // On mobile each slide is a full screen wide, so give each one a longer stretch of vertical scroll.
  const factor = isMobile ? 2 : 1;

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduced(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 767px)");
    const f = () => setIsMobile(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  useEffect(() => { flatRef.current = flat; mobileRef.current = isMobile; totalRef.current = total; factorRef.current = factor; }, [flat, isMobile, total, factor]);

  const cards = () => Array.from(track.current?.querySelectorAll("[data-card]") || []);
  const slides = () => Array.from(track.current?.querySelectorAll("[data-slide]") || []);
  const update = useCallback(() => {
    const s = sec.current, t = track.current;
    if (!s || !t || flatRef.current) return;
    const max = Math.max(1, s.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / max));
    t.style.transform = `translate3d(${-p * dist.current}px,0,0)`;
    if (mobileRef.current) {
      setActive(Math.round(p * (totalRef.current - 1)));
      // After scrolling stops, settle on the nearest card so one card is always centred.
      clearTimeout(snapT.current);
      const raw = -s.getBoundingClientRect().top / max;
      if (raw >= 0 && raw <= 1) {
        snapT.current = setTimeout(() => {
          const i = Math.round(p * (totalRef.current - 1));
          const top = s.getBoundingClientRect().top + window.scrollY;
          const target = top + (i / Math.max(1, totalRef.current - 1)) * max;
          if (Math.abs(window.scrollY - target) > 4) window.scrollTo({ top: target, behavior: "smooth" });
        }, 160);
      }
    }
  }, []);

  useEffect(() => {
    const t = track.current;
    const measure = () => {
      if (flatRef.current) { dist.current = 0; setD(0); return; }
      setK(mobileRef.current
        ? Math.max(0.5, Math.min(1, (window.innerHeight - 150) / 820))
        : Math.max(0.6, Math.min(1.2, (window.innerHeight - 125) / 790)));
      dist.current = Math.max(0, t.scrollWidth - window.innerWidth);
      setD(dist.current);
      requestAnimationFrame(update);
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(t);
    window.addEventListener("resize", measure);
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    window.addEventListener("scroll", onScroll, { passive: true });
    if (document.fonts?.ready) document.fonts.ready.then(measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [update, flat, isMobile, plans]);
  useEffect(() => () => clearTimeout(snapT.current), []);

  useEffect(() => {
    if (flat && track.current) track.current.style.transform = "";
    update();
  }, [d, flat, isMobile, update]);

  // Which slide is centred (drives the dots + prev/next state on mobile)
  const onTrackScroll = () => {
    if (!flatRef.current || !track.current) return;
    const tr = track.current.getBoundingClientRect();
    const mid = tr.left + tr.width / 2;
    let best = 0, bd = Infinity;
    slides().forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const dd = Math.abs(r.left + r.width / 2 - mid);
      if (dd < bd) { bd = dd; best = i; }
    });
    setActive(best);
  };

  const goToSlide = (i) => {
    const s = slides()[i]; if (!s) return;
    const t = track.current;
    if (flatRef.current) {
      t.scrollTo({ left: s.offsetLeft - (t.clientWidth - s.offsetWidth) / 2, behavior: "auto" });
      return;
    }
    const x = Math.min(dist.current, Math.max(0, s.offsetLeft + s.offsetWidth / 2 - window.innerWidth / 2));
    const top = sec.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + x * factorRef.current, behavior: "smooth" });
  };

  const goTo = (i) => {
    const c = cards()[i]; if (!c) return;
    if (flatRef.current) { goToSlide(i + 1); return; }
    const x = Math.min(dist.current, Math.max(0, c.offsetLeft + c.offsetWidth / 2 - window.innerWidth / 2));
    const top = sec.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + x * factorRef.current, behavior: "smooth" });
  };
  const onFocus = (e) => {
    // Keyboard focus only: a mouse click on "Show all inclusions" must not scroll the page sideways.
    if (!e.target.matches?.(":focus-visible")) return;
    if (flatRef.current) return; // browser's native focus scrolling handles the swipe row
    const i = cards().findIndex((c) => c.contains(e.target));
    if (i < 0) return;
    const r = cards()[i].getBoundingClientRect();
    if (r.left >= 0 && r.right <= window.innerWidth) return;
    goTo(i);
  };

  return (
    <section
      id="plans"
      ref={sec}
      className={`relative bg-[#f5f1ec] text-[#231f20] ${BODY}`}
      style={flat ? undefined : { height: `calc(100svh + ${d * factor}px)` }}
      aria-label="Plans"
    >
      <style>{css}</style>
      <div
        className={"flex flex-col " + (flat ? "relative h-auto overflow-visible pt-10 pb-10 md:pt-[72px] md:pb-14" : "sticky top-0 h-svh overflow-clip")}
        onScroll={(e) => { e.currentTarget.scrollLeft = 0; }}
      >
        <div className="flex-1 min-h-0 relative">
          <div
            ref={track}
            onFocus={onFocus}
            onScroll={onTrackScroll}
            className={"flex items-center will-change-transform " +
              (flat
                ? "px-track w-auto overflow-x-auto snap-x snap-mandatory gap-4 px-4 py-6 overscroll-x-contain md:gap-[clamp(28px,3vw,56px)] md:px-[clamp(20px,6vw,110px)]"
                : "w-max h-full gap-0 px-0 md:gap-[clamp(28px,3vw,56px)] md:px-[clamp(20px,6vw,110px)]")}
          >
            {/* intro */}
            <div
              data-slide
              className={"flex-none flex items-center " + (flat ? "w-full snap-center snap-always min-h-[420px] md:w-max" : "w-screen justify-start px-4 md:w-max md:px-0")}
            >
              <div className="relative w-max max-w-full py-2" style={flat ? undefined : { zoom: k, "--k": k }}>
                <p className="inline-block bg-[#8fcdf1] px-4 py-2.5 sm:px-5 sm:py-3 -rotate-[4deg] mb-5 sm:mb-[22px] font-medium text-[clamp(13px,1.1vw,18px)] uppercase">{sticker}</p>
                <h2 className={`${DISPLAY} m-0 text-[clamp(2.4rem,12vw,3.6rem)] md:text-[clamp(3rem,7vw,8.2rem)] leading-[1.06] whitespace-nowrap`}>
                  {headline.map((l) => <span key={l} className="block">{l}</span>)}
                </h2>
                <p className="mt-5 md:mt-7 max-w-[calc((100vw-32px)/var(--k,1))] md:max-w-[560px] text-[clamp(16px,4.4vw,19px)] md:text-[clamp(17px,1.5vw,23px)] leading-[1.3] font-medium">{lede}</p>
                <span className="inline-flex items-center gap-3 mt-6 md:mt-[30px] font-bold uppercase text-[15px]" aria-hidden="true">
                  {isMobile || reduced ? "Swipe or scroll" : "Keep scrolling"}
                  <Icon name="Arrow" className="w-[26px] h-[26px] animate-[px-nudge_1.6s_ease-in-out_infinite] motion-reduce:animate-none" />
                </span>
                <div className="absolute right-0 -top-7 w-[72px] aspect-square md:-right-[60px] md:-top-3.5 md:w-[clamp(110px,9.5vw,170px)]"><Badge text={badgeText} /></div>
              </div>
            </div>

            {plans.map((p, i) => <PlanCard key={p.name} plan={p} index={i} k={k} flat={flat} onChoose={onChoose} />)}

            {/* outro */}
            <div
              data-slide
              className={"flex-none " + (flat ? "w-full snap-center snap-always min-h-[320px] flex flex-col justify-center md:w-[min(84vw,430px)] md:pr-[4vw]" : "w-screen px-4 md:w-[min(84vw,430px)] md:px-0 md:pr-[4vw]")}
            >
              <h3 className={`${DISPLAY} m-0 text-[clamp(2.6rem,12vw,3.6rem)] md:text-[clamp(3rem,5.5vw,5.6rem)] leading-[1.06]`}>Not sure which one?</h3>
              <p className="mt-4 mb-6 md:mt-[18px] md:mb-[26px] text-[17px] md:text-[19px] leading-[1.3] font-medium">
                Tell us about your goals and health history and we’ll point you to the right plan.
              </p>
              <a href={help.href} className={`${BTN} self-start h-[54px] text-[17px]`}>
                {help.label}
                <span className="block w-5 h-5"><Icon name="Arrow" /></span>
              </a>
            </div>
          </div>
        </div>

        {/* mobile controls: prev / dots / next */}
        {isMobile && (
          <div className="flex items-center justify-between gap-3 px-4 pt-2" role="group" aria-label="Browse plans">
            <button
              onClick={() => goToSlide(Math.max(0, active - 1))}
              disabled={active === 0}
              aria-label="Previous"
              className={`w-12 h-12 flex-none rounded-full border-2 border-[#231f20] bg-[#f6e23e] text-[#231f20] shadow-[3px_3px_0_#231f20] flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:shadow-none disabled:cursor-default ${FOCUS}`}
            >
              <Icon name="Back" className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center flex-wrap gap-2">
              {Array.from({ length: total }, (_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to ${i === 0 ? "intro" : i === total - 1 ? "help" : plans[i - 1].name}`}
                  aria-current={active === i}
                  className={`h-2.5 rounded-full border-2 border-[#231f20] p-0 cursor-pointer transition-all duration-200 ${FOCUS} ` +
                    (active === i ? "w-6 bg-[#231f20]" : "w-2.5 bg-transparent")}
                />
              ))}
            </div>
            <button
              onClick={() => goToSlide(Math.min(total - 1, active + 1))}
              disabled={active === total - 1}
              aria-label="Next"
              className={`w-12 h-12 flex-none rounded-full border-2 border-[#231f20] bg-[#f6e23e] text-[#231f20] shadow-[3px_3px_0_#231f20] flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:shadow-none disabled:cursor-default ${FOCUS}`}
            >
              <Icon name="Arrow" className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}