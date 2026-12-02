"use client";

import { useEffect, useRef, useState } from "react";

type NavigationItem = {
  label: string;
  target: string;
};

export default function SiteNavigation({ items }: { items: NavigationItem[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const visibleSections = new Map<string, number>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.set((entry.target as HTMLElement).id, entry.boundingClientRect.top);
        } else {
          visibleSections.delete((entry.target as HTMLElement).id);
        }
      });

      const current = [...visibleSections.entries()].sort((a, b) => a[1] - b[1])[0];
      setActiveTarget(current?.[0] ?? "");
    }, { rootMargin: "-72px 0px -55% 0px" });

    items.forEach(({ target }) => {
      const section = document.getElementById(target);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="site-nav">
      <button
        ref={menuButtonRef}
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="menu-toggle-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav id="primary-navigation" aria-label="Main navigation" className={isOpen ? "nav-open" : undefined}>
        {items.map(({ label, target }, index) => (
          <a
            key={target}
            href={`#${target}`}
            aria-current={activeTarget === target ? "location" : undefined}
            onClick={() => setIsOpen(false)}
          >
            <span className="nav-index">0{index + 1}</span>{label}
          </a>
        ))}
      </nav>
    </div>
  );
}
