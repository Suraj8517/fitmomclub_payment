import { go } from "../utils";

export default function Nav({ scrolled }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[calc(env(safe-area-inset-top,0px)+10px)]">
      <div className={"mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 " + (scrolled ? "bg-white/85 shadow-lg backdrop-blur-xl" : "bg-transparent")} style={{ color: scrolled ? "var(--ink)" : "#fff" }}>
        <a href="#top" onClick={go("top")} className="display flex items-center gap-2 text-lg"><span className="flex h-8 w-8 items-center justify-center rounded-full text-sm text-white" style={{ background: "linear-gradient(135deg,var(--a),var(--b))" }}>Y</span>YOURS</a>
        <nav className="flex items-center gap-1 text-sm font-bold sm:gap-2">
          {[["plans","Plans"],["how","How it works"],["reviews","Reviews"],["faq","FAQ"]].map(([id, l]) => (
            <a key={id} href={"#" + id} onClick={go(id)} className="hidden rounded-full px-3 py-2 opacity-90 hover:opacity-100 md:inline-block">{l}</a>
          ))}
          <a href="#plans" onClick={go("plans")} className="btn !px-4 !py-2 text-sm">Get started</a>
        </nav>
      </div>
    </header>
  );
}
