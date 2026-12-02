"use client";
import { useEffect, useRef } from "react";

export default function Reveal({ children }: { children: React.ReactNode }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const e = r.current;
    if (!e) return;
    if (!("IntersectionObserver" in window)) {
      e.classList.add("in");
      return;
    }

    e.classList.add("rv-ready");
    const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { e.classList.add("in"); o.disconnect(); } }, { threshold: 0.12 });
    o.observe(e);
    return () => o.disconnect();
  }, []);
  return <div ref={r} className="rv">{children}</div>;
}
