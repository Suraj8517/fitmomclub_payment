import { useState } from "react";
import { Icon } from "./Icon";
import { faqs } from "../data";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <div className="reveal text-center"><p className="chapter">Chapter 03</p><h2 className="display mt-3 text-4xl sm:text-5xl">Good to know</h2></div>
      <div className="mt-10 space-y-3">
        {faqs.map(([q, a], i) => (
          <div key={q} className="overflow-hidden rounded-3xl bg-white/90 shadow-md">
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">
              {q}<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-transform" style={{ background: "var(--a)", transform: open === i ? "rotate(45deg)" : "none" }}><Icon name="Plus" size={16} /></span>
            </button>
            <div className="grid transition-all duration-300" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
              <p className="overflow-hidden px-5 text-[15px] leading-relaxed" style={{ color: "var(--muted)", paddingBottom: open === i ? "1.25rem" : 0 }}>{a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
