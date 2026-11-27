/**
 * Hero.jsx – hero + nav, styled with Tailwind utility classes (Tailwind v3.4+ or v4).
 * Look: cream page, Anton headline, yellow pill buttons with hard shadows, tilted sticker and photos, spinning badge.
 *
 * Everything is utilities / arbitrary values. The only plain CSS is the small <style> block at the top:
 * the Google Fonts import and the badge's spin keyframes.
 *
 * Sizing: measured from the 100%-zoom reference at a 1898px-wide viewport, so 1 design px
 * = --s = min(1px, 0.0527vw). At 1898px and wider it is pixel-exact (content stays centred);
 * below that the desktop layout scales down proportionally. Under 768px (Tailwind's `md`) the layout
 * switches to a stacked mobile version. Classes are mobile-first, `md:` adds the desktop layout.
 * Note: inside arbitrary values, "_" is a space (e.g. calc(88_*_var(--s))).
 *
 * Usage:  import Hero from "./components/Hero";   <Hero />
 * Swap the two photos with:  <Hero leftImage="/me.jpg" rightImage="/desk.jpg" />
 */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Gabarito:wght@400;500;600;700&family=Inter:wght@500;600&display=swap');
@keyframes hx-spin{to{transform:rotate(360deg)}}
`;

// shared class strings
const DISPLAY = "font-['Anton',Impact,'Arial_Narrow',sans-serif] font-normal uppercase";
const BTN =
  "inline-flex items-center justify-center gap-[calc(10_*_var(--s))] h-10 md:h-[max(40px,calc(54_*_var(--s)))] " +
  "px-[max(18px,calc(24_*_var(--s)))] border-2 border-[#231f20] rounded-full bg-[#f6e23e] text-[#231f20] " +
  "shadow-[max(2px,calc(4_*_var(--s)))_max(2px,calc(4_*_var(--s)))_0_#231f20] " +
  "font-['Inter',system-ui,sans-serif] font-semibold text-[length:max(12px,calc(19_*_var(--s)))] uppercase no-underline whitespace-nowrap " +
  "transition-[transform,box-shadow] duration-[120ms] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#231f20]";
const ARROW = "block w-[max(14px,calc(22_*_var(--s)))] h-[max(14px,calc(22_*_var(--s)))]";
// photo frames: stacked on mobile, absolutely placed from the design coordinates (--x --y --w --h) on desktop
const FRAME =
  "relative z-[2] md:absolute md:left-[calc(50%_+_(var(--x)_-_949)_*_var(--s))] md:top-[calc(var(--y)_*_var(--s))] " +
  "md:w-[calc(var(--w)_*_var(--s))] md:h-[calc(var(--h)_*_var(--s))]";
const BADGE =
  "absolute z-[3] w-[84px] h-[84px] md:w-[calc(var(--bs)_*_var(--s))] md:h-[calc(var(--bs)_*_var(--s))] " +
  "md:left-[calc(var(--bx)_*_var(--s))] md:top-[calc(var(--by)_*_var(--s))]";

const placeholder = (a, b, icon) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='200' height='240' fill='url(#g)'/><g fill='none' stroke='#231f20' stroke-opacity='.55' stroke-width='5' stroke-linecap='round' stroke-linejoin='round' transform='translate(70 90) scale(2.5)'><path d='${icon}'/></g></svg>`
  );

const HEART = "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z";
const BELL = "M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11";

const Arrow = () => (
  <svg className={ARROW} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function OrangeBadge({ text }) {
  return (
    <svg className="block w-full h-full" viewBox="0 0 148 148" role="img" aria-label={text}>
      <circle cx="74" cy="74" r="74" fill="#ff5a0a" />
      <defs><path id="hx-circle" d="M74 74m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" /></defs>
      <g className="origin-[74px_74px] animate-[hx-spin_22s_linear_infinite] motion-reduce:animate-none">
        <text fill="#231f20" fontFamily="Gabarito, sans-serif" fontWeight="700" fontSize="15">
          <textPath href="#hx-circle" textLength="322" lengthAdjust="spacing">{text}</textPath>
        </text>
      </g>
      <circle cx="74" cy="74" r="14" fill="#231f20" />
    </svg>
  );
}

function EyeBadge() {
  return (
    <svg className="block w-full h-full" viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="48" fill="#f28bdc" />
      <circle cx="48" cy="48" r="30" fill="#1fcf6e" stroke="#231f20" strokeWidth="3" />
      <path d="M48 33c2 7 11 10 11 19a11 11 0 0 1-22 0c0-5 3-8 5-11 2 3 4 4 6 2 1-3 0-6 0-10z" fill="#231f20" />
    </svg>
  );
}

export default function Hero({
  brand = "YOURS",
  links = [["#plans", "Plans"], ["#how", "How it works"], ["#reviews", "Reviews"]],
  cta = { href: "#plans", label: "Get started" },
  sticker = "For every stage",
  lines = ["Your body deserves", "better than a", "crash diet"],
  copy = "Expert-led nutrition and fitness plans for pregnancy, postpartum and everyday life. Live workouts, custom diet plans and daily WhatsApp check-ins, all at your pace.",
  button = { href: "#plans", label: "See the plans" },
  badgeText = "LIVE WORKOUTS · DIET PLANS · COACHING ·",
  leftImage = placeholder("#ffd3c2", "#f4a6d7", HEART),
  rightImage = placeholder("#ffe9a8", "#ffb27a", BELL),
}) {
  return (
    <section className="relative overflow-hidden bg-[#f5f1ec] text-[#231f20] font-['Gabarito',system-ui,sans-serif] [--s:min(1px,.05269vw)] md:min-h-[calc(1065_*_var(--s))]">
      <style>{css}</style>

      {/* nav */}
      <header className="absolute inset-x-0 top-0 z-[5] flex items-center justify-between h-16 px-4 md:h-[calc(88_*_var(--s))] md:pl-[calc(46_*_var(--s))] md:pr-[calc(56_*_var(--s))]">
        <a href="#top" className={`${DISPLAY} text-[length:max(22px,calc(37_*_var(--s)))] leading-none tracking-[-.005em] text-[#231f20] no-underline`}>{brand}</a>
        <nav className="flex items-center md:gap-[calc(41_*_var(--s))]" aria-label="Primary">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="hidden md:inline text-[length:max(12px,calc(19_*_var(--s)))] font-medium tracking-[.01em] uppercase text-[#231f20] no-underline hover:underline hover:underline-offset-4"
            >
              {label}
            </a>
          ))}
          <a href={cta.href} className={BTN}>{cta.label}<Arrow /></a>
        </nav>
      </header>

      {/* headline block */}
      <div className="relative text-center px-3 pt-24 md:pt-[calc(196_*_var(--s))]">
        <p className="relative mx-auto mb-3.5 w-[150px] h-[38px] flex items-center justify-center bg-[#8fcdf1] -rotate-[4deg] text-[length:max(11px,calc(18_*_var(--s)))] font-medium uppercase tracking-[.01em] whitespace-nowrap z-[4] md:absolute md:m-0 md:left-[calc(50%_-_408_*_var(--s))] md:top-[calc(179_*_var(--s))] md:w-[calc(212_*_var(--s))] md:h-[calc(44_*_var(--s))]">
          {sticker}
        </p>
        <h1 className={`${DISPLAY} m-0 text-[clamp(2.6rem,13vw,4rem)] leading-[.92] md:text-[length:max(2.5rem,calc(148_*_var(--s)))] md:leading-[1.0946]`}>
          {lines.map((l) => <span key={l} className="inline md:block">{l}{" "}</span>)}
        </h1>
        <p className="mx-auto mt-[22px] max-w-[30rem] px-3 text-[length:max(1rem,calc(24_*_var(--s)))] leading-[1.25] font-medium md:mt-[calc(40_*_var(--s))] md:max-w-[calc(820_*_var(--s))]">
          {copy}
        </p>
        <div className="mt-6 flex justify-center md:mt-[calc(42_*_var(--s))]">
          <a href={button.href} className={BTN}>{button.label}<Arrow /></a>
        </div>
      </div>

      {/* photos: side-by-side row on mobile, free-placed on desktop (md:contents drops the wrapper) */}
      <div className="relative flex justify-center gap-7 pt-11 pb-14 md:contents">
        <div className={`${FRAME} w-[38vw] h-[44vw]`} style={{ "--x": 83, "--y": 629, "--w": 256, "--h": 306 }}>
          <div className="absolute inset-0 overflow-hidden -rotate-[5.5deg] rounded-[calc(12_*_var(--s))] border-[length:calc(5_*_var(--s))] border-[#fbf9f6] bg-white shadow-[0_calc(8_*_var(--s))_calc(22_*_var(--s))_rgba(35,31,32,.12)]">
            <img src={leftImage} alt="" className="block w-full h-full object-cover" />
          </div>
          <div className={`${BADGE} -left-[18px] -bottom-[30px] md:bottom-auto`} style={{ "--bx": -21, "--by": 230, "--bs": 120 }}>
            <EyeBadge />
          </div>
        </div>

        <div className={`${FRAME} w-[38vw] h-[30vw] mt-[34px] md:mt-0`} style={{ "--x": 1419, "--y": 684, "--w": 272, "--h": 194 }}>
          <div className="absolute inset-0 overflow-hidden rotate-[4deg] rounded-[calc(12_*_var(--s))] border-[length:calc(5_*_var(--s))] border-[#fbf9f6] bg-white shadow-[0_calc(8_*_var(--s))_calc(22_*_var(--s))_rgba(35,31,32,.12)]">
            <img src={rightImage} alt="" className="block w-full h-full object-cover" />
          </div>
          <div className={`${BADGE} -right-[26px] -top-[50px] md:right-auto`} style={{ "--bx": 134, "--by": -88, "--bs": 185 }}>
            <OrangeBadge text={badgeText} />
          </div>
        </div>
      </div>
    </section>
  );
}