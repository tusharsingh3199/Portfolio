"use client";

import type { PointerEvent, ReactNode } from "react";

export default function ProjectCard({ children, className }: { children: ReactNode; className: string }) {
  const move = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--spot-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 0.7}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 0.7}deg`);
  };

  const reset = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article className={className} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </article>
  );
}
