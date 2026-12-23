"use client";

import { useEffect } from "react";

/**
 * Marks each slide as "in" once it is well onto the screen, which plays its
 * entrance (see [data-reveal] in globals.css). Also lets the arrow keys,
 * Page Up/Down and space move one slide at a time.
 */
export function Slides() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>(".slide"));
    document.documentElement.classList.add("js");

    const io = new IntersectionObserver(
      (items) => {
        for (const it of items) {
          if (it.isIntersecting) it.target.classList.add("is-in");
        }
      },
      // Fire once a slide fills a quarter of the screen, so slides taller
      // than the screen (on phones) still play their entrance.
      { threshold: 0, rootMargin: "0px 0px -25% 0px" }
    );
    slides.forEach((s) => io.observe(s));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function current() {
      const mid = window.innerHeight / 2;
      let idx = 0;
      slides.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= mid) idx = i;
      });
      return idx;
    }

    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      let dir = 0;
      if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) dir = 1;
      if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) dir = -1;
      if (!dir) return;
      const next = slides[current() + dir];
      if (!next) return;
      e.preventDefault();
      next.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth" });
    }

    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
