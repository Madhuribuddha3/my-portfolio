import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { reduced } from "../hooks";

export function Reveal({ children, d = 0, className = "", as: As = "div" }: { children: ReactNode; d?: number; className?: string; as?: any }) {
  return <As className={`reveal ${className}`} style={{ "--d": d } as CSSProperties}>{children}</As>;
}

export function Tilt({ children, className = "", d = 0 }: { children: ReactNode; className?: string; d?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (reduced() || e.pointerType === "touch") return;
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    ref.current!.style.transform = `translateY(-8px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div className="reveal" style={{ "--d": d } as CSSProperties}>
      <div ref={ref} className={className} onPointerMove={move} onPointerLeave={leave}>{children}</div>
    </div>
  );
}

export function Cursor() {
  const glow = useRef<HTMLDivElement>(null), dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || matchMedia("(pointer: coarse)").matches) return;
    let x = 0, y = 0, gx = 0, gy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      dot.current?.classList.toggle("big", !!(e.target as HTMLElement).closest("a,button"));
    };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      gx += (x - gx) * 0.12; gy += (y - gy) * 0.12;
      if (glow.current) glow.current.style.transform = `translate(${gx}px,${gy}px)`;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
    };
    addEventListener("pointermove", move); loop();
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (<><div ref={glow} className="cursor-glow" aria-hidden /><div ref={dot} className="cursor-dot" aria-hidden /></>);
}
