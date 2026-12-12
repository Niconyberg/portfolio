"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Page-wide scroll motion, all in one requestAnimationFrame loop:
 * - parallax: elements with data-parallax="0.2" drift at that fraction of
 *   the scroll speed (header only, so reading text never moves)
 * - --hero: 0 -> 1 as the header scrolls away, used by CSS to hand the
 *   header off to the next section
 * - a small sticky label that takes over each section's title once that
 *   title scrolls under the top edge (the "hand-off")
 * Does nothing when the visitor prefers reduced motion.
 */
export function Motion() {
  const [label, setLabel] = useState("");
  const lastLabel = useRef("");

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const header = document.querySelector<HTMLElement>("header");
    const layers = [
      ...document.querySelectorAll<HTMLElement>("[data-parallax]"),
    ];
    const sections = [
      ...document.querySelectorAll<HTMLElement>("[data-section]"),
    ];

    let frame = 0;
    function update() {
      frame = 0;
      const y = window.scrollY;

      if (header) {
        const h = header.offsetHeight || 1;
        const p = Math.min(Math.max(y / h, 0), 1);
        root.style.setProperty("--hero", p.toFixed(3));
      }

      for (const el of layers) {
        const speed = parseFloat(el.dataset.parallax || "0");
        el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      }

      // The section whose title has passed under the top bar owns the label.
      let current = "";
      for (const s of sections) {
        const title = s.querySelector(".section-title") ?? s;
        if (title.getBoundingClientRect().top < 56) {
          current = s.dataset.section || "";
        }
      }
      if (current !== lastLabel.current) {
        lastLabel.current = current;
        setLabel(current);
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      for (const el of layers) el.style.transform = "";
    };
  }, []);

  return (
    <div className={`section-bar${label ? " on" : ""}`} aria-hidden="true">
      <span className="section-bar-name">Nico Nyberg</span>
      <span className="section-bar-sep">/</span>
      <span className="section-bar-label" key={label}>
        {label}
      </span>
    </div>
  );
}
