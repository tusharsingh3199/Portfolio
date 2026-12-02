"use client";

import type { AnchorHTMLAttributes, PointerEvent } from "react";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export default function MagneticLink({ children, className, ...props }: MagneticLinkProps) {
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--mag-x", `${x * 12}px`);
    event.currentTarget.style.setProperty("--mag-y", `${y * 9}px`);
  };

  const reset = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--mag-x", "0px");
    event.currentTarget.style.setProperty("--mag-y", "0px");
  };

  return (
    <a
      {...props}
      className={className}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {children}
    </a>
  );
}
