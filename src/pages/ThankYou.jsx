import { Icon } from "../components/Icon";

export default function ThankYou({ lead, onBack }) {
  const next = ["Our team will call or WhatsApp you within 24 hours.", "You’ll have an input call to understand your goals and health history.", "Your customised plan begins with your induction call."];
  return (
    <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-5 py-16 text-center text-white">
      <p className="chapter rise" style={{ color: "#fff" }}>Request received</p>
      <h1 className="display rise mt-3 leading-none" style={{ fontSize: "clamp(3.5rem,18vw,9rem)", textShadow: "0 0 80px rgba(255,150,100,.45)", animationDelay: ".2s" }}>THANKS!</h1>
      <p className="mt-4 text-xl font-bold">{lead.name ? `${lead.name.split(" ")[0]}, we’ve` : "We’ve"} received your request{lead.plan ? ` for the ${lead.plan} plan (${lead.months} months)` : ""}.</p>
      <ol className="mt-8 w-full space-y-3 text-left">
        {next.map((s, i) => (
          <li key={s} className="glass flex items-start gap-4 rounded-3xl p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold" style={{ color: "#1a0d14" }}>{i + 1}</span>
            <span className="font-semibold">{s}</span>
          </li>
        ))}
      </ol>
      <button onClick={onBack} className="pill-solid mt-9 inline-flex items-center gap-2"><Icon name="Arrow" size={18} className="rotate-180" /> Back to home</button>
    </main>
  );
}
