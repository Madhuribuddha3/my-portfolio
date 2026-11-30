import { useEffect, useRef, useState } from "react";

export const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function useTyped(text: string, start = 900) {
  const [out, setOut] = useState(reduced() ? text : "");
  useEffect(() => {
    if (reduced()) return;
    let i = 0, t: number;
    const tick = () => { i++; setOut(text.slice(0, i)); if (i < text.length) t = window.setTimeout(tick, 38); };
    t = window.setTimeout(tick, start);
    return () => clearTimeout(t);
  }, [text, start]);
  return out;
}

export function useNav(ids: string[]) {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    addEventListener("scroll", on, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", on); io.disconnect(); };
  }, [ids]);
  return { hidden, active };
}

export function useTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const on = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      el.style.setProperty("--p", reduced() ? "1" : String(p));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return ref;
}
