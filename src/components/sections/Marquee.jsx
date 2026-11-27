

const css = `
@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
@keyframes mq-run{to{transform:translate3d(-50%,0,0)}}
.mq-noscroll::-webkit-scrollbar{display:none}
`;

const defaultA = [
  "Coach-led plans for every stage of life",
  "Live group workouts every week",
  "Custom diet plans with regular revisions",
  "Prenatal & postnatal specialists",
  "Daily meal plate reviews on WhatsApp",
];
const defaultB = [
  "6, 9 or 12 month programs",
  "Nutrition & fitness experts on call",
  "Access to the recipe vault",
  "1:1 video consults with your coach",
  "Progress tracked every month",
];

const TEXT = "text-[clamp(18px,2vw,30px)]";

// One copy of the list, repeated twice so a single group is always wider than the screen.
function Group({ items, hidden }) {
  const list = [...items, ...items];
  return (
    <div className="flex flex-none items-center motion-reduce:data-[hidden=true]:hidden" data-hidden={hidden || undefined} aria-hidden={hidden || undefined}>
      {list.map((t, i) => (
        <span key={i} className="contents">
          <span className={`font-['Anton',Impact,'Arial_Narrow',sans-serif] font-normal uppercase leading-[1.15] tracking-[.01em] ${TEXT}`}>{t}</span>
          <i className={`flex-none inline-block w-[.42em] h-[.42em] mx-[clamp(20px,2.4vw,40px)] bg-[#231f20] ${TEXT}`} />
        </span>
      ))}
    </div>
  );
}

function Strip({ items, color, speed, reverse, gap, tilt }) {
  return (
    <div
      className={`mq-noscroll w-[112%] -ml-[6%] origin-center rotate-[var(--mq-tilt)] overflow-hidden whitespace-nowrap py-[clamp(14px,1.6vw,24px)] motion-reduce:overflow-x-auto motion-reduce:[scrollbar-width:none] ${gap ? "mt-[clamp(6px,.8vw,12px)]" : ""}`}
      style={{ background: color, "--mq-tilt": `${tilt}deg` }}
    >
      <div
        className="flex w-max will-change-transform group-hover:[animation-play-state:paused] motion-reduce:!animate-none motion-reduce:w-auto"
        style={{
          animationName: "mq-run",
          animationDuration: `${speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <Group items={items} />
        <Group items={items} hidden />
      </div>
    </div>
  );
}

export default function Marquee({
  rowA = defaultA,
  rowB = defaultB,
  colorA = "#2bd873",
  colorB = "#93d0f2",
  speed = 40,
  tiltA = -2.5, 
  tiltB = -1,   
  pauseOnHover = false,
}) {
  return (
    <section className="relative bg-[#f5f1ec] text-[#231f20] overflow-clip py-[clamp(48px,7vw,110px)]" aria-label="Highlights">
      <style>{css}</style>
      <div className={pauseOnHover ? "group" : ""}>
        <Strip items={rowA} color={colorA} speed={speed} tilt={tiltA} />
        <Strip items={rowB} color={colorB} speed={speed * 1.15} reverse gap tilt={tiltB} />
      </div>
    </section>
  );
}