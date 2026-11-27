import { useState } from "react";
import { Icon } from "./Icon";
import { COLORS } from "../data";

export default function PlanCard({ plan, onChoose }) {
  const [months, setMonths] = useState("12");
  const [open, setOpen] = useState(false);
  const c = COLORS[plan.tag];
  const shown = open ? plan.features : plan.features.slice(0, 4);
  return (
    <article className="flex h-full flex-col rounded-[2rem] p-6 transition-transform duration-300 hover:-translate-y-1.5" style={{ background: `linear-gradient(165deg,${c.tint} 0%,#fff 58%)`, border: `1.5px solid ${c.tint}`, boxShadow: "0 24px 50px rgba(43,16,48,.12)" }}>
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: c.g }}><Icon name={plan.icon} size={24} /></span>
        <span className="rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white" style={{ background: c.g, color: plan.tag === "Tone" ? "#2b1030" : "#fff" }}>{plan.tag}</span>
      </div>
      <h3 className="display mt-5 text-xl leading-tight" style={{ fontWeight: 800 }}>{plan.name}</h3>
      <p className="mt-1 text-sm font-semibold" style={{ color: c.main }}>{plan.group === "tone" ? "Body toning" : "Weight management"} · {plan.for}</p>
      <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white/80 p-3.5">
        <span className="display text-3xl" style={{ color: c.main }}>{plan.stat[0]}</span>
        <span className="text-sm leading-snug"><b>{plan.stat[1]}</b><br /><span style={{ color: "var(--muted)" }}>{plan.cadence}</span></span>
      </div>
      <div className="mt-4" role="group" aria-label="Plan length">
        <p className="mb-2 text-xs font-bold" style={{ color: "var(--muted)" }}>Plan length</p>
        <div className="flex gap-2">
          {["6", "9", "12"].map((m) => (
            <button key={m} onClick={() => setMonths(m)} aria-pressed={months === m} className="flex-1 rounded-full border-2 px-2 py-1.5 text-sm font-bold transition"
              style={months === m ? { background: c.main, color: "#fff", borderColor: c.main } : { borderColor: "rgba(43,16,48,.18)", background: "rgba(255,255,255,.7)" }}>{m} months</button>
          ))}
        </div>
      </div>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {shown.map((f) => (
          <li key={f} className="flex gap-2.5"><Icon name="Check" size={16} className="mt-0.5 shrink-0" style={{ color: c.main }} /><span>{f}</span></li>
        ))}
      </ul>
      {plan.features.length > 4 && (
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-3 flex items-center gap-1.5 self-start text-sm font-bold" style={{ color: c.main }}>
          <Icon name="Plus" size={14} className={"transition-transform " + (open ? "rotate-45" : "")} />{open ? "Show less" : `Show all ${plan.features.length} inclusions`}
        </button>
      )}
      <button onClick={() => onChoose(plan.name, months)} className="btn mt-6 flex w-full items-center justify-center gap-2 !py-3.5">Choose {plan.tag} <Icon name="Arrow" size={18} /></button>
    </article>
  );
}
