import { useState } from "react";
import PlanCard from "./PlanCard";
import { plans } from "../data";

export default function Plans({ onChoose }) {
  const [f, setF] = useState("all");
  const tabs = [["all", "All plans"], ["weight", "Weight management"], ["tone", "Body toning"]];
  const list = plans.filter((p) => f === "all" || p.group === f);
  return (
    <section id="plans" className="mx-auto max-w-7xl px-5 py-20">
      <div className="reveal text-center">
        <p className="chapter">Chapter 01</p>
        <h2 className="display mt-3 text-4xl sm:text-6xl">Pick your plan</h2>
        <p className="serif mt-3 text-2xl" style={{ color: "var(--muted)" }}>Every plan runs for 6, 9 or 12 months.</p>
        <div className="mx-auto mt-8 inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full bg-white/80 p-1.5 shadow-md" role="tablist" aria-label="Plan type">
          {tabs.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)} className="rounded-full px-4 py-2 text-sm font-bold transition"
              style={f === k ? { background: "linear-gradient(90deg,var(--a),var(--b))", color: "#fff" } : { color: "var(--ink)" }}>{l}</button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <PlanCard key={p.name} plan={p} onChoose={onChoose} />)}
      </div>
    </section>
  );
}
