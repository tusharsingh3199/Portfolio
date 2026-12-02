"use client";

import { useEffect } from "react";

export default function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const update = () => {
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      document.querySelector<HTMLElement>(".scroll-progress")?.style.setProperty("--progress", String(progress));
      const heroHeight = document.querySelector<HTMLElement>(".hero")?.offsetHeight ?? window.innerHeight;
      document.querySelector<HTMLElement>(".back-to-top")?.classList.toggle("is-visible", window.scrollY > heroHeight);

      if (!reducedMotion.matches) {
        setParallax();
      }

    };

    const setParallax = () => {
      const pointerOffsetX = ((pointerX / window.innerWidth) - 0.5) * 10;
      const pointerOffsetY = ((pointerY / window.innerHeight) - 0.5) * 8;
      const scrollOffsetY = Math.max(-14, -window.scrollY * 0.02);
      root.style.setProperty("--parallax-x", `${pointerOffsetX}px`);
      root.style.setProperty("--parallax-y", `${pointerOffsetY + scrollOffsetY}px`);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      root.style.setProperty("--pointer-x", `${pointerX}px`);
      root.style.setProperty("--pointer-y", `${pointerY}px`);
      setParallax();
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", onPointerMove);
      root.classList.remove("motion-ready");
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <a className="back-to-top" href="#top" aria-label="Back to top">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 14 6-6 6 6M12 8v12" />
        </svg>
      </a>
    </>
  );
}
