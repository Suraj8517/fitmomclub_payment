import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Landing from "./pages/Landing";
import ThankYou from "./pages/ThankYou";

export default function App() {
  const [view, setView] = useState(location.hash === "#thank-you" ? "thanks" : "home");
  const [lead, setLead] = useState({});
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onHash = () => { setView(location.hash === "#thank-you" ? "thanks" : "home"); window.scrollTo(0, 0); };
    const onScroll = () => {
      const h = document.documentElement;
      h.style.setProperty("--p", h.scrollHeight - innerHeight > 0 ? scrollY / (h.scrollHeight - innerHeight) : 0);
      setScrolled(scrollY > 40);
    };
    addEventListener("hashchange", onHash); addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => { removeEventListener("hashchange", onHash); removeEventListener("scroll", onScroll); };
  }, []);
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [view]);
  return view === "thanks" ? (
    <>
      <div className="mesh mesh-fixed" />
      <ThankYou lead={lead} onBack={() => { location.hash = ""; }} />
    </>
  ) : (
    <>
      <div className="progress" />
      
      <Landing onSubmit={(f) => { setLead(f); location.hash = "thank-you"; }} />
    </>
  );
}
